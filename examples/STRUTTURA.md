# STRUTTURA

- `plugins/` hot-reloadable commands, one file per feature
- `lib/` shared helpers, restart required after changes
- `data/` static assets served by the bot
- `db/` runtime state, never published
- session and credentials stay on the server, never in git

Deploy rule: code changes land on the server and in git together.
