# Changelog

## 0.17.0 — 2026-12-16

A real terminal on the project's machine — this Mac, the SSH server or the Kubernetes pod.

- **Host terminal** — open a shell from the titlebar, the **+** new-tab menu, the command
  palette or `⇧⌘T` / `Ctrl+Shift+T`. Local and Docker projects open a shell on this Mac in
  the project folder; SSH opens the server's login shell in the project folder (or the
  server's home when PHP runs in a container there); Kubernetes opens a shell in the
  project's pod with `kubectl exec`. The first shell names its target and asks once;
  opening it again focuses the same tab instead of starting a second shell.
- **The same interactive terminal as Docker Exec** — colours, command history, `Ctrl+C`,
  resize, 5,000 lines of scrollback, both themes and the Settings terminal font size. SSH
  and pod shells get a UTF-8 locale and `stty iutf8`, so non-ASCII typing and Backspace
  behave there too. **Restart** reopens an exited shell and a failed start shows **Retry**.
- **Safe by default** — closing the tab, closing or switching the connection, or quitting
  kills the shell. Tabs are session state: they are never written to the workspace or
  reopened after a restart. A read-only connection disables the button and menu entry and
  refuses the start in Rust; **Allow writes for this session** unlocks it until the session
  ends.

The Windows and Linux builds are still unsigned.

## 0.16.3 — 2026-12-04

The window has one top row instead of two, and the Linux window buttons become native circles.

- **The application menu moves into the titlebar** on Linux and Windows — the native GTK/HMENU
  menu bar above the window is gone; a **☰** menu in the titlebar holds **Check for Updates…**,
  **Lock Now**, **Ask for Password on Launch** and **Quit Forthy**. `Ctrl+Shift+L` locks the app
  without a native accelerator. macOS keeps its system menu bar unchanged.
- **Linux window buttons look like GNOME** — minimize, maximize and close are 25 px circles with
  crisp CSS-painted glyphs and the Adwaita red close on hover, inset from the window edge instead
  of glued to it. Windows keeps its familiar strips.

The Windows and Linux builds are still unsigned.

## 0.16.2 — 2026-12-04

Duplicate a line or a selection in the editor with the shortcut you already know from PhpStorm.

- **`⌘D` / `Ctrl+D` duplicates** — in the PHP editor and in the SQL console. With a selection
  the selected text is copied right after itself and the copy stays selected, so pressing it
  again keeps duplicating; without a selection the current line is duplicated below with the
  caret in the same column. A last line without a trailing newline gets one, CRLF files stay
  CRLF, and several carets duplicate all of their lines in one undo step. Read-only source
  tabs ignore the key.
- **Faster releases for Windows and Linux** — the Windows build no longer spends time on LTO
  and skips a duplicate `npm ci`, and both Linux architectures build at the same time, so a
  release reaches the update feed sooner.

The Windows and Linux builds are still unsigned.

## 0.16.1 — 2026-12-03

Intel Macs get their own build, every installer carries the license texts it distributes, and
the download page picks the right file for your machine.

- **Intel Macs are supported** — a native `x86_64` build for `Forthy-macos-x86_64.zip` ships
  next to the Apple Silicon one, with its own signed update payload; the in-app updater and
  `latest.json` know both architectures, so an Intel Mac updates itself like any other build.
- **Third-party license texts travel inside the app** — the macOS app bundle, the Windows
  installer and the Linux AppImage and `.deb` now contain the OSS notices they distribute, not
  only the separate `Forthy-<version>-licenses.zip` asset. Nothing changes in the UI; the
  notices are simply where the licenses require them to be.
- **The download page chooses for you** — the main button shows your system's icon and the
  matching build, and the arrow next to it lists every other build (macOS Apple Silicon and
  Intel, Windows, Linux AppImage and `.deb`). The same button appears in the site header and
  the install section.
- **Faster releases** — the five-platform release build now takes about 15 minutes instead of
  48 (one shared frontend build, warm caches and the Windows build overlapping the Linux
  ones), so fixes reach the update feed sooner.

The Windows and Linux builds are still unsigned, and the Windows Hello / polkit locks are
covered by code and unit tests but not verified interactively in CI.

## 0.16.0 — 2026-12-02

Forthy now runs on Windows and Linux with the same features it has on macOS.

- **Windows and Linux builds** — an NSIS installer for Windows x86_64 (ARM Windows runs it
  through the x86_64 emulation built into the OS) and AppImage + `.deb` for Linux x86_64 and
  aarch64, all built from the same tag as the macOS app and published in one release.
- **The library key lives in the system store** — Windows Credential Manager, Linux Secret
  Service (GNOME Keyring / KWallet), macOS Keychain. A machine without a working store gets a
  clear `library-key` error instead of a plaintext key file; the SQLCipher library itself is
  unchanged.
- **Locks use the system prompt** — Windows Hello on Windows, polkit on Linux, Touch
  ID/LocalAuthentication on macOS, behind the one `ensureUnlocked` gate; a machine without a
  policy simply cannot enable the lock.
- **MCP over a local socket or pipe** — the read-only server listens on a unix socket with a
  `0600` token on macOS/Linux and on a named pipe with a user-profile token on Windows;
  `forthy --mcp` works the same way everywhere.
- **Native PHP and tool discovery** — PATH plus Herd, Laragon, XAMPP and scoop on Windows,
  `/usr/bin`, snap, mise/asdf and Herd Lite on Linux, Docker on all three platforms. SSH on
  Windows uses a per-command askpass (no ControlMaster), as documented.
- **Own window chrome and menus** — Windows and Linux draw the minimize/maximize/close
  buttons themselves and get a **Forthy** menu (Check for Updates, Lock Now, Ask for Password
  on Launch, Quit); macOS keeps its overlay titlebar and traffic lights.
- **One update feed** — `latest.json` names macOS arm64, Windows x86_64 and Linux
  x86_64/arm64; Windows updates from the NSIS installer, Linux from the AppImage.
- **Fixes found by the Windows runs** — the project file browser no longer rejects every
  folder on Windows (path separators), and the SSH config parser keeps Windows path
  separators in `Include` lines.

Known caveats: the Windows and Linux builds are unsigned (SmartScreen asks once; the AppImage
needs `chmod +x`), Windows ARM64 is not shipped separately (run the x86_64 build), and the
Windows Hello / polkit locks are covered by code and unit tests but were not verified
interactively in CI — its VM has no Hello and its container has no polkit agent.


## 0.15.1 — 2026-11-30

A smaller AI & MCP release: the server and its prompts stay, the copyable project snapshot
goes, and the two surfaces that remain got clearer.

- **The AI context pack is gone** — the one-click **Explain** prompts in Logs, the SQL
  console and the Artisan dialog already copy what you are looking at into any chat, and the
  MCP server gives an agent the project on demand, so the separate read-only snapshot was a
  second way to do the same thing. Nothing else changed for Explain or MCP.
- **Boost can be turned on in advance** — **Use Laravel Boost tools** is an app-wide
  preference now: it can be saved before a project is open or before `laravel/boost` is
  installed, and the proxy starts by itself when a project with a supported installation is
  open. Only an installed but too-old Boost disables the switch, and the panel says why.
- **The Workbench AI & MCP card** — a proper status card instead of a row of text: an icon,
  a **Live** / **Not listening** / **Off** state with a dot, the client count and whether
  Boost is proxied, plus a full-width **Open MCP settings** button that reads as a button.

## 0.15.0 — 2026-11-30

An AI-native release: Forthy prepares context for the assistant you already use, with no
model inside the app, no API key and no listening port.

- **AI context pack** — a read-only snapshot of the open project for any chat: runtime
  facts, schema, models, routes, config with secrets masked, git state and the Artisan list;
  logs and storage are opt-in. Copy it or save `.md`/`.json` — nothing leaves the machine
  except the text you paste.
- **Explain prompts** — the Logs viewer, the SQL console and the Artisan dialog copy a ready
  prompt with the visible error, query or command and its project context. No model call,
  nothing runs.
- **MCP server** — an optional local server (unix socket + `0600` token, no TCP port, no API
  key) lets Claude Code, Cursor and other agents read the project open in Forthy through 14
  read-only tools: schema, models, routes, masked config, git, read-only SQL, project files,
  redacted logs and storage. Off by default, with per-group switches and a call audit.
- **Agents propose, you run** — with the Proposed actions group an agent can hand over a SQL
  query, PHP code or an Artisan command. It opens in a tab or the Artisan dialog with a
  **Proposed by AI** banner and runs only when you press Run, with the usual destructive
  confirmation and read-only guard.
- **Laravel Boost** — if the project has the official `laravel/boost` package, Forthy shows
  its version and can proxy Boost's own MCP tools through the same server entry, so the
  agent needs one server in its config. Forthy never installs or runs Boost; on a read-only
  connection only Boost tools marked read-only are exposed.
- **One AI & MCP section** — the context pack and the MCP server share Settings → AI & MCP;
  the Workbench card shows whether the server is on and how many agents are attached, and
  the command palette opens the section. The task guide is in `docs/AI.md` (English) and
  `docs/AI.ru.md` (Russian).
- **Fixes** — the app no longer crashes on launch when MCP was left enabled, reopening a
  saved project publishes it to MCP tools again, and an unwritable local library now says so
  clearly instead of reporting a raw SQLite error.

## 0.14.6 — 2026-11-28

A safety release: a connection can be marked read-only, so exploring a live server cannot
change it by accident.

- **Read-only connections** — the connection dialog has a **Read-only connection** switch.
  While it is on, SQL writes and DDL, PHP and Tinker runs, every Artisan command, Storage
  uploads and deletes, **Clear log** and the Docker shell are refused by the app and by the
  bridge, and the SQL sessions themselves are opened read-only
  (`SET SESSION TRANSACTION READ ONLY` / `PRAGMA query_only = ON`), so a statement that
  slips past the interface still cannot write. Reading — paging, exports, logs, previews,
  git and diagnostics — keeps working.
- **You can see it** — a `READ-ONLY` pill in the title bar (its menu offers **Allow writes
  for this session…**, **Edit connection…** and **Lock writes again**), an entry in the
  status bar, a shield on the start-page cards and in Workbench, banners in SQL, Artisan
  and Storage, and inactive action buttons that say why. A production connection
  (`APP_ENV=production`) asks you to type the connection name before unlocking.
- **The unlock lasts one session** — **Allow writes for this session…** turns the pill into
  `WRITES ON`; closing, switching or locking the connection (or **Lock Now**) turns it back,
  and the unlock is never saved. Exported connection files keep the flag.
- **A cleaner Docker log tail** — the log tab has a compact **Tail** menu with the numbers
  50, 100, 200, 500, 2 000 and 5 000 (200 by default); picking one restarts the stream at
  that tail.

## 0.14.5 — 2026-11-27

A branding follow-up: one sign everywhere, and a connecting screen that explains itself.

- **One brand mark** — the icon released in 0.14.4 is now the mark inside the app too: the
  titlebar, the start page, the splash and the lock screen render the same icon set instead
  of a hand-drawn chevron square, so a future icon change reaches them automatically.
- **The new icon on the site** — the favicon, the Apple touch icon, the social card and the
  header/footer logo are derived from the same icon set and no longer carry the old chevron.
- **A clearer connecting screen** — opening a saved project shows a card with the app icon,
  the project's runtime and path, an elapsed counter next to an indeterminate bar, and a
  **Cancel** button; the decorative terminal glyph is gone, and so is the copy that promised
  to read models, schema and routes before that actually starts.

## 0.14.4 — 2026-11-26

A branding release: the app finally looks like Forthy.

- **New app icon** — an italic F in the panel colour with a white chevron of the same size,
  slightly overlapping the top arm, on the same violet-to-blue gradient as the brand mark in
  the title bar. The whole icon set (macOS `.icns`, Windows `.ico` and tile logos, Android and
  iOS launchers) was rebuilt from a single 1024 px source, and the web favicon follows.
- **Docs** — the project roadmap is now two files: a short status file and the full archive
  of released work, so the current state is easier to find.

## 0.14.3 — 2026-11-26

A database release: views are browsable, and a row count never holds a table hostage.

- **Views in the Database module** — tables and views are one alphabetical list; a view is
  marked `VIEW` and opens like a table: rows, search, sorting, filters and CSV/JSON export.
  Its structure panel shows columns only, because a view has no indexes or foreign keys.
- **Row counts on demand** — opening a table no longer runs a full `COUNT(*)`: the first
  page appears immediately and a **Count rows** button returns the exact number for the
  current search and filters. The same button in the model dialog counts that model's rows,
  so soft-deleted rows are excluded the way the model itself excludes them.
- **Large or distant databases no longer blank a page** — the eager count used to share the
  request deadline with reading the page, which is why a model over a view could fail with
  "Could not load this table" on a slow server. Both cases now show data first and count
  only when asked.

## 0.14.2 — 2026-11-26

A library release: the start page stopped reordering itself, and connections can be arranged by hand.

- **Connections stay where they were added** — the start page and the connection switcher keep
  the order the connections were created in, and opening a project no longer moves its card.
  Pinned cards stay on top in the order they were pinned.
- **Arrange connections by hand** — drag a card by the grip in its bottom-left corner (or focus
  the grip and press ↑/↓) to move it: in **Pinned** that arranges the pins, below it the rest of
  the list. The layout is saved for this Mac, the switcher follows the same order, and a pinned
  card stays pinned — dragging never moves a card between the two groups.
- **Save without connecting** — the connection dialog now has **Save** next to **Save &
  connect**: it stores the name, target, ENV and module choices without opening the project,
  leaves "Last opened" untouched, and a new connection is added to the library without being
  probed or opened.

## 0.14.1 — 2026-11-25

A small usability release: container selection, log paths and the exec terminal.

- **Pick the Docker container from a list** — the Local and SSH connection dialogs now
  offer the target's containers in a dropdown: the local Docker daemon, or the server's
  daemon over ssh when PHP runs in a container there. Options show the image, state and
  Compose service; the field stays typeable when the daemon or server cannot be listed,
  and picking a local container still detects the project path inside it.
- **Custom log paths can always be removed** — the remove action deletes exactly the
  saved entry, so a relative path typed by hand no longer stays in the connection behind
  a false "removed" message. A custom path that points at a file a channel already lists
  stays visible with a note instead of disappearing, so it too can be removed.
- **The exec terminal is denser and adjustable** — it starts at 11 px with tighter line
  spacing, and **Settings → Appearance → Terminal font size** (9–20 px) changes it for
  open shells without restarting them.

## 0.14.0 — 2026-11-25

A security release: the local library and exported connection files are now encrypted.

- **Connection exports are sealed** — the export dialog protects the file with a
  passphrase by default (Argon2id + XChaCha20-Poly1305). The passphrase is never
  stored; importing a sealed file asks for it first, and a wrong passphrase changes
  nothing. Plain exports still import.
- **The local library is encrypted** — connections, snippets, run history and Artisan
  output live in a SQLCipher database whose key is created on first launch and kept in
  your login Keychain. The key never reaches the library file, an export or a log, and
  it does not sync or migrate to another Mac. The first launch converts an existing
  library in place and deletes the plaintext copy once the encrypted one opens; an
  interrupted conversion is completed or rolled back on the next launch. A copied
  `forthy.sqlite` no longer opens without the Keychain item, so moving machines goes
  through a sealed export.
- **The sidebar header keeps its height** — switching between Snippets and Recent runs
  no longer shifts the panel.
- The app is about 3.3 MB larger because SQLCipher and its vendored OpenSSL are
  compiled in.

## 0.13.2 — 2026-11-24

A polish release: the app starts faster, sessions stop when they should, and the interface
is quieter and more accessible.

- **A faster start** — the window and shell paint before the editor loads; Monaco and the
  container terminal now load on demand. The first frame needs about a fifth of the previous
  JavaScript, and the app is ~40% smaller.
- **Sessions die with their connection** — closing or deleting a connection, or quitting,
  stops its PHP bridge, SQL consoles, Artisan children and Docker panes; a `queue:work` no
  longer outlives the app. A finished run is kept even when the history file cannot be
  written.
- **SQL consoles are independent** — each run has its own identity, so Stop in one tab
  leaves the other query running, and duplicate runs cannot take each other's place.
- **Secrets leave less trace** — the per-connection merged config cache lives in a private
  directory, environment values reach PHP over stdin instead of the process list, and the
  remote bridge no longer uses a predictable temporary path. Connection export leaves
  environment variables out unless you opt in.
- **Keyboard and accessibility** — Cmd+K works from inside the editor, the palette and Quick
  Open keep focus and stay behind an open dialog, log rows are one tab stop
  (arrows/Enter/C), export menus close on Escape or an outside click, a missing project path
  is blocked in the dialog, and muted text and control borders meet WCAG AA in both themes.
- **A light launch that stays light** — the boot splash follows the last theme instead of
  flashing dark, and the missing favicon is real now.
- **Repair instead of a crash** — a damaged local library is moved to
  `forthy.sqlite.corrupt-<timestamp>` and the app opens with a fresh one.
- **Tables and Storage** — tables whose SQLite driver returns gapped index keys open again
  instead of failing with "Could not load this table"; file and folder rows in Storage share
  one height, and their row actions appear on hover or keyboard focus.
- **Your typing stays yours** — search fields, filters, paths, config keys and both editors
  opt out of macOS autocorrection, automatic capitalisation and spell checking, so a query
  like `key` is never rewritten.
- README and site screenshots were recaptured for the new contrast palette.

## 0.13.1 — 2026-11-24

Typing in the container shell works again, including in a non-English keyboard layout.

- **Command history** — the Exec shell starts `bash` when the image ships it (`sh`
  otherwise), so ↑/↓ recall previous commands instead of printing `^[[A^[[B`, and Backspace
  erases a whole character.
- **Non-ASCII input** — a container that starts its shell without a locale now gets a
  working UTF-8 one (`C.UTF-8`): before, readline in a C locale split the bytes of a UTF-8
  letter, so a typed `д` appeared as `:´`, Enter erased the line with a beep instead of
  running the command, and converting a word with the keyboard-layout hotkey (⌃⌘) left a
  broken line. Images that already set a UTF-8 locale keep their own, and images without
  `locale` (Alpine/musl) are untouched.
- No new screenshots: no README or site frame shows the exec terminal.

## 0.13.0 — 2026-11-24

The container that runs your project is now inspectable and enterable from the app.

- **Docker module** — when the project runs in a container (a Docker connection, or SSH
  with a container), a new Docker module lists that runtime's containers with their ports,
  state and Compose project/service. Hovering a row offers **Info**, **Logs** and **Exec**,
  and a row click opens the read-only summary (image, command, working directory, mounts,
  lifetime); a stopped container cannot start a shell.
- **A real terminal** — **Exec** opens an interactive shell in a tab through a real PTY
  (`docker exec -it`, or `ssh -tt … docker exec -it` on a remote server), so Ctrl+C,
  colours and full-screen programs work. Open shells stay mounted while you switch tabs,
  the scrollback survives, and a second Exec on the same container only focuses the tab.
- **Logs in a tab** — follow `docker logs` with stdout and stderr separated, Pause/Resume,
  a timestamps toggle, Copy, Clear and a bounded buffer; closing the tab stops the stream.
- **Terminal input fixed** — typing after a keyboard-layout switch no longer duplicates or
  drops characters, and Backspace in the container shell erases a whole character: the tty
  starts with `stty iutf8`, so the command that runs is the one on screen.

## 0.12.19 — 2026-11-22

Every `.env` file now opens in one viewer, wherever it lives.

- **One `.env` viewer everywhere** — the Workbench Environment modal and a **Project
  files** (or disk) preview of `.env`, `.env.local`, `config/.env.production` and the rest
  behave the same: secret-looking values (`APP_KEY`, `DB_PASSWORD`, tokens) are masked
  until **Show secrets**, every variable has its own **Copy** that copies the value alone,
  and the find bar searches only what is on screen — a masked secret cannot be confirmed
  by a query.
- **`.env` only in the Workbench modal** — the `.env.example` comparison tab, the fallback
  to the example file and the redundant **Copy path** button are gone; the path is in the
  subtitle. A project without `.env` shows a plain empty state.
- **Storage previews stay read-only** — a dotenv file previews as the same masked rows
  instead of a syntax-coloured text dump, and **Copy path**, **Reload** and **Download**
  stay in the Storage footer where they were.

## 0.12.18 — 2026-11-22

A run now says what it cut, a file preview colours the code, and a tab comes back with the
result it had.

- **A truncated run says so** — raw `echo`/`print` output still keeps its first 1 MB, but
  the note now names the size the run really produced ("… output truncated at 1 MB of
  12.4 MB"), and the cut lands on a character boundary, so the output never ends in a
  broken character. At most 200 dumps are kept per run and the panel says how many were
  dropped; a `dd()` tree itself is not cut by the text limit.
- **Syntax highlighting in the file preview** — a code file opened from **Project files**
  or from a disk is coloured with the same grammars as the editor tabs: PHP and Blade,
  JavaScript/TypeScript, CSS/SCSS/Less, HTML/XML, SQL, YAML, shell, INI and `.env`,
  Markdown, Python, Ruby, Go, Rust, Java, Kotlin, Swift, C/C++, C#, GraphQL, Twig and
  Dockerfile.
- **More text, still quick** — the preview fetches 2 MB of text instead of 1 MB and keeps
  the colours up to 500 KB; a larger file is shown as plain text, because colouring it
  would make the modal open with a pause. Binary previews stay at 15 MB and **Download**
  still returns the whole file.
- **A run tab comes back with its result** — a tab where you pressed **Run** now keeps the
  id of its run, so after a restart it reopens with the result instead of an empty pane. A
  PHP run also shows the variables it recorded with that run, labelled as recorded rather
  than live.
- **Sticky table header** — the CSV/XLSX header in a preview stays flush with the top of
  the scrolling area instead of leaving a sliver of a row above it.

## 0.12.17 — 2026-11-22

Hidden project files are visible in the read-only project browser, history stops opening
duplicate tabs, and an update can no longer restart the app in the middle of a run.

- **Hidden files are ordinary files** — **Project files** now shows the project as it is:
  `.env`, `.env.local`, `.gitignore`, `.gitattributes`, `.editorconfig`, `.git` and every
  other hidden entry are normal rows, previewed as plain read-only text and downloadable
  like anything else. Symbolic links are still never listed or followed. The Workbench
  Environment modal keeps its masked viewer for secret values.
- **One run, one tab** — opening the same SQL run or Artisan run from history again
  activates the tab that is already open instead of adding a second copy of it, including
  after a restart.
- **A history tab shows its result again** — after a restart or a reconnect, a tab opened
  from history re-reads its run and fills the result grid or the console output, so it no
  longer comes back empty.
- **No restart while work is running** — **Restart and install** stays disabled while a PHP
  run, a SQL query or a live Artisan console is going, and the dialog says why. It becomes
  available again as soon as that work finishes or is stopped.

## 0.12.16 — 2026-11-21

Storage can now browse the whole project folder, not only the application's disks.

- **Project files** — a new read-only entry at the top of the Storage sidebar opens the
  project itself: one tab per project with breadcrumb navigation, folders first, sizes and
  modification times. Any file is previewed in the same modal as a disk file and downloaded
  to this Mac; nothing is ever written, uploaded, renamed or deleted there.
- **Works on every connection** — a local project (and Docker with a project folder) is
  listed on this Mac, while an SSH, Kubernetes or container-only Docker project is listed
  and read by PHP inside the runtime. It does not need the warm Laravel bridge, so a dead
  session or an unreadable disk does not stop it.
- **Stays safe** — symbolic links are never followed, `.env` files stay hidden (the
  Workbench Environment modal is still their only viewer), `..` and absolute paths are
  refused, and one folder shows at most 2,000 entries.

## 0.12.15 — 2026-11-21

Every open tab now survives a restart, and installing an update no longer drops you on the
start page.

- **Artisan console tabs come back** — a console tab was the only kind that closed on restart
  or reconnect, because only its live process existed and that cannot be saved. The tab is now
  stored by its run, and after a restart it shows the same command with the output and exit
  status from the Artisan history; **Run again** works on it. A command that was still running
  when the app closed opens as **interrupted**, with a note that its output was not kept,
  instead of a stale or empty result.
- **A reconnect keeps live consoles** — reconnecting the same connection re-reads the
  workspace but leaves the consoles that are still streaming (and the active tab) in place.
- **Installing an update returns to the same workspace** — **Restart and install** is not a
  quit, so the relaunched app reopens the connection that was open, with its tabs. If the
  start page was showing at that moment, it comes back to the start page; a failed install
  leaves the next normal launch unchanged.
- **The corner notice steps aside** — while the update dialog is open, the "Forthy … is
  available" notification no longer renders behind it.

## 0.12.14 — 2026-11-19

The footer buttons on a connection card now sit in the same corner as the pin.

- **Footer icons moved to the corner** — edit and delete keep the same 5–6 px inset from the
  card border as the pin in the top-right corner, instead of sitting further in along a
  centred footer. The footer line moves down with them, and a hovered icon stays inside the
  rounded corner.

## 0.12.13 — 2026-11-19

The connection cards on the start page are easier to scan, and hovering one no longer hides
its own title.

- **Actions left the title** — hovering a card used to paint pin, edit and delete on top of
  the connection name. Edit and delete now sit in the card footer, and the pin has its own
  corner.
- **The pin moved to the top-right corner** — a pinned card keeps a visible accent pin there
  and one click unpins it; hovering any other card reveals the pin in the same corner, so
  pinning no longer needs hunting in the footer. No lone icon floats at the end of a row.
- **Names and targets read better** — the name is slightly larger, may wrap to two lines and
  keeps the full value in a tooltip; the target line (host, container, pod or path) is
  brighter with a tooltip, and the footer shows the kind with its colour dot and when the
  connection was last opened, with the exact date in a tooltip. Cards in a row line up their
  footers.
- **Kinds and pinning are visible** — the kind tile is tinted per target (local, SSH, Docker,
  Kubernetes), and a pinned card gets a violet border and a soft tint.
- **Keyboard fix** — pressing Enter on a card action no longer opens the connection too.

## 0.12.12 — 2026-11-19

The snippet header is cleaner, and Forthy reopens in the window where you left it.

- **No duplicate creation button** — the `+` at the top of the Snippets panel duplicated
  the **PHP** button inside it. Creating a snippet still works through the **PHP** and
  **SQL** buttons, and import/export keep their icons.
- **No "local" marker** — the header read "N snippets · local", but the library always
  lives in Forthy's own local database and is shared by every connection and project, so
  the suffix told nothing.
- **The window is remembered** — Forthy reopens with the same size and position, on the
  same monitor, in fullscreen or maximized mode if that is how you left it. If that
  monitor is no longer connected, the window opens on the main display instead of
  off-screen.

## 0.12.11 — 2026-11-19

Long-running work is never cut off by the app, a running tab cannot be lost, and SQL
results and snippets get the controls they were missing.

- **Runs finish on their own** — PHP code, SQL queries, exports, **Show more** and Artisan
  commands no longer carry a built-in deadline: a script can run for hours, like
  `php artisan tinker`. **Stop** still ends it instantly. Timeouts stay available as
  optional settings under Settings → Runner; empty (the default) means no limit, and an
  existing install keeps them empty after the update.
- **A running tab is protected** — it shows a spinner and cannot be closed; closing the
  window, quitting or switching connections warns once and stops the work first. SQL tabs
  got their own **Stop**.
- **SQL results are complete** — a statement shows its first 500 rows with **Show more**,
  **Copy** puts every row on the clipboard and **Export** writes every row, so a big
  result is no longer silently truncated.
- **Snippets have groups and labels** — organise the library into collapsible folders and
  tag snippets with up to eight labels; label chips filter the list (picking several
  requires all of them) and labels used before are offered for reuse.
- **Tab context menu** — right-click a tab for Close, Close other tabs, Close all tabs,
  Close unmodified tabs, Close tabs to the left and Close tabs to the right. Escape, a
  click anywhere else in the app and a click on another tab all close it.
- **Wider Kubernetes fields** — the context, namespace, pod and container fields use the
  full dialog width now, so a long pod name is readable in the field and in the list.
- **Instant start** — the window paints before the project index is built and the project
  lists fill in a moment later. New defaults: module names under the rail icons on, reopen
  the last connection off, automatic update checks on.
- **Environment works with a cached config** — `APP_LOCALE=en` and the other connection
  variables reach the application even when `bootstrap/cache/config.php` exists, without
  changing other cached values, and `config:cache`, `config:clear` and `optimize` run from
  Forthy keep the project's own cache file.

## 0.12.10 — 2026-11-18

Update checks always offer the newest release, and environment variables get the right
Laravel name.

- **Fresh update offer** — pressing **Check for updates**, or clicking the update bell or
  notice, now asks the release feed again instead of reopening the release it already knew
  about. A newer release replaces the old offer and the dialog switches to it; if the feed
  is already up to date, the stale offer is dropped. While the check runs, **Download** is
  disabled and shows a "Checking…" state. A download that already started is never
  discarded by a check.
- **`APP_LOCALE` hint** — environment variables are process variables, so Laravel reads
  its own names: use `APP_LOCALE=en` to switch the application language, because the shell
  `LOCALE` variable is ignored by Laravel. The connection and Artisan run dialogs now say
  so, and the name placeholder is `APP_LOCALE`.

## 0.12.9 — 2026-11-18

SQL results go straight into a spreadsheet, connections get CLI environment variables,
and Artisan commands link to Tinker and their source.

- **Copy a SQL result** — every read result now has **Copy** next to **Export**. It puts
  the rows currently shown on the clipboard as a tab-separated table with a header row,
  ready to paste into Excel or Google Sheets: `NULL` becomes an empty cell and a tab or a
  line break inside a value is flattened, so nothing shifts a column. Copy uses the
  500-row preview; **Export** still reads up to 10,000 rows.
- **Environment variables per connection** — the connection dialog has an
  **Environment variables** section, like the ENVIRONMENT VARIABLES of a PhpStorm CLI
  interpreter: name/value rows such as `LOCALE=en`. They are exported into every PHP,
  Artisan, Tinker and bridge process of that connection, including **Test connection**.
  They are plain text and are not part of the connection's identity, so editing them
  updates the same connection.
- **Per-run overrides** — the Artisan run dialog shows the connection variables and lets
  you change, add or remove them for that single run. The saved connection stays
  untouched, and the console tab marks the run with an `N env` badge. **Run again**
  repeats the same environment.
- **Open in Tinker / Open source** — the Artisan dialog can prepare an
  `Artisan::call('...', [...])` snippet with the current arguments, options and flags in a
  new PHP tab (with `Artisan::output()` dumped), or open the file where the command is
  declared at its declaration line — `routes/console.php` for a closure command, the
  vendor file for a framework command.
- **Moving connections** — environment variables travel with a connection file behind
  their own checkbox, because the values are plain text and may contain a token.

## 0.12.8 — 2026-11-18

Every tab closes now, and an empty workbench has a place of its own.

- **Close every tab** — closing the last tab leaves the workbench empty instead of
  immediately opening a new `Untitled` tab, so `⌘W` works on the final tab too. The
  status bar simply has no active tab to show.
- **Empty workbench** — the empty area renders a CSS-only canvas in the app's style:
  aurora gradients, a dot grid and a soft glow follow the theme, with the project name
  and the ways back in — **New PHP tab** (`⌘T`), **SQL console** and **Quick open**
  (`⌘P`) — plus a `⌘K` command-palette hint. The actions reflow on narrow windows, and
  the background stops drifting with Reduce Motion.
- **The empty state survives a restart** — the workspace saves an empty tab list as a
  valid snapshot, so quitting with nothing open reopens the same canvas instead of a
  starter tab. A connection that has never been opened still starts from its welcome
  tab.

## 0.12.7 — 2026-11-18

The SQL workbench: snippets in two languages, scripts in the console, exportable results.

- **PHP and SQL snippets** — the Snippets module has separate **PHP** and **SQL** creation
  buttons, and every saved snippet carries a language chip. A SQL snippet opens in the SQL
  console and **Save** on the console updates that snippet instead of asking for a name
  again. The tab strip's `+` now opens a chooser (**PHP code** / **SQL console**), and tabs
  show the same PHP/SQL chip as the lists.
- **Scripts in one run** — the SQL console runs a whole script: statements are split on
  top-level `;` outside quotes and comments, and every statement is classified before any of
  them runs, so a `-- note` before `select` no longer demands **Allow writes** and a
  mixed script either passes the guard completely or does not run at all. Each statement
  gets its own result set with a heading, timing and row count.
- **Export a result** — every read result has an **Export** menu with CSV, Excel and JSON.
  The export re-reads only that read-only statement (up to 10,000 rows, while the console
  shows 500), writes a real `.xlsx` workbook, and is never offered for a write statement.
- **Duplicate column names** — a join that returns two `status` columns keeps both cells;
  headers are qualified with the source table (`users.id`, `articles.id`) and a duplicate
  without a table source falls back to `status (2)`. CSV/Excel headers and JSON keys follow
  the same rule.
- **SQL runs in History** — console runs are recorded with their SQL result and a `SQL`
  chip next to PHP runs, and reopen in a SQL console tab with the stored grid.
- **Tab-bar actions** — **Save** and **Run** for a SQL tab live in the tab strip, like a
  code tab; the tab shows the unsaved dot and closing a dirty console asks before discarding.
- **Scheduler environments** — a command registered with `->environments([...])` keeps its
  cron expression but gets an amber marker and `not in <env>` when the connected environment
  is excluded, and its tooltip (and the Artisan dialog) names the environments where it does
  run.
- README screenshots were re-captured for the new language chips and the SQL console.

## 0.12.6 — 2026-11-18

Small fixes across the lists and the layout.

- **Full Artisan names** — a long command name no longer ends in an ellipsis: it wraps onto
  a second line, and the row tooltip carries the full name (in the command list, in
  favorites and in Recent runs). The hover actions moved into an overlay above the first
  line, so names and descriptions get the whole row width.
- **Update bell on the start page** — the bell shown while a release is waiting now sits in
  the start page topbar next to the version too, so an update found before connecting stays
  one click away after the persistent notice is dismissed with **Later**.
- **Snippet copy picker** — "copy snippet to another connection" lists every other saved
  connection (name plus its kind and path) instead of asking for a name typed from memory;
  arrows/Enter pick, typing filters.
- **Resizable sidebar** — drag the splitter between the sidebar and the tabs to resize it
  (232–560 px, the workbench keeps at least 640 px), double-click to restore the default,
  and the width is remembered between launches.
- The Artisan README screenshot was re-captured (descriptions keep more text now); no other
  frame changed.

## 0.12.5 — 2026-11-18

Long values in the `.env` viewer wrap cleanly.

- **Wrapping** — a value that does not fit now fills the rest of its line and continues at
  the beginning of the next line. The key and `=` never break, so `OPENAI_API_KEY` no
  longer splits into `OPENAI_API_K` / `EY`.
- **Copy stays clear** — the hover Copy chip keeps its reserved column and sits on the
  first line of a wrapped row, so it never covers the value.
- No new screenshots: no README or site frame shows the `.env` modal.

## 0.12.4 — 2026-11-18

The Workbench `.env` viewer has a find bar.

- **Find in `.env`** — the read-only modal now carries the same search field as a Storage
  preview: a match counter, up/down arrows, `Enter`/`Shift+Enter` wrap-around, `⌘F` and a
  clear action. Every hit is highlighted — including a query that spans the `=` — and the
  active hit scrolls into view.
- **Searches what you see** — matches are counted against the rows as rendered, so a
  masked secret is not searchable until **Show secrets** is on. A query that finds nothing
  while secrets are hidden explains the masking instead of naming a hidden value.
- No new screenshots: no README or site frame shows the `.env` modal.

## 0.12.3 — 2026-11-18

The Workbench shows the project's git status.

- **Git card** — the first module now lists whether the project is a git repository, the
  current branch (or the detached commit), the tracked upstream and how far it is ahead or
  behind, plus how many files are staged, unstaged, untracked or conflicted.
- **One read, no Laravel boot** — the card is read with a single `git status` on the host
  for Local and Docker-with-folder connections and inside the runtime for SSH, Kubernetes
  and container-only Docker. A folder that is not a repository (or a runtime without git)
  is shown as a note, not an error, and the refresh button re-reads it.
- **Ownership hint** — when git refuses a repository that belongs to another user, the
  card names the `git config --global --add safe.directory <path>` command instead of
  repeating git's raw message.
- The Workbench screenshot was re-taken for the new card; the version stays hidden in
  every frame.

## 0.12.2 — 2026-11-18

The titlebar shows the running version and looks for updates more often.

- **Version in the titlebar** — the running version now sits next to the settings gear,
  where the `+` shortcut used to be. New connection is still one click away in the
  connection switcher menu (and the command palette), so nothing was lost.
- **Update bell** — while an update is waiting, a bell with an accent dot appears next to
  the version; its tooltip names the new version and a click opens the update dialog.
- **Hourly checks** — Forthy checks the release feed once an hour instead of every six
  hours; the first check still runs four seconds after launch, and choosing **Later** is
  not repeated while the same version is pending.
- Screenshots were re-taken for the new titlebar, with the version hidden in every frame,
  so a future version bump alone never needs new captures.

## 0.12.1 — 2026-11-18

The window drags from the start page again.

- **Start page** — the Welcome topbar and the startup splash screens are real window drag
  regions, so the window moves before a project is opened. They previously carried only the
  Electron `-webkit-app-region` rule, which the WebView ignores, so dragging worked only
  after a connection had opened.
- **Nothing else changes** — the buttons and the search field on the topbar stay
  clickable, double-clicking the topbar toggles maximize, and no screen looks different, so
  the screenshots are unchanged.

## 0.12.0 — 2026-11-18

Every text-like preview can be searched in place.

- **Find in a preview** — a field in the preview toolbar highlights every match and shows
  the position (`3 / 27`). The up/down arrows, or `Enter`/`Shift+Enter`, move between
  matches and wrap around; `⌘F`/`Ctrl+F` focuses the field and × clears the query.
- **Every text-like format** — plain text and markup (`.txt`, `.md`, `.yaml`, `.xml`,
  `.log`, …), pretty-printed JSON with its token colours intact, CSV/TSV in both Table and
  Raw views, each sheet of an Excel workbook, and Word `.docx` documents. PDFs, images and
  binaries have no find bar.
- **The count follows the view** — Table counts cells while Raw counts the raw document;
  Excel counts the active sheet. Switching views keeps the query and re-counts the hits.
- **Bounded** — matching is literal and case-insensitive, and a very common query stops at
  the first 2,000 matches (`2,000+`) so a 1 MB preview cannot freeze the window.
- The active match scrolls into view and is drawn solid; the other hits keep a softer
  highlight, and JSON token colours survive the highlight.

## 0.11.0 — 2026-11-17

Storage can delete, and the Workbench shows the project's `.env` without turning it into
an editor tab.

- **Delete a file** from its row or from the preview modal. Every deletion asks first;
  there is no one-click delete anywhere in the module.
- **Delete a folder** after a confirmation that counts what goes with it: files, folders
  and their total size, plus how many `.gitignore`-style placeholders disappear with the
  tree. Recursion exists only through that separate, confirmed command, so deleting a
  file can never remove a tree, and the disk root is never deletable.
- **System files stay protected** — `.gitignore`, `.gitkeep`, `.gitattributes`, any
  `.env*`, `.htaccess`, `.htpasswd`, `.user.ini` and `web.config` show a lock instead of a
  delete action, and the bridge refuses them even if the UI is bypassed. `.DS_Store` and
  `Thumbs.db` remain deletable clutter.
- **`.env` in a modal** — the Runtime card in Workbench opens the project's `.env`, with
  `.env.example` as a reference when there is none. Comments and blank lines stay intact,
  values of secret-looking keys are masked until **Show secrets**, every row has a **Copy**
  action for its value, and the file is read from the host for Local and
  Docker-with-folder connections and inside the runtime otherwise. Its contents never
  enter the bootstrap, a workspace, a log or a code tab.
- The `.env` rows are one aligned line grid — numbers and code share the same line — and
  the per-row copy action is a labelled chip instead of a bare icon.

## 0.10.0 — 2026-11-17

Forthy can lock itself and individual connections — and the check is macOS, not a
password invented by the app.

- **Connection lock** — open **Edit connection → Lock** and turn on **Require Touch ID
  or the Mac password to open**. Before the project opens, macOS shows Touch ID, or the
  Mac account password when Touch ID is cancelled or unavailable. Forthy stores only a
  flag and never sees or keeps the password. The unlock lasts for that connection's
  session: closing it or quitting asks again, while browsing modules and tabs does not.
- **App lock** — **Settings → Security → Ask for Touch ID or the Mac password on
  launch**, also available in the application menu. At launch the connection library and
  workspace stay hidden behind a lock screen, and the last project reopens only after
  unlocking. **Lock Now** (`⌘⌃L`) locks immediately, an optional idle timer can lock
  after inactivity, and enabling the lock shows the system prompt once so it cannot lock
  you out by mistake.
- **Locked connections are marked** with a persistent red lock on the welcome card, the
  title-bar switcher, the connection menu and the Workbench connection card.
- **Nothing to forget** — there is no Forthy password, hash or reset: macOS performs the
  check through Touch ID or your account password. The lock protects against someone
  using your unlocked Mac; it is not disk encryption.
- The welcome connection cards lost their decorative arrow, so names get the space.

## 0.9.2 — 2026-11-17

A Database fix.

- **Database picker** — the connection picker now appears only when the project
  really uses more than one database: the default connection plus the connections
  that open and already hold tables. The stock `mysql`, `mariadb`, `pgsql` and
  `sqlsrv` entries of a fresh `config/database.php`, empty databases and a second
  name for the same database stay out; an empty database joins the list after its
  first migration.
- **Table list scope** — on MySQL a selected connection used to list tables from
  every user database on the server, because `getTables()` without a schema means
  "all non-system databases". The table list, table pages, SQL console and exports
  are now scoped to the selected connection's own database.

## 0.9.1 — 2026-11-17

Two small conveniences on top of 0.9.0.

- **Check for Updates…** is now in the application menu, right under About. It
  runs the same manual check as Settings → About and the command palette: a
  toast when the app is current, or the update dialog with release notes,
  download progress and the consent-to-install step. The background check, its
  six-hour interval and its setting are unchanged.
- **Pinned connections** on the Welcome screen no longer keep their pin, edit
  and delete buttons on screen. Like every other connection card, the buttons
  appear when the card is hovered or focused, so a pinned card is not busier
  than an ordinary one.

## 0.9.0 — 2026-11-17

Connecting to a cluster is now a matter of choosing what is actually there
instead of typing it from memory.

- **Cluster pickers** — the Kubernetes connection keeps its context, namespace,
  pod and container, but you no longer type them blind: clicking a field lists
  the real values, read with `kubectl` through the app's own transport, and each
  list has its own **Refresh**. The dialog opens every value even while the field
  holds one of them, keeps free text for a namespace that does not exist yet, and
  never overwrites what you configured — a value that is missing from the cluster
  stays, with a warning. The namespace is deliberately not prefilled, because
  `kubectl` usually prints `default`, which is rarely the namespace the app lives
  in.
- **Recreated pods** — a rollout replaces the pod name, and a saved connection
  used to keep pointing at the pod that no longer exists. When a connect fails
  because the saved pod is gone, Forthy lists the pods in the namespace, marks
  their status and containers, preselects one that is Running, and reconnects
  with the pod and container you pick. The connection's identity is the context
  plus namespace, so replacing a pod does not create a second connection for the
  same target.
- **Reconnect** — the session card's **Reconnect** now re-runs the connection for
  Kubernetes targets instead of only restarting the warm PHP process, so the
  replacement dialog appears there too. **Reset** still means "start the session
  from scratch".
- **Readable kubectl errors** — retries and raw stderr from `kubectl` are folded
  into one actionable sentence: unreachable API server, missing RBAC permission,
  bad certificate or a timeout, with the address that failed.

## 0.8.0 — 2026-11-17

Files, without leaving the app: browse the application's own filesystem disks,
preview what is inside, download anything and upload into the folder you mean.

- **Storage** is a new module. The sidebar lists every disk from
  `config/filesystems.php` — local, public, S3 and custom disks. A disk opens its
  own file-manager tab with breadcrumb navigation, folders first, sizes and
  modification times; the tab remembers the disk and folder and re-reads them on
  restore. A disk whose adapter cannot be built (for example the default `s3`
  disk without `league/flysystem-aws-s3-v3`) is marked unavailable with the
  reason instead of opening an empty view.
- **Previews** stay in a modal. Text and JSON render with a non-selectable
  line-number gutter and light JSON highlighting, CSV/TSV as a table or raw
  text, Excel `.xlsx` workbooks with a sheet picker, dates and formulae, Word
  `.docx` documents as clean HTML, PDFs in the system viewer, and images. CSV and
  XLSX tables keep their controls fixed while the grid scrolls, start at 300 rows
  and report "299 of 7,999 rows" with **Show 300 more** instead of stopping
  silently.
- **Download any file**, in 1 MB chunks through the bridge when the file is not
  on this machine; a local disk is copied directly.
- **Download any folder as an archive**: a `.zip` for local and Docker folders, a
  streamed `.tar.gz` for SSH, Kubernetes and container-only Docker, and a paged
  bridge zip for cloud disks. The destination is picked in the save panel before
  the progress dialog appears; archives are capped at 2 GB / 50,000 entries,
  report progress and can be cancelled.
- **Upload** with a destination-first dialog: the disk and the full folder path
  are visible before a file is chosen and can be changed in an inline folder
  tree. Drop several files at once; a file that would replace an existing one is
  marked before the upload starts, and the bridge refuses an unconfirmed
  overwrite, so a stale listing cannot replace data.
- Paths are never abbreviated: breadcrumbs and dialog subtitles draw every folder
  and wrap on deep paths.

## 0.7.7 — 2026-11-16

Maintenance release; the application is unchanged.

- CI, release and Pages workflows now use the Node 24 action releases:
  `actions/checkout@v7`, `actions/setup-node@v7`, `actions/upload-artifact@v7`,
  `actions/upload-pages-artifact@v5` and `actions/deploy-pages@v5`. GitHub's
  Node 20 deprecation warning is gone.
- Build artifacts uploaded by the release workflow are named after the tag
  (`forthy-vX.Y.Z`).
- This is the first release published after 0.7.6, so it is the one that
  exercises the in-app update path from 0.7.6.

## 0.7.6 — 2026-11-16

Forthy can update itself now.

- The app checks the public release feed four seconds after launch and then
  every six hours. A newer version appears as a notification over the status
  bar and as an update button in the titlebar; nothing is downloaded until you
  press **Update**, and the app restarts only after you confirm the install.
- Downloads are verified against the signing key compiled into the app, and the
  update archive is bound to the advertised version, so a tampered manifest
  cannot swap in an older build.
- Settings gains **Check for updates automatically** (Behavior) and **Check for
  updates** (About, also in the command palette). Automatic checks can be
  turned off; manual checks keep working.
- Release pages now also carry `Forthy.app.tar.gz` and `latest.json`. Users on
  0.7.5 and older keep using the zip for this one release; automatic updates
  start with 0.7.6.

## 0.7.5 — 2026-11-16

Patch release for the Database module.

- Clicking a foreign-key value opened the related table with `id = …`, so a
  relation that points at another key (a `uid`, `uuid` or any non-`id` primary
  key) showed an empty page or the wrong row. The bridge now reports each
  reference as `{table, column}`: a real foreign key supplies the referenced
  column, and the `<name>_id` guess falls back to the related table's primary
  key. A `users.team_uid → teams.uid` relation opens `teams` filtered on
  `uid`.
- The Database tab itself is unchanged; only the target of the related-row
  link moved from a hardcoded `id` to the column the schema reports.

## 0.7.4 — 2026-11-16

Second patch for real projects: Forthy now reads a project without loading its
classes.

- 0.7.3 reported the real reason a project could not be read, and it turned out
  to be a compile-time fatal in a class the application itself never loads
  (`Declaration of App\Utils\Encrypter::supported(...) must be compatible
  with Illuminate\Encryption\Encrypter::supported(...)`). Model discovery no
  longer loads every class-shaped file under `app/`: it reads each file's
  tokens (namespace, imports, `extends`) and walks the parent chain statically,
  so only files that really declare a `Model`/`Authenticatable`/`Pivot`
  subclass are autoloaded.
- A model that is skipped this way is simply absent from the Models list; the
  project still connects, because the broken class is never executed.

## 0.7.3 — 2026-11-16

Patch release for connecting to a real Laravel project.

- Connecting failed for projects that keep helper files under `app/` (for
  example `app/Support/helpers.php` loaded from `composer.json`): the model
  scan loaded every PHP file under `app/`, included the helper file a second
  time and killed PHP with `Cannot redeclare function`. The dialog showed only
  "The bridge response contained no project info". Model discovery now reads
  each file's tokens and loads only files that declare the class their path
  maps to.
- A fatal error while the bridge reads a project is reported with its real
  message (`FatalError: …`) instead of an empty response.

## 0.7.2 — 2026-11-15

Build-only release: the app behaves exactly like 0.7.1.

- The macOS bundle is now built and published by the repository's release
  workflow on a GitHub-hosted arm64 runner instead of a local machine.
- The archive checksum differs from 0.7.1 because the binary was recompiled
  with the runner's Rust toolchain.
- Third-party license texts (`licenses/`, `LICENSE`, `THIRD-PARTY-NOTICES.md`)
  ship inside the archive, as in 0.7.1.

## 0.7.1 — 2026-11-14

Patch release with fixes from the post-release audit.

- The Database table list now follows the selected connection. Pages, SQL and
  export already did; the sidebar stayed on the default connection.
- A rejected SSH password now reaches the connection dialog instead of being
  replaced by a generic connection error.
- Release archives now include the third-party license texts (`licenses/`,
  `LICENSE`, `THIRD-PARTY-NOTICES.md`) next to `Forthy.app`.
- Documentation and site copy were corrected to match the shipped behaviour.

## 0.7.0 — 2026-11-14

First public release for macOS (Apple Silicon).

- Workbench: a warm PHP session, structured dumps and a query log with bindings.
- Snippets: saved code, favorites, import/export and the full run history.
- Artisan, Models, Database, Routes, Config and Logs modules.
- Local, Docker, SSH (key or password) and Kubernetes targets.
- A local SQLite library, connection import/export and the destructive-code guard.
- Ad-hoc signed build; proprietary license, third-party notices included.
