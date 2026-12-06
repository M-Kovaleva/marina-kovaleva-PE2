# Holidaze — Accommodation Booking Site

Holidaze, an accommodation booking site. Guests browse venues. Customers book stays. venue managers list their venues and see who is coming.

![Holidaze on desktop and mobile](public/App_screenshot.png)

## Links

- **Live site:** [marina-kovaleva-pe-2.vercel.app](https://marina-kovaleva-pe-2.vercel.app/)
- **Repository:** [github.com/M-Kovaleva/marina-kovaleva-PE2](https://github.com/M-Kovaleva/marina-kovaleva-PE2)
- **Figma Style Guide:** [figma.com/design/marina-kovaleva-PE2-style-guide](https://www.figma.com/design/YBOnk6HvQ8llQrXYZokQRV/marina-kovaleva-PE2?node-id=0-1&t=3b6X7YnnymEd4KbB-1)
- **Figma Prototype (desktop and mobile):** [figma.com/design/marina-kovaleva-PE2-prototype](https://www.figma.com/design/YBOnk6HvQ8llQrXYZokQRV/marina-kovaleva-PE2?node-id=63-5344&t=3b6X7YnnymEd4KbB-1)
- **Kanban board:** [github.com/users/M-Kovaleva/projects/marina-kovaleva-PE2-kanban](https://github.com/users/M-Kovaleva/projects/21/views/1)
- **Roadmap (Gantt chart):** [github.com/users/M-Kovaleva/projects/marina-kovaleva-PE2-roadmap](https://github.com/users/M-Kovaleva/projects/21/views/4)

## About the project

Project Exam 2 at Noroff (Front-end Development). The site is built with React and TypeScript and uses the [Noroff Holidaze API v2](https://docs.noroff.dev/docs/v2/holidaze/bookings) for venues, bookings, profiles and authentication.

There are three kinds of users:

- **Visitor** — not registered or logged in
- **Customer** — registered and logged in as a customer
- **Venue manager** — registered and logged in as a venue manager

## Test accounts:

- Customer: mar_kov@stud.noroff.no; password: 12345678
- Venue manager: owlet33@stud.noroff.no; password: 12345678

## Features

### All users

- View a list of venues, newest first, with "Show more venues"
- Search venues by place or name, with dates and number of guests
- Filter by venue type (Apartment, Hotel, Cabin, Villa, Room) and sort by newest or price
- View a venue page by ID: photo gallery, description, amenities, location, rating
- View a calendar with available and booked dates
- Register as a customer or a venue manager with a `@stud.noroff.no` email

### Customers

- Log in and log out
- Create a booking: choose dates and guests, see the total price
- View upcoming bookings on the profile page (past stays in a separate block)
- Change avatar

### Venue managers

- Log in and log out
- Create, edit and delete a venue
- View upcoming bookings for their venues (guest, dates, number of guests)
- Change avatar

### Across the site

- Loading, empty and error states for every API request, with "Try again"
- Toast messages after an action (venue created, changes saved, venue deleted)
- Modals for log in, register, create and edit venue, change avatar and delete
- Fully responsive: desktop, tablet and mobile
- Accessible markup: labels, alt text, keyboard navigation, focus inside modals

## Built with

- [React 19](https://react.dev/) — component-based UI
- [TypeScript](https://www.typescriptlang.org/) — static typing
- [Vite](https://vite.dev/) — dev server and build tool
- [React Router](https://reactrouter.com/) — client-side routing
- CSS Modules — scoped styles, design tokens in `index.css`
- [react-day-picker](https://daypicker.dev/) — booking and search calendars
- [Lucide React](https://lucide.dev/) — icons
- [Manrope](https://fontsource.org/fonts/manrope) (Fontsource, self-hosted) — font
- ESLint + Prettier — code quality and formatting
- [Vercel](https://vercel.com/) — hosting
- Figma — style guide and prototypes; GitHub Projects — planning

## Pages

| Page | Route | Who |
| --- | --- | --- |
| Home (venues, search) | `/` | Everyone |
| Venue | `/venues/:id` | Everyone |
| Profile | `/profile` | Logged-in users |
| Not found | any unknown route | Everyone |

Log in, register, create and edit venue open as modals, not as separate pages.

## Project structure

```
src/
├── components/  — reusable UI (Header, VenueCard, BookingPanel, Modal, VenueForm, ect.)
├── context/     — AuthProvider and ToastProvider (global state)
├── hooks/       — custom hooks (useAuth, useVenues, useVenue, useMyBookings, useMyVenues, useToast)
├── pages/       — one component per route (Home, Venue, Profile, Not found)
├── services/    — API calls (apiFetch, auth, venues, bookings, profiles)
├── styles/      — shared CSS Modules (buttons, forms, date range)
├── types/       — shared TypeScript types
├── utils/       — helpers (dates, availability, formatting, saved login)
├── constants.ts — shared settings (page size, sort options)
└── index.css    — design tokens (colours, spacing, radius, fonts)
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19 or newer (built with v22)
- npm
- A Noroff API key ([how to create one](https://docs.noroff.dev/docs/v2/auth/api-key))

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/M-Kovaleva/marina-kovaleva-PE2.git
   ```

2. Go to the project folder:

   ```bash
   cd marina-kovaleva-PE2
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and add your API key:

   ```bash
   VITE_NOROFF_API_KEY=your-api-key-here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local address shown in the terminal (usually http://localhost:5173).

### Scripts

```bash
npm run dev           # start the dev server
npm run build         # type-check and build for production
npm run preview       # preview the production build
npm run lint          # check code with ESLint
npm run format        # format code with Prettier
npm run format:check  # check formatting without changing files
```

### Environment variables

| Variable | Description |
| --- | --- |
| `VITE_NOROFF_API_KEY` | Your Noroff API key (sent as `X-Noroff-API-Key`) |

## API

The site uses the [Noroff Holidaze API v2](https://v2.api.noroff.dev/docs/static/index.html):

- `POST /auth/register`, `POST /auth/login` — register and log in
- `GET /holidaze/venues`, `GET /holidaze/venues/search` — list and search venues
- `GET /holidaze/venues/:id` — one venue with owner and bookings
- `POST`, `PUT`, `DELETE /holidaze/venues` — create, edit and delete a venue
- `POST /holidaze/bookings` — create a booking
- `GET /holidaze/profiles/:name/bookings` — a customer's bookings
- `GET /holidaze/profiles/:name/venues` — a manager's venues with their bookings
- `PUT /holidaze/profiles/:name` — update avatar

## Testing and validation

- **Manual testing:** every user story tested for Visitor, Customer and Venue manager on desktop and mobile(scripts on Kanban board #53 ticket)
- **HTML Validator:** the live site passes with no errors or warnings.
- **Lighthouse:** Accessibility and Best Practices 90+ on all pages (run in an Incognito window).
- **WAVE:** 0 errors, contrast checked.
- **Code quality:** TypeScript, ESLint and Prettier pass with no errors.

## Known issues

- Third-party cookies - some venue photos in the API are hosted on images.unsplash.com, which sets cookies. In a normal browser profile Lighthouse lowers the Best Practices score because of this; in an Incognito window it does not.
- Hero image markup — the mobile <source> in the hero <picture> has no width descriptor; the HTML validator reports it on the rendered page. The image loads correctly.
- Two <title> elements — on the venue, profile and 404 pages React 19 adds the page title next to the one in index.html. The tab shows the correct title.
- Calendar markup — react-day-picker adds role="gridcell" to table cells; the validator reports it on the rendered page. This comes from the library.
- Venue photos from other users — photos are added by other students. Some links are broken or point to pages, not images. The site shows a placeholder.
- Avatar must be a public image URL — the API rejects images that are not publicly reachable. The form shows the API error, but does not check the link before sending.
- Search only by name and description — the API search does not look at the city or country fields. A venue whose name does not mention the place may not be found.
- Category chips search by word — a chip searches for the word, for example "room". It can also find venues that only mention it, such as "bedroom" in the description.
- Price does not change with guests — the API has one price per night for the whole venue, so the total depends on nights only.
- Venue managers cannot book — a manager account only manages venues; to book, a separate customer account is needed.

## Future improvements

### Customers

- **Cancel or change a booking feature:** the API already supports `DELETE` and `PUT /holidaze/bookings/:id`, so customers could cancel a stay or change its dates and guests.
- **Rate a venue after the stay:** let guests leave a rating and a short review after check-out. The API has no guest reviews (the venue rating is set by its owner), so this needs a backend of its own.
- **Chat with the venue manager:** ask questions before booking. The Noroff API has no messages, so this also needs a backend of its own.

### Venue managers

- **Delete a venue with upcoming bookings:** block deleting while guests are staying, or let the guests know their booking was cancelled.
- **Edit a venue with upcoming bookings:** warn the manager when a change affects existing bookings, for example lowering max guests below the number of guests already booked.

### Search and browsing

- **Search by city and country:** the API search only checks the name and description.
- **Filters for amenities and price:** for example Wi-Fi, parking, or "up to $150 per night".
- **Map on the venue page.**
  
### Profile

- **Bio and banner:** the API supports them; now only the avatar can be changed.
- **Check image links before saving:** show a preview and catch broken or private links for avatars and venue photos.

### Code quality

- **Automated tests:** Vitest for date and price helpers, and Playwright for the user stories, in addition to manual testing.

## License

This project was created for educational purposes at Noroff.

## Contact

Marina Kovaleva — [owlet.savvina@gmail.com](mailto:owlet.savvina@gmail.com)
