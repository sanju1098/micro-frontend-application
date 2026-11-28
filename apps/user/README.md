# User MFE

Profile page. First visit shows a setup form. After saving, it shows the profile with an Edit button.

- **Port:** 3004 · **Route:** `/user` · **Exposes:** `./App`
- **Run:** `npm run start:user`, then open http://localhost:3004/user
- **Emits:** `user:updated` (through `saveUser`)
- **Validation:** name and email required, phone and address optional (`src/validate.ts`)

Standalone, the profile saves but there's no navbar to update, and it isn't visible from the shell.
Profile data is stored in the browser only. Don't enter real personal details.
