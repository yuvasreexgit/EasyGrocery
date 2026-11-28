# எளிய மளிகை · Easy Grocery

An iPhone app that makes the monthly grocery list easy for Tamil families, including people who find it hard to read or write English.

Built with **Expo (React Native) + Expo Router + TypeScript**, so it can be developed on Windows and built for iOS in the cloud with EAS.

## What it does

- **Tamil + English** everywhere. Pick the language on first launch with no reading needed, and switch any time.
- **About 170 everyday items** across 14 categories: rice & millets, dals, flours & rava, whole spices, masala powders, oil & ghee, sugar/salt/jaggery, tea & coffee, dry fruits, snacks, milk, pooja items, personal care, and cleaning & laundry (Lizol, Harpic, Comfort, Surf Excel…).
- **Real photos** for items (free-licence images from Wikimedia Commons; see `src/data/photoCredits.json`). Users can also **take their own photo** of an item.
- **Sizes, brands, count and notes** for each item (for example Toor dal, 1 kg × 2, Aachi).
- **One-tap ready-made lists:** Monthly groceries, Cleaning, Toiletries, Pooja, Festival sweets.
- **Several lists** (Monthly, Weekly, Amma's house…), which you can copy or delete.
- **Voice:** names are spoken aloud in Tamil or English, and the whole list can be read out.
- **Shopping mode** with big tick boxes, a **show to shopkeeper** full-screen view, and **share** (WhatsApp etc.) in Tamil, English or both.
- **Search** in Tamil, English or Tamil typed in English letters (`thuvaram`, `lizol`).
- **Settings:** text size, voice on/off, slow voice, and showing the second language.
- Works **offline**; data stays on the phone.

## Run it

```bash
npm install
npx expo start          # scan the QR code with Expo Go on an iPhone
npx expo start --web    # or preview in a browser
```

Checks:

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
```

## Project layout

```
src/
  app/            screens (Expo Router)
    (tabs)/       Shop, List, My lists, Settings
    item/[id].tsx size/brand/count sheet
    category/[id].tsx
  components/     shared UI (tiles, photos, header, toast…)
  data/           catalog, photos, photo credits
  store.tsx       app state (saved on the phone)
  i18n.ts         Tamil/English text
assets/items/     item photos
FEATURES.md       research and full feature plan
```

## Notes

- Tamil item names still need a review by a native speaker.
- Voice input (speaking items to add them) is planned. It needs a development build.
