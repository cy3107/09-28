# YD-UI Demo Application

这是一个展示 YD-UI 组件库使用的演示应用。

## 🎯 演示内容

### ✅ 分离操作确认
- **组件位置**: `packages/yd-ui/src/components/Button/`
- **Stories位置**: `packages/yd-ui/stories/Button.stories.ts` 
- **分离状态**: ✅ 完成 - 组件代码和 stories 完全分离

### 🧩 组件展示
- Button 组件的各种尺寸 (small, medium, large)
- Primary 和 Secondary 主题
- 自定义背景色
- 交互式点击计数器

## 🚀 运行方式

### 开发模式
```bash
cd packages/demo-app
npm run dev
```
访问: http://localhost:8080

### 构建生产版本
```bash
npm run build
npm run preview
```

## 📁 项目结构

```
demo-app/
├── src/
│   ├── App.tsx          # 主应用组件，展示所有 YD-UI 组件
│   ├── main.tsx         # React 应用入口
│   └── index.css        # 全局样式 (Tailwind CSS)
├── index.html           # HTML 入口
├── vite.config.ts       # Vite 配置
├── tailwind.config.js   # Tailwind CSS 配置
└── package.json         # 依赖配置
```

## 📦 关键依赖

- `yd-ui: file:../yd-ui` - 本地组件库依赖
- React 19 + TypeScript
- Vite (构建工具)  
- Tailwind CSS (样式)

## 🔍 如何验证分离操作

1. **查看组件位置**:
   ```bash
   ls packages/yd-ui/src/components/Button/
   # Button.tsx  index.ts
   ```

2. **查看 Stories 位置**:
   ```bash
   ls packages/yd-ui/stories/
   # Button.stories.ts  (其他 stories 文件...)
   ```

3. **验证导入路径**:
   ```typescript
   // Button.stories.ts 中的导入
   import { Button } from '../src/components/Button/Button';
   ```

4. **运行演示应用**:
   ```bash
   npm run dev
   ```
   
在浏览器中可以看到完整的组件展示和分离状态确认信息。