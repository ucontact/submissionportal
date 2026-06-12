# uContact Support Portal

Internal portal for submitting uContact issues and dialer list requests.

- Leads select their country and name; their title is filled automatically.
- Managers sign in separately at `/manager/login` using credentials from `.env`.
- Update leads and agents in `src/data/roster.ts` when staffing changes.

```bash
npm install
npm run dev
```

Sessions and submissions use browser `localStorage`. Manager credentials are checked in the browser, so this is suitable only for a trusted internal deployment. Strong authentication and sharing submissions between devices require a backend.

```bash
npm run build
npm run preview
```

## GitHub Pages

Push the repository to GitHub using the `main` branch. In the GitHub repository,
open **Settings > Pages** and set **Source** to **GitHub Actions**. Every push to
`main` will then build and publish the site automatically.

This is currently a browser-only application. Submissions stored in
`localStorage` are available only in the same browser profile; they are not
shared between separate lead and manager devices.
