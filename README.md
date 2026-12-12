# Job Alert Bot

Job Alert Bot collects job listings from [JobThai](https://www.jobthai.com/) and posts job alerts to Discord. It parses listing pages with Cheerio and stores job records in Supabase.

## Discord notification preview

![Job Alert Bot notification in a Discord channel](docs/images/job_alert_blurred.png)

## How it works

1. The collector fetches JobThai listing pages and parses the HTML with Cheerio.
2. Job records are stored in PostgreSQL through Supabase.
3. The bot posts job alerts in Discord so members can open the original listings.

## Tech stack

| Tool | Role |
| --- | --- |
| Cheerio | Parses JobThai listing pages |
| Supabase (PostgreSQL) | Stores job records |
| Discord | Delivers job alerts |

## Local setup

1. Open the project directory and install dependencies. Use `npm ci` if the repository has a `package-lock.json`.
2. Set up a Supabase project and initialize the job table using the schema expected by the collector.
3. Configure the Supabase connection and the Discord destination using the environment variables read by the project. Keep credentials out of Git.
4. Run `npm run` to see the scripts available in `package.json`, then run the collector. Confirm that a job record appears in Supabase and that an alert reaches your test channel.

## Roadmap

- [ ] Add a second job source and map its listings into the same format as JobThai.
- [ ] Use a database constraint on `(source, source_job_id)` to prevent repeated imports of the same listing from one source.
- [ ] Let each Discord server configure its own alert channel and job filters.
- [ ] Track deliveries per job and channel to prevent repeated notifications when a run is retried.
