import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { useToast } from './components/Toast';
import { Item, TEMPLATES } from './data/catalog';
import { itemName, t } from './i18n';
import { successFeedback, tapFeedback, useSpeak } from './speech';
import { useStore } from './store';

/** Shared actions for adding items from any screen. */
export function useItemActions() {
  const router = useRouter();
  const store = useStore();
  const speak = useSpeak();
  const toast = useToast();
  const { lang, lastPick, checkpoint, dispatch, getItem } = store;

  const open = useCallback(
    (item: Item) => {
      tapFeedback();
      router.push({ pathname: '/item/[id]', params: { id: item.id } });
    },
    [router],
  );

  const quickAdd = useCallback(
    (item: Item) => {
      const last = lastPick[item.id];
      const size = last && item.sizes.includes(last.size) ? last.size : item.defaultSize;
      checkpoint();
      dispatch({ type: 'add', input: { itemId: item.id, size, brand: last?.brand, count: 1 } });
      successFeedback();
      speak(itemName(item, lang), lang);
      toast({ emoji: item.emoji, message: `${itemName(item, lang)} ${t('added', lang)}`, undoable: true });
    },
    [lastPick, checkpoint, dispatch, speak, lang, toast],
  );

  const addTemplate = useCallback(
    (templateId: string) => {
      const tpl = TEMPLATES.find((x) => x.id === templateId);
      if (!tpl) return;
      const inputs = tpl.items
        .map(([itemId, size]) => {
          const item = getItem(itemId);
          return item ? { itemId, size: size ?? item.defaultSize, count: 1 } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);
      checkpoint();
      dispatch({ type: 'addMany', inputs });
      successFeedback();
      const name = lang === 'ta' ? tpl.ta : tpl.en;
      speak(`${name}. ${inputs.length} ${t('addedMany', lang)}`, lang);
      toast({ emoji: tpl.emoji, message: `${inputs.length} ${t('addedMany', lang)}`, undoable: true });
    },
    [getItem, checkpoint, dispatch, lang, speak, toast],
  );

  return { open, quickAdd, addTemplate };
}
