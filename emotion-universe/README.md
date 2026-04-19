# Emotion Universe

Emotion Universe 是一个**前端为主、无后端依赖**的比赛展示级 Web 应用：面向大学生，提供「情绪记录 → 可视化分析 → 行动习惯/任务 → 成长总结 → 治愈陪伴」的完整闭环，并内置虚拟陪伴角色 **Nova**。

## 技术栈

- React + Vite + TypeScript
- Tailwind CSS
- Zustand
- ECharts
- Framer Motion
- localStorage（离线可演示）

## 功能模块

- **Home（宇宙总览）**：Hero 主视觉、宇宙舞台、状态概览、核心入口、Nova 预览。
- **EmotionLog（情绪记录）**：情绪选择、强度滑块、类别、标签、自定义输入、校验、提交持久化、历史回显与详情。
- **Analytics（情绪分析）**：时间范围联动（7/30/All），趋势/占比/分布/高频标签，规则洞察与温和风险提示。
- **Habits（习惯打卡）**：固定习惯、每日打卡、streak、周视图、里程碑提示，本地持久化。
- **Tasks（任务陪伴）**：今日任务 CRUD、优先级展示、情绪驱动推荐任务、番茄钟、完成反馈与 Nova 轻陪伴。
- **Growth（成长）**：成长概览（记录/习惯/任务汇总）、情绪画像、徽章墙、本周成长卡片；并保留「情绪轨迹回顾」Tab。
- **Healing（治愈互动）**：呼吸引导、鼓励语录、解压互动、安静模式入口、Nova 轻陪伴。
- **Settings（设置）**：主题/明暗/动效/背景/Nova 开关（真实生效）、数据导出 JSON、清空本地数据（带确认）。

## 页面路由

- `/` Home
- `/emotion-log` EmotionLog
- `/analytics` Analytics
- `/habits` Habits
- `/tasks` Tasks
- `/growth` Growth（含成长概览与轨迹回顾 Tab）
- `/healing` Healing
- `/settings` Settings

## 启动方式

在项目目录 `emotion-universe` 下：

```bash
npm install
npm run dev
```

构建：

```bash
npm run build
```

## 本地存储说明（localStorage）

数据全部存储在 localStorage（前缀 `eu:`），便于离线演示与快速部署。

核心 key（部分）：

- `eu:emotionEntries`：情绪记录数据
- `eu:emotionDraft`：情绪记录草稿
- `eu:habitsRecords`：习惯打卡记录
- `eu:tasksByDate`：按日期的任务列表
- `eu:appSettings`：主题/动效/背景等设置
- `eu:companionVisible`：Nova 显示开关

在 Settings 页面可一键导出 JSON 或清空本地数据。

## 亮点总结（答辩可用）

- **比赛级视觉底座**：宇宙深色治愈风、玻璃拟态、柔光渐变、克制动效统一。
- **完整可演示闭环**：从记录到分析，再到行动与成长总结，最后到治愈体验与设置能力。
- **Nova 虚拟陪伴**：多状态、轻动画、对话气泡与页面语境文案；支持显示开关与情绪联动。
- **无后端依赖**：localStorage 持久化，适合离线与赛场环境展示。

## 推荐答辩演示路径

Home → EmotionLog → Analytics → Habits → Tasks → Growth → Healing → Settings

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
