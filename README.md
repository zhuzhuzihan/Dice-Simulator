# Dice Simulator

一个基于 React、TypeScript、Vite 和 Tailwind CSS 的响应式骰子模拟器。

## 功能

- D4、D6、D16、D20 四种骰子
- 可配置投掷时长、缓动曲线与按钮行为
- 骰子动画、实时进度和最近投掷统计
- 中英文界面与浅色 / 深色主题
- 空格键快速投掷
- 设置与语言偏好本地保存
- 使用 `crypto.getRandomValues` 生成随机结果

## 开发

```bash
pnpm install
pnpm dev
```

默认开发地址：`http://localhost:3000`

## 验证与构建

```bash
pnpm typecheck
pnpm build
pnpm preview
```

## 代码结构

```text
src/
├── components/
│   ├── dice/          骰子视觉组件
│   ├── layout/        应用布局
│   ├── settings/      设置页复用组件
│   ├── ui/            基础图标
│   ├── DiceSelector   骰子选择
│   ├── HistoryPanel   历史与统计
│   └── RollControls   投掷控制
├── context/           设置状态与持久化
├── hooks/             投掷动画、主题
├── i18n/              国际化
├── lib/               骰子逻辑、随机数与工具函数
├── pages/             首页与设置页
└── types/             共享类型
```
