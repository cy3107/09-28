import React, { useState } from 'react'
import { Button } from 'yd-ui'

function App() {
  const [clickCount, setClickCount] = useState(0)

  const handleClick = () => {
    setClickCount(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* 标题部分 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            YD-UI 组件库 Demo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            这是一个使用 YD-UI 自定义组件库的演示页面。组件库已完成分离操作，
            组件代码位于 <code className="bg-gray-100 px-2 py-1 rounded">src/components/</code>，
            Stories 文件位于 <code className="bg-gray-100 px-2 py-1 rounded">stories/</code>
          </p>
        </div>

        {/* 分离状态展示 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">✅ 分离操作完成状态</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-lg font-medium text-green-700">组件位置</h3>
              <code className="block bg-green-50 text-green-800 px-3 py-2 rounded text-sm">
                packages/yd-ui/src/components/Button/Button.tsx
              </code>
              <code className="block bg-green-50 text-green-800 px-3 py-2 rounded text-sm">
                packages/yd-ui/src/components/Button/index.ts
              </code>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium text-blue-700">Stories 位置</h3>
              <code className="block bg-blue-50 text-blue-800 px-3 py-2 rounded text-sm">
                packages/yd-ui/stories/Button.stories.ts
              </code>
              <p className="text-sm text-gray-600">
                Stories 文件已更新导入路径指向新的组件位置
              </p>
            </div>
          </div>
        </div>

        {/* Button 组件演示 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Button 组件演示</h2>
          
          {/* 点击计数器 */}
          <div className="mb-8 text-center">
            <p className="text-lg text-gray-600 mb-4">
              按钮点击次数: <span className="font-bold text-indigo-600">{clickCount}</span>
            </p>
          </div>

          {/* 不同类型的按钮 */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Primary 按钮</h3>
              <div className="flex flex-wrap gap-4">
                <Button 
                  primary 
                  size="small" 
                  label="Small Primary" 
                  onClick={handleClick}
                />
                <Button 
                  primary 
                  size="medium" 
                  label="Medium Primary" 
                  onClick={handleClick}
                />
                <Button 
                  primary 
                  size="large" 
                  label="Large Primary" 
                  onClick={handleClick}
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Secondary 按钮</h3>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="small" 
                  label="Small Secondary" 
                  onClick={handleClick}
                />
                <Button 
                  size="medium" 
                  label="Medium Secondary" 
                  onClick={handleClick}
                />
                <Button 
                  size="large" 
                  label="Large Secondary" 
                  onClick={handleClick}
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-3">自定义背景色</h3>
              <div className="flex flex-wrap gap-4">
                <Button 
                  label="红色按钮" 
                  backgroundColor="#ef4444"
                  onClick={handleClick}
                />
                <Button 
                  label="绿色按钮" 
                  backgroundColor="#10b981"
                  onClick={handleClick}
                />
                <Button 
                  label="紫色按钮" 
                  backgroundColor="#8b5cf6"
                  onClick={handleClick}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 使用说明 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">使用方法</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">安装组件库</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
                <code>{`npm install yd-ui
# 或者在 monorepo 中使用
"yd-ui": "file:../yd-ui"`}</code>
              </pre>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">导入组件</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
                <code>{`import { Button } from 'yd-ui';
import type { ButtonProps } from 'yd-ui';`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">使用组件</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
                <code>{`<Button 
  primary 
  size="medium" 
  label="点击我" 
  onClick={() => console.log('按钮被点击了')}
/>`}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* 技术栈信息 */}
        <div className="text-center mt-8 text-gray-500">
          <p>
            基于 React 19 + TypeScript + Tailwind CSS + Vite 构建
          </p>
        </div>
      </div>
    </div>
  )
}

export default App