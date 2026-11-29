# Aster Terminal

English · [简体中文](README.zh-CN.md)

**A native macOS terminal workspace for coding with agents, working with files, and connecting over SSH.**

Run Codex or Claude Code in one pane, keep a shell open for tests in another, and review a diff without leaving the window. Aster uses Ghostty for the terminal and AppKit for the workspace. The DMG requires macOS 14 or later and an Apple silicon Mac.

[Download the latest DMG](https://github.com/OpenFabrica/aster/releases/latest) · [Website](https://aster.foo/en/) · [User guide](https://aster.foo/docs/en/) · [Report an issue](https://github.com/OpenFabrica/aster/issues)

![Overview of Aster Terminal around a real window. Terminal workspace, project files, SSH, coding agents, macOS utilities, and plugins.](docs/images/feature-guide/overview.en.webp)

## What you can do with Aster

### Run agents and keep track of their work

Run Codex or Claude Code from a terminal pane. Aster can show the session title in the tab, indicate when the agent is working or waiting for input, and notify you when a turn finishes. Install the matching integration in **Settings → Agents** and relaunch the agent for precise status updates. Use Agent History to find previous conversations and resume sessions where the CLI supports it. [Working with Agents](docs/user/help.en.md#working-with-agents)

For larger tasks, a lead agent can delegate to workers in separate Git worktrees, run stages such as planning and implementation, or request an adversarial review with two reviewers and a synthesizer. [Agent workflow updates](https://github.com/OpenFabrica/aster/releases/tag/v0.6.33) · [Review stages](https://github.com/OpenFabrica/aster/releases/tag/v0.6.34)

![Coding agents. Track sessions, search history, view context, delegate workers in Git worktrees, configure stage models, review changes, and inspect usage.](docs/images/feature-guide/agents.en.webp)

### Work on a project in one window

Group tabs into named workspaces, then split a tab horizontally or vertically as many times as the layout needs. Put a shell or full-screen TUI next to a file browser, source editor, Markdown preview, or diff. The File Pane also handles images, PDFs, Quick Look, and hex views. [Splits and Panes](docs/user/help.en.md#splits-and-panes) · [Files, Editing, and Previews](docs/user/help.en.md#files-editing-and-previews)

![Terminal and file workflow. Named workspaces, tabs, nested splits, shell completion, editors and previews, Git worktrees, Recipes, and managed terminals.](docs/images/feature-guide/workspace.en.webp)

### Connect to a server and return to running tasks

Open a saved host in a native SSH tab. Aster can also browse and transfer server files and show server metrics over the connection. For work that should keep running while you switch away, add the host as a **Remote Development Machine** and install the session service on the server. Switch back to reconnect to tasks that are still running. [SSH Hosts and Quick Connect](docs/user/help.en.md#ssh-hosts-and-quick-connect) · [Remote Development Machines](docs/user/help.en.md#remote-development-machines)

![Remote work. Choose a native SSH tab with SFTP or a remote development machine with a session service. Manage hosts, browse and transfer files, monitor the server, and reattach.](docs/images/feature-guide/remote.en.webp)

### Save a layout and open it again

Save a tab as an `.asterrecipe` to reuse its panes, directories, and files for the next task or share the setup with a teammate. Review commands stored in external Recipes before running them. Workspace restore brings back your saved tabs and layout when you reopen Aster. [Recipes and Session Restore](docs/user/help.en.md#recipes-and-session-restore)

<details>
<summary>See another real Aster window</summary>

![The Aster terminal with its tab sidebar and a shell in the public demo directory.](site/assets/shots/terminal.png)

</details>

### Set up your macOS desktop

Use Dynamic Island for Agent activity, timers, calendar, and music. Enable optional modules from **Settings → Features**, including clipboard history, a file shelf, window switching, external display brightness, and local port management. [macOS features and Dynamic Island](https://github.com/OpenFabrica/aster/releases/tag/v0.6.29)

![macOS features. Dynamic Island, menu bar, app launcher, windows, clipboard, shelf, input controls, audio, display, ports, and cleanup.](docs/images/feature-guide/macos.en.webp)

### Open tools and extend the workspace

Open the Tools Panel for JSON, Base64, JWT, regex, colors, text diffs, or password management. Status bars surface Git changes, Agent usage, and listening ports. Add web tools, scripts, or persistent status bars with the plugin interface. [Tools and Plugins](docs/user/help.en.md#tools-and-plugins) · [Plugin authoring](docs/user/plugin-authoring.en.md)

![Tools and plugin catalog. Conversions, JSON, JWT, regex, diffs, passwords, sticky notes, status bars, and CLI and MCP extensions.](docs/images/feature-guide/tools.en.webp)

## Install and try it

1. [Download the signed and notarized DMG](https://github.com/OpenFabrica/aster/releases/latest), open it, and drag `Aster.app` into Applications.
2. Open Aster and press `⌘T` for a new tab. Use `⌘D` to split right or `⇧⌘D` to split down.
3. Run your usual shell command in one pane and press `⌘O` to open a project file alongside it.

Aster checks for updates daily. Change the update settings in **Settings → General → Update**, or run **Aster → Check for Updates…**. Updates come from the official appcast and require both EdDSA signature and macOS notarization checks. If you're on 0.4.1 or earlier, install the DMG once to get the updater. [Software Updates](docs/user/help.en.md#software-updates)

## Terminal and keyboard

Ghostty handles VT100/xterm behavior, true color, mouse input, hyperlinks, and full-screen apps such as `vim`, `top`, and `fzf`. Aster adds terminal search, zsh/Bash/fish shell integration, command navigation, local completions and inline suggestions, and themes with a live preview. [User guide](https://aster.foo/docs/en/)

| Action | Default shortcut |
| --- | --- |
| New tab | `⌘T` |
| Open file | `⌘O` |
| Split right / down | `⌘D` / `⇧⌘D` |
| Close current pane or last-pane tab | `⌘W` |
| Reopen recently closed | `⇧⌘T` |
| Find | `⌘F` |
| Command palette | `⇧⌘P` |
| Settings | `⌘,` |

## Privacy

Update checks send no usage data. Crash reporting and CLI Agent project-memory extraction are optional and off by default. Enabling either can send crash information or project summaries, respectively. [Software Updates](docs/user/help.en.md#software-updates) · [Project Memory](docs/user/help.en.md#project-memory-session-memory)

## Build from source

The build needs macOS 14+, Swift 6.2, Zig 0.15.2, Rust (`cargo`), and the Xcode Metal Toolchain. Install `librsvg` for the app icon.

```bash
brew install zig@0.15 librsvg
xcodebuild -downloadComponent MetalToolchain
./scripts/build-app.sh
open dist/Aster.app
```

`build-app.sh` builds the pinned Ghostty framework and the native session and SSH runtimes. Use `./scripts/build-dmg.sh` for a DMG and `./scripts/test.sh --filter <name>` for focused tests. The test wrapper supplies Sparkle's framework path. See the contributor guide for test conventions and the software update guide for signing and distribution. [Developer setup](AGENTS.md#build-test-and-development-commands) · [Contributing](docs/contributing.md) · [Signing and updates](docs/developer/software-update.md)

## Documentation

- User guides in [English](https://aster.foo/docs/en/) and [简体中文](https://aster.foo/docs/).
- Developer guides for the [workspace](docs/developer/terminal-domain.md), [Ghostty](docs/developer/ghostty-terminal-engine.md), [AppKit](docs/developer/appkit-interface.md), [File Pane](docs/developer/files-and-links-domain.md), [themes](docs/developer/theme-system.md), [Agents](docs/developer/workflows-and-agents.md), and [remote work](docs/developer/remote-work.md).
- [Issues and feedback](https://github.com/OpenFabrica/aster/issues).

## License

Aster's own code and assets are available under the [MIT License](LICENSE). Vendored components retain their respective licenses. [Third-party notices](THIRD-PARTY-NOTICES.md)
