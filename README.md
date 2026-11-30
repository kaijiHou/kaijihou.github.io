# kaijihou.github.io
个人博客

## 在“我的项目”添加软件

1. 在 `src/content/software.js` 的 `software` 数组添加一项：`name`（名称）、`category`（分类）、`path`（独立页面路由）、`summary`（简介）、`features`（功能标签）、`image`（公开封面）。可选 `visualLabel`、`visualTag` 设置展台标识。
2. 在 `src/views/` 创建介绍页，参考 `Hscode.vue` 或 `DesktopAssistant.vue`。使用唯一的 `<main id="项目名-main" tabindex="-1">`；需要图片放大时声明 `preview-image` 事件并传出图片地址与说明。
3. 在 `src/router/index.js` 注册 `/my-projects/项目名`，使用懒加载组件，并设置 `meta: { contentId: '项目名-main' }`。列表会自动出现入口，无需修改首页首屏或导航。
4. 公开素材放 `public/项目名/`，只使用核对过的合成演示数据和压缩展示图/短片，不上传原始照片、完整精灵图或角色素材包。功能、更新记录和指南可单独放在 `src/content/项目名.js`，不要上传私人文件、真实配置、工资、凭据或未授权全文。

完成后运行生产构建，检查电脑/手机、图片放大、链接与导航；只暂存本次文件，推送 `main` 并确认 GitHub Pages 和正式站生效。
