import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { BASE_ITEMS_BY_ID, CategoryId, Item, Size, TEMPLATES } from './data/catalog';
import { Lang } from './i18n';

// ---------- Types ----------

export type Entry = {
  key: string;
  itemId: string;
  size: Size;
  brand?: string;
  count: number;
  note?: string;
  done: boolean;
  addedAt: number;
};

export type GroceryList = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  entries: Entry[];
  createdAt: number;
};

export type Settings = {
  lang: Lang | null;
  textScale: number;
  speak: boolean;
  slowVoice: boolean;
  showOther: boolean;
};

type State = {
  settings: Settings;
  lists: GroceryList[];
  activeListId: string;
  customItems: Item[];
  /** How many times each item was added: drives "You buy often". */
  stats: Record<string, number>;
  /** Last size/brand picked per item, reused as the next default. */
  lastPick: Record<string, { size: Size; brand?: string }>;
  /** Photos the user took for items (item id → file uri). */
  userPhotos: Record<string, string>;
};

const uid = () => Math.random().toString(36).slice(2, 10);
export const entryKey = (itemId: string, size: Size, brand?: string) => `${itemId}|${size}|${brand ?? ''}`;

function newList(name: string, emoji: string, color: string, entries: Entry[] = []): GroceryList {
  return { id: uid(), name, emoji, color, entries, createdAt: Date.now() };
}

function initialState(): State {
  const first = newList('மாத மளிகை', '🛒', '#0B6E4F');
  return {
    settings: { lang: null, textScale: 1, speak: true, slowVoice: false, showOther: true },
    lists: [first],
    activeListId: first.id,
    customItems: [],
    stats: {},
    lastPick: {},
    userPhotos: {},
  };
}

// ---------- Reducer ----------

export type AddInput = { itemId: string; size: Size; brand?: string; count: number; note?: string };

type Action =
  | { type: 'load'; state: State }
  | { type: 'settings'; patch: Partial<Settings> }
  | { type: 'add'; input: AddInput; replaceKey?: string }
  | { type: 'addMany'; inputs: AddInput[] }
  | { type: 'step'; key: string; delta: 1 | -1 }
  | { type: 'remove'; key: string }
  | { type: 'toggle'; key: string }
  | { type: 'clearDone' }
  | { type: 'restoreEntries'; listId: string; entries: Entry[] }
  | { type: 'createList'; name: string; emoji: string; color: string; templateId?: string }
  | { type: 'duplicateList'; id: string; name: string }
  | { type: 'deleteList'; id: string }
  | { type: 'renameList'; id: string; name: string }
  | { type: 'setActive'; id: string }
  | { type: 'addCustom'; item: Item }
  | { type: 'deleteCustom'; id: string }
  | { type: 'setPhoto'; itemId: string; uri: string | null }
  | { type: 'reset' };

function mapActive(state: State, fn: (entries: Entry[]) => Entry[]): State {
  return {
    ...state,
    lists: state.lists.map((l) => (l.id === state.activeListId ? { ...l, entries: fn(l.entries) } : l)),
  };
}

function upsert(entries: Entry[], input: AddInput, replaceKey?: string): Entry[] {
  const key = entryKey(input.itemId, input.size, input.brand);
  const without = replaceKey && replaceKey !== key ? entries.filter((e) => e.key !== replaceKey) : entries;
  const existing = without.find((e) => e.key === key);
  if (existing) {
    // Editing an entry sets the count; adding the same thing again adds to it.
    const count = replaceKey ? input.count : existing.count + input.count;
    return without.map((e) => (e.key === key ? { ...e, count, note: input.note ?? e.note, done: false } : e));
  }
  return [
    ...without,
    { key, itemId: input.itemId, size: input.size, brand: input.brand, count: input.count, note: input.note, done: false, addedAt: Date.now() },
  ];
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'load':
      return action.state;
    case 'settings':
      return { ...state, settings: { ...state.settings, ...action.patch } };
    case 'add': {
      const { input } = action;
      const next = mapActive(state, (entries) => upsert(entries, input, action.replaceKey));
      return {
        ...next,
        stats: action.replaceKey ? state.stats : { ...state.stats, [input.itemId]: (state.stats[input.itemId] ?? 0) + 1 },
        lastPick: { ...state.lastPick, [input.itemId]: { size: input.size, brand: input.brand } },
      };
    }
    case 'addMany':
      return mapActive(state, (entries) => action.inputs.reduce((acc, input) => upsert(acc, input), entries));
    case 'step':
      return mapActive(state, (entries) =>
        entries.map((e) => (e.key === action.key ? { ...e, count: e.count + action.delta } : e)).filter((e) => e.count > 0),
      );
    case 'remove':
      return mapActive(state, (entries) => entries.filter((e) => e.key !== action.key));
    case 'toggle':
      return mapActive(state, (entries) => entries.map((e) => (e.key === action.key ? { ...e, done: !e.done } : e)));
    case 'clearDone':
      return mapActive(state, (entries) => entries.filter((e) => !e.done));
    case 'restoreEntries':
      return { ...state, lists: state.lists.map((l) => (l.id === action.listId ? { ...l, entries: action.entries } : l)) };
    case 'createList': {
      const template = TEMPLATES.find((tp) => tp.id === action.templateId);
      const entries = template
        ? template.items.reduce<Entry[]>((acc, [itemId, size]) => {
            const item = BASE_ITEMS_BY_ID[itemId];
            return item ? upsert(acc, { itemId, size: size ?? item.defaultSize, count: 1 }) : acc;
          }, [])
        : [];
      const list = newList(action.name, action.emoji, action.color, entries);
      return { ...state, lists: [...state.lists, list], activeListId: list.id };
    }
    case 'duplicateList': {
      const src = state.lists.find((l) => l.id === action.id);
      if (!src) return state;
      const copy = newList(action.name, src.emoji, src.color, src.entries.map((e) => ({ ...e, done: false })));
      return { ...state, lists: [...state.lists, copy], activeListId: copy.id };
    }
    case 'deleteList': {
      const lists = state.lists.filter((l) => l.id !== action.id);
      if (!lists.length) lists.push(newList('மாத மளிகை', '🛒', '#0B6E4F'));
      const activeListId = lists.some((l) => l.id === state.activeListId) ? state.activeListId : lists[0].id;
      return { ...state, lists, activeListId };
    }
    case 'renameList':
      return { ...state, lists: state.lists.map((l) => (l.id === action.id ? { ...l, name: action.name } : l)) };
    case 'setActive':
      return { ...state, activeListId: action.id };
    case 'addCustom':
      return { ...state, customItems: [...state.customItems, action.item] };
    case 'deleteCustom':
      return {
        ...state,
        customItems: state.customItems.filter((i) => i.id !== action.id),
        lists: state.lists.map((l) => ({ ...l, entries: l.entries.filter((e) => e.itemId !== action.id) })),
      };
    case 'setPhoto': {
      const userPhotos = { ...state.userPhotos };
      if (action.uri) userPhotos[action.itemId] = action.uri;
      else delete userPhotos[action.itemId];
      return { ...state, userPhotos };
    }
    case 'reset': {
      const fresh = initialState();
      return { ...fresh, settings: { ...fresh.settings, lang: state.settings.lang } };
    }
  }
}

// ---------- Context ----------

const STORAGE_KEY = 'easy-grocery/state-v2';

type Store = State & {
  loaded: boolean;
  lang: Lang;
  activeList: GroceryList;
  getItem: (id: string) => Item | undefined;
  allItems: Item[];
  dispatch: React.Dispatch<Action>;
  /** Snapshot the active list so the next change can be undone. */
  checkpoint: () => void;
  undo: () => boolean;
  canUndo: boolean;
  countInList: (itemId: string) => number;
  createCustom: (input: { name: string; emoji: string; category: CategoryId; sizes: Size[] }) => Item;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [loaded, setLoaded] = useState(false);
  const history = useRef<{ listId: string; entries: Entry[] }[]>([]);
  const [canUndo, setCanUndo] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as State;
        if (saved?.lists?.length) dispatch({ type: 'load', state: { ...initialState(), ...saved } });
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const activeList = state.lists.find((l) => l.id === state.activeListId) ?? state.lists[0];

  const customById = useMemo(() => Object.fromEntries(state.customItems.map((i) => [i.id, i])), [state.customItems]);
  const getItem = useCallback((id: string) => BASE_ITEMS_BY_ID[id] ?? customById[id], [customById]);
  const allItems = useMemo(() => [...Object.values(BASE_ITEMS_BY_ID), ...state.customItems], [state.customItems]);

  const checkpoint = useCallback(() => {
    history.current = [...history.current.slice(-29), { listId: activeList.id, entries: activeList.entries }];
    setCanUndo(true);
  }, [activeList]);

  const undo = useCallback(() => {
    const prev = history.current.pop();
    setCanUndo(history.current.length > 0);
    if (!prev) return false;
    dispatch({ type: 'restoreEntries', listId: prev.listId, entries: prev.entries });
    return true;
  }, []);

  const value = useMemo<Store>(
    () => ({
      ...state,
      loaded,
      lang: state.settings.lang ?? 'ta',
      activeList,
      getItem,
      allItems,
      dispatch,
      checkpoint,
      undo,
      canUndo,
      countInList: (itemId) => activeList.entries.filter((e) => e.itemId === itemId).reduce((n, e) => n + e.count, 0),
      createCustom: ({ name, emoji, category, sizes }) => {
        const item: Item = {
          id: `custom-${uid()}`,
          en: name,
          ta: name,
          translit: name.toLowerCase(),
          emoji,
          category,
          sizes,
          defaultSize: sizes[0],
          custom: true,
        };
        dispatch({ type: 'addCustom', item });
        return item;
      },
    }),
    [state, loaded, activeList, getItem, allItems, checkpoint, undo, canUndo],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}

/** Search across names in both languages and transliteration. */
export function searchItems(items: Item[], query: string): Item[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return items.filter(
    (i) =>
      i.en.toLowerCase().includes(q) ||
      i.ta.includes(query.trim()) ||
      i.translit.includes(q) ||
      i.brands?.some((b) => b.toLowerCase().includes(q)),
  );
}
