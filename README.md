# OwnUp — password reset completion page

A tiny static page that finishes the "forgot password" flow. When a user taps
the link in their reset email, it lands here, they type a new password, and
the page calls Supabase directly (using the public anon key — safe, same key
already in the app bundle) to set it.

## Why this exists
Supabase's password-reset email needs a **redirect URL** to send the user to
after they click the link. A live Expo Go session (`exp://192.168.x.x:8081`)
isn't a reliable target — it's tied to one dev session's IP/port and won't
work if the user checks email later, on a different device, or after the dev
server restarts. A small hosted page is the standard, robust fix.

## Status: built, not yet deployed
This code is done and tested against Supabase's real recovery-link URL
shape. It just needs to actually be hosted somewhere. **Not deployed yet** —
`AuthScreen.js`'s `RESET_REDIRECT_URL` currently points to
`https://ewasef.github.io/ownup-reset/`, which doesn't exist until one of the
options below happens.

## Deploy options (pick one — both are ~2 minutes)

**Option A — GitHub Pages (recommended, no new Dad credential needed)**
1. Eleeza creates a new **public** repo at github.com, name it `ownup-reset`
   (repo creation only needs her GitHub login, not a new token).
2. Push this folder's contents (`index.html` + `config.js`) to it.
3. In that repo's Settings → Pages, enable Pages from the `main` branch.
4. Confirm the resulting URL matches `https://ewasef.github.io/ownup-reset/`
   (if her username or repo name differs, update `RESET_REDIRECT_URL` in
   `screens/AuthScreen.js` to match, and update the Supabase redirect
   allow-list — ask Claude Code to do the allow-list part, it just needs the
   Supabase access token already in `.secrets.env`).

**Option B — Cloudflare Pages (needs one new credential)**
Dad creates a Cloudflare API token (Pages:Edit permission) and adds it to
`.secrets.env`; Claude Code can then `wrangler pages deploy` this folder
directly, no manual steps. Same free-tier, no domain purchase needed
(`*.pages.dev` subdomain). This also sets up infrastructure OwnUp will need
anyway for the privacy-policy page before App Store submission.

Once deployed, forgot-password is fully live end-to-end — the send-email
step already works today regardless (see CLAUDE.md).
