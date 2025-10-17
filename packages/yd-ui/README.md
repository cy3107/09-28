# YD-UI 组件库

一个基于 React + TypeScript + Tailwind CSS 的组件库。

## 项目结构

```
yd-ui/
├── src/                    # 源代码目录
│   ├── components/         # 组件目录
│   │   └── Button/         # Button 组件
│   │       ├── Button.tsx  # 组件实现
│   │       └── index.ts    # 组件导出
│   └── index.ts           # 主入口文件
├── stories/               # Storybook 故事文件
│   └── Button.stories.ts  # Button 组件的 stories
├── dist/                  # 构建输出目录
└── .storybook/           # Storybook 配置

```

## 已完成的工作

### 1. ✅ 完成yd-ui组件库

- **标准目录结构**: 创建了 `src/components/` 标准组件目录结构
- **组件迁移**: 将 `Button.tsx` 从 `stories` 目录移动到 `src/components/Button/` 
- **入口文件**: 创建了 `src/index.ts` 主入口文件，用于导出所有组件
- **构建配置**: 
  - 更新 `package.json` 添加构建脚本和正确的入口点配置
  - 创建 `vite.config.ts` 支持库模式构建
  - 更新 `tsconfig.json` 支持类型声明文件生成
- **依赖管理**: 添加 Vite 和相关构建依赖

### 2. ✅ 完成私仓apps内 stories.ts和组件的分离操作

- **分离操作**: 将 `Button.stories.ts` 保留在 `stories/` 目录
- **路径更新**: 更新 stories 文件中的导入路径指向新的组件位置 `../src/components/Button/Button`
- **结构清晰**: 实现了组件代码和 stories 代码的完全分离

## 可用脚本

```bash
# 构建组件库
npm run build

# 构建类型声明文件
npm run build:types  

# 启动开发服务器
npm run dev

# 预览构建结果
npm run preview

# 启动 Storybook
npm run storybook

# 构建 Storybook 静态文件
npm run build-storybook
```

## 组件导出

组件库通过以下方式导出：

```typescript
// 从 yd-ui 导入
import { Button } from 'yd-ui';
import type { ButtonProps } from 'yd-ui';
```

## 构建产物

- `dist/index.js` - CommonJS 格式
- `dist/index.es.js` - ES Module 格式  
- `dist/index.d.ts` - TypeScript 类型声明文件

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式解决方案
- **Vite** - 构建工具
- **Storybook** - 组件文档和开发环境