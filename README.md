# MARSA demo

A working investor demo of MARSA. It is a Next.js app with no backend: everything a visitor creates (account, stores, plan) is kept in their own browser.

## Screens

Every route lives under a language: `/en`, `/fr` or `/ar` (for example `/fr/signin`).

| Route | Screen |
| --- | --- |
| `/` | Landing page (animated Algeria map, store builder, assistant demo, pricing, FAQ) |
| `/signup` | Sign-up, then the 6-digit WhatsApp code step (any 6 digits work, no message is sent) |
| `/signin` | Sign-in |
| `/forgot-password` | Forgot password: email or phone, code, new password |
| `/store-setup` | Name the store and pick its address |
| `/plan` | Pick a plan, choose a payment method, upload a receipt, billing details |
| `/stores` | Store switcher |
| `/dashboard` | Merchant dashboard: home, orders, products, customers, delivery, marketing, analytics, assistant, settings, billing |
| `/editor` | Store builder. `?page=<id>` opens a landing page |
| `/shop?store=<address>` | The store as shoppers see it. Add `&product=<id>` or `&page=<id>`. Orders placed here arrive in the dashboard |
| `/reset` | Clears the demo data in this browser and goes back to the landing page |

The language comes from the URL. A link without one (`/`, `/signin`) sends the visitor to the same page in their browser's language, or English if the browser asks for none of the three (`proxy.ts`). Arabic pages are right-to-left, and links inside the app keep the current language. The sign-in, sign-up and app screens and the landing footer keep a EN / ع / FR switch that opens the same page in another language; the top bar of the landing page has none.

## Demo flow

1. Landing page, **Join Us**.
2. Sign up with any name, a phone like `0551234567`, an email and an 8+ character password, then any 6-digit code.
3. **Set up my store**: type a store name, the address fills itself in.
4. **Pick my plan**, continue to payment, choose BaridiMob, upload any image as the receipt, fill in the wilaya and address, **Send receipt**.
5. **Go to my dashboard**, then open the new store. It starts empty.
6. Type what the store sells, for example "I sell cosmetics in Oran", approve the store MARSA wrote, open it in the builder and **Publish**.
7. **View store**, order a product as a shopper, then see the order in the dashboard.
8. Ask the assistant: "Make a landing page for the lipstick", "Change the price of the lipstick to 1500", "Who is my best customer?".

The sample store "Atelier Lina" has two weeks of orders to show the full dashboard.

After a sign-up, the screens greet the person by their first name. Before anyone signs up, the sample merchant "Lina" and her three stores are shown, as in the design. Open `/reset` before showing the demo to someone new.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy on Vercel

Push this folder to a GitHub repository, then in Vercel choose **Add New Project**, import the repository and keep the defaults (framework: Next.js). No environment variables are needed.

## Checks

```
npm run typecheck   # TypeScript
npm run build       # production build
npx prettier --write .   # formatting (sorts Tailwind classes too)
```

## How it is built

TypeScript, Tailwind CSS v4 and Next.js App Router. Pages are thin: each route in `app/` renders one screen component.

```
app/            routes (page.tsx per screen), layout, globals.css (Tailwind theme: colours, shadows, animations)
components/
  ui/           reusable pieces: Button, Field/Input, PasswordInput, CodeInput, Checkbox, SegmentedControl,
                SelectMenu, RadioCard, StatusPill, StepProgress, Alert, Avatar, BrowserFrame…
  layout/       AuthLayout, AppShell + SplitLayout, LanguageSwitch, OAuthButtons
  icons/        line icons and brand icons (one file, all inline SVG)
  brand/        MARSA logo
  auth/         sign-in, sign-up, forgot password
  onboarding/   store setup, plan and payment (plan/ is split into its parts)
  stores/       store switcher
  desk/         merchant dashboard, assistant panel, store builder (editor/)
  shop/         the store as shoppers see it, with the order form
  landing/      one file per landing section; data/ holds the sample numbers and map dots
content/        all copy, one file per screen, each string as [English, French, Arabic]
lib/
  demo-store.ts the demo data layer (localStorage, shared between tabs, safe for server rendering)
  desk/         dashboard state (one saved copy per store), sample data, assistant replies, wilayas
  i18n.ts       languages, number and money formatting
  lang-context.tsx  the page language (from the URL) and language-aware links
  use-copy.ts   gives a screen its copy in the current language
  validation.ts email, phone, password, store address rules
  site.ts       placeholders in one place: links, store domain, max stores
public/img/     product photos and the Yalidine logo
```

To change a text, edit the file in `content/`. To change a colour or shadow everywhere, edit the `@theme` block in `app/globals.css`.

Placeholders: social links, phone, email, terms and privacy links are `#` (set them in `lib/site.ts`), the payment account numbers are marked as samples on screen (`content/plan.ts`), and the store domain is `.marsa.dz`.
