# Grocery List App (iOS): Research and Complete Feature List

**Goal:** Make grocery lists easy for people who struggle to read or write English. Users should be able to make a full list **without typing a single English word**.

**Decided scope (v1):** iOS (iPhone) only · Languages: **Tamil + English**. Android and more languages come later.

---

## 1. Research summary

### What exists today
| App | Strengths | Gap for our users |
|---|---|---|
| **Bring!** | Colorful **icon-based** item grid, voice entry, Apple Watch, shared lists | Mostly English or European languages. Siri support is paid. Still text-heavy in places. |
| **AnyList** | Free list sharing, recipe import, Siri | Text-first, designed for literate users |
| **Voice List / Voishopper / QwkList** | Speak or photograph a list | The user still has to *read* the result to confirm it |
| **Listonic** | Smart suggestions, categories | Text-first |

**Gap:** We found no grocery app built for low-literacy or non-English users that combines **pictures, voice and native language**. That is our opportunity.

### What the research says (HCI and low-literacy studies)
1. **Text interfaces fail for first-time low-literacy users.** Use pictures, voice and color first, with text only as support (Microsoft Research, Medhi et al.).
2. **Lifelike photos work better than abstract icons.** Show a real tomato photo, not a flat outline.
3. **Voice helps a lot.** About 20 of 45 studies in one review used voice input or output.
4. **Avoid deep menus.** Low-literacy users struggle with hierarchical navigation, so keep the app flat with one action per screen.
5. **Local language and cultural fit matter.** Icons and food items must match what people actually buy locally (for example atta, dal or curry leaves, not kale).
6. **The SARAL framework (2021)** gives practical smartphone UI guidelines for low-literacy users. Use it as a design checklist.

---

## 2. Complete feature list

Priority: **P0** = MVP must-have · **P1** = soon after launch · **P2** = later

### A. Adding items, every possible way
| # | Feature | Priority |
|---|---|---|
| A1 | **Picture grid:** tap real photos of items, grouped by category (vegetables, fruits, dairy, grains, spices, cleaning and so on) | P0 |
| A2 | **Voice add in the user's own language:** say "2 kilo onion, 1 milk packet" and the app adds both items with quantities | P0 |
| A3 | **Speak-back confirmation:** the app *reads aloud* what was added, so the user never has to read it | P0 |
| A4 | **Frequent items / "Buy again"** row at the top of the screen | P0 |
| A5 | **Search by voice, or by typing in Tamil script or English**, plus transliteration (typing "vengayam" finds வெங்காயம் / Onion) | P0 |
| A6 | **Photo-to-list:** photograph an empty packet or the product and the app recognises it and adds it | P1 |
| A7 | **Handwritten list scan:** photograph a paper list in any language and convert it to picture items | P1 |
| A8 | **Barcode scan** of a product at home | P1 |
| A9 | **Ready-made lists:** "Monthly ration", "Weekly vegetables", "Festival / pooja items", "Tea time" | P1 |
| A10 | **Add your own item:** take a photo and record a voice name for anything missing from the catalog | P1 |
| A11 | **Recipe to list:** pick a dish picture (for example biryani) and the app adds its ingredients | P2 |
| A12 | **Siri, Shortcuts and widget:** "Hey Siri, add milk" or a home-screen widget with one-tap common items | P2 |

### B. Quantity, with no typing
| # | Feature | Priority |
|---|---|---|
| B1 | Big **+ / −** buttons | P0 |
| B2 | **Visual units:** pictures for kg, ½ kg, packet, bottle, dozen and bunch | P0 |
| B3 | Numbers shown as **digits and dots or pictures** (●●● = 3) for users who struggle with numbers | P1 |
| B4 | Voice quantity in Tamil or English ("மூணு கிலோ" / "moonu kilo" → 3 kg) | P0 |

### C. Viewing and using the list
| # | Feature | Priority |
|---|---|---|
| C1 | List shows a **big photo, the native-language name and the quantity**. English is optional and small. | P0 |
| C2 | **Tap any item to hear its name** | P0 |
| C3 | **"Read my whole list" button** (text-to-speech) | P0 |
| C4 | **Shop mode:** large cards, swipe or tap to tick off, then a happy sound and haptic feedback | P0 |
| C5 | Auto-sort by category or store aisle | P1 |
| C6 | **Undo**, and items are never lost by accident | P0 |
| C7 | **Show to shopkeeper:** full-screen view with Tamil and English side by side, so the user can hand the phone over | P0 |
| C8 | Multiple lists (Home, Shop A, Mother's medicine), each with a color and an icon instead of a name | P1 |

### D. Sharing (very important for families)
| # | Feature | Priority |
|---|---|---|
| D1 | **Share on WhatsApp** as an image with pictures, or as text in any language | P0 |
| D2 | Share as an image card or PDF | P0 |
| D3 | **Live family list sync** (one person adds, another shops) | P1 |
| D4 | **Send a voice note list:** record "I need these" and a family member turns it into a list | P2 |
| D5 | Share directly with a local kirana or shop number | P2 |

### E. Language and accessibility
| # | Feature | Priority |
|---|---|---|
| E1 | **Pick language by picture or flag plus a spoken name on first launch.** No English needed, even to start. | P0 |
| E2 | Launch languages: **Tamil and English**, switchable at any time. Each item shows its Tamil name with a small English name under it. More languages come later. | P0 |
| E3 | **Every button has an icon and a spoken label** (long-press to hear it) | P0 |
| E4 | Large touch targets (at least 60pt), high contrast and **Dynamic Type** | P0 |
| E5 | Full **VoiceOver** support (helps blind and elderly users too) | P0 |
| E6 | Color-blind-safe colors, never relying on color alone | P1 |
| E7 | "Simple mode": only the add, list and share screens | P1 |
| E8 | Elderly-friendly settings: slower speech, bigger text and fewer animations | P1 |

### F. Onboarding and help
| # | Feature | Priority |
|---|---|---|
| F1 | **No sign-up needed** to start. Works immediately. | P0 |
| F2 | **Animated, voice-guided tutorial** of 3 steps or fewer, with no reading required | P0 |
| F3 | A "?" button on every screen that **speaks** what to do | P1 |
| F4 | Video help with no text | P2 |

### G. Smart features
| # | Feature | Priority |
|---|---|---|
| G1 | Suggestions based on past lists ("You buy rice every 2 weeks") | P1 |
| G2 | Reminders with sound and picture ("Milk is running out?") | P1 |
| G3 | Pantry / "at home" tracking | P2 |
| G4 | Price tracking and budget in ₹ with picture coins or notes | P2 |
| G5 | Location reminder near a saved shop | P2 |

### H. Technical and trust
| # | Feature | Priority |
|---|---|---|
| H1 | **Works fully offline**, including the catalog images and core voice features | P0 |
| H2 | Small app size and support for older iPhones | P0 |
| H3 | Privacy: data stays on the phone, and voice is processed on-device where possible | P0 |
| H4 | iCloud backup and sync | P1 |
| H5 | Optional login (phone number OTP) only for family sharing | P1 |

---

## 3. Design principles (our rules)
1. **Picture first, voice second, text last.**
2. **One screen = one job.** At most 2 taps to add an item.
3. **Everything can talk.** Any word on screen can be heard.
4. **Real local photos**, not abstract icons.
5. **Forgiving:** undo everywhere, and no scary confirmations.
6. **Test with real users** (elderly people, domestic workers, small-town families) before and after building.

---

## 4. Suggested MVP (version 1)
A1, A2, A3, A4, A5 · B1, B2, B4 · C1, C2, C3, C4, C6, C7 · D1, D2 · E1–E5 · F1, F2 · H1–H3

## 5. Decisions
**Decided**
- Platform: **iOS only** for now
- Languages: **Tamil + English**

- Development machine: **Windows only** (no Mac), so we can't use SwiftUI/Xcode

**Tech stack: React Native with Expo (TypeScript)**
- Lets us write the iPhone app on Windows. **EAS Build** (Expo's cloud service) builds the iOS app on Apple machines for us.
- Day-to-day testing: the **Expo Go** app on a real iPhone. Scan a QR code and the app runs live.
- Speak-back (text-to-speech): **expo-speech**, which uses the iPhone's built-in Tamil (ta-IN) voice. Free and offline, and it works in Expo Go.
- Voice input: **expo-speech-recognition** (uses Apple's speech engine, Tamil `ta-IN` and English `en-IN`). It needs a **development build** rather than Expo Go. Test Tamil accuracy early; if it is weak, add a cloud fallback (Google Speech or Bhashini).
- Storage: **SQLite (expo-sqlite)** on the phone. Cloud sync comes later.
- Bonus: the same code can become the Android app later with little extra work.

**What we'll need**
- A real **iPhone** for testing
- An **Apple Developer account** (US$99/year) for development builds that use voice input, TestFlight, and the App Store
- A free **Expo account** for cloud builds
- **Node.js (LTS)** on this PC

**Still open**
- Item catalog: how many items at launch (around 300 common Tamil Nadu groceries) and where the photos come from
- Minimum iOS version (suggest iOS 17)
- Free, or freemium?

---

### Sources
- [SimplerVoice: visual description system for illiteracy (arXiv)](https://ar5iv.arxiv.org/html/1811.01299)
- [Design of ICT for non-literate vegetable market consumers (PeerJ)](https://peerj.com/articles/cs-3150)
- [Microsoft Research: UIs for low-literate users](https://www.microsoft.com/en-us/research/project/uis-low-literate-users/)
- [Medhi & Thies: UI design for low-literate users (2015)](https://courses.cs.washington.edu/courses/cse490c/18au/readings/medhi-thies-2015.pdf)
- [CHI paper on lifelike imagery for low literacy (GWU)](https://www2.seas.gwu.edu/~simha/research/jen-chi.pdf)
- [SARAL guidelines (ACM, 2021)](https://api.crossref.org/works/10.1145%2F3449210)
- [NerdWallet: Best grocery list apps](https://www.nerdwallet.com/finance/learn/best-grocery-list-apps)
- [Bring! on the App Store](https://apps.apple.com/us/app/-/id580669177)
- [AnyList on the App Store](https://apps.apple.com/app/anylist/id522167641)
- [Voice List on the App Store](https://apps.apple.com/dk/app/voice-list/id1465587858)
- [QwkList on the App Store](https://apps.apple.com/app/id6756869669)
