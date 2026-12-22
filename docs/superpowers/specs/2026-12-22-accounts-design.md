# Accounts and synced progress — design

## Why
About 200 classmates use the site. Progress (lessons read, quiz bests, flashcard schedule, missed questions) lives only in each browser's localStorage, so it is lost when they switch device or clear the browser. They want an account that keeps progress and follows them across devices, with Google sign-in.

## Goals
- Optional account: Google sign-in, or email + password (with "forgot password").
- Progress saved to the account and shown live on other open devices.
- First sign-in on a device merges that device's progress with the account (existing `SYNC.merge` rules: newest change wins, best quiz score kept). Nothing is lost.
- Zero cost: Firebase free (Spark) plan, no credit card.

## Non-goals
- PDF notes and "My own cards" stay on the device only.
- No profiles, leaderboards or sharing between students.

## Anti-goals
- The site must not require an account or break without one (or when opened from the folder / offline).
- One student must never be able to read or change another's progress.
- Must not exceed the free quota (20k writes/day) on an exam night.

## Approaches
1. **Firebase Auth + Firestore** (chosen): Google and email sign-in built in, live listeners fit the existing sync code, free tier never pauses, no card needed.
2. Supabase: free too, but more Google OAuth setup, more work for live updates, free projects pause after a week idle.
3. Own server: hosting and password security to maintain; ruled out.

## Design
- Firebase JS SDK (modular) loaded lazily, only when a config is present and the site runs over http(s).
- Config in one file (`src/firebase-config.js`); empty config = accounts hidden.
- Top bar: "Sign in" button → dialog: Continue with Google; email + password (sign in / create account); forgot password. When signed in the button shows the user's initial/name and opens Settings.
- Storage: one Firestore document per user, `progress/{uid}`, holding the same fields `SYNC` uses (`reset, read, best, cards, missed, t`).
- `src/sync.js`: keep `merge`, `text`, `blank`; replace the `window.claude` backend with Firebase. On sign-in: subscribe with `onSnapshot`, merge, write back if different.
- Writes throttled: at most once per 60 s (was 15 s; raised after review for the 20k/day quota), plus immediately on `visibilitychange` → hidden / `pagehide`.
- Settings page: "Signed in as … · progress synced / not syncing", Sign out. Signing out keeps the local copy.
- Security rules (`firestore.rules` in the repo): `progress/{uid}` read/write only if `request.auth.uid == uid`; document size capped; everything else denied.
- Setup steps for the owner (create project, enable Google + Email providers, add the GitHub Pages domain to authorised domains, paste config, publish rules) in the README.
- Interface text in English and French via `T()`.

## Left to the builder
Exact dialog styling (match existing styles), error message wording, test approach for the merge/throttle logic in `tests/`.
