# Next.js Apple 风格个人主页设计规格

## 背景与目标

将当前静态个人主页重新制作为 TypeScript + Next.js 项目，并部署到新建 GitHub 仓库 `arwen-homepage`，通过 GitHub Pages 托管。

站点定位为面向潜在雇主的个人高管主页：集团信息化主管，关注 AI 技术与企业落地。新版本不是迁移旧视觉，而是按 Apple 风格重新组织版式、留白、层次和轻微动效。

## 设计方向

采用“高管系统式”Apple 风格：

- 明亮背景、强留白、精确排版、圆角模块和细腻阴影。
- 首页信息密度适中，既有 Apple 官网式高级感，也能让潜在雇主快速理解职业价值。
- 避免深蓝商务宣传、简历墙、过度科幻、复杂动效和 SaaS 营销页气质。

## 内容结构

页面为单页滚动结构：

1. Hero 第一屏：用大标题表达“连接业务系统、数据治理与 AI 落地”的核心价值。
2. Operating System 能力系统：展示信息化治理、业务流程、数据资产、AI 应用四个能力支柱。
3. Selected Impact 代表影响：用三个可替换成果模块说明“做过什么、带来什么价值”。
4. AI Perspective 技术观点：强调组织采用、数据基础、安全边界和业务闭环。
5. Contact 简洁联系区：邮箱、GitHub/LinkedIn/微信等占位，不做表单。

## 技术方案

- 使用 Next.js App Router + TypeScript。
- 使用静态导出 `output: "export"`，兼容 GitHub Pages。
- 使用全局 CSS 与 CSS 变量，不引入 UI 框架。
- 图片与 favicon 放入 `public/`。
- 使用 GitHub Actions 构建并发布到 GitHub Pages。
- 新建 GitHub 仓库 `arwen-homepage` 并推送代码。

## 约束

- 不做后台、不做 API、不做动态服务端渲染。
- 不引入外部 CDN 字体或第三方脚本。
- 不编造真实姓名、公司、联系方式、项目数字或履历。
- 所有个人资料保留清晰占位，便于后续替换。
- 移动端宽度约 390px 时不得出现横向溢出。
