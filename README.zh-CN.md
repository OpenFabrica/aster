# Aster Terminal

[English](README.md) · 简体中文

**Aster 是原生 macOS 终端工作区。跑编码智能体、查文件、连 SSH，都可以在同一个窗口里完成。**

一边让 Codex 或 Claude Code 改代码，一边留个终端跑测试，再打开 diff 看改了什么。Aster 用 Ghostty 驱动终端，用 AppKit 构建工作区。安装包支持 macOS 14 及以上的 Apple 芯片 Mac。

[下载最新版 DMG](https://github.com/OpenFabrica/aster/releases/latest) · [官网](https://aster.foo/) · [使用帮助](https://aster.foo/docs/) · [反馈问题](https://github.com/OpenFabrica/aster/issues)

![Aster 工作区示意图。终端与项目文件在同一窗口分屏显示，布局可以保存复用。](docs/images/readme-workspace.webp)

## Aster 能做什么

### 运行编码智能体，知道什么时候需要你接手

在终端中运行 Codex 或 Claude Code。Aster 可以在标签页上显示会话标题、运行和等待输入状态，并在一轮任务结束时发出通知。要获得精确的状态更新，在 **设置 → 智能体** 安装对应集成，再重启智能体。你也可以在 Agent 历史中查找之前的对话，用对应 CLI 支持的方式继续会话。 [智能体使用说明](docs/user/help.md#working-with-agents)

![两个智能体会话的状态示例。Codex 等待输入，Claude Code 已完成一轮任务。](docs/images/readme-agents.webp)

### 在一个窗口里看代码、跑命令、预览文件

按项目建立命名工作区，用标签页组织任务，再把一个标签页反复向右或向下分屏。终端旁可以放文件浏览器、代码编辑器、Markdown 预览或 diff。File Pane 也支持图片、PDF、Quick Look 和十六进制查看。 [分屏与 Pane](docs/user/help.md#分屏与-pane) · [文件浏览器、编辑与预览](docs/user/help.md#文件浏览器编辑与预览)

![Aster 真实界面。左侧是标签栏，中间是终端，右侧是 Markdown 预览。](site/assets/shots/workspace.png)

*截图使用 Aster 的公开演示项目。*

### 连上 SSH，在切回服务器后接着做

保存主机后，可以直接打开原生 SSH 标签页，也可以通过连接浏览和传输服务器文件、查看服务器状态。如果任务需要在切走后继续运行，把主机添加为 **远程开发机器**，按提示在服务器上安装会话服务。切回来时可重新连接仍在运行的任务。 [SSH 主机与快速连接](docs/user/help.md#ssh-主机与快速连接) · [远程开发机器](docs/user/help.md#远程开发机器)

![通过 SSH 连接远程开发机器，终端可以重新连接到服务器上的同一会话。](docs/images/readme-ssh.webp)

### 把顺手的布局保存下来

把标签页保存为 `.asterrecipe`，下次用同样的分屏、目录和文件开工，也可以把这套布局发给同事。外部 Recipe 里的命令可以先查看再运行。重开 Aster 时，会话恢复会带回已保存的标签页和布局。 [Recipes 与会话恢复](docs/user/help.md#recipes-与会话恢复)

<details>
<summary>查看以终端为主的布局</summary>

![Aster 终端与左侧标签栏，Shell 正在公开演示目录中运行。](site/assets/shots/terminal.png)

</details>

## 安装后怎么用

1. [下载已签名并公证的 DMG](https://github.com/OpenFabrica/aster/releases/latest)，打开后把 `Aster.app` 拖进「应用程序」。
2. 打开 Aster，用 `⌘T` 新建标签，按 `⌘D` 向右分屏，或按 `⇧⌘D` 向下分屏。
3. 在一个窗格里跑命令，再按 `⌘O` 打开项目文件，把文件和终端并排放好。

Aster 每天检查更新。可以在 **设置 → 通用 → 更新** 调整，也可从 **Aster → 检查更新…** 手动触发。更新来自官方更新源，安装前同时验证 EdDSA 签名和 macOS 公证。使用 0.4.1 或更早版本的用户需要手动下载一次 DMG 来安装更新组件。 [软件更新](docs/user/help.md#软件更新)

## 终端与快捷键

Ghostty 提供 VT100/xterm 兼容、真彩色、鼠标、超链接和 `vim`、`top`、`fzf` 等全屏程序支持。Aster 提供终端查找、zsh/Bash/fish 集成、命令导航、本机补全与行内建议，以及可实时预览的主题。 [使用帮助](https://aster.foo/docs/)

| 操作 | 默认快捷键 |
| --- | --- |
| 新建标签页 | `⌘T` |
| 打开文件 | `⌘O` |
| 向右 / 向下分屏 | `⌘D` / `⇧⌘D` |
| 关闭当前窗格，最后一个窗格关闭标签页 | `⌘W` |
| 恢复最近关闭项 | `⇧⌘T` |
| 查找 | `⌘F` |
| 命令面板 | `⇧⌘P` |
| 设置 | `⌘,` |

## 隐私

更新检查不发送使用数据。崩溃报告与 CLI Agent 项目记忆提炼默认关闭。主动开启后，两项功能分别可能发送崩溃信息或项目摘要。 [软件更新](docs/user/help.md#软件更新) · [项目记忆](docs/user/help.md#项目记忆session-memory)

## 从源码构建

需要 macOS 14 及以上、Swift 6.2、Zig 0.15.2、Rust（`cargo`）和 Xcode Metal Toolchain。应用图标需要 `librsvg`。

```bash
brew install zig@0.15 librsvg
xcodebuild -downloadComponent MetalToolchain
./scripts/build-app.sh
open dist/Aster.app
```

`build-app.sh` 会构建固定版本的 Ghostty 和原生会话、SSH 运行时。用 `./scripts/build-dmg.sh` 生成 DMG，用 `./scripts/test.sh --filter <name>` 运行定向测试。测试脚本会设置 Sparkle framework 的加载路径。 [开发环境](AGENTS.md#build-test-and-development-commands) · [开发约定](docs/contributing.md) · [签名与更新](docs/developer/software-update.md)

## 文档

- 用户帮助提供[简体中文](https://aster.foo/docs/)和 [English](https://aster.foo/docs/en/)。
- 开发文档包括[工作区](docs/developer/terminal-domain.md)、[Ghostty](docs/developer/ghostty-terminal-engine.md)、[AppKit](docs/developer/appkit-interface.md)、[文件窗格](docs/developer/files-and-links-domain.md)、[主题](docs/developer/theme-system.md)、[工作流与智能体](docs/developer/workflows-and-agents.md)和[远程工作](docs/developer/remote-work.md)。
- [问题反馈](https://github.com/OpenFabrica/aster/issues)。

## 许可证

Aster 自有代码与素材采用 [MIT 许可证](LICENSE)。随仓库分发的第三方组件保留各自的许可证。 [第三方许可](THIRD-PARTY-NOTICES.md)
