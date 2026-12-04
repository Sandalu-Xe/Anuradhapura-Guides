# Resend email setup

The contact form posts to `/api/enquiries`. The API route validates the data and
sends the enquiry through Resend to `hmgheenkenda@gmail.com`. The traveller's
email is set as the Reply-To address, so replying in Gmail answers the traveller.

## 1. Create and verify a sending domain

1. Sign in at <https://resend.com>.
2. Open **Domains** and add a domain you own. A dedicated subdomain such as
   `mail.anuradhapuraguide.com` is a good choice for website enquiries.
3. Copy every DNS record shown by Resend into the DNS provider that manages the
   domain. Resend requires its sending records, including SPF and DKIM.
4. Return to Resend and wait until the domain shows **Verified**.

The Gmail address is the recipient. It cannot be used as the `from` address in
Resend because `gmail.com` is not a domain you own. Use an address on the
verified domain, for example `bookings@mail.anuradhapuraguide.com`.

## 2. Create an API key

1. In Resend, open **API Keys**.
2. Create a key named `Anuradhapura website`.
3. Give it sending permission and restrict it to the verified domain when that
   option is available.
4. Copy the key immediately. Resend does not display the full key again.

Never place the key in source code, browser code, Git, screenshots, or chat.

## 3. Configure local development

Copy `.env.example` to an untracked `.env.local` file and replace the example
values:

```dotenv
RESEND_API_KEY=re_your_real_key
RESEND_FROM_EMAIL="Anuradhapura Guidance <bookings@mail.anuradhapuraguide.com>"
RESEND_TO_EMAIL=hmgheenkenda@gmail.com
```

Restart `npm run dev` after changing the environment file. Submit the contact
form, then check both the Resend **Emails** activity page and the Gmail inbox.

## 4. Configure the hosted Site

Add the same three runtime variables in the Site's environment settings:

- `RESEND_API_KEY`: mark this value as a **secret**.
- `RESEND_FROM_EMAIL`: ordinary environment variable.
- `RESEND_TO_EMAIL`: ordinary environment variable.

Runtime values belong in the Sites environment, not in `.openai/hosting.json`.
Save and deploy a new Site version after changing them so the new environment
revision is applied.

For direct Cloudflare Workers deployments, set the secrets on the existing
`anuradhapura-guides` Worker and deploy with the committed Wrangler config:

```bash
npx wrangler secret put RESEND_API_KEY --name anuradhapura-guides
npx wrangler secret put RESEND_FROM_EMAIL --name anuradhapura-guides
npx wrangler secret put RESEND_TO_EMAIL --name anuradhapura-guides
npm run deploy
```

In Cloudflare Workers Builds, leave the build command empty and use
`npm run deploy` as the deploy command. The Wrangler config runs the required
Vinext/Vite build before deployment. Do not use Cloudflare's automatic
OpenNext migration for this repository.

## 5. Production test

1. Open the deployed `/contact` page.
2. Submit a clearly labelled test enquiry with an email address you can access.
3. Confirm the form shows **Enquiry sent**.
4. Confirm Resend shows the message as delivered.
5. Confirm the message arrived at `hmgheenkenda@gmail.com` and that Gmail's
   Reply action targets the traveller's submitted address.

If Resend rejects the message, first confirm the domain is verified and that
`RESEND_FROM_EMAIL` uses that exact domain. If Resend shows delivered but Gmail
does not show it, check Spam and All Mail, then review the message details in
the Resend dashboard.
