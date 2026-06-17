# Codiverse

<!-- > **Purpose of this file:** A complete, self-contained specification you can hand to an AI coding agent (Claude Opus 4.8 / Sonnet 4.6) or a developer to build the Codiverse app. Paste the whole file as the initial prompt, then build screen-by-screen.

--- -->

## 0. Role & Mission

You are a **senior React Native engineer and UI/UX designer**. Build **Codiverse**, a gamified mobile app that teaches young people the basics of coding (Python, JavaScript, TypeScript, PHP, Dart, etc.). The emotional goal: **learning should feel fun, light, and never boring.**

Core loop:
1. User picks a language to learn.
2. They progress along an **isometric journey map**, one step at a time.
3. **Max 5 steps/day** (gated by "Daily Energy", resets every 24h).
4. Each completed step awards **coins**.
5. Coins buy: **avatar fashion**, **hints**, and **certificates** (the premium reward, unlocked after finishing a full language track).

---

## 1. Tech Stack (non-negotiable choices)

- **React Native Bare** (NOT Expo) — iOS + Android.
- **Navigation:** `@react-navigation/native` + native-stack + bottom-tabs.
- **State:** `zustand` (game/local state) + `@tanstack/react-query` (wired for future API).
- **Local storage:** `react-native-mmkv`.
- **Animations:** `react-native-reanimated` v3 + `lottie-react-native`.
- **SVG:** `react-native-svg` (all icons + recolorable UI art).
- **Code editor:** `@rivascva/react-native-code-editor` (or WebView + CodeMirror fallback).
- **Code execution:** **Piston API** (`https://emkc.org/api/v2/piston/execute`) — public, free, remote. Wrap it behind a `CodeRunnerService` interface so it can be swapped.
- **Auth (SSO):** `@react-native-google-signin/google-signin` + Apple Authentication, behind an `AuthService` interface (mocked until backend exists).
- **Biometrics:** `react-native-keychain` + biometric prompt.
- **Bottom sheets:** `@gorhom/bottom-sheet`.

### Critical architecture rule — the Services abstraction layer
There is **no backend yet**, but the app must be backend-ready. Every screen talks to **interfaces**, never to storage or network directly:

```
services/
  AuthService.ts          (interface)
  ProgressService.ts      (interface)
  StoreService.ts         (interface)
  RankingService.ts       (interface)
  CodeRunnerService.ts    (interface)
  impl/
    local/   <- MMKV + mock data (ships now)
    api/     <- HTTP calls (stub now, real later)
```

Swapping `local` → `api` later must require **zero changes to screens**. Document the future REST contract in `/docs/BACKEND_CONTRACT.md`.

---

## 2. Visual / Art Direction

Reference images (`image.png`, `image-1.png`, `image-2.png`):
- **Journey map:** bright, painterly **isometric** scene (forest path, river, signpost, step "stumps"). Cozy game vibe (Duolingo × casual mobile game).
- **Avatars:** friendly stylized **3D-look** characters.
- **Store:** vivid **neon-green** accent surfaces, card grid of items with coin prices.

### Design tokens (define in `theme/`)
- **Primary green:** `#7BC043` (path/progress), **Accent neon:** `#C6F432`.
- **Coin gold:** `#F5B400`, **Energy bolt:** `#FFC107`.
- **Surfaces:** soft white cards `#FFFFFF` w/ rounded `20px` corners, gentle shadows.
- **Typography:** rounded, friendly sans (e.g., Nunito / Baloo). Large, legible.
- **Feel:** generous spacing, playful micro-animations, haptics on every reward.

---

## 3. Screen Inventory & Behavior

### 3.1 Onboarding / Splash
Logo animation → 2–3 swipeable value props → CTA to Login/Register.

### 3.2 Auth — Login & Register (SSO allowed)
- Email/password fields + **Continue with Google** + **Continue with Apple**.
- All wired through `AuthService` (local mock: accept any credentials, persist a fake session).
- "Biometric login" available if previously enabled in Profile.

### 3.3 Language Select
Grid of languages (Python, JavaScript, TypeScript, PHP, Dart…). Each card shows icon, name, and progress (e.g., "12%"). Selecting one sets the active course → Journey Map.

### 3.4 Journey Map  ⭐ (matches `image.png` / `image-1.png`)
- **Top-left card:** "Daily Energy 5/5" with bolt icons. After spending energy, show "Resets in 10h 24m".
- **Top-right card:** "Your Progress" bar + %.
- Character speech bubble ("Keep learning every day and become a Python Master!").
- Vertical winding path with **step nodes**: completed (green pin w/ number), current (highlighted/pulsing), locked (grey padlock).
- Tapping current step → Lesson. Locked steps show a toast.
- **"What You'll Learn"** card listing course topics.
- **Energy rule:** each step costs 1 energy; at 0/5 the next step is blocked until the 24h reset. Persist `lastResetTimestamp` in MMKV; compute reset countdown live.

### 3.5 Lesson — Question + Code Playground + Output  ⭐ (the hard screen, 9:16)
**Vertical 3-zone collapsible layout:**
- **Top ~30%:** Question/prompt card. Collapses to a one-line header on scroll.
- **Middle ~45%:** Code editor (the focal element; syntax highlighting).
- **Bottom bar:** **"Run"** button → slides up a **bottom sheet** showing stdout/stderr from Piston. Output overlays; it never permanently steals editor height.
- **Beginner mode:** early steps use **fill-in-the-blank** or **tap-to-arrange code blocks** (no free typing). Free-typing unlocks in later steps.
- **Hint button:** spends coins (via `StoreService`) to reveal a hint.
- On correct answer → Lesson Complete.

### 3.6 Lesson Complete (reward)
Confetti (Lottie) + coin-burst animation. Show coins earned, energy now spent, updated progress. CTA back to map.

### 3.7 Dashboard  (concept from `image-2.png`, reimagine to match app)
Personalized home: avatar + level, coin/energy balances, current streak, daily quests, "continue learning" shortcut, mini leaderboard peek.

### 3.8 Store (avatar fashion)
Tabbed grid: **Avatar / Accessories / Topwear / Bottomwear / Shoes**. Each item: thumbnail, name, coin price, Buy button (deducts coins, marks owned). Neon-accent cards per reference.

### 3.9 Avatar Customizer
Layered **PNG sprite** system. Slots: **hair, bag, top, bottom, shoes, skin color, face expression**. Render owned items in z-order; live preview; save selection.

### 3.10 Redeem / Certificates
List of unlockable certificates (e.g., "Python: Basic Development of Python"). Locked until the language track is 100% complete **and** the user can afford it. On redeem → generate a shareable certificate (PNG/PDF export).

### 3.11 Global Ranking
Leaderboard (mock data via `RankingService`): rank, avatar, name, XP/coins. Optional league tiers (Bronze→Diamond). Highlight the current user's row.

### 3.12 Profile + sub-screens
- **Edit Profile:** name, age, phone, email.
- **Change Password.**
- **Biometric login** toggle (Keychain).
- **Account Deletion** (confirm flow).
- **Sign Out.**

---

## 4. Game Economy & Rules

- **Daily Energy:** 5 max, 1 spent per step, full reset every 24h from `lastResetTimestamp`.
- **Coins:** earned per completed step (e.g., +20). Spent on fashion, hints, certificates.
- **Progress %:** completedSteps / totalSteps for the active course.
- **Streak:** consecutive days with ≥1 step; optional "streak freeze" purchasable.
- All economy values live in a single `config/economy.ts` so they're tunable.

---

## 5. Data Models (TypeScript)

```ts
type Course = { id: string; language: string; title: string; steps: Step[] };
type Step = { id: string; index: number; title: string; lesson: Lesson; coinReward: number };
type Lesson = {
  type: 'fill-blank' | 'arrange' | 'free-code';
  prompt: string;
  starterCode?: string;
  language: string;       // piston language id
  expectedOutput?: string;
  solution: string;
  hint: string;
};
type UserState = {
  coins: number; energy: number; lastResetTimestamp: number;
  streak: number; ownedItems: string[]; equippedItems: Record<Slot, string>;
  progress: Record<string /*courseId*/, number /*completedStepIndex*/>;
};
type StoreItem = { id: string; slot: Slot; name: string; price: number; asset: string };
type Slot = 'hair'|'bag'|'top'|'bottom'|'shoes'|'skin'|'face';
```

Ship a **sample Python course** (5–10 steps) as seed JSON so the app is playable immediately.

---

## 6. Piston Code Execution Contract

`CodeRunnerService.run(language, source, stdin?)`:
```
POST https://emkc.org/api/v2/piston/execute
{ "language": "python", "version": "*", "files": [{ "content": "<source>" }], "stdin": "" }
→ { run: { stdout, stderr, code } }
```
- Map app language ids → Piston language ids.
- Handle: network failure (graceful "couldn't reach runner" state), timeout, and compare `stdout.trim()` to `expectedOutput.trim()` for pass/fail.
- Debounce/throttle Run; show a loading state in the output sheet.

---

## 7. Asset Strategy (build to support, don't block on art)

- **Tier A — UI/icons:** implement as **SVG** (energy bolt, coin, lock, flag, tabs, hint, gear). Recolorable via theme. Do these first.
- **Tier B — Map:** **one static background image per course theme**; overlay step nodes **programmatically** by coordinate. Don't slice per-step.
- **Tier C — Avatar:** layered transparent **PNG** sprites, z-ordered. Drive from an **asset manifest** (`assets/avatar/manifest.json`) so new items = drop file + manifest entry.
- **Tier D — Delight:** Lottie for coin burst / confetti / unlock pulse.
- Provide **placeholder assets** so every screen renders before final art arrives.

---

## 8. Recommended Extra Features (build hooks for these)

Streaks + streak-freeze · daily/weekly quests · coin-based energy refill · mistakes/review deck (spaced repetition) · shareable certificate export · sound + haptics · push reminders ("Energy reset!") · league tiers on ranking.

---

## 9. Build Order (milestones)

1. Project scaffold, theme tokens, navigation skeleton, services interfaces + local mock impls.
2. Journey Map + energy/coin/progress logic (the spine).
3. Lesson screen (fill-blank → arrange → free-code) + Piston integration + reward screen.
4. Dashboard + Store + Avatar Customizer.
5. Profile + sub-screens + Auth (SSO mock) + biometrics.
6. Ranking + Certificates/Redeem.
7. Polish: Lottie, haptics, animations, empty/error states.
8. `BACKEND_CONTRACT.md` documenting the future API.

---

## 10. Definition of Done

- App runs on iOS + Android via RN bare.
- Full Python sample course playable end-to-end with real Piston execution.
- Energy gate, coin economy, store purchase, avatar equip, and progress all persist via MMKV.
- All screens read/write **only** through service interfaces.
- Swapping to a real backend requires implementing `services/impl/api/` only.

---

### Deliverables to request from the product owner
- SSO credentials (Google OAuth client IDs; Apple Developer setup).
- Final curriculum content per language (Python can be drafted to start).
- Map background illustration(s) + avatar sprite set (placeholders used until then).
- App name/branding/icon finalization.
