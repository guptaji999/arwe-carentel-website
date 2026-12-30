# AARWE Carentel – Car Rental Website (Munich Airport)

React + Vite + Tailwind CSS + Framer Motion. German and English (switch in the navbar).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> /dist
```

## Pages
Home · Fleet (filters, sorting, saved cars) · Car details (extras + live price) · Booking request (3 steps)
· My requests · About · Contact · Impressum · Datenschutz

## Edit business data
Everything is in `src/data/site.js`: company data, locations, cars, prices, extras.
Search for `TODO-CLIENT` in the project: those items must be confirmed by the client before going live
(phone number, email, managing director, VAT ID, extras prices, legal texts).

## How bookings work
There is no database. A booking request or contact message is emailed to `SITE.email` through FormSubmit.co.
After deploying, send one test request and click "Activate" in the email FormSubmit sends to that address.
The customer gets a reference number and can add the pickup to their calendar (.ics).
For real-time availability, payments or an admin panel you will need a backend (e.g. Supabase / Firebase).

## Replace placeholders before launch
- `public/robots.txt` and `public/sitemap.xml`: replace `YOUR-DOMAIN.de` with the real domain.
- Impressum and Datenschutz are drafts and must be reviewed legally.
- Car photos load from Unsplash. For production, use the client's own photos (put them in `public/cars/` and change the `image` paths).

## Deploy
Push to GitHub, import in Netlify (build `npm run build`, publish `dist`). `netlify.toml` and `public/_redirects` are included.
