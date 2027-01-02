---
title: 'React'
description: '进一步学习 React，整理笔记、记录与之前框架的对比思考，附带案例实战。'
date: '2026-12-20'
draft: false
tags:
  - React
  - 学习笔记
categories:
  - 技术笔记
series:
  - 前端
comments: true
sidebar:
  enable: true
  toc: true
  relatedPosts: true
---

## 1. React介绍
React由Meta公司开发，是一个用于 构建Web和原生交互界面的库
![image.png](assets-react/day01/01.png)

**React的优势**
- 相较于传统基于DOM开发的优势
  - 组件化的开发方式
  - 不错的性能
- 相较于其它前端框架的优势
  - 丰富的生态
  - 跨平台支持

**React的市场情况**
全球最流行，大厂必备
![image.png](assets-react/day01/02.png)

## 2. 开发环境创建
- Vite 是一个现代前端构建工具，底层基于 Rollup，开发启动快、热更新快、配置简洁，开箱即用。

执行命令：

```bash
pnpm create vite react-basic --template react
```

-  `pnpm` - 包管理器命令，安装快、省磁盘空间
- `create vite` - Vite 官方脚手架命令
-  `react-basic` - React 项目的名称（可以自定义；若在已克隆的仓库目录中创建，可写成 `.`）
-  `--template react` - 指定创建 React + JavaScript 模板

创建 React 项目的更多方式：
[https://zh-hans.react.dev/learn/start-a-new-react-project](https://zh-hans.react.dev/learn/start-a-new-react-project)

> 说明：也可以用`create-react-app`（CRA）创建、不过已不再推荐用于新项目，现改用 Vite 创建 React 开发环境。

### 2.1 项目重要文件

生成项目后，可删除模板自带的无用信息，保留必要内容。核心文件：`index.html`、`main.jsx`、`App.jsx`。

#### 2.1.1 联系和执行顺序

浏览器打开项目时，实际顺序如下：

- `index.html` 先加载
  - Vite 从根目录的 `index.html` 开始。里面有一个空的挂载容器和一个脚本入口：

```html
<body>
  <!-- 给 React 用的空容器，id 叫 root -->
  <div id="root"></div>

  <!-- 告诉浏览器去执行 src/main.jsx -->
  <script type="module" src="/src/main.jsx"></script>
</body>
```

此时页面是空的，只有一个 `<div id="root"></div>`。

- `main.jsx` 被执行
  - 它找到上面那个 `div`，把 React 应用渲染进去：

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// 找到 index.html 里的 #root，并把它变成 React 根容器
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> {/* 把根组件 App 渲染进去 */}
  </StrictMode>,
)
```

到这里，“React 接管页面”完成。`main.jsx` 自己不展示内容，只负责启动和挂载。

- `App.jsx` 提供真正显示的内容
  - `App` 是根组件，`main.jsx` 把 `<App />` 渲染出来，用户看到的东西由它决定：

```jsx
function App() {
  return (
    <div className="App">
      this is app
    </div>
  )
}

export default App
```

#### 2.1.2 平常项目里怎么用

- **`index.html`**：基本不动。可能改 `<title>`、加移动端 `viewport`、换 favicon。
- **`main.jsx`**：只改“外壳包裹”，比如加 `<Provider store={store}>`（Redux）、加 `<BrowserRouter>`（如果路由放这里）、引入全局样式。业务代码一般不写这里。
- **`App.jsx`**：经常改。通常放路由配置、全局布局、登录判断等，是整个应用的组件树根节点。


## 3. JSX基础
### 3.1 什么是JSX
- 概念：JSX是JavaScript和XMl(HTML)的缩写，表示在JS代码中编写HTML模版结构，它是React中构建UI的方式

```jsx
const message = 'this is message'

function App(){
  return (
    <div>
      <h1>this is title</h1>
      {message}
    </div>
  )
}
```
优势：
-  HTML的声明式模版写法
-  JavaScript的可编程能力

### 3.2 JSX的本质
- JSX并不是标准的JS语法，它是 JS的语法扩展，浏览器本身不能识别，需要通过解析工具做解析之后才能在浏览器中使用

![image.png](assets-react/day01/03.png)

### 3.3 JSX高频场景-JS表达式
- 在JSX中可以通过 `大括号语法{}` 识别JavaScript中的表达式，比如常见的变量、函数调用、方法调用等等

1. 使用引号传递字符串
2. 使用JS变量
3. 函数调用和方法调用
4. 使用JavaScript对象


> 注意：if语句、switch语句、变量声明不属于表达式，不能出现在{}中

```jsx
const message = 'this is message'

function getAge(){
  return 18
}

function App(){
  return (
    <div>
      <h1>this is title</h1>
      {/* 字符串识别 */}
      {'this is str'}
      {/* 变量识别 */}
      {message}
      {/* 变量识别 */}
      {message}
      {/* 函数调用 渲染为函数的返回值 */}
      {getAge()}
    </div>
  )
}
```
### 3.4 JSX高频场景-列表渲染
![image.png](assets-react/day01/04.png)
- 在JSX中可以使用原生js种的`map方法` 实现列表渲染

```jsx
const list = [
  {id:1001, name:'Vue'},
  {id:1002, name: 'React'},
  {id:1003, name: 'Angular'}
]

function App(){
  return (
    <ul>
      {list.map(item=><li key={item.id}>{item}</li>)}
    </ul>
  )
}
```
### 3.5 JSX高频场景-条件渲染
![image.png](assets-react/day01/05.png)
- 在React中，可以通过逻辑与运算符&&、三元表达式(?:) 实现基础的条件渲染

```jsx
const flag = true
const loading = false

function App(){
  return (
    <>
      {flag && <span>this is span</span>}
      {loading ? <span>loading...</span>:<span>this is span</span>}
    </>
  )
}
```
### 3.6 JSX高频场景-复杂条件渲染
![image.png](assets-react/day01/06.png)
- 需求：列表中需要根据文章的状态适配
- 解决方案：自定义函数 + 判断语句

```jsx
const type = 1  // 0|1|3

function getArticleJSX(){
  if(type === 0){
    return <div>无图模式模版</div>
  }else if(type === 1){
    return <div>单图模式模版</div>
  }else(type === 3){
    return <div>三图模式模版</div>
  }
}

function App(){
  return (
    <>
      { getArticleJSX() }
    </>
  )
}
```
## 4. React的事件绑定
### 4.1 基础实现
> React中的事件绑定，通过语法 `on + 事件名称 = { 事件处理程序 }`，整体上遵循驼峰命名法

```jsx
function App(){
  const clickHandler = ()=>{
    console.log('button按钮点击了')
  }
  return (
    <button onClick={clickHandler}>click me</button>
  )
}
```
### 4.2 使用事件参数
> 在事件回调函数中设置形参e即可

```jsx
function App(){
  const clickHandler = (e)=>{
    console.log('button按钮点击了', e)
  }
  return (
    <button onClick={clickHandler}>click me</button>
  )
}
```
### 4.3 传递自定义参数
> 语法：事件绑定的位置改造成箭头函数的写法，在执行clickHandler实际处理业务函数的时候传递实参

```jsx
function App(){
  const clickHandler = (name)=>{
    console.log('button按钮点击了', name)
  }
  return (
    <button onClick={()=>clickHandler('jack')}>click me</button>
  )
}
```
:::warning
注意：不能直接写函数调用，这里事件绑定需要一个函数引用
:::
### 4.4 同时传递事件对象和自定义参数
> 语法：在事件绑定的位置传递事件实参e和自定义参数，clickHandler中声明形参，注意顺序对应

```jsx
function App(){
  const clickHandler = (name,e)=>{
    console.log('button按钮点击了', name,e)
  }
  return (
    <button onClick={(e)=>clickHandler('jack',e)}>click me</button>
  )
}
```

## 5. React组件基础使用

### 5.1 组件是什么
- **概念**：一个组件就是一个用户界面的一部分，它可以有自己的逻辑和外观。
- **特点**：组件之间可以互相嵌套，也可以重复使用多次（复用）。
- 在 React 中，**一个组件就是首字母大写的函数**，内部存放了组件的逻辑和视图 UI。

![image.png](assets-react/day01/07.png)

### 5.2 组件基础使用
> 在 React 中，渲染组件只需要把组件当成标签书写即可。

```jsx
// 1. 定义组件（首字母必须大写）
function Button() {
  return <button>click me</button>
}

// 2. 使用组件
function App() {
  return (
    <div>
      {/* 自闭合 */}
      <Button />
      {/* 成对标签 */}
      <Button></Button>
    </div>
  )
}
```

### 5.3 组件参数传递（props）
- React 的 JSX 最终会把 `<Component ... />` 转换成函数调用，并把所有属性放进一个 `props` 对象，子组件再从这个对象中取值。
- 父组件想传几个参数就传几个，子组件通过解构接收；没传的参数值为 `undefined`。

```jsx
// 子组件接收 props
function DailyBill({ date, billList = [] }) {
  return (
    <div>
      <span className="date">{date}</span>
      {/* 根据 billList 渲染明细 */}
    </div>
  )
}

// 父组件使用
<DailyBill date="01-05" billList={list} />
```

**关于 props 的关键规则:**
- **传参等价函数调用**：`<DailyBill date="01-05" billList={list} />` 等价于 `DailyBill({ date: '01-05', billList: list })`。
- **不同页面传参个数不同**：通过**解构 + 默认值 + 条件渲染**兼容，例如：
  ```jsx
  const DailyBill = ({ date = '', billList = [], showSummary = false }) => {
    return (
      <div>
        <span className="date">{date}</span>
        {showSummary && <div>汇总区域</div>}
      </div>
    )
  }
  ```
- **key 不是 props**：`key` 是 React 特殊属性，用于列表复用识别，**不会进入子组件 props**，子组件里不需要也不应该接收。
  ```jsx
  {Object.entries(grouped).map(([date, list]) => (
    <DailyBill key={date} date={date} billList={list} />
  ))}
  ```
  `key` 不作为业务数据参与展示。

### 5.4 注意事项
> - 组件函数名必须**首字母大写**，否则 React 会把它当成普通 HTML 标签处理。
> - 不要直接修改 props，props 是只读的；需要变化的数据用 `useState` 维护。
> - 如果两个页面结构/逻辑差别很大，不要硬塞同一个组件，应拆分公共子组件或各自封装。


## 6. useState组件状态管理-状态变量

### 6.1 基础使用
- useState 是一个 React Hook（函数），它允许我们向组件添加一个 `状态变量`，从而控制影响组件的渲染结果。
- 和普通 JS 变量不同的是，状态变量一旦发生变化，组件的视图 UI 也会跟着变化（数据驱动视图）。
- 相对于Vue 3中的ref() / reactive()数据；Vue 2中对应 data() 里声明的响应式数据。

![image.png](assets-react/day01/08.png)

```jsx
function App() {
  const [count, setCount] = React.useState(0)
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
    </div>
  )
}
```

### 6.2 状态的修改规则
- 在 React 中状态被认为是只读的，我们应该始终 `替换它而不是修改它`。
- 直接修改状态不能引发视图更新。

![image.png](assets-react/day01/09.png)

> 注意：不要直接对原状态对象做 `state.xxx = ...` 或 `state.push(...)` 这类原地修改。

### 6.3 修改对象状态
- 对于对象类型的状态变量，应该始终给 set 方法一个 `全新的对象` 来进行修改。

![image.png](assets-react/day01/10.png)


## 7. useMemo 缓存计算

useMemo 是 React Hook，用来缓存计算结果。语法是：

```js
const 缓存值 = useMemo(() => 计算逻辑, [依赖])
```

- 第一次渲染会执行函数，算出结果。
- 之后渲染时，如果依赖数组里的值没变，就直接返回上次缓存结果，不重新计算。
- 依赖变了，才重新执行。

> 对应 Vue3 的 `computed`（但 React 里需要手动声明依赖数组，Vue 会自动追踪）。

## 8. 组件的基础样式处理
- React组件基础的样式控制有俩种方式，行内样式和class类名控制

```jsx
<div style={{ color:'red'}}>this is div</div>
```

```css
.foo{
  color: red;
}
```

```jsx
import './index.css'

function App(){
  return (
    <div>
      <span className="foo">this is span</span>
    </div>
  )
}
```

## 9. React表单控制
### 9.1 受控绑定-使用useState控制
- 概念：使用React组件的状态（useState）控制表单的状态

![image.png](assets-react/day02/01.png)
```jsx
function App(){
  const [value, setValue] = useState('')
  return (
    <input
      type="text"
      value={value}
      onChange={e => setValue(e.target.value)}
    />
  )
}
```
### 9.2 非受控绑定-获取DOM的方式
- 概念：通过获取DOM的方式获取表单的输入数据

```jsx
function App(){
  const inputRef = useRef(null)

  const onChange = ()=>{
    console.log(inputRef.current.value)
  }

  return (
    <input
      type="text"
      ref={inputRef}
      onChange={onChange}
    />
  )
}
```

## 10. React组件通信
- 概念：组件通信就是`组件之间的数据传递`, 根据组件嵌套关系的不同，有不同的通信手段和方法

  - A-B 父子通信
  - B-C 兄弟通信
  - A-E 跨层通信

  ![image.png](assets-react/day02/03.png)

### 10.1 父子通信-父传子
![image.png](assets-react/day02/04.png)
#### 10.1.1 基础实现
- **实现步骤:**
  - 父组件传递数据 - 在子组件标签上绑定属性
  - 子组件接收数据 - 子组件通过props参数接收数据
```jsx
function Son(props){
  return <div>{ props.name }</div>
}


function App(){
  const name = 'this is app name'
  return (
    <div>
       <Son name={name}/>
    </div>
  )
}
```
#### 10.1.2 props说明
- **props可以传递任意的合法数据**，比如数字、字符串、布尔值、数组、对象、函数、JSX
![image.png](assets-react/day02/05.png)
- **props是只读对象**
子组件只能读取props中的数据，不能直接进行修改, 父组件的数据只能由父组件修改

#### 10.1.3 特殊的prop-chilren
- 场景：当我们把内容嵌套在组件的标签内部时，组件会自动在名为children的prop属性中接收该内容
 ![image.png](assets-react/day02/06.png)

### 10.2 父子通信-子传父
![image.png](assets-react/day02/07.png)
- 核心思路：在子组件中调用父组件中的函数并传递参数

```tsx
function Son({ onGetMsg }){
  const sonMsg = 'this is son msg'
  return (
    <div>
      {/* 在子组件中执行父组件传递过来的函数 */}
      <button onClick={()=>onGetMsg(sonMsg)}>send</button>
    </div>
  )
}


function App(){
  const getMsg = (msg)=>console.log(msg)

  return (
    <div>
      {/* 传递父组件中的函数到子组件 */}
       <Son onGetMsg={ getMsg }/>
    </div>
  )
}
```
### 10.3 兄弟组件通信
![image.png](assets-react/day02/08.png)
- 实现思路: 借助 `状态提升` 机制，通过共同的父组件进行兄弟之间的数据传递
- A组件先通过子传父的方式把数据传递给父组件App
- App拿到数据之后通过父传子的方式再传递给B组件

```jsx

// 1. 通过子传父 A -> App
// 2. 通过父传子 App -> B

import { useState } from "react"

function A ({ onGetAName }) {
  // Son组件中的数据
  const name = 'this is A name'
  return (
    <div>
      this is A compnent,
      <button onClick={() => onGetAName(name)}>send</button>
    </div>
  )
}

function B ({ name }) {
  return (
    <div>
      this is B compnent,
      {name}
    </div>
  )
}

function App () {
  const [name, setName] = useState('')
  const getAName = (name) => {
    setName(name)
  }
  return (
    <div>
      this is App
      <A onGetAName={getAName} />
      <B name={name} />
    </div>
  )
}

export default App
```
### 10.4 跨层组件通信
![image.png](assets-react/day02/09.png)
- **实现步骤：**
  -  使用 `createContext`方法创建一个上下文对象Ctx
  -  在顶层组件（App）中通过 `Ctx.Provider` 组件提供数据
  -  在底层组件（B）中通过 `useContext` 钩子函数获取消费数据
```jsx
// App -> A -> B

import { createContext, useContext } from "react"

// 1. createContext方法创建一个上下文对象

const MsgContext = createContext()

function A () {
  return (
    <div>
      this is A component
      <B />
    </div>
  )
}

function B () {
  // 3. 在底层组件 通过useContext钩子函数使用数据
  const msg = useContext(MsgContext)
  return (
    <div>
      this is B compnent,{msg}
    </div>
  )
}

function App () {
  const msg = 'this is app msg'
  return (
    <div>
      {/* 2. 在顶层组件 通过Provider组件提供数据 */}
      <MsgContext.Provider value={msg}>
        this is App
        <A />
      </MsgContext.Provider>
    </div>
  )
}

export default App
```

## 11. React副作用管理-useEffect
### 11.1 概念理解
- useEffect是一个React Hook函数，用于在React组件中创建不是由事件引起而是由渲染本身引起的操作（副作用）, 用来处理组件渲染之外的“副作用”操作，常见包括：
  - 发请求获取数据（组件挂载时请求接口）
  - 操作 DOM、绑定/解绑事件、启动定时器
  - 订阅数据源、WebSocket、本地存储同步
  - 清理副作用（比如清除定时器、取消订阅），防止内存泄漏

![image.png](assets-react/day02/10.png)
> 说明：上面的组件中没有发生任何的用户事件，组件渲染完毕之后就需要和服务器要数据，整个过程属于“只由渲染引起的操作”

- 与之前学过的技术栈进行对比联系：
  - Vue 3：最接近 watch + 生命周期钩子的组合（如 onMounted、onUpdated、onUnmounted）。
  - Vue 2：对应 mounted、updated、beforeDestroy 等生命周期，以及 watch 的部分能力。
  - 微信小程序 / UniApp：最接近 onLoad、onShow（初始化/页面出现时）、onReady（DOM 就绪后），以及 onUnload / onHide（清理时）这类生命周期钩子。

- 但useEffect它不是一个单纯的“生命周期”，而是根据依赖数组变化来决定执行时机的副作用函数

### 11.2 语法和基础使用
- 需求：在组件渲染完毕之后，立刻从服务端获取平道列表数据并显示到页面中

![image.png](assets-react/day02/11.png)
- 说明：
  - 参数1是一个函数，可以把它叫做副作用函数，在函数内部可以放置要执行的操作
  - 参数2是一个数组（可选参），在数组里放置依赖项，不同依赖项会影响第一个参数函数的执行，当是一个空数组的时候，副作用函数只会在组件渲染完毕之后执行一次

接口地址：http://geek.itheima.net/v1_0/channels

#### 11.2.1 useEffect依赖说明
useEffect副作用函数的执行时机存在多种情况，根据传入依赖项的不同，会有不同的执行表现

| **依赖项** | **副作用功函数的执行时机** |
| --- | --- |
| 没有依赖项 | 组件初始渲染 + 组件更新时执行 |
| 空数组依赖 | 只在初始渲染时执行一次 |
| 添加特定依赖项 | 组件初始渲染 + 依赖项变化时执行 |

#### 11.2.2 清除副作用
- 概念：在useEffect中编写的由渲染本身引起的对接组件外部的操作，社区也经常把它叫做副作用操作，比如在useEffect中开启了一个定时器，我们想在组件卸载时把这个定时器再清理掉，这个过程就是清理副作用

![image.png](assets-react/day02/12.png)

说明：清除副作用的函数最常见的执行时机是在组件卸载时自动执行

```jsx
import { useEffect, useState } from "react"

function Son () {
  // 1. 渲染时开启一个定时器
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('定时器执行中...')
    }, 1000)

    return () => {
      // 清除副作用(组件卸载时)
      clearInterval(timer)
    }
  }, [])
  return <div>this is son</div>
}

function App () {
  // 通过条件渲染模拟组件卸载
  const [show, setShow] = useState(true)
  return (
    <div>
      {show && <Son />}
      <button onClick={() => setShow(false)}>卸载Son组件</button>
    </div>
  )
}

export default App
```

# 自定义Hook实现
> 概念：自定义Hook是以 `use打头的函数`，通过自定义Hook函数可以用来`实现逻辑的封装和复用`

![image.png](assets-react/day02/13.png)

```jsx
// 封装自定义Hook

// 问题: 布尔切换的逻辑 当前组件耦合在一起的 不方便复用

// 解决思路: 自定义hook

import { useState } from "react"

function useToggle () {
  // 可复用的逻辑代码
  const [value, setValue] = useState(true)

  const toggle = () => setValue(!value)

  // 哪些状态和回调函数需要在其他组件中使用 return
  return {
    value,
    toggle
  }
}

// 封装自定义hook通用思路

// 1. 声明一个以use打头的函数
// 2. 在函数体内封装可复用的逻辑（只要是可复用的逻辑）
// 3. 把组件中用到的状态或者回调return出去（以对象或者数组）
// 4. 在哪个组件中要用到这个逻辑，就执行这个函数，解构出来状态和回调进行使用


function App () {
  const { value, toggle } = useToggle()
  return (
    <div>
      {value && <div>this is div</div>}
      <button onClick={toggle}>toggle</button>
    </div>
  )
}

export default App
```
# React Hooks使用规则

1. 只能在组件中或者其他自定义Hook函数中调用
2. 只能在组件的顶层调用，不能嵌套在if、for、其它的函数中

![image.png](assets-react/day02/14.png)

# 案例-优化B站评论案例
![image.png](assets-react/day02/15.png)
1. 使用请求接口的方式获取评论列表并渲染
2. 使用自定义Hook函数封装数据请求的逻辑
3. 把评论中的每一项抽象成一个独立的组件实现渲染

## 12. Redux全局状态管理工具
### 12.1 Redux介绍
- Redux 是React最常用的集中状态管理工具，类似于Vue中的Pinia（Vuex），可以独立于框架运行
- 作用：通过集中管理的方式管理应用的状态

![image.png](assets-react/day03/1.png)
**为什么要使用Redux？**

- 独立于组件，无视组件之间的层级关系，简化通信问题
- 单项数据流清晰，易于定位bug
- 调试工具配套良好，方便调试

### 12.2 Redux快速体验
#### 12.2.1 实现计数器
> 需求：不和任何框架绑定，不使用任何构建工具，使用纯Redux实现计数器

![image.png](assets-react/day03/2.png)
使用步骤：

1. 定义一个 reducer 函数 （根据当前想要做的修改返回一个新的状态）
2. 使用createStore方法传入 reducer函数 生成一个store实例对象
3. 使用store实例的 subscribe方法 订阅数据的变化（数据一旦变化，可以得到通知）
4. 使用store实例的 dispatch方法提交action对象 触发数据变化（告诉reducer你想怎么改数据）
5. 使用store实例的 getState方法 获取最新的状态数据更新到视图中

代码实现：
```html
<button id="decrement">-</button>
<span id="count">0</span>
<button id="increment">+</button>

<script src="https://unpkg.com/redux@latest/dist/redux.min.js"></script>

<script>
  // 定义reducer函数
  // 内部主要的工作是根据不同的action 返回不同的state
  function counterReducer (state = { count: 0 }, action) {
    switch (action.type) {
      case 'INCREMENT':
        return { count: state.count + 1 }
      case 'DECREMENT':
        return { count: state.count - 1 }
      default:
        return state
    }
  }
  // 使用reducer函数生成store实例
  const store = Redux.createStore(counterReducer)

  // 订阅数据变化
  store.subscribe(() => {
    console.log(store.getState())
    document.getElementById('count').innerText = store.getState().count

  })
  // 增
  const inBtn = document.getElementById('increment')
  inBtn.addEventListener('click', () => {
    store.dispatch({
      type: 'INCREMENT'
    })
  })
  // 减
  const dBtn = document.getElementById('decrement')
  dBtn.addEventListener('click', () => {
    store.dispatch({
      type: 'DECREMENT'
    })
  })
</script>
```

#### 12.2.2 Redux数据流架构
> Redux的难点是理解它对于数据修改的规则, 下图动态展示了在整个数据的修改中，数据的流向

![1](assets-react/day03/3.png)
为了职责清晰，Redux代码被分为三个核心的概念，我们学redux，其实就是学这三个核心概念之间的配合，三个概念分别是:

1. state:  一个对象 存放着我们管理的数据
2. action:  一个对象 用来描述你想怎么改数据
3. reducer:  一个函数 根据action的描述更新state

### 12.3 Redux与React - 环境准备
> Redux虽然是一个框架无关可以独立运行的插件，但是社区通常还是把它与React绑定在一起使用，以一个计数器案例体验一下Redux + React 的基础使用

#### 12.3.1 配套工具Redux Toolkit、react-redux
- 在React中使用redux，官方要求安装俩个其他插件 - Redux Toolkit 和 react-redux
  - Redux Toolkit（RTK）- 官方推荐编写Redux逻辑的方式，是一套工具的集合集，简化书写方式
  - react-redux - 用来 链接 Redux 和 React组件 的中间件

![image.png](assets-react/day03/4.png)
#### 12.3.2 配置基础环境

1.  使用 Vite快速创建 React 项目

2.  安装配套工具
```bash
npm i @reduxjs/toolkit  react-redux
```

3.  启动项目
```bash
npm run start
```

#### 12.3.3 store目录结构设计

![image.png](assets-react/day03/5.png)

- 通常集中状态管理的部分都会单独创建一个单独的 `store` 目录

- 应用通常会有很多个子store模块，所以创建一个 `modules` 目录，在内部编写业务分类的子store

- store中的入口文件 index.js 的作用是组合modules中所有的子模块，并导出store

### 12.4 Redux与React - 实现counter
#### 12.4.1 **整体路径熟悉**
![image.png](assets-react/day03/6.png)


#### 12.4.2 **使用React Toolkit 创建 counterStore**
```javascript
import { createSlice } from '@reduxjs/toolkit'

const counterStore = createSlice({
  // 模块名称独一无二
  name: 'counter',
  // 初始数据
  initialState: {
    count: 1
  },
  // 修改数据的同步方法
  reducers: {
    increment (state) {
      state.count++
    },
    decrement(state){
      state.count--
    }
  }
})
// 解构出actionCreater
const { increment,decrement } = counterStore.actions

// 获取reducer函数
const counterReducer = counterStore.reducer

// 导出
export { increment, decrement }
export default counterReducer
```

```javascript
import { configureStore } from '@reduxjs/toolkit'

import counterReducer from './modules/counterStore'

export default configureStore({
  reducer: {
    // 注册子模块 模块名称:reducer函数
    counter: counterReducer
  }
})
```

#### 12.4.3 **为React注入store**
  - react-redux负责把Redux和React 链接 起来，内置 Provider组件 通过 store 参数把创建好的store实例注入到应用中，链接正式建立

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// 导入store
import store from './store'
// 导入store提供组件Provider
import { Provider } from 'react-redux'

ReactDOM.createRoot(document.getElementById('root')).render(
  // 提供store数据
  <Provider store={store}>
    <App />
  </Provider>
)
```
#### 12.4.4 **React组件使用store中的数据**
- 在React组件中使用store中的数据，需要用到一个钩子函数 - useSelector，它的作用是把store中的数据映射到组件中，使用样例如下：

![image.png](assets-react/day03/7.png)
#### 12.4.5 **React组件修改store中的数据**
> React组件中修改store中的数据需要借助另外一个hook函数 - useDispatch，它的作用是生成提交action对象的dispatch函数，使用样例如下：


![image.png](assets-react/day03/8.png)

### 12.5 Redux与React - 提交action传参
- 需求：组件中有俩个按钮 `add to 10` 和 `add to 20` 可以直接把count值修改到对应的数字，目标count值是在组件中传递过去的，需要在提交action的时候传递参数

![image.png](assets-react/day03/9.png)
- 实现方式：在reducers的同步修改方法中添加action对象参数，在调用actionCreater的时候传递参数，参数会被传递到action对象payload属性上

![image.png](assets-react/day03/10.png)

### 12.6 Redux与React - 异步action处理
**需求理解**
![image.png](assets-react/day03/11.png)

**实现步骤**
- 创建store的写法保持不变，配置好同步修改状态的方法
- 单独封装一个函数，在函数内部return一个新函数，在新函数中
  - 封装异步请求获取数据
  - 调用同步actionCreater传入异步数据生成一个action对象，并使用dispatch提交
- 组件中dispatch的写法保持不变

**代码实现**
- 测试接口地址：  [http://geek.itheima.net/v1_0/channels](http://geek.itheima.net/v1_0/channels')

```javascript
import { createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const channelStore = createSlice({
  name: 'channel',
  initialState: {
    channelList: []
  },
  reducers: {
    setChannelList (state, action) {
      state.channelList = action.payload
    }
  }
})


// 创建异步
const { setChannelList } = channelStore.actions
const url = 'http://geek.itheima.net/v1_0/channels'
// 封装一个函数 在函数中return一个新函数 在新函数中封装异步
// 得到数据之后通过dispatch函数 触发修改
const fetchChannelList = () => {
  return async (dispatch) => {
    const res = await axios.get(url)
    dispatch(setChannelList(res.data.data.channels))
  }
}

export { fetchChannelList }

const channelReducer = channelStore.reducer
export default channelReducer
```
```jsx
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchChannelList } from './store/channelStore'

function App () {
  // 使用数据
  const { channelList } = useSelector(state => state.channel)

  // 获取 dispatch 方法
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchChannelList())
  }, [dispatch])

  return (
    <div className="App">
      <ul>
        {channelList.map(task => <li key={task.id}>{task.name}</li>)}
      </ul>
    </div>
  )
}

export default App
```
> 注意：这里的useEffect第二个参数为什么写 [dispatch]？
>-  dispatch 从 useDispatch() 得到的函数引用通常是稳定的，但把 dispatch 放进依赖数组是符合 React Hook 规则的写法，能避免 ESLint 警告，也避免闭包问题。

### 12.7 Redux调试 - devtools
- Redux官方提供了针对于Redux的调试工具，支持实时state信息展示，action提交信息查看等

![image.png](assets-react/day03/12.png)

## 13. 美团小案例
### 13.1 案例演示
![image.png](assets-react/day03/13.png)

- 基本开发思路：使用 RTK（Redux Toolkit）来管理应用状态, 组件负责 数据渲染 和 dispatch action

### 13.2 准备并熟悉环境

- 克隆项目到本地（内置了基础静态组件和模版）
```bash
git clone http://git.itcast.cn/heimaqianduan/redux-meituan.git
```

- 安装所有依赖
```bash
npm i
```

- 启动mock服务（内置了json-server）
```bash
npm run serve
```

- 启动前端服务
```bash
npm run start
```
### 13.3 分类和商品列表渲染
![image.png](assets-react/day03/14.png)
- 编写store逻辑

```javascript
// 编写store
import { createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const foodsStore = createSlice({
  name: 'foods',
  initialState: {
    // 商品列表
    foodsList: []
  },
  reducers: {
    // 更改商品列表
    setFoodsList (state, action) {
      state.foodsList = action.payload
    }
  }
})

// 异步获取部分
const { setFoodsList } = foodsStore.actions
const fetchFoodsList = () => {
  return async (dispatch) => {
    // 编写异步逻辑
    const res = await axios.get('http://localhost:3004/takeaway')
    // 调用dispatch函数提交action
    dispatch(setFoodsList(res.data))
  }
}

export { fetchFoodsList }

const reducer = foodsStore.reducer

export default reducer
```

- 组件使用store数据
```jsx
// 省略部分代码
import { useDispatch, useSelector } from 'react-redux'
import { fetchFoodsList } from './store/modules/takeaway'
import { useEffect } from 'react'

const App = () => {
  // 触发action执行
  // 1. useDispatch -> dispatch 2. actionCreater导入进来 3.useEffect
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchFoodsList())
  }, [dispatch])

  return (
    <div className="home">
      {/* 导航 */}
      <NavBar />

      {/* 内容 */}
      <div className="content-wrap">
        <div className="content">
          <Menu />
          <div className="list-content">
            <div className="goods-list">
              {/* 外卖商品列表 */}
              {foodsList.map(item => {
                return (
                  <FoodsCategory
                    key={item.tag}
                    // 列表标题
                    name={item.name}
                    // 列表商品
                    foods={item.foods}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>
      {/* 购物车 */}
      <Cart />
    </div>
  )
}

export default App
```
### 13.4 点击分类激活交互实现
![image.png](assets-react/day03/15.png)
- 编写store逻辑

```javascript
// 编写store

import { createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const foodsStore = createSlice({
  name: 'foods',
  initialState: {
    // 菜单激活下标值
    activeIndex: 0
  },
  reducers: {
    // 更改activeIndex
    changeActiveIndex (state, action) {
      state.activeIndex = action.payload
    }
  }
})

// 导出
const { changeActiveIndex } = foodsStore.actions

export { changeActiveIndex }

const reducer = foodsStore.reducer

export default reducer
```

- 编写组件逻辑
```jsx
const Menu = () => {
  const { foodsList, activeIndex } = useSelector(state => state.foods)
  const dispatch = useDispatch()
  const menus = foodsList.map(item => ({ tag: item.tag, name: item.name }))
  return (
    <nav className="list-menu">
      {/* 添加active类名会变成激活状态 */}
      {menus.map((item, index) => {
      return (
        <div
          // 提交action切换激活index
          onClick={() => dispatch(changeActiveIndex(index))}
          key={item.tag}
          // 动态控制active显示
          className={classNames(
            'list-menu-item',
            activeIndex === index && 'active'
          )}
          >
          {item.name}
        </div>
      )
    })}
    </nav>
  )
}
```
### 13.5 商品列表切换显示
![image.png](assets-react/day03/16.png)

```jsx
<div className="list-content">
  <div className="goods-list">
    {/* 外卖商品列表 */}
    {foodsList.map((item, index) => {
      return (
        activeIndex === index && <FoodsCategory
          key={item.tag}
          // 列表标题
          name={item.name}
          // 列表商品
          foods={item.foods}
        />
      )
    })}
  </div>
</div>
```
### 13.6 添加购物车实现
![image.png](assets-react/day03/17.png)
- 编写store逻辑

```javascript
// 编写store

import { createSlice } from "@reduxjs/toolkit"
import axios from "axios"

const foodsStore = createSlice({
  name: 'foods',
  reducers: {
    // 添加购物车
    addCart (state, action) {
      // 是否添加过？以action.payload.id去cartList中匹配 匹配到了 添加过
      const item = state.cartList.find(item => item.id === action.payload.id)
      if (item) {
        item.count++
      } else {
        state.cartList.push(action.payload)
      }
    }
  }
})

// 导出actionCreater
const { addCart } = foodsStore.actions

export { addCart }

const reducer = foodsStore.reducer

export default reducer
```

- 编写组件逻辑
```jsx
<div className="goods-count">
  {/* 添加商品 */}
  <span
    className="plus"
    onClick={() => dispatch(addCart({
    id,
    picture,
    name,
    unit,
    description,
    food_tag_list,
    month_saled,
    like_ratio_desc,
    price,
    tag,
    count
  }))}></span>
</div>
```
### 13.7 统计区域实现
![image.png](assets-react/day03/18.png)

实现思路
-  基于store中的cartList的length渲染数量
- 基于store中的cartList累加price * count
- 购物车cartList的length不为零则高亮

```jsx
// 计算总价
const totalPrice = cartList.reduce((a, c) => a + c.price * c.count, 0)

{/* fill 添加fill类名购物车高亮*/}
{/* 购物车数量 */}
<div onClick={onShow} className={classNames('icon', cartList.length > 0 && 'fill')}>
  {cartList.length > 0 && <div className="cartCornerMark">{cartList.length}</div>}
</div>
```
### 13.8 购物车列表功能实现
![image.png](assets-react/day03/19.png)

- 控制列表渲染
```jsx
const Cart = () => {
  return (
    <div className="cartContainer">
      {/* 添加visible类名 div会显示出来 */}
      <div className={classNames('cartPanel', 'visible')}>
        {/* 购物车列表 */}
        <div className="scrollArea">
          {cartList.map(item => {
            return (
              <div className="cartItem" key={item.id}>
                <img className="shopPic" src={item.picture} alt="" />
                <div className="main">
                  <div className="skuInfo">
                    <div className="name">{item.name}</div>
                  </div>
                  <div className="payableAmount">
                    <span className="yuan">¥</span>
                    <span className="price">{item.price}</span>
                  </div>
                </div>
                <div className="skuBtnWrapper btnGroup">
                  {/* 数量组件 */}
                  <Count
                    count={item.count}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Cart
```

- 购物车增减逻辑实现
```javascript
// count增
increCount (state, action) {
  // 关键点：找到当前要修改谁的count id
  const item = state.cartList.find(item => item.id === action.payload.id)
  item.count++
},
// count减
decreCount (state, action) {
  // 关键点：找到当前要修改谁的count id
  const item = state.cartList.find(item => item.id === action.payload.id)
  if (item.count === 0) {
    return
  }
  item.count--
}
```

```jsx
<div className="skuBtnWrapper btnGroup">
  {/* 数量组件 */}
  <Count
    count={item.count}
    onPlus={() => dispatch(increCount({ id: item.id }))}
    onMinus={() => dispatch(decreCount({ id: item.id }))}
    />
</div>
```

- 清空购物车实现
```javascript
// 清除购物车
clearCart (state) {
  state.cartList = []
}
```

```jsx
<div className="header">
  <span className="text">购物车</span>
  <span
    className="clearCart"
    onClick={() => dispatch(clearCart())}>
    清空购物车
  </span>
</div>
```
### 13.9 控制购物车显示和隐藏
![image.png](assets-react/day03/20.png)

```jsx
// 控制购物车打开关闭的状态
const [visible, setVisible] = useState(false)

const onShow = () => {
  if (cartList.length > 0) {
    setVisible(true)
  }
}


{/* 遮罩层 添加visible类名可以显示出来 */}
<div
	className={
     classNames('cartOverlay', visible && 'visible')
  }
	onClick={() => setVisible(false)}
/>
```

## 14. 前端路由ReactRouter
### 14.1 快速上手
#### 14.1.1 什么是前端路由
一个路径 path 对应一个组件 component 当我们在浏览器中访问一个 path 的时候，path 对应的组件会在页面中进行渲染
![image.png](assets-react/day04-05/1.png)

#### 14.1.2 创建路由开发环境
```bash
# 使用CRA创建项目
npm create-react-app react-router-pro

# 安装最新的ReactRouter包
npm i react-router-dom

# 启动项目
npm run start
```

#### 14.1.3 快速开始

- **需求目标：** 创建一个可以切换**登录页**和**文章页**的路由系统
  * `/login` 登录
  * `/article` 文章

![image.png](assets-react/day04-05/3.png)

- **抽象路由模块（router/index.js）**

  - 实际项目中通常把路由配置单独抽离到 router/index.js这个路由配置文件当中，保持入口文件简洁。
```jsx
// 1. 从 react-router-dom 导入相关 API
import { createBrowserRouter } from 'react-router-dom'

// 2. 创建 router 实例对象并且配置路由对应关系
// createBrowserRouter 是可执行的方法（用于创建路由实例）
const router = createBrowserRouter([
  {
    path: '/login',
    // 不同于 Vue 的 component，React Router 里用 element，可直接传 <JSX内容> 或组件标签
    element: <div>我是登录页</div>
  },
  {
    path: '/article',
    element: <div>我是文章页</div>
  }
])

export default router
```

- **入口文件(src/index.js)引入独立路由模块**

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import reportWebVitals from './reportWebVitals'
import { RouterProvider } from 'react-router-dom'
import router from './router'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <!--使用 RouterProvider 组件包裹，通过 router 属性绑定路由实例，负责把路由挂载到页面 -->
    <!--不再需要 <App />：使用 RouterProvider 后，入口文件直接渲染路由，不再保留传统的 <App /> 包裹 -->
    <RouterProvider router={router}></RouterProvider>
  </React.StrictMode>
)

reportWebVitals()
```

### 14.2 路由导航
#### 14.2.1 什么是路由导航
路由系统中的多个路由之间需要进行路由跳转，并且在跳转的同时有可能需要传递参数进行通信
![image.png](assets-react/day04-05/4.png)

#### 14.2.2 声明式导航
> 声明式导航是指通过在模版中通过 `<Link/> ` 组件描述出要跳转到哪里去，比如后台管理系统的左侧菜单通常使用这种方式进行


![image.png](assets-react/day04-05/5.png)

语法说明：通过给组件的to属性指定要跳转到路由path，组件会被渲染为浏览器支持的a链接，如果需要传参直接通过字符串拼接的方式拼接参数即可

#### 14.2.3 编程式导航
编程式导航是指通过 `useNavigate` 钩子得到导航方法，然后通过调用方法以命令式的形式进行路由跳转，比如想在登录请求完毕之后跳转就可以选择这种方式，更加灵活

![image.png](assets-react/day04-05/6.png)

语法说明：通过调用navigate方法传入地址path实现跳转

#### 14.2.4 导航传参
![image.png](assets-react/day04-05/7.png)

### 14.3 嵌套路由配置
#### 14.3.1 什么是嵌套路由
在一级路由中又内嵌了其他路由，这种关系就叫做嵌套路由，嵌套至一级路由内的路由又称作二级路由，例如：
![image.png](assets-react/day04-05/8.png)

#### 14.3.2 嵌套路由配置
> 实现步骤
>   1. 在路由配置文件里使用 `children`属性配置路由嵌套关系
>   2. 使用 `<Outlet/>` 组件配置二级路由渲染位置

![image.png](assets-react/day04-05/9.png)

#### 14.3.3 默认二级路由
当访问的是一级路由时，默认的二级路由组件可以得到渲染，只需要在二级路由的位置去掉path，设置index属性为true

![image.png](assets-react/day04-05/10.png)
### 14.4 404路由配置
- 场景：当浏览器输入url的路径在整个路由配置中都找不到对应的 path，为了用户体验，可以使用 404 兜底组件进行渲染

- 实现步骤：

  - 准备一个NotFound组件
  - 在路由表数组的末尾，以*号作为路由path配置路由

![image.png](assets-react/day04-05/11.png)

### 14.5 俩种路由模式
各个主流框架的路由常用的路由模式有俩种，history模式和hash模式, 对应的ReactRouter分别由 createBrowerRouter 和 createHashRouter 函数负责创建

| 路由模式 | url表现 | 底层原理 | 是否需要后端支持 |
| --- | --- | --- | --- |
| history | url/login | history对象 + pushState事件 | 需要 |
| hash | url/#/login | 监听hashChange事件 | 不需要 |


## 15. 记账本项目
### 15.1 环境依赖
- 使用Vite创建项目(pnpm create vite . --template react)，并安装必要依赖，包括下列基础包

  - Redux状态管理 -  @reduxjs/toolkit 、 react-redux
  - 路由 - react-router-dom
  - 时间处理 - dayjs
  - class类名处理 - classnames: https://github.com/JedWatson/classnames
  - 移动端组件库 - antd-mobile：https://mobile.ant.design/zh
  - 请求插件 - axios

### 15.2 配置别名路径
- 路径解析配置（webpack），把 @/ 解析为 src/
- 路径联想配置（VsCode），VsCode 在输入 @/ 时，自动联想出来对应的 src/下的子级目录

### 15.3 数据Mock实现
- 在前后端分类的开发模式下，前端可以在没有实际后端接口的支持下先进行接口数据的模拟，进行正常的业务功能开发

**常见的Mock方式**
![image.png](assets-react/day04-05/14.png)

**json-server实现Mock**

实现步骤：

- 项目中安装json-server(把这个包安装为“开发依赖devDependency”)：pnpm add -D json-server
- 准备对应的一个json文件 （素材里获取）
- 添加启动命令
  - 在 package.json 的 scripts 里添加"mock": "json-server --watch ./server/data.json --port 8888"
  - --watch：监听数据文件变化，改文件自动重载
  - ./server/data.json：数据源路径
  - --port 8888：指定端口
- 访问接口进行测试

### 15.4 整体路由设计
见仓库具体对应的代码

### 15.5 antd-mobile 主题定制
#### 15.5.1 定制方案
![image.png](assets-react/day04-05/17.png)
- 作用：通过覆盖 antd-mobile 内置的 CSS 变量（Design Token），统一修改组件库默认颜色、圆角等样式，无需逐个组件改样式或重编译。

#### 15.5.2 实现方式
- 全局定制
![image.png](assets-react/day04-05/18.png)
  - 作用：在 `:root` 下覆盖变量，整个应用的组件主色/样式统一生效。

- 局部定制
![image.png](assets-react/day04-05/19.png)
  - 作用：把变量写在某个容器 class 下，只让该区域内的组件使用另一套主题（如活动页、深色卡片、多租户换肤）。

eg: **记账本主题色**

```css
:root:root {
  /* 覆盖组件库主色变量，所有使用主色的组件（按钮/标签/开关等）统一变绿 */
  --adm-color-primary: rgb(105, 174, 120);
}
```
> `:root:root` 写两遍是为了提高选择器优先级，确保覆盖 antd-mobile 默认定义的变量。

### 15.6 Redux管理账目列表
见仓库具体对应的代码

# TabBar功能实现
实现方式：找到相似的Demo——复制代码跑通——定制化修改
