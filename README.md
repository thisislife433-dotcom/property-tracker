# Property Tracker

A self-hosted web app to manage your real estate portfolio and track recurring outgoings like insurance, council rates, water rates, strata fees, and more.

Built with Next.js 14, Tailwind CSS, and SQLite (via better-sqlite3) — no external database or cloud services required.

---

## Features

- **Property management** — add and manage multiple properties with address, type, purchase price, and purchase date
- **Outgoings tracking** — record recurring or one-off costs against each property
- **Annual cost rollup** — all outgoings are automatically converted to an annual figure regardless of frequency
- **Dashboard** — see total properties and total annual outgoings across your entire portfolio at a glance
- **Per-property view** — drill into any property to see all its outgoings in one table

### Outgoing categories

Insurance, Council Rates, Water Rates, Strata Fees, Land Tax, Maintenance, Repairs, Property Management, Other

### Outgoing frequencies

Weekly, Fortnightly, Monthly, Quarterly, Annually, One-off

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Styling | [Tailwind CSS](https://tailwindcss.com) |
| Database | SQLite via [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) |
| Runtime | Node.js 18+ |

---

## Getting Started

### Prerequisites

- [Node.js 18 or later](https://nodejs.org) — download the LTS version

### Installation

```bash
# Clone the repo
git clone https://github.com/thisislife433-dotcom/property-tracker.git
cd property-tracker

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The SQLite database file is created automatically at `data/property-tracker.db` on first run.

### Production build

```bash
npm run build
npm start
```

---

## Project Structure

```
property-tracker/
├── app/
│   ├── layout.js                          # Root layout with sidebar nav
│   ├── page.js                            # Dashboard
│   ├── globals.css                        # Tailwind base styles
│   ├── api/
│   │   └── properties/
│   │       ├── route.js                   # GET /api/properties, POST
│   │       └── [id]/
│   │           ├── route.js               # GET, PUT, DELETE /api/properties/:id
│   │           └── outgoings/
│   │               ├── route.js           # GET, POST outgoings for a property
│   │               └── [outgoingId]/
│   │                   └── route.js       # GET, PUT, DELETE single outgoing
│   └── properties/
│       ├── new/page.js                    # Add property form
│       └── [id]/
│           ├── page.js                    # Property detail + outgoings table
│           ├── edit/page.js               # Edit property form
│           └── outgoings/
│               ├── new/page.js            # Add outgoing form
│               └── [outgoingId]/
│                   └── edit/page.js       # Edit outgoing form
├── components/
│   ├── PropertyForm.js                    # Create/edit property form
│   ├── OutgoingForm.js                    # Create/edit outgoing form
│   └── DeleteButton.js                    # Inline delete with confirmation
├── lib/
│   ├── db.js                              # SQLite connection + schema init
│   ├── properties.js                      # Property data access functions
│   └── outgoings.js                       # Outgoings data access functions
├── data/                                  # SQLite database (git-ignored)
├── jsconfig.json                          # Path alias (@/)
├── next.config.mjs
├── tailwind.config.js
└── package.json
```

---

## Database Schema

### properties

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| address | TEXT | Street address (required) |
| suburb | TEXT | Suburb |
| state | TEXT | State (ACT, NSW, NT, QLD, SA, TAS, VIC, WA) |
| postcode | TEXT | Postcode |
| property_type | TEXT | House, Apartment, Unit, Townhouse, Commercial, Land |
| purchase_price | REAL | Purchase price in AUD |
| purchase_date | TEXT | ISO date string |
| notes | TEXT | Free-text notes |
| created_at | TEXT | Auto-set timestamp |

### outgoings

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| property_id | INTEGER | Foreign key → properties.id |
| category | TEXT | Insurance, Council Rates, etc. |
| description | TEXT | Free-text description |
| amount | REAL | Dollar amount (required) |
| frequency | TEXT | Weekly / Fortnightly / Monthly / Quarterly / Annually / One-off |
| due_date | TEXT | Next due date |
| paid_date | TEXT | Date paid |
| notes | TEXT | Free-text notes |
| created_at | TEXT | Auto-set timestamp |

---

## Notes

- The `data/` directory is git-ignored — your database stays local and is never committed
- Deleting a property also deletes all its outgoings (cascade delete)
- Annual cost is calculated as: `amount × frequency multiplier` (Weekly = ×52, Fortnightly = ×26, Monthly = ×12, Quarterly = ×4, Annually/One-off = ×1)
