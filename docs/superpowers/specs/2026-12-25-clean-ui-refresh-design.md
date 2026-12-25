# 清爽工具风 UI 改版设计（Looseleaf → Clean）

日期：2026-12-25
状态：已获用户批准（用户选择方案 A：现代极简工具风）

## 意图与原因

现有 Looseleaf 纸墨手绘风（暖纸底色 + Kevin Sans 手绘字体 + 霞鹜文楷 + 纸张纹理 + 抖动/倾斜物理参数）初看新颖，但作为日常高频使用的需求管理工具，长时间使用易视觉疲劳。用户明确要求换成"清爽一点"的风格。

## 目标

- 整体气质切换为现代极简工具风（参考 Linear / Notion）：中性灰白底、高对比文字、单一品牌强调色（蓝 #2563eb）、系统字体栈
- 暗色主题同步切换为中性深灰系（zinc）
- 保留全部功能与布局结构不变

## 非目标

- 不重构组件层级、不删 lib/ink 代码（先停用，后续可清理）
- 不改交互逻辑与路由

## 反目标

- 残留手绘字体（Kevin Sans / 霞鹜文楷）、纸张纹理、抖动/倾斜/错位等手绘物理效果
- 暖色纸底（#f5f2ea 系）

## 实现方案

核心杠杆：全应用 CSS 大量引用 `var(--ll-xxx, fallback)`，因此**改 token 值即可换掉 80% 视觉**，无需逐文件重写。

1. `src/styles/looseleaf.css`
   - 删除 Kevin Sans `@import`；`--font-hand` 重定义为系统字体栈（引用点不动）
   - `:root` 亮色 ll-* 色板 → 中性灰白 + 蓝强调
   - `.dark` 暗色 ll-* 色板 → zinc 深灰系
   - 手绘物理参数归零：--ll-wobble/jitter-k/tilt-_/misreg-_/grain → 0，--ll-blend → normal
2. `src/styles/tokens.css`：--bg-app 等高层 token 同步中性化
3. `src/styles/base.css`：body font-family 换系统栈
4. 页面 CSS（mindmap/sidebar/kanban/markdown-drawer 等）：随 token 自动变化；清理残留的纸张纹理 background 与 font-hand 直引
5. `src/components/ui/`：paper/card/tape/icon 等 ink 装饰组件简化或替换为清爽实现；button 去手绘边框
6. `src/App.tsx`：移除 InkProvider（若 ui 组件不再依赖）

## 验证

- `npm run lint` + `npm run build` 通过
- 起 Vite dev，用浏览器 MCP 截图对比亮/暗两个主题的关键页面（项目管理首页、导图画布、Markdown 抽屉、看板）

## DocMind PRD 协同

DocMind MCP 服务当前未运行（端口 6001 无监听），启动应用后需补同步：模块 2.2（节点视觉渲染）、10.2（渲染相关）的视觉风格描述更新。
