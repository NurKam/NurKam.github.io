# Student Analytics Dashboard (GraphQL SPA)

Single-page dashboard for viewing learning analytics: profile data, program progress, audits, project outcomes, and interactive visualizations. Data is fetched via GraphQL and access is protected with JWT authentication.

## Features

- **Authentication**: sign-in, error handling, session storage, logout
- **Profile**: base profile fields + expandable additional details
- **Program analytics**: program-specific XP, level, and transaction counts with detail popups
- **Global statistics**: audit ratio, audits summary, successful/failed projects
- **Participants**: search by login/name + teamwork analytics popups
- **Graphs**:
  - **Activity heatmap** (SVG)
  - **Progress line chart** (SVG)

## Tech stack

- **Frontend**: HTML, CSS, Vanilla JavaScript (ES modules)
- **API**: GraphQL + JWT authentication

## Project structure

```text
.
├── index.html
├── images/
├── scripts/
│   ├── main.js
│   ├── config.js
│   ├── api/
│   ├── app/
│   ├── components/
│   └── utils/
└── styles/
```

## Setup & run

### Prerequisites

- Modern browser
- Any static HTTP server for local development

### Local run (static server)

From the project root, start a local server (example with Python):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Configuration

API endpoints are configured in `scripts/config.js`:

- `AUTH_URL`: authentication endpoint
- `GRAPHQL_URL`: GraphQL endpoint

If your API is hosted elsewhere, update these values accordingly.

## Audit checklist (Functional)

### Login

- **Invalid credentials**: submit the form with wrong login/password → verify an **error message** is shown under the form.
- **Valid credentials**: sign in with correct credentials → verify you are redirected to the profile page.

### Profile sections (required)

Verify the profile page contains:

- **Profile Information**
- **Select Program**
- **Global Statistics**
- **Graphs section** with at least **two SVG graphs**

### Data accuracy (GraphiQL / API verification)

Use the API’s GraphQL explorer (GraphiQL/GraphQL playground) to cross-check:

- **Profile fields** match `user { id login firstName lastName email createdAt attrs }`
- **Audit ratio** matches `user { auditRatio totalDown totalUp totalUpBonus }`
- **Audits aggregates** match the `audits_aggregate` queries
- **Transactions** used by graphs match the `transaction` queries (type `xp`)

### Graph accuracy

- **Activity heatmap**: counts should reflect how many XP transactions exist per day/hour bucket.
- **Progress line chart**: cumulative XP should match the sum of all XP transactions up to each date.

### Hosting / domain access

- Open the hosted domain and verify the app loads and authentication works end-to-end.

### Logout

- Click **Logout** and verify:
  - you return to the login screen
  - protected profile data is no longer accessible without signing in again

## Notes

- This project requires **valid credentials** to access personal data.
- If your API is on a different domain, it must allow browser access (CORS) for auth and GraphQL requests.