# Forthy

**A native Laravel workbench for macOS, Windows and Linux.**

Run code in the real context of your Laravel app, inspect models, tables, routes and
config, browse your app's files, stream Artisan and follow your logs — from a local
project, Docker, SSH or a Kubernetes pod.

![Forthy Workbench: a warm session, a nested dump tree and the query count](docs/screenshots/workspace.jpg)

## Download

Every release ships macOS, Windows and Linux builds from the same tag.
[All releases](https://github.com/stealthpro/forthy-app/releases) · [Website](https://stealthpro.github.io/forthy-app/)

| OS | Download | First launch | Updates |
| --- | --- | --- | --- |
| macOS 11+, Apple Silicon | [**Forthy-macos-aarch64.zip**](https://github.com/stealthpro/forthy-app/releases/latest/download/Forthy-macos-aarch64.zip) | unzip, then right-click → **Open** (ad-hoc signed) | in-app updater |
| macOS 11+, Intel | [**Forthy-macos-x86_64.zip**](https://github.com/stealthpro/forthy-app/releases/latest/download/Forthy-macos-x86_64.zip) | unzip, then right-click → **Open** (ad-hoc signed) | in-app updater |
| Windows 10 1809+/11, x86_64 | [**Forthy-windows-x86_64-setup.exe**](https://github.com/stealthpro/forthy-app/releases/latest/download/Forthy-windows-x86_64-setup.exe) | run the installer; SmartScreen → **More info** → **Run anyway** | in-app updater |
| Linux x86_64 / aarch64 | [x86_64](https://github.com/stealthpro/forthy-app/releases/latest/download/Forthy-linux-x86_64.AppImage) / [arm64](https://github.com/stealthpro/forthy-app/releases/latest/download/Forthy-linux-aarch64.AppImage) AppImage, or the matching `.deb` | `chmod +x` the AppImage, or `sudo apt install ./Forthy-linux-<arch>.deb` | AppImage: in-app updater; deb: reinstall |

None of the builds is notarized or Authenticode-signed, so the operating system asks once on
first launch; the update payload itself is signature-checked by the app. ARM Windows machines
run the x86_64 installer through the x86_64 emulation built into the OS.

Forthy updates itself from inside the app: accept the update notice, then confirm the
restart. Updating from a 0.13.x build converts the local library on first launch — export
anything you want to move to another computer. Verify a download with the `.sha256` file
next to it:

```bash
shasum -a 256 -c Forthy-macos-aarch64.zip.sha256            # macOS Apple Silicon
shasum -a 256 -c Forthy-macos-x86_64.zip.sha256             # macOS Intel
Get-FileHash -Algorithm SHA256 .\Forthy-windows-x86_64-setup.exe   # Windows PowerShell
sha256sum -c Forthy-linux-aarch64.AppImage.sha256           # Linux
```

The library key lives in the macOS Keychain, the Windows Credential Manager or the Linux
Secret Service (GNOME Keyring / KWallet), so a Linux desktop needs a running keyring for the
first launch. Locks use Touch ID, Windows Hello or the desktop's polkit prompt; a machine
without one simply cannot enable the lock.

## What it does

- **Tinker** — write PHP and run it inside the running application, with structured
  dumps (models, collections, arrays, exceptions) and a query log with bindings and
  timing. Every run is bounded so run history stays small: raw `echo`/`print` text keeps its
  first 1 MB and the note names the size the run really produced, and at most 200 dumps are
  kept (the panel says how many were dropped); a `dd()` tree is not cut by the text limit.
- **Snippets** — save and reuse code, tag destructive snippets, and keep a history of
  every run. A tab that ran something reopens with its result after a restart — a PHP run
  together with the variables it recorded. Export the library and its connections as one
  file, sealed with a passphrase by default.
- **Artisan** — a searchable command list with favorites, streaming output and console
  tabs.
- **Models** — an Eloquent reference for the real app: attributes, casts, relations,
  methods and scopes.
- **Database** — browse tables and views (one alphabetical list) with a typed filter
  builder, page through rows, export, and ask for a row count when you need one;
  the connection picker only offers databases that really exist and already hold tables.
- **Storage** — every disk from `config/filesystems.php` plus the project itself:
  browse folders in a file-manager tab, preview text, CSV, Excel, Word, PDF and images in
  place — with in-preview search over any text-like file, a match counter and arrow
  navigation — download any folder as an archive, upload with a destination-first dialog,
  and delete a file or a whole folder after a confirmation that counts what goes with it.
  `.gitignore`, `.env`-style placeholders and Laravel's other system files stay locked.
  Code in a preview is syntax-highlighted (PHP and Blade, JS/TS, CSS, HTML/XML, SQL, YAML,
  shell, INI and dotfile configs, Markdown, Python, Ruby, Go, Rust, Java, Kotlin, Swift,
  C/C++, C#, GraphQL, Twig, Dockerfile) up to 500 KB, a preview fetches 2 MB of text or
  15 MB of binary data, and a CSV/XLSX header stays flush while the grid scrolls. A
  `.env` file (`.env.local`, `config/.env.production`, …) is the exception: it opens in
  the same masked viewer as the Workbench modal.
  **Project files** open the whole project folder read-only: preview and download any
  source, config or route file — hidden ones like `.env` and `.gitignore` included — on
  this Mac or inside an SSH, Kubernetes or Docker runtime.
- **Workbench** — a connection overview of the real target and runtime, plus the
  project's git state: repository or not, the current branch (or the detached commit),
  the tracked upstream and ahead/behind, and staged, unstaged, untracked and conflicted
  counts. The project `.env` opens from the Runtime card in a read-only modal: `.env` only
  (no `.env.example` comparison), secret-looking values are masked until you reveal them,
  every variable has its own **Copy**, and its find bar with a match counter and arrows
  (`⌘F`) searches the visible rows — so the file never turns into an editor tab.
- **Routes and config** — the actual route table and configuration tree of the running
  app.
- **Logs** — follow channel and daily files, with parsed levels and stack traces.
- **AI & MCP** — an optional local MCP server (unix socket or Windows named pipe + token, no port, no API key)
  lets Claude Code, Cursor and other agents read the project that is open in Forthy —
  schema, models, routes, masked config, git, read-only SQL, files, redacted logs and
  storage — through 14 read-only tools. An agent can propose a SQL query, PHP code or an
  Artisan command: it opens in a tab with a **Proposed by AI** banner and runs only when you
  press Run. With `laravel/boost` installed, Boost's own tools join the same server entry;
  the Boost switch is a saved preference, so it can be turned on before a project is open.
  Any chat can use the one-click **Explain** prompts in Logs, SQL and Artisan instead — no
  network call, no API key.
- **Command palette** — one search over modules, tables, models, routes, snippets and
  past runs.
- **Any target** — local PHP, Docker, SSH (key or password) and Kubernetes pods,
  with contexts, namespaces, pods and containers picked from the cluster's own
  lists; a pod that a rollout replaced is offered again instead of leaving the
  connection broken. The Docker container for a Local or SSH connection is picked
  from a dropdown fed by that target's own `docker ps -a`, and stays typeable when
  the daemon cannot be reached.
- **Docker containers** — when the project runs inside a container (a Docker connection,
  or SSH with a container), a Docker module lists that runtime's containers with ports,
  status and Compose labels. A read-only info modal shows image, command, mounts, working
  directory and lifetime; **Logs** opens a follower tab; **Exec** opens a real interactive
  shell in a tab (`docker exec -it` through a PTY, so Ctrl+C, colours, `less`, arrow-key
  history and typing in any keyboard layout work), and open tabs stay alive while you
  switch around. The shell starts at a compact 11 px with tight line spacing, and
  **Settings → Appearance → Terminal font size** resizes it live.
- **Host terminal** — a real interactive shell on the project's machine, opened from the
  titlebar, the **+** new-tab menu, the command palette or `⇧⌘T` / `Ctrl+Shift+T`: this
  Mac's shell in the project folder for Local and Docker projects, the server's login shell
  for SSH, and a `kubectl exec` shell in the project's pod for Kubernetes. The first shell
  names its target and asks once; opening it again focuses the same tab. It shares the
  Docker Exec terminal — colours, command history, `Ctrl+C`, resize, 5,000 lines of
  scrollback, both themes and the terminal font size setting — and runs SSH and pod shells
  with a UTF-8 locale and `stty iutf8` so non-ASCII typing and Backspace behave. Closing
  the tab, closing the connection or quitting kills the shell; **Restart** reopens an
  exited one, and a failed start shows **Retry**. Tabs are session state and are never
  written to the workspace.
- **Read-only connections** — the connection dialog can mark a connection read-only:
  SQL writes and DDL, PHP and Tinker runs, Artisan commands, Storage uploads and deletes,
  log clearing, the Docker shell and the host terminal are refused by the app, by Rust and
  by the bridge, and the database sessions themselves are opened read-only. A `READ-ONLY`
  pill in the title bar (plus a status-bar entry and shields on the cards and in Workbench)
  shows the policy; **Allow writes for this session…** unlocks it until you close, switch or
  lock the connection, and the unlock is never saved. A production connection asks you to
  type its name before unlocking.
- **Locks** — optionally ask macOS to authenticate with Touch ID or the Mac account
  password before the app opens or before a chosen project does. Locked connections stay
  marked, and Forthy stores only a flag — never a password.
- **Themes** — dark, light or follow the system; editor and terminal font sizes are
  adjustable in Appearance.
- **Updates** — checks the public release feed once an hour, then downloads and installs
  a new version only after you confirm it. Every archive is signature-checked first, and
  **Check for Updates…** in the application menu runs the same check on demand. The restart
  waits while a PHP run, a SQL query or an Artisan command is still going.
- **Safety** — the local library is encrypted at rest (SQLCipher, key in your login
  Keychain), exported connection files are sealed with a passphrase by default, and
  destructive code is flagged and confirmed before it runs. The optional locks are checked
  by macOS without the app ever seeing the password.

## Screenshots

Every frame comes from the same demo project (`acme`) with fictional paths and data.

| Welcome | Database |
| --- | --- |
| ![The first-run window with no saved connections](docs/screenshots/welcome.jpg) | ![The users table filtered to admins, with the structure panel](docs/screenshots/database.jpg) |

| Models | Artisan |
| --- | --- |
| ![The User model: columns, relations and scopes](docs/screenshots/model.jpg) | ![php artisan about in a console tab](docs/screenshots/artisan.jpg) |

| Routes | Config |
| --- | --- |
| ![The /users route: middleware, resolved URL and route() helper](docs/screenshots/routes.jpg) | ![config/app with the application key masked](docs/screenshots/config.jpg) |

| Logs | Snippets |
| --- | --- |
| ![The read-only log viewer with an expanded stack trace](docs/screenshots/logs.jpg) | ![The snippet library with the Revenue this month snippet open](docs/screenshots/snippets.jpg) |

| Command palette | Settings |
| --- | --- |
| ![Searching for user across models, tables, snippets and runs](docs/screenshots/palette.jpg) | ![Settings: theme, font size and editor options](docs/screenshots/settings.jpg) |

| SQL console | Docker |
| --- | --- |
| ![SQL console with a two-statement script and both result sets](docs/screenshots/sql.jpg) | ![The Docker module: containers with state, ports and Compose labels, and an Exec shell](docs/screenshots/docker.jpg) |

### Host terminal

A real shell on the project's machine — this Mac for Local and Docker projects, the
server's login shell for SSH, or a `kubectl exec` shell in the project's pod. Open it from
the titlebar button, the **+** new-tab menu, the command palette or `⇧⌘T` / `Ctrl+Shift+T`;
the first shell names its target and asks once. It uses the same interactive terminal as
Docker Exec, keeps running while you switch tabs, and ends when you close the tab, close
the connection or quit. Read-only connections refuse it until you allow writes for the
session.

![Host terminal: a shell on this Mac in the project folder, with pwd and ls output](docs/screenshots/terminal.jpg)

### AI & MCP

Settings → **AI & MCP** turns the optional local server on, picks its read-only tool
groups and proxies Laravel Boost when the project has it. Nothing is exposed until the
switch is on. The Workbench card shows the live state — **Live**, **Not listening** or
**Off** — with the attached client count and whether Boost is proxied, and opens the
section directly.

![Settings → AI & MCP: the local server is on, with its read-only tool groups](docs/screenshots/ai.jpg)

### Files and disks

Storage browses the disks of the running application: previews images, CSV, Excel, Word
and PDF files in place, finds text inside a preview with a match counter and arrow
navigation, downloads any folder as an archive, uploads into the folder you pick and
deletes files or folders after a counted confirmation. A text preview is
syntax-highlighted up to 500 KB and fetches 2 MB of text (15 MB of binary data), and its
CSV/XLSX header stays flush with the top of the grid while scrolling. Project system files
(`.gitignore`, `.env*`, `.htaccess` and friends) show a lock instead of a delete action.

![CSV preview with search in the Storage modal](docs/screenshots/storage.jpg)

Project files browse the whole project read-only, without the Laravel disks: one tab per
project, the same preview modal and download, and no write action at all. Hidden entries
such as `.env`, `.gitignore` and `.git` are ordinary rows; a `.env` file opens in the same
masked viewer as the Workbench modal (values hidden until **Show secrets**, each one
copyable), and symbolic links are never followed.

![Read-only project file manager](docs/screenshots/project.jpg)

### Completions from the running app

The editor completes config keys from the running application, not from a copy of the
config files.

![PHP completion for config keys from the running application](docs/screenshots/editor.jpg)

## Requirements

- macOS 11 or later (Apple Silicon or Intel)
- PHP 8.1+ on the host, or a Docker, SSH or Kubernetes target
- A Laravel 10–13 project

## Install

1. Download the zip from [Releases](https://github.com/stealthpro/forthy-app/releases).
2. Unzip it and open `Forthy.app` (right-click → Open on the first launch).
3. Add a connection: a local project, Docker, SSH or Kubernetes.

## Privacy

Connections, snippets and settings stay on your machine. SSH passwords live in memory
only, and the optional app/connection locks store a flag while macOS performs the
authentication. There is no telemetry, and your code is not sent anywhere. The only automatic
network request is the update check: it fetches a signed manifest from the public GitHub
release, which reveals your IP address and the Forthy version as any HTTPS request does,
and nothing about your projects. The optional MCP server is local (a unix socket with a
token), and the **Explain** prompts are text you copy yourself, so their contents go only
where you paste them. Automatic checks can be turned off in Settings → Behavior.

## Support

Bugs and feature requests: [open an issue](https://github.com/stealthpro/forthy-app/issues).
Please include the Forthy version, macOS version and connection type, and remove passwords,
keys and customer data from anything you paste.

Security problems: follow [SECURITY.md](SECURITY.md) and report them privately — never in a
public issue.

## License

Proprietary. All rights reserved. The binary may be downloaded and used as-is;
redistribution and modification are not permitted. See [LICENSE](LICENSE).
Third-party components and their licenses are listed in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md); the full texts ship with the
release. See [CHANGELOG.md](CHANGELOG.md) for the release history.
