![BCT Cricket · Next.js   /   React   /   TypeScript](docs/cover.svg)

<p align="center"><a href="#how-it-works">How it works</a>　 /　 <a href="#run-locally"><strong>Run locally</strong></a>　 /　 <a href="#try-it">Try it</a>　 /　 <a href="https://github.com/mrjashwanthreddy#selected-projects">All six projects ↗</a></p>

A five-over cricket tournament for **24 teams in four groups**. Follow a six-player squad from registration through organizer review to the public teams list.

## How it works

```mermaid
flowchart TD
  A["Captain submits a squad"] --> B["Registration checks"]
  B --> C["Pending review"]
  C --> D["Approved"]
  C --> E["Rejected"]
  D --> F["Public teams list"]
```

| Stage | Code to read |
| --- | --- |
| Registration | [Multi-step form](src/components/register/multi-step-register.tsx) collects team details, six players and payment evidence. |
| Validation | [Teams API](src/app/api/teams/route.ts) checks the player count, required fields, phone format and duplicate team names. |
| Review | [Admin dashboard](src/app/admin/dashboard/page.tsx) provides the organizer view. |
| Publication | The public GET handler selects approved teams and sorts them alphabetically. |

> [!IMPORTANT]
> **Local prototype.** The [team store](src/app/api/lib/db.ts) is an in-memory array. Data can disappear on a restart or differ across processes. The [Supabase migration](sql/migrations/20240101000000_initial_schema.sql) describes a database schema. Applying it alone does not connect these routes to persistent storage.

## Run locally

Use Node.js 22 and npm. From the repository root, install the locked dependencies.

```sh
npm ci
```

Before starting, configure a private `.env.local` with a unique `JWT_SECRET` and your own `ADMIN_1_USER`, `ADMIN_1_HASH`, `ADMIN_2_USER` and `ADMIN_2_HASH`. The [login route](src/app/api/admin/login/route.ts) expects bcrypt hashes. Override both built-in accounts. Keep all credentials out of version control.

```sh
npm run dev -- --hostname 127.0.0.1
```

## Try it

1. Open [registration](http://127.0.0.1:3000/register) with fictional details. Use synthetic payment references and a mock image only. Do not transfer money.
2. Inspect [the public API](http://127.0.0.1:3000/api/teams). A pending squad should be absent.
3. Sign in at [organizer login](http://127.0.0.1:3000/admin/login), review the squad and approve it. Check the public API again. If the views disagree, check whether the routes share the same in-memory store.
4. Explore [fixtures](http://127.0.0.1:3000/fixtures) and [tournament rules](http://127.0.0.1:3000/rules).

<details>
<summary>Checks before a public event</summary>

Run `npm run lint` and `npm run build`. Replace the temporary store with durable persistence, remove fallback credentials, verify authorization on every admin action and keep payment evidence private. Review every field returned by the public API before collecting real player details.

</details>

---

[Jashwanth Reddy Karumudi](https://github.com/mrjashwanthreddy) · [LinkedIn](https://www.linkedin.com/in/jashwanth-java-developer/)　 ·　 **[Next · Live Chat →](https://github.com/mrjashwanthreddy/realtime-chat)**
