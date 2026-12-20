# MARSA demo

A working investor demo of MARSA, built from the MARSA design canvas. It is a Next.js app with no backend: everything a visitor creates (account, stores, plan, language) is kept in their own browser.

## Screens

| Route | Screen |
| --- | --- |
| `/` | Landing page (animated Algeria map, store builder, assistant demo, pricing, FAQ) |
| `/signup` | Sign-up, then the 6-digit SMS code step (any 6 digits work, no SMS is sent) |
| `/signin` | Sign-in |
| `/forgot-password` | Forgot password: email or phone, code, new password |
| `/store-setup` | Name the store and pick its address |
| `/plan` | Pick a plan, choose a payment method, upload a receipt, billing details |
| `/stores` | Store switcher |
| `/reset` | Clears the demo data in this browser and goes back to the landing page |

Every screen has the EN / ع / FR switch. English is the default, Arabic switches the page to right-to-left, and the choice follows the visitor from screen to screen.

## Demo flow

1. Landing page, **Join the pilot**.
2. Sign up with any name, a phone like `0551234567`, an email and an 8+ character password, then any 6-digit code.
3. **Set up my store**: type a store name, the address fills itself in.
4. **Pick my plan**, continue to payment, choose BaridiMob, upload any image as the receipt, fill in the wilaya and address, **Send receipt**.
5. **Go to my dashboard** opens the store switcher with the new store, marked "Payment being checked".

After a sign-up, the screens greet the person by their first name. Before anyone signs up, the sample merchant "Lina" and her three stores are shown, as in the design. Open `/reset` before showing the demo to someone new.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy on Vercel

Push this folder to a GitHub repository, then in Vercel choose **Add New Project**, import the repository and keep the defaults (framework: Next.js). No environment variables are needed.

## How it is built

- `design/` holds the screens exactly as exported from the design canvas (`*.dc.html`).
- `scripts/convert-design.mjs` turns each design file into a page under `app/`. Run `npm run convert` after replacing a design file. The pages in `app/` are generated, so edit the design files or the converter rather than the pages.
- `components/dc.js` runs each screen's logic inside React.
- `lib/demo.js` is the demo data layer (localStorage).
- `public/img/` holds the product photos and the Yalidine logo used by the design.

Placeholders kept from the design: social links, phone, email, terms and privacy links are `#`, the payment account numbers are marked as samples on screen, and the store domain is `.marsa.dz`.
