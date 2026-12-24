## seo-local (Steve's rule, Dec 23 2026)

The `seo-local` skill (AgriciDaniel/claude-seo, MIT, pinned v3.0.0) audits local SEO off the website: Google Business Profile, citations and directories, reviews, location pages, local schema, and whether name, address, phone and hours match everywhere (NAP consistency). Only this one skill is installed, not the rest of claude-seo; geo-seo-claude and the Illyism skills cover the rest.

- **Read-only audits.** Fixes to the site go in as local commits, or a work branch and pull request, for review. Merging into main or deploying needs Steve's yes. Listing fixes (Yelp, Google profile, directories) are drafts for Steve: he changes his own listings and never shares logins.
- **Free only.** Skip its optional DataForSEO, Google Maps API and seo-maps parts unless Steve approves a cost. Ignore the author's paid Skool community.
- **Facts only.** Never invent reviews, ratings, hours or addresses. If a listing can't be read without a login, say "not checked".
