export const site = {
  person: {
    name: '侯开纪',
    nameEn: 'Kaiji Hou',
    tagline: 'AI 算法工程师 · 计算机视觉与智能体系统',
    location: '武汉',
    email: '1377295397@qq.com',
    gmail: 'houkaiji1124@gmail.com',
    phone: '18963972706',
    links: {
      github: 'https://github.com/kaijiHou?tab=repositories',
      scholar: '',
      cv: '',
    },
    about: [
      '我是侯开纪，研究计算机视觉，开发智能体系统。我的研究覆盖跨视角地理定位与可控图像生成。',
      '在工程实践中，我完成了从模型训练到推理部署的工作，开发了多模态分析系统、桌面智能体和远程开发工具。',
    ],
    strengths: [
      {
        title: '智能体系统',
        desc: '开发桌面智能体，实现多工具协作、会话管理与自动化任务调度。',
      },
      {
        title: '视觉表征与生成',
        desc: '提出跨视角特征对齐方法，设计多视角图像生成框架，发表相关论文。',
      },
      {
        title: '多模态大模型',
        desc: '完成大模型领域适配与推理服务部署，开发视觉语言分析和知识问答系统。',
      },
      {
        title: '训练与评测自动化',
        desc: '构建多模态训练数据，打通自动标注、模型训练、性能评测与模型导出流程。',
      },
      {
        title: '目标检测与终端部署',
        desc: '开展目标检测算法研发，完成视觉模型的跨框架迁移、终端部署与应用集成。',
      },
    ],
    skills: [
      { name: '智能体系统', items: ['工具调用', '会话管理', '任务编排'] },
      { name: '计算机视觉', items: ['目标检测', '表征学习', '跨视角检索', '扩散生成'] },
      { name: '大模型应用', items: ['领域微调', '检索增强', '多模态推理'] },
      { name: '系统工程', items: ['训练自动化', '推理优化', '终端部署', '桌面开发'] },
    ],
  },

  publications: [
    {
      title: 'Direction-Robust UAV–Satellite Cross-View Geo-Localization via Spatial Adaptive Alignment and Circular Adjacent-Direction Gated Interaction',
      venue: 'Drones',
      year: '2026',
      status: '已录用 · 2026.11.09',
      authors: 'Yonghao Yang, Kaiji Hou, Siyu Zhu, Qiang Tong, Xiulei Liu, Xuhong Liu',
      image: '/papers/drones-direction-robust.png',
      abstract:
        '面向无人机与卫星图像之间的跨视角差异及无人机观测方向变化，本文提出从空间对齐到方向交互的渐进式定位框架。空间自适应对齐模块（SAAM）通过跨维度注意力与细粒度一致性约束缩小视角间特征差异；方向感知模块（DAM）将径向特征组织为环形序列，通过相邻方向的通道级门控交互建模局部连续性，同时保留方向特异性。在 University-1652 上，三次独立训练的 UAV→卫星检索 R@1/AP 均值为 94.63%/95.46%，卫星→UAV 为 96.86%/93.97%；在 18 个无人机观测方向区间保持稳定表现，并验证了向 SUES-200 未见区域与飞行高度的直接迁移能力。',
      links: {},
      tags: ['UAV–Satellite', 'Feature Alignment', 'Direction Awareness'],
      highlight: 'University-1652：R@1 94.63% · AP 95.46%（UAV→卫星，三次均值）',
    },
    {
      title:
        'MCFA: Multi-Scale Cascade and Feature Adaptive Alignment Network for Cross-View Geo-Localization',
      venue: 'Sensors (JCR Q2, SCI)',
      year: '2025',
      authors: 'Kaiji Hou, Qiang Tong, Na Yan, Xiulei Liu, Shoulu Hou',
      doi: '10.3390/s25144519', pages: '4519',
      image: '/papers/mcfa.jpg',
      abstract:
        '跨视角地理定位（CVGL）因无人机与卫星图像在视角和场景布局上的剧烈差异面临巨大挑战。本文提出多尺度级联与特征自适应对齐网络（MCFA），包含多尺度级联模块（MSCM）和特征自适应对齐模块（FAAM）。MSCM 通过关联与融合捕获目标邻近区域特征，增强模型鲁棒性；FAAM 通过动态加权特征对齐，自适应调整跨视角特征差异，实现无人机与卫星图像间的精准对齐。',
      links: {
        paper: 'https://www.mdpi.com/1424-8220/25/14/4519',
        code: '',
      },
      tags: ['Geo-Localization', 'Cross-view', 'Feature Alignment'],
      highlight: '跨域泛化提升 >5.8%',
    },
    {
      title: 'Structural Perception Enhancement for Cross-View Geo-Localization',
      venue: 'PRCV (CCF C)',
      year: '2025',
      authors: 'Na Yan, Qiang Tong, Kaiji Hou, Xiulei Liu, Shoulu Hou',
      doi: '10.1007/978-981-95-5628-1_33', pages: '478--492', published: '2026',
      image: '/papers/spe.jpg',
      abstract:
        '由于无人机（UAV）与卫星图像之间的视角和场景布局存在巨大差异，跨视角地理定位（CVGL）面临显著挑战。现有方法主要强调全局语义特征提取，但往往忽略细粒度局部区域，且在跨视角特征对齐方面存在困难。为此，我们提出结构感知增强（SPE）网络，基于 DINOv2 骨干架构，集成局部区域挖掘模块（LRMM），用于提取判别性区域特征并实现精确的跨视角特征对齐。此外，引入样本再平衡策略（SRS）以解决卫星图像稀缺和样本不平衡导致的训练不稳定问题。',
      links: {
        paper: 'https://link.springer.com/chapter/10.1007/978-981-95-5628-1_33',
        code: 'https://github.com/kaijiHou/SPE-Net',
      },
      tags: ['DINOv2', 'Cross-view', 'Retrieval'],
      highlight: 'R@1 +0.44%、AP +0.96%',
    },
    {
      title: 'Geometry-Aware Diffusion for Controllable Multi-View Aerial Generation (View-Diff)',
      venue: 'PRCV (CCF C)',
      year: '2025',
      authors: 'Na Yan, Siyu Zhu, Kaiji Hou, Xiulei Liu, Qiang Tong',
      doi: '10.1007/978-981-95-5699-1_34', pages: '493--506', published: '2026',
      image: '/papers/viewdiff.jpg',
      abstract:
        '多视角图像生成常因三维场景理解不足导致几何不一致与纹理不连续。本文提出 View-Diff，一个几何感知的双分支扩散框架。核心创新：1）双分支流水线——视角变换分支精确变换已知区域，空间引导模块利用场景几何特征引导未知区域真实补全，保持跨视角空间一致性；2）优化感知模块——引入结构保持感知损失，增强已知区域特征保持，提升整体一致性。',
      links: {
        paper: 'https://link.springer.com/chapter/10.1007/978-981-95-5699-1_34',
        code: '',
      },
      tags: ['Diffusion', 'Aerial', 'Multi-view'],
      highlight: '跨视角一致性更强',
    },
  ],

  projects: [
    {
      name: 'YQDet — 多模态检测分析系统',
      period: '2025.08 - 至今',
      role: '项目负责人',
      image: '/projects/YQDet.jpg',
      summary:
        '多模态检测分析系统 — 基于 Vue 3 + YOLOv11 + Qwen3-VL 的图片/视频目标检测与语义分析平台，支持类别筛选、Qwen-VL 多模态匹配、历史记录可视化大屏。系统采用 YOLOv11 进行快速目标粗筛，若无检测目标则直接跳过，避免无效调用；若存在目标则触发 Qwen3-VL 进行深度多模态语义分析，在保证精度的同时显著降低大模型调用成本与延迟。',
      bullets: [
        '基于 YOLOv11 实现快速目标检测粗筛，无目标直接跳过，有目标才触发大模型分析，显著降低 API 调用成本。',
        '集成 Qwen3-VL 多模态大模型进行深度语义分析，实现目标属性识别、场景理解与自然语言描述生成。',
        'Vue 3 前端支持图片上传、视频帧提取、类别筛选、检测结果可视化对比。',
        '历史记录大屏展示，支持检测数据统计、趋势分析与结果回溯。',
      ],
      stack: ['Vue 3', 'YOLOv11', 'Qwen3-VL', 'Python', 'FastAPI', 'ECharts'],
      links: { github: 'https://github.com/kaijiHou/YQDet' },
    },
    {
      name: '无人机定位系统（清华大学合作项目）',
      period: '2024.02 - 2025.04',
      role: '算法设计',
      image: '/projects/uav.jpg',
      summary:
        '使用深度学习模型完成无人机在 GNSS 拒止条件下的快速定位。通过构建无人机影像与高分辨率卫星底图匹配系统，高效智能地为用户定位出任意大小区域的影像，实现区域快速定位。',
      bullets: [
        '创新性提出环形细粒度池化与多轴空间注意力模块，并基于 DINOv3、GIM 等深度学习模型搭建跨视角图像检索流程，使整体定位准确率较主流方法提升 13.4%。',
        '主导模型从 PyTorch 向国产深度学习平台 Jittor 的高效迁移，完成国产 NPU 与推理环境适配，并成功在华为昇腾开发板实现部署，实现完全国产化的推理方案。',
        '基于上述研究成果，以第一作者在 SCI 期刊发表论文。',
      ],
      stack: ['PyTorch', 'DINOv3/GIM', 'Jittor', 'Ascend', 'NPU'],
      links: { github: 'https://github.com/kaijiHou/SPE-Net' },
    },
    {
      name: 'C++ 智能图像展示与检索服务',
      period: '2025.02 - 2025.09',
      role: '项目负责人',
      image: '/projects/cpp_server.jpg',
      summary:
        '开发多主题图文展示平台，用户可上传文字和图片生成分主题相册。系统后台自动生成原图与压缩图以平衡展示速度与存储开销。集成本地大语言模型语义检索模块，支持用户以自然语言描述搜索相关主题相册。',
      bullets: [
        '实现 HTTP/1.1 协议栈，基于 Reactor 实现非阻塞 I/O，能够高效处理大量并发连接与请求。',
        '使用 redis-plus-plus 构建多层缓存机制，实现动态内容异步预加载与客户端动态渲染，扩展实时访客计数与热门榜单功能。',
        '集成 llama3.2-3B-Instruct 模型，实现相册语义检索功能，检索准确率较关键词匹配提升约 35%。',
        '使用 OpenCV 和 libjpeg-turbo 对图片进行尺寸缩放和多格式压缩，压缩后图像体积减小 40%–60%。',
        '采用 RAII 机制与智能指针管理资源生命周期，利用移动语义避免大规模数据拷贝，通过 std::atomic、std::mutex 实现高效线程同步。',
      ],
      stack: ['C++', 'HTTP/1.1', 'Redis', 'OpenCV', 'llama.cpp', 'libjpeg-turbo'],
      links: {},
    },
    {
      name: '基于 QT 的斗地主游戏',
      period: '2024.11 - 2025.02',
      role: '个人项目',
      image: '/projects/doudizhu.jpg',
      summary:
        '基于 Qt 框架独立设计并开发了一款完整的斗地主游戏，实现了发牌、叫地主、智能 AI 对战、动画特效、记牌器及语音提示在内的全套功能。',
      bullets: [
        '实现发牌、叫地主、出牌验证等全套游戏规则，利用 Qt 信号与槽在游戏控制器、界面和玩家对象之间传递事件，确保实时同步。',
        '使用 QPropertyAnimation 实现卡牌移动、结算面板弹出等动画效果，通过状态管理精确控制游戏环节切换。',
        '基于 QThreadPool 与 QtConcurrent 实现机器人玩家，设计包含牌型分析、跟牌逻辑的智能算法，实现 AI 难度级别实时切换。',
        '完整开发记牌器、语音提示、倒计时和出牌建议等功能，实现卡牌选中、拖拽反馈等直观交互操作。',
      ],
      stack: ['C++', 'Qt', 'QThreadPool', 'QtConcurrent', 'Animation'],
      links: {},
    },
    {
      name: '图像超分辨率系统（国家级创新训练项目）',
      period: '2021.08 - 2023.06',
      role: '项目负责人',
      image: '/projects/srgan.jpg',
      summary:
        '编号：202111072003。基于 SRGAN 架构，采用 ConvNeXt 作为特征提取骨干，设计双分支超分辨率流程并改进感知模块，系统优化训练策略，显著提升图像超分辨率的细节恢复与感知质量。',
      bullets: [
        'SSIM 和 PSNR 较原论文平均提升 8%。',
        '在 Linux 环境下基于 Django 搭建超分辨率系统后端，完成模型推理接口设计与任务调度，实现图像上传、处理与结果返回的全流程服务。',
        '发表论文《基于 SRGAN 的图像超分辨率方法研究》，并完成申请书、技术文档、结项报告撰写。',
      ],
      stack: ['PyTorch', 'SRGAN', 'ConvNeXt', 'Django', 'Linux'],
      links: { project: 'http://gjcxcy.bjtu.edu.cn/NewLXItemListForStudentDetail.aspx?ItemNo=744392&year=2021&type=student&IsLXItem=0' },
    },
  ],

  experience: [
    {
      company: 'AI 应用与系统研发',
      title: '算法工程师',
      period: '2026.07 - 至今（武汉）',
      current: true,
      bullets: [
        '开展目标检测算法研发与模型评测。',
        '完成视觉模型的终端部署与推理优化。',
        '负责算法与应用软件集成。',
        '参与桌面智能体研发。',
        '开发任务管理与结果展示功能。',
      ],
    },
    {
      company: '北京旷视科技有限公司',
      title: '大模型算法实习生',
      period: '2025.10 - 2026.03（北京）',
      bullets: [
        '搭建视觉模型训练与评测流程。',
        '开发自动标注系统。',
        '实现训练监控与异常管理。',
        '建设多类型语料库。',
        '开发文档生成与校验平台。',
      ],
    },
    {
      company: '北京研搜科技有限公司',
      title: '大模型算法工程师',
      period: '2024.12 - 2025.07（北京）',
      bullets: [
        '开发领域问答与摘要系统。',
        '构建领域指令数据集。',
        '完成大模型微调与推理部署。',
        '开发检索增强问答流程。',
      ],
    },
  ],

  education: [
    {
      school: '北京信息科技大学',
      degree: '计算机技术（硕士）',
      period: '2023.09 - 2026.06（北京）',
      notes: ['校优秀毕业生', '校优秀硕士论文', '校一等奖学金'],
    },
    {
      school: '江汉大学',
      degree: '计算机科学与技术（本科）',
      period: '2019.09 - 2023.06（武汉）',
      notes: ['校优秀毕业生（排名前 5%）', '班长', '校优秀干部奖学金、校二等奖学金'],
    },
  ],

  honors: [
    '第四届天智杯"智慧地球领域"人工智能竞赛 全国前十（军事航天部队装备部主办）',
    '第14届中国大学生计算机设计大赛 全国三等奖',
    '第14届中国大学生计算机设计大赛 中南赛区 一等奖',
    '英语六级（513分），计算机软件著作权登记证书，英特尔 OpenVINO 资格证书',
  ],
}
