# Emotion Universe

Emotion Universe 是一个面向大学生的情绪记录与成长管理前端应用，帮助你把“当下的感受”变成可回顾、可分析、可行动的闭环：记录情绪 → 生成洞察 → 推荐行动 → 形成成长节奏。同时内置虚拟陪伴角色 Nova，在关键页面用克制、温柔的方式提供建议与提示。

本项目包含治愈互动模块（呼吸引导 + 冥想流程 + 视频展示），让你在忙碌与情绪波动时，随时获得可执行的放松练习。

## 项目亮点

- 宇宙视觉设计：Cosmos / Aurora 主题体系 + 明暗模式全局 token 驱动
- 虚拟陪伴 Nova：全局可拖拽、边缘吸附、上下文建议入口
- 情绪 → 分析 → 行动 → 成长闭环：用数据让“下一步”更明确
- 完全前端可运行（无需后端）：不依赖后端也能启动前端并使用 localStorage 进行展示与交互（登录与数据同步需要后端配合）
- 治愈互动模块：呼吸 + 冥想 + 视频（弹窗延迟加载）

## 技术栈

- React + Vite + TypeScript
- Tailwind CSS
- Framer Motion
- ECharts
- Zustand
- localStorage

## 页面结构

- `Home`：情绪记录与数据分析的入口概览，展示今日状态与核心路径
- `EmotionLog`：记录每日情绪与事件、标签，并支持历史记录与详情查看
- `Analytics`：基于情绪记录生成趋势、分布与洞察摘要（Light/Dark 可用）
- `Habits`：习惯打卡与连续成长反馈（含周视图）
- `Tasks`：任务新增/编辑/完成、专注计时与 Nova 轻陪伴建议
- `Growth`：成长概览与情绪轨迹回顾（时间轴分组与筛选）
- `Healing`：正念训练系统（呼吸引导 + 冥想流程）与治愈视频模块
- `Settings`：主题/明暗模式/动效偏好与数据导出/清空管理

## 功能说明（分模块）

- 情绪记录：输入情绪、强度、类别、备注与标签，并保存到本地/后端
- 数据分析：用 ECharts 渲染趋势、占比与强度分布，同时输出洞察文本与温和风险提示
- 习惯养成：习惯列表、今日打卡、连续成长与周视图
- 任务陪伴：今日任务管理与 Pomodoro 专注计时
- 成长系统：成长指标、成长节奏与情绪轨迹回顾
- 治愈互动：呼吸引导、冥想步骤流程、视频弹窗展示
- 虚拟角色 Nova：根据当前页面语境给出轻量建议，并支持全局拖拽与吸附

## 运行方式

> 前端与后端分别在两个目录内启动。

### 1) 启动前端

```bash
cd emotion-universe
npm install
npm run dev
```

前端默认使用 Vite 运行。

### 2)（可选但推荐）启动后端

```bash
cd emotion-universe-server
npm install
npm run dev
```

后端提供登录、数据读写、以及分析所需的数据接口。

### 3) 构建

```bash
cd emotion-universe
npm run build

cd ../emotion-universe-server
npm run build
```

## 本地存储说明

localStorage 中使用以下 key（用于展示、偏好与持久化）：

- `eu:emotionEntries`：情绪记录列表
- `eu:habitsRecords`：习惯打卡记录
- `eu:tasksByDate`：任务按日期归档
- `eu:appSettings`：应用偏好（主题、明暗模式、动效等）
- `eu:companionVisible`：Nova 是否显示

以上数据可在不依赖后端的情况下用于前端展示与交互体验。

## 截图占位（待粘贴）

- 首页（Home）
- 分析页（Analytics）
- 治愈页（Healing）
- 项目特点总结（答辩用）

