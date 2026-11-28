# CSS学习笔记

> 冯艺凡

## 学习背景

本次课程主要学习 CSS 层叠样式表的基础与进阶知识，了解 HTML 结构与 CSS 样式的分离思想与联系。通过学习，掌握网页元素样式的声明方法、盒模型计算规则以及页面布局的常用技巧。

## 学习内容的目录

· 一、 CSS相关概念理解
· 二、 CSS的基本语法与引入方式
· 三、 常见样式属性与选择器
· 四、 盒模型与页面布局

### 一、CSS相关概念理解

CSS（Cascading Style Sheets，层叠样式表）负责网页的外观。是安装在浏览器上的层叠样式表，全称是Cascading Style Sheets。它是用来美化网页的，如果说HTML是网页的骨架，那么CSS就是网页的皮肤和衣服。它主要负责控制网页的外观、排版、颜色、字体和动画效果。

CSS的“层叠”特性意味着多个样式可以作用于同一个元素，当发生冲突时，浏览器会根据优先级（权重）来决定最终采用哪一条样式，就近原则和选择器权重是解决冲突的核心。

选择器是CSS用来“选中”HTML元素并为其添加样式的工具。基础选择器包括标签选择器、类选择器（class，用点 . 表示，可重复使用）和ID选择器（用井号 # 表示，页面唯一）。

样式声明由“属性”和“值”组成，写在花括号内部。每一组声明用分号结尾，例如 color: red; 就是将文本颜色属性设置为红色。

<p style="color: red;">我是Fy-loving</p>

### 二、CSS的基本语法与引入方式

行内样式： <p style="color:red"> 优先级高，难维护，少用
内部样式： <style> p{...} </style> 单页面用
外部样式： <link rel="stylesheet" href="style.css"> 可复用

<!-- 外部样式（推荐） -->
<link rel="stylesheet" href="style.css">

基础语法结构是由选择器、花括号和声明块组成的。选择器指向需要改变样式的HTML元素，花括号内部包裹一条或多条具体的样式规则。

CSS注释使用 /* 注释内容 */ 的格式，它可以跨越多行，且不会被浏览器渲染到页面上，通常用来划分代码区块或做说明。

### 三、常见样式属性与选择器

#### 1.基础选择器

p { }              /* 标签选择器：所有 p */
.class { }         /* 类选择器：class="class" */
#id { }            /* ID 选择器：id="id"，唯一 */
* { }              /* 通配符：所有元素 */

#### 2.复合选择器

div p { }          /* 后代选择器：div 里所有 p */
div > p { }        /* 子选择器：div 的直接子 p */
h1, h2, h3 { }     /* 并集选择器：都选中 */
a:hover { }        /* 伪类：鼠标悬停 */
li:nth-child(2){ } /* 第 2 个 li */

#### 3.优先级

!important > 行内(1000) > ID(100) > 类/伪类(10) > 标签(1) > 通配符(0)

#### 4.文字与文本

p {
  color: #333;              /* 颜色 */
  font-size: 16px;          /* 字号 */
  font-weight: bold;        /* 粗细 100-900 */
  font-family: "微软雅黑";   /* 字体 */
  line-height: 1.5;         /* 行高 */
  text-align: center;       /* 对齐 left/center/right */
  text-decoration: underline; /* 下划线 none 可去链接下划线 */
  text-indent: 2em;         /* 首行缩进 */
}

#### 5.背景

div {
  background-color: #f5f5f5;
  background-image: url("bg.png");
  background-repeat: no-repeat;    /* 是否平铺 */
  background-position: center;     /* 位置 */
  /* 简写 */
  background: #f5f5f5 url("bg.png") no-repeat center;
}

#### 6.盒子模型

每个元素都是一个盒子：内容(content) + 内边距(padding) + 边框(border) + 外边距(margin)

.box {
  width: 200px;
  height: 100px;
  padding: 10px;                /* 内边距 */
  border: 2px solid #000;       /* 边框 */
  margin: 20px auto;            /* 外边距，auto 水平居中 */
  box-sizing: border-box;       /* 宽度包含 padding 和 border，强烈推荐 */
}

padding / margin 四个值顺序：上 右 下 左（顺时针）

padding: 10px 20px 30px 40px;
padding: 10px 20px;      /* 上下10，左右20 */

### 四、盒模型与页面布局

#### 1.display显示模式

div   { display: block; }        /* 块：独占一行，可设宽高 */
span  { display: inline; }       /* 行内：不独占行，宽高无效 */
img   { display: inline-block; } /* 行内块：不独占行，可设宽高 */
.none { display: none; }         /* 隐藏，不占位 */

#### 2.定位position

.box {
  position: relative;  /* 相对定位：相对自身原位置，不脱离文档流 */
  position: absolute;  /* 绝对定位：相对最近的定位祖先，脱离文档流 */
  position: fixed;     /* 固定：相对浏览器窗口，如导航栏 */
  position: sticky;    /* 粘性：滚动到阈值时固定 */
  top: 10px; left: 20px;

#### 3.Flex弹性布局

.container {
  display: flex;
  justify-content: space-between; /* 主轴对齐：居中 center / 两端 space-between */
  align-items: center;            /* 交叉轴对齐 */
  flex-direction: row;            /* 方向 column 纵向 */
  gap: 10px;                      /* 间距 */
}

#### 4.Gird网格布局

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 三列等分 */
  gap: 20px;
}

### 注！！！

1. 代码块语言标记用 css / html / text，高亮更准
2. 表格用 Ctrl+T 快速插入
3. 想加折叠目录，把 目录 下方列表整体选中，右键 → 折叠
3. 保存后打开 Typora 左下角「大纲」即可快速跳转章节