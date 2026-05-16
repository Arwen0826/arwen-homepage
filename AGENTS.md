# AGENTS.md

## 项目概览

这是一个使用 TypeScript + Next.js 构建的个人主页项目，目标是部署到 GitHub 仓库 `arwen-homepage` 并通过 GitHub Pages 托管。

站点定位：

- 主要身份：集团信息化主管。
- 延展方向：关注 AI 技术在企业场景中的实际落地。
- 目标受众：潜在雇主。
- 视觉风格：简洁、高端、接近 Apple 官网的留白、排版和组件层次。

这个站点应该像一个克制、专业、有判断力的个人高管主页，不要做成传统简历页、企业宣传页或 SaaS 营销页。

## 技术栈

- Next.js App Router
- TypeScript
- React
- 全局 CSS 与 CSS 变量
- 静态导出 `output: "export"`
- GitHub Actions + GitHub Pages

项目不需要后台服务、数据库、API 路由或动态服务端渲染。

## 目录结构

- `src/app/layout.tsx`：页面根布局与元信息。
- `src/app/page.tsx`：单页主页的组件组合入口。
- `src/app/globals.css`：全局样式、响应式布局、Apple 风格视觉系统。
- `src/components/`：页面分区组件。
- `src/data/profile.ts`：所有可替换个人内容和占位信息。
- `public/hero-ai-human-centered.png`：主页主视觉图片。
- `public/favicon.svg`：站点图标。
- `.github/workflows/pages.yml`：GitHub Pages 自动部署工作流。

## 本地开发命令

安装依赖：

```bash
npm install
```

本地开发：

```bash
npm run dev
```

类型检查：

```bash
npm run typecheck
```

静态构建：

```bash
npm run build
```

构建后会生成 `out/` 目录，用于 GitHub Pages 部署。

## 内容规则

- 中文是主要内容语言。
- 英文只作为短标签、副标题或辅助说明，不要完整重复中文内容。
- 不要编造真实姓名、公司、邮箱、电话、成果数字、项目经历或证书。
- 个人信息必须保留清晰占位，例如 `[姓名占位]`、`[成果占位 01]`。
- 修改个人资料时，优先编辑 `src/data/profile.ts`，不要把内容散落到多个组件里。

## 视觉与交互规则

- 保持明亮背景、强留白、精确排版、轻量圆角卡片和细腻阴影。
- 可以使用克制的 hover/transition，但不要加入复杂滚动动画或炫技动效。
- 避免深蓝商务宣传风、过度科幻、装饰性渐变球、简历墙和信息堆砌。
- 移动端约 390px 宽度时，中文标题不能横向溢出。
- 不要引入 UI 框架或外部 CDN 字体，除非用户明确要求。

## 部署规则

- GitHub 仓库名：`arwen-homepage`。
- 使用 GitHub Actions 构建并部署到 GitHub Pages。
- `next.config.ts` 必须保持静态导出配置：
  - `output: "export"`
  - `trailingSlash: true`
  - `images.unoptimized: true`

## 验证清单

完成修改前请至少检查：

- `npm run typecheck`
- `npm run build`
- 桌面宽度约 `1440x1100`
- 移动端宽度约 `390x1000`
- 页面无横向溢出
- 主视觉与 favicon 正常加载
- 导航锚点可跳转
- 占位信息仍然清晰，没有被伪造的真实资料替代
