// Add a software entry here together with its dedicated introduction route.
export const software = [
  {
    name: 'HSCode',
    category: '桌面 Agent 工作台',
    path: '/my-projects/hscode',
    summary: '让对话走进文件、终端与浏览器。把任务交给 Agent，也看清每一步如何完成。',
    features: ['模型调用记录', '本机工具', '会话协作', '定时任务'],
    image: '/hscode/workspace.png',
  },
  {
    name: '桌面助手',
    category: 'Windows 桌面伙伴与效率工具',
    path: '/my-projects/desktop-assistant',
    summary: '让桌面上的小伙伴接住文件、记住待办。文件口袋、持续提醒、动态角色与独立气泡，在日常操作里顺手多一点。',
    features: ['文件口袋', '持续提醒', '动态角色', '独立气泡'],
    image: '/desktop-assistant/overview-duo.png',
    visualLabel: 'PET / DESKTOP',
    visualTag: 'FILES × REMINDERS',
  },
  {
    name: 'EasySSH',
    category: 'SSH 远程开发工作台',
    path: '/my-projects/easyssh',
    summary: '把远程终端、文件编辑、GPU 状态和任务日志放在同一处。连接服务器，也看清工作如何运行。',
    features: ['远程终端', '文件编辑', 'GPU 状态', '实时日志'],
    image: '/easyssh/workspace.svg',
    visualLabel: 'SSH / WORKSPACE',
    visualTag: 'TERMINAL × FILES',
  },
]
