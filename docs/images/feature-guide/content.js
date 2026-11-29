// Keep item order identical across languages so the same diagram layout applies.
const guides = {
  "zh-CN": {
    screenshot: "Aster 实际界面：左边是标签栏，中间是 Ghostty 终端，右边是 Markdown 预览。",
    overview: {
      title: "Aster 的六个工作场景",
      description: "从本地终端与编码智能体，到远端会话和 macOS 桌面。",
      groups: [
        ["终端与布局", "命名工作区、递归分屏、补全、主题与 Recipes"],
        ["项目文件", "浏览、编辑、Markdown、图片、PDF 与 diff"],
        ["SSH 远程开发", "主机管理、文件传输、服务器监控与会话续接"],
        ["编码智能体", "会话状态、历史、多 Agent 编排与用量"],
        ["macOS 系统功能", "菜单栏、刘海区、剪贴板、窗口与设备控制"],
        ["工具与插件", "即时转换、状态条、独立插件与扩展接口"],
      ],
      note: "真实窗口 · Ghostty 终端与 Markdown 预览并排",
    },
    workspace: {
      title: "把终端、代码和项目资料放在一起",
      description: "按项目组织工作区，在同一个标签里拼出任务所需的窗格。",
      route: [
        ["打开项目", "工作区 · 标签 · 目录"],
        ["并排处理", "Shell · 文件 · 预览"],
        ["保存布局", ".asterrecipe · 会话恢复"],
      ],
      groups: [
        ["终端", [
          ["Ghostty", "真彩色、鼠标、超链接与全屏 TUI"],
          ["Shell 集成", "zsh / Bash / fish，跳转到上一个命令"],
          ["本机补全", "命令、选项、路径与 Shell 历史"],
          ["外观", "预览、编辑和导入终端主题"],
        ]],
        ["文件与预览", [
          ["File Pane", "文件浏览器、代码编辑器与 Quick Look"],
          ["文档与媒体", "Markdown、RST、图片与 PDF"],
          ["检查改动", "diff、十六进制与工作树审查"],
          ["全局查找", "Open Quickly 搜索文件、会话和工作区"],
        ]],
        ["工作区与恢复", [
          ["布局", "命名工作区、三种标签栏、递归分屏"],
          ["Git 工作树", "创建工作树标签、逐行批注与合并"],
          ["Recipes", "保存窗格、路径、文件与可选命令"],
          ["受管终端", "分离窗口后任务可在后台继续"],
        ]],
      ],
      note: "⌘T 新标签　 ⌘D 向右分屏　 ⇧⌘D 向下分屏　 ⌘O 打开文件",
    },
    agents: {
      title: "从跑一个 Agent，到协作完成一项任务",
      description: "会话仍在终端里运行，Aster 把状态、上下文和结果放回工作区。",
      route: [
        ["总控 Agent", "Codex · Claude Code · 其他受支持的 Agent"],
        ["并行 worker", "各自在独立 Git 工作树中执行任务"],
        ["阶段流水线", "规划 → 实现 → 双审查员与复核"],
        ["结果交回总控", "查看实时输出、变更和审查结论"],
      ],
      groups: [
        ["会话与上下文", [
          ["活动收件箱", "任务标题、状态、提示与完成通知"],
          ["会话历史", "搜索和查看 transcript，按需续接或分叉"],
          ["上下文卡片", "计划、项目脚本和会话图片预览"],
          ["提示词队列", "在支持的集成中按会话状态发送"],
        ]],
        ["编排与流水线", [
          ["并行 worker", "总控分派，独立工作树，结果交回"],
          ["编排看板", "用状态、分支、改动与输出跟进任务"],
          ["多阶段流水线", "规划、设计、实现与审查等阶段"],
          ["对抗审查组", "两位审查员独立审查，由复核员汇总"],
        ]],
        ["模型、用量与记忆", [
          ["AI 助手", "面板对话、附件与自定义模型服务商"],
          ["阶段模型", "在工作流设置中为每个阶段选模型"],
          ["AI 用量", "配额、Token 与 Codex / Claude 速率条"],
          ["项目记忆", "按需开启提炼，经只读 MCP 查询"],
        ]],
      ],
      note: "精确会话状态与续接能力依所用 CLI 和已启用的集成而定",
    },
    remote: {
      title: "一套主机配置，两种远程工作方式",
      description: "直接开 SSH 标签，或让终端与布局跑在远端后台会话里。",
      route: [
        ["原生 SSH 标签", "选主机 → 连接 Shell → 管理 SFTP 文件"],
        ["远程开发机器", "添加机器 → 安装会话服务 → 切回时重接"],
      ],
      groups: [
        ["主机与连接", [
          ["主机页", "收藏、分组、搜索、状态与批量管理"],
          ["导入与连接", "SSH 配置及常见客户端主机列表"],
          ["连接选项", "跳板机、端口转发与登录脚本"],
          ["凭据", "系统钥匙串与主机密钥检查"],
        ]],
        ["远端文件与监控", [
          ["文件", "跟随远端目录，浏览、上传与下载"],
          ["SFTP", "原生 SSH 标签支持文件操作和传输队列"],
          ["服务器监控", "CPU、内存、磁盘、进程与监听端口"],
          ["Agent 访问", "经主机授权，在可见终端中运行命令"],
        ]],
        ["远程会话", [
          ["命名工作区", "在同一台远端机器分开多个项目"],
          ["后台会话", "离开工作区时，任务继续在远端运行"],
          ["切换机器", "从本地切到远端，再接回正在运行的任务"],
          ["远端 Agent", "探测 CLI，按需装集成并跟进任务状态"],
        ]],
      ],
      note: "持续运行依赖远端会话服务，关闭远端工作区会结束其中进程",
    },
    macos: {
      title: "macOS 系统功能，按需打开",
      description: "从菜单栏或刘海区查看状态，在「设置 → 功能」里选择要安装的模块。",
      route: [
        ["刘海区", "Agent 活动 · 计时器 · 日历 · 音乐 · 通知"],
        ["菜单栏", "打开功能 · 查看 AI 用量 · 管理后台运行"],
      ],
      groups: [
        ["桌面操作", [
          ["命令栏与启动器", "从键盘找应用和执行常用动作"],
          ["窗口与 Dock", "布局与切换、窗口置顶及 Dock 操作"],
          ["剪贴板历史", "找回复制内容，按需纯文本粘贴"],
          ["暂存架", "临时收纳文件、图片和文字"],
        ]],
        ["输入与设备", [
          ["鼠标和滚轮", "滚动方向、平滑滚动与按键行为"],
          ["键盘增强", "常用键位与快捷操作"],
          ["音频", "应用混音与输出设备切换"],
          ["显示器", "外接屏亮度与 XDR 亮度增强"],
        ]],
        ["本机维护", [
          ["端口管理", "定位监听端口和对应进程"],
          ["进程", "查找和结束选中的本机进程"],
          ["清理与软件", "卸载软件与清理可选文件"],
          ["唤醒与锁定", "按需保持运行，应用可用 Touch ID 解锁"],
        ]],
      ],
      note: "系统模块按需安装，部分能力取决于设备和 macOS 权限",
    },
    tools: {
      title: "工具在手边，也能扩展进工作区",
      description: "从 Open Quickly 或工具面板打开，支持复制结果、送到终端和独立窗口。",
      route: [
        ["呼出工具", "工具面板 · ⇧⌘O 后按 ⌘U"],
        ["处理内容", "搜索工具或粘贴可识别的文本"],
        ["使用结果", "复制 · 预填终端 · 打开为窗格"],
      ],
      groups: [
        ["文本与调试", [
          ["编码与转换", "时间戳、Base64、URL、UUID 与哈希"],
          ["数据与测试", "JSON、JWT、正则和颜色"],
          ["比较与记录", "文本 diff 与桌面便笺"],
          ["密码管理", "创建、生成和本机加密保存"],
        ]],
        ["随任务出现的状态条", [
          ["Git", "分支、改动数与领先 / 落后提交"],
          ["Agent 速率", "Codex / Claude Code 当前窗格用量"],
          ["Pane 端口", "打开浏览器、复制地址或停止服务"],
          ["系统状态", "CPU、内存、磁盘、网络与电池"],
        ]],
        ["插件与扩展", [
          ["安装与更新", "内置插件可单独更新，权限独立确认"],
          ["开发插件", "网页、脚本和常驻状态条"],
          ["独立插件", "Aster Capture 与 Meeting 见发布说明"],
          ["自动化接口", "CLI 与 MCP 可调用受支持的操作"],
        ]],
      ],
      note: "从「设置 → 工具」管理插件、权限和状态条位置",
    },
  },
  "en": {
    screenshot: "Actual Aster window with tabs, a Ghostty terminal, and Markdown preview.",
    overview: {
      title: "Six ways to work in Aster",
      description: "From a local shell and coding agents to remote sessions and the macOS desktop.",
      groups: [
        ["Terminal layout", "Workspaces, splits, completions, themes, Recipes"],
        ["Project files", "Editor, Markdown, images, PDFs, and diffs"],
        ["Remote work", "SSH hosts, transfers, monitoring, and reconnecting"],
        ["Coding agents", "Status, history, workflows, and AI usage"],
        ["macOS utilities", "Dynamic Island, clipboard, windows, and devices"],
        ["Tools and plugins", "Conversions, status bars, and extensions"],
      ],
      note: "Actual Aster window · Ghostty terminal beside a Markdown preview",
    },
    workspace: {
      title: "Keep the shell, code, and docs together",
      description: "Group tabs by project and build the layout you need for each task.",
      route: [
        ["Open the project", "Workspace · tabs · folders"],
        ["Work side by side", "Shell · files · preview"],
        ["Save the layout", ".asterrecipe · session restore"],
      ],
      groups: [
        ["Terminal", [
          ["Ghostty", "True color, mouse, links, and full-screen TUIs"],
          ["Shell integration", "zsh, Bash, fish, and command navigation"],
          ["Local completion", "Commands, flags, paths, and shell history"],
          ["Appearance", "Preview, edit, and import terminal themes"],
        ]],
        ["Files and previews", [
          ["File Pane", "File browser, editor, and Quick Look"],
          ["Documents", "Markdown, RST, images, and PDF"],
          ["Review changes", "Diff, hex, and Git worktree review"],
          ["Open Quickly", "Find files, sessions, and workspaces"],
        ]],
        ["Layout and restore", [
          ["Workspaces", "Named projects, three tab bars, nested splits"],
          ["Git worktrees", "Create tabs, annotate lines, and merge"],
          ["Recipes", "Save panes, paths, files, and optional commands"],
          ["Managed terminals", "Tasks can keep running after detaching"],
        ]],
      ],
      note: "⌘T New tab     ⌘D Split right     ⇧⌘D Split down     ⌘O Open file",
    },
    agents: {
      title: "From one agent to a coordinated workflow",
      description: "Agents run in terminals. Aster brings their status, context, and results into the workspace.",
      route: [
        ["Lead agent", "Codex, Claude Code, or another supported agent"],
        ["Parallel workers", "Work in separate Git worktrees"],
        ["Pipeline stages", "Plan → implement → review and synthesize"],
        ["Return results", "Read live output, diffs, and review findings"],
      ],
      groups: [
        ["Sessions and context", [
          ["Inbox", "Task titles, activity, prompts, and notifications"],
          ["History", "Search transcripts, resume, or fork"],
          ["Context cards", "Plans, project scripts, and session images"],
          ["Prompt queue", "Send when supported sessions are ready"],
        ]],
        ["Orchestration", [
          ["Parallel workers", "Delegate in separate worktrees, return results"],
          ["Worker board", "Track state, branches, changes, and output"],
          ["Multi-stage pipeline", "Run planning, design, build, and review stages"],
          ["Adversarial review", "Two reviewers and a third agent to synthesize"],
        ]],
        ["Models, usage, and memory", [
          ["AI Assistant", "Panel chat, attachments, and model providers"],
          ["Stage models", "Choose a model for each workflow stage"],
          ["AI usage", "Quotas, tokens, and Codex / Claude rate bars"],
          ["Project memory", "Opt-in summaries and read-only MCP access"],
        ]],
      ],
      note: "Precise status and session actions depend on the CLI and enabled integrations",
    },
    remote: {
      title: "One host list, two ways to work remotely",
      description: "Open a native SSH tab or run a workspace on a remote session service.",
      route: [
        ["Native SSH tab", "Pick a host → connect a shell → manage SFTP files"],
        ["Remote development machine", "Add the machine → install its service → reconnect"],
      ],
      groups: [
        ["Hosts and connections", [
          ["Hosts page", "Favorites, groups, search, status, and batch actions"],
          ["Import", "SSH configuration and common client host lists"],
          ["Connection options", "Jump hosts, port forwarding, and login scripts"],
          ["Credentials", "Keychain storage and host key checks"],
        ]],
        ["Files and monitoring", [
          ["Server files", "Follow the directory, browse, upload, and download"],
          ["SFTP", "File operations and queues in native SSH tabs"],
          ["Server monitor", "CPU, memory, disk, processes, and ports"],
          ["Agent access", "Authorize host access and watch commands run"],
        ]],
        ["Remote sessions", [
          ["Named workspaces", "Keep projects separate on the same machine"],
          ["Session service", "Tasks keep running when you switch away"],
          ["Machine switcher", "Return and reattach to tasks still running"],
          ["Remote agents", "Detect CLIs and enable status notifications"],
        ]],
      ],
      note: "Persistent tasks use the remote session service. Closing a remote workspace ends its processes.",
    },
    macos: {
      title: "macOS utilities you can enable as needed",
      description: "Use the menu bar or Dynamic Island and choose optional modules in Settings → Features.",
      route: [
        ["Dynamic Island", "Agent activity · timers · calendar · music · notifications"],
        ["Menu bar", "Open utilities · view AI usage · manage background running"],
      ],
      groups: [
        ["Desktop actions", [
          ["Command bar and launcher", "Find apps and actions from the keyboard"],
          ["Windows and Dock", "Arrange, switch, or pin windows"],
          ["Clipboard history", "Find copied items and paste as plain text"],
          ["Shelf", "Temporarily collect files, images, and text"],
        ]],
        ["Input and devices", [
          ["Mouse and scroll", "Change direction, smoothness, and button actions"],
          ["Keyboard", "Configure keys and shortcuts"],
          ["Audio", "Mix app volume and switch output devices"],
          ["Displays", "Control external brightness and boost XDR"],
        ]],
        ["Local maintenance", [
          ["Ports", "Find listening ports and the processes behind them"],
          ["Processes", "Locate and end selected local processes"],
          ["Cleanup and apps", "Uninstall apps and remove selected files"],
          ["Keep awake and lock", "Prevent sleep as needed and unlock with Touch ID"],
        ]],
      ],
      note: "Optional modules may depend on the Mac model and macOS permissions",
    },
    tools: {
      title: "Tools you can use from the workspace",
      description: "Open a tool with Open Quickly or the Tools Panel, then copy or reuse the result.",
      route: [
        ["Find a tool", "Tools Panel · ⇧⌘O then ⌘U"],
        ["Process content", "Search or paste text to detect its format"],
        ["Use the result", "Copy · paste into terminal · open as a pane"],
      ],
      groups: [
        ["Text and data", [
          ["Encode and convert", "Timestamps, Base64, URLs, UUIDs, and hashes"],
          ["Inspect and test", "JSON, JWT, regex, and color"],
          ["Diff and notes", "Text comparison and desktop sticky notes"],
          ["Password manager", "Create, generate, and save with local encryption"],
        ]],
        ["Status bars", [
          ["Git", "Branch, changed files, and ahead / behind counts"],
          ["Agent rates", "Codex and Claude Code usage for the current pane"],
          ["Pane ports", "Open in browser, copy the address, or stop"],
          ["System status", "CPU, memory, disk, network, and battery"],
        ]],
        ["Plugins and extensions", [
          ["Install and update", "Independent built-in updates and plugin permissions"],
          ["Build plugins", "Web tools, scripts, and persistent status bars"],
          ["Standalone plugins", "Capture and Meeting details in release notes"],
          ["Automation", "Call supported operations through CLI and MCP"],
        ]],
      ],
      note: "Settings → Tools manages plugins, permissions, and status bar positions",
    },
  },
};
