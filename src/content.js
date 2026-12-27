/**
 * 官网双语内容（zh / en）。
 *
 * 全部文案取自 TogoBot 仓库 README（CN / EN，2026-12-20 更新）与 Operator 交办单，
 * 只写已实现的能力；链接指向 GitHub 仓库 / Releases / 文档。
 */

export const links = {
  repo: 'https://github.com/alexazhou/togobot',
  releases: 'https://github.com/alexazhou/togobot/releases',
  docker: 'https://github.com/alexazhou/togobot/blob/master/docs/manual/DOCKER.md',
  dockerImage: 'https://github.com/alexazhou/togobot/pkgs/container/togospace',
  privacy: 'https://github.com/alexazhou/togobot/blob/master/PRIVACY.md',
  license: 'https://github.com/alexazhou/togobot/blob/master/LICENSE',
  issues: 'https://github.com/alexazhou/togobot/issues',
  docs: 'https://github.com/alexazhou/togobot/blob/master/docs/manual/DOCKER.md',
  tsp: 'https://github.com/alexazhou/TSP',
};

export const content = {
  zh: {
    htmlLang: 'zh-CN',
    title: 'TogoBot — 把一群 AI 组成一支真正的团队',
    description:
      'TogoBot 是原生多 Bot 协作的 AI 团队工具：它们会分工、开会、派任务、互相验收，也记得你交代过的话。支持 macOS / Windows 桌面端、手机 Web 与 Docker 部署。',
    skip: '跳到主要内容',

    nav: {
      links: [
        { label: '界面', href: '#showcase' },
        { label: '功能', href: '#features' },
        { label: '平台', href: '#platforms' },
        { label: '常见问题', href: '#faq' },
      ],
      github: 'GitHub',
      langSwitch: 'EN',
      langSwitchLabel: 'Switch to English',
      download: '下载',
    },

    hero: {
      badge: '开源 · MIT · 本地优先',
      title1: '把一群 AI，',
      title2: '组成一支真正的团队。',
      lead: '它们会分工、开会、派任务、互相验收，也记得你交代过的话。你只需要当老板。',
      primary: '下载桌面版',
      secondary: '在 GitHub 查看源码',
      meta: ['支持 macOS · Windows', '手机 Web 适配', 'Docker 一键部署'],
      artAlt: '四只雪橇犬拉着发光的雪橇——TogoBot 的多 Bot 团队',
      chips: ['项目经理', '架构师', '工程师', '测试', 'UI 设计师'],
    },

    showcase: {
      eyebrow: '真实界面',
      title: '看得见的 AI 团队',
      lead: '群聊、看板、活动流——每个 Agent 的每一步都摊开在你面前。',
      tabs: [
        {
          id: 'chat',
          label: '群聊协作',
          caption: 'Agent 在群聊里讨论、在私聊里对接，按事件自主发言——不需要预先编排流程。',
          img: '/images/cn/chat.png',
        },
        {
          id: 'team',
          label: '组织架构',
          caption: '像管理公司一样划分部门、设置主管，支撑大规模 Agent 协同。',
          img: '/images/cn/team_editor.png',
        },
        {
          id: 'task',
          label: '任务看板',
          caption: '目录树 + 多列看板：任务拆解、前置依赖、验收与时间线都在一张板上。',
          img: '/images/cn/task.png',
        },
        {
          id: 'memory',
          label: '长期记忆',
          caption: '星标「铁律」始终牢记；接近上下文上限时自动摘要压缩，任务可以一直跑下去。',
          img: '/images/cn/memory.png',
        },
        {
          id: 'activity',
          label: '活动流',
          caption: '推理、工具调用与 token 消耗逐条呈现，随时可以叫停、插话、纠偏。',
          img: '/images/cn/active_list.png',
        },
        {
          id: 'mobile',
          label: '手机端',
          caption: '手机浏览器打开即可：底部「消息 / 任务 / 系统设置」一屏三键。',
          img: '/images/cn/mobile.png',
        },
      ],
    },

    features: {
      eyebrow: '核心能力',
      title: '为什么选择 TogoBot',
      lead: '告别僵化工作流——让一群 Agent 用真实团队的方式工作。',
      items: [
        {
          icon: 'chat',
          title: '像真实团队一样协作',
          text: '群聊 + 私聊：Agent 在群里讨论、在私聊里对接，按事件自主发言。团队自我感知：能查组织结构与同事状态，发现同事卡住了还会主动把它叫醒。',
        },
        {
          icon: 'org',
          title: '多层级组织架构',
          text: '像管理公司一样划分部门、设置主管与成员。对首席助手（主 Bot）说一句话，它就会自动创建部门、招募成员、分配职责与主管、生成部门群聊并热重载上岗。',
        },
        {
          icon: 'board',
          title: '结构化任务与看板',
          text: 'Agent 用工具创建任务、指派执行人、指定验收人；支持父子任务与前置依赖，前置一完成后续自动进入待办；每次状态流转与评论都留痕在工单式时间线上。',
        },
        {
          icon: 'memory',
          title: '长期记忆 + 上下文治理',
          text: '你交代的偏好和规则会记下来：星标的核心铁律始终牢记，普通笔记按需检索。长对话接近上下文上限时自动摘要压缩，还能看到每个 Agent 的上下文容量条。',
        },
        {
          icon: 'control',
          title: '人始终在回路中',
          text: '一键停止任意正在工作的 Agent，不影响其他成员；立即注入指令在下一步就生效；Agent 之间也能「加急」纠偏；失败可一键重试，所有干预可追溯。',
        },
        {
          icon: 'eye',
          title: '全程透明，告别黑盒',
          text: '实时活动流把推理、工具调用、压缩过程逐条摊开，输入 / 输出 token 实时跳动。所有事件经 WebSocket 推送，无需刷新。',
        },
      ],
      moreTitle: '还有这些',
      more: [
        'Docker 沙盒',
        'Skill 技能包',
        '联网搜索',
        '多模态',
        'TSP 自定义工具',
        '多种驱动',
        '预置团队',
        '17 个角色模板',
        '亮 / 暗主题',
        '中英双语',
        '团队导出导入',
        'HTTP Token 鉴权',
      ],
    },

    workflow: {
      eyebrow: '怎么工作',
      title: '一句话，团队自己转起来',
      steps: [
        {
          no: '01',
          title: '你说一句需求',
          text: '「帮我创建一个软件研发团队，挂在总部下面，由两个开发一个测试组成。」',
        },
        {
          no: '02',
          title: '主 Bot 自动组队',
          text: '自动创建部门、招募成员、分配职责与主管、生成部门群聊并热重载上岗。换主管、改名、增减人手也只需一句话。',
        },
        {
          no: '03',
          title: '成员自己接力',
          text: '项目经理拆需求 → 工程师在 Docker 沙盒里写代码 → 测试验收。不用画流程图：谁下一步上场，团队自己决定。',
        },
      ],
      note: '内置预置团队：软件研发团队、研发团队强化版（含架构师 / 产品 / UI / 前端）、创意脑暴团队，以及 17 个精心调校的角色模板。',
    },

    control: {
      eyebrow: '透明与掌控',
      title: '人在回路中，全程看得见',
      lead: '不是把任务丢给 AI 就撒手不管——每一个动作都实时呈现，你随时可以踩刹车、打方向。',
      bullets: [
        '一键停止任意正在工作的 Agent，不影响其他成员',
        '立即注入指令：当前步骤结束后马上读到，不用等整轮干完',
        'Agent 之间也能发加急消息，主管发现方向错了即时纠偏',
        '失败可一键重试，所有干预都有记录可追溯',
        '推理、工具调用、压缩过程逐条呈现，token 实时跳动',
        '任务时间线、容器状态、记忆面板——团队在干什么一目了然',
      ],
      imgAlt: 'Agent 实时活动流：推理、工具调用与 token 用量',
    },

    platforms: {
      eyebrow: '多形态',
      title: '随处可用',
      lead: '桌面 / 手机 Web / Docker / 源码，总有一种方式适合你。',
      copy: '复制命令',
      copied: '已复制',
      items: [
        {
          id: 'desktop',
          icon: 'desktop',
          title: '桌面应用',
          text: '基于 Tauri 的原生窗口，双击即用，关窗驻留托盘。支持 macOS（Apple Silicon / Intel）与 Windows x64。',
          bullets: ['零额外依赖，下载即用', '首次启动引导配置模型 API'],
          cta: '前往 Releases 下载',
          href: 'releases',
        },
        {
          id: 'mobile',
          icon: 'phone',
          title: '手机 Web',
          text: '专为移动端优化的响应式界面：底部「消息 / 任务 / 系统设置」一目了然，部署后用手机浏览器随时查看群聊、跟进任务看板、切换团队。',
          bullets: ['响应式布局', '底部三键导航'],
        },
        {
          id: 'theme',
          icon: 'theme',
          title: '亮 / 暗双主题',
          text: '深色与浅色主题一键切换，顶栏即可切换，兼顾白天办公与夜间值守。',
          bullets: ['中英双语界面', '团队导出导入', 'HTTP Token 鉴权'],
        },
      ],
      docker: {
        title: 'Docker 一键部署',
        text: '适合服务器 / NAS / 团队共享。镜像同时发布在 GitHub Container Registry 与 Docker Hub。',
        code: 'docker run -d \\\n  --name togospace \\\n  -p 127.0.0.1:7180:7180 \\\n  -v ~/togospace-data:/storage \\\n  ghcr.io/alexazhou/togospace:latest',
        note: '对外暴露端口前必须开启鉴权（setting.json 的 auth）——详见 Docker 部署指南。',
        copy: '复制命令',
        copied: '已复制',
        cta: 'Docker 部署指南',
      },
      source: {
        title: '源码运行',
        text: 'Web 控制台（Vue 3）+ 终端界面（Textual TUI），也可以从源码启动。',
        code: 'git clone https://github.com/alexazhou/togobot.git\ncd togobot\npython3 -m venv .venv\n.venv/bin/pip install -r requirements.txt\n./scripts/start_backend.sh',
        cta: '查看源码',
      },
    },

    models: {
      eyebrow: '模型自由',
      title: '零依赖，模型自由，不被绑定',
      lead: '内置原生多智能体运行时与完整工具链——不需要预先安装 Claude Code、Codex 等其他 Agent，填入大模型 API Key 即可启动团队协作。',
      points: [
        {
          title: '零外部 Agent 依赖',
          text: '下载即用；同时可选兼容 Claude Agent SDK 驱动。',
        },
        {
          title: '兼容 OpenAI 与 Anthropic 两种协议',
          text: '内置常用服务商一键配置，也支持任意自定义兼容接口。',
        },
        {
          title: '不同 Agent 用不同模型',
          text: '让贵的模型当主管，便宜的模型干活。',
        },
      ],
      providersTitle: '内置一键配置',
      providers: [
        'OpenAI',
        'Anthropic Claude',
        'Google Gemini',
        'DeepSeek',
        '阿里云通义千问',
        '火山引擎 Coding Plan',
        '小米 MiMo',
        'OpenCode Go',
        '任意兼容接口',
      ],
    },

    story: {
      eyebrow: '名字的由来',
      title: 'Togo 的故事',
      badge: '1925 · 诺姆血清接力',
      paragraphs: [
        'Togo 是 1925 年诺姆血清接力中的传奇雪橇犬，它带领团队跑完了整场接力中最长、最危险的一段。',
        '我们用这个名字，致敬那种无畏艰险、使命必达的协作精神——这正是我们想赋予多智能体团队的特质。',
      ],
      imgAlt: 'TogoBot 的雪橇犬标识',
    },

    download: {
      title: '准备好组建你的 AI 团队了吗？',
      lead: '下载桌面版，或一条 docker 命令部署到你的服务器。',
      primary: '下载桌面版',
      secondary: 'Docker 部署指南',
      tertiary: 'GitHub 源码',
      communityTitle: '加入微信交流群',
      communityText: '反馈问题、分享你的 AI 团队玩法。',
      qrAlt: '微信交流群二维码',
      qrHint: '点击二维码放大',
      qrClose: '关闭',
    },

    faq: {
      eyebrow: '常见问题',
      title: '你可能想知道',
      items: [
        {
          q: '需要先装 Claude Code、Codex 之类的 Agent 吗？',
          a: '不需要。TogoBot 内置原生多智能体运行时与完整工具链，下载即用，填入大模型 API Key 就能开始；同时也提供兼容 Claude Agent SDK 的驱动可选。',
        },
        {
          q: '支持哪些模型？',
          a: '兼容 OpenAI 与 Anthropic 两种协议，内置 OpenAI、Anthropic Claude、Google Gemini、DeepSeek、阿里云通义千问、火山引擎 Coding Plan、小米 MiMo、OpenCode Go 等一键配置，也支持任意自定义兼容接口。不同 Agent 可以用不同模型。',
        },
        {
          q: '支持哪些系统和形态？',
          a: '桌面应用支持 macOS（Apple Silicon / Intel）与 Windows x64；此外还有手机 Web、Docker 一键部署，以及源码运行（Vue 3 控制台 + Textual TUI）。',
        },
        {
          q: '设置入口在哪？',
          a: '页面左上角的齿轮图标。',
        },
        {
          q: 'Agent 调用失败或停住了怎么办？',
          a: '点击左下角的 Agent 卡片，在活动面板里点「重试」；也可以直接注入指令，或在容量条旁点压缩手动压缩上下文。',
        },
        {
          q: '数据存在哪？会收集我的数据吗？',
          a: '本地优先：不收集、不上报用户数据。启动时会向 GitHub 查询版本更新（不携带用户身份信息），可在设置中关闭。',
        },
        {
          q: '从 TogoSpace 升级要注意什么？',
          a: '新版应用名是 Togobot，但 bundle identifier 沿用 com.togospace.desktop，macOS 不会自动覆盖旧的 TogoSpace.app——请先把旧 app 拖进废纸篓，再安装 Togobot.app。数据目录（~/.togospace）没有改动，不会丢配置、会话或工作区。',
        },
        {
          q: '怎么部署到服务器 / NAS？',
          a: '用 Docker 一键部署即可（ghcr.io/alexazhou/togospace:latest），详见 Docker 部署指南。对外暴露端口前请务必开启鉴权。',
        },
      ],
    },

    footer: {
      tagline: '把一群 AI，组成一支真正的团队。',
      cols: [
        { title: '产品', links: [
          { label: '界面', href: '#showcase' },
          { label: '功能', href: '#features' },
          { label: '平台', href: '#platforms' },
          { label: '常见问题', href: '#faq' },
        ] },
        { title: '资源', links: [
          { label: 'GitHub 仓库', href: 'repo', ext: true },
          { label: 'Releases', href: 'releases', ext: true },
          { label: 'Docker 部署指南', href: 'docker', ext: true },
          { label: '反馈问题', href: 'issues', ext: true },
        ] },
        { title: '社区', links: [
          { label: 'Linux.do', href: 'https://linux.do', ext: true },
          { label: 'V2EX', href: 'https://www.v2ex.com', ext: true },
        ] },
      ],
      license: 'MIT License',
      privacy: '隐私政策',
      copyright: '© 2026 TogoBot',
      disclaimer: 'TogoBot 是独立开源项目。',
    },
  },

  en: {
    htmlLang: 'en',
    title: 'TogoBot — Turn a group of AIs into a real team',
    description:
      'TogoBot is a multi-bot AI team tool: agents split up work, hold discussions, assign tasks, review each other’s output — and remember what you told them. Desktop apps for macOS & Windows, mobile web, and Docker deployment.',
    skip: 'Skip to main content',

    nav: {
      links: [
        { label: 'Tour', href: '#showcase' },
        { label: 'Features', href: '#features' },
        { label: 'Platforms', href: '#platforms' },
        { label: 'FAQ', href: '#faq' },
      ],
      github: 'GitHub',
      langSwitch: '中文',
      langSwitchLabel: '切换到中文',
      download: 'Download',
    },

    hero: {
      badge: 'Open source · MIT · Local-first',
      title1: 'Turn a group of AIs ',
      title2: 'into a real team.',
      lead: 'They split up work, hold discussions, assign tasks, review each other’s output — and remember what you told them. All you have to do is be the boss.',
      primary: 'Download desktop app',
      secondary: 'View source on GitHub',
      meta: ['macOS · Windows', 'Mobile web ready', 'One-command Docker'],
      artAlt: 'Four huskies pulling a glowing sled — the TogoBot multi-bot team',
      chips: ['Project Manager', 'Architect', 'Engineer', 'QA', 'Designer'],
    },

    showcase: {
      eyebrow: 'A real look inside',
      title: 'An AI team you can watch',
      lead: 'Group chats, task boards, live activity — every step of every agent is laid out in front of you.',
      tabs: [
        {
          id: 'chat',
          label: 'Group chat',
          caption: 'Agents discuss in group rooms, coordinate one-on-one in private rooms, and speak up autonomously — no pre-defined workflow required.',
          img: '/images/en/chat.png',
        },
        {
          id: 'team',
          label: 'Org structure',
          caption: 'Organize departments and managers like a real company, scaling to large numbers of collaborating agents.',
          img: '/images/en/team_editor.png',
        },
        {
          id: 'task',
          label: 'Task board',
          caption: 'Folder tree + multi-column kanban: task breakdown, dependencies, review and a full timeline on one board.',
          img: '/images/cn/task.png',
        },
        {
          id: 'memory',
          label: 'Memory',
          caption: 'Starred rules are always remembered; long conversations are auto-summarized before hitting the context limit.',
          img: '/images/cn/memory.png',
        },
        {
          id: 'activity',
          label: 'Activity feed',
          caption: 'Reasoning, tool calls and token usage stream in real time — stop, interject, or correct course whenever you like.',
          img: '/images/cn/active_list.png',
        },
        {
          id: 'mobile',
          label: 'Mobile',
          caption: 'Open it in a mobile browser: Messages / Tasks / Settings, three taps at the bottom.',
          img: '/images/cn/mobile.png',
        },
      ],
    },

    features: {
      eyebrow: 'Core capabilities',
      title: 'Why TogoBot',
      lead: 'Say goodbye to rigid workflows — let a group of agents work the way a real team does.',
      items: [
        {
          icon: 'chat',
          title: 'Real team collaboration',
          text: 'Group chats + private chats: agents discuss in groups, coordinate one-on-one, and speak up based on events. Team awareness: they can look up the org chart and teammates’ status — and will wake up a teammate that got stuck.',
        },
        {
          icon: 'org',
          title: 'Multi-level org structure',
          text: 'Divide departments, set managers and members like a real company. Tell the Chief Assistant (Main Bot) what you need — it creates departments, recruits members, assigns roles & managers, opens group chats and hot-reloads everyone onto duty.',
        },
        {
          icon: 'board',
          title: 'Structured tasks & kanban',
          text: 'Agents create tasks, assign owners and reviewers; parent/child tasks and dependencies are supported, and when a dependency finishes the next task moves automatically. Every transition and comment is kept on a ticket-style timeline.',
        },
        {
          icon: 'memory',
          title: 'Long-term memory & context control',
          text: 'Your preferences and rules are remembered: starred rules always stay top of mind, other notes are retrieved on demand. Long conversations auto-summarize near the context limit, and you can watch each agent’s context gauge.',
        },
        {
          icon: 'control',
          title: 'You stay in the loop',
          text: 'Stop any working agent with one click without affecting the rest; inject instructions that land at the next step; agents can send urgent corrections to each other; retry failures with one click — every intervention is traceable.',
        },
        {
          icon: 'eye',
          title: 'Fully transparent, no black box',
          text: 'The live activity feed lays out reasoning, tool calls and compaction step by step, with input/output tokens ticking live. Everything is pushed over WebSocket — no refresh needed.',
        },
      ],
      moreTitle: 'And more',
      more: [
        'Docker sandbox',
        'Skill packs',
        'Web search',
        'Multimodal',
        'Custom tools (TSP)',
        'Multiple drivers',
        'Preset teams',
        '17 role templates',
        'Light / dark themes',
        'Chinese & English UI',
        'Team import / export',
        'HTTP token auth',
      ],
    },

    workflow: {
      eyebrow: 'How it works',
      title: 'One sentence, and the team runs itself',
      steps: [
        {
          no: '01',
          title: 'You state the need',
          text: '“Create a software R&D team under HQ with two developers and one tester.”',
        },
        {
          no: '02',
          title: 'The Main Bot builds the team',
          text: 'It creates the department, recruits members, assigns roles & managers, opens department group chats and hot-reloads everyone onto duty. Swapping managers, renaming or scaling headcount is also one message away.',
        },
        {
          no: '03',
          title: 'Members take the baton',
          text: 'The project manager breaks down the work → engineers write code in Docker sandboxes → testers review. No flowcharts: the team decides for itself who steps up next.',
        },
      ],
      note: 'Ready-to-use preset teams: Software R&D Team, Software R&D Team Pro (with Architect / Product / UI / Frontend), Creative Brainstorming Team, plus 17 carefully tuned role templates.',
    },

    control: {
      eyebrow: 'Transparency & control',
      title: 'In the loop, every step of the way',
      lead: 'Not fire-and-forget — every action is shown in real time, so you can hit the brakes or steer whenever you want.',
      bullets: [
        'Stop any working agent with one click, without affecting others',
        'Inject instructions that land right after the current step — no waiting for the whole turn',
        'Agents can send urgent corrections to each other when a manager spots a wrong direction',
        'Retry failures with one click; every intervention is logged and traceable',
        'Reasoning, tool calls and compaction stream one by one, with tokens ticking live',
        'Task timelines, container status and memory panels — see at a glance what the team is doing',
      ],
      imgAlt: 'Live agent activity: reasoning, tool calls and token usage',
    },

    platforms: {
      eyebrow: 'Everywhere',
      title: 'Use it anywhere',
      lead: 'Desktop, mobile web, Docker or from source — pick what fits you.',
      copy: 'Copy',
      copied: 'Copied',
      items: [
        {
          id: 'desktop',
          icon: 'desktop',
          title: 'Desktop app',
          text: 'A native Tauri window: double-click to open, stays in the tray when closed. Available for macOS (Apple Silicon / Intel) and Windows x64.',
          bullets: ['Zero extra dependencies', 'First-run guide for model API keys'],
          cta: 'Download from Releases',
          href: 'releases',
        },
        {
          id: 'mobile',
          icon: 'phone',
          title: 'Mobile web',
          text: 'A responsive UI tuned for phones: Messages / Tasks / Settings at the bottom. Once deployed, check group chats, follow the task board and switch teams from your mobile browser.',
          bullets: ['Responsive layout', 'Three-tab bottom navigation'],
        },
        {
          id: 'theme',
          icon: 'theme',
          title: 'Light & dark themes',
          text: 'Switch between dark and light themes with one click in the top bar — comfortable for daytime work and night duty alike.',
          bullets: ['Chinese & English UI', 'Team import / export', 'HTTP token auth'],
        },
      ],
      docker: {
        title: 'One-command Docker',
        text: 'Great for servers, NAS or team sharing. Also published on Docker Hub.',
        code: 'docker run -d \\\n  --name togospace \\\n  -p 127.0.0.1:7180:7180 \\\n  -v ~/togospace-data:/storage \\\n  ghcr.io/alexazhou/togospace:latest',
        note: 'Enable auth (setting.json → auth) before exposing the port — see the Docker guide.',
        copy: 'Copy command',
        copied: 'Copied',
        cta: 'Docker deployment guide',
      },
      source: {
        title: 'Run from source',
        text: 'Web console (Vue 3) + terminal UI (Textual TUI) — you can also start from source.',
        code: 'git clone https://github.com/alexazhou/togobot.git\ncd togobot\npython3 -m venv .venv\n.venv/bin/pip install -r requirements.txt\n./scripts/start_backend.sh',
        cta: 'View source',
      },
    },

    models: {
      eyebrow: 'Model freedom',
      title: 'Zero dependencies, free to choose any model',
      lead: 'A built-in native multi-agent runtime and full toolchain — no need to install Claude Code, Codex or any other agent first. Drop in an LLM API key and your team starts working.',
      points: [
        {
          title: 'No external agent dependency',
          text: 'Download and run; a Claude Agent SDK–compatible driver is also available.',
        },
        {
          title: 'OpenAI & Anthropic protocols',
          text: 'One-click presets for popular providers, plus any custom compatible endpoint.',
        },
        {
          title: 'Different models per agent',
          text: 'Let an expensive model be the manager and cheaper ones do the work.',
        },
      ],
      providersTitle: 'Built-in presets',
      providers: [
        'OpenAI',
        'Anthropic Claude',
        'Google Gemini',
        'DeepSeek',
        'Alibaba Qwen',
        'Volcengine Coding Plan',
        'Xiaomi MiMo',
        'OpenCode Go',
        'Any compatible endpoint',
      ],
    },

    story: {
      eyebrow: 'The name',
      title: 'The story of Togo',
      badge: '1925 · Serum Run to Nome',
      paragraphs: [
        'Togo was the legendary sled dog of the 1925 Serum Run to Nome, who led his team through the longest and most dangerous leg of the relay.',
        'We chose this name to honor that spirit of fearless, mission-driven collaboration — exactly what we want to bring to multi-agent teams.',
      ],
      imgAlt: 'The TogoBot husky mark',
    },

    download: {
      title: 'Ready to build your AI team?',
      lead: 'Download the desktop app, or deploy with one docker command.',
      primary: 'Download desktop app',
      secondary: 'Docker guide',
      tertiary: 'Source on GitHub',
      communityTitle: 'WeChat community',
      communityText: 'Report issues and share your AI team setups.',
      qrAlt: 'WeChat community QR code',
      qrHint: 'Click to enlarge',
      qrClose: 'Close',
    },

    faq: {
      eyebrow: 'FAQ',
      title: 'Things you may want to know',
      items: [
        {
          q: 'Do I need Claude Code, Codex or any other agent installed?',
          a: 'No. TogoBot ships a native multi-agent runtime and a full toolchain — download, add an LLM API key, and go. A Claude Agent SDK–compatible driver is also available if you prefer.',
        },
        {
          q: 'Which models are supported?',
          a: 'Both OpenAI and Anthropic protocols, with one-click presets for OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Alibaba Qwen, Volcengine Coding Plan, Xiaomi MiMo, OpenCode Go and any custom compatible endpoint. Different agents can use different models.',
        },
        {
          q: 'Which platforms are supported?',
          a: 'Desktop apps for macOS (Apple Silicon / Intel) and Windows x64; plus mobile web, one-command Docker deployment, and running from source (Vue 3 console + Textual TUI).',
        },
        {
          q: 'Where are the settings?',
          a: 'The gear icon in the top-left corner of the app.',
        },
        {
          q: 'An agent failed or got stuck — what now?',
          a: 'Click the agent card at the bottom-left and hit Retry in the activity panel. You can also inject instructions directly, or compact the context manually from the capacity bar.',
        },
        {
          q: 'Where is my data stored? Do you collect anything?',
          a: 'Local-first: no user data is collected or sent anywhere. On startup the app checks GitHub for a newer version (with no identity attached), and you can turn that off in settings.',
        },
        {
          q: 'Upgrading from TogoSpace?',
          a: 'The new app is named Togobot, but keeps the bundle identifier com.togospace.desktop — macOS will not overwrite the old TogoSpace.app. Remove the old app first, then install Togobot.app. The data directory (~/.togospace) is unchanged, so your settings, sessions and workspace are safe.',
        },
        {
          q: 'How do I deploy to a server / NAS?',
          a: 'Use the one-command Docker setup (ghcr.io/alexazhou/togospace:latest) — see the Docker deployment guide. Make sure to enable auth before exposing the port.',
        },
      ],
    },

    footer: {
      tagline: 'Turn a group of AIs into a real team.',
      cols: [
        { title: 'Product', links: [
          { label: 'Tour', href: '#showcase' },
          { label: 'Features', href: '#features' },
          { label: 'Platforms', href: '#platforms' },
          { label: 'FAQ', href: '#faq' },
        ] },
        { title: 'Resources', links: [
          { label: 'GitHub repository', href: 'repo', ext: true },
          { label: 'Releases', href: 'releases', ext: true },
          { label: 'Docker guide', href: 'docker', ext: true },
          { label: 'Report an issue', href: 'issues', ext: true },
        ] },
        { title: 'Community', links: [
          { label: 'Linux.do', href: 'https://linux.do', ext: true },
          { label: 'V2EX', href: 'https://www.v2ex.com', ext: true },
        ] },
      ],
      license: 'MIT License',
      privacy: 'Privacy policy',
      copyright: '© 2026 TogoBot',
      disclaimer: 'TogoBot is an independent open-source project.',
    },
  },
};
