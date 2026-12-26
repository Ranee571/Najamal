# Najmal & Nafseera

Next.js App Router invitation with a live Nikah countdown and a private Supabase guest list. The invitation works without music, map links or a database. Without Supabase, submitting the form shows an unavailable message and keeps the guest’s input.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` followed by `npm start`. This also works in environments where file watchers are unavailable. `npm run lint` and `npm run typecheck` run the static checks.

## Invitation details

- Edit `lib/wedding.ts` for names, family details, venues and event times. Keep the `+05:30` offset for Indian Standard Time. The countdown uses the Nikah start time.
- Add the full Mylanchi address when confirmed. Set each `mapUrl` to its verified map link. Until then, the Nikah and reception buttons search Google Maps by venue and town, and the Mylanchi card omits directions. Each family's `assistancePhone` enables its call button when filled in with the country code.
- The supplied HTML's images and fonts are in `public/invitation/`. Its instrumental is `public/music.mp3`. Replace it with your preferred track or remove it to hide the music control, then rebuild. Music starts on entry unless the guest muted it on the opening screen.

## Enable replies before sharing

1. Create a Supabase project. In its SQL Editor run `supabase/migrations/001_rsvps.sql` once. It creates `public.rsvps`, enables row-level security and removes public, anonymous and authenticated client access.
2. Copy `.env.example` to `.env.local`. Set `SUPABASE_URL` to the project URL and `SUPABASE_SECRET_KEY` to the project’s **secret** API key. Never commit these values, put them in client code or prefix the key with `NEXT_PUBLIC_`.
3. Restart Next.js. On your host, set the same server environment variables and deploy with Next.js server support, not a static export. The form uses a server action; guests do not receive database credentials.
4. Send a test RSVP, a decline and a blessing-only response. Verify the entries in **Table Editor → public → rsvps**. Confirm RLS is enabled and no policies grant guest access. Check that anonymous users cannot read or insert rows directly before distributing the link.
5. In the Table Editor use the table’s export menu to download CSV. Keep the dashboard and exports private. Import guest-supplied text as plain text in spreadsheets.

Each submission is a new row. `party_size` includes the person replying and applies to all selected events. For declines and blessing-only replies it is zero. The form is accessible to anyone with the invitation URL; the guest list is not. Share the link privately.
