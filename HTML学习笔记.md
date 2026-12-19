# HTML学习笔记

> 冯艺凡

## 学习背景

本次课程主要学习前端网页骨架 HTML 的基础使用知识，了解网页结构与内容语义化标签的区别与联系。通过学习，掌握网页基本骨架搭建、常用标签使用方法以及基础表单交互指令。

## 学习内容的目录

· 一、 HTML相关概念理解
· 二、 HTML基本骨架的创建
· 三、 HTML的常用标签指令
· 四、 块级vs行内元素

### 一、HTML相关概念



• HyperText Markup Language —— 超文本标记语言
• 本质：用标签给内容"贴标签"，描述内容的结构和含义
• 文件后缀：.html
• 不是编程语言（没有逻辑判断、循环），而是标记语言 

~~~css
HTML是安装在浏览器上的超文本标记语言，它不是编程语言，没有逻辑运算，它主要用来描述网页的结构和内容。通过给文字、图片贴上不同的“标签”，告诉浏览器该怎么展示这些内容。 Web网页本质就是由一个个HTML文件组成的，它可以通过超链接将全世界的文本、图片、视频连接起来，提供浏览网页的能力，拥有排版、展示、跳转等平台独有的功能。 标签是HTML里的基本单位，用来包裹内容，分为双标签（如双标签<p> </p>和单标签（如<img>），大部分标签可以互相嵌套，但不能交叉 元素属性是写在开始标签里的补充信息，相当于给标签加 buff，比如 <a> 标签的 href 属性用来指定链接地址，id 属性用来做唯一标识。
~~~

### 二、HTML基本骨架的创建

<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>网页标题</title>
</head>
<body>
    <!-- 网页可见内容写在这里 -->
    <h1>Hello</h1>
    <p></p>
</body>
</html>

<!DOCTYPE html> 是文档类型声明，告诉浏览器这是 HTML5 网页，必须放在最上面。


html 是根元素，包含整个网页的所有内容，lang="zh-CN" 声明了网页的语言是中文。

head 是网页的“脑袋”，放给浏览器看的信息，比如 meta（字符编码防乱码）、title（标签页名字）、link（引入外部CSS）。

body 是网页的“身体”，放给用户看的内容，所有文字、图片、视频都必须写在这里。

#### 注： 

1. <!DOCTYPE html>
文档声明，告诉浏览器：这是HTML5网页，必须写在最开头，不是标签。

2. <html lang="zh-CN">
根标签，包裹整个网页；lang="zh-CN" 代表页面语言是中文。

3. <head>
头部区域，页面看不见的信息，给浏览器、搜索引擎读取：

​     • <meta charset="UTF-8">：设置文字编码，防止中文乱码

​     • <title>：浏览器标签页上显示的标题

4. <body>
主体区域，所有用户能看到的内容都放这里：文字、图片、按钮、列表等。
5. <!-- 注释 -->
    注释，浏览器不会渲染，用来写备注。

### 三、HTML的常用标签指令

#### 1.标签

双标签：有开始有结束，中间包内容。eg： <p>段落</p>、<div>盒子</div>
单标签（自闭合）:只有开始，不需要结束 。eg:<img>、<br>、<hr>、<input>

标签可以嵌套，但不能交叉：

<!-- ✅ 正确 -->

<p>我喜欢<strong>你</strong></p>

<!-- ❌ 错误：交叉嵌套 -->

<p>我喜欢<strong>你</p></strong>

#### 2.标题&段落&文本

<h1>一级标题</h1>   <!-- h1~h6，数字越大字越小，h1 一个页面最好只用一个 -->
<h2>二级标题</h2>

<p>这是一个段落。段落之间会自动换行。</p>

<br>                <!-- 强制换行（单标签） -->
<hr>                <!-- 水平分割线（单标签） -->
<strong>加粗（强调语义）</strong>
<em>斜体（强调语气）</em>
<mark>高亮</mark>
<del>删除线</del>
<ins>下划线</ins>
<sub>下标</sub> <sup>上标</sup>

#### 3.链接&图片

<!-- 超链接 -->
<a href="https://www.baidu.com" target="_blank">去百度</a>
<!-- target="_blank" 表示新标签页打开 -->

<!-- 图片 -->
<img src="cat.jpg" alt="一只橘猫" width="200">
<!-- src：图片地址；alt：图片加载失败时的替代文字（很重要！） -->

路径：

• ./img/cat.jpg —— 当前目录下的 img 文件夹
• ../cat.jpg —— 上一级目录
• https://... —— 网络图片

#### 4.列表

<!-- 无序列表（圆点） -->

<ul>
    <li>苹果</li>
    <li>香蕉</li>
</ul>
<!-- 有序列表（数字） -->

<ol>
    <li>第一步</li>
    <li>第二步</li>
</ol>

#### 5.表格

<table border="1">
    <thead>
        <tr>
            <th>姓名</th>
            <th>年龄</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>小明</td>
            <td>18</td>
        </tr>
    </tbody>
</table>

• tr = 行（table row）
• th = 表头单元格（加粗居中）
• td = 普通单元格

#### 6.表单

<form action="/submit" method="post">
    <label for="username">用户名：</label>
    <input type="text" id="username" name="username" placeholder="请输入用户名">

    <label>密码：
        <input type="password" name="pwd">
    </label>
    
    <input type="radio" name="gender" value="male"> 男
    <input type="radio" name="gender" value="female"> 女
    
    <input type="checkbox" name="hobby" value="code"> 编程
    
    <select name="city">
        <option value="bj">北京</option>
        <option value="sh">上海</option>
    </select>
    
    <textarea name="comment" rows="3"></textarea>
    
    <button type="submit">提交</button>
</form>

常用 input 类型：

text、password、radio（单选）、checkbox（多选）、email、number、date、file、submit

#### 7.容器：div和span

<div>块级元素，独占一行，用来布局</div>
<span>行内元素，不换行，用来包裹小段文字</span>

• div：像"箱子"，用来划分区块（布局主力）
• span：像"荧光笔"，用来给一小段文字加样式

#### 8.语义化标签

<header>页头</header>
<nav>导航栏</nav>
<main>
    <section>一个区块</section>
    <article>一篇文章</article>
</main>
<aside>侧边栏</aside>
<footer>页脚</footer>

### 五、块级vs行内元素

 块级元素 行内元素
是否独占一行 ✅ 独占 ❌ 不独占
能否设宽高 ✅ 能 ❌ 不能（默认）
例子 div p h1 ul li table form span a img strong em input

### 六、属性和注释

~~~css
<a href="https://xxx.com" target="_blank" title="提示文字">链接</a>
~~~

全局常用属性：
• id：唯一标识（一个页面不能重复）
• class：类名，可重复，用于 CSS/JS 选择
• style：行内样式
• title：鼠标悬停提示

快捷键：VS Code 里按 Ctrl + /

#### 注意！！!

~~~css
1.标签要小写 
2.  属性值要加引号，双引号最常见  
3.  一定要写 <meta charset="UTF-8">，否则中文乱码  
4.  id 必须唯一，class 可以重复  
5.  img 一定要写 alt  
6.  h1 一个页面最好只出现一次  
7.  <br>     只用于换行文本，不要用它做布局（布局用 CSS）  
8.  单标签别写成 <img></img>，不规范
~~~