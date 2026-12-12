# 腾讯位置服务 · Web端

> 来源：https://lbs.qq.com/docs-square ｜ 分类产品数：7 ｜ 抓取时间：2026-12-06

## 目录

- [1. JavaScript API GL](#1-javascript-api-gl)
  - [1.1 概述](#11-概述)
  - [1.2 基础入门](#12-基础入门)
  - [1.3 地图组件库](#13-地图组件库)
  - [1.4 地图显示控制](#14-地图显示控制)
  - [1.5 点标记&文本标记](#15-点标记文本标记)
  - [1.6 点聚合](#16-点聚合)
  - [1.7 轨迹回放&小车移动](#17-轨迹回放小车移动)
  - [1.8 画线&路线规划](#18-画线路线规划)
  - [1.9 多边形&3D棱柱](#19-多边形3d棱柱)
  - [1.10 信息窗口](#110-信息窗口)
  - [1.11 自定义覆盖物](#111-自定义覆盖物)
  - [1.12 自定义栅格图层](#112-自定义栅格图层)
  - [1.13 个性化地图](#113-个性化地图)
  - [1.14 地面叠加图层](#114-地面叠加图层)
  - [1.15 GLTF 模型](#115-gltf-模型)
  - [1.16 地图视角附加库](#116-地图视角附加库)
  - [1.17 控件](#117-控件)
  - [1.18 几何计算附加库](#118-几何计算附加库)
  - [1.19 服务类库](#119-服务类库)
  - [1.20 点/线/面(围栏)编辑绘制](#120-点线面围栏编辑绘制)
  - [1.21 距离/面积测量工具](#121-距离面积测量工具)
  - [1.22 支持代理服务转发方式接入key](#122-支持代理服务转发方式接入key)
  - [1.23 概述](#123-概述)
  - [1.24 地图](#124-地图)
  - [1.25 点标记](#125-点标记)
  - [1.26 矢量图形](#126-矢量图形)
  - [1.27 文本标记](#127-文本标记)
  - [1.28 DOM覆盖物](#128-dom覆盖物)
  - [1.29 信息窗体](#129-信息窗体)
  - [1.30 点聚合](#130-点聚合)
  - [1.31 控件](#131-控件)
  - [1.32 自定义图层](#132-自定义图层)
  - [1.33 事件](#133-事件)
  - [1.34 基础类](#134-基础类)
  - [1.35 室内图](#135-室内图)
  - [1.36 附加库：地图工具](#136-附加库地图工具)
  - [1.37 附加库：几何计算库](#137-附加库几何计算库)
  - [1.38 附加库：服务类库](#138-附加库服务类库)
  - [1.39 附加库：地图视角附加库](#139-附加库地图视角附加库)
  - [1.40 附加库：模型库](#140-附加库模型库)
  - [1.41 附加库：天气图层](#141-附加库天气图层)
  - [1.42 附加库：矢量数据图层](#142-附加库矢量数据图层)
  - [1.43 环境检测](#143-环境检测)
  - [1.44 更新日志](#144-更新日志)
- [2. 数据可视化JS API](#2-数据可视化js-api)
  - [2.1 概述](#21-概述)
  - [2.2 基础入门](#22-基础入门)
  - [2.3 散点图](#23-散点图)
  - [2.4 热力图](#24-热力图)
  - [2.5 蜂窝热力图](#25-蜂窝热力图)
  - [2.6 网格热力图](#26-网格热力图)
  - [2.7 弧线图](#27-弧线图)
  - [2.8 轨迹图](#28-轨迹图)
  - [2.9 围墙面](#29-围墙面)
  - [2.10 区域图](#210-区域图)
  - [2.11 辐射圈](#211-辐射圈)
  - [2.12 水晶体](#212-水晶体)
  - [2.13 散点图](#213-散点图)
  - [2.14 热力图](#214-热力图)
  - [2.15 蜂窝热力图](#215-蜂窝热力图)
  - [2.16 网格热力图](#216-网格热力图)
  - [2.17 弧线图](#217-弧线图)
  - [2.18 轨迹图](#218-轨迹图)
  - [2.19 管道图](#219-管道图)
  - [2.20 围墙面](#220-围墙面)
  - [2.21 区域图](#221-区域图)
  - [2.22 辐射圈](#222-辐射圈)
  - [2.23 水晶体](#223-水晶体)
  - [2.24 行政区划](#224-行政区划)
  - [2.25 事件](#225-事件)
  - [2.26 基础类](#226-基础类)
  - [2.27 示例](#227-示例)
  - [2.28 更新日志](#228-更新日志)
- [3. H5地图定位组件](#3-h5地图定位组件)
  - [3.1 概述](#31-概述)
  - [3.2 前端定位组件](#32-前端定位组件)
  - [3.3 服务依赖](#33-服务依赖)
  - [3.4 调用示例](#34-调用示例)
  - [3.5 调用方式一](#35-调用方式一)
  - [3.6 代码地址](#36-代码地址)
  - [3.7 参考类：window.LBS.WebComponent.Geolocation](#37-参考类windowlbswebcomponentgeolocation)
  - [3.8 实例方法](#38-实例方法)
  - [3.9 定位成功时返回的结果](#39-定位成功时返回的结果)
  - [3.10 定位失败时返回的结果](#310-定位失败时返回的结果)
  - [3.11 CoreType说明](#311-coretype说明)
  - [3.12 PositionStatus说明](#312-positionstatus说明)
  - [3.13 完整示例](#313-完整示例)
  - [3.14 调用方式二](#314-调用方式二)
  - [3.15 HTML结构](#315-html结构)
  - [3.16 调用参数](#316-调用参数)
  - [3.17 调用iframe函数](#317-调用iframe函数)
  - [3.18 监听iframe函数执行回调](#318-监听iframe函数执行回调)
  - [3.19 完整示例](#319-完整示例)
- [4. H5地图位置展示组件](#4-h5地图位置展示组件)
  - [4.1 位置展示组件](#41-位置展示组件)
  - [4.2 调用示例](#42-调用示例)
  - [4.3 1. 使用URL传递数据](#43-1-使用url传递数据)
  - [4.4 1.1 调用地址](#44-11-调用地址)
  - [4.5 1.2 调用参数](#45-12-调用参数)
  - [4.6 2. 使用地图检索数据](#46-2-使用地图检索数据)
  - [4.7 2.1 调用地址](#47-21-调用地址)
  - [4.8 2.2 调用参数](#48-22-调用参数)
  - [4.9 预览](#49-预览)
- [5. H5地图路线规划组件](#5-h5地图路线规划组件)
  - [5.1 路线规划组件](#51-路线规划组件)
  - [5.2 调用示例](#52-调用示例)
  - [5.3 调用地址](#53-调用地址)
  - [5.4 调用参数](#54-调用参数)
  - [5.5 预览](#55-预览)
- [6. H5地图选点组件](#6-h5地图选点组件)
  - [6.1 地图选点组件](#61-地图选点组件)
  - [6.2 调用示例](#62-调用示例)
  - [6.3 调用方式一](#63-调用方式一)
  - [6.4 返回的位置信息格式](#64-返回的位置信息格式)
  - [6.5 调用方式二](#65-调用方式二)
  - [6.6 调用参数](#66-调用参数)
  - [6.7 预览](#67-预览)
- [7. URI API（地图调起）](#7-uri-api地图调起)
  - [7.1 概述](#71-概述)
  - [7.2 接口调用说明](#72-接口调用说明)
  - [7.3 导航/路线规划](#73-导航路线规划)
  - [7.4 地点搜索](#74-地点搜索)
  - [7.5 探索周边](#75-探索周边)
  - [7.6 地点标注](#76-地点标注)
  - [7.7 接口调用说明](#77-接口调用说明)
  - [7.8 地点标注](#78-地点标注)
  - [7.9 地点搜索](#79-地点搜索)
  - [7.10 路线规划](#710-路线规划)
  - [7.11 更新日志](#711-更新日志)

## 1. JavaScript API GL

> 原文：https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview
> 收录页面：44 篇（按官网左侧文档树顺序）

### 1.1 概述

Javascript API GL是基于WebGL技术打造的3D版地图API，3D化的视野更为自由，交互更加流畅。
提供丰富的功能接口，包括点、线、面绘制，自定义图层、个性化样式及绘图、测距工具等，使开发者更加容易的实现产品构思。
充分发挥GPU的并行计算能力，同时结合WebWorker多线程技术，大幅度提升了大数据量的渲染性能。最高支持百万级点、线、面绘制，同时可以保持高帧率运行。
同步推出基于Javascript API GL的[数据可视化 JS API](https://lbs.qq.com/webApi/visualizationApi/visualizationGuide/visualizationOverview)，实现轨迹数据、坐标点数据、热力、迁徙、航线等空间数据的可视化展现，帮助用户洞察数据背后的规律，提供辅助决策的依据。

##### 效果展示

**地图显示**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/8a03c572d3fe83946bf69d3be063fd7e/0) | ![](http://p.qpic.cn/lbsconsole/0/b07c01e38ea90429450de0e256c2ecea/0) |  |
| 3D地图 | 卫星底图 |  |

**覆盖物**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/8d0b9ee2b837cd78bc8cc40470f2128a/0) | ![](http://p.qpic.cn/lbsconsole/0/6d7921d22647cd7740029d4f59604f25/0) | ![](http://p.qpic.cn/lbsconsole/0/22d291ee8a5751d024b096c2f1b41294/0) |
| 点标记 | 路线规划 | 多边形 |

**自定义地图**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/04d86f0536702f17a349203fa444e3c6/0) | ![](http://p.qpic.cn/lbsconsole/0/c504e481f80c786fa6120a66df8aebec/0) | ![](http://p.qpic.cn/lbsconsole/0/783c9299eb727c2489051d2f29fbc7cd/0) |
| 自定义DOM覆盖物 | 个性化地图样式 | 自定义栅格图层 |

#### \ \  新特性预览

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/62c93f8fcc1c4ed481044490da94fa26/0) | ![](http://p.qpic.cn/lbsconsole/0/487b55b15b694ab02de73375c82aed9e/0) | ![](http://p.qpic.cn/lbsconsole/0/3154ef5f5056ff0a4c76a501f2ac798f/0) |
| 缩放等级扩大到20级 | 文字实时渲染，动态碰撞 | 点聚合 |

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/5089b4e7af8e89c40e49b6427e9ca28d/0) | ![](http://p.qpic.cn/lbsconsole/0/821424ee6ed2e666b897d72aab5527bb/0) | ![](http://p.qpic.cn/lbsconsole/0/e61bd1a24fe73845f53c41e8e80e0ad3/0) |
| 轨迹动画 | 多边形吸附 | 数据可视化 |

### 1.2 基础入门

#### 使用步骤

1.登录腾讯位置服务控制台，如果没有注册过账号，请点击注册按钮注册成为腾讯位置服务开发者
![](https://p.qpic.cn/lbsconsole/0/fb06291b0702d7fcefc3cadfd739782b/0)

2.创建应用和Key：

进入控制台后，展开[应用管理](https://lbs.qq.com/dev/console/application/mine)菜单并选择我的应用

点击右侧创建应用，如果已经创建过应用，可以直接选择添加Key

Javascript API GL并不需要勾选任何产品，直接创建Key就可以使用（在引入API库时需要将key做为参数传入）

![](https://p.qpic.cn/lbsconsole/0/64ab8365454640d0b69185d8a2736c14/0)

#### Hello world!

下面为您演示利用Javascript API GL实现地图显示，使您对它有一个整体的认识，而具体的细节将在hello world之后为您详细阐述。

![](http://p.qpic.cn/lbsconsole/0/19bdb9e54b5bec87573d0eefd486186b/0)

代码展示了显示地图的一般步骤：
1.在body中预先准备地图容器，并在CSS样式中定义地图(容器)显示大小
2.引入API库
3.创建并显示地图的代码（本例中，通过页面onload事件触发运行init函数实现地图显示）
而在实际的项目中，可以根据需求，实现动态创建地图容器、异步加载地图API、动态设置地图中心点等任意操作。

```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>Hello world!</title>
    <style type="text/css">
    #container{
        /*地图(容器)显示大小*/
        width:1200px;
        height:400px;
    }
    </style>
    <!--引入Javascript API GL，参数说明参见下文-->
    <script src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"></script>
    <script>
        //地图初始化函数，本例取名为init，开发者可根据实际情况定义
        function initMap() {
            //定义地图中心点坐标
            var center = new TMap.LatLng(39.984120, 116.307484)
            //定义map变量，调用 TMap.Map() 构造函数创建地图
            var map = new TMap.Map(document.getElementById('container'), {
                center: center,//设置地图中心点坐标
                zoom: 17.2,   //设置地图缩放级别
                pitch: 43.5,  //设置俯仰角
                rotation: 45    //设置地图旋转角度
            });
        }
    </script>
</head>
<!-- 页面载入后，调用init函数 -->
<body onload="initMap()">
    <!-- 定义地图显示容器 -->
    <div id="container"></div>
</body>
</html>
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/createMap)

#### 加载Javascript API GL

通过引入script标签加载API服务，格式如下：
```javascript
<script charset="utf-8" src="https://map.qq.com/api/gljs?v=1.exp&key=YOUR_KEY"></script>
```

其中：[https://map.qq.com/api/gljs](https://map.qq.com/api/gljs) 为API库地址，其参数包括：
**key**：您的开发key，可在 [控制台 -> 应用管理 -> 我的应用](https://lbs.qq.com/dev/console/application/mine) 界面进行创建得到
**v** ：代表引用的版本号，目前仅支持1.exp，代表Javascript API GL v1最新版，我们会保证1.x大版本的接口兼容，让您获得最新最快的支持。
**libraries**：用来指明加载的附加库，可以指定多个附加库名称，名称之间用英文半角字符逗号","分隔，目前支持：
visualization：可视化组件库（[查看详情](https://lbs.qq.com/webApi/visualizationApi/visualizationGuide/visualizationOverview)），将位置数据转化为可视图像的工具，比如热力图、散点图等。
tools：应用工具，包含一系列点、线、面绘制与编辑的交互工具，以及距离测量工具; 
geometry：几何计算库，进行距离、夹角、面积的计算，判断点、线、面之间的关系等; 
model：模型库，可支持GLTF模型加载至地图中; 
view：地图视角附加库，附加库提供以观察者视角操作地图的能力; 
service：服务类附加库，是基于腾讯地图开放平台 [WebService API](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)封装的接口能力;
其它附加库我们会在后续版本中陆续提供，敬请期待。
**callback**：指定异步加载API后的回调函数，见下文详述（直接引入API时请勿加此参数）
**异步加载API**：
通过动态创建script标签，并指定callback参数，在API加载后会自动调用callback指定回调函数，实现异步加载（按需加载）

```javascript
function initMap() {
        //定义地图中心点坐标
        var center=new TMap.LatLng(39.984120,116.307484)
        //定义map变量，调用 TMap.Map() 构造函数创建地图
        var map = new TMap.Map(document.getElementById('container'), {
            center: center,//设置地图中心点坐标
            zoom:17.2,   //设置地图缩放级别
        });
}
function loadScript() {
     var script = document.createElement("script");
     script.type = "text/javascript";
     script.src = "https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&callback=initMap";
     document.body.appendChild(script);
}
  
window.onload = loadScript;
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapAsync)

**不再支持file://方式使用Javascript API GL：**
本API需要在有Web服务的情况下才能正常使用，Windows环境可以使用IIS或其它Web服务器软件，Linux可用apache/nginx等，配置完成后通过localhost进行调试使用（发布上线，用域名/ip访问不存在这个问题）：

![](http://p.qpic.cn/lbsconsole/0/9fb0d2f207a321ec929059d8ab53e7af/0)

#### 使用地图组件库

如果您的项目使用了Vue或者React框架，建议使用[tlbs-map地图组件库](https://lbs.qq.com/webApi/javascriptGL/glGuide/glComponents)开发地图业务，它支持Vue和React框架，能够降低您的开发成本。

#### 其它说明

**坐标系：**
腾讯位置服务API使用的坐标体系，为国测局规定的GCJ-02坐标系，是国内的标准坐标体系，经过国家测绘局加密处理，符合国家测绘局对地理信息保密要求。如果原始数据是使用的GPS坐标或其它地图坐标系，则需要进行坐标转换，否则显示位置将会和实际位置有偏差。
具体操作请参照：[https://lbs.qq.com/service/webService/webServiceGuide/webServiceTranslate](https://lbs.qq.com/service/webService/webServiceGuide/webServiceTranslate) 。
**坐标格式：**
JavaScript API GL使用的坐标格式是{纬度, 经度}，即纬度在前，经度在后，如果在使用API过程中，发现地图无法显示，请先查看坐标格式是否正确。从其它几家API切换过来的用户尤其要注意这个区别。

### 1.3 地图组件库

#### 组件库介绍

地图组件库基于JavaScript API GL开发，提供多种地图场景的组件，适配Vue和React主流框架。开发者仅需调整数据即可实现一个基础地图效果，极大降低开发成本，同时组件库具有灵活的定制化能力满足特殊业务场景。欢迎您接入使用tlbs-map地图组件库并参与到组件库的开源共建。同时，别忘了**在GitHub上关注并star组件库项目**，以便及时获取最新动态哦！

以下是组件库地址：

Vue组件库地址：[https://github.com/Tencent/tlbs-map-vue](https://github.com/Tencent/tlbs-map-vue) 
Vue组件参考手册：[https://mapapi.qq.com/web/tlbs-map-vue/guide/get-started.html](https://mapapi.qq.com/web/tlbs-map-vue/guide/get-started.html)

React组件库地址：[https://github.com/Tencent/tlbs-map-react](https://github.com/Tencent/tlbs-map-react)
React组件参考手册：[https://mapapi.qq.com/web/tlbs-map-react/index.html](https://mapapi.qq.com/web/tlbs-map-react/index.html)

#### 特性优势

1.降低使用门槛，提升开发效率：封装腾讯地图API为响应式组件，无需关心复杂的地图API，只需要操作数据即可
2.兼容前端主流框架：tlbs-map支持最流行的2个前端框架Vue框架和React框架，并且做到了一套代码兼容Vue2、Vue3版本的前端项目
3.提升可扩展性：组件提供地图和图层实例，用户可编写自定义组件或直接调用地图API满足定制化需求
4.详尽的文档示例：提供了详尽的组件使用文档和示例代码，可以轻松上手，快速开发
5.提供丰富的地图组件: 已上线基础地图、点、线、面等10个常用组件，助力开发者低成本开发地图业务
#### 效果展示

**地图显示**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/8a03c572d3fe83946bf69d3be063fd7e/0) |  |  |
| 基础地图 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/map.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/t-map) |  |  |

**覆盖物**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/8d0b9ee2b837cd78bc8cc40470f2128a/0) | ![](http://p.qpic.cn/lbsconsole/0/6d7921d22647cd7740029d4f59604f25/0) | ![](http://p.qpic.cn/lbsconsole/0/22d291ee8a5751d024b096c2f1b41294/0) |
| 点标记 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/multi-marker.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/multi-marker) | 折线 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/multi-polyline.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/multi-polyline) | 多边形 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/multi-polygon.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/multi-polygon) |
| ![](https://p.qpic.cn/lbsconsole/0/05e1d5bb27fdc92c461a1423dcb528c3/0) | ![](http://p.qpic.cn/lbsconsole/0/56ba36b9981be36b8f878cb5182f33c5/0) | ![](https://p.qpic.cn/lbsconsole/0/7348876fbe508f3d50cdfde4558d1e44/0) |
| 文本标记 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/multi-label.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/multi-label) | 圆形 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/multi-circle.html) | 点聚合 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/marker-cluster.html) |

**自定义地图**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/04d86f0536702f17a349203fa444e3c6/0) | ![](http://p.qpic.cn/lbsconsole/0/dc04a287579d9caf127e8979ee69d56f/0) |  |
| 自定义DOM覆盖物 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/dom-overlay.html) | 信息窗口 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/info-window.html)[React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/info-window) |  |

**热力图层**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/dd9f97bb4e9f0bc2cedf83e586ce0f3d/0) | ![](http://p.qpic.cn/lbsconsole/0/1d2478dc4b436ba11646617e62c520e3/0) |  |
| 2D 经典热力 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/heat.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/heat) | 3D 经典热力 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/heat.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/heat) |  |

**线图层**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/e4a5fa6c9ba99aae59007eadf9408f1b/0) |  |  |
| 弧线图 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/arc.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/arc) |  |  |

**面图层**

| Head | Head | Head |
| --- | --- | --- |
| ![](https://p.qpic.cn/lbsconsole/0/edc9ce724ea1def26b5b440cb9ed4bea/0) |  |  |
| 区域图 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/area.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/area) |  |  |

**网格热力图层**

| Head | Head | Head |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/4f783e6c3fe08478225df03329f2f362/0) | ![](http://p.qpic.cn/lbsconsole/0/292ac2659dfed673b4fadd341c9325c6/0) |  |
| 2D 网格热力图 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/grid.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/grid) | 3D 网格热力图 [Vue示例](https://mapapi.qq.com/web/tlbs-map-vue/components/grid.html) [React示例](https://mapapi.qq.com/web/tlbs-map-react/index.html#/components/grid) |  |

### 1.4 地图显示控制

#### 3D / 2D 显示模式控制

JavascriptAPI GL提供2D和3D两种地图显示模式：
3D（默认）：地图可旋转、倾斜，通过ctrl+鼠标左键拖动，或使用API接口可任意控制地图视角；
2D：固定上北下南，不可旋转和倾斜，一般用于PC端基于地图的交互操作工具。
![](https://p.qpic.cn/lbsconsole/0/8f206e988026aca21df17592db731337/0) ![](https://p.qpic.cn/lbsconsole/0/80df72c56dae2a7c7743476ab7904e3c/0)

```javascript
//创建map对象，初始化地图
var map = new TMap.Map('container', {
    center: new TMap.LatLng(39.984120,116.307484), //设置地图中心点坐标
    zoom:11,   //设置地图缩放级别
    viewMode:'2D'
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/map3d)

#### 地图中心点的设置/获取

**地图初始化时设置默认中心点：**
通过详细文档可见[参考手册MapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#2)
示例中，设置了一个固定坐标作为初始化地图的显示位置，而一般实际应用中，会首先对用户进行定位，并默认显示其所在城市的地图，提升体验，在PC端可以通过WebServiceAPI的IP定位服务，在移动端通过H5定位组件，首先实现用户定位，再用定位坐标初始化地图显示。
```javascript
//定义地图默认中心点坐标
var center=new TMap.LatLng(39.984120,116.307484)
//创建map对象，初始化地图
var map = new TMap.Map('container', {
    center: center,//设置地图中心点坐标
    zoom:11,   //设置地图缩放级别
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/createMap)

**修改地图中心点：**
通过调用[setCenter](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)方法可对地图中心点进行修改，示例中演示最基本用法，实际场景中可用于城市快速切换，也可为用户提供城市列表供选择（城市列表可通过[WebServiceAPI行政区划服务](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict)，获取城市数据，然后根据您的实际交互需求进行开发）

```javascript
var map = new TMap.Map('container', { //初始化地图
    center: new TMap.LatLng(39.984120,116.307484),  //设置地图初始中心点
    zoom:11,   //设置地图缩放级别
});
//修改地图中心点
map.setCenter(new TMap.LatLng(lat,lng));
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapCenter)

**获取地图中心点：**
通过调用[getCenter](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)方法可获取地图中心点坐标，示例如下：

```javascript
var map = new TMap.Map('container', { //初始化地图
    center: new TMap.LatLng(39.984120,116.307484),  //设置地图初始中心点
    zoom:11,   //设置地图缩放级别
});
//修改地图中心点
var centerLatLng=map.getCenter();
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapCenter)

在社交发送位置或地图选点应用中，一般会在地图中心点放置一个图标，示意要选取的位置，当地图被用户拖动后，通过getCenter方法取得中心点坐标，并调用[逆地址解析服务](https://lbs.qq.com/service/webService/webServiceGuide/webServiceGcoder)获取周边地点，便于用户点选，当在用户确认后，同样调用getCenter获取中心点坐标，完成位置选择。
应用场景示意：
![](https://p.qpic.cn/lbsconsole/0/3f64e8d2fa0b147bd2833f611976e317/0)

#### 点击拾取坐标（地图事件）

**事件绑定：**
地图实例被创建后，通过[on(eventName:String, listener:Function)](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)添加各类交互事件，参数eventName为事件名称，listener为事件的处理方法。
以下示例，演示了点击地图后，获取点击位置坐标并在console输出。事件处理方法会收到[MapEvent对象规范](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1)，其中会包含触发事件的坐标位置、事件的目标对象等关键信息，供事件处理方法使用。
腾讯位置服务所提供的[坐标拾取器](https://lbs.qq.com/tool/getpoint/index.html)（点击拾取坐标的交互效果），就是基于点击事件实现的

```javascript
//定义事件处理方法
var clickHandler=function(evt){
    var lat = evt.latLng.getLat().toFixed(6);
    var lng = evt.latLng.getLng().toFixed(6);
    console.log("您点击的的坐标是："+ lat + "," + lng);
}
//Map实例创建后，通过on方法绑定点击事件
map.on("click",clickHandler)
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapPosition)

**解除事件绑定：**
通过[off(eventName:String, listener:Function)](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)可对已绑定事件进行解绑，参数eventName为要解绑事件名称，listener为要解绑的事件处理方法。 注意：所绑定的事件处理方法不能是匿名方法，否则无法解绑

```javascript
//定义事件处理方法
var clickHandler=function(evt){alert("您点击了地图")}
 
//Map实例创建后，通过on方法绑定点击事件
map.on("click",clickHandler);
 
//通过off方法解绑点击事件
map.off("click",clickHandler);
```

#### 地图显示范围的设置/获取

[LatLngBounds对象](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2)，描述一个矩形的地理坐标范围，它由矩形西南角(左下) 和 东北角(右上)坐标构成

```javascript
var bounds = new TMap.LatLngBounds(sw:LatLng, ne:LatLng)
```

![](https://p.qpic.cn/lbsconsole/0/617552637c72a3e89878e218a97c79f5/0)

通过[fitBounds(bounds:LatLngBounds, padding:Number)](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)方法进行设置，它可让地图自动调整视野（center和zoom），把整个LatLngBounds完整显示在地图可视范围内。
这个方法应用场景十分广泛，如：
1. 进行周边搜索，将结果全部标记 [Marker](https://lbs.qq.com/webApi/javascriptGL/glGuide/glMarker) 在地图中，地图显示范围要正好将所有标记都合适的显示出来
2. 通过起终点进行路线规划，将路线点串通过折线(Polyline敬请期待…)绘制到地图中，地图显示范围要正好将整条路线完整呈现出来
3. 地图的拉框放大效果
![](https://p.qpic.cn/lbsconsole/0/69c7dd17ef1fc233660ccfde3870622e/0)
![](https://p.qpic.cn/lbsconsole/0/5e569d47bb192af4865d47ec8e64465c/0)

**计算LatLngBounds并设置显示范围**
当您有一组坐标点，一条轨迹或路线点串，调用fitBounds前要计算其LatLngBounds范围： LatLngBounds.extend(latlng:LatLng)实现，示例：

```javascript
//假设您有一组坐标点
var coords=[
     new TMap.LatLng(39.91474,116.37333),
     new TMap.LatLng(39.91447,116.39336),
     new TMap.LatLng(39.90884,116.41306)
]
//创建LatLngBounds实例
var latlngBounds = new TMap.LatLngBounds();
//将坐标逐一做为参数传入extend方法，latlngBounds会根据传入坐标自动扩展生成
for(var i = 0;i<coords.length; i++){
    latlngBounds.extend(coords[i]);  
}
//调用fitBounds自动调整地图显示范围
map.fitBounds(latlngBounds);
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapBounds)

#### 隐藏底图文字（设置显示元素）

JavascriptAPI GL 的底图由多种元素叠加渲染形成，现可支持设置使用一个或多个元素来进行底图的渲染，从而满足您的个性化需求。
比如为了突出关键叠加层或覆盖物的展现，隐藏底图文字是比较常见的方法之一，请看以下示例：

```javascript
//初始化地图
var map = new TMap.Map("container", {
	center: new TMap.LatLng(39.984104, 116.307503),//设置地图中心点坐标
	zoom:12,//设置地图缩放级别
	baseMap: {			//底图设置（参数为：VectorBaseMap对象）
	  type: 'vector',	//类型：失量底图
	  features: ['base', 'building2d']  
	  //仅渲染：道路及底面(base) + 2d建筑物(building2d)，以达到隐藏文字的效果
	}
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapVector)
| 接口手册：
[baseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#2)，
[VectorBaseMap对象规范](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#5)
![](https://p.qpic.cn/lbsconsole/0/aff100a19fce1b08fab0eb4cd515bf32/0)

### 1.5 点标记&文本标记

#### MultiMarker（点标记）介绍

![](http://p.qpic.cn/lbsconsole/0/e56eaab1bfa9d164ef68d9a2814901a3/0)

[MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)用于实现在地图中的点标注功能，可以根据用户设置的样式同时标注多个位置。
与一般的每个点标记为一个对象实例不同，[MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1) 是以**图层**的方式、批量管理多个点标记的形式使用的。
![](http://p.qpic.cn/lbsconsole/0/fa55a16ebb5d5e80ae11162b697c4867/0)

[MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1) 初始化定义分为三个部分：
1.地图容器设置（map）：地图API支持在同一页面创建多个地图实例，该参数用来指定点标记显示在哪张地图上
2.marker样式设置（styles）：可定义多个样式，每个样式有一个样式id
3.marker点标记数据数组（geometries）：数组每一项为一个点标记，点标记数据包括该点坐标、样式id以及自定义的数据属性

```javascript
var center = new TMap.LatLng(39.984104, 116.307503);//设置中心点坐标
//初始化地图
var map = new TMap.Map(container, {
    center: center
});
 
//创建并初始化MultiMarker
var markerLayer = new TMap.MultiMarker({
    map: map,  //指定地图容器
    //样式定义
    styles: {
        //创建一个styleId为"myStyle"的样式（styles的子属性名即为styleId）
        "myStyle": new TMap.MarkerStyle({ 
            "width": 25,  // 点标记样式宽度（像素）
            "height": 35, // 点标记样式高度（像素）
            "src": '../img/marker.png',  //图片路径
            //焦点在图片中的像素位置，一般大头针类似形式的图片以针尖位置做为焦点，圆形点以圆心位置为焦点
            "anchor": { x: 16, y: 32 }  
        }) 
    },
    //点标记数据数组
    geometries: [{
        "id": "1",   //点标记唯一标识，后续如果有删除、修改位置等操作，都需要此id
        "styleId": 'myStyle',  //指定样式id
        "position": new TMap.LatLng(39.954104, 116.357503),  //点标记坐标位置
        "properties": {//自定义属性
            "title": "marker1"
        }
    }, {//第二个点标记
        "id": "2",
        "styleId": 'marker',
        "position": new TMap.LatLng(39.994104, 116.287503),
        "properties": {
            "title": "marker2"
        }
    }
    ]
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/sampleMarker)

#### 添加点标记：

MultiMarker提供了[add(geometries: PointGeometry[])](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)方法用于在点标记图层中新增标记，且支持一次添加多个

```javascript
markerLayer.add([{
    "id": "3",   //点标记唯一标识，后续如果有删除、修改位置等操作，都需要此id
    "styleId": 'myStyle',  //指定样式id
    "position": new TMap.LatLng(39.954104, 116.357503),  //点标记坐标位置
    "properties": {//自定义属性
        "title": "marker3"
        }
    }, {//第4个点标记
        "id": "4",
        "styleId": 'marker',
        "position": new TMap.LatLng(39.994104, 116.287503),
        "properties": {
            "title": "marker4"
        }
    }
])
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/markerAdd)

#### 修改点标记：

修改某标记的坐标位置： [MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1) 提供了[updateGeometries](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)方法用于更新点标记图层的数据，以点标记唯一标识id为依据，如果geometry的id存在于多点标注的集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的点标注添加到集合中；

```javascript
//修改id为4的点标记的位置
markerLayer.updateGeometries([
    {
     "styleId":"marker",
     "id": "4",
     "position": new TMap.LatLng(39.994104, 116.287503),
    }
])
```

#### 点标记删除

清空点标记： MultiMarker提供了[setGeometries](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)方法用于更新点标记图层的数据，而传入空数组即为清空

```javascript
markerLayer.setGeometries([])
```

删除指定标记： MultiMarker提供了[remove](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)方法用限删除指定id的点标记

```javascript
markerLayer.remove(["1","4"])
```

#### 点标记-点击事件

MultiMarker通过[on(eventName:String,listener:Function)](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)方法，为点标记图层绑定点击事件，参数eventName为事件名称，listener为事件的处理方法。 以下示例，演示了点击某标记后，弹出其自定义属性“title”的内容。

```javascript
//监听回调函数（非匿名函数）
var clickHandler = function (evt) {
       alert(evt.geometry.properties.title)
}
//监听marker点击事件
marker.on("click", clickHandler)
 
//解绑点击事件，要求事件处理方法不能是匿名方法
function eventOff(){
    marker.off("click", clickHandler)
}
```

在html中添加解绑事件按钮

```javascript
<a href="javascript:eventOff()">解绑点击事件</a>
```

#### MultiLabel（文本标记）介绍

[MultiLabel](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#1)可实现在地图中指定位置标记一串文字。
与MultiMarker一样，也是以**图层**的方式、批量管理多个文本标记的形式使用的。
![](http://p.qpic.cn/lbsconsole/0/4bec1272ca75eecd9fda022f26b117ea/0)
实例代码讲解（几个关键类请参考：[样式LabelStyle，数据定义LabelGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5)）：

```javascript
var center = new TMap.LatLng(40.040074, 116.273519);//设置中心点坐标
//初始化地图
var map = new TMap.Map('mapContainer', {
    center: center,
    zoom: 18
});
//初始化label
var label = new TMap.MultiLabel({
    id: 'label-layer',
    map: map, //设置折线图层显示到哪个地图实例中
    //文字标记样式
    styles: {
        'label': new TMap.LabelStyle({
            'color': '#3777FF', //颜色属性
            'size': 20, //文字大小属性
            'offset': { x: 0, y: 0 }, //文字偏移属性单位为像素
            'angle': 0, //文字旋转属性
            'alignment': 'center', //文字水平对齐属性
            'verticalAlignment': 'middle' //文字垂直对齐属性
        })
    },
    //文字标记数据
    geometries: [{
        'id': 'label_1', //点图形数据的标志信息
        'styleId': 'label', //样式id
        'position': center, //标注点位置
        'content': '腾讯北京总部', //标注文本
    }]
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/label)

### 1.6 点聚合

#### 点聚合（MarkerCluster）

当图中打点非常密集，地图的可读性变差时，推荐使用点聚合功能，它会根据您的设置，自动将距离相近的标记聚合到一起，以统计数字方式呈现在图中相应位置，从而实现清晰、易读的场景需求。

![](http://p.qpic.cn/lbsconsole/0/4f2b657f158a54f7c545a039f3dc1a18/0)

示例说明：

```javascript
//创建点聚合对象
var markerCluster = new TMap.MarkerCluster({
    id: 'cluster', //图层id
    map: map,       //设置点聚合显示在哪个map对象中（创建map的段落省略）
    enableDefaultStyle: true,   //使用默认样式
    minimumClusterSize: 2,  //最小聚合点数：2个
    geometries: [
        {position: new TMap.LatLng(39.982829,116.306934)},
        {position: new TMap.LatLng(39.989011,116.323586)},
        {position: new TMap.LatLng(39.978751,116.313286)},
        {position: new TMap.LatLng(39.980593,116.304359)},
        //....将您所有要打到图中的坐标点传入进来
    ],
    zoomOnClick: true,  //点击聚合数字放大展开
    gridSize: 60,       //聚合算法的可聚合距离，即距离小于该值的点会聚合至一起，默认为60，以像素为单位
    averageCenter: false, //每个聚和簇的中心是否应该是聚类中所有标记的平均值
    maxZoom: 16 //采用聚合策略的最大缩放级别，若地图缩放级别大于该值，则不进行聚合，标点将全部被展开
});
```

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarkerCluster/markerCluster)

### 1.7 轨迹回放&小车移动

使用[MultiMarker（点标记）](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)中的[moveAlong()](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)方法 ，可以方便的实现轨迹回放功能，而且您可以对样式进行各种想要的修改，比如修改小车图片、不显示路线或者改成您想要的颜色等。

![](http://p.qpic.cn/lbsconsole/0/37dde5e2f593c5eee1c0bac5716aba5a/0)

示例说明：

```javascript
//初始化地图
var map = new TMap.Map("container", {
  zoom: 15,
  center: new TMap.LatLng(39.984104, 116.307503)
});
 
//小车移动路线
var path = [
  new TMap.LatLng(39.98481500648338, 116.30571126937866),
  new TMap.LatLng(39.982266575222155, 116.30596876144409),
  new TMap.LatLng(39.982348784165886, 116.3111400604248),
  new TMap.LatLng(39.978813710266024, 116.3111400604248),
  new TMap.LatLng(39.978813710266024, 116.31699800491333)
];
 
//创建mareker（小车）
var marker = new TMap.MultiMarker({
  map,
  styles: { //样式设置
    'car-down': new TMap.MarkerStyle({
      'width': 40,  //小车图片宽度（像素）
      'height': 40, //高度
      'anchor': {   //图片中心的像素位置（小车会保持车头朝前，会以中心位置进行转向）
        x: 20,y: 20,
      },
      'faceTo': 'map',  //取’map’让小车贴于地面，faceTo取值说明请见下文图示
      'rotate': 180,    //初始小车朝向（正北0度，逆时针一周为360度，180为正南）
      'src': './img/car.png',   //小车图片（图中小车车头向上，即正北0度）
    })
  },
  geometries: [{    //小车marker的位置信息
    id: 'car',      //因MultiMarker支持包含多个点标记，因此要给小车一个id
    styleId: 'car-down',    //绑定样式
    position: new TMap.LatLng(39.98481500648338, 116.30571126937866),//初始坐标位置
  }]
});
 
//调用moveAlong，实现小车移动
marker.moveAlong({ 
        "car": {    //设置让"car"沿"path"移动，速度70公里/小时
            path,
            speed: 70
        }
    }, {
        autoRotation:true   //车头始终向前（沿路线自动旋转）
    }
)
```

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/markerMoveAlong)

**关于MultiMarker的faceTo说明：** 
JavascriptAPI GL为可倾斜旋转的3D地图，这就带来了图片是贴在地面，还是贴向屏幕的问题：
faceTo:“map” 贴在地面，轨迹回放场景，车是要贴地的（左图）
faceTo:“screen” 贴在屏幕，小车场景就不合适了，它会始终“立着”（中图），"sreen"适合于标注位置使用（右图）
![](http://p.qpic.cn/lbsconsole/0/d27819f46a11b605c5c6b6e1b6c92d96/0)
![](http://p.qpic.cn/lbsconsole/0/80a4b64f213a6521ce7225c1925db432/0)
![](http://p.qpic.cn/lbsconsole/0/fac0701952f6a8cb44123ad451d8950d/0)

#### 视角跟随小车移动

小车延路线运动的同时，控制视角跟随小车运动，可以达到类似模拟导航、第三人称游戏视角的感觉，非常炫酷。
[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/markerMoveAlongFollow)

![](http://p.qpic.cn/lbsconsole/0/40fa9ffd66c7f726f46957fa621af581/0)

### 1.8 画线&路线规划

#### 折线（MultiPolyline）

![](http://p.qpic.cn/lbsconsole/0/63b0892377e7bdc1cce8115416573788/0)

折线一般用于运动轨迹显示、路线规划显示 等场景中。
[MultiPolyline](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector)类 是以图层的方式对折线进行单条或批量绘制，以及删改等操作。
![](http://p.qpic.cn/lbsconsole/0/7448932346fa7f3de6789886251e5889/0)

**实例说明：**
以下代码示例，演示了两条折线分别绑定了两种不同样式（您可针对实际情况灵活使用）
折线类参考：[MultiPolyline](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1)
样式详细参数，参考：[PolylineStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#4)
折线数据格式，参考：[PolylineGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6)

```javascript
//初始化地图
var map = new TMap.Map('mapContainer', {
    center: new TMap.LatLng(40.038515, 116.272185),//地图显示中心点
    zoom:16 //缩放级别
});
 
//创建 MultiPolyline
var polylineLayer = new TMap.MultiPolyline({
    id: 'polyline-layer', //图层唯一标识
    map: map,//设置折线图层显示到哪个地图实例中
    //折线样式定义
    styles: {
        'style_blue': new TMap.PolylineStyle({
            'color': '#3777FF', //线填充色
            'width': 6, //折线宽度
            'borderWidth': 5, //边线宽度
            'borderColor': '#FFF', //边线颜色
            'lineCap': 'butt' //线端头方式
        }),
        'style_red': new TMap.PolylineStyle({
            'color': '#CC0000', //线填充色
            'width': 6, //折线宽度
            'borderWidth': 5, //边线宽度
            'borderColor': '#CCC', //边线颜色
            'lineCap': 'round' //线端头方式
        })
    },
    //折线数据定义
    geometries: [
        {//第1条线
            'id': 'pl_1',//折线唯一标识，删除时使用
            'styleId': 'style_blue',//绑定样式名
            'paths': [new TMap.LatLng(40.038540, 116.272389), new TMap.LatLng(40.038844, 116.275210), new TMap.LatLng(40.041407, 116.274738)]
        },
        {//第2条线
            'id': 'pl_2',   
            'styleId': 'style_red',
            'paths': [new TMap.LatLng(40.039492,116.271893), new TMap.LatLng(40.041562,116.271421), new TMap.LatLng(40.041957,116.274211)]
        }
    ]
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolyline/polyline)

效果截图：
![](http://p.qpic.cn/lbsconsole/0/115855abdd1243dea4f03cc1fe40618d/0)

#### 添加、删除、更新折线

**删除折线**
接上例，本例调用[remove](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector)方法删除其中的红色折线

```javascript
polylineLayer.remove("pl_2")
```

![](http://p.qpic.cn/lbsconsole/0/39e6678cbf0f457a3605a4396c03ebec/0)

**添加折线**
本例调用[add](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector)方法重新添加一条红色折线

```javascript
//新折线的坐标点串
var polyArray=[
    [40.04139033988746,116.27439379692078],
    [40.041538187788476,116.2742006778717],
    [40.04139033988746,116.27317070960999],
    [40.041258919261864,116.27314925193787],
    [40.041078215488064,116.27226948738098],
    [40.04068395104652,116.2722909450531],
    [40.04043753461282,116.2721836566925],
    [40.040273256495645,116.27244114875793],
    [40.0393368636699,116.27265572547913]
]
//转为LatLng数组
polyArray = polyArray.map(p => {
    return new TMap.LatLng(p[0], p[1]);
});
polylineLayer.add({//新的折线添加到图层中
    'id': 'pl_2',   
    'styleId': 'style_red',
    'paths': polyArray
})
```

效果截图：
![](http://p.qpic.cn/lbsconsole/0/894387d179ce1fe89c98641dc421e953/0)

**更新折线**
与添加、删除操作类似，可移步：[MultiPolyline类参考](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1)

#### 实战路线规划

本例，我们将通过[WebServiceAPI的路线规划接口](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute)，计算得到 "中国技术交易大厦"到 “希格玛大厦” 的**驾车路线规划**结果，并通过JavascriptAPI GL的折线([MultiPolyline](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector))显示在地图中。 
先上最终效果截图：
注：实际应用中，一般会在起、终点位置分别显示两个点标记(Marker)，因并非本文主要内容，可移步[MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)了解

![](http://p.qpic.cn/lbsconsole/0/93d0a601a883e25cad0125d8a2536d28/0)

**代码实践讲解：**

```javascript
//注：本例仅为说明流程，不保证严谨
 
var map;
function initMap(){//程序入口
    //初始化地图
    map = new TMap.Map('mapContainer', {
        center: new TMap.LatLng(39.980619,116.321277),//地图显示中心点
        zoom:15 //缩放级别
    });
 
    //WebServiceAPI请求URL（驾车路线规划默认会参考实时路况进行计算）
    var url="https://apis.map.qq.com/ws/direction/v1/driving/"; //请求路径
    url+="?from=39.984039,116.307630";  //起点坐标
    url+="&to=39.977263,116.337063";  //终点坐标
    url+="&output=jsonp&callback=cb" ;  //指定JSONP回调函数名，本例为cb
    url+="&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"; //开发key，可在控制台自助创建
 
    //发起JSONP请求，获取路线规划结果
    jsonp_request(url);
}
 
//浏览器调用WebServiceAPI需要通过Jsonp的方式，此处定义了发送JOSNP请求的函数
function jsonp_request(url){
    var script=document.createElement('script');
    script.src=url;
    document.body.appendChild(script);
}
 
//定义请求回调函数
function cb(ret){
    //从结果中取出路线坐标串
    var coors = ret.result.routes[0].polyline, pl = [];
    //坐标解压（返回的点串坐标，通过前向差分进行压缩，因此需要解压）
    var kr = 1000000;
    for (var i = 2; i < coors.length; i++) {
      coors[i] = Number(coors[i - 2]) + Number(coors[i]) / kr;
    }
    //将解压后的坐标生成LatLng数组
    for (var i = 0; i < coors.length; i += 2) {
      pl.push(new TMap.LatLng(coors[i], coors[i+1]));
    }
    display_polyline(pl)//显示路线
}
 
function display_polyline(pl){
    //创建 MultiPolyline显示折线
    var polylineLayer = new TMap.MultiPolyline({
        id: 'polyline-layer', //图层唯一标识
        map: map,//绘制到目标地图
        //折线样式定义
        styles: {
            'style_blue': new TMap.PolylineStyle({
                'color': '#3777FF', //线填充色
                'width': 6, //折线宽度
                'borderWidth': 5, //边线宽度
                'borderColor': '#FFF', //边线颜色
                'lineCap': 'round' //线端头方式
            })
        },
        //折线数据定义
        geometries: [
            {
                'id': 'pl_1',//折线唯一标识，删除时使用
                'styleId': 'style_blue',//绑定样式名
                'paths': pl
            }
        ]
    });
}
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolyline/polylineRoutePlan)

如果开发者希望表现实时路况信息, 可以使用折线的彩虹线功能,具体信息请查看MultiMarker的[rainbowPaths](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6)属性。

![](http://p.qpic.cn/lbsconsole/0/e3e1c32291de4d421f9c92477582b027/0)

### 1.9 多边形&3D棱柱

#### 多边形（MultiPolygon）

支持简单多边形、环形、多洞、飞地(多块同属一个逻辑主体)、边线/填充样式、3D拔起等功能。
对行政区划显示、电子围栏、园区范围、服务范围、地块、楼块等应用场景提供支持，满足您对多边形使用上的各类诉求。

![](https://p.qpic.cn/lbsconsole/0/f1cb4af2071af56c15fd5354d55efdfa/0)

[MultiPolygon 类](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#7) 以图层的方式对多边形覆盖物进行单条或批量绘制，以及删改等操作。

![](https://p.qpic.cn/lbsconsole/0/06eecbe1b202bb2cdcb067535b90e899/0)

**实例说明：**
多边形类参考：[MultiPolygon](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#7)
样式参数，参考：[PolygonStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#10)
数据格式，参考：[PolygonGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12)

```javascript
//初始化地图
var map = new TMap.Map('mapContainer', {
    center: new TMap.LatLng(40.038515, 116.272185),//地图显示中心点
    zoom:16 //缩放级别
});
var path = [ //多边形轮廓点串（LatLng数组）
    new TMap.LatLng(40.041054, 116.272303),
    new TMap.LatLng(40.039419, 116.272721),
    new TMap.LatLng(40.039764, 116.274824),
    new TMap.LatLng(40.041374, 116.274491),
]
//初始化polygon
var polygon = new TMap.MultiPolygon({
    id: 'polygon-layer', //图层id
    map: map, //设置多边形图层显示到哪个地图实例中
    //多边形样式
    styles: {
        'polygon': new TMap.PolygonStyle({
            'color': '#3777FF', //面填充色
            'showBorder':false, //是否显示拔起面的边线
            'borderColor': '#00FFFF' //边线颜色
        })
    },
    //多边形数据
    geometries: [
        {
            'id': 'p1', //该多边形在图层中的唯一标识（删除、更新数据时需要）
            'styleId': 'polygon', //绑定样式名
            'paths': path, //多边形轮廓
        }
    ]
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolygon/polygon)

#### 多边形拔起-3D棱柱

与平面多边形不同的是，3D多边形拔起（棱柱）的样式类变成了：[ExtrudablePolygonStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#11)，其可设置3D拔起高度、以及棱柱边线样式。

```javascript
//初始化地图
var map = new TMap.Map('mapContainer', {
    center: new TMap.LatLng(40.038515, 116.272185),//地图显示中心点
    zoom:16 //缩放级别
});
var path = [
    [40.03854009824492,116.26174449920654],
    [40.03854009824492,116.26260280609131],
    [40.03870438053774,116.26341819763184],
    [40.038342958971086,116.26384735107422],
    [40.037882965115706,116.26423358917236],
    [40.03768582394209,116.2642765045166],
    [40.037455825185845,116.26311779022217],
    [40.037258682777356,116.26328945159912],
    [40.03719296851454,116.26243114471436],
    [40.037488682198514,116.26165866851807],
    [40.03791582192258,116.26208782196045],
    [40.038178675807515,116.26140117645264],
    [40.03847438521698,116.26140117645264]
]
//转为LatLng数组
path = path.map(p => {
    return new TMap.LatLng(p[0], p[1]);
});
 
//初始化polygon
var polygon = new TMap.MultiPolygon({
    id: 'polygon-layer', //图层id
    map: map, //设置多边形图层显示到哪个地图实例中
    //多边形样式
    styles: {
        'polygon': new TMap.ExtrudablePolygonStyle({
            'color': 'rgba(0,125,255,0.7)', //面填充色
            'showBorder':false, //是否显示拔起面的边线
            'extrudeHeight':100, //多边形拔起高度
            'borderColor': '#999' //边线颜色
        })
    },
    //多边形数据
    geometries: [
        {
            'id': 'p1', //该多边形在图层中的唯一标识（删除、更新数据时需要）
            'styleId': 'polygon', //绑定样式名
            'paths': path, //多边形轮廓
        }
    ]
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolygon/polygon3D)

#### 圆形（MultiCircle）

一般用于周边搜索范围的显示
![](https://p.qpic.cn/lbsconsole/0/de0240cbc71dd99637e9887e6dad0bf4/0)

```javascript
//初始化地图
var map = new TMap.Map("container", {
  zoom: 12, //设置地图缩放级别
  center: new TMap.LatLng(39.984104, 116.307503) //设置地图中心点坐标
});
//创建圆形覆盖物
var circle = new TMap.MultiCircle({ 
  map,
  styles: { // 设置圆形样式
	'circle': new TMap.CircleStyle({
	  'color': 'rgba(41,91,255,0.16)',
	  'showBorder': true,
	  'borderColor': 'rgba(41,91,255,1)',
	  'borderWidth': 2,
	}),
  },
  geometries: [{
	styleId: 'circle',
	center: center, //圆形中心点坐标 
	radius: 6500,	//半径（单位：米）
  }],
});				
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolygon/polygonCircle)

### 1.10 信息窗口

#### 创建信息窗口

信息窗口，一般用于地点的摘要性信息的展示，Javascript API GL 提供了[TMap.infoWindow](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocInfo#1)类，用于实现这一功能

![](http://p.qpic.cn/lbsconsole/0/dc04a287579d9caf127e8979ee69d56f/0)

代码示例：

```javascript
var infoWindowLocation = new TMap.LatLng(39.984104,116.307503);//创建一个坐标
//创建InfoWindow实例，并进行初始化
var infowindow=new TMap.InfoWindow({
   content:"My location", //信息窗口内容
   position:infoWindowLocation,//显示信息窗口的坐标
   map:map  
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glInfowindow/infowindow)

#### 带有图文内容的信息窗口

![](http://p.qpic.cn/lbsconsole/0/247f131ba88c39410c55d864ae387e9b/0)

```javascript
var infoWindowLocation = new TMap.LatLng(39.984104,116.307503);//创建一个坐标
//创建InfoWindow实例，并进行初始化
var infoWindow = new TMap.InfoWindow({
    map: map,
    position: center,
    //设置infoWindow，content支持直接传入html代码，以实现各类内容格式需求
    content: "<div><img src='../img/em.jpg'><p>Hello World!</p></div>"
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glInfowindow/infowindowCustom)

#### 点击标记（marker）弹出信息窗口

![](http://p.qpic.cn/lbsconsole/0/313751605ffc34cba19a2b73ce8c78f1/0)

信息窗口常被用在点标记(marker)被点击后，弹开信息窗口展示摘要信息，若多个marker被点击，也仅显示最后一个被点击的marker的信息窗口，示例如下：

```javascript
var container = document.getElementById("container");
var center = new TMap.LatLng(39.984104,116.307503);//设置中心点坐标
//初始化地图
var map = new TMap.Map(container, {
    center: center
});
 
//初始marker
var marker = new TMap.MultiMarker({
    id: 'marker-layer',
    map: map,
    styles: {
        "marker": new TMap.MarkerStyle({
            "width": 23,
            "height": 35,
            "anchor": { x: 12, y: 32 },
            "src": '../img/marker.png'
        })
    },
    geometries: [{
        "id": 'demo1',
        "styleId": 'marker',
        "position": new TMap.LatLng(39.984104,116.307503),
        "properties": {
            "title": "marker"
        }
    }, {
        "id": 'demo2',
        "styleId": 'marker',
        "position": new TMap.LatLng(39.974104,116.347503),
        "properties": {
            "title": "marker"
        },
 
    }]
});
//初始化infoWindow
var infoWindow = new TMap.InfoWindow({
    map: map,
    position: new TMap.LatLng(39.984104,116.307503),
    offset: { x: 0, y: -32 } //设置信息窗相对position偏移像素，为了使其显示在Marker的上方
});
infoWindow.close();//初始关闭信息窗关闭
//监听标注点击事件
marker.on("click", function (evt) {
    //设置infoWindow
    infoWindow.open(); //打开信息窗
    infoWindow.setPosition(evt.geometry.position);//设置信息窗位置
    infoWindow.setContent(evt.geometry.position.toString());//设置信息窗内容
})
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glInfowindow/infowindowClick)

### 1.11 自定义覆盖物

#### 自定义DOM覆盖物（DOMOverlay）\ 
---

##### 产品介绍

自定义DOM（DOMOverlay）覆盖物，使您可以创建HTML DOM对象做为覆盖物叠加到地图中，实现您所期望的各类需求，如制作您独特风格的信息窗口，叠加表格、img和svg图片、动画、文字、甚至视频以及浏览器可支持的HTML代码。

##### 适用场景

###### • 将饼图覆盖到地图中

![](http://p.qpic.cn/lbsconsole/0/9f042674630d6d1461b8ff663fe8325d/0)

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glOverlay/domOverlay)

###### • 自定义DOM覆盖物-SVG图层

在地图之上通过创建一个覆盖地图的svg元素，在其上创建多个svg子节点（如circle，text等），提高可创建元素数量，并通过给子元素添加交互事件，快速实现元素交互功能。

![](http://p.qpic.cn/lbsconsole/0/65c42a4b6e9d4b05ac96f8b5ea8e1958/0)

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glOverlay/svgOverlay)

###### • 自定义 DOM 覆盖物-gif 图层

在地图之上通过创建一个覆盖地图的 gif 元素，在地图之上通过创建一个覆盖地图的 gif 元素。

![](https://mapapi.qq.com/web/lbs/javascriptGL/guide/dynamicGif.gif)

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glOverlay/glGif)

---

##### 使用说明

为了您能够快速上手，以下代码为您演示了一个最简单的DOMOverlay的定义与使用的方法，供您参考：
（代码执行后显示地图，并创建自定义infoWindow，初始文字“Hello world!”，两秒钟后变为：“你好再见~” ）
![](http://p.qpic.cn/lbsconsole/0/c184a8abd7aac15b1d4d2a1469e776b9/0)

代码示例：

```javascript
//自定义DOM覆盖物 - 继承DOMOverlay
function myInfoWindow(options) {
    var mydom;
    TMap.DOMOverlay.call(this, options);
}
myInfoWindow.prototype = new TMap.DOMOverlay();
 
// 初始化
myInfoWindow.prototype.onInit = function(options) {
    this.position = options.position;
    this.content = options.content;
};
 
// 创建DOM元素，返回一个DOMElement
myInfoWindow.prototype.createDOM = function() {
    mydom=document.createElement("div");
    //设置DOM样式
    mydom.style.cssText = 'height:15px;max-width:120px;padding:5px;background:#fff;border:#ccc solid 1px;\
                        line-height:15px;font-size:12px;position:absolute;top:0px;left:0px;';
    mydom.innerHTML=this.content;
    return mydom;
};
 
// 更新DOM元素，在地图移动/缩放后执行
myInfoWindow.prototype.updateDOM = function() {
    if (!this.map) {
        return;
    }
 
    // 经纬度坐标转容器像素坐标
    let pixel = this.map.projectToContainer(this.position);
 
    //默认使用DOM左上角作为坐标焦点进行绘制（左上对齐）
    //如想以DOM中心点（横向&垂直居中）或其它位置为焦点，可结合this.dom.clientWidth和this.dom.clientHeight自行计算
    let left = pixel.getX() - this.dom.clientWidth / 2 + 'px'; //本例水平居中
    let top = pixel.getY() + 'px';
     
    //将平面坐标转为三维空间坐标
    this.dom.style.transform = `translate3d(${left}, ${top}, 0px)`;
};
 
//自定义一个更新内容的方法 
myInfoWindow.prototype.updateContent = function(content) {
    mydom.innerHTML=content;
};
 
 
var mapOne;//定义地图对象
function initMap() {
    // 初始化地图
    mapOne = new TMap.Map("container", {
        zoom:12, // 设置地图缩放级别
        center: new TMap.LatLng(39.984104, 116.307503) // 设置地图中心点坐标
    });
     
    //创建一个自定义的infoWindow
    var myIW = new myInfoWindow({
        map:mapOne,
        position: new TMap.LatLng(39.96030543872138, 116.25809083213608),
        content:"Hello world!"
    })
    //两秒钟后更新文字内容
    setTimeout(function(){myIW.updateContent("你好再见~")},2000);
     
}
```

### 1.12 自定义栅格图层

#### 基础知识

众所周知地球是个球体，而作为平面化形态呈现的地图，是将地球经纬度坐标通过特定的投影方式，转化为平面坐标后得到的地理数据图像。
腾讯地图JavaScript API所采用的投影方式是**Web墨卡托投影**，得到的地图是正方形图形。
投影方式示意（关于地图投影相关知识，请开发者自行学习了解。）：
![](http://p.qpic.cn/lbsconsole/0/55c3a6892d4d6dc08906f7ce1019d0ac/0)

地图在放大缩小时会显示不同精度的地理内容，为了加载速度考虑，每个缩放级别的一幅完整地图，会切分为若干个正文形小块，在显示时按需加载，地图放的越大，幅面面积也就越大，被切分成的小块就越多，这个小块称之为地图瓦片。
腾讯地图JavascriptAPI所采用的瓦片，是通过金字塔模型实现的，如下图所示。
![](http://p.qpic.cn/lbsconsole/0/cbfa5b9fbd309160cd158feb4b4bd825/0)

缩放为1级（level 1）时，可显示完整世界地图，由4个瓦片组成。
随着放大到级别为N时，会将地图切割成4^N个区域，这些区域都是等大的正方形（一般为256px）。
每个瓦片具有特定的编号，一般以(x, y, z)进行表示，腾讯地图JavaScript API中以**左上角**为原点，x表示列号，y表示行号，z表示缩放等级。
![](http://p.qpic.cn/lbsconsole/0/da7b197cf094457b078e76afaf272fca/0)

#### 自定义栅格图层

自定义栅格图层是指用户可以通过特定软件，将自定义的图像按照上文所述的方式切割为瓦片，并生成图片，然后按照瓦片坐标拼接形成地图的图层。常用于手绘地图、卫星图、地形图等。
腾讯地图JavaScript API提供ImageTileLayer用于加载自定义栅格图层，用户可以通过getTileUrl定义获取瓦片的方法，该方法的输入为x, y, z，返回String类型的瓦片地址：
**实例说明：**（注：以下示例不包含html部分）

```javascript
//设置中心点坐标
var center = new TMap.LatLng(26.870355,100.239704);
//初始化地图
var map = new TMap.Map('mapContainer', {
    center: center,
    zoom: 15,
    maxZoom:16
});
//初始化imageTileLayer
var imageTileLayer = new TMap.ImageTileLayer({
    getTileUrl: function (x, y, z) {
        //拼接瓦片URL
        var url='http://localhost/javascript_gl/sample/img/tilelayer/' + z + '/' + x + '_' + y +'.png' ;
        return url;
    },
    tileSize: 256,  //瓦片像素尺寸
    minZoom: 14,    //显示自定义瓦片的最小级别
    maxZoom: 16,    //显示自定义瓦片的最大级别
    visible: true,  //是否可见
    zIndex: 5000,   //层级高度（z轴）
    opacity: 0.95   //图层透明度：1不透明，0为全透明
    map: map,       //设置图层显示到哪个地图实例中
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glImagetilelayer/imageTileLayer)

效果截图（下图，丽江古城手绘效果为加截的自定义栅格图层，覆盖到了标准地图之上）：
![](http://p.qpic.cn/lbsconsole/0/b4a7e013139f73aa4a5fed09014d06a5/0)

### 1.13 个性化地图

您可以对地图的风格、颜色进行任意定制，可以设计符合您场景的、与产品UI一致的，属于您的专属地图。
个性化地图的使用分为三步：
(1)选择样式模板或在线设计 -> (2)绑定key和查看已绑定样式 -> (3)使用个性化地图
**第一步：选择样式模板或在线设计**
请进入[控制台](https://lbs.qq.com/dev/console/custom/mapStyle)，这里我们为您提供了多套精心设计的模板，您可以直接选用，也可以在此基础上进行自定义设计，打造属于您的独特风格。
选择模板
![](https://mapapi.qq.com/web/jsapi/guide/style/1.png)

![](https://mapapi.qq.com/web/jsapi/guide/style/2.png)

也可在模板下方点击创建新样式在线设计地图样式
![](https://mapapi.qq.com/web/jsapi/guide/style/3.png)

**第二步：绑定key和查看已绑定样式**
将您的地图样式和要在JavaScript API GL中使用的key进行[绑定](https://lbs.qq.com/dev/console/custom/setting)。
如下图
![](https://mapapi.qq.com/web/jsapi/guide/style/4.png)

在样式应用中找到对应的key可查看已绑定样式，如下图

![](https://mapapi.qq.com/web/jsapi/guide/style/5.png)

**第三步：使用个性化地图**
实例说明：（注：以下示例不包含html部分）

```javascript
function initMap() {
    var center = new TMap.LatLng(39.984120, 116.307484)
    var map = new TMap.Map(document.getElementById('container'), {
        center: center,
        zoom: 17.2,
        mapStyleId: 'style1' //设置样式ID
                            //（若使用未绑定的样式或无效ID，则会提示错误，并用地图默认样式显示）
    });
}
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glCustommap/customDark)

**注意事项：**
(1) [key绑定样式的操作界面](https://lbs.qq.com/dev/console/custom/setting)中，要求至少有一个样式存在，删除最后一个样式可以先添加另一个占位样式
![](https://mapapi.qq.com/web/jsapi/guide/style/6.png)

(2) 删除[某样式时](https://lbs.qq.com/dev/console/custom/mapStyle)，必须先将此样式与key进行[解绑](https://lbs.qq.com/dev/console/custom/apply)。
![](https://mapapi.qq.com/web/jsapi/guide/style/7.png)

### 1.14 地面叠加图层

#### 静态图贴地图层

静态图贴地图层，使您可以将静态图片覆盖在地图上，使其随地图的缩放级别而自适应缩放。Javascript API GL 提供了[TMap.ImageGroundLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#4)类，用于实现这一功能。例如可将静态图片覆盖在原先的道路及底面层上，如下图。

![imageGroundLayer](https://mapapi.qq.com/web/jsapi/jsapi-gl/assets/imageGroundLayer.png)

代码示例如下（本代码不含HTML部分）：

```javascript
var center = new TMap.LatLng(40.004187, 116.326809);
//初始化地图
var map = new TMap.Map("container", {
    zoom: 15, //设置地图缩放级别
    center: center //设置地图中心点坐标
});

var imageSW = new TMap.LatLng(39.992551, 116.315904);
var imageNE = new TMap.LatLng(40.013488, 116.336977);
var imageLatLngBounds = new TMap.LatLngBounds(imageSW, imageNE); // 根据拟覆盖范围的西南角与东北角新建LatLngBounds对象
var imageGroundLayer = new TMap.ImageGroundLayer({
    bounds: imageLatLngBounds,
    src: 'https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/bg.jpg', //拟覆盖图片的URL
    map: map
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glGroundLayer/imageGroundLayer)

#### 自定义贴地图层

自定义贴地图层，使您可以将HTML的`<canvas>`元素覆盖在地图上，使其随地图的缩放级别而自适应缩放。Javascript API GL 提供了[TMap.CanvasGroundLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#6)类，用于实现这一功能。例如可用canvas绘制一「雷达扫描」的效果图，覆盖在原先的道路及底面层上，如下图。

![canvasGroundLayer](https://mapapi.qq.com/web/jsapi/jsapi-gl/assets/canvasGroundLayer.png)

代码示例如下（本代码不含HTML部分）：

```javascript
var center = new TMap.LatLng(39.981871, 116.311118);
//初始化地图
var map = new TMap.Map("container", {
  zoom: 15, //设置地图缩放级别
  center: center, //设置地图中心点坐标
});
var canvas = document.getElementById('canvas'); // 在canvas中绘制图形

var imageSW = new TMap.LatLng(39.978978, 116.306097);
var imageNE = new TMap.LatLng(39.985061, 116.316397);
var canvasLatLngBounds = new TMap.LatLngBounds(imageSW, imageNE); // 根据拟覆盖范围的西南角与东北角新建LatLngBounds对象
var canvasGroundLayer = new TMap.CanvasGroundLayer({
  bounds: canvasLatLngBounds,
  canvas: canvas, // canvas节点
  map: map
})
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glGroundLayer/canvasGroundLayer)

### 1.15 GLTF 模型

#### GLTF 模型加载

本章介绍如何在地图之中加入 GLTF 模型。
[GLTFModel](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel)用于创建 GLTF 模型对象

模型工具以 Javascript API GL 的附加库的形式加载：
引入时须传入&libraries=model 参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3))

```html
<script
  charset="utf-8"
  src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&libraries=model"
></script>
```

![示例](https://mapapi.qq.com/web/lbs/static/lbs_cms/img/GLTFModel.png)

代码示例如下（本代码不含 HTML 部分）：

```javascript
var center = new TMap.LatLng(39.994104, 116.307503); // 设置中心点坐标
// 初始化地图
var map = new TMap.Map('container', {
  center: center,
  zoom: 19,
  pitch: 50,
  rotation: -20,
});
var model = new TMap.model.GLTFModel({
  url: 'https://mapapi.qq.com/web/visualization/demo-asset/airplane.glb',
  map: map,
  id: 'model',
  position: new TMap.LatLng(39.994104, 116.307503, 100), // 模型锚点所对应的经纬度坐标
  rotation: [0, -90, 0], // 模型XYZ三轴上的旋转角度
  scale: [20, 20, 30], // 模型在XYZ三轴上的缩放比例
});
// model资源加载完成回调
model.on('loaded', () => {
  console.log('模型加载成功');
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glModel/gltfLoad)

#### GLTF 模型沿线移动

模型沿线移动需要 Javascript API GL 的附加库的支持：
引入时须传入&libraries=geometry,model 参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3))

##### 需要注意model 附加库必须在 geometry 附加库之后引入

```html
<script
  charset="utf-8"
  src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&libraries=geometry,model"
></script>
```

![示例](https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/gltfMove.png)

代码示例如下（本代码不含 HTML 部分）：

```javascript
var map;
var center = new TMap.LatLng(39.98303045328632, 116.31203627649461); // 设置中心点坐标
var roation;
var path = [
  // 路径
  {
    lat: 39.984608,
    lng: 116.313765,
    height: 0,
  },
  {
    lat: 39.985155,
    lng: 116.313737,
    height: 0,
  },
  {
    lat: 39.985211,
    lng: 116.315639,
    height: 0,
  },
  {
    lat: 39.985241,
    lng: 116.31618300000001,
    height: 0,
  },
  {
    lat: 39.985009000000005,
    lng: 116.31623300000001,
    height: 0,
  },
  {
    lat: 39.98476000000001,
    lng: 116.31626500000002,
    height: 0,
  },
  {
    lat: 39.98424500000001,
    lng: 116.31638000000001,
    height: 0,
  },
  {
    lat: 39.98257900000001,
    lng: 116.31652600000001,
    height: 0,
  },
  {
    lat: 39.98261000000001,
    lng: 116.31593500000001,
    height: 0,
  },
  {
    lat: 39.98257800000001,
    lng: 116.31516200000002,
    height: 0,
  },
  {
    lat: 39.98254200000001,
    lng: 116.31358200000001,
    height: 0,
  },
  {
    lat: 39.98249300000001,
    lng: 116.31252200000002,
    height: 0,
  },
  {
    lat: 39.982441000000016,
    lng: 116.31104500000002,
    height: 0,
  },
  {
    lat: 39.982503000000015,
    lng: 116.30931600000002,
    height: 0,
  },
  {
    lat: 39.982503000000015,
    lng: 116.30871900000002,
    height: 0,
  },
  {
    lat: 39.98248700000001,
    lng: 116.30821500000002,
    height: 0,
  },
  {
    lat: 39.98240100000001,
    lng: 116.30811800000002,
    height: 0,
  },
  {
    lat: 39.98022500000001,
    lng: 116.30821900000002,
    height: 0,
  },
  {
    lat: 39.98012100000001,
    lng: 116.30821300000002,
    height: 0,
  },
  {
    lat: 39.98012400000001,
    lng: 116.30815100000002,
    height: 0,
  },
];
var MoveButton = document.querySelector('.beginMove'); // 开始移动按钮
var stopButton = document.querySelector('.stopMove'); // 结束移动按钮
var pauseButton = document.querySelector('.pauseMove'); // 暂停移动按钮
var resumeButton = document.querySelector('.resumeMove'); // 恢复移动按钮
var startPosition = new TMap.LatLng(39.984607811550845, 116.31375617987158); // 路线规划起点
var endPosition = new TMap.LatLng(39.980242331179504, 116.30780690393772); // 路线规划终点
// 初始化地图
map = new TMap.Map('container', {
  center: center,
  zoom: 17,
  pitch: 0,
});
new TMap.MultiMarker({
  // 创造MultiMarker显示起终点标记
  id: 'marker-layer',
  map: map,
  styles: {
    start: new TMap.MarkerStyle({
      width: 25,
      height: 35,
      anchor: { x: 16, y: 32 },
      src: 'https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/start.png',
    }),
    end: new TMap.MarkerStyle({
      width: 25,
      height: 35,
      anchor: { x: 16, y: 32 },
      src: 'https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/end.png',
    }),
  },
  geometries: [
    {
      id: 'start',
      styleId: 'start',
      position: startPosition,
    },
    {
      id: 'end',
      styleId: 'end',
      position: endPosition,
    },
  ],
});

// 创建 MultiPolyline显示路径折线
new TMap.MultiPolyline({
  id: 'polyline-layer',
  map: map,
  styles: {
    style_blue: new TMap.PolylineStyle({
      color: '#3777FF',
      width: 8,
      borderWidth: 5,
      borderColor: '#FFF',
      lineCap: 'round',
    }),
  },
  geometries: [
    {
      id: 'pl_1',
      styleId: 'style_blue',
      paths: path,
    },
  ],
});
// }
// 创建模型
// GLTFModel文档地址：https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel
var model = new TMap.model.GLTFModel({
  url: 'https://mapapi.qq.com/web/jsapi/jsapi-gl/assets/model/scene.gltf',
  map: map,
  id: 'model',
  position: startPosition, // 模型初始位置
  rotation: [0, 180, 0], // 模型XYZ三轴上的旋转角度
  scale: 1000, // 模型在XYZ三轴上的缩放比例
});
// // model资源加载完成回调
model.on('loaded', () => {
  console.log('模型加载成功');
  // 启用模型沿线移动演示
  MoveButton.disabled = false;
});
model.on('moving', function (e) {
  if (!e.passedPath) return;
  // geometry文档地址：https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry
  roation = TMap.geometry.computeHeading(
    // 计算两点之间的航向
    e.passedPath[e.passedPath.length - 2].position,
    e.passedPath[e.passedPath.length - 1].position
  );
  center = TMap.geometry.computeDestination(
    // 根据起点、朝向和距离计算终点
    e.passedPath[e.passedPath.length - 1].position,
    roation,
    60
  );
  map.easeTo(
    // 平滑过渡到指定状态
    {
      center: center,
      rotation: e.rotation[1] + 180,
      zoom: 20,
      pitch: 70,
    },
    {
      duration: 300,
    }
  );
});
function beginMove() {
  // 模型开始移动
  var paths = path.map((item) => {
    return {
      position: new TMap.LatLng(item.lat, item.lng),
    };
  });
  model.moveAlong({
    // 移动过程中每个节点的坐标
    path: paths,
    duration: 15000, // 完成移动所需的时间 单位毫秒
    degreeToNorth: 180, // 把模型正方向旋转至正北方向所需的角度 默认为0
  });
}

function stopMove() {
  // 结束模型移动
  model.stopMove();
}
function pauseMove() {
  // 暂停移动
  model.pauseMove();
}

function resumeMove() {
  // 恢复移动
  model.resumeMove();
}
MoveButton.addEventListener('click', beginMove);
stopButton.addEventListener('click', stopMove);
pauseButton.addEventListener('click', pauseMove);
resumeButton.addEventListener('click', resumeMove);
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glModel/gltfMoveAlong)

### 1.16 地图视角附加库

本章介绍地图视角附加库中的方法，提供以观察者视角操作地图的能力。详细内容请查看附加库[参考手册](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapView)，使用时须传入&libraries=view参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3))

```html
<script
  charset="utf-8"
  src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&libraries=view"
></script>
```

#### 适用场景

##### • 空中漫游

通过地图视角附加库中[getMapViewWhenLookFrom](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapView)方法指定观察者所在位置及三轴方向上的旋转角度，获取地图视角,如下示例

![示例](https://mapapi.qq.com/web/lbs/javascriptGL/guide/airRoam.gif)

代码示例：

```javascript
var center = new TMap.LatLng(40.04549968987281, 116.30132245232517); // 设置地图中心点
// 初始化地图
var map = new TMap.Map('container', {
  center: center,
  zoom: 17, // 地图缩放
});
var lookFromList = [
  {
    position: new TMap.LatLng(40.04549968987281, 116.30132245232517, 2000),
    rotation: [30, 0, 0], // 地图在水平面上的旋转角度
    percentage: 0, // 动画过程中该关键帧的百分比,
  },
  ...
];
var keyFrames = lookFromList.map((lookFrom) => {
  var position = lookFrom.position;
  var rotation = lookFrom.rotation;
  var percentage = lookFrom.percentage;
  // getMapViewWhenLookFrom指定观察者所在位置及三轴方向上的旋转角度。
  // position为观察者位置，需明确高度；rotation为XYZ三轴上的旋转角度，格式为[x, y, z]，默认为[0, 0, 0]。
  var keyFrame = map.getMapViewWhenLookFrom(position, rotation); // 指定观察者所在位置及三轴方向上的旋转角度
  keyFrame.percentage = percentage;
  return keyFrame;
});
map.startAnimation(keyFrames, {
  duration: 30 * 1000, // 动画周期时长
  loop: Infinity, // 动画周期循环次数，
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glCityView/glSkyView)

### 1.17 控件

#### 地图控件

本章介绍如何在地图上添加缩放、比例尺、3D罗盘控件等常用的基础控件，以及如何自定义控件样式。

![](http://p.qpic.cn/lbsconsole/0/fcb947a92f06ffb82b9ea67a1607b8e3/0)

#### 适用场景

##### • 添加基础控件

GL支持通过[addControl](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap)方法添加地图缩放、比例尺、3D罗盘控件三种控件

示例说明:

```js
function initMap() {
    var center = new TMap.LatLng(39.984104, 116.307503);
    //初始化地图
    map = new TMap.Map("container", {
      zoom: 12, //设置地图缩放级别
      center: center //设置地图中心点坐标
    });

    // 获取缩放控件实例
    control = map.getControl(TMap.constants.DEFAULT_CONTROL_ID.ZOOM);
  }
  // 把存储的缩放控件添加到地图上
  function addControl() {
    map.addControl(control);
  }
```

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapControl)

##### • 控件位置调整

GL支持通过[setPosition](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl)方法调整控件位置。方式为在几个固定槽位进行选择，如果多个控件选择一个位置，会按照顺序进行排列

![](http://p.qpic.cn/lbsconsole/0/42cb3d15f7748e3c229eae321bfeb693/0)

示例说明:

```js
function setPosition(position) {
    if (!control) {
      return;
    }
    switch (position) {
      case 'center':
        control.setPosition(TMap.constants.CONTROL_POSITION.CENTER);
        break;
      case 'bottomRight':
        control.setPosition(TMap.constants.CONTROL_POSITION.BOTTOM_RIGHT);
        break;
    }
 }
```

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapControl)

##### •自定义控件

GL支持通过[setClassName](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl)方法,通过给控件dom元素添加类名的方式实现自定义控件样式,如示例中将缩放控件改为灰色。

![](http://p.qpic.cn/lbsconsole/0/72be02c178ae22bbc788cf2c3ce756fd/0)

示例说明:

```html
<style>
.control .tmap-zoom-control { /*tmap-zoom-control为控件类名*/
  background-color: #F2F2F2;
}
</style>
<body>
  <div id="container"></div>
  <input type="button" id="btn-add-class" onclick="setClassName('control')" value="缩放控件背景变灰">
  <script>
    function initMap() {
        var center = new TMap.LatLng(39.984104, 116.307503);
        //初始化地图
        map = new TMap.Map("container", {
          zoom: 12, //设置地图缩放级别
          center: center, //设置地图中心点坐标
        });
        // 获取缩放控件实例
        control = map.getControl(TMap.constants.DEFAULT_CONTROL_ID.ZOOM);
      }
     // 为缩放控件添加class，控制样式
    function setClassName(name) {
        if (!control) {
          return;
        }
        control.setClassName(name);
      }
  </script>
</body>
```

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapControl)

### 1.18 几何计算附加库

本章介绍几何计算库中的方法，帮助开发者进行距离、夹角、面积的计算，求取外接矩形，判断点、线、面之间的关系。详细内容请查看附加库[参考手册](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry)

#### 计算传入路径的距离之和

当需要计算两个或多个地理坐标间的实际地面距离时,可以使用[computeDistance](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry)方法

![](http://p.qpic.cn/lbsconsole/0/a58f8a05e464e2a83a97d6bc49580355/0)

示例说明:

```js
 function initMap() {
    var center = new TMap.LatLng(40.02288398281758, 116.28905901239955); //设置中心点坐标
    //初始化地图
    map = new TMap.Map('container', {
      center: center,
      zoom: 14,
      mapStyleId:'style1'
    });
    var startPoint = new TMap.LatLng(40.040452, 116.273486);
    var endPoint= new TMap.LatLng(40.006540, 116.303695);
    var path = [startPoint , endPoint]
    // 计算路径的实际距离
    var distance = TMap.geometry.computeDistance(path);
  }
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glComputeLib/computeDistance)

#### 计算点到路径的最短距离

需要计算某一坐标点到线段的最短地面距离时,可以使用[computeDistanceToLine](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry)方法

![](http://p.qpic.cn/lbsconsole/0/209da6e05b60ad609b737c59ddd8f16f/0)

示例说明:

```js
 function initMap() {
    var center = new TMap.LatLng(40.02288398281758, 116.28905901239955); //设置中心点坐标
    //初始化地图
    map = new TMap.Map('container', {
      center: center,
      zoom: 14,
      mapStyleId: 'style1'
    });
    var startPoint = new TMap.LatLng(40.040452, 116.273486);
    var endPoint = new TMap.LatLng(40.006540, 116.303695);
    var pos= new TMap.LatLng(40.02971236454193, 116.25663142944768)
    var path = [startPoint , endPoint]
    // 计算点到路径的最短距离
    var distance = TMap.geometry.computeDistanceToLine(pos, path)
  }
```

#### 判断点是否在多边形内

当需要计算某一坐标点是否在多边形内部时,可以使用[isPointInPolygon](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry)方法

![](http://p.qpic.cn/lbsconsole/0/cebc243e93e6d8388ed6b1cec607e0b7/0)

示例说明:

```js
function initMap() {
    var center = new TMap.LatLng(40.040443786954235, 116.2736683713456); //设置中心点坐标
    //初始化地图
    map = new TMap.Map('container', {
      center: center,
      zoom: 18,
      mapStyleId: 'style1'
    });
    var pos= new TMap.LatLng(40.040452, 116.273486);
    var path = [
      new TMap.LatLng(40.041117253378246, 116.2722415837743),
      new TMap.LatLng(40.03942536171407, 116.2726277820093),
      new TMap.LatLng(40.03970460886076, 116.27483769345417),
      new TMap.LatLng(40.041404706498625, 116.27443003983899),
    ]
    // 判断点是否在多边形内
    var isIn = TMap.geometry.isPointInPolygon(pos, path)
  }
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glComputeLib/isPointInPolygon)

### 1.19 服务类库

#### 服务类附加库

Javascript API GL 服务类附加库是基于腾讯地图开放平台 [WebService API](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)封装的接口能力，在使用服务类附加库功能前，请先阅读 [WebService API](https://lbs.qq.com/service/webService/webServiceGuide/overview) 入门指南。
##### 使用限制

针对个人开发者和企业开发者，提供的服务调用量有差别，可参考[配额限制说明](https://lbs.qq.com/dev/console/quotaImprove)，如果您希望更大的配额，请注册腾讯地图开发者并付费购买所需的配额。
##### 使用步骤

1. 在[腾讯地图控制台](https://lbs.qq.com/dev/console/application/mine)的 key 管理页面，进入想要开启 服务类附加库功能的 key 设置页面，并勾选 WebServiceAPI 功能，配置可调用的域名。  
    ![示例](https://mapapi.qq.com/web/lbs/javascriptGL/guide/serviceConfigure.png)\  
2. 服务类功能以 Javascript API GL 的附加库的形式加载： 引入时须传入&libraries=service 参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3))

```javascript
<script
  charset='utf-8'
  src='https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&libraries=service'
></script>
```

##### 注意点

1. 如若返回的错误码在Javascript API GL文档中没有包含，可以参考WebService API文档中的[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status)

### 1.20 点/线/面(围栏)编辑绘制

#### 图形编辑器（GeometryEditor）

通过本工具可在 PC 端地图中以所见即所得的方式点实现绘制编辑多边形、圆形与折线，点击标注 marker 等操作，工具提供了灵活的 API 接口，可方便的将其集成到您的系统中。

绘图工具以 Javascript API GL 的附加库的形式加载：
引入时须传入&libraries=tools 参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3))

```javascript
<script src='https://map.qq.com/api/gljs?v=1.exp&key=YOUR_KEY&libraries=tools'></script>
```

[查看在线示例](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolDraw)

#### 多边形绘制、编辑

用于电子围栏、园区范围、服务范围的可视化编辑，提供邻近区域贴边吸附功能，操作简单不留缝隙，支持拆分与合并。

| Head | Head |
| --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/392571b6230f9122bf6bbe53be139c57/0) | ![](http://p.qpic.cn/lbsconsole/0/bc8a28bd1d5cb9c767f10f58d3b1ca5e/0) |
| 邻近多边形（围栏）贴边吸附 | 多边形（围栏）拆分 |
| [在线体验](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolDraw) | [在线体验](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolEditor) |

示例说明：

```html
<!--放置一个按钮，点击开始绘制-->
<button onclick="drawing_polygon()">点我绘制围栏</button>

<script type="text/javascript">
  var map, editor

  //调用本函数，激活编辑工具绘制状态，开始绘制
  function drawing_polygon(){
      editor.setActiveOverlay("polygon133");
      //参数中的"polygon133"即为要进行编辑的MultiPolygon的id（注意方代码有定义）
  }

  //程序入口
  function initMap() {
      // 初始化地图
      map = new TMap.Map("container", {
          zoom: 12, // 设置地图缩放级别
          center: new TMap.LatLng(39.984104, 116.307503) // 设置地图中心点坐标
      });

      // 初始化几何图形及编辑器
      editor = new TMap.tools.GeometryEditor({
          map, // 编辑器绑定的地图对象
          overlayList: [ // 可编辑图层
              {
                  //GeometryEditor 以 MultiPolygon（可以理解为多边形图层）激活进行编辑
                  id: 'polygon133'
                  overlay: new TMap.MultiPolygon({
                      map
                  }),
              }
          ],
          actionMode: TMap.tools.constants.EDITOR_ACTION.DRAW, //编辑器的工作模式
          snappable: true // 开启邻近吸附
      });

      // 监听绘制结束事件，获取绘制几何图形
      editor.on('draw_complete', (geometry) => {
          console.log(geometry);
      });
  }
</script>
```

[在线体验](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolDraw)

| Head | Head |
| --- | --- |
| **点、线绘制** | **多边形绘制** |
| ![](http://p.qpic.cn/lbsconsole/0/c9550c4dacd80e2d32a8492e84b18c7f/0) | ![](https://mapapi.qq.com/web/lbs/static/lbs_cms/img/Polygon.gif) |
| [在线体验](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolDraw) | [在线体验](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolDraw) |

#### 编辑器接口调用

现在编辑器可以通过 select 方法和 stop 方法实现图形的点选功能和停止绘制或编辑的效果

示例说明：

```html
<script type="text/javascript">
  editor = new TMap.tools.GeometryEditor({
    map, // 编辑器绑定的地图对象
    overlayList: [
      // 可编辑图层
      {
        overlay: new TMap.MultiPolygon({
          map,
          styles: {
            highlight: new TMap.PolygonStyle({
              color: 'rgba(255, 255, 0, 0.6)',
            }),
          },
          geometries: [
            {
              id: 'polygon1',
              paths: simplePath,
            },
          ],
        }),
        id: 'polygon',
        selectedStyleId: 'highlight',
      },
    ],
    actionMode: TMap.tools.constants.EDITOR_ACTION.INTERACT, // 编辑器的工作模式
    activeOverlayId: 'polygon', // 激活图层
    selectable: true, // 开启点选功能
    snappable: true, // 开启吸附
  });
  editor.select(['polygon1']); // 选中属于激活状态的图层内的几何图形
  editor.stop(); // 停止编辑
</script>
```

#### 编辑器支持自定义样式

开发者可通过[iconInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#EditorIconInfo)配置参数替换编辑器中默认 icon 效果

![](http://p.qpic.cn/lbsconsole/0/aa77b144ac51590bb53ed6f7027ae41d/0)

示例说明：

```html
<script type="text/javascript">
  editor = new TMap.tools.GeometryEditor({
    map, // 编辑器绑定的地图对象
    overlayList: [
      // 可编辑图层
      {
        overlay: new TMap.MultiPolygon({
          map,
          styles: {
            highlight: new TMap.PolygonStyle({
              color: 'rgba(255, 255, 0, 0.6)',
            }),
          },
          geometries: [
            {
              paths: simplePath,
            },
          ],
        }),
        id: 'polygon',
        selectedStyleId: 'highlight',
      },
    ],
    actionMode: TMap.tools.constants.EDITOR_ACTION.INTERACT, // 编辑器的工作模式
    activeOverlayId: 'polygon', // 激活图层
    selectable: true, // 开启点选功能
    snappable: true, // 开启吸附
    iconInfo: {
      // 编辑器的icon样式
      virtual: {
        // 改变虚点icon的样式
        src: '../img/point1.png', // 编辑点图片url或base64地址，若为url地址图片一定要在服务器端配置允许跨域
        width: 20, // 图片的宽度，默认为10px
        height: 20, // 图片的高度，默认为10px
        anchor: {
          // 图片的锚点位置，对象字面量{x:Number, y:Number}形式，在地图各种操作中，锚点的位置与标注位置点是永远对应的；若没有锚点默认为{ x: width / 2, y: height / 2 }；锚点以图片左上角点为原点
          x: 10,
          y: 10,
        },
      },
      actual: {
        // 改变实点icon的样式
        src: '../img/point2.png',
        width: 20,
        height: 20,
        anchor: {
          x: 10,
          y: 10,
        },
      },
    },
  });
</script>
```

### 1.21 距离/面积测量工具

#### 距离测量工具

---

##### 产品介绍

很多基于地图的管理工具、平台，常有用鼠标在图中点击画线测量距离的需求，现 JavascriptAPI GL 已为您提供：\
1.支持接口方式调用，可与您的平台无缝结合；\
2.支持多段测量方式。
图示：
![示例](http://p.qpic.cn/lbsconsole/0/8a999d35cbb4d6e8b44cdd05e9d54a6e/0)

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolMeasure)

---

#### 使用说明

**加载距离测量工具 API**
该工具是以 Javascript API GL 的附加库的形式加载，请确保：
引入时须传入&libraries=tools 参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3)）

```javascript
<script src='https://map.qq.com/api/gljs?v=1.exp&key=YOUR_KEY&libraries=tools'></script>
```

**示例（html 部分）：**
界面中放置一个按钮，点击解发 onclick 事件，调用 measure()开始绘图
（示例代码为了尽量完整，实际应用中使用什么方法触发测量取决于您对产品的定义）

```html
<button onclick="measure()" id="measure" class="inactive">点击这里开始测量</button>
```

**示例（Javascript）：**

```javascript
var map, measureTool;
function initMap() {
  // 初始化地图
  map = new TMap.Map('container', {
    zoom: 12, // 设置地图缩放级别
    center: new TMap.LatLng(39.984104, 116.307503), // 设置地图中心点坐标
  });
  // 创建测量工具
  measureTool = new TMap.tools.MeasureTool({
    map: map,
  });
}
function measure() {
  document.getElementById('measure').innerText = '点击这里测量结束';
  measureTool.measureDistance().then((res) => {
    //测量结束，将结果显示到页中
    alert('测量结果为：' + res.totalDistance + '米');
    document.getElementById('measure').innerText = '点击这里开始测量';
  });
}
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolMeasure)

---

#### 面积测量工具

---

##### 使用说明

多边形面积测量工具。该工具是以 Javascript API GL 的附加库的形式加载，请确保：
引入时须传入&libraries=tools 参数（查看：[Javascript API GL 加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#5)）

![示例](https://mapapi.qq.com/web/lbs/static/lbs_cms/img/measuringTool.jpg)

###### 示例（html 部分）：

```javascript
<button onclick='measure()' id='area'>
  点击这里开始面积测量
</button>
```

###### 示例（Javascript）：

```javascript
var map, measureTool;
function initMap() {
  // 初始化地图
  map = new TMap.Map('container', {
    zoom: 12, // 设置地图缩放级别
    center: new TMap.LatLng(39.984104, 116.307503), // 设置地图中心点坐标
  });
  // 创建测量工具
  measureTool = new TMap.tools.MeasureTool({
    map: map,
  });
}
function measure() {
  document.getElementById('area').innerText = '点击这里测量结束';
  measureTool.measureArea().then((res) => {
    //测量结束，结果将显示在地图中
    document.getElementById('area').innerText = '点击这里开始测量';
  });
}
```

[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolMeasure)

### 1.22 支持代理服务转发方式接入key

为防止key于前端中暴露，增强安全性，GL提供代理服务转发方案，以在前端完全隐藏您的key，不被他人所盗用。

操作并不复杂，只需您有自己的服务器，将申请的key存储在服务器端，于服务器端中配置 JS API 中与key相关的请求 URL，前端再稍做设置即可完成此套防泄露措施。操作流程如下：

#### 1.服务器配置代理

此处以Nginx反向代理为例，分别对与key相关的请求进行代理服务的配置。配置参考如下（您需要将「XXXX-XXXX-XXXX-XXXX-XXXX-XXXX」替换为您申请的key）：

```
server {
      listen 8080;           # 端口设置，可根据实际端口调整
      server_name 127.0.0.1; # server_name 您的服务器ip、域名，可根据实际情况添加或修改
	
    location /_TMapService { 
        set $args "$args&key=XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"; # 此处填写您的key
        proxy_pass https://pr.map.qq.com/pingd?appid=jsapi_v3;
    }

    location /_TMapService/checkKey {
        set $args "$args&key=XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"; # 此处填写您的key
        proxy_pass https://apikey.map.qq.com/mkey/index.php/mkey/check;
    }

    location /_TMapService/oversea {
        set $args "$args&apikey=XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"; # 此处填写您的key
        proxy_pass https://overseactrl.map.qq.com;
    }

    location /_TMapService/service {
        set $args "$args&key=XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"; # 此处填写您的key
        proxy_pass https://apis.map.qq.com/ws;
    }
}
```

#### 2.前端配置代理服务器地址

于前端页面代码中配置您的服务器地址，写法参考如下：

```
<!-- 配置您的代理服务器地址（该部分需要写在JS API引入之前） -->
<script type="text/javascript">
    window._TMapSecurityConfig = {
      serviceHost: "您代理服务器的域名或地址/_TMapService",
      // 例如 ：serviceHost:'http://127.0.0.1:8080/_TMapService',
    };
</script>
<!-- 引入JS API, 链接中不带'&key=XXXX-XXXX-XXXX-XXXX'的参数 -->
<script src="https://map.qq.com/api/gljs?v=1.exp"></script>
```

**至此，前端请求API的链接及API文件中将不会带有key；网络监控中请求服务链接也不再包含带有key参数字段。key做到从前端完全隐藏，达到防止泄露的目的。**

### 1.23 概述

#### 地图

- [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) API中的核心类，用于创建地图实例。
- [MapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#2) 地图配置参数，通过这个参数来控制初始化地图的中心点、缩放级别、俯仰角度等。
- [MapRenderOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#10) 地图渲染配置参数属性。
- [SkyOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#SkyOptions) 地图天空背景配置参数属性。
- [FogOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#fogOptions) 地图雾化配置参数属性。
- [FitBoundsOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#3) 地图自适应地理范围配置参数，可控制边距以及限制缩放等级。
- [AnimationOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#animationOptions) 地图动画参数。
- [AnimationEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#animationEvent) 地图动画事件回调参数规范。
- [MapKeyFrame](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#mapKeyFrame) 地图动画关键帧对象。
- [HighlightOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#highlightOptions) 地图高亮区域设置。
- [ClipOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#ClipOptions) 地图掩膜区域设置。
- [EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4) 地图缓动变化配置参数，可控制动画时长等。
- [VectorBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#5) VectorBaseMap 对象规范。
- [SatelliteBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#6) SatelliteBaseMap 对象规范。
- [TrafficBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#7) TrafficBaseMap 对象规范。
- [TMap.constants.MAP_ZOOM_TYPE](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#8) 地图缩放焦点常量。
- [TMap.constants.LAYER_LEVEL](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#9) 图层渲染层级常量。
- [TMap.constants. IMAGE_DISPLAY](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#IMAGE_DISPLAY) 图片呈现方式常量。  
    
#### 点标记

- [MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1) 表示地图上的多个标注点，可自定义标注的图标。
- [MultiMarkerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#2) MultiMarker的配置参数。
- [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#3) 图层碰撞配置参数。
- [MarkerStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#4) 应用于Marker图层的样式类型。
- [MarkerStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#5) MarkerStyle配置参数。
- [PointGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6) 点图形数据。
- [MoveAlongParam](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#8) moveAlong方法的参数对象。
- [MarkerMovingEventItem](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#9) 点标记沿线移动时返回的信息。
- [MarkerAnimation](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#11) 点标记入离场动画配置参数。
- [MarkerAnimationParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#12) 点标记动画配置参数。
- [LabelWrapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#13) 点标记文本换行配置参数。  
    
#### 矢量图形

- [MultiPolyline](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1) 表示地图上的多个折线，可以自定义每个折线的样式。
- [MultiPolylineOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#2) MultiPolyline配置参数。
- [PolylineStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#4) 表示应用于折线图层的样式类型。
- [ArrowOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#5) 折线上箭头配置参数。
- [PolylineGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6) 折线数据。
- [MultiPolygon](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#7) 表示地图上的多个多边形，可以自定义每个多边形的样式。
- [MultiPolygonOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#8) MultiPolygon配置参数。
- [PolygonStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#10) 表示应用于多边形图层的样式类型。
- [ExtrudablePolygonStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#11) 表示应用于有立体拉伸需求的多边形的样式类型。
- [PolygonGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) 多边形数据。
- [MultiRectangle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangle) 表示地图上的多个矩形，可以自定义每个矩形的样式。
- [MultiRectangleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangleOptions) MultiRectangle配置参数。
- [RectangleStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleStyle) 表示应用于矩形图层的样式类型。
- [RectangleStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleStyleOptions) RectangleStyle配置参数。
- [RectangleGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry) 多矩形数据。
- [MultiCircle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#13) 表示地图上的多个圆形，可以自定义每个圆形的样式。
- [MultiCircleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#14) MultiCircle配置参数。
- [CircleGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16) 多圆数据。
- [CircleStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#17) 表示应用于圆图层的样式类型。
- [CircleStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#18) CircleStyle配置参数。
- [MultiEllipse](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipse) 表示地图上的多个椭圆，可以自定义每个椭圆的样式。
- [MultiEllipseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipseOptions) MultiEllipse配置参数。
- [EllipseStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseStyle) 表示应用于椭圆图层的样式类型。
- [EllipseStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseStyleOptions) EllipseStyle配置参数。
- [EllipseGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry) 多椭圆数据。  
    
#### 文本标记

- [MultiLabel](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#1) 表示地图上的多个文本标注，可以自定义每个文本标注的样式。
- [MultiLabelOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#2) MultiLabel配置参数。
- [LabelStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#4) 表示应用于多标注图层的样式类型。
- [LabelGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5) 文本数据。
- [LabelWrapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#6) 文本换行配置参数。
- [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#7) 图层碰撞配置参数。  
    
#### DOM覆盖物

- [DOMOverlay](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#1) DOM覆盖物抽象类，用户可以此作为基类实现自定义的DOM覆盖物类。
- [DOMOverlayOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#2) 自定义DOM覆盖物配置参数。
- [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#3) 图层碰撞配置参数。  
    
#### 信息窗体

- [InfoWindow](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocInfo#1) 用于创建信息窗覆盖物。
- [InfoWindowOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocInfo#2) 信息窗配置参数。  
    
#### 点聚合

- [MarkerCluster](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#1) 点聚合，可以对地图上的点进行聚合。
- [MarkerClusterOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#2) MarkerCluster配置参数。
- [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#4)  
    碰撞配置参数。  
    
#### 控件

- [Control](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#1) 控件的基类，控件的方法及常量说明。
- [ZoomControl](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#zoomControl) 控件的基类，控件的方法及常量说明。
- [TMap.constants.CONTROL_POSITION](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#2) 控件位置常量说明。
- [TMap.constants.DEFAULT_CONTROL_ID](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#3) 默认控件常量说明。  
    
#### 自定义图层

- [ImageTileLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#1) 用于创建自定义栅格瓦片图层。
- [ImageTileLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#2) 配置参数。
- [CustomLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#3) 个性化图层配置参数。
- [WMSLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMSLayer) 创建基于OGC标准的WMS地图服务的图层类，仅支持EPSG3857坐标系统的WMS图层。
- [WMSLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMSLayerOptions) WMSLayer配置参数。
- [WMSParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMSParams) WMSParams 对象规范
- [WMTSLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMTSLayer) 创建基于OGC标准的WMTS地图服务的图层类，仅支持EPSG3857坐标系统的WMTS图层。
- [WMTSLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMTSLayerOptions) WMTSLayer配置参数。
- [WMTSParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMTSParams) WMTSParams 对象规范
- [ImageGroundLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#4) 用于创建自定义图片图层，图片会随着地图缩放而缩放。
- [ImageGroundLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#5) ImageGroundLayer配置参数。
- [CanvasGroundLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#6) 用于创建自定义图片图层，图片会随着地图缩放而缩放。
- [CanvasGroundLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#7) CanvasGroundLayer配置参数。
- [MaskLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#8) 用于创建遮罩图层。
- [MaskLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#9) MaskLayer配置参数。
- [MaskGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#10) 单个遮罩区域数据。
- [GLCustomLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#11) 用于创建自定义GL图层，可配合threejs实现自定义覆盖物效果。
- [GLCustomLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#12) GLCustomLayer配置参数。  
    
#### 事件

- [MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) 地图事件返回参数规范。
- [POIInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#2) 地图事件返回参数中的poi信息。
- [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) 几何覆盖物事件返回参数规范。  
    
#### 基础类

- [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) 用于创建经纬度坐标实例。
- [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) 描述一个矩形的地理坐标范围。
- [Point](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#3) 用于创建二维坐标点。
- [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) 用于创建渐变色实例。
- [GradientColorOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#5) GradientColor 配置参数。  
    
#### 室内图

- [IndoorManager](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#1) 室内建筑物管理器，用于控制室内地图的加载显示，不可实例化，只能从Map中获取。
- [IndoorBuilding](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2) 代表室内建筑实例，不可被实例化，只能通过IndoorManager获取。
- [IndoorBuildingInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#3) 室内建筑相关信息。
- [FloorInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#4) 室内建筑楼层相关信息。  
    
#### 附加库：地图工具

- [GeometryEditor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#1) 几何图形编辑器。
- [GeometryEditorOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#3) 几何编辑器配置参数对象规范。
- [EditableOverlay](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#4) 可编辑几何图层对象规范。
- [TMap.tools.constants.EDITOR_ACTION](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#2) 编辑器操作模式常量。
- [EditorIconInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#EditorIconInfo) 编辑器所包含的icon信息对象。
- [IconStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#IconStyle) 编辑器icon的样式对象，可以设置src、宽高等属性。
- [EditingEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#EditingEvent) 编辑器所包含的icon信息对象。
- [DrawErrorMessage](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#9) 编辑器绘制失败错误信息。
- [AdjustErrorMessage](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#AdjustErrorMessage) 编辑器编辑失败错误信息。
- [MeasureTool](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#5) 测量工具用于地图测量，继承自Tool抽象类。
- [MeasureToolOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#6) 测量工具用于地图测量，继承自Tool抽象类。
- [DistanceMeasurementInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#7) 距离测量结果对象规范
- [AreaMeasurementInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#8) 面积测量结果对象规范  
    
#### 附加库：几何计算库

- [geometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry) 进行距离、夹角、面积的计算，求取外接矩形，判断点、线、面之间的关系。  
    
#### 附加库：服务类库

- [Search](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#1) 地点搜索
- [Suggestion](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#10) 关键词输入提示
- [Geocoder](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#13) 正逆地址解析
- [Driving](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#19) 路线规划
- [District](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#31) 行政区划
- [IPLocation](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#35) IP定位  
    
#### 附加库：地图视角附加库

- [Map 扩展方法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapView) 提供以观察者视角操作地图的能力  
    
#### 附加库：模型库

- [GLTFModel](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#1) 用于创建GLTF模型对象，叠加在地图上进行显示。
- [ModelOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#2) 创建模型对象的配置参数。
- [ModelMoveAlongParam](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#6) 模型沿线移动配置参数。
- [PathPoint](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#pathpoint) 模型沿线移动路径节点配置参数。
- [ModelLoadEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#loadevent) 模型对象的加载事件返回对象。
- [ModelMouseEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#mouseEvent) 模型对象的鼠标事件返回对象。
- [AnimationOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#animation) 模型动画参数。
- [GLTFKeyFrame](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#gltfkeyframe) GLTF模型关键帧对象。
- [Tileset3D](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Tileset3D) Tileset3D用于创建3DTiles模型对象，叠加在地图上进行显示。
- [Tileset3DOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Tileset3DOptions) 创建 3DTiles 模型对象的配置参数。
- [Tileset3DMouseEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Tileset3DMouseEvent) Tileset3D 单体模型鼠标事件返回对象。
- [Marker3D](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3D) Marker3D用于创建表示地图上3D样式的标注点。
- [Marker3DOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DOptions) 创建 3DMarker 对象的配置参数。
- [Marker3DStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyle) Marker3DStyle 应用于Marker3D图层的样式类型。
- [Marker3DStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyleOptions) Marker3DStyle配置参数。
- [Marker3DGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry) Marker3D点图形数据。

#### 附加库：天气图层

- [WeatherLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer) 用于创建天气图层 ，用户传入对应瓦片key、tileUrl、 time和天气图类型，即可生成对应的气象图效果，当前支持云图、温度图、低云图三种类型。
- [weatherLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#1) 天气图层配置参数。
- [WeatherLayerEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#2) 天气图层事件返回参数规范。
- [TMap.weather.constants.WEATHER_TYPE](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#3) 天气图层类型常量。  
    
#### 附加库：矢量数据图层

- [GeoJSONLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glVectorDataLayer#GeoJSONLayer) 用于解析、加载GeoJSON格式的数据
- [GeoJSONLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glVectorDataLayer#GeoJSONLayerOptions) GeoJSONLayer配置参数。
- [MVTLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glVectorDataLayer#MVTLayer) 用于创建符合mapbox-vector-tile标准的图层对象，叠加在地图上进行显示。
- [MVTLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glVectorDataLayer#MVTLayerOptions) MVTLayer配置参数。  
    
#### 环境检测

- [Brower](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocBrowser) 用于环境检测

### 1.24 地图

#### Map

---

API中的核心类，用于创建地图实例。

| 创建Map类的语法 | 参数 |
| --- | --- |
| new TMap.Map(domId, options); | domId : {string}<br>(必填) 地图DOM容器的id，创建地图需要在页面中创建一个空div元素，传入该div元素的id<br>options : {MapOptions}<br>地图参数，对象规范详见 [MapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#2) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setCenter(center:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | this | 设置地图中心点。 |
| setZoom(zoom:Number) | this | 设置地图缩放级别。 |
| setRotation(rotation:Number) | this | 设置地图水平面上的旋转角度。 |
| setPitch(pitch:Number) | this | 设置地图俯仰角。 |
| setScale(scale:Number) | this | 设置地图显示比例。 |
| setOffset(offset: Object) | this | 设置地图与容器偏移量，Object的格式为{x:Number, y:Number}，x方向向右偏移为正值，y方向向下偏移为正值；**中心点偏移功能不支持与MVTLayer共同使用**。 |
| setCursorStyle(style:String) | this | 设置地图鼠标样式，需要符合css cursor规范 |
| setDraggable(draggable:Boolean) | this | 设置地图是否支持拖拽。 |
| setScrollable(scrollable:Boolean) | this | 设置地图是否支持滚轮缩放。 |
| setMaxZoom(maxZoom:Number) | this | 设置地图最大缩放级别，支持3～20。 |
| setMinZoom(minZoom:Number) | this | 设置地图最小缩放级别，支持3～20。 |
| setPitchable(pitchable:Boolean) | this | 设置地图是否支持改变俯仰角度。在2D视图下，此方法无效。 |
| setRotatable(rotatable:Boolean) | this | 设置地图是否支持改变旋转角度。在2D视图下，此方法无效。 |
| setTouchZoomable(touchZoomable:Boolean) | this | 设置地图是否支持手势缩放。 |
| setDoubleClickZoom(doubleClickZoom: Boolean) | this | 设置地图是否支持双击缩放。 |
| setBoundary(boundary:[LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2)) | this | 设置地图限制边界，拖拽、缩放等操作无法将地图移动至边界外。 |
| setSkyOptions(options: [SkyOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#SkyOptions) ) | this | 设置地图天空背景 |
| setViewMode(viewMode: String) | this | 设置地图视图模式。 |
| setBaseMap(baseMap:BaseMap I BaseMap[]) | this | 动态设置地图底图，BaseMap目前支持矢量底图（[VectorBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#5)）、卫星底图（[SatelliteBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#6)）、路况底图（[TrafficBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#7)），可以使用数组形式实现多种底图叠加。 |
| setMapStyleId(mapStyleId: String) | this | 动态设置个性化地图样式。支持内置主题 DEFAULT（默认）/ DARK（深色）/ LIGHT（极简浅色）/ GAME（游戏风），与 key 无关、无需控制台配置，直接生效；也支持控制台创建并绑定到该 key 的自定义样式 styleN。取值规则同 mapStyleId 参数。 |
| panTo(latLng:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), opts:[EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4)) | this | 将地图中心平滑移动到指定的经纬度坐标。 |
| zoomTo(zoom:Number, opts:[EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4)) | this | 平滑缩放到指定级别。 |
| rotateTo(rotation:Number, opts:[EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4) | this | 平滑旋转到指定角度。 |
| pitchTo(pitch:Number, opts:[EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4)) | this | 平滑变化到指定俯仰角度。 |
| easeTo(mapStatus:Object, opts:[EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4)) | this | 平滑过渡到指定状态，mapStatus为key-value格式，可以设定center、zoom、rotation、pitch。 |
| fitBounds(bounds:[LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2),options:[FitBoundsOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#3)) | this | 根据指定的地理范围调整地图视野。 |
| getCenter() | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取地图中心。 |
| getZoom() | Number | 获取地图缩放级别。 |
| getRotation() | Number | 获取地图水平面上的旋转角度。 |
| getPitch() | Number | 获取地图俯仰角度。 |
| getBounds() | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 返回当前地图的视野范围，该视野范围实际会大于等于地图的可视区域范围，尤其是当地图发生旋转和俯仰变化时，得到的是一个当前视野范围的最小外包矩形。 |
| getScale() | Number | 获取地图显示比例。 |
| getOffset() | Object | 获取地图与容器的偏移量Object的格式为 {x:Number, y:Number}，x方向向右偏移为正值，y方向向下偏移为正值。 |
| getCursorStyle() | String | 获取地图鼠标样式 |
| getDraggable() | Boolean | 获取地图是否支持拖拽。 |
| getScrollable() | Boolean | 获取地图是否支持滚轮缩放。 |
| getTouchZoomable() | Boolean | 获取地图是否支持手势缩放。 |
| getDoubleClickZoom() | Boolean | 获取地图是否支持双击缩放。 |
| getBoundary() | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 获取地图限制边界。 |
| addControl(control:[Control](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#1)) | this | 添加控件到地图,传入控件对象。 |
| removeControl(id: String) | this | 从地图容器移出控件,默认控件的id列表参考 [DEFAULT_CONTROL_ID](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#3) |
| getControl(id: String) | [Control](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#1) | 根据控件id获取对应的控件对象,默认控件的id列表参考 [DEFAULT_CONTROL_ID](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#3)。 |
| getViewMode() | String | 获取地图视图模式。 |
| getBaseMap() | BaseMap I BaseMap[] | 获取当前的底图类型。 |
| getIndoorManager() | [IndoorManager](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#1) | 获取室内地图管理器。 |
| destroy() |  | 销毁地图。 |
| projectToContainer(latLng: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | [Point](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#3) | 经纬度坐标转换为容器像素坐标，容器像素坐标系以地图容器左上角点为原点。 |
| unprojectFromContainer(pixel: [Point](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#3)) | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 容器像素坐标转换为经纬度坐标。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |
| once(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中，一次性监听，listener执行一次后自动移除监听器 |
| moveLayer(layerId: String, level: [LAYER_LEVEL](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#9)) | this | 修改图层层级顺序，根据输入 LAYER_LEVEL 常量调整 layerId 对应图层的渲染层级 ，其中layerId可以通过图层getId方法获取。注： 设置ZIndex 可调整同一大类层级下的不同图层顺序，此方法则是调整目标图层的大类层级。 |
| startAnimation(keyFrames:[MapKeyFrame[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#mapKeyFrame), opts: [AnimationOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#animationOptions)) | none | 开始动画，通过`keyFrames`定义关键帧 ，[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glCityView/glAroundView) |
| stopAnimation() | none | 停止动画，停止后无法通过`resumeAnimation`恢复 |
| pauseAnimation() | none | 暂停动画 |
| resumeAnimation() | none | 恢复动画 |
| enableAreaHighlight(opts: [highlightOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#highlightOptions)) | this | 启用地图区域高亮功能， [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/glRegionHighlight) |
| disableAreaHighlight() | this | 禁用地图区域高亮功能 |
| enableAreaClip(opts: [ClipOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#ClipOptions)) | this | 启用地图区域掩膜功能 |
| disableAreaClip() | this | 停用地图区域掩膜功能 |
| getOverseaMapStyle() | String，取值’auto’ \| ‘day’ \| ‘night’ | 获取当前设置的海外图样式模式(key需要有海外图权限) |
| setOverseaMapStyle(mode: String) | this | 设置海外图白天/夜晚样式模式，mode取值’auto’ \| ‘day’ \| ‘night’ (key需要有海外图权限) |

**事件：**
监听事件通过on、off方法绑定与解绑。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapPosition)

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| idle | none | 地图进入空闲状态时触发。 |
| tilesloaded | none | 当地图容器中可见的瓦片加载完后会触发此事件。 |
| click | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 鼠标左键单击地图时触发，移动与桌面web都触发。 |
| rightclick | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 鼠标右键单击地图时触发，只在桌面浏览器触发。 |
| dblclick | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 鼠标左键双击地图时触发，移动与桌面web都触发。 |
| mousedown | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 鼠标在地图区域中按下时触发，只在桌面浏览器中触发。 |
| mouseup | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 鼠标在地图区域中按下又弹起时触发，只在桌面浏览器中触发。 |
| mousemove | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 鼠标在地图上移动时触发，只在桌面浏览器中触发。 |
| touchstart | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 在地图区域触摸开始时触发，只在移动浏览器中触发。 |
| touchmove | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 在地图区域触摸移动时触发，只在移动浏览器中触发。 |
| touchend | evt:[MapEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#1) | 在地图区域触摸结束时触发，只在移动浏览器中触发。 |
| dragstart | none | 地图开始发生拖拽交互时触发。 |
| drag | none | 地图发生拖拽交互时触发，拖拽交互可能产生pan，rotate, picth事件。 |
| dragend | none | 地图拖拽交互结束时触发。 |
| panstart | none | 地图开始平移时触发。 |
| pan | none | 地图移动时触发。 |
| panend | none | 地图平移结束时触发。 |
| rotatestart | none | 地图开始旋转时触发。 |
| rotate | none | 地图旋转时触发。 |
| rotateend | none | 地图旋转结束时触发。 |
| pitchstart | none | 地图开始发生俯仰角变化时触发。 |
| pitch | none | 地图俯仰角变化时触发。 |
| pitchend | none | 地图俯仰角变化结束时触发。 |
| zoom | none | 地图缩放时触发。 |
| resize | none | 地图容器大小发生变化时触发。 |
| center_changed | none | 当地图中心点变化时会触发此事件。 |
| bounds_changed | none | 当可视区域范围更改时会触发此事件。 |
| scale_changed | none | 地图显示比例变化时触发此事件。 |
| control_added | none | 给map添加控件的时候触发此事件。 |
| control_removed | none | 从map移出控件的时候触发此事件。 |
| animation_playing | [AnimationEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#animationEvent) | 动画进行中 |
| animation_looped | Number | 动画进入下一循环，返回循环序号 |
| animation_ended | none | 动画结束 |
| animation_stopped | none | 动画停止 |
| context_lost |  | 地图渲染上下文丢失时触发此事件；地图渲染依赖浏览器硬件加速(GPU)，浏览器对硬件加速的使用存在限制，当整个浏览器使用硬件加速的元素过多时，未防止整个GPU崩溃导致设备黑屏，浏览器会自动会将之前元素使用的硬件资源回收，导致该元素无法继续渲染（浏览器丢车保帅的策略）；当触发此事件时，需要检查业务代码是否使用了过多的硬件加速资源（如创建太多**`WebGLRenderingContext`** 、 **`WebGL2RenderingContext`** 、 **`GPUCanvasContext`** ） |
| destroyed |  | 地图被完全销毁时触发此事件 |

**示例1：**
本示例中，介绍如何在div容器中创建地图

```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>简单地图</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <script charset="utf-8" src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"></script>
    <style type="text/css">
        html,
        body {
            height: 100%;
            margin: 0px;
            padding: 0px
        }
        #container {
            width: 100%;
            height: 100%
        }
    </style>
</head>
 
<body onload="initMap()">
    <div id="container"></div>
    <script type="text/javascript">
    function initMap() {
        var container = document.getElementById("container");
        var center = new TMap.LatLng(39.984104, 116.307503);
        //初始化地图
        var map = new TMap.Map(container, {
            rotation: 20,//设置地图旋转角度
            pitch:30, //设置俯仰角度（0~45）
            zoom:12,//设置地图缩放级别
            center: center//设置地图中心点坐标
        });
    }
    </script>
</body>
</html>
```

[新窗口打开](https://lbs.qq.com/webDemoCenter/glAPI/glMap/createMap) [在线试一试](https://lbs.qq.com/webDemoCenter/glAPI/glMap/createMap)

**示例2：**
本示例中，介绍如何异步加载api展现地图

```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <title>异步加载地图</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <style type="text/css">
        html,
        body {
            height: 100%;
            margin: 0px;
            padding: 0px
        }
        #container {
            width: 100%;
            height: 100%
        }
    </style>
</head>
 
<body>
    <div id="container"></div>
    <script>
    function initMap() {
        var map = new TMap.Map("container", {
            pitch:45,
            zoom:12,
            center: new TMap.LatLng(39.984104, 116.307503)
        });
    }
    function loadScript() {
        //创建script标签，并设置src属性添加到body中
        var script = document.createElement("script");
        script.type = "text/javascript";
        script.src = "https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&callback=initMap";
        document.body.appendChild(script);
    }
    window.onload = loadScript;
    </script>
</body>
</html>
```

[新窗口打开](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapAsync) [在线试一试](https://lbs.qq.com/webDemoCenter/glAPI/glMap/mapAsync)

#### MapOptions

---

地图配置参数，通过这个参数来控制初始化地图的中心点、缩放级别、俯仰角度等。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| center | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 地图中心点经纬度。 |
| zoom | Number | 地图缩放级别，支持3～22。 |
| minZoom | Number | 地图最小缩放级别，默认为3。 |
| maxZoom | Number | 地图最大缩放级别，默认为20。 |
| rotation | Number | 地图在水平面上的旋转角度，顺时针方向为正，默认为0。 |
| pitch | Number | 地图俯仰角度，取值范围为0~80，默认为0。 |
| scale | Number | 地图显示比例，默认为1。 |
| offset | Object | 地图中心与容器的偏移量，Object的格式为 {x:Number, y:Number}（右方下方为正，单位为像素）；**中心点偏移功能不支持与MVTLayer共同使用**。 |
| cursor | String | 地图鼠标样式，需要符合css cursor属性规范，默认为’default’ |
| draggable | Boolean | 是否支持拖拽移动地图，默认为true。 |
| scrollable | Boolean | 是否支持鼠标滚轮缩放地图，默认为true。 |
| touchZoomable | Boolean | 是否允许手势捏合缩放；默认为true。 |
| pitchable | Boolean | 是否允许设置俯仰角度；默认为true。在2D视图下，此属性无效。 |
| rotatable | Boolean | 是否允许设置旋转角度；默认为true。在2D视图下，此属性无效。 |
| doubleClickZoom | Boolean | 是否支持双击缩放地图，默认为true。 |
| mapZoomType | [MAP_ZOOM_TYPE](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#8) | 地图缩放焦点控制。 |
| boundary | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 地图边界，设置后拖拽、缩放等操作无法将地图移动至边界外，默认为null。 |
| mapStyleId | String | 地图样式ID，两类取值：① 内置主题 DEFAULT（默认浅色）、DARK（深色）、LIGHT（极简浅色）、GAME（游戏风），与key无关、无需控制台配置，直接生效；② 自定义样式”style[编号]”，需先在控制台创建并绑定到该key，未绑定时不报错、会静默回落为默认样式，详见 [个性化地图配置页面](https://lbs.qq.com/dev/console/custom/mapStyle)。 |
| baseMap | BaseMap I BaseMap[] | 地图底图，BaseMap目前只支持矢量底图 （[VectorBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#5)） 、卫星底图 （[SatelliteBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#6)） 、路况底图 （[TrafficBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#7)） ，可以使用数组形式实现多种底图叠加。默认为 [VectorBaseMap](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#5) ，如果传入null地图不显示任何地物。 |
| viewMode | String | 地图视图模式，支持2D和3D，默认为3D。2D模式下不可对地图进行拖拽旋转，pitch和rotation始终保持为0。 |
| showControl | Boolean | 是否显示地图上的控件，默认true。 |
| renderOptions | [MapRenderOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#10) | 地图渲染配置参数 |
| clip | [ClipOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#ClipOptions) | clip区域掩膜配置参数 |

#### MapRenderOptions

---

地图渲染配置参数属性

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| <br>preserveDrawingBuffer | <br>Boolean | 保留地图的渲染缓冲，在一些结合开源库需要导出图片的场景下（如 dom-to-image html2canvas），需要设置这个参数为true；默认为false，[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMap/glMapOutput) |
| enableBloom | Boolean | 是否启用泛光效果（请确认浏览器支持WebGL2） |
| fogOptions | [fogOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#fogOptions) | 边际雾化设置 |
| skyOptions | [SkyOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#SkyOptions) | 天空背景设置 |

#### SkyOptions 对象规范

---

天空背景设置，可控制天空颜色、纹理和动态效果。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 天空颜色，若使用纯色天空背景，可通过此参数设置天空颜色，支持`#RRGGBB`、`rgb()`、`rgba()`格式 |
| src | String | 天空纹理，若使用图片作为天空背景，可通过此参数设置天空纹理，可传入图片url或者base64编码。纹理图将头尾相接形成360度环形，跟随地图旋转。<br>图片支持png、jpeg、jpg格式。 <br>建议图片分辨率 4096 * 700，如果天空出现黑色背景请降低图片分辨率直至图片显示。 |
| width | Number | 纹理宽度，不大于图片真实宽度 |
| height | Number | 纹理高度，不大于图片真实高度 |
| horizontal | [IMAGE_DISPLAY](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#IMAGE_DISPLAY) | 纹理水平方向呈现方式，默认为`IMAGE_DISPLAY.SCALE`，拉伸铺满 |
| vertical | [IMAGE_DISPLAY](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#IMAGE_DISPLAY) | 纹理纵向呈现方式，默认为`IMAGE_DISPLAY.ORIGIN`，保持原图片高度 |
| brightness | Number | 天空亮度，默认为`1` |
| animated | Boolean | 是否开启云雾动画效果，默认为`false` |

#### FogOptions 对象规范

---

雾化参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 雾气颜色，支持#RRGGBB和rgb()格式，若不设置则使用矢量地图地面颜色 |

#### FitBoundsOptions

---

地图自适应地理范围配置参数，可控制边距以及限制缩放等级。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| padding | Number I Object | 设定的地理范围与可视窗口之间的距离，可以通过{top:Number, bottom:Number, left:Number, right:Number}的格式明确各方向的边距，或仅传入一个数字统一各方向的边距，不可为负数。 |
| minZoom | Number | 调整视野时的最小缩放等级，默认值且最小值为地图的最小缩放等级。 |
| maxZoom | Number | 调整视野时的最大缩放等级，默认值且最大值为地图的最大缩放等级。 |
| ease | [EaseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#4) | 缓动配置，可设置地图视野变化过程的动画效果。 |

#### AnimationOptions 对象规范

---

动画参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| duration | Number | 动画周期时长，单位为ms，默认为1000 |
| loop | Number | 动画周期循环次数，若为`Infinity`则无限循环，默认为1 |

#### AnimationEvent 对象规范

---

动画事件回调参数规范。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| percentage | Number | 动画进行百分比 |
| frame | Object | 当前帧状态 |

#### MapKeyFrame 对象规范

---

地图动画关键帧对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| percentage | Number | 动画过程中该关键帧的百分比，取值范围为0~1 |
| center | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 地图中心点经纬度 |
| zoom | Number | 地图缩放级别 |
| rotation | Number | 地图在水平面上的旋转角度 |
| pitch | Number | 地图俯仰角度，取值范围为0~80 |

#### HighlightOptions 对象规范

地图高亮区域设置。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| paths | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 高亮区域轮廓坐标点串 |
| highlightColor | String | 高亮色，区域内地图元素将与该色进行混合，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，默认为`rgba(0, 0, 0, 0)` |
| shadeColor | String | 阴影色，区域外地图元素将与该色进行混合，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，默认为`rgba(0, 0, 0, 0.4)` |

#### ClipOptions 对象规范

地图掩膜区域设置。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| paths | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 掩膜区域轮廓坐标点串 |

#### EaseOptions

---

地图缓动变化配置参数，可控制动画时长等。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| duration | Number | 缓动动画时长，单位为ms，默认为500。 |

#### VectorBaseMap

---

VectorBaseMap 对象规范

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 必须为vector。 |
| features | String[] | 矢量底图要素类型，通过控制features可以控制矢量底图中不同类型要素的显示与否，目前支持道路及底面（base）、建筑物（building3d）、建筑物平面(building2d)、poi文字（point）、道路文字（label）、道路箭头（arrow）；若features为非数组则默认为全部显示，若features为空数组不显示任何地物。 |
| buildingRange | Number[] | `[min, max]`, 用于设置建筑物显示层级区间。**min默认值为16.5**, 最小值不低于14.5， 低于14.5则按照min=14.5 进行建筑渲染。**max 默认值为20**，若地图实例启用了`enableExtendZoom`则默认值为25。buildingRange仅当features中包含building2d或者building3d时生效。 |

#### SatelliteBaseMap

---

SatelliteBaseMap 对象规范

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 必须为satellite。 |
| features | String[] | 卫星图要素类型，目前支持卫星影像图（base）、路网图（road）；若features为非数组则默认为全部显示，若features为空数组不显示任何地物。 |

#### TrafficBaseMap

---

TrafficBaseMap 对象规范

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 须为traffic。 |
| features | String[] | 路况图要素类型，目前支持路况线网（base）、流动粒子（flow），默认为只显示路况线网图。 |
| filter | String[] | 指定特定类型的道路才显示路况，对线网和粒子图同时生效，可选值高速"highway"，快速路 “motorway” ，国道"national"，省道"provincial"，县道"county"，乡道"country"，其他道路"other"。默认不传或者传入非数组对象都显示，空数组都所有道路路况都不显示。 |
| opacity | Number | 路况线网图的透明度，默认为1。 |
| baseColor | String[] | 路况线网图颜色组合，长度为4的数组，0-3位分别对应流畅、缓行、拥堵、极度拥堵，颜色支持`rgb()`，`rgba()`，`#RRGGBB`等形式 |
| baseWidth | number | 路况线网图的宽度，必须是正整数 |
| flowColor | String[] | 路况流动粒子颜色组合，长度为4的数组，0-3位分别对应流畅、缓行、拥堵、极度拥堵，颜色支持`rgb()`，`rgba()`，`#RRGGBB`等形式。 |
| flowSpeed | Number[] | 路况流动粒子速度组合，长度为4的数组，0-3位分别对应流畅、缓行、拥堵、极度拥堵，单位为pixel/s，默认为`[80, 30, 10, 5]` 。 |

#### TMap.constants.MAP_ZOOM_TYPE 常量说明

---

地图缩放焦点常量。

| 常量 | 说明 |
| --- | --- |
| MAP_ZOOM_TYPE.DEFAULT | 默认缩放，双指中心位置（移动端），鼠标的光标位置（PC端） |
| MAP_ZOOM_TYPE.CENTER | 根据地图中心点缩放（移动端和PC端） |

#### TMap.constants.LAYER_LEVEL 常量说明

---

图层渲染层级常量。

| 常量 | 说明 | 包含的图层类型 |
| --- | --- | --- |
| LAYER_LEVEL.UNDERGROUND | 地下层，底图下方，默认无图层在此层级 | 无 |
| LAYER_LEVEL.BASE | 基础底图层，底图平面元素所在层级 | 矢量底图（卫星图、路况图） |
| LAYER_LEVEL.GROUND | 贴地层，用户创建的平面图层所在层级 | ImageTileLayer，ImageGroundLayer、CanvasGroundLayer |
| LAYER_LEVEL.BUILDING | 建筑层 | 矢量底图2D、3D建筑，个性化图层 |
| LAYER_LEVEL.OVERLAY_AA | 需抗锯齿的覆盖物层 | 包括矢量图形中的线、面、体、模型以及通过可视化API创建图层 |
| LAYER_LEVEL.TEXT | 文字层 | 矢量底图（POI文字、道路文字） |
| LAYER_LEVEL.OVERLAY_NAA | 不需抗锯齿的覆盖物层 | MultiMarker、MultiLabel |

#### TMap.constants.IMAGE_DISPLAY 常量说明

---

| 常量 | 说明 |
| --- | --- |
| IMAGE_DISPLAY.ORIGIN | 保持图片原状态，不改变图片大小 |
| IMAGE_DISPLAY.SCALE | 拉伸图片以适应显示区域 |
| IMAGE_DISPLAY.REPEAT | 重复图片以铺满显示区域 |

### 1.25 点标记

#### MultiMarker

表示地图上的多个标注点，可自定义标注的图标。

| 构造函数 |
| --- |
| TMap.MultiMarker(options:[MultiMarkerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，如果map为null意味着将多个标注点同时从地图中移除。 |
| setGeometries(geometries: [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#7)) | this | 更新标注点数据，如果参数为null或undefined不会做任何处理。 |
| setStyles(styles:[MultiMarkerStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#4)) | this | 设置MultiMarker图层相关样式信息，如果参数为null或undefined不会做任何处理。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null。 |
| getGeometries() | [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#7) | 获取点数据。 |
| getStyles() | [MultiMarkerStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#4) | 获取图层相关样式信息。 |
| getVisible() | visible | 获取可见状态。 |
| getGeometryById(id:String) | [PointGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#7) | 根据点数据id来获取点数据。 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry:[PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#7)) | this | 更新标注点数据，如果geometry的id存在于多点标注的集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的点标注添加到集合中；如果参数为null或undefined不会做任何处理。 |
| add(geometries: PointGeometry [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#8)) | this | 向图层中添加标注点，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的标注存在重复id，这些标注点会被重新分配id；如果参数为null或undefined不会做任何处理。 |
| remove(ids: String[]) | this | 移除指定id的标注点，如果参数为null或undefined不会做任何处理。 |
| moveAlong(param: [MoveAlongParamSet](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#8), options:Object) | this | 指定id的标注点，沿着指定路径移动;每次新调用moveAlong时，尚未完成的动画会被取消，并触发move_stopped事件;options中如果设置autoRotation为true，对于faceTo为’map’的点标记，会根据路径方向自动改变点标记图片的旋转角度。 |
| stopMove() | this | 停止移动，尚未完成的动画会被取消，并触发move_stopped事件；已经完成的动画不会触发move_stopped事件。 |
| pauseMove() | this | 暂停点标记的动画效果，并触发move_paused事件;未在移动状态不会触发move_paused事件。 |
| resumeMove() | this | 重新开始点标记的动画效果，并触发move_resumed事件;未在暂停状态不会触发move_resumed事件。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

**事件：**
监听事件通过on、off方法绑定与解绑。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/I/glMarker/markerEvent)

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 点击事件。 |
| dblclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 双击事件。 |
| mousedown | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发。 |
| mouseup | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发。 |
| mousemove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图上移动时触发，只在桌面浏览器中触发。 |
| hover | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在图层上悬停对象改变时触发，事件对象中的geometry属性会指向交互位置所在图形的PointGeometry，无图形时事件对象为null,只在桌面浏览器中触发。 |
| touchstart | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸开始时触发，只在移动浏览器中触发。 |
| touchmove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸移动时触发，只在移动浏览器中触发。 |
| touchend | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸结束时触发，只在移动浏览器中触发。 |
| moving | Object | 点标记在执行moveAlong动画时触发事件，事件参数为一个key-value形式对象, key代表MultiMarker点数据集合中的PointGeometry的id，value是一个 [MarkerMovingEventItem](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#9) 对象。 |
| move_ended | none | 点标记执行moveAlong动画结束时触发事件。 |
| move_stopped | none | 点标记执行moveAlong动画被停止时触发事件。 |
| move_paused | none | 点标记执行moveAlong动画被暂停时触发事件。 |
| move_resumed | none | 点标记执行moveAlong动画由暂停到恢复时触发事件。 |
| geometry_processed |  | 由增删改引起的几何数据变更被处理完成后触发。（注意：1、该事件仅代表数据处理完成，不代表数据被渲染完成，通常数据处理完后20~50ms内可被渲染；2、当该实例对象被编辑器激活进行编辑前，需要开发者手动阻止该事件监听函数中的业务逻辑执行，在编辑完成后可正常执行事件监听函数的业务逻辑） |

**示例：**
本示例中，介绍如何设置标注的属性

```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>设置marker属性</title>
    <style type="text/css">
    html,
    body {
        height: 100%;
        margin: 0px;
        padding: 0px;
    }
    #container {
        width: 100%;
        height: 100%;
    }
    </style>
    <script charset="utf-8" src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"></script>
</head>
 
<body onLoad="initMap()">
    <script>
    //初始化地图
    var map = new TMap.Map("container", {
        center: center
    });
    //初始化marker
    var marker = new TMap.MultiMarker({
        id: "marker-layer", //图层id
        map: map,
        styles: { //点标注的相关样式
            "marker": new TMap.MarkerStyle({
                "width": 25,
                "height": 35,
                "anchor": { x: 16, y: 32 },
                "src": "img/marker.png"
            })
        },
        geometries: [{ //点标注数据数组
            "id": "demo",
            "styleId": "marker",
            "position": new TMap.LatLng(39.984104, 116.307503),
            "properties": {
                "title": "marker"
            }
        }]
    });
 
</body>
</html>
```

[新窗口打开](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/sampleMarker) [在线试一试](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/sampleMarker)

#### MultiMarkerOptions

---

MultiMarker的配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示Marker图层的底图。 |
| zIndex | Number | 图层绘制顺序。 |
| styles | MultiMarkerStyleHash | 点标注的相关样式。 |
| collisionOptions | CollisionOptions | 图层碰撞配置参数。 |
| geometries | [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#7) | 点标注数据数组。 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### CollisionOptions

---

图层碰撞配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| sameSource | Boolean | 是否开启同图层内碰撞，如开启，碰撞优先级按rank值进行碰撞，rank值越大，碰撞权重越高，默认为false |
| crossSource | Boolean | 是否开启跨图层间碰撞，所有开启跨图层间进行碰撞，优先级按zIndex值进行碰撞，zIndex值越大，碰撞权重越高，默认为false |
| vectorBaseMapSource | Boolean | 是否允许碰撞地图元素，开启后图层优先级高于地图元素优先级，默认为false |

#### MultiMarkerStyleHash

---

一个key-value形式对象, 表示Marker图层的相关样式信息，key使用字符串，value是 [MarkerStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#5) 对象。

#### MarkerStyle

---

应用于Marker图层的样式类型。

| 构造函数 |
| --- |
| TMap.MarkerStyle(options:[MarkerStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6)) |

#### MarkerStyleOptions

---

MarkerStyle配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| width | Number | 必需，标注点图片的宽度，默认为34 |
| height | Number | 必需，标注点图片的高度，默认为50 |
| anchor | Object | 标注点图片的锚点位置，对象字面量{x:Number, y:Number}形式，在地图各种操作中，锚点的位置与标注位置点是永远对应的；若没有锚点默认为{ x: width/2, y: height }；锚点以图片左上角点为原点 |
| src | String | 标注点图片url或base64地址，若为url地址图片一定要在服务器端配置允许跨域 |
| faceTo | String | 标注点图片的朝向，可取’map’（贴地）或’screen’（直立），默认为’screen’。 |
| enableRelativeScale | Boolean | 是否启动随地图放大缩小，默认为false（**只针对非碰撞Marker生效**） |
| relativeScaleOptions | [RelativeScaleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#14) | Marker的图像、文本随地图放大缩小的控制参数（**只针对非碰撞Marker生效**） |
| rotate | Number | 标注点图片的旋转角度，单位为度，非负数；以锚点为旋转原点，逆时针为正。 |
| opacity | Number | 标注点图片的透明度，取值0-1。 |
| color | String | 标注点文本颜色属性，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，默认为`rgba(0,0,0,1)` 。 |
| strokeColor | String | 标注点文本描边颜色属性，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，默认为`rgba(0,0,0,0)`。 |
| strokeWidth | Number | 标注点文本描边宽度，默认为1。 |
| size | Number | 标注点文本文字大小属性，默认为14。 |
| direction | String | 标注点文本文字相对于标注点图片的方位，可选位于标注点图片的`center`，`top`，`bottom`，`left`，`right`方位，默认位于图片的中心`center` 。 |
| offset | Object: `{x:Number, y:Number}` | 标注点文本文字基于direction方位的偏移量，单位为像素，以文本文字中心为原点，x轴向右为正向左为负，y轴向下为正向上为负，默认为`{x:0, y:0}` 。 |
| wrapOptions | [LabelWrapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#13) | 标注点文本自动换行，支持设置软换行和硬换行，软换行支持配置最大换行宽度，硬换行换行符为’\n’。 LabelWrapOptions如果为空对象则以文本中换行符进行换行，如果为null或undefined则不换行 |
| padding | String | 标注点文字背景框内边距，单位为像素，属性支持接受1～2个值，规则符合css规范。<br>例：“15px” 上下左右内边距为15px<br>例：“15px 20px” 上下内边距为15px，左右内边距为20px<br>**注意设置背景宽高后padding将不生效** |
| backgroundWidth | Number | 标注点文本背景的宽度，单位为像素，默认为0 |
| backgroundHeight | Number | 标注点文本背景的高度，单位为像素，默认为0 |
| backgroundColor | String | 标注点文本背景颜色属性，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，**该属性生效需要设置`padding` 或 `backgroundWidth和backgroundHeight`**，默认为`rgba(0,0,0,1)` |
| backgroundBorderWidth | Number | 标注点文字背景框边线宽度，单位为像素；**该属性生效需要设置`padding` 或 `backgroundWidth和backgroundHeight`**，默认为0 |
| backgroundBorderRadius | Number | 标注点文本背景框圆角，单位为像素；**该属性生效需要设置`padding` 或 `backgroundWidth和backgroundHeight`**，默认为0 |
| backgroundBorderColor | String | 标注点文本背景描边颜色属性，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，**该属性生效需要设置`padding` 或 `backgroundWidth和backgroundHeight`**，默认为`rgba(0,0,0,0)` |

#### PointGeometry

---

点图形数据。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 点图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个。 |
| styleId | String | 对应MultiMarkerStyleHash中的样式id, 如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制。 |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 标注点位置。 |
| rank | Number | 标注点的图层内绘制顺序。 |
| properties | Object | 标注点的属性数据。 |
| content | String | 标注点文本，默认为undefined，即无标注点文本绘制效果 |
| markerAnimation | [MarkerAnimation](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#11) | 标注点入场和离场动画设置 |

#### MoveAlongParamSet

---

MultiMarker的moveAlong方法的参数对象。一个key-value形式对象, keyMultiMarker点数据集合中的PointGeometry的id，value是 [MoveAlongParam](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#9) 对象。

#### MoveAlongParam

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| path | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 移动路径的坐标串 |
| duration | Number | 完成移动所需的时间，单位：毫秒 （同时指定duration和speed，duration优先级高） |
| speed | Number | speed为指定速度，正整数，单位：千米/小时 |

#### MarkerMovingEventItem

---

点标记沿线移动时返回的信息。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| passedLatLngs | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | marker所走过的路径坐标串 |
| angle | Number | 自动旋转情况下，当前点的旋转角度(只对faceTo为’Map’的点标记有效) |

#### MarkerAnimation 对象规范

---

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| enter | [MarkerAnimationParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#12) | 入场动画 |
| leave | [MarkerAnimationParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#12) | 离场动画 |

#### MarkerAnimationParams 对象规范

---

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| scaleStart | Number | scale动画起始值，默认为1.0 |
| scaleEnd | Number | scale动画终止值，默认为1.0 |
| alphaStart | Number | alpha动画起始值，默认为1.0 |
| alphaEnd | Number | alpha动画终止值，默认为1.0 |
| duration | Number | 动画时长，同时作用于scale动画和alpha动画，默认为500，单位为毫秒 |

#### LabelWrapOptions

---

文本换行配置。当同时指定了最大换行宽度、最大行数和换行符时，换行优先级为: 最大行数>换行符>最大换行宽度。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| maxWidth | Number | 最大换行宽度，单位是像素，默认不限制 |
| maxLineCount | Number | 最大行数，默认不限制 |
| rowSpacing | Number | 行间距，单位是像素，默认为0 |

#### RelativeScaleOptions

---

Marker的图像、文本随地图放大缩小的控制参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| scaleZoom | Number | 设置marker图片宽高像素单位与zoom级别的瓦片像素相同，如当设置为18时，zoom小于18marker会被缩小直至达到minScale设置的最小缩放倍数，大于时marker直至达到maxScale设置的最大缩放倍数；enableRelativeScale为true时生效，默认18 |
| minScale | Number | 设置最小的缩放比例，范围 [0, 1)，默认为0.5 |
| maxScale | Number | 设置最大的缩放比例，范围 [1, 10)， 默认为1 |

### 1.26 矢量图形

#### MultiPolyline

---

表示地图上的多个折线，可以自定义每个折线的样式。

| 构造函数 |
| --- |
| TMap.MultiPolyline(options:[MultiPolylineOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，如果map为null意味着将多折线同时从地图中移除。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| setGeometries(geometries: [PolylineGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6)) | this | 更新折线数据，如果参数为null或undefined不会做任何处理。 |
| setStyles(styles:[MultiPolylineStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#3)) | this | 设置MultiPolyline图层相关样式信息，如果参数为null或undefined不会做任何处理。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null。 |
| getGeometries() | [PolylineGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) | 获取折线数据。 |
| getStyles() | [MultiPolylineStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#3) | 获取图层相关样式信息。 |
| getVisible() | visible | 获取可见状态。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| getGeometryById(id:String) | [PolylineGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6) | 根据折线数据id来获取点数据。 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry: [PolylineGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6)) | this | 更新折线数据，如果geometry的id存在于集合中，会更新对应id的数据，如果之前不存在于集合中，会作为新的折线添加到集合中；如果参数为null或undefined不会做任何处理。 |
| add(geometries: [PolylineGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6)) | this | 向图层中添加折线，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的折线存在重复id，这些折线会被重新分配id；如果参数为null或undefined不会做任何处理。 |
| remove(ids: String[]) | this | 移除指定id的折线，如果参数为null或undefined不会做任何处理。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |
| destroy() |  | 销毁图层对象。 |
| eraseTo(id: String, index: Number, point:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) |  | 用于线的擦除。第一个参数id 表示指定geometry的ID，擦除效果仅对该id对应的路线有效。 <br>第二个参数index表示要擦除到的坐标索引 `index` 。<br>第三个参数指线段 （坐标索引为[ `index -1` , `index` ] ）上擦除点的经纬度坐标（ 如果这个坐标不在擦除的索引范围内，会一直擦除到坐标索引为`index`的点 ）。只支持简单折线。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/markerMoveAlong) |

监听事件通过on、off方法绑定与解绑。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolyline/polylineClick)

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 点击事件。 |
| dblclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 双击事件。 |
| rightclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 右键点击事件。 |
| mousedown | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发。 |
| mouseup | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发。 |
| mousemove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图上移动时触发，只在桌面浏览器中触发。 |
| mouseover | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在移动到折线图层上时触发，只在桌面浏览器中触发。 |
| mouseout | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标移出折线图层时触发，只在桌面浏览器中触发。 |
| hover | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在图层上悬停对象改变时触发，事件对象中的geometry属性会指向交互位置所在图形的PolylineGeometry，无图形时事件对象为null,只在桌面浏览器中触发。 |
| touchstart | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸开始时触发，只在移动浏览器中触发。 |
| touchmove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸移动时触发，只在移动浏览器中触发。 |
| touchend | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸结束时触发，只在移动浏览器中触发。 |
| geometry_processed |  | 由增删改引起的几何数据变更被处理完成后触发。（注意：1、该事件仅代表数据处理完成，不代表数据被渲染完成，通常数据处理完后20~50ms内可被渲染；2、当该实例对象被编辑器激活进行编辑前，需要开发者手动阻止该事件监听函数中的业务逻辑执行，在编辑完成后可正常执行事件监听函数的业务逻辑） |

#### \ \  MultiPolylineOptions

MultiPolyline配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示折线图层的底图。 |
| zIndex | Number | 图层绘制顺序 |
| styles | [MultiPolylineStyleHash[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#3) | 折线的相关样式。 |
| enableGeodesic | Boolean | 绘制折线是否是大圆航线， 默认为 false。 |
| enableSimplify | Boolean | 是否开启抽稀, 默认为true（开启大圆航线后将默认关闭抽稀）。 |
| geometries | [PolylineGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#6) | 折线数据数组。 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### MultiPolylineStyleHash

---

一个key-value形式对象, 表示折线图层的相关样式信息，key使用字符串，value是 [PolylineStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#4) 对象。

#### PolylineStyle

---

表示应用于折线图层的样式类型。

| 构造函数 |
| --- |
| TMap.PolylineStyle(options:PolylineStyleOptions) |

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 线填充色，支持rgb()，rgba()，#RRGGBB等形式，默认为#3777FF。 |
| width | Number | 折线宽度，正整数，单位为像素，指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差，默认为3。 |
| borderWidth | Number | 边线宽度，非负整数，默认为0，单位为像素，指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差，默认为1。 |
| borderColor | String | 边线颜色，支持rgb()，rgba()，#RRGGBB等形式，borderWidth不为0时有效，默认为#3777FF。 |
| eraseColor | String | 擦除线填充色，支持rgb()，rgba()，#RRGGBB等形式，默认为#3777FF。 |
| lineCap | String | 线端头方式，可选为butt，round，square，默认为butt。 |
| dashArray | Number[] | 虚线展示方式，[0, 0]为实线，[10, 10]表示十个像素的实线和十个像素的空白（如此反复）组成的虚线，默认为[0, 0];这里的像素指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差。 |
| showArrow | Boolean | 是否沿线路方向显示箭头，默认为false，建议线宽度大于6时使用。 |
| arrowOptions | [ArrowOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#5) | 箭头显示配置，仅在showArrow为true时有效。 |
| enableBloom | Boolean | 是否对折线启用泛光效果，需在MapRenderOptions中开启泛光后才可使用。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolyline/glFloodlight) |

#### ArrowOptions

---

折线上箭头配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| width | Number | 箭头图标宽度，单位为px，默认为6，最大支持255 |
| height | Number | 箭头图标高度（沿线方向长度），单位为px，默认为4，最大支持255 |
| space | Number | 箭头图标之间的孔隙长度，单位为px，默认为50，最大支持255 |
| animSpeed | Number | 箭头动态移动的速度，默认为0，静止不动，单位为(像素/秒) |

![](http://p.qpic.cn/lbsconsole/0/00254ef9afdba96757b813035651534b/0)

#### PolylineGeometry

---

折线数据。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 折线图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个。 |
| styleId | String | 对应MultiPolylineStyleHash中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制。 |
| paths | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) 或 LatLng[][] | 折线的位置信息，可以传入[latLng1, latLng2, latLng3]表示一条折线；另外一条折线可能由多个不相连的线组成一个逻辑单位，如：[[latLng1, latLng2, latLng3], [latLng4, latLng5, latLng6]]。 |
| rainbowPaths | Array | 多颜色折线的信息，若传入该属性，其优先级高于paths。数据格式：[{path: [latLng1, latLng2, latLng3], color: ‘#FFFFFF’, borderColor: ‘#FFFFFF’}, {path: [latLng3, latLng4, latLng5], color: ‘#000000’, borderColor: ‘#000000’}]，数组中每个对象包含一个path和对应填充颜色以及边线颜色，对于连续的线，需要保证后一个对象中path的起点是前一个对象中path的终点，颜色可选填，支持rgb()，rgba()，#RRGGBB等形式，默认为styleId对应的样式对象中的颜色配置。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolyline/rainbowPaths) |
| properties | Object | 折线的属性数据。 |
| rank | Number | 折线图层内绘制顺序。 |

#### MultiPolygon

---

表示地图上的多个多边形，可以自定义每个多边形的样式。

| 构造函数 |
| --- |
| TMap.MultiPolygon(options:[MultiPolygonOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#8)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，如果map为null意味着将多边形同时从地图中移除。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| setGeometries(geometries: [PolygonGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12)) | this | 更新多边形数据，如果参数为null或undefined不会做任何处理。 |
| setStyles(styles:[MultiPolygonStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#9)) | this | 设置MultiPolygon图层相关样式信息，如果参数为null或undefined不会做任何处理。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null。 |
| getGeometries() | [PolygonGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) | 获取多边形数据。 |
| getStyles() | [MultiPolygonStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#9) | 获取图层相关样式信息。 |
| getVisible() | visible | 获取可见状态。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| getGeometryById(id:String) | [PolygonGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) | 根据多边形数据id来获取点数据。 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry:[PolygonGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12)) | this | 更新多边形数据，如果geometry的id存在于集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的多边形添加到集合中；如果参数为null或undefined不会做任何处理。 |
| add(geometries: [PolygonGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12)) | this | 向图层中添加多边形，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的多边形存在重复id，这些多边形会被重新分配id；如果参数为null或undefined不会做任何处理。 |
| remove(ids: String[]) | this | 移除指定id的多边形，如果参数为null或undefined不会做任何处理。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |
| destroy() |  | 销毁图层对象 |

**事件：**
监听事件通过on、off方法绑定与解绑。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolygon/polygonClick)

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 点击事件。 |
| dblclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 双击事件。 |
| mousedown | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发。 |
| mouseup | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发。 |
| mousemove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图上移动时触发，只在桌面浏览器中触发。 |
| hover | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在图层上悬停对象改变时触发，事件对象中的geometry属性会指向交互位置所在图形的PolygonGeometry，无图形时事件对象为null,只在桌面浏览器中触发。 |
| touchstart | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸开始时触发，只在移动浏览器中触发。 |
| touchmove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸移动时触发，只在移动浏览器中触发。 |
| touchend | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸结束时触发，只在移动浏览器中触发。 |
| geometry_processed |  | 由增删改引起的几何数据变更被处理完成后触发。（注意：1、该事件仅代表数据处理完成，不代表数据被渲染完成，通常数据处理完后20~50ms内可被渲染；2、当该实例对象被编辑器激活进行编辑前，需要开发者手动阻止该事件监听函数中的业务逻辑执行，在编辑完成后可正常执行事件监听函数的业务逻辑） |

#### MultiPolygonOptions

---

MultiPolygon配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示多边形图层的底图。 |
| zIndex | Number | 图层绘制顺序。 |
| styles | MultiPolygonStyleHash | 多边形的相关样式。 |
| geometries | [PolygonGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) | 多边形数据数组。 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### MultiPolygonStyleHash

---

MultiPolygon一个key-value形式对象, 表示多边形图层的相关样式信息，key使用字符串，value是PolygonStyle或者ExtrudablePolygonStyle对象。

#### PolygonStyle

---

表示应用于多边形图层的样式类型。

| 构造函数 |
| --- |
| TMap.PolygonStyle(options:PolygonStyleOptions) |

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 面填充色，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(55,119,255,0.16)。 |
| showBorder | Boolean | 是否显示边线，默认为true。 |
| borderColor | String | 边线颜色，支持rgb()，rgba()，#RRGGBB等形式，默认为#3777FF，showBorder为true时有效。 |
| borderWidth | Number | 边线宽度，正整数，单位为像素，指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差，默认为2，showBorder为true时有效。 |
| borderDashArray | Number[] | 边线虚线虚线展示方式，[0, 0]为实线，[10, 10]表示十个像素的实线和十个像素的空白（如此反复）组成的虚线，默认为[0, 0];这里的像素指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差。 |

#### ExtrudablePolygonStyle

---

表示应用于有立体拉伸需求的多边形的样式类型，拔起面块的边线不支持设置宽度永远为1像素宽度。

| 构造函数 |
| --- |
| TMap.ExtrudablePolygonStyle(options:ExtrudablePolygonStyleOptions) |

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 面填充色，支持rgb()，rgba()，#RRGGBB等形式。 |
| extrudeHeight | Number | 多边形拔起高度，默认为1，单位米。 |
| showBorder | Boolean | 是否显示拔起面块的边线，拔起面块的边线不支持设置宽度，永远为1像素宽度。 |
| borderColor | String | 边线颜色，支持rgb()，rgba()，#RRGGBB等形式，showBorder为true时有效。 |

#### PolygonGeometry

---

多边形数据。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 多边形图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个。 |
| styleId | String | 对应MultiPolygonStyleHash中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制。 |
| paths | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) 或 LatLng[][] 或 LatLng[][][] | 多边形的位置信息，可以传入[latLng1, latLng2, latLng3, latLng5, latLng1]这种简单多边形；也可以传入带洞多边形[[latLng1, latLng2, latLng3, latLng5, latLng1], [latLng6, latLng8, latLng9, latLng6], [latLng10, latLng11, latLng10]]这个多边形包含一个外环[latLng1, latLng2, latLng3, latLng5, latLng1]和两个洞[latLng6, latLng8, latLng9, latLng6], [latLng10, latLng11, latLng10]; 另外一个多边形可能有多个不相邻的多边形组成一个逻辑主体；比如南沙群岛就是由多个分离的多边形组成一个主体，一个岛屿可能存在多个岛中湖形成带洞多边形；示例：[[[latLng1, latLng2, latLng3, latLng5, latLng1], [latLng6, latLng8, latLng9, latLng6], [latLng10, latLng11, latLng10]], [[latLng11, latLng12, latLng13, latLng14, latLng11]], [[latLng15, latLng16, latLng17, latLng18, latLng15]]], 这个多边形主体中包含了三个多边形， 其中第一个多边形包含一个外环[latLng1, latLng2, latLng3, latLng5, latLng1]和两个洞[latLng6, latLng8, latLng9, latLng6], [latLng10, latLng11, latLng10]， 第二和第三个多边形都是不带洞的简单多边形。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glPolygon/polygonFeidi) |
| rank | Number | 多边形的图层内绘制顺序。 |
| properties | Object | 多边形的属性数据。 |

#### MultiRectangle

---

表示地图上的多个矩形，可以自定义每个矩形的样式。

| 构造函数 |
| --- |
| new TMap.MultiRectangle(options: [MultiRectangleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangleOptions)); |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:Map) | this | 设置地图对象，如果map为null意味着将多矩形同时从地图中移除 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| setGeometries(geometries: [RectangleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry)) | this | 更新多矩形数据，如果参数为null或undefined不会做任何处理 |
| setStyles(styles:[MultiRectangleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangleStyleHash) | this | 设置MultiRectangle图层相关样式信息，如果参数为null或undefined不会做任何处理 |
| setVisible(visible: Boolean) | this | 设置图层是否可见 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getMap() | Map | 获取地图对象，若为空返回null |
| getGeometries() | [RectangleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry) | 获取多矩形数据 |
| getStyles() | [MultiRectangleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangleStyleHash) | 获取图层相关样式信息 |
| getVisible() | visible | 获取可见状态 |
| getZIndex() | Number | 获取图层绘制顺序 |
| getGeometryById(id:String) | [RectangleGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry) | 根据多矩形数据id来获取点数据 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry: [RectangleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry)) | this | 更新多矩形数据，如果geometry的id存在于集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的矩形添加到集合中；如果参数为null或undefined不会做任何处理 |
| add(geometries: [RectangleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry)) | this | 向图层中添加矩形，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的多边形存在重复id，这些多边形会被重新分配id；如果参数为null或undefined不会做任何处理 |
| remove(ids: String[]) | this | 移除指定id的矩形，如果参数为null或undefined不会做任何处理 |
| destroy() |  | 销毁图层对象 |

#### 静态方法

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| getBounds(geometry: [RectangleGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry)) | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 根据geometry获取矩形的左下角和右上角顶点经纬度坐标 |

**事件：**
监听事件通过on、off方法绑定与解绑。

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | GeometryOverlayEvent | 点击事件 |
| dblclick | GeometryOverlayEvent | 双击事件 |
| mousedown | GeometryOverlayEvent | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发 |
| mouseup | GeometryOverlayEvent | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发 |
| mousemove | GeometryOverlayEvent | 鼠标在地图上移动时触发，只在桌面浏览器中触发 |
| hover | GeometryOverlayEvent | 鼠标在图层上悬停对象改变时触发，事件对象中的`geometry`属性会指向交互位置所在图形的[RectangleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry)，无图形时事件对象为`null`,只在桌面浏览器中触发 |
| touchstart | GeometryOverlayEvent | 在地图区域触摸开始时触发，只在移动浏览器中触发 |
| touchmove | GeometryOverlayEvent | 在地图区域触摸移动时触发，只在移动浏览器中触发 |
| touchend | GeometryOverlayEvent | 在地图区域触摸结束时触发，只在移动浏览器中触发 |

#### MultiRectangleOptions 对象规范

MultiRectangle配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个 |
| map | Map | 显示多矩形图层的底图 |
| zIndex | Number | 图层绘制顺序 |
| styles | [MultiRectangleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangleStyleHash) | 矩形的相关样式 |
| geometries | [RectangleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#RectangleGeometry) | 矩形数据数组 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### MultiRectangleStyleHash 对象规范

一个key-value形式对象, 表示多矩形图层的相关样式信息，key使用字符串，value是RectangleStyle。

#### RectangleStyle

表示应用于矩形图层的样式类型。

| 构造函数 |
| --- |
| new TMap.RectangleStyle(options: RectangleStyleOptions); |

#### RectangleStyleOptions 对象规范

RectangleStyle配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 面填充色，支持`rgb()`，`rgba()`，`#RRGGBB`等形式 |
| showBorder | Boolean | 是否显示边线，默认为true |
| borderColor | String | 边线颜色，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，默认为`#3777FF`，`showBorder`为true时有效 |
| borderWidth | Number | 折线宽度，正整数，单位为像素，指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差，默认为2，`showBorder`为true时有效 |

#### RectangleGeometry 对象规范

---

多矩形数据。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 多矩形图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个 |
| styleId | String | 对应[MultiRectangleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangleStyleHash)中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制 |
| center | LatLng | 矩形的中心点位置 |
| width | Number | 矩形的宽，正数，单位为米 |
| height | Number | 矩形的高，正数，单位为米 |
| properties | Object | 矩形的属性数据 |
| rank | Number | 矩形的图层内绘制顺序 |

#### MultiCircle

---

表示地图上的多个圆形，可以自定义每个圆形的样式。

| 构造函数 |
| --- |
| new TMap.MultiCircle(options); |

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| options | [MultiCircleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#14) | 多圆的参数对象 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，如果map为null意味着将多圆同时从地图中移除 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| setGeometries(geometries:[CircleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16)) | this | 更新多圆数据，如果参数为null或undefined不会做任何处理 |
| setStyles(styles:[MultiCircleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#15)) | this | 设置MultiCircle图层相关样式信息，如果参数为null或undefined不会做任何处理 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null |
| getGeometries() | [CircleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16) | 获取多圆数据 |
| getStyles() | [MultiCircleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#15) | 获取图层相关样式信息 |
| getVisible() | visible | 获取可见状态 |
| getZIndex() | Number | 获取图层绘制顺序 |
| getGeometryById(id:String) | [CircleGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16) | 根据多圆数据id来获取点数据 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry: [CircleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16)) | this | 更新多圆数据，如果geometry的id存在于集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的圆添加到集合中；如果参数为null或undefined不会做任何处理 |
| add(geometries: [CircleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16)) | this | 向图层中添加圆，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的多边形存在重复id，这些多边形会被重新分配id；如果参数为null或undefined不会做任何处理 |
| remove(ids: String[]) | this | 移除指定id的圆，如果参数为null或undefined不会做任何处理 |
| destroy() |  | 销毁图层对象 |

**事件：**
监听事件通过on、off方法绑定与解绑。

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 点击事件 |
| dblclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 双击事件 |
| mousedown | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发 |
| mouseup | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发 |
| mousemove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图上移动时触发，只在桌面浏览器中触发 |
| hover | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在图层上悬停对象改变时触发，事件对象中的geometry属性会指向交互位置所在图形的CircleGeometry，无图形时事件对象为null,只在桌面浏览器中触发 |
| touchstart | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸开始时触发，只在移动浏览器中触发 |
| touchmove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸移动时触发，只在移动浏览器中触发 |
| touchend | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸结束时触发，只在移动浏览器中触发 |

#### MultiCircleOptions

---

MultiCircle配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示多圆图层的底图 |
| zIndex | Number | 图层绘制顺序 |
| styles | [MultiCircleStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#15) | 圆的相关样式 |
| geometries | [CircleGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#16) | 圆数据数组 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### MultiCircleStyleHash

---

一个key-value形式对象, 表示多圆图层的相关样式信息，key使用字符串，value是 [CircleStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#17)。

#### CircleGeometry

---

多圆数据。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 多圆图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个 |
| styleId | String | 对应MultiCircleStyleHash中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制 |
| center | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 圆的中心点位置 |
| radius | Number | 圆的半径，正数，单位为米 |
| properties | Object | 圆的属性数据 |
| rank | Number | 圆的图层内绘制顺序 |

#### CircleStyle

---

表示应用于圆图层的样式类型。

| 构造函数 |
| --- |
| new TMap.CircleStyle(options); |

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| options | [CircleStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#18) | 圆的样式信息 |

#### CircleStyleOptions

---

CircleStyle配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 面填充色，支持rgb()，rgba()，#RRGGBB等形式 |
| showBorder | Boolean | 是否显示边线，默认为true |
| borderColor | String | 边线颜色，支持rgb()，rgba()，#RRGGBB等形式，默认为#3777FF，showBorder为true时有效 |
| borderWidth | Number | 折线宽度，正整数，单位为像素，指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差，默认为2，showBorder为true时有效 |

#### MultiEllipse

---

​ 表示地图上的多个椭圆，可以自定义每个椭圆的样式。

| 构造函数 |
| --- |
| new TMap.MultiEllipse(options:[MultiEllipseOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipseOptions)); |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:Map) | this | 设置地图对象，如果map为null意味着将多椭圆同时从地图中移除 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| setGeometries(geometries:[EllipseGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry)) | this | 更新多椭圆数据，如果参数为null或undefined不会做任何处理 |
| setStyles(styles:[MultiEllipseStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipseStyleHash)) | this | 设置MultiEllipse图层相关样式信息，如果参数为null或undefined不会做任何处理 |
| setVisible(visible: Boolean) | this | 设置图层是否可见 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getMap() | Map | 获取地图对象，若为空返回null |
| getGeometries() | [EllipseGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry) | 获取多椭圆数据 |
| getStyles() | [MultiEllipseStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipseStyleHash) | 获取图层相关样式信息 |
| getVisible() | visible | 获取可见状态 |
| getZIndex() | Number | 获取图层绘制顺序 |
| getGeometryById(id:String) | [EllipseGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry) | 根据多椭圆数据id来获取点数据 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry: [EllipseGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry)) | this | 更新多椭圆数据，如果geometry的id存在于集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的椭圆添加到集合中；如果参数为null或undefined不会做任何处理 |
| add(geometries: [EllipseGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry)) | this | 向图层中添加椭圆，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的多边形存在重复id，这些多边形会被重新分配id；如果参数为null或undefined不会做任何处理 |
| remove(ids: String[]) | this | 移除指定id的椭圆，如果参数为null或undefined不会做任何处理 |
| destroy |  | 销毁图层对象 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | GeometryOverlayEvent | 点击事件 |
| dblclick | GeometryOverlayEvent | 双击事件 |
| mousedown | GeometryOverlayEvent | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发 |
| mouseup | GeometryOverlayEvent | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发 |
| mousemove | GeometryOverlayEvent | 鼠标在地图上移动时触发，只在桌面浏览器中触发 |
| hover | GeometryOverlayEvent | 鼠标在图层上悬停对象改变时触发，事件对象中的`geometry`属性会指向交互位置所在图形的[EllipseGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry)，无图形时事件对象为`null`,只在桌面浏览器中触发 |
| touchstart | GeometryOverlayEvent | 在地图区域触摸开始时触发，只在移动浏览器中触发 |
| touchmove | GeometryOverlayEvent | 在地图区域触摸移动时触发，只在移动浏览器中触发 |
| touchend | GeometryOverlayEvent | 在地图区域触摸结束时触发，只在移动浏览器中触发 |

#### MultiEllipseOptions 对象规范

---

MultiEllipse配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个 |
| map | Map | 显示多椭圆图层的底图 |
| zIndex | Number | 图层绘制顺序 |
| styles | [MultiEllipseStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipseStyleHash) | 椭圆的相关样式 |
| geometries | [EllipseGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseGeometry) | 椭圆数据数组 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### MultiEllipseStyleHash 对象规范

一个key-value形式对象, 表示多椭圆图层的相关样式信息，key使用字符串，value是[EllipseStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseStyle)。

#### EllipseStyle

表示应用于椭圆图层的样式类型。

| 构造函数 |
| --- |
| new TMap.EllipseStyle(options:[EllipseStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#EllipseStyleOptions)); |

#### EllipseStyleOptions 对象规范

EllipseStyle配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 面填充色，支持`rgb()`，`rgba()`，`#RRGGBB`等形式 |
| showBorder | Boolean | 是否显示边线，默认为true |
| borderColor | String | 边线颜色，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，默认为`#3777FF`，`showBorder`为true时有效 |
| borderWidth | Number | 折线宽度，正整数，单位为像素，指的是地图pitch为0时的屏幕像素大小，如果pitch不为0，实际绘制出来的线宽度与屏幕像素会存在一定误差，默认为2，`showBorder`为true时有效 |

#### EllipseGeometry 对象规范

多椭圆数据。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 多椭圆图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个 |
| styleId | String | 对应 [MultiEllipseStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipseStyleHash)中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制 |
| center | LatLng | 椭圆的中心点位置 |
| majorRadius | Number | 椭圆的主半径，正数，单位为米 |
| minorRadius | Number | 椭圆的辅半径，正数，单位为米 |
| properties | Object | 椭圆的属性数据 |
| rank | Number | 椭圆的图层内绘制顺序 |

### 1.27 文本标记

#### MultiLabel

---

表示地图上的多个文本标注，可以自定义每个文本标注的样式。

| 构造函数 |
| --- |
| TMap.MultiLabel(options:[MultiLabelOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，如果map为null意味着将多个文本标注同时从地图中移除。 |
| setGeometries(geometries: [LabelGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5)) | this | 更新多文本标注数据，如果参数为null或undefined不会做任何处理。 |
| setStyles(styles:[MultiLabelStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#3)) | this | 设置MultiLabel图层相关样式信息，如果参数为null或undefined不会做任何处理。 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null。 |
| getGeometries() | [LabelGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5) | 获取多文本标注数据。 |
| getStyles() | [MultiLabelStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#3) | 获取图层相关样式信息。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| getVisible() | visible | 获取可见状态。 |
| setInteractiveDisable(disableInteractive: Boolean) | this | 设置图层是否禁止参与交互事件 |
| setStopPropagation(isStopPropagation: Boolean) | this | 设置当前覆盖物事件响应禁止冒泡至Map |
| getGeometryById(id:String) | [LabelGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5) | 根据多文本数据id来获取点数据。 |
| getInteractiveDisable() | Boolean | 获取图层是否禁止参与交互事件的状态 |
| getStopPropagation() | Boolean | 获取当前覆盖物禁止冒泡状态 |
| updateGeometries(geometry:[LabelGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5)) | this | 更新多文本数据，如果geometry的id存在于集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的文本标注添加到集合中；如果参数为null或undefined不会做任何处理。 |
| add(geometries: [LabelGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5)) | this | 向图层中添加文本，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的文本存在重复id，这些文本会被重新分配id；如果参数为null或undefined不会做任何处理。 |
| remove(ids: String[]) | this | 移除指定id的文本，如果参数为null或undefined不会做任何处理。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |
| destroy() |  | 销毁图层对象 |
| getLabelBoxes(id:String) | LabelBoxHash | 获取文本整体像素宽高值，以一个key-value对象的形式返回，key为文本id，value为数组，第一个数据为文本整体的宽，第二个数据为文本整体的高。当未传入id时默认获得所有文本的宽高。注意该方法需要监听MultiLabel的’labelBox_changed’事件。 |

**事件：**
监听事件通过on、off方法绑定与解绑。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/labelClick)

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 点击事件 |
| dblclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 双击事件 |
| mousedown | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发 |
| mouseup | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发 |
| mousemove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图上移动时触发，只在桌面浏览器中触发 |
| hover | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在图层上悬停对象改变时触发，事件对象中的geometry属性会指向交互位置所在图形的LabelGeometry，无图形时事件对象为null,只在桌面浏览器中触发 |
| touchstart | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸开始时触发，只在移动浏览器中触发 |
| touchmove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸移动时触发，只在移动浏览器中触发 |
| touchend | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸结束时触发，只在移动浏览器中触发 |
| labelBox_changed | - | 在数据变化时触发 |
| geometry_processed |  | 由增删改引起的几何数据变更被处理完成后触发。（注意：1、该事件仅代表数据处理完成，不代表数据被渲染完成，通常数据处理完后20~50ms内可被渲染；2、当该实例对象被编辑器激活进行编辑前，需要开发者手动阻止该事件监听函数中的业务逻辑执行，在编辑完成后可正常执行事件监听函数的业务逻辑） |

#### MultiLabelOptions

---

MultiLabel配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示文本标注图层的底图。 |
| styles | MultiLabelStyleHash | 文本标注的相关样式。 |
| collisionOptions | [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#7) | 图层碰撞配置参数 |
| geometries | [LabelGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#5) | 文本标注数据数组。 |
| disableInteractive | Boolean | 图层是否禁止参与交互事件，默认为false |
| isStopPropagation | Boolean | 是否阻止鼠标、触摸事件冒泡，默认为false |

#### MultiLabelStyleHash

---

一个key-value形式对象, 表示文本标注的相关样式信息，key使用字符串，value是 [LabelStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#4) 对象。

#### LabelStyle

---

表示应用于多标注图层的样式类型。

| 构造函数 |
| --- |
| TMap.LabelStyle(options:LabelStyleOptions) |

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 颜色属性，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(0,0,0,1)。 |
| strokeColor | String | 描边颜色属性，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(0,0,0,0) |
| strokeWidth | Number | 标注点文本描边宽度，默认为1 |
| size | Number | 文字大小属性，默认为14。 |
| offset | Object | 文字偏移属性，单位为像素，以PointGeometry的位置点所对应屏幕位置为原点，x轴向右为正向左为负，y轴向下为正向上为负，默认为{x:0, y:0}。 |
| angle | Number | 文字旋转属性，单位为度，以PointGeometry的位置点所对应屏幕位置为原点，逆时针为正，默认为0。 |
| alignment | String | 文字水平对齐属性，默认为center，可选值为left（文字左侧与位置锚点对齐）、right（文字右侧与位置锚点对齐）、center（文字水平中心与位置锚点对齐）。 |
| verticalAlignment | String | 文字垂直对齐属性，默认为middle，可选值为top（文字顶部与位置点对齐）、bottom（文字底部与位置点对齐）、middle（文字垂直中心与位置点对齐）。 |
| height | Number | 文字背景框高度，单位为像素。 |
| width | Number | 文字背景框宽度，单位为像素。 |
| padding | String | 文字背景框内边距，单位为像素，属性支持接受1～2个值，规则符合css规范。<br>例：“15px” 上下左右内边距为15px<br>例：“15px 20px” 上下内边距为15px，左右内边距为20px<br>**注意设置宽高后padding将不生效** |
| backgroundColor | String | 文字背景框颜色属性，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(0,0,0,0)；**该属性生效需要设置`padding` 或 `width和hight`**。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/labelBackground) |
| borderWidth | Number | 文字背景框边线宽度，单位为像素；**该属性生效需要设置`padding` 或 `width和hight`**。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/labelBackground) |
| borderRadius | Number | 文字背景框圆角，单位为像素；**该属性生效需要设置`padding` 或 `width和hight`**。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/labelBackground) |
| borderColor | String | 文字背景框边线颜色属性，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(0,0,0,0)；**该属性生效需要设置`padding` 或 `width和hight`** 。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/labelBackground) |
| wrapOptions | [LabelWrapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#6) | 文本自动换行，支持设置软换行和硬换行，软换行支持配置最大换行宽度，硬换行换行符为’\n’。 LabelWrapOptions如果为空对象则以文本中换行符进行换行，如果为null或undefined则不换行 |

#### LabelGeometry

---

文本数据。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 点图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个。 |
| styleId | String | 对应MultiLabelStyleHash中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry会以默认样式绘制。 |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 标注点位置。 |
| content | String | 标注文本。 |
| rank | Number | 当开启文本碰撞时，值越大碰撞优先级越高。关闭碰撞时，表示标注文本的图层内绘制顺序。 |
| properties | Object | 标注点的属性数据。 |
| collisionGroupId | String | 组合碰撞id，当开启碰撞时该id相同的文本作为一个整体进行碰撞，rank取组合中的最大值 |

#### LabelWrapOptions

---

文本换行配置。当同时指定了最大换行宽度、最大行数和换行符时，换行优先级为: 最大行数>换行符>最大换行宽度。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| maxWidth | Number | 最大换行宽度，单位是像素，默认不限制 |
| maxLineCount | Number | 最大行数，默认不限制 |
| rowSpacing | Number | 行间距，单位是像素，默认为0 |

#### CollisionOptions 对象规范

---

图层碰撞配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| sameSource | Boolean | 是否开启图层内碰撞，优先级按rank进行碰撞，默认为false |
| crossSource | Boolean | 是否开启跨图层间碰撞，所有开启的图层间进行碰撞，优先级按zIndex进行碰撞，默认为false |
| vectorBaseMapSource | Boolean | 是否允许碰撞底图元素，默认为false |

### 1.28 DOM覆盖物

#### DOMOverlay

---

DOM覆盖物抽象类，用户可以此作为基类实现自定义的DOM覆盖物类。

| 构造函数 |
| --- |
| new TMap.DOMOverlay(options); |

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| options | [DOMOverlayOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#2) | 自定义DOM覆盖物参数对象 |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map: [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置覆盖物所在的map对象，传入null则代表将其从Map中移除 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取覆盖物所在的Map对象 |
| destroy() | this | 销毁覆盖物对象 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener |

**抽象方法：**
需要实现如下接口来构建自定义的DOM覆盖物。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glOverlay/domOverlay)

| 抽象方法名 | 返回值 | 说明 |
| --- | --- | --- |
| onInit(options) | None | 实现这个接口来定义构造阶段的初始化过程，此方法在构造函数中被调用，接收构造函数的options参数作为输入 |
| onDestroy() | None | 实现这个接口来定义销毁阶段的资源释放过程，此方法在destroy函数中被调用 |
| createDOM() | HTMLElement | 实现这个接口来创建自定义的DOM元素，此方法在构造函数中被调用（在初始化过程之后） |
| updateDOM() | None | 实现这个接口来更新DOM元素的内容及样式，此方法在地图发生平移、缩放等变化时被调用 |

#### DOMOverlayOptions

---

自定义DOM覆盖物配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | （必需）显示自定义DOM覆盖物的地图 |
| collisionOptions | [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#3) | 碰撞配置参数 |
| isStopPropagation | Boolean | 是否阻止鼠标事件冒泡，默认为false |

#### CollisionOptions 对象规范

---

图层碰撞配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| sameSource | Boolean | 是否开启DOMOverlay碰撞，默认为false。<br>开启后优先级按css style的zIndex进行碰撞，zIndex默认0 |
| crossSource | Boolean | 是否开启跨图层间碰撞，所有开启的图层间进行碰撞，默认为false。<br>开启后优先级按css style的zIndex进行碰撞，zIndex默认0，如marker的rank = 10，DOMOverlay的zIndex = 11，DOMOverlay具有更高的优先级碰撞后marker消失。 |
| vectorBaseMapSource | Boolean | 是否允许碰撞底图元素（道路名、poi、icon），默认为false |

### 1.29 信息窗体

#### InfoWindow

---

用于创建信息窗覆盖物。

| 构造函数 |
| --- |
| TMap.InfoWindow(options:[InfoWindowOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocInfo#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setPosition(position:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | this | 设置经纬度位置。 |
| setContent(content:String) | this | 设置信息窗显示内容。 |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置信息窗口所在的map对象，传入null则代表将infoWindow从Map中移除。 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取信息窗口所在的map对象。 |
| open() | this | 打开信息窗口。 |
| close() | this | 关闭信息窗口。 |
| destroy() | this | 销毁信息窗。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| closeclick | none | 点击信息窗的关闭按钮时会触发此事件。 |

**示例：**
本示例中，介绍创建信息框

```html
<!DOCTYPE html>
<html>
 
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>添加信息窗口</title>
    <style type="text/css">
    html,
    body {
        height: 100%;
        margin: 0px;
        padding: 0px;
    }
 
    #container {
        width: 100%;
        height: 100%;
    }
    </style>
    <script charset="utf-8" src="https://map.qq.com/api/js?v=2.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77"></script>
 
</head>
 
<body onload="initMap();">
    <div id="container"></div>
    <script>
    function initMap() {
        var center = new TMap.LatLng(39.984104, 116.307503);//设置中心点坐标
        //初始化地图
        var map = new TMap.Map("container", {
            center: center
        });
 
        //初始化infoWindow
        var infoWindow = new TMap.InfoWindow({
            map: map, 
            position: center, //设置信息框位置
            content: "Hello World!" //设置信息框内容
        });
    }
    </script>
</body>
 
</html>
```

[新窗口打开](https://lbs.qq.com/webDemoCenter/glAPI/glInfowindow/infowindow) [在线试一试](https://lbs.qq.com/webDemoCenter/glAPI/glInfowindow/infowindow)

#### InfoWindowOptions

---

信息窗配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | （必需）显示信息窗的地图。 |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | （必需）信息窗的经纬度坐标。 |
| content | String | 信息窗显示内容，默认为空字符串。当enableCustom为true时，需传入信息窗体的dom字符串。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glInfowindow/enableCustom) |
| zIndex | Number | 信息窗的z-index值，默认为0。 |
| offset | Object | 信息窗相对于position对应像素坐标的偏移量，x方向向右偏移为正值，y方向向下偏移为正值，默认为{x:0, y:0}。 |
| enableCustom | Boolean | 信息窗体样式是否为自定义，默认为false。 |

### 1.30 点聚合

#### MarkerCluster

---

点聚合，可以对地图上的点进行聚合。

| 构造函数 |
| --- |
| new TMap.MarkerCluster(options); |

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| options | [MarkerClusterOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#2) | 点聚合的参数对象 |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，如果map为null意味着将点聚合图层从地图中移除 |
| setGeometries(geometries:PointGeometry[]) | this | 更新点数据，如果参数为null或undefined不会做任何处理 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null |
| getClusters() | [ClusterInfo[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#3) | 获取当前地图视野范围内，聚合后的聚合簇数据；聚合是异步操作，可以绑定cluster_changed事件获取每次地图上最新的聚合簇 |
| getGeometries() | [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6) | 获取点数据 |
| getGeometryById(id:String) | [PointGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6) | 根据点数据id来获取点数据 |
| updateGeometries(geometry: [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6)) | this | 更新标注点数据，如果geometry的id存在于聚合点的集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的点标注添加到集合中进行聚合；如果参数为null或undefined不会做任何处理 |
| add(geometries: [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6)) | this | 向图层中添加标注点，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合中进行聚合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的标注存在重复id，这些标注点会被重新分配id；如果参数为null或undefined不会做任何处理 |
| remove(ids: String[]) | this | 移除指定id的标注点，如果参数为null或undefined不会做任何处理 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener |
| destroy() |  | 销毁图层对象 |

**事件：**
监听事件通过on、off方法绑定与解绑。

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | Object | 点击事件，如果有选中的聚合簇，事件对象中的cluster属性会指向选中的 [ClusterInfo[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#3)；如果有选中的单个标注点，事件对象中的geometry指向被选中的PointGeometry；只针对启用默认样式的点聚合适用 |
| cluster_changed | null | 聚合簇发生变化时触发 |

#### MarkerClusterOptions

---

MarkerCluster配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示点聚合图层的底图 |
| enableDefaultStyle | Boolean | 是否启用默认的聚合样式; 默认样式是聚合点的数量在1-10,11-100,101-1000的样式图标; 默认为true; 如果用户想实现更加炫酷的聚合效果，可以关闭默认样式，使用getClusters获取到聚合簇数据后通过继承DOMOverlay来实现自定义聚合样式 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glMarkerCluster/markerClusterCustom) |
| minimumClusterSize | Number | 形成聚合簇的最小个数;默认为2 |
| geometries | [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6) | 点标记数据数组，注：该点标记不支持通过style更改样式 |
| zoomOnClick | Boolean | 点击已经聚合的标记点时是否实现聚合分离;默认为true; 但只对默认样式启用，自定义样式需要开发者监听相应元素的点击事件后使用Map.fitBounds方法实现 |
| gridSize | Number | 聚合算法的可聚合距离，即距离小于该值的点会聚合至一起，默认为60，以像素为单位，指的是地图pitch为0时的屏幕像素大小 |
| averageCenter | Boolean | 每个聚和簇的中心是否应该是聚类中所有标记的平均值,默认为false |
| maxZoom | Number | 采用聚合策略的最大缩放级别，若地图缩放级别大于该值，则不进行聚合。默认为20 |
| zIndex | Number | 图层绘制顺序 |
| collisionOptions | [CollisionOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#4) | 图层碰撞配置参数 |

#### ClusterInfo

---

clusterInfo对象规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| center | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 聚合簇的位置点 |
| geometries | [PointGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6) | 该聚合簇内的点标记数据数组，注：该点标记不支持通过style更改样式 |
| bounds | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 聚合簇的边界范围 |

#### CollisionOptions 对象规范

---

图层碰撞配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| crossSource | Boolean | 默认聚合样式下，是否开启聚合簇跨图层碰撞，所有开启的图层间进行碰撞，默认为false。<br>开启后优先级按zIndex进行碰撞，zIndex默认0，如marker的rank = 10，MarkerCluster的zIndex = 11，MarkerCluster具有更高的优先级碰撞后marker消失。 |
| vectorBaseMapSource | Boolean | 默认聚合样式下，是否允许聚合簇碰撞底图元素（道路名、poi、icon），默认为false |

### 1.31 控件

#### Control

---

控件的基类，控件的方法及常量说明。

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setPosition(position:[CONTROL_POSITION](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#2)) | this | 设置控件的位置。 |
| setClassName(className: String) | this | 设置控件的css样式名。 |

#### ZoomControl

---

缩放控件，为控件Control 的子类。

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setPosition(position:[CONTROL_POSITION](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#2)) | this | 设置控件的位置。 |
| setClassName(className: String) | this | 设置控件的css样式名。 |
| setNumVisible(visible: boolean) | this | 设置控件上是否显示缩放级别，默认为false（不显示）。 |

#### TMap.constants.CONTROL_POSITION 常量说明

---

控件位置常量说明。

| 常量 | 说明 |
| --- | --- |
| CONTROL_POSITION.TOP_LEFT | 左上 |
| CONTROL_POSITION.TOP_CENTER | 顶部中间 |
| CONTROL_POSITION.TOP_RIGHT | 右上 |
| CONTROL_POSITION.CENTER_LEFT | 左侧中间 |
| CONTROL_POSITION.CENTER | 图区中间 |
| CONTROL_POSITION.CENTER_RIGHT | 右侧中间 |
| CONTROL_POSITION.BOTTOM_LEFT | 左下 |
| CONTROL_POSITION.BOTTOM_CENTER | 底部中间 |
| CONTROL_POSITION.BOTTOM_RIGHT | 右下 |

#### TMap.constants.DEFAULT_CONTROL_ID 常量说明

---

默认控件常量说明。

| 常量 | 说明 |
| --- | --- |
| DEFAULT_CONTROL_ID.SCALE | 比例尺控件 |
| DEFAULT_CONTROL_ID.ZOOM | 缩放控件 |
| DEFAULT_CONTROL_ID.ROTATION | 旋转控件 |

### 1.32 自定义图层

#### ImageTileLayer

---

用于创建自定义栅格瓦片图层。

| 构造函数 |
| --- |
| TMap.ImageTileLayer(options:[ImageTileLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getId() | string | 获取图层的id。 |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap)/Null) | this | 设置展示图层的地图对象。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| setOpacity(opacity: Number) | this | 设置图层透明度。 |
| destroy() | void | 销毁图层 |

| 静态方法 | 返回值 | 说明 |
| --- | --- | --- |
| createCustomLayer(options: [CustomLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#3)) | Promise | 创建个性化图层平台配置的个性化图层。Promise处于fulfilled状态时传递ImageTileLayer图层对象给then方法绑定的处理方法，若鉴权失败则传递null。 |

#### ImageTileLayerOptions

---

[ImageTileLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#1) 配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| getTileUrl | Function | （必填）通过传入的瓦片坐标(x,y)以及zoom级别返回瓦片的URL(string类型)。该方法形式如下：Function(x: Number, y: Number, z: Number):string；亦支持返回Promise对象，方法形式如下：Function(x: Number, y: Number, z: Number):Promise，可在Promise中进行异步操作，并resolve对应瓦片的base64数据或URL。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 展示图层的地图对象。 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为18。 |
| maxDataZoom | Number | 最大数据层级，当缩放层级大于该值时不再加载新数据，而是以此层级数据拉伸进行展示，默认与maxZoom相同 |
| visible | Boolean | 是否可见，默认为true。 |
| zIndex | Number | 图层绘制顺序，默认为1，有效范围为[1, 9999]。 |
| opacity | Number | 图层透明度，默认为1。 |
| isMainThreadLoaded | Boolean | 是否在主线程中加载瓦片，默认为false；从子线程发出请求可能命中浏览器的安全策略，导致请求失败，此时可改用主线程加载 |

#### CustomLayerOptions

---

创建个性化图层时的配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| layerId | String | （必填）个性化图层的id。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 展示图层的地图对象。 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| visible | Boolean | 是否可见，默认为true。 |
| zIndex | Number | 图层绘制顺序，默认为1，有效范围为[1, 9999]。 |
| opacity | Number | 图层透明度，默认为1。 |

#### WMSLayer

---

用于创建基于OGC标准的WMS地图服务的图层类，仅支持EPSG3857坐标系统的WMS图层。

| 构造函数 |
| --- |
| new TMap.WMSLayer(options: [WMSLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMSLayerOptions)); |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map: Map/Null) | this | 设置展示图层的地图对象 |
| setVisible(visible: Boolean) | this | 设置图层是否可见 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| setOpacity(opacity: Number) | this | 设置图层透明度 |

#### WMSLayerOptions

`WMSLayer`配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| url | String | 地图服务地址 |
| map | Map | 展示图层的地图对象 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20 |
| maxDataZoom | Number | 最大数据层级，当缩放层级大于该值时不再加载新数据，而是以此层级数据拉伸进行展示，默认与maxZoom相同 |
| visible | Boolean | 是否可见，默认为true |
| zIndex | Number | 图层绘制顺序，默认为1，有效范围为[1, 9999] |
| opacity | Number | 图层透明度，默认为1 |
| params | [WMSParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMSParams) | OGC标准的WMS地图服务的GetMap接口的参数 |

#### WMSParams 对象规范

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| layers | String | 请求的图层名称（必填） |
| version | String | 请求的WMS的版本号 |

#### WMTSLayer

---

用于创建基于OGC标准的WMTS地图服务的图层类，仅支持EPSG3857坐标系统的WMTS图层。

| 构造函数 |
| --- |
| new TMap.WMTSLayer(options: [WMTSLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMTSLayerOptions)); |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map: Map/Null) | this | 设置展示图层的地图对象 |
| setVisible(visible: Boolean) | this | 设置图层是否可见 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| *setOpacity*(opacity: Number) | this | 设置图层透明度 |

#### WMTSLayerOptions 对象

`WMTSLayer`配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| url | String | 地图服务地址 |
| map | Map | 展示图层的地图对象 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20 |
| maxDataZoom | Number | 最大数据层级，当缩放层级大于该值时不再加载新数据，而是以此层级数据拉伸进行展示，默认与maxZoom相同 |
| visible | Boolean | 是否可见，默认为true |
| zIndex | Number | 图层绘制顺序，默认为1，有效范围为[1, 9999] |
| opacity | Number | 图层透明度，默认为1 |
| params | [WMTSParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMTSParams) | OGC标准的WMTS地图服务的GetTile接口的参数 |

#### WMTSParams

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| layer | String | 请求的图层名称（必填） |
| tileMatrixSet | String | 瓦片矩阵数据集（必填） |
| version | String | 请求的WMTS的版本号 |

#### ImageGroundLayer

---

用于创建自定义图片图层，图片会随着地图缩放而缩放。

| 构造函数 |
| --- |
| new TMap.ImageGroundLayer(options); |

| 参数说明 | 类型 | 说明 |
| --- | --- | --- |
| options | [ImageGroundLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#5) | 自定义图片图层参数 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap)) | this | 设置展示图层的地图对象。 |
| setBounds(bounds: [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2)) | this | 设置展示图层的地理范围。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| setOpacity(opacity: Number) | this | 设置图层透明度。 |
| setSrc(src:String) | this | 更新图层资源路径，相同的url不会被更新。 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 获取地图对象，若无返回null。 |
| getId() | string | 获取图层的id。 |
| getBounds() | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 获取展示图层的地理范围。 |

#### ImageGroundLayerOptions

---

ImageGroundLayer配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| bounds | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | （必填）图片覆盖的经纬度范围 |
| src | String | （必填）图片url或base64，如果图片为url格式，图片服务器必须允许跨域访问 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 展示图层的地图对象 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20 |
| visible | Boolean | 是否可见，默认为true |
| zIndex | Boolean | 图层绘制顺序，默认为1 |
| opacity | Number | 图层透明度，默认为1 |

#### CanvasGroundLayer

---

用于创建自定义图片图层，图片会随着地图缩放而缩放。

| 构造函数 |
| --- |
| new TMap.CanvasGroundLayer(options); |

| 参数说明 | 类型 | 说明 |
| --- | --- | --- |
| options | [CanvasGroundLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#7) | 自定义Canvas图层参数 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap)) | this | 设置展示图层的地图对象。 |
| setBounds(bounds: [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2)) | this | 设置展示图层的地理范围。 |
| setVisible(visible: Boolean) | this | 设置图层是否可见。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| setOpacity(opacity: Number) | this | 设置图层透明度。 |
| setCanvas(canvas: HTMLCanvasElement) | this | 更新canvas元素，同一个canvas不会被重复更新。 |
| refresh() | null | 刷新canvas，当canvas图像内容改变时调用，否则canvas的内容不会更新到地图上。 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 获取地图对象，若无返回null。 |
| getId() | string | 获取图层的id。 |
| getBounds() | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 获取展示图层的地理范围。 |

#### CanvasGroundLayerOptions

---

CanvasGroundLayer配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| bounds | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | （必填）纹理覆盖的经纬度范围。 |
| canvas | HTMLCanvasElement | （必填）Canvas元素，如果canvas中有图片，必须保证原始的图片服务允许跨域访问。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 展示图层的地图对象。 |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |
| visible | Boolean | 是否可见，默认为true。 |
| zIndex | Boolean | 图层绘制顺序，默认为1。 |
| opacity | Number | 图层透明度，默认为1。 |

#### MaskLayer

---

用于创建遮罩图层，其覆盖区域内3D建筑及POI将不显示，可配合自定义图层进行使用。

| 构造函数 |
| --- |
| new TMap.MaskLayer(options:[MaskLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#9)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| add(geometries: [MaskGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#10)) | this | 新增遮罩区域，可批量添加。 |
| update(geometries: [MaskGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#10)) | this | 更新遮罩区域数据，已存在id则更新已有数据，若不存在则添加数据。 |
| get(id: String) | [MaskGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#10) | 获取指定遮罩区域。 |
| getAll() | [MaskGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#10) | 获取图层内所有遮罩区域。 |
| remove(ids: String[]) | this | 删除指定遮罩区域。 |
| clear() | this | 清除所有遮罩区域。 |
| setMap(map: [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) I null) | this | 设置图层绑定的地图对象，若为null则将其从地图中移除。 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 获取地图对象，若为空则返回null。 |

#### MaskLayerOptions

---

[MaskLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#8) 配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap) | 绑定的地图对象。 |
| geometries | [MaskGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#10) | 遮罩区域数据。 |

#### MaskGeometry

---

单个遮罩区域数据。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 唯一标识。 |
| paths | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 遮罩轮廓线坐标点串。 |

#### GLCustomLayer

---

GLCustomLayer 用于创建自定义GL图层，可配合threejs实现自定义覆盖物效果，**使用该接口需要引入model附加库**。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glModel/glCustomLayer)

| 构造函数 |
| --- |
| new TMap.GLCustomLayer(options:[GLCustomLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#12)) |

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| options | [GLCustomLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#12) | GL自定义图层参数 |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setKeepFps(keepFps：Boolean) | this | 设置是否保持帧率渲染 |
| show() | this | 显示图层 |
| hide() | this | 隐藏图层 |
| destroy() | this | 销毁图层对象 |
| setRender(render: Function) | this | 设置render方法 |
| setZIndex(zIndex: Number) | this | 设置图层渲染层级 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放倍数 |
| getMinZoom(minZoom: Number) | this | 获取图层最小缩放倍数 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放倍数 |
| getMaxZoom(maxZoom: Number) | this | 获取图层最大缩放倍数 |

#### GLCustomLayerOptions 对象规范

`GLCustomLayer`配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 唯一标识 |
| zIndex | Number | 图层渲染层级 |
| minZoom | Number | 图层最小缩放倍数，默认为3 |
| maxZoom | Number | 图层最大缩放倍数，默认为20 |
| map | Map | 绑定的地图对象 |
| visible | Boolean | 图层是否可见 |
| keepFps | Boolean | 是否保持恒定帧率渲染,当渲染存在动画时需设置为true，默认为false |
| init | Function | 自定义的初始化方法 |
| render | Function | 自定义的渲染方法 |

**示例：**
```javascript
// 定义THREE相关项
let renderer, camera, scene, group;
let mapCamera; // 地图相机
const glCustomLayer = new TMap.GLCustomLayer({
    id: 'glCustomLayer',
    map,
    keepFps: true, // 是否保持恒定帧率渲染,当渲染存在动画时设置为true
    // visible: false,
    init: (gl) => {
        // 初始化THREE

        renderer = new THREE.WebGLRenderer({
            context: gl,
            antialias: true
        });
        renderer.autoClear = false;
        renderer.outputEncoding = THREE.sRGBEncoding;

        // 创建THREE.js中的相机
        let mapCamera = map.getCamera(); // 获取地图相机
        const { fovy, view, near, far, distance } = mapCamera;
        const aspect = (view.right - view.left) / (view.top - view.bottom);
        camera = new THREE.PerspectiveCamera(fovy, aspect, near, far);
        camera.position.z = distance;
        scene = new THREE.Scene();
        
        group = new THREE.Group();
        scene.add(group);

        // THREE.js生成自定义模型 以立方体为例
        const geometry = new THREE.BoxGeometry(200, 200, 200);
        const material = new THREE.MeshBasicMaterial({ color: 0x00ffff });
        const cube = new THREE.Mesh(geometry, material);
        const position = new TMap.LatLng(39.7946, 116.526, 0);
        // 坐标转换 经纬度转THREE中的世界坐标
        const coord = map.glLatLngToPosition(position);
        cube.position.set(coord.x, coord.y, coord.z);
        // 用group添加
        group.add(cube);

        // 需将构建的Three相关项返回
        return { renderer, camera, scene, group };
    },
    render: () => {
        renderer.render(scene, camera);
    }
});
```

### 1.33 事件

#### MapEvent

---

地图事件返回参数规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| latLng | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 事件发生时的经纬度坐标。 |
| point | Object | 事件发生时的屏幕位置，返回{x:Number, y:Number}格式 |
| type | String | 事件类型。 |
| target | Object | 事件的目标对象。 |
| poi | [POIInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#2) I null | 事件触发位置的poi信息，当触发位置没有poi点时值为null（仅支持click事件） |
| originalEvent | MouseEvent 或 TouchEvent | 浏览器原生的事件对象。 |

#### POIInfo

---

地图事件返回参数中的poi信息。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| latLng | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | poi的经纬度位置。 |
| name | String | Poi名称。 |

#### GeometryOverlayEvent

几何覆盖物事件返回参数规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| geometry | Geometry | 事件发生时的图形数据信息，不同图层中该值所属对象规范不同，比如 [MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)（点标记图层）触发的事件中该值为PointGeometry对象。 |
| latLng | LatLng | 事件发生时的经纬度坐标。 |
| point | Object | 事件发生时的屏幕位置，返回{x:Number, y:Number}格式。 |
| type | String | 事件类型。 |
| target | Object | 事件的目标对象。 |
| originalEvent | MouseEvent 或 TouchEvent | 浏览器原生的事件对象。 |

### 1.34 基础类

#### LatLng

---

用于创建经纬度坐标实例。

| 构造函数 |
| --- |
| TMap.LatLng(lat:Number, lng:Number, height: Number) |

| 参数说明 | 类型 | 说明 |
| --- | --- | --- |
| lat | Number | 纬度值。 |
| lng | Number | 经度值。 |
| height | Number | 高度值，非必填，单位为米，默认为0。 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getLat() | Number | 获取纬度值。 |
| getLng() | Number | 返回经度值。 |
| getHeight() | Number | 获取高度值。 |

#### LatLngBounds

---

描述一个矩形的地理坐标范围。

| 构造函数 |
| --- |
| TMap.LatLngBounds(sw:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), ne:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) |

| 参数说明 | 类型 | 说明 |
| --- | --- | --- |
| sw | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 西南角位置经纬度。 |
| ne | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 东北角位置经纬度。 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getCenter() | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取该范围的中心点坐标。 |
| getNorthEast() | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取该范围的东北角坐标。 |
| getSouthWest() | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取该范围的西南角坐标。 |
| extend(latlng:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | this | 扩展该范围边界，以包含指定的坐标点。 |
| union(other:LatLngBounds) | this | 扩展该范围边界，以包含指定的一个矩形范围。 |
| equals(other:LatLngBounds) | Boolean | 比较两个矩形范围是否完全相等。 |
| intersects(other:LatLngBounds) | Boolean | 判断该范围是否与另一矩形范围相交。 |
| isEmpty() | Boolean | 判断该范围是否为空。 |
| contains(latlng:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | Boolean | 判断指定的坐标是否在这个范围内。 |
| toString() | String | 转换为字符串表示。 |

#### Point

---

用于创建二维坐标点。

| 构造函数 |
| --- |
| new TMap.Point(x, y); |

| 参数说明 | 类型 | 说明 |
| --- | --- | --- |
| x | Number | x坐标值 |
| y | Number | y坐标值 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getX() | Number | 获取x坐标值 |
| getY() | Number | 获取y坐标值 |
| equals(other: Point) | Boolean | 判断两个点是否相等 |
| clone() | Point | 创建一个坐标值相同的点 |
| toString() | String | 转换为字符串表示 |

#### GradientColor

---

用于创建渐变色实例。

| 构造函数 |
| --- |
| new TMap.GradientColor(options); |

| 参数说明 | 类型 | 说明 |
| --- | --- | --- |
| options | [GradientColorOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#5) | 渐变色配置参数。 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| addColorStop(offset: Number, color: String) | this | 添加一个由偏移(offset)和颜色(color)定义的断点，offset取值范围为0～1，颜色支持rgb(), rgba(),#RRGGBB格式。 |
| setAngle(angle: Number) | this | 设置水平线和渐变线之间的角度，逆时针方向旋转，0度从左到右，90度从下到上。 |
| getAngle() | Number | 获取水平线和渐变线之间的角度。 |

| 静态方法 | 返回值 | 说明 |
| --- | --- | --- |
| createDoubleColorGradient(color1: String, color2: String, angle: Number) | GradientColor | 创建双色渐变色，color1为起点颜色，color2为终点颜色，颜色支持rgb(), rgba(),#RRGGBB格式，angle为水平线和渐变线之间的角度，逆时针方向旋转，0度从左到右，90度从下到上，默认值0度。 |
| convert(colors: Object) | GradientColor | 将字面量对象和双色值数组，比如{0:’#FFFFFF’, 1:’#000000’}或[’#FFFFFF’, ‘#000000’]转换为GradientColor对象，颜色支持rgb(), rgba(),#RRGGBB格式，只支持双色，第一个颜色为起点颜色，默认offset为0，第二个颜色为终点颜色，默认offset为1，angle默认为0。 |

#### GradientColorOptions

---

[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) 配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| stops | Object | 渐变色中的断点集合，key-value形式。key为偏移(offset)，value为颜色(color)，比如{0:’#FFFFFF’, 1:’#000000’}。 |
| angle | Number | 水平线和渐变线之间的角度，逆时针方向旋转，0度从左到右，90度从下到上，默认值0度。 |

### 1.35 室内图

#### IndoorManager

---

IndoorManager用于控制室内地图的加载显示，不可实例化，只能从Map中获取；IndoorManager中的室内地图由加载地图api时设置的key决定，该key权限下的室内建筑物都会被IndoorManager加载和管理。（获取室内相关信息，请点击 [这里](https://lbs.qq.com/indoorintro/))

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| initialize | Promise | 初始化室内图管理器，返回Promise，室内图初始化完成后会进入promise的成功回调，初始化完成之前setActiveIndoorBuilding,getActiveIndoorBuilding,getIndoorBuilding等方法无效。 |
| setAutoActive(autoActive:Bool) | this | 设置室内建筑是否可以被自动激活；自动激活状态为true时，包含当前地图中心点的室内建筑物会被激活，激活状态下的室内建筑可以进行楼层切换等操作；处于自动激活状态下用户无法手动更改被激活的室内建筑物；自动激活状态为false时，用户可以通过setActiveIndoorBuilding来改变建筑物的激活状态。 |
| setActiveIndoorBuilding(buildingId: String) | this | 将buildingId对应的室内建筑设置为激活状态，激活状态下的室内建筑可以进行楼层切换等操作；若buildingId为假值所有室内建筑都将变为非激活状态，楼层控件从界面中消失；该方法只有在自动激活状态为false时有效。 |
| setVisible(isVisible:Bool) | this | 设置室内建筑是否显示。 |
| showFloorControl() | this | 显示处于激活状态的室内建筑的楼层控件，若没有激活状态的室内建筑，该方法无效。 |
| hideFloorControl() | this | 隐藏处于激活状态的室内建筑的楼层控件。 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null。 |
| getAutoActive() | Boolean | 获取室内建筑是否可以被自动激活。 |
| getActiveIndoorBuilding() | [IndoorBuilding](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2) | 获取处于激活状态下的室内建筑，若都为非激活状态，则返回null。 |
| getVisible() | Boolean | 获取室内图是否显示。 |
| getIndoorBuilding(buildingId: String) | [IndoorBuilding](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2) | 获取室内建筑，若id不存在返回null。 |
| getIndoorBuildingList() | [IndoorBuilding](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2) | 获取所有的室内建筑。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| active_changed | [IndoorBuilding](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2) | 当激活的室内建筑发生变化时触发, 事件对象为当前处于激活状态的室内建筑。 |

#### IndoorBuilding

---

IndoorBuilding代表室内建筑实例，不可被实例化，只能通过IndoorManager获取。IndoorManager可以切换IndoorBuilding的激活状态，处于激活状态的室内建筑可以切换楼层。（获取室内相关信息，请点击 [这里](https://lbs.qq.com/indoorintro/))

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setSelectedFloor(floor:String) | this | 设置当前选中楼层 |
| setRegionExtrusion(factor:Number) | this | 设置室内区域墙体和面块高度的拉伸系数，最小值0.1、最大值10 |
| setPoiVisible(visible:Boolean) | this | 设置室内poi显隐 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取地图对象，若为空返回null |
| getManager() | [IndoorManager](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#1) | 获取室内建筑物的管理器 |
| getSelectedFloor() | String | 获取室内建筑物的当前展示的楼层 |
| getBuildingInfo() | [IndoorBuildingInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#3) | 获取室内建筑物信息，indoorBuilding初始化完成后调用返回[IndoorBuildingInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#3)对象，indoorBuilding没有初始化完成时调用返回null，推荐使用getBuildingInfoAsync |
| getBuildingInfoAsync() | Promise | 异步获取室内建筑物信息，返回Promise，indoorBuilding初始化完成时resolve状态下返回[IndoorBuildingInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#3)对象 |
| isActive() | Boolean | 室内建筑物是否处于激活状态 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener |

**事件：**
监听事件通过on、off方法绑定与解绑。

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| floor_changed |  | 当室内图楼层切换时触发此事件。 |
| show |  | 当该建筑显示时触发此事件。 |
| hide |  | 当该建筑隐藏时触发此事件。 |

#### IndoorBuildingInfo

---

室内建筑相关信息。

| 属性方法 | 返回值 | 说明 |
| --- | --- | --- |
| cityId | String | 室内建筑物所在的城市Id |
| buldingId | String | 室内建筑物Id |
| buildingName | String | 室内建筑名称 |
| floorList | FloorInfo[] | 室内建筑物的楼层信息列表 |
| defaultFloor | String | 室内建筑物默认显示的楼层 |
| center | LatLng | 室内建筑物的中心点，通常是建筑物的默认显示楼层的中心点 |

#### FloorInfo

---

室内建筑楼层相关信息。

| 属性方法 | 返回值 | 说明 |
| --- | --- | --- |
| name | String | 楼层名称 |
| bounds | LatLngBounds | 室内建筑物的楼层范围 |

### 1.36 附加库：地图工具

#### GeometryEditor

---

几何图形编辑器。

| 编辑器交互操作 | 说明 |
| --- | --- |
| 绘制 | 鼠标左键点击及移动即可绘制图形 |
| 结束绘制 | 鼠标左键双击即可结束绘制折线、多边形、圆形，多边形会自动闭合 |
| 单选 | 鼠标左键点击图形 |
| 多选 | 按下ctrl键后点击多个图形 |
| 删除 | 选中图形后按下delete键可删除图形 |
| 拆分 | 选中单个多边形后可绘制拆分线，拆分线绘制完成后自动进行拆分 |
| 中断 | 绘制或编辑过程中按下esc键可中断该过程 |

| 构造函数 |
| --- |
| new TMap.tools.GeometryEditor(options) |

| 参数名称 | 类型 |
| --- | --- |
| options | [GeometryEditorOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#3) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map: [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 设置地图对象，若为null则移除编辑器 |
| setActiveOverlay(id: String) | this | 设置指定图层处于编辑状态 |
| setActionMode(mode: [EDITOR_ACTION](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#2)) | this | 设置编辑器的操作状态 |
| setKeyboardDeleteEnable(enable: Boolean) | this | 设置编辑器Delete按键（删除）事件是否开启 |
| setKeyboardCtrlEnable(enable: Boolean) | this | 设置编辑器Ctrl按键（多选）事件是否开启 |
| setKeyboardEscEnable(enable: Boolean) | this | 设置编辑器Esc按键（中断操作）事件是否开启 |
| setUndoDrawEnable(enable: Boolean) | this | 设置编辑器绘制撤销功能是否开启 |
| setSnapPolyStartPointOnDrawing | this | 设置编辑器绘制过程中是否允许线、面吸附自身第一个点 |
| getMap() | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 获取绑定的地图对象 |
| getActiveOverlay() | [EditableOverlay](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#4) | 获取处于编辑状态的图层 |
| getActionMode() | [EDITOR_ACTION](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#2) | 获取编辑器的操作状态 |
| getSelectedList() | Geometry[] | 获取已选中的几何图形数组，Geometry可能是PointGeometry/PolylineGeometry/PolygonGeometry/CircleGeometry等 |
| getKeyboardDeleteEnable() | Boolean | 获取编辑器Delete按键（删除）事件开关状态 |
| getKeyboardCtrlEnable() | Boolean | 获取编辑器Ctrl按键（多选）事件开关状态 |
| getKeyboardEscEnable() | Boolean | 获取编辑器Esc按键（中断操作）事件开关状态 |
| getUndoDrawEnable() | Boolean | 获取编辑器绘制撤销功能开关状态 |
| getSnapPolyStartPointOnDrawing | Boolean | 获取编辑器绘制过程中是否允许线、面吸附自身第一个点 |
| addOverlay(overlay: [EditableOverlay](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#4)) | this | 添加用于编辑的几何图层 |
| removeOverlay(id: String) | this | 删除用于编辑的几何图层 |
| getOverlayList() | [EditableOverlay[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#4) | 获取图层列表 |
| setSnappable(snappable: Boolean) | this | 开启或关闭吸附功能，吸附功能开启时绘制或编辑图形会自动吸附到临近的点或线段上 |
| setSelectable(selectable: Boolean) | this | 开启或关闭点选功能，点选功能开启时用户可点击图形进行单选和多选，选中图形后会自动将其所属图层设置为编辑状态 |
| select(idList: String[]) | this | 选中属于激活状态的图层内的几何图形，若传入空数组则清空 |
| stop() | this | 停止绘制或编辑过程 |
| split() | this | 拆分已选中多边形，用户可绘制拆分线进行拆分，若无选中图形则无效 |
| union() | this | 合并已选中多边形，若无选中图形则无效 |
| delete() | this | 删除已选中图形 |
| destroy() | this | 销毁编辑器 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener器 |

**事件：**
监听事件通过on、off方法绑定与解绑。 [查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glEditor/toolEditor)

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| active_changed |  | 切换编辑图层，调用setActiveOverlay接口、选中其他图层元素或删除一个处于编辑状态的图层都会引发此事件 |
| select |  | 点选图形 |
| drawing | [EditingEvent](#editingevent-对象规范) | 绘制中，返回绘制中信息 |
| draw_complete | Geometry | 绘制完成，返回几何图形 |
| draw_error | [DrawErrorMessage](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#9) | 绘制失败，返回失败信息 |
| adjusting | [EditingEvent](#editingevent-对象规范) | 修改中，返回修改中的信息 |
| adjust_complete | Geometry | 修改完成，返回修改后的几何图形 |
| adjust_error | [AdjustErrorMessage](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#AdjustErrorMessage) | 编辑失败，返回失败信息 |
| delete_complete | Geometry[] | 删除完成，返回被删除的几何图形 |
| split_complete | [PolygonGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) | 拆分完成，返回拆分后的多边形数组 |
| union_complete | [PolygonGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#12) | 合并完成，返回合并后的多边形 |
| split_fail | Object | 拆分失败，返回对象中的message属性说明了失败原因 |
| union_fail | Object | 合并失败，返回对象中的message属性说明了失败原因 |

#### GeometryEditorOptions

---

几何编辑器配置参数对象规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 编辑几何图形的地图对象 |
| overlayList | [EditableOverlay[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#4) | 用于编辑的几何图层 |
| activeOverlayId | String | 处于编辑状态的图层id，编辑状态下的图层可以新增图形、选中图形进行修改和删除 |
| actionMode | [EDITOR_ACTION[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#2) | 编辑器的操作状态 |
| snappable | Boolean | 是否开启吸附功能，默认为false |
| selectable | Boolean | 是否开启点选功能，默认为false，开启后可以点选图形进行修改和删除操作 |
| iconInfo | [EditorIconInfo](#editoriconinfo-对象规范) | 编辑器的icon样式 |
| modifierShapeMode | [MODIFIER_SHAPE_MODE](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#MODIFIER_SHAPE_MODE) | 图形被选中编辑时的渲染模式，默认为SVG模式 |
| enableKeyboardDelete | Boolean | 是否启用默认的Delete按键（删除）事件，默认为true |
| enableKeyboardCtrl | Boolean | 是否启用默认的Ctrl按键（多选）事件，默认为true |
| enableKeyboardEsc | Boolean | 是否启用默认的Esc按键（中断操作）事件，默认为true |
| enableUndoDraw | Boolean | 是否启用编辑器绘制撤销功能，默认为true |
| snapPolyStartPointOnDrawing | Boolean | 编辑器在开启吸附后，绘制过程中是否允许线、面吸附自身的第一个点,默认为true |

#### EditableOverlay

---

可编辑几何图层对象规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 标识，默认为图层id |
| name | String | 在控件下拉列表中显示的图层名称 |
| overlay | GeometryOverlay | 几何图层，支持MultiMarker/MultiPolyline/MultiPolygon/MultiRectangle/MultiCircle/MultiEllipse |
| drawingStyleId | String | 绘制图形的样式id，对应图层styles样式表中的id，默认为default |
| selectedStyleId | String | 选中图形的样式id，对应图层styles样式表中的id，若不设置则使用默认样式 |
| checkShape | Function | 对于该图层图形绘制或编辑时的即时校验方法, 传入参数为EditingEvent,通过自定义该校验方法返回boolean值来处理当前编辑行为是否生效，该方法形式如下：Function(shape：EditingEvent): boolean |

#### TMap.tools.constants.EDITOR_ACTION

---

编辑器操作模式。

| 常量 | 说明 |
| --- | --- |
| EDITOR_ACTION.INTERACT | 交互模式，该模式下用户可选中图形进行删除、修改 |
| EDITOR_ACTION.DRAW | 绘制模式，该模式下用户可绘制新图形 |

#### MODIFIER_SHAPE_MODE 常量说明

---

选中编辑时图形的渲染模式。

| 常量 | 说明 |
| --- | --- |
| MODIFIER_SHAPE_MODE.SVG | 采用SVG模式来渲染被选中编辑的图形，当数据形点较少时建议使用该模式；默认为该模式 |
| MODIFIER_SHAPE_MODE.GL | 采用webgl模式来渲染被选中编辑的图形，当编辑的数据形点量级较大时使用该模式性能较好，但图形的渲染质量可能受机器配置影响 |

#### EditorIconInfo 对象规范

---

编辑器所包含的icon信息对象。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| virtual | [IconStyle](#iconstyle-对象规范) | 改变虚点icon的样式 |
| actual | [IconStyle](#iconstyle-对象规范) | 改变实点icon的样式 |

![](http://p.qpic.cn/lbsconsole/0/30f36d171ad8e65b01a901d1ec5b5639/0)

#### IconStyle 对象规范

---

编辑器icon的样式对象，可以设置src、宽高等属性。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| src | String | 编辑点图片url或base64地址，若为url地址图片一定要在服务器端配置允许跨域 |
| width | Number | 图片的宽度，默认为10px |
| height | Number | 图片的高度，默认为10px |
| anchor | Object | 图片的锚点位置，对象字面量{x:Number, y:Number}形式，在地图各种操作中，锚点的位置与标注位置点是永远对应的；若没有锚点默认为{ x: width / 2, y: height / 2 }；锚点以图片左上角点为原点 |

#### EditingEvent 对象规范

---

编辑器所包含的icon信息对象。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 鼠标当前所在的经纬度 |
| geometry | Geometry | 几何图形信息，在最开始绘制时值为null |

#### DrawErrorMessage 对象规范

编辑器绘制失败错误信息。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| errorDesc | String | 错误描述 |
| errorType | Number | 错误类型 |
| errorGeometry | Geometry | 错误几何图形信息（errorType为2时提供） |

现有绘制错误类型说明：

- 多边形自相交错误信息：`{ errorDesc: 'geometry illegals', errorType: 1 }`
- 矩形、圆形、椭圆未通过校验方法信息：`{ errorDesc: 'geometry check failed', errorType: 2 }`

#### AdjustErrorMessage 对象规范

编辑器编辑失败错误信息。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| errorDesc | String | 错误描述 |
| errorType | Number | 错误类型 |
| errorGeometry | Geometry | 错误几何图形信息（errorType为2时提供） |

现有编辑错误类型说明：

- 删除多边形坐标点数量小于3时错误信息：`{ errorDesc: 'geometry illegals', errorType: 1 }`
- 矩形、圆形、椭圆未通过校验方法信息：`{ errorDesc: 'geometry check failed', errorType: 2 }`

#### MeasureTool

---

测量工具用于地图测量，继承自Tool抽象类。

| 构造函数 |
| --- |
| new TMap.tools.MeasureTool(options); |

| 参数名称 | 类型 |
| --- | --- |
| options | [MeasureToolOptions[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#6) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| isMeasuring() | Boolean | 判断用户是否在进行测量 |
| measureDistance() | Promise([DistanceMeasurementInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#7)) | 距离测量，调用方法后用户点击地图进行距离测量，双击结束测量；返回Promise，resolve状态下返回 [DistanceMeasurementInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#7) 对象；如果用户在测量过程中该方法被调用，之前的测量过程将会被中断，并开始新的测量 |
| measureArea() | Promise([AreaMeasurementInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#8)) | 面积测量，调用方法后用户点击地图进行面积测量，双击结束测量；返回Promise，测量完成时resolve状态下返回 [AreaMeasurementInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#8) 对象，顶点数不足3个测量失败时reject状态下返回错误信息；如果用户在测量过程中该方法被调用，之前的测量过程将会被强制结束，并开始新的测量 |

#### MeasureToolOptions

---

测量工具用于地图测量，继承自Tool抽象类。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 展示图层的地图对象 |

#### DistanceMeasurementInfo

---

距离测量结果对象规范

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| path | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 线段节点数组 |
| totalDistance | Number | 总距离长度，单位为米 |
| segmentDistanceList | Number[] | 线段距离长度数组，数组元素代表每段距离长度，单位为米 |

**方法**

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| remove() | null | 将此次测量结果从地图上删除 |

#### AreaMeasurementInfo

---

面积测量结果对象规范

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| polygon | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 多边形数组 |
| area | Number | 面积，单位为平方米 |

**方法**

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| remove() | null | 将此次测量结果从地图上删除 |

### 1.37 附加库：几何计算库

#### geometry

---

几何计算库中的方法，进行距离、夹角、面积的计算，求取外接矩形，判断点、线、面之间的关系。

| 使用示例 |
| --- |
| var distance = TMap.geometry.computeDistance(path); |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| computeDistance(path: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) ) | Number | 计算传入路径的距离之和(单位：米)。 |
| computeDestination(start: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), heading: Number I [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), distance: Number) | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 终点计算，根据起点、朝向和距离计算终点。（或根据线段的起点、终点、距离计算，会沿着起点指向终点的方向，从终点再前进指定的距离，单位：米）正北方向为0度，顺时针为正。 |
| computeDistanceToLine(point: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), line: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | Number | 计算点到直线的最短距离（单位：米）。 |
| computeHeading(start: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), end:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), thumb: Boolean) | Number | 计算两点之间的航向，默认为true，即为恒向线航向。设置为false为大圆航向，即最短路径的航向 (与正北的夹角，顺时针为正，单位：度）。 |
| computeArea(polygon: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | Number | 计算多边形面积（只支持简单多边形，即一维数组，单位：平方米）。 |
| computeCentroid(polygon: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 计算多边形的形心（只支持简单多边形， 即一维数组）。 |
| computeBoundingRectangle(coords: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | [LatLngBounds](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#2) | 计算输入点的包围矩形。 |
| isPointOnSegment(point: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), segment: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), tolerance: Number) | Boolean | 判断点是否在线段上 (tolerance单位为米)。 |
| isPointInPolygon(point: LatLng, polygon: LatLng[] \| LatLng[][], isPolygonWithHoles: Boolean) | Boolean | 判断点是否在多边形内，支持简单多边形、多个多边形和带洞多边形（在多边形边上认定为不在多边形内），isPolygonWithHoles默认为false |
| isSegmentIntersect(segment: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), segment: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | Boolean | 判断线段是否与线段相交。 |
| isSelfIntersect(polyline: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | Boolean | 判断折线是否自相交。 |
| isPolygonIntersect(polygon: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), polygon: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | Boolean | 判断多边形是否与多边形相交（只支持简单多边形， 即一维数组）。 |
| isClockwise(path: LatLng[]) | Boolean | 判断一个经纬度路径是否为顺时针 |
| isLinePolygonIntersect(line: LatLng[], polygon: LatLng[] \| LatLng[][]) | Boolean | 判断线是否与单个或多个多边形相交，仅适用于简单多边形 |
| isPolygonInPolygon(innerPolygon: LatLng[], outerPolygon: LatLng[]) | Boolean | 判断多边形是否在另一个多边形内，仅支持简单多边形 |
| isPointOnPolygon(potint: LatLng, polygon: LatLng[] \| LatLng[][], tolerance?: Number) | Boolean | 判断点是否在单个或多个多边形的边上，传入多个多边形时点在任意一多边形边上即返回true，tolerance为误差范围 |
| computeDistanceToSegment(point: LatLng, line: LatLng[]) | Number | 计算给定点与线段之间的最短距离 |
| computePolygonIntersection(polygon1: LatLng[], polygon2: LatLng[]) | LatLng[] \| null \| Boolean | 计算多边形与多边形的交集区域（只支持简单凸多边形） |
| computeClosestPointOnLine(point: LatLng, line: LatLng[]) | LatLng \| null | 计算line上距离point最近的点。 |
| transfromClockwise(path: LatLng[]) | LatLng[] \| Boolean | 将一个路径变为顺时针方向 |
| transfromAntiClockwise(path: LatLng[]) | LatLng[] \| Boolean | 将一个路径变为逆时针方向 |

### 1.38 附加库：服务类库

#### 地点搜索

##### Search

---

提供多种搜索功能。

| 构造函数 |
| --- |
| new TMap.service.Search(options) |

| 参数名称 | 类型 | 说明 |
| --- | --- | --- |
| options | Object | 搜索类配置参数对象规范见下表 |

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| pageSize | Number | 否 | 每页条目数，最大限制为20条，默认为10条 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| searchNearby(params: [SearchNearByParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#2)) | Promise | 搜索某地周围的一个圆形范围符合指定关键字的地点；搜索完成后resolve状态下返回[SearchResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#9)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| searchRegion(params: [SearchRegionParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#3)) | Promise | 搜索某地区cityName附近符合给定关键字的地点；搜索完成后resolve状态下返回[SearchResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#9)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| searchRectangle(params: [SearchRectangleParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#4)) | Promise | 在矩形范围内以给定关键定搜索地点；搜索完成后resolve状态下返回[SearchResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#9)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| explore(params: [ExploreParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#5)) | Promise | 只需提供搜索中心点及半径（无须关键词），即可搜索获取周边高热度地点；搜索完成后resolve状态下返回[SearchResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#9)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| here(params: [HereParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#6)) | Promise | 与explore相似，但本接口侧重于以地标+主要的路+近距离POI为主；搜索完成后resolve状态下返回[SearchResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#9)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| searchPoiId(params: [SearchPoiIdParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#7)) | Promise | 通过POI的id查询详细信息；搜索完成后resolve状态下返回[SearchResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#9)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| setPageSize(pageSize:Number) | this | 设置每页返回的结果数量 |
| getPageSize() | Number | 获取每页返回的结果数量 |

##### SearchNearbyParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| keyword | String | 是 | 搜索关键字 |
| center | TMap.LatLng | 是 | 搜索中心点的经纬度 |
| radius | Number | 是 | 搜索半径，取值范围：10到1000 |
| autoExtend | Boolean | 否 | 当前范围无结果时，是否自动扩大范围，取值：<br>false：不扩大；<br>true [默认]：自动扩大范围（依次按照按1公里、2公里、5公里，最大到全城市范围搜索） |
| filter | String | 否 | 筛选条件，用法详见下方[filter参数用法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#8) |
| orderby | String | 否 | 排序，支持按距离由近到远排序，取值：_distance |
| pageIndex | Number | 否 | 第x页，默认第1页 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### SearchRegionParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| keyword | String | 是 | 搜索关键字 |
| cityName | String | 是 | 检索城市名称， 如北京市，同时支持adcode（行政区划代码，可精确到区县级），如130681 |
| autoExtend | Boolean | 否 | 当前范围无结果时，是否自动扩大范围，取值：<br>false：不扩大；<br>true [默认]：自动扩大范围（依次按照按1公里、2公里、5公里，最大到全城市范围搜索） |
| referenceLocation | TMap.LatLng | 否 | 当keyword使用酒店、超市等泛分类关键词时，这类场景大多倾向于搜索附近，传入此经纬度，搜索结果会优先就近地点，体验更优 |
| filter | String | 否 | 筛选条件，用法详见下方[filter参数用法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#8) |
| pageIndex | Number | 否 | 第x页，默认第1页 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### SearchRectangleParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| keyword | String | 是 | 搜索关键字 |
| bounds | TMap.LatLngBounds | 是 | 检索范围 |
| filter | String | 否 | 筛选条件，用法详见下方[filter参数用法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#8) |
| pageIndex | Number | 否 | 第x页，默认第1页 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### ExploreParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| center | TMap.LatLng | 是 | 搜索中心点的经纬度 |
| radius | Number | 是 | 搜索半径，取值范围：10到1000 |
| autoExtend | Boolean | 否 | 当前范围无结果时，是否自动扩大范围，取值：<br>0：不扩大；<br>1 [默认]：自动扩大范围（依次按照按1公里、2公里、5公里，最大到全城市范围搜索）。 |
| policy | Number | 否 | 搜索策略，可选值：<br>1 [默认]：地点签到场景，针对用户签到的热门 地点进行优先排序；<br>2 ：位置共享场景，用于发送位置、位置分享等场景的热门地点优先排序 |
| addressFormat | String | 否 | 地址格式，可选值：short，返回不包含省市区的短地址<br>（缺省侧为包含省市区的标准地址） |
| filter | String | 否 | 筛选条件，用法详见下方[filter参数用法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#8) |
| orderby | String | 否 | 排序，支持按距离由近到远排序，取值：_distance |
| pageIndex | Number | 否 | 第x页，默认第1页 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### HereParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| center | TMap.LatLng | 是 | 搜索中心点的经纬度 |
| radius | Number | 是 | 搜索半径，取值范围：10到1000 |
| policy | Number | 否 | 搜索策略：<br>policy=1[默认]：以地标+主要的路+近距离POI为主，着力描述当前位置；<br>policy=2 到家场景：筛选合适收货的POI，并会细化收货地址，精确到楼栋；<br>policy=3 出行场景：过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化 |
| addressFormat | String | 否 | 地址格式，可选值：short，返回不包含省市区的短地址<br>（缺省侧为包含省市区的标准地址） |
| filter | String | 否 | 筛选条件，用法详见下方[filter参数用法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#8) |
| orderby | String | 否 | 排序，支持按距离由近到远排序，取值：_distance |
| pageIndex | Number | 否 | 第x页，默认第1页 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### SearchPoiIdParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| id | String | 是 | 腾讯地图POI（地点）唯一标识 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### Search 类的filter 参数用法

---

| 说明 | 示例 |
| --- | --- |
| 1. 指定分类筛选，语句格式为：<br>category=分类名1,分类名2<br>最多支持5个分类词（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>2. 排除指定分类，语句格式为：<br>category&lt;>分类名1,分类名2<br>最多支持5个分类词（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>3. 筛选有电话的地点：tel&lt;>null | **搜索指定分类**<br>filter=category=公交站<br>**搜索多个分类**<br>filter=category=大学,中学<br>**排除指定分类**<br>filter=category&lt;>商务楼宇 |

##### SearchResult

---

| 名称 |  |  | 类型 | 说明 |
| --- | --- | --- | --- | --- |
| status |  |  | Number | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | String | 状态说明 |
| count |  |  | Number | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)， 翻页（pageIndex）超过搜索结果总数 或 最大200条限制时，将返回最后一页数据 |
| data |  |  | Array（数组内各元素结构如下） | 搜索结果POI数组，每项为一个POI对象 |
|  | id |  | String | POI（地点）唯一标识 |
|  | title |  | String | POI（地点）名称 |
|  | address |  | String | 地址（不含省市区信息的短地址） |
|  | tel |  | String | 电话 |
|  | category |  | String | POI分类 |
|  | type |  | Number | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  | TMap.LatLng | 坐标 |
|  | _distance |  | Number | 距离，单位： 米，在周边搜索、城市范围搜索传入定位点时返回 |
|  | ad_info |  | Object（对象结构如下） | 行政区划信息 |
|  |  | adcode | Number | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province | String | 省 |
|  |  | city | String | 市 |
|  |  | district | String | 区 |

#### 关键词输入提示

##### Suggestion

---

用于获取输入关键字的补完与提示，以便帮助用户快速输入。

| 构造函数 |
| --- |
| new TMap.service.Suggestion(options) |

| 参数名称 | 类型 | 说明 |
| --- | --- | --- |
| options | Object | 关键字提示类配置参数对象规范见下表 |

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| pageSize | Number | 否 | 每页条目数，最大限制为20条，默认为10条 |
| region | String | 否 | 限制城市范围，根据城市名称限制地域范围， 如，仅获取“广州市”范围内的提示内容；缺省时侧进行全国范围搜索 |
| regionFix | Boolean | 否 | false：[默认]当前城市无结果时，自动扩大范围到全国匹配；<br>true：固定在当前城市 |
| policy | Number | 否 | 检索策略，目前支持：<br>policy=0：默认，常规策略；<br>policy=1：本策略主要用于收货地址、上门服务地址的填写，提高了小区类、商务楼宇、大学等分类的排序，过滤行政区、道路等分类（如海淀大街、朝阳区等），排序策略引入真实用户对输入提示的点击热度，使之更为符合此类应用场景，体验更为舒适<br>policy=10：出行场景（网约车） – 起点查询；<br>policy=11：出行场景（网约车） – 终点查询 |
| filter | String | 否 | 筛选条件：<br>基本语法：columnName&lt;筛选列>=value&lt;列值>；<br>目前支持按POI分类筛选（例：category=分类词），若指定多个分类用英文逗号分隔，最多支持五个分类，支持的分类词可参考[WebService API的相关说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getSuggestions(params: [GetSuggestionsParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#11)) | Promise | 获取输入关键字的补完与提示，帮助用户快速输入；搜索完成后resolve状态下返回[SuggestionResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#12)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| setPageSize(pageSize:Number) | this | 设置每页返回的结果数量 |
| setRegion(region: String) | this | 设置城市范围 |
| setRegionFix(regionFix: Boolean) | this | 设置是否扩大匹配 |
| setPolicy(policy: Number) | this | 设置检索策略 |
| setFilter(filter: String) | this | 设置筛选条件 |
| getPageSize() | Number | 获取每页返回的结果数量 |
| getRegion() | String | 获取城市范围 |
| getRegionFix() | Boolean | 获取是否扩大匹配 |
| getPolicy() | Number | 获取检索策略 |
| getFilter() | String | 获取筛选条件 |

##### GetSuggestionsParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| keyword | String | 是 | 希望获取输入提示的关键字 |
| location | TMap.LatLng | 否 | 定位坐标，传入后，若用户搜索关键词为类别词（如酒店、餐馆时），与此坐标距离近的地点将靠前显示 |
| getSubpois | Boolean | 否 | 是否返回子地点，如大厦停车场、出入口等取值：<br>false [默认]：不返回；<br>true：返回 |
| addressFormat | String | 否 | 地址格式，可选值：short，返回不包含省市区的短地址<br>（缺省侧为包含省市区的标准地址） |
| pageIndex | Number | 否 | 第x页，默认第1页 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### SuggestionResult

---

| 名称 |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- |
| status |  | Number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  | String | 是 | 状态说明 |
| count |  | Number | 是 | 结果总数（注：本服务一个查询条件最多返回100条结果） |
| data |  | Array（数组内各元素结构如下） | 是 | 提示词数组，每项为一个POI对象 |
|  | id | String | 是 | POI唯一标识 |
|  | title | String | 是 | 提示文字 |
|  | address | String | 是 | 地址 |
|  | province | String | 是 | 省 |
|  | city | String | 是 | 市 |
|  | adcode | String | 是 | 行政区划代码 |
|  | type | Number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | _distance | Number | 否 | 传入location（定位坐标）参数时，返回定位坐标到各POI的距离 |
|  | location | TMap.LatLng | 是 | 提示所述位置坐标 |
| sub_pois |  | Array（数组内各元素结构如下） | 否 | 子地点列表，仅在输入参数getSubpois=true时返回 |
|  | parent_id | String | 是 | 主地点ID，对应data中的地点ID |
|  | id | String | 是 | 地点唯一标识 |
|  | title | String | 是 | 地点名称 |
|  | address | String | 是 | 地址 |
|  | location | TMap.LatLng | 是 | 坐标 |
|  | adcode | Number | 是 | 行政区划代码 |
|  | city | String | 是 | 地点所在城市名称 |

#### 正逆地址解析

##### Geocoder

---

提供文字地址与经纬度之间的转换工具。

| 构造函数 |
| --- |
| new TMap.service.Geocoder() |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getAddress(params: [GetAddressParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#14)) | Promise | 提供由经纬度到文字地址及相关位置信息的转换能力；搜索完成后resolve状态下返回[AddressResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#17)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| getLocation(params: [GetLocationParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#15)) | Promise | 根据指定的文字地址转换为经纬度，并同时提供结构化的省市区地址信息；搜索完成后resolve状态下返回[LocationResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#18)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |

##### GetAddressParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| location | TMap.LatLng | 是 | 经纬度（GCJ02坐标系） |
| getPoi | Boolean | 否 | 是否返回周边地点（POI）列表，可选值：<br>false：不返回(默认)；<br>true：返回 |
| poiOptions | String | 否 | 周边POI列表控制参数，详见下方[poiOptions用法](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#16) |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### GetLocationParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| address | String | 是 | 地址（注：地址中请包含城市名称，否则会影响解析效果） |
| region | String | 否 | 地址所在城市（若地址中包含城市名称侧可不传） |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### Geocoder类的 poiOptions 用法

---

| 说明 | 示例 |
| --- | --- |
| 周边POI列表控制参数：<br>1 poiOptions=address_format=short<br>返回短地址，缺省时返回长地址<br>2 poiOptions=radius=5000<br>半径，取值范围 1-5000（米）<br>3 poiOptions=policy=1/2/3/4/5<br>控制返回场景，<br>policy=1[默认] 以地标+主要的路+近距离POI为主，着力描述当前位置；<br>policy=2 到家场景：筛选合适收货的POI，并会细化收货地址，精确到楼栋；<br>policy=3 出行场景：过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化<br>policy=4 社交签到场景，针对用户签到的热门 地点进行优先排序<br>policy=5 位置共享场景，用户经常用于发送位置、位置分享等场景的热门地点优先排序<br>4 注：本接口最多返回10条周边POI，如需更多请参见[地点搜索-周边推荐](https://lbs.qq.com/service/webService/webServiceGuide/webServiceSearch#5) | 【单个参数写法示例】：<br>poiOptions=address_format=short<br>【多个参数英文分号间隔，写法示例】：<br>poiOptions=address_format=short;radius=5000;policy=2 |

##### AddressResult

---

| 名称 |  |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | Number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | String | 是 | 状态说明 |
| request_id |  |  |  | String | 是 | 本次请求的唯一标识 |
| result |  |  |  | Object（对象结构如下） | 是 | 逆地址解析结果 |
|  | address |  |  | String | 是 | 以行政区划+道路+门牌号等信息组成的标准格式化地址 |
|  | formatted_addresses |  |  | Object（对象结构如下） | 否 | 结合知名地点形成的描述性地址，更具人性化特点 |
|  |  | recommend |  | String | 否 | 推荐使用的地址描述，描述精确性较高 |
|  |  | rough |  | String | 否 | 粗略位置描述 |
|  | address_component |  |  | Object（对象结构如下） | 是 | 地址部件，address不满足需求时可自行拼接 |
|  |  | nation |  | String | 是 | 国家 |
|  |  | province |  | String | 是 | 省 |
|  |  | city |  | String | 是 | 市 |
|  |  | district |  | String | 否 | 区，可能为空字串 |
|  |  | street |  | String | 否 | 街道，可能为空字串 |
|  |  | street_number |  | String | 否 | 门牌，可能为空字串 |
|  | ad_info |  |  | Object（对象结构如下） | 是 | 行政区划信息 |
|  |  | nation_code |  | String | 是 | 国家代码（ISO3166标准3位数字码） |
|  |  | adcode |  | String | 是 | 行政区划代码，规则详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | city_code |  | String | 是 | 城市代码，由国家码+行政区划代码（提出城市级别）组合而来，总共为9位 |
|  |  | name |  | String | 是 | 行政区划名称 |
|  |  | location |  | TMap.LatLng | 是 | 行政区划中心点坐标 |
|  |  | nation |  | String | 是 | 国家 |
|  |  | province |  | String | 是 | 省 / 直辖市 |
|  |  | city |  | String | 是 | 市 / 地级区 及同级行政区划 |
|  |  | district |  | String | 否 | 区 / 县级市 及同级行政区划 |
|  | address_reference |  |  | Object（对象结构如下） | 否 | 坐标相对位置参考 |
|  |  | famous_area |  | Object（对象结构如下） | 否 | 知名区域，如商圈或人们普遍认为有较高知名度的区域 |
|  |  |  | id | String | 是 | 地点唯一标识 |
|  |  |  | title | String | 否 | 名称/标题 |
|  |  |  | location | TMap.LatLng | 否 | 坐标 |
|  |  |  | _distance | Number | 否 | 此参考位置到输入坐标的直线距离 |
|  |  |  | _dir_desc | String | 否 | 此参考位置到输入坐标的方位关系，如：北、南、内 |
|  |  | business_area |  | Object | 否 | 商圈【注】：对象结构同 famous_area |
|  |  | town |  | Object（对象结构如下） | 否 | 乡镇街道 |
|  |  |  | id | String | 是 | 地点唯一标识 |
|  |  |  | title | String | 否 | 名称/标题 |
|  |  |  | location | TMap.LatLng | 否 | 坐标 |
|  |  |  | _distance | Number | 否 | 此参考位置到输入坐标的直线距离 |
|  |  |  | _dir_desc | String | 否 | 此参考位置到输入坐标的方位关系，如：北、南、内 |
|  |  | landmark_l1 |  | Object | 否 | 一级地标，可识别性较强、规模较大的地点、小区等 【注】对象结构同 famous_area |
|  |  | landmark_l2 |  | Object | 否 | 二级地标，较一级地标更为精确，规模更小 【注】对象结构同 famous_area |
|  |  | street |  | Object | 否 | 街道 【注】对象结构同 famous_area |
|  |  | street_number |  | Object | 否 | 门牌 【注】对象结构同 famous_area |
|  |  | crossroad |  | Object | 否 | 交叉路口 【注】对象结构同 famous_area |
|  |  | water |  | Object | 否 | 水系 【注】对象结构同 famous_area |
|  | poi_count |  |  | Number | 否 | 查询的周边poi的总数，仅在传入参数getPoi=1时返回 |
|  | pois |  |  | Array（数组内各元素结构如下） | 否 | 周边地点（POI）数组，数组中每个子项为一个POI对象 |
|  |  | id |  | String | 否 | 地点（POI）唯一标识 |
|  |  | title |  | String | 否 | 名称 |
|  |  | address |  | String | 否 | 地址 |
|  |  | category |  | String | 否 | 地点分类信息 |
|  |  | location |  | TMap.LatLng | 否 | 提示所述位置坐标 |
|  |  | ad_info |  | Object（对象结构如下） | 否 | 行政区划信息 |
|  |  |  | adcode | Number | 是 | 行政区划代码 |
|  |  |  | province | String | 是 | 省 |
|  |  |  | city | String | 是 | 市 |
|  |  |  | district | String | 是 | 区 |
|  |  | _distance |  | Number | 否 | 该POI到逆地址解析传入的坐标的直线距离 |

##### LocationResult

---

| 名称 |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | Number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | String | 是 | 状态说明 |
| result |  |  | Object（对象结构如下） | 是 | 地址解析结果 |
|  | title |  | String | 是 | 解析到坐标所用到的关键地址、地点 |
|  | location |  | TMap.LatLng | 是 | 解析到的坐标（GCJ02坐标系） |
|  | address_components |  | Object（对象结构如下） | 是 | 解析后的地址部件 |
|  |  | province | String | 是 | 省 |
|  |  | city | String | 是 | 市 |
|  |  | district | String | 是 | 区，可能为空字串 |
|  |  | street | String | 是 | 街道，可能为空字串 |
|  |  | street_number | String | 是 | 门牌，可能为空字串 |
|  | ad_info |  | Object（对象结构如下） | 是 | 行政区划信息 |
|  |  | adcode | String | 是 | 行政区划代码，规则详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  | similarity |  | Number | 是 | 即将下线，由reliability代替 |
|  | deviation |  | Number | 是 | 即将下线，由level代替 |
|  | reliability |  | Number | 是 | 可信度参考：值范围 1 &lt;低可信> - 10 &lt;高可信> 我们根据用户输入地址的准确程度，在解析过程中，将解析结果的可信度(质量)，由低到高，分为1 - 10级，该值>=7时，解析结果较为准确，&lt;7时，会存各类不可靠因素，开发者可根据自己的实际使用场景，对于解析质量的实际要求，进行参考 |
|  | level |  | Number | 否 | 解析精度级别，分为11个级别，一般>=9即可采用（定位到点，精度较高） 也可根据实际业务需求自行调整，完整取值表见[WebService API的相关说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceGeocoder) |

#### 路线规划

##### Driving

---

提供驾车路线规划服务，支持结合实时路况、少收费、不走高速等多种偏好，精准预估到达时间。

| 构造函数 |
| --- |
| new TMap.service.Driving(options) |

| 参数名称 | 类型 | 说明 |
| --- | --- | --- |
| options | Object | 驾车路线规划服务类配置参数对象规范见下表 |

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| policy | String | 否 | 检索策略<br>一、策略参数（以下三选一）<br>LEAST_TIME：[默认]参考实时路况，时间最短；<br>PICKUP：网约车场景 – 接乘客；<br>TRIP：网约车场景 – 送乘客<br>二、单项偏好参数<br>（可与策略参数并用，可多选，逗号分隔）<br>REAL_TRAFFIC：参考实时路况；<br>LEAST_FEE：少收费；<br>AVOID_HIGHWAY：不走高速；<br>NAV_POINT_FIRST： 该策略会通过终点坐标查找所在地点（如小区/大厦等），并使用地点出入口做为目的地，使路径更为合理 |
| mp | Boolean | 否 | 是否返回多种方案：<br>true：返回多种方案；<br>false：返回一种方案 |
| noStep | Boolean | 否 | 是否不需路线引导：<br>true： 不需路线引导；<br>false：需要路线引导 |
| plateNumber | String | 否 | 车牌号，填入后，路线引擎会根据车牌对限行区域进行避让，不填则不不考虑限行问题 |
| carType | Number | 否 | 车辆类型：<br>0：[默认]普通汽车；<br>1：新能源 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| search(params: [DrivingSearchParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#20)) | Promise | 搜索驾车路线；搜索完成后resolve状态下返回[DrivingPlan](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#21)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| setPolicy(policy: String) | this | 设置检索策略 |
| setMp(mp:Boolean) | this | 设置是否返回多种方案 |
| setNoStep(noStep: Boolean) | this | 设置是否不需路线引导 |
| setPlateNumber(plateNumber:String) | this | 设置车牌号 |
| setCarType(carType:String) | this | 设置车辆类型 |
| getPolicy() | String | 获取检索策略 |
| getMp() | Boolean | 获取是否返回多种方案的设置 |
| getNoStep() | Boolean | 获取是否不需路线引导的设置 |
| getPlateNumber() | String | 获取车牌号 |
| getCarType() | Number | 获取车辆类型 |

##### DrivingSearchParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| from | TMap.LatLng | 是 | 起点位置坐标 |
| to | TMap.LatLng | 是 | 终点位置坐标 |
| fromPoi | String | 否 | 起点POI ID，传入后，优先级高于from |
| heading | Number | 否 | [from辅助参数]在起点位置时的车头方向，数值型，取值范围0至360（0度代表正北，顺时针一周360度）；传入车头方向，对于车辆所在道路的判断非常重要，直接影响路线计算的效果 |
| speed | Number | 否 | [from辅助参数]速度，单位：米/秒，默认3； 当速度低于1.39米/秒时，heading将被忽略 |
| accuracy | Number | 否 | [from辅助参数]定位精度，单位：米，取>0数值，默认5；当定位精度>30米时heading参数将被忽略 |
| roadType | Number | 否 | [from辅助参数] 起点道路类型，可选值：<br>0 [默认]不考虑起点道路类型；<br>1 在桥上；2 在桥下；3 在主路；4 在辅路；5 在对面；6 桥下主路；7 桥下辅路 |
| fromTrack | TMap.LatLng[] | 否 | 起点轨迹：在真实的场景中，易受各种环境及设备精度影响，导致定位点产生误差，传入起点前段轨迹，可有效提升准确度；传入一个TMap.LatLng数组，其元素为轨迹中的点 |
| toPoi | String | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优；该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 |
| waypoints | TMap.LatLng[] | 否 | 为TMap.LatLng数组，其元素依序为途经的点 |
| avoidPolygon | TMap.LatLng[] [] | 否 | 为TMap.LatLng的二维数组，表示避让区域。第一层每个元素代表一个多边形避让区域，最多支持32个避让区域；第二层每个元素代表多边形中的一个顶点，每个区域最多可有9个顶点 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### DrivingPlan

---

| 参数 |  |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | Number | 是 | 状态码，正常为0 |
| message |  |  |  | String | 是 | 状态说明 |
| result |  |  |  | Object（对象结构如下） | 是 | 搜索结果 |
|  | routes |  |  | Array（数组内各元素结构如下） | 是 | 路线方案（设置getMp=1时可返回最多3条） |
|  |  | mode |  | String | 是 | 方案交通方式，固定值：“DRIVING” |
|  |  | tags |  | String[] | 否 | 方案标签，表明方案特色 示例：tags:[“LEAST_LIGHT”] |
|  |  | distance |  | Number | 是 | 方案总距离，单位：米 |
|  |  | duration |  | Number | 是 | 方案估算时间（结合路况），单位：分钟 |
|  |  | traffic_light_count |  | Number | 是 | 方案途经红绿灯个数 |
|  |  | toll |  | Number | 否 | 预估过路费（仅供参考），单位：元 |
|  |  | restriction |  | Object（对象结构如下） | 否 | 限行信息 |
|  |  |  | status | Number | 是 | 限行状态码： 0 途经没有限行城市，或路线方案未涉及限行区域；1 途经包含有限行的城市；3 [设置车牌] 已避让限行 ；4 [设置车牌] 无法避开限行区域（本方案包含限行路段） |
|  |  | polyline |  | TMap.LatLng[] | 是 | 方案路线坐标点串 |
|  |  | waypoints |  | Array（数组内各元素结构如下） | 否 | 途经点，顺序与输入waypoints一致 （输入waypoints时才会有此结点返回） |
|  |  |  | title | String | 否 | 途经点路名 |
|  |  |  | location | TMap.LatLng | 否 | 途经点坐标 |
|  |  | taxi_fare |  | Object（对象结构如下） | 否 | 预估打车费 |
|  |  |  | fare | Number | 否 | 预估打车费用，单位：元 |
|  |  | steps |  | Array（数组内各元素结构如下） | 是 | 路线步骤 |
|  |  |  | instruction | String | 是 | 阶段路线描述 |
|  |  |  | polyline_idx | Number[] | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name | String | 否 | 阶段路线路名 |
|  |  |  | dir_desc | String | 否 | 阶段路线方向 |
|  |  |  | distance | Number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc | String | 否 | 阶段路线末尾动作：如：左转调头 |
|  |  |  | accessorial_desc | String | 否 | 末尾辅助动作：如：到达终点 |

##### Bicycling

---

提供骑行路线规划服务。

| 构造函数 |
| --- |
| new TMap.service.Bicycling() |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| search(params: [BicyclingSearchParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#23)) | Promise | 搜索骑行路线；搜索完成后resolve状态下返回[BicyclingPlan](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#24)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |

##### BicyclingSearchParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| from | TMap.LatLng | 是 | 起点位置坐标 |
| to | TMap.LatLng | 是 | 终点位置坐标 |
| toPoi | String | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优；该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### BicyclingPlan

| 参数 |  |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | Number | 是 | 状态码，正常为0 |
| message |  |  |  | String | 是 | 状态说明 |
| result |  |  |  | Object（对象结构如下） | 是 | 搜索结果 |
|  | routes |  |  | Array（数组内各元素结构如下） | 是 | 路线方案 |
|  |  | mode |  | String | 是 | 方案交通方式，固定值：“BICYCLING” |
|  |  | distance |  | Number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | Number | 是 | 方案估算时间，单位：分钟 |
|  |  | direction |  | String | 是 | 方案整体方向 |
|  |  | polyline |  | TMap.LatLng[] | 是 | 方案路线坐标点串 |
|  |  | steps |  | Array（数组内各元素结构如下） | 是 | 路线步骤 |
|  |  |  | instruction | String | 是 | 阶段路线描述 |
|  |  |  | polyline_idx | Number[] | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name | String | 否 | 阶段路线路名 |
|  |  |  | dir_desc | String | 否 | 阶段路线方向 |
|  |  |  | distance | Number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc | String | 否 | 阶段路线末尾动作 |

##### Walking

---

提供步行路线规划服务。

| 构造函数 |
| --- |
| new TMap.service.Walking() |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| search(params: [WalkingSearchParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#26)) | Promise | 搜索自步行路线；搜索完成后resolve状态下返回[WalkingPlan](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#27)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |

##### WalkingSearchParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| from | TMap.LatLng | 是 | 起点位置坐标 |
| to | TMap.LatLng | 是 | 终点位置坐标 |
| toPoi | String | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优；该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### WalkingPlan

---

| 参数 |  |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | Number | 是 | 状态码，正常为0 |
| message |  |  |  | String | 是 | 状态说明 |
| result |  |  |  | Object（对象结构如下） | 是 | 搜索结果 |
|  | routes |  |  | Array（数组内各元素结构如下） | 是 | 路线方案 |
|  |  | mode |  | String | 是 | 方案交通方式，固定值：“WALKING” |
|  |  | distance |  | Number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | Number | 是 | 方案估算时间，单位：分钟 |
|  |  | direction |  | String | 是 | 方案整体方向 |
|  |  | polyline |  | TMap.LatLng[] | 是 | 方案路线坐标点串 |
|  |  | steps |  | Array（数组内各元素结构如下） | 是 | 路线步骤 |
|  |  |  | instruction | String | 是 | 阶段路线描述 |
|  |  |  | polyline_idx | Number[] | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name | String | 否 | 阶段路线路名 |
|  |  |  | dir_desc | String | 否 | 阶段路线方向 |
|  |  |  | distance | Number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc | String | 否 | 阶段路线末尾动作 |
|  |  |  | type | Number | 是 | 阶段路线的步行设施类型（type），包含： 0普通道路，1过街天桥，2地下通道，3人行横道 |

##### Transit

---

提供公交换乖路线规划服务。

| 构造函数 |
| --- |
| new TMap.service.Transit(options) |

| 参数名称 | 类型 | 说明 |
| --- | --- | --- |
| options | Object | 公交换乖路线规划服务类配置参数对象规范见下表 |

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| policy | String | 否 | 检索策略<br>1) 排序策略，以下四选一：<br>policy=LEAST_TIME：时间短（默认）；<br>policy=LEAST_TRANSFER：少换乘；<br>policy=LEAST_WALKING：少步行；<br>policy=RECOMMEND：推荐策略，结合步行、换乘、耗时等多方面综合排序结果（与腾讯地图APP默认策略一致）<br>2) 额外限制条件：<br>NO_SUBWAY：不坐地铁；<br>ONLY_SUBWAY：只坐地铁；<br>SUBWAY_FIRST：地铁优先；<br>3) 排序策略与额外条件可同时使用，如：<br>policy=LEAST_TRANSFER,NO_SUBWAY |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| search(params: [TransitSearchParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#29)) | Promise | 搜索公交换乘路线；搜索完成后resolve状态下返回[TransitPlan](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#30)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| setPolicy(policy: String) | this | 设置检索策略 |
| getPolicy() | String | 获取检索策略 |

##### TransitSearchParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| from | TMap.LatLng | 是 | 起点位置坐标 |
| to | TMap.LatLng | 是 | 终点位置坐标 |
| departureTime | Number | 否 | 出发时间，用于过滤掉非运营时段的线路，格式为Unix时间戳，默认使用当前时间 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### TransitPlan

---

| 参数 |  |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | Number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | String | 是 | 状态说明 |
| result |  |  |  | Object（对象结构如下） | 是 | 计算结果 |
|  | routes |  |  | Array（数组内各元素结构如下） | 是 | 路线方案 |
|  |  | distance |  | Number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | Number | 是 | 方案估算时间，单位：分钟 |
|  |  | bounds |  | Number | 是 | 整体路线的外接矩形范围，可在地图显示时使用， 通过矩形西南+东北两个端点坐标定义而面，示例： “39.901405,116.334023,39.940289,116.451720” |
|  |  | steps |  | Array（数组内各元素结构如下） | 是 | 一条完整公交路线可能会包含多种公共交通工具，各交通工具的换乘由步行路线串联起来，形成这样的结构（即 steps数组的结构）： [步行 , 公交 , 步行 , 公交 , 步行(到终点)] |
|  |  |  | mode | String | 是 | 本段交通方式，取值： <br>WALKING：步行 <br>TRANSIT：公共交通工具<br>不同的方式，返回不同的数据结构，须根据该参数值来判断以哪种结构进行解析，各类具体定义见[WebService API的相关说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute#5) |
|  |  |  | 其他字段 |  | 是 | 随mode不同有不同字段返回，见[WebService API的相关说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute#5)；其中凡为经纬度位置信息的，以TMap.LatLng格式输出。；凡为路线信息的，以TMap.LatLng格式的数组输出 |

#### 行政区划

##### District

---

本接口提供中国标准行政区划数据，可用于生成城市列表控件等功能时使用。

| 构造函数 |
| --- |
| new TMap.service.District(options) |

| 参数名称 | 类型 | 说明 |
| --- | --- | --- |
| options | Object | 行政区划数据服务类配置参数对象规范见下表 |

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| polygon | Number | 否 | 返回行政区划轮廓点串（经纬度点串）<br>注：本参数仅在keyword为adcode，且仅检索一个行政区划时生效<br>0：默认，不返回轮廓<br>1：包含海域，3公里抽稀粒度<br>2：纯陆地行政区划，可通过max_offset设置返回轮廓的抽稀级别 |
| maxOffset | Number | 否 | 轮廓点串的抽稀精度（仅对get_polygon=2时支持），单位米，可选值：<br>100 ：100米（当缺省id返回省级区划时，将按500米返回，其它级别正常生效）<br>500 ：500米<br>1000：1000米<br>3000：3000米 |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| list() | Promise | 获取省市区列表；搜索完成后resolve状态下返回[DistrictInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#34)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| getChildren(params: [GetChildrenParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#32)) | Promise | 获取指定行政区代码的下级行政区划；搜索完成后resolve状态下返回[DistrictInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#34)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| search(params: [SearchParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#33)) | Promise | 以关键字搜索行政区划；搜索完成后resolve状态下返回[DistrictInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#34)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |
| setPolygon(polygon: Number) | this | 设置是否获取行政区范围多边形数据 |
| setMaxOffset(maxOffset: Number) | this | 设置多边形数据精度 |
| getPolygon() | Number | 获取是否获取行政区范围多边形数据 |
| getMaxOffset() | Number | 获取多边形数据精度 |

##### GetChildrenParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| id | String | 否 | 父级行政区划ID（adcode），缺省时返回一级行政区划，也就是省级 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### SearchParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| keyword | String | 是 | 搜索关键词：<br>1.支持输入一个文本关键词<br>2.支持多个行政区划代码(adcode)，英文逗号分隔 |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### DistrictInfo

---

| 名称 |  |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | Number | 是 | 状态码，0为正常，其它为异常 |
| message |  |  |  | String | 是 | 状态说明 |
| data_version |  |  |  | Number | 是 | 行政区划数据版本，便于您判断更新 |
| result[] |  |  |  | Array | 是 | 结果数组 |
|  | 其下数组项 |  |  | Array（数组内各元素结构如下） | 否 | 第0项，代表一级行政区划，第1项代表二级行政区划，以此类推；使用getChildren接口时，仅为指定父级行政区划的子级区划 |
|  |  | id |  | String | 是 | 行政区划唯一标识（adcode） |
|  |  | name |  | String | 是 | 简称，如“内蒙古” |
|  |  | fullname |  | String | 是 | 全称，如“内蒙古自治区” |
|  |  | location |  | TMap.LatLng | 是 | 经纬度 |
|  |  | pinyin |  | String[] | 否 | 行政区划拼音，每一下标为一个字的全拼如： [“nei”,“meng”,“gu”] |
|  |  | cidx |  | Number[] | 否 | 子级行政区划在下级数组中的下标位置 |
|  |  | polygon |  | Array | 否 | 该行政区划的轮廓经纬度点串（当使用getPolygon=1或2时返回），数组每一项为一个多边形，一个行政区划可以由多块多边形组成 |
|  |  |  | 其下数组项 | TMap.LatLng[] | 否 | 每个数组为一个轮廓多边形点串 |

#### IP定位

##### IPLocation

---

通过终端设备IP地址获取其当前所在地理位置，精确到市级，常用于显示当地城市天气预报、初始化用户城市等非精确定位场景。

| 构造函数 |
| --- |
| new TMap.service.IPLocation() |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| locate(params: [LocateParams](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#36)) | Promise | 通过终端设备IP地址ip获取其当前所在地理位置；搜索完成后resolve状态下返回[IPLocationResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#38)，reject状态下返回[ErrorResult](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService#37) |

##### LocateParams

---

| 名称 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| ip | String | 否 | IP地址，缺省时会使用请求端的IP |
| servicesk | String | 否 | 签名校验<br>开启WebServiceAPI签名校验的必传参数，只需要传入生成的SK字符串即可，不需要进行MD5加密操作 |

##### IPLocationResult

---

| 名称 |  |  | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | Number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | String | 是 | 对status的描述 |
| result |  |  | Object（对象结构如下） | 是 | IP定位结果 |
|  | ip |  | String | 是 | 用于定位的IP地址 |
|  | location |  | TMap.LatLng | 是 | 定位坐标 |
|  | ad_info |  | Object（对象结构如下） | 是 | 定位行政区划信息 |
|  |  | nation | String | 是 | 国家 |
|  |  | province | String | 是 | 省 |
|  |  | city | String | 否 | 市 |
|  |  | district | String | 否 | 区 |
|  |  | adcode | Number | 是 | 行政区划代码 |

##### ErrorResult

---

| 名称 | 类型 | 是否必带 | 说明 |
| --- | --- | --- | --- |
| status | Number | 是 | 状态码 |
| message | String | 是 | 错误信息 |

### 1.39 附加库：地图视角附加库

#### 地图视角附加库

---

该附加库提供以观察者视角操作地图的能力。在`Map`类上扩展了以下方法进行观察者视角到地图视角的换算：

#### Map 扩展方法

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| getMapViewWhenLookFrom(position:[LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), rotation: Number[]) | MapView | 指定观察者所在位置及三轴方向上的旋转角度，获取地图视角。`position`为观察者位置，需明确高度；`rotation`为XYZ三轴上的旋转角度，格式为`[x, y, z]`，默认为`[0, 0, 0]`。[查看示例](https://lbs.qq.com/webDemoCenter/glAPI/glCityView/glSkyView) |
| lookFrom(position: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1), rotation: Number[], easeOpts: EaseOptions) | this | 将地图变换到指定观察者视角，`position`及`rotation`参数说明同`getMapViewWhenLookFrom` |

#### MapView 对象规范

---

MapView为地图视角描述对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| center | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 地图中心点经纬度 |
| zoom | Number | 地图缩放级别 |
| rotation | Number | 地图在水平面上的旋转角度 |
| pitch | Number | 地图俯仰角度，取值范围为0~80 |
| roll | Number | 地图左右倾斜角度，取值范围为(-90, 90) |

### 1.40 附加库：模型库

#### GLTFModel

---

GLTFModel用于创建GLTF模型对象，叠加在地图上进行显示。默认以zoom=20的缩放比例显示模型数据。

| 构造函数 |
| --- |
| new TMap.model.GLTFModel(options: ModelOptions ); |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setPosition(position: [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | this | 设置模型锚点所在的经纬度坐标。 |
| setAnchor(anchor: Number[]) | this | 设置模型锚点。 |
| setRotation(rotation: Number[]) | this | 设置模型旋转角度。 |
| setScale(scale: Number l Number[]) | this | 设置模型缩放比例。 |
| setMask(mask:[LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | this | 设置模型遮罩区域。 |
| getPosition() | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取模型锚点所在的经纬度坐标。 |
| getAnchor() | Number[] | 获取模型锚点坐标。 |
| getRotation() | Number[] | 获取模型旋转角度。 |
| getScale() | Number[] | 获取模型缩放比例。 |
| getMask() | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取模型遮罩区域。 |
| addTo(map: [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 将模型添加到指定地图对象上。 |
| remove() | this | 将模型从地图上删除。 |
| destroy() | this | 销毁模型对象。 |
| show() | this | 显示模型。 |
| hide() | this | 隐藏模型。 |
| moveAlong(param: ModelMoveAlongParam) | this | 模型的沿线移动方法（使用该方法需要引入geometry附加库）。 |
| stopMove() | this | 停止移动，尚未完成的动画会被取消，并触发`move_stopped`事件；已经完成的动画不会触发`move_stopped`事件 。 |
| pauseMove() | this | 暂停模型移动的动画效果 。 |
| resumeMove() | this | 重新开始模型移动的动画效果。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |
| startAnimation(keyFrames:[GLTFKeyFrame[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#gltfkeyframe), opt:[AnimationOptions{})](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#animation) | this | 开始关键帧动画。 |
| stopAnimation() | this | 停止关键帧动画 。 |
| pauseAnimation() | this | 暂停关键帧动画。 |
| resumeAnimation() | this | 恢复关键帧动画。 |

**事件：**
监听事件通过on、off方法绑定与解绑。

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| loaded | [ModelLoadEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#loadevent) | 模型资源加载完成。 |
| loading | [ModelLoadEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#loadevent) | 模型资源加载中。 |
| load_failed | [ModelLoadEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#loadevent) | 模型资源加载失败。 |
| click | [ModelMouseEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#mouseEvent) | 点击模型时触发。 |
| moving | [ModelMovingEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#modelMovingEvent) | 模型在执行moveAlong动画时触发事件。 |
| move_end |  | 模型执行moveAlong动画结束时触发事件。 |
| move_stopped |  | 模型执行moveAlong动画被停止时触发事件。 |

#### ModelOptions

---

创建模型对象的配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| url | String | 模型资源url。 |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示模型的地图。 |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 模型锚点所对应的经纬度坐标。 |
| id | String | （可选）模型唯一标识。 |
| anchor | Number[] | （可选）模型锚点坐标，锚点为模型局部坐标系中的一个点，与地图经纬度坐标点对齐，锚点格式为[x, y, z]，默认为[0, 0, 0]。 |
| rotation | Number[] | （可选）模型XYZ三轴上的旋转角度，格式为[x, y, z]，默认为[0, 0, 0]。 |
| scale | Number l Number[] | （可选）模型在XYZ三轴上的缩放比例。若为数字，则三轴均以该比值进行缩放；若为数组，则可分别指定三轴缩放比例，格式为[x, y, z]。默认为1。 |
| mask | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | （可选）模型遮罩，该坐标点串形成的封闭区域将不显示底图建筑及POI。 |
| namedAnimationsEnabled | Boolean | （可选）是否激活模型内置动画，默认为false |

#### ModelMoveAlongParam

---

模型沿线移动参数对象规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| path | [PathPoint](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#pathpoint)[] | 移动过程中每个节点的位置及时间状态。 |
| duration | Number | 完成一次移动所需的时间，单位为ms。 |
| loop | Number | 移动循环的次数，若为`Infinity`则无线循环，默认为1。 |
| degreeToNorth | Number | 将模型朝向正北需要在z轴上旋转的角度，默认为0。 |

#### PathPoint

---

模型沿线移动路径节点。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 路径节点经纬度 |
| timestamp | Number | 路径节点时间戳 |

#### ModelLoadEvent 对象规范

---

模型对象的加载事件返回对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| target | Model | 事件的目标模型对象。 |
| error | Error | 加载失败的错误对象，load_failed事件返回 。 |
| progress | Number | 加载进度，取值范围在0～1之间，loading事件返回 。 |
| loaded | Number | 已加载的字节数，loading事件返回。 |
| total | Number | 总字节数，loading事件返回 。 |

#### ModelMouseEvent 对象规范

---

模型对象的鼠标事件返回对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 事件的类型。 |
| target | Model | 事件的目标模型对象。 |

#### ModelMovingEvent 对象规范

---

模型沿线移动中返回的事件对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| passedPath | [PathPoint](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#pathpoint)[] | 模型走过的路径的坐标串。 |
| rotation | Number[] | 模型当前的旋转角度。 |

#### AnimationOptions 对象规范

---

动画参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| duration | Number | 动画周期时长，单位为ms，默认为1000。 |
| loop | Number | 动画周期循环次数，若为`Infinity`则无限循环，默认为1。 |

#### GLTFKeyFrame 对象规范

---

GLTF模型关键帧对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| percentage | Number | 动画过程中该关键帧的百分比，取值范围为0~1。 |
| position | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 模型位置经纬度。 |
| scale | Number/Number[] | 模型缩放级别。 |
| rotation | Number[] | 模型在[x,y,z]上的旋转角度。 |
| anchor | Number[] | 模型锚点。 |

#### Tileset3D

---

`Tileset3D`用于创建3DTiles模型对象，叠加在地图上进行显示

| 构造函数 |
| --- |
| new TMap.model.Tileset3D(options:[Tileset3DOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Tileset3DOptions)); |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMask(mask: [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1)) | this | 设置模型遮罩 |
| getMask() | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取模型遮罩 |
| getPosition() | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 获取模型位置 |
| addTo(map: Map) | this | 将模型添加到指定地图对象上 |
| destroy() | this | 销毁模型对象 |
| show() | this | 显示模型 |
| hide() | this | 隐藏模型 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| initialized | - | 模型索引初始化完成后执行的事件，此事件只触发一次 |
| loaded | - | 模型资源加载完成，当视图范围内所有瓦片加载完成后触发的，这个事件会被多次触发 |
| load_failed | Error | 模型资源加载失败 |
| click | [ClickEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Tileset3DMouseEvent) | 点击模型时触发 |
| update | - | 模型更新，如拖拽、缩放等操作使场景的模型数据更新时触发 |

#### Tileset3DOptions

---

创建 3DTiles 模型对象的配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| url | String | 3DTiles 模型资源 url |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 显示模型的地图 |
| id | String | （可选）模型唯一标识 |
| coordType | String | （可选）模型所使用的地图坐标系类型，默认为’gcj02’, 可选’wgs84’ |
| mask | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | （可选）模型遮罩，该遮罩形成的封闭区域将不显示底图建筑及POI |
| offset | Number[] | （可选）Tileset3D 偏移坐标，格式为[x, y, z]，单位米，默认为[0, 0, 0] |

#### Tileset3DMouseEvent 对象规范

---

Tileset3D 单体模型鼠标事件返回对象。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 事件类型 |
| target | Tileset3D | 事件的目标对象 |
| originalEvent | * | 浏览器原生的事件对象 |
| position | LatLng | 事件触发的经纬度坐标及高度 |

#### Marker3D

---

`Marker3D`用于创建表示地图上3D样式的标注点。

| 构造函数 |
| --- |
| new TMap.model.Marker3D(options: [Marker3DOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DOptions)); |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:Map) | this | 设置地图对象，如果map为null意味着将多个Marker3D同时从地图中移除 |
| setGeometries(geometries: [Marker3DGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry)) | this | 更新3D标注点数据，如果参数为null或undefined不会做任何处理 |
| setStyles(styles: [Marker3DStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyleHash)) | this | 设置Marker3D图层相关样式信息，如果参数为null或undefined不会做任何处理 |
| setVisible(visible: Boolean) | this | 设置图层是否可见 |
| getMap() | Map | 获取地图对象，若为空返回null |
| getGeometries() | [Marker3DGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry) | 获取点数据 |
| getStyles() | [Marker3DStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyleHash) | 获取图层相关样式信息 |
| getVisible() | Boolean | 获取可见状态 |
| getGeometryById(id:String) | [Marker3DGeometry](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry) | 根据点数据id来获取点数据 |
| updateGeometries(geometry: [Marker3DGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry)) | this | 更新3D标注点数据，如果geometry的id存在于多点标注的集合中，会更新对id的数据，如果之前不存在于集合中，会作为新的点标注添加到集合中；如果参数为null或undefined不会做任何处理 |
| add(geometries: [Marker3DGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry)) | this | 向图层中添加3D标注点，如果geometry的id已经存在集合中，则该geometry不会被重复添加，如果geometry没有id或者id不存在于集合中会被添加到集合，没有id的geometry会被赋予一个唯一id；如果要添加到集合中的标注存在重复id，这些3D标注点会被重新分配id；如果参数为null或undefined不会做任何处理 |
| remove(ids: String[]) | this | 移除指定id的3D标注点，如果参数为null或undefined不会做任何处理 |
| destroy() | void | 销毁图层对象 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 点击事件 |
| dblclick | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 双击事件 |
| mousedown | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下时触发，只在桌面浏览器中触发 |
| mouseup | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图区域中左键按下又弹起时触发，只在桌面浏览器中触发 |
| mousemove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 鼠标在地图上移动时触发，只在桌面浏览器中触发 |
| touchstart | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸开始时触发，只在移动浏览器中触发 |
| touchmove | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸移动时触发，只在移动浏览器中触发 |
| touchend | [GeometryOverlayEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapEvent#3) | 在地图区域触摸结束时触发，只在移动浏览器中触发 |

#### Marker3DOptions 对象规范

---

创建 3DMarker 对象的配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 图层id，若没有会自动分配一个 |
| map | Map | 显示Marker3D图层的底图 |
| styles | [Marker3DStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyleHash) | 点标注的相关样式 |
| geometries | [Marker3DGeometry[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DGeometry) | 点标注数据数组 |

#### Marker3DStyleHash 对象规范

---

一个key-value形式对象, 表示Marker3D图层的相关样式信息，key使用字符串，value是 Marker3DStyle对象。

#### Marker3DStyle

---

Marker3DStyle 表示应用于Marker3D图层的样式类型。

| 构造函数 |
| --- |
| new TMap.model.Marker3DStyle(options: [Marker3DStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyleOptions)); |

#### Marker3DStyleOptions

---

Marker3DStyle配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | Marker3D类型(location / radiation / maglev), 默认为location(标记点) |
| scale | Number | 模型在XYZ三轴上的缩放比例。三轴均以该比值进行缩放, 默认为1。 |
| color | String | 可选，Marker3D颜色属性，支持`rgb()`，`#RRGGBB`等形式，location默认为`#D81611`，maglev默认为`#1DFAF2`，radiation默认为`#E5811C` |

#### Marker3DGeometry

---

Marker3D点图形数据。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| id | String | 点图形数据的标志信息，不可重复，若id重复后面的id会被重新分配一个新id，若没有会随机生成一个 |
| styleId | String | 对应 [Marker3DStyleHash](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3DStyleHash) 中的样式id，如果样式表中没有包含geometry指定的styleId，则该geometry使用默认样式绘制 |
| position | LatLng | 3D标注点位置 |
| properties | Object | 3D标注点的属性数据 |

### 1.41 附加库：天气图层

#### 天气图层

该附加库用于创建天气图层 ，用户传入对应瓦片key、tileUrl、 time和天气图类型，即可生成对应的气象图效果，当前支持云图、温度图、低云图三种类型。

| 构造函数 |
| --- |
| new TMap.weather.WeatherLayer([options](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#1)) |

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| options | [WeatherLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#2) | 天气图层参数 |

#### weatherLayerOptions 对象规范

天气图层配置参数。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 展示图层的地图对象 |
| tileUrl | string | 天气数据上传后返回的瓦片服务地址 |
| weatherType | [WEATHER_TYPE](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#3) | 标识灰度图色值类型，类型常量见TMap.constants.WEATHER_TYPE，目前已知有云图 CLOUD ，温度 TEMPRATURE,低云LOWCLOUD |
| time | string | 数据时间点，字符串类型 |
| key | string | 用户上传瓦片后返回的数据标识key |
| colorMap | [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 色系映射方案，配置渐变色，当前图层下GradientColor 不支持设置angle，默认为0， |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，不填默认3 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示， 不填默认20 |
| maxDataZoom | Number | 最大数据层级，当缩放层级大于该值时不再加载新数据，而是以此层级数据拉伸进行展示（最大拉伸等级为9级），默认为等于maxZoom |
| enableBubble | Boolean | 是否将图层的鼠标事件冒泡到地图上，默认值为true。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [WeatherLayerEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#2) | 鼠标左键单击图层时触发 |
| hover | [WeatherLayerEvent](https://lbs.qq.com/webApi/javascriptGL/glDoc/glWeatherLayer#2) | 鼠标在图层上悬停位置改变时触发 |

#### WeatherLayerEvent 对象规范

天气图层事件返回参数规范。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| value | Number | 事件发生位置的对应图层属性值，如云图、低云图代表云量，温度图代表温度（摄氏度） |
| rgba | Array | 返回灰度瓦片的像素值（注： 不是当前渲染瓦片的像素颜色值），如[255,255,255, 1] |
| latLng | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 事件发生时的经纬度坐标 |
| point | Object | 事件发生时的屏幕位置，返回{x:Number, y:Number}格式 |
| type | String | 事件类型 |
| target | Object | 事件的目标对象 |
| originalEvent | MouseEvent 或 TouchEvent | 浏览器原生的事件对象 |

#### TMap.weather.constants.WEATHER_TYPE 常量说明

天气图层类型常量。

| 常量 | 说明 |
| --- | --- |
| WEATHER_TYPE.CLOUD | 云图 |
| WEATHER_TYPE.TEMPERATURE | 温度层 |
| WEATHER_TYPE.LOW_CLOUD | 低云图 |

### 1.42 附加库：矢量数据图层

#### GeoJSONLayer

---

GeoJSONLayer 用于解析、加载GeoJSON格式的数据

| 构造函数 |
| --- |
| new TMap.vector.GeoJSONLayer(options: GeoJSONLayerOptions); |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map:Map) | this | 设置展示数据的地图对象，如果map为null意味着将GeoJSON数据从地图中移除 |
| setVisible(visible: Boolean) | this | 设置GeoJSON数据是否可见 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| setData(data:Object) | this | 切换图层数据源 |
| getGeometryOverlay(type: String) | [MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)`\|`[MultiPolyline](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1) `\|`[MultiPolygon](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#7) | 获取GeoJSON数据的指定类型图层，type支持的值有：‘marker’、‘polyline’、‘polygon’ |
| getId() | string | 获取图层的id。 |

#### GeoJSONLayerOptions

GeoJSONLayer配置参数

| 参数名 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 加载GeoJSON的地图对象 |
| data | Object | [GeoJSON标准格式](https://geojson.org/)的数据 |
| zIndex | Number | 图层绘制顺序，默认为1，有效范围为[1, 9999] |
| minZoom | Number | 最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3 |
| maxZoom | Number | 最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20 |
| markerStyle | [MarkerStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#4) | GeoJSON数据中点状要素的样式，如果参数为null不会显示和创建点状要素 |
| polylineStyle | [PolylineStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#4) | GeoJSON数据中线状要素的样式，如果参数为null不会显示和创建线状要素 |
| polygonStyle | [PolygonStyle](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#9) | GeoJSON数据中面状要素的样式，如果参数为null不会显示和创建面状要素 |

#### MVTLayer

---

​ 用于创建符合mapbox-vector-tile标准的图层对象，叠加在地图上进行显示；**注意，添加MVTLayer后不支持地图设置中心点偏移**。

| 构造函数 |
| --- |
| new TMap.vector.MVTLayer(options: [MVTLayerOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glVectorDataLayer#MVTLayerOptions)); |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setMap(map: Map/Null) | this | 将图层添加到地图上 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序 |
| getZIndex() | this | 获取图层的zindex |
| getId() | string | 获取图层的id |
| setStyle(style: String/JSON) | this | 设置样式，是一个符合 Mapbox 样式规范 的 JSON 对象，或者是一个指向该 JSON 的 URL 地址 |
| addLayer(params: MVTParams) | id | 添加mvt图层，返回图层id，此处图层指mvt的标准图层，`MVTParams`符合Mapbox样式规范的[图层定义](https://docs.mapbox.com/mapbox-gl-js/style-spec/layers/) |
| removeLayer(id: String) | this | 移除mvt图层 |
| getLayers() | id[] | 返回当前加载的所有mvt图层id |

#### MVTLayerOptions对象规范

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| map | Map | 显示图层的地图 |
| id | String | 图层id |
| style | String/JSON | 非必填，是一个符合 Mapbox 样式规范 的 JSON 对象，或者是一个指向该 JSON 的 URL 地址 |
| zIndex | Number | 图层绘制顺序，默认为0 |

### 1.43 环境检测

#### Brower

`Brower`用于环境检测。

**属性**

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| userAgent | String | 当前浏览器的userAgent信息 |
| isMobileDevice | Boolean | 是否运行在移动设备 |
| platform | String | 平台类型，如：‘Windows’、‘Mac’、‘iPhone’、‘Android’、‘Linux’ |
| isWindowsDevice | Boolean | 是否运行在windows设备 |
| isIosDevice | Boolean | 是否运行在iOS设备 |
| isIPad | Boolean | 是否运行在iPad |
| isIPhone | Boolean | 是否运行在iPhone |
| isAndroidDevice | Boolean | 是否运行在安卓设备 |
| isAndroid23 | Boolean | 是否运行在安卓4以下系统 |
| isChrome | Boolean | 是否运行在Chrome浏览器 |
| isFirefox | Boolean | 是否运行在火狐浏览器 |
| isSafari | Boolean | 是否运行在Safari浏览器 |
| isWeChat | Boolean | 是否运行在微信 |
| isUC | Boolean | 是否运行在UC浏览器 |
| isQQ | Boolean | 是否运行在QQ或者QQ浏览器 |
| isIE | Boolean | 是否运行在IE浏览器 |
| isEdge | Boolean | 是否运行在Edge浏览器 |
| isMiniProgram | Boolean | 是否运行在微信小程序 |
| isMiniProgramMobile | Boolean | 是否运行在微信小程序移动端 |
| isMiniProgramPC | Boolean | 是否运行在微信小程序pc端 |
| isMobileWebkit | Boolean | 是否运行在支持Webkit移动端浏览器 |
| isMobileWebkit3d | Boolean | 是否运行在支持Css3D的Webkit移动端浏览器 |
| isRetinaDevice | Boolean | 是否运行在高清屏幕设备，devicePixelRatio>1 |
| isTouchDevice | Boolean | 是否运行在触屏设备 |
| isWebkit | Boolean | 是否运行在webkit浏览器 |
| isSupportLocalStorage | Boolean | 运行环境是否支持LocaStorage |
| isSupportGeolocation | Boolean | 运行环境是否支持Geolocation |
| isSupportWebkit3d | Boolean | 是否运行在支持Css3D的Webkit浏览器 |
| isSupportGecko3d | Boolean | 是否运行在支持Css3D的gecko浏览器 |
| isSupportAny3d | Boolean | 是否运行在支持Css3D的浏览器 |
| isSupportCanvas | Boolean | 运行环境是否支持canvas |
| isSupportSvg | Boolean | 运行环境是否支持svg |
| isSupportVML | Boolean | 运行环境是否支持vml |
| isSupportWorker | Boolean | 运行环境是否支持WebWorker |
| isSupportWebsocket | Boolean | 运行环境是否支持WebSocket |
| isSupportIndexDB | Boolean | 运行环境是否支持IndexDB |
| isSupportWebGL | Boolean | 运行环境是否支持webgl |
| isSupportWebGL2 | Boolean | 运行环境是否支持webgl 2.0 |

### 1.44 更新日志

#### 2026-08-27 v1.8.2.3

**功能优化：**

- 优化海外瓦片图展示效果
- 比例尺控件适配问题修复
- Map新增setOverseaMapStyle和getOverseaMapStyle方法控制海外图样式切换

#### 2026-02-03 v1.8.0.2

**功能优化：**

- 优化海外瓦片图展示效果
- 优化地图容器持续resize的渲染效果

#### 2026-01-22 v1.7.11.3

**新增功能：**

- MapOptions中新增overseaEnabled属性控制是否启用海外图
- Map新增setOverseaEnabled和getOverseaEnabled方法控制海外图瓦片的显隐
- Map新增getMapApprovalNumber方法获取审图号

**功能优化：**

- 优化GeometryOverlay某些场景的稳定性
- 优化底图poi碰撞展示效果

#### 2026-01-15 v1.7.10.9

**功能优化：**

- 优化地图resize过程图面效果
- 优化未设置地图容器宽高时的显示效果

#### 2026-01-08 v1.7.10.6

- 优化样式切换稳定性

#### 2025-11-26 v1.7.9.2

**新增功能：**

- Map增加setBackgroundColor方法

#### 2025-10-27 v1.7.8.2

**新增功能：**

- RenderOptions中增加forceGlobalAntialias强制开启全局抗锯齿

**功能优化：**

- 优化Tileset3D点击位置精确度
- 优化带高度的覆盖物与底图碰撞效果

#### 2025-10-10 v1.7.7.7

**新增功能：**

- MultiMarker、MultiPolyline、MultiPolygon增加geometry_processed事件，在数据处理完成后触发

**功能优化：**

- 优化Map的tilesloaded触发逻辑

#### 2025-09-08 v1.7.7.5

**功能优化：**

- 优化MultiMarker点击交互
- 优化编辑工具的多边形分割功能
- 优化底图poi碰撞效果
- 优化覆盖物与底图碰撞效果

#### 2025-06-23 v1.7.7.3

**新增功能：**

- MultiLabel支持设置描边宽度

**功能优化：**

- 优化MultiLabel描边效果
- 优化样式稳定性
- 优化Marker点击效果
- 优化编辑器2d场景效果

#### 2025-04-27 v1.7.6

**新增功能：**

- 几何覆盖物上新增disableInteractive控制是否参与交互事件，部分场景可提升性能
- 几何覆盖物上新增isStopPropagation控制是相关交互事件是否冒泡到Map上
- ImageTileLayerOptions中getTileUrl支持Promise异步返回url
- ImageTileLayerOptions新增isMainThreadLoaded属性在主线程发起请求
- ImageTileLayerOptions新增maxDataZoom控制数据拉伸层级
- 编辑器支持传入checkShape方法在绘制、编辑过程中实时校验数据合法性
- 编辑器新增snapPolyStartPointOnDrawing支持线、面绘制过程中吸附初始点

**功能优化：**

- 优化GLTFModel进行moveAlong移动的效果

#### 2025-02-25 v1.7.5

**新增功能：**

- 编辑工具支持[modifierShapeMode](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#MODIFIER_SHAPE_MODE)参数设置采用GL模式编辑图形，提升大数据量下的编辑性能
- 编辑工具支持[enableKeyboardDelete、enableKeyboardCtrl、enableKeyboardEsc](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#3)等参数控制禁用默认键盘事件
- 编辑工具支持[enableUndoDraw](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#3)参数控制否是禁用绘制过程中使用Ctrl+z的撤销功能
- 测量工具支持通过[remove](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#7)方法移除测量结果

**功能优化：**

- 优化地图2D模式下渲染性能
- 优化编辑工具性能
- 优化MultiPolygon渲染性能
- 优化MultiPolygon在编辑过程中的渲染效果

#### 2025-01-06 v1.7.4

**新增功能：**

- [支持代理服务转发方式传入key](https://lbs.qq.com/webApi/javascriptGL/glGuide/glKeyDelegate)
- 路况底图支持自定义[颜色和线宽度](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#7)

**功能优化：**

- 优化点覆盖物在事件回调中setMap(null)报错问题
- 优化多个个性化样式渲染效果
- 优化极端场景线擦除渲染效果
- 优化专网部署时个性化样式渲染效果
- 优化地图拖动时控件效果
- 优化大图片做marker时的渲染问题
- 优化ImageTileLayer在部分安卓机瓦片接缝处渲染效果

#### 2024-10-22 v1.7.3

**新增功能：**

- Marker支持设置[文字背景色、边框、圆角](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6)
- 新增[Browser](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocBrowser)对象，支持环境检测
- DOMOverlayOptions新增[isStopPropagation](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#2)属性，支持阻止事件冒泡到地图的设置
- 室内图[IndoorBuilding](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2)增加图块拉伸、隐藏室内POI功能
- [ImageTileLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#1)支持destroy方法

**功能优化：**

- 优化经典样式的地图文字渲染效果和渲染性能
- 优化个性化样式下poi文字换行效果
- 优化室内图渲染效果
- 优化多地图场景内存占用
- 优化Polyline开启抽希时的渲染效果和内存占用
- 优化Marker在带有换行文字场景下增删改问题
- 优化小车移动在极端场景下效果
- 优化DOMOverlay在低版本浏览器上的兼容性问题
- 优化极端场景下覆盖物与地图的销毁问题
- 优化点聚合数据更新效果
- 优化GLTF模型销毁效果

#### 2024-07-29 v1.7.1

**新增功能：**

- [几何计算库](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocGeometry)增加9个工具方法
- [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)新增setCursorStyle、getCursorStyle方法，可以设置、获取鼠标样式
- [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)新增destroyed、context_lost事件，可以监听地图销毁、绘图上下文丢失
- 新增3D版实时轨迹模拟功能可用于交通行业类项目交付，相关需求可提工单进行商务联系

**功能优化：**

- 优化地图资源占用，降低某些机型在多地图场景下白屏概率
- 优化鉴权逻辑，降低网络抖动影响
- 优化Polyline相互压盖时渲染效果、线擦除效果
- 优化覆盖物事件触发逻辑
- 优化Map设置offset后大俯仰角下的渲染效果
- 优化超大画布下地图渲染效果

#### 2024-06-12 v1.7.0

**新增功能：**

- [mapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#2) 支持地图zoom设置到22级；
- MarkerStyle [MarkerStyleOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#6) 新增enableRelativeScale、relativeScaleOptions支持Marker随地图放大缩小；

**功能优化：**

- 优化基础地图、点线面覆盖物的抗锯齿效果；
- 优化基础地图、Polyline在大俯仰角下的碎线问题；
- 优化地图旋转后道路文字渲染效果；
- 优化个性化样式文字渲染效果；
- 优化大屏幕下小比例尺展示地图时的接边效果
- 覆盖物增删改性能提升50%以上
- 点标记、文本标记碰撞性能提升50%以上

#### 2024-03-06 v1.6.6

**新增功能：**

- [mapOptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#2) 增加 touchZoomable 用于启用或禁用手势捏合缩放功能；
- PolylineStyle [Arrowoptions](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#5) 增加 animSpeed 用于控制箭头动画速度；
- MultiPolyline [options](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#2) 增加 enableSimplify 用于控制Polyline抽稀；
- 升级地图道路渲染及楼块渲染方案，提升渲染性能及效果；

**功能修复：**

- 修复地图加入模型后地图工具附加库的测量线消失的异常问题；
- 修复矩形宽高异常的问题；
- 修复rotatable禁止旋转后H5下不生效的异常问题；
- 修复label图层调用getLabelBoxes方法报错的异常问题；

#### 2023-12-21 v1.6.5

**新增功能：**

- 模型附加库新增 [Tileset3D](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Tileset3D) 支持创建3DTiles模型对象，叠加在地图上进行显示
- 模型附加库新增 [Marker3D](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel#Marker3D) 支持创建3D样式的标注点
- 地图新增 [天空盒](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#SkyOptions) 功能，支持设置天空背景

**BUG修复：**

- 修复GeometryEditor（地图工具附加库） 多边形重叠时无法删除节点的异常问题
- 修复GeometryEditor（地图工具附加库） 多边形删除节点数量小于3时的异常问题
- 修复MarkerCluster在地图3层级时移动到地图边界消失的异常问题
- 修复MultiMarker在地图层级较大时左右抖动的异常问题
- 修复Windows下鼠标滚轮无法缩放到最小限制层级的异常问题

#### 2023-11-24 v1.6.4.22

**新增功能：**

- 新增[GLCustomLayer](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#11)支持Threejs自定义扩展图层
- GeometryEditor（地图工具附加库）新增[draw_error](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#1)绘制错误事件
- [DomOverlay](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocDomOverlay#2)、[MarkerCluster](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocCluster#2)新增 CollisionOptions 碰撞配置，支持与不同图层进行碰撞，且可以碰撞到道路文字、poi和图标
- [MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#2)、[MutilLabel](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#2) 支持可碰撞道路文字

**BUG修复：**

- 修复MultiMarker部分场景下跨层碰撞异常问题
- 修复大屏下卫星影像图展示不全问题
- 修复GeometryEditor（地图工具附加库） 连续点击 marker 图形选中异常的问题
- 修复比例尺控件移除后再次添加显示异常的问题
- 修复GeometryEditor（地图工具附加库）绘制多边形出现自相交情况时Esc无法删除绘制路径问题
- 修复道路文字与MultiMarker碰撞异常闪烁的问题

#### 2023-10-09 v1.6.4.16

**BUG修复：**

- 修复MultiMarker中一个标记的图片加载失败后导致所有标记图片都不显示的问题
- 修复GeometryEditor（地图工具附加库）绘制多边形出现自相交情况时结束绘制效果不一致的问题
- 修复GeometryEditor（地图工具附加库）连续点击 polygon 图形选中异常的问题
- 修复GeometryEditor（地图工具附加库） 多选图形异常问题
- 修复GeometryEditor（地图工具附加库） 部分场景下切割图形结果异常问题
- 修复Service（服务类附加库）检索字符串中含有百分号时结果返回异常的问题
- 修复MultiPolyline在部分iOS机型下线未显示的问题

#### 2023-08-22 v1.6.4

**新增功能：**

- [MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#2)、[MutilLabel](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#2) 新增 CollisionOptions 碰撞配置，支持与不同图层进行碰撞，且可以碰撞poi和图标

#### 2023-06-06 v1.6.3

**BUG修复：**

- 修复polyline在zoom级别较小时会出现裂缝的问题

#### 2023-05-22 v1.6.2

**新增功能：**

- 新增DOMOverlay支持碰撞

**BUG修复：**

- 比例尺逻辑修改、与zoom级别对应

#### 2023-05-15 v1.6.1

**BUG修复：**

- 修复特定情况下出现矢量瓦片base要素丢失的问题
- 修复MultiMarker.remove链式调用异常问题

#### 2023-05-04 v1.6.0

**新增功能：**

- MultiMarker支持添加入场离场动画
- MultiMarker支持设置zoom可见级别范围
- MultiMarker和MultiLabel文本支持软换行硬换行
- MultiLabel支持组合碰撞逻辑
- GLTF模型支持动画模型效果

**BUG修复：**

- 修复海外图无法正常加载功能

#### 2023-03-06 v1.5.0

**新增功能：**

- 新增接口透传鉴权失败信息
- 新增glEditor增加撤销最近一个点的功能

#### 2022-12-28 v1.4.0

**新增功能：**

- 新增buildingRange接口，支持用户设置显示建筑物白模的范围

**BUG修复：**

- 修复鉴权失败Alert不显示的问题

#### 2022-08-15 v1.3.0

**BUG修复：**

- 修复54版本谷歌浏览器中点击事件异常的问题

#### 2022-06-30 v1.2.0

**新增功能：**

- MultiRectangle新增静态方法getBounds，支持根据RectangleGeometry获取对应的顶点经纬度坐标

**BUG修复：**

- 修复GLTF模型金属度和环境贴图异常的问题
- 修复MultiLabel偶发性碰撞检测失效的问题

#### 2022-05-23 v1.1.0

**新增功能：**

- 新增室内建筑物信息获取接口[getBuildingInfoAsync](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#2)，支持异步获取[indoorBuildingInfo](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocIndoor#3)

**BUG修复：**

- 修复卫星图审图号显示问题

#### 2022-04-28 v1.0.32

**新增功能：**

- 新增路况图支持筛选道路等级

#### 2022-04-22 v1.0.31

审图号更新

#### 2022-04-02 v1.0.30

**BUG修复：**

- 修复部分场景下地图渲染卡顿的问题

#### 2022-04-01 v1.0.29

**新增功能：**

- 新增天气图层附加库，提供气象数据如云量、温度图的可视化
- 新增服务类库支持签名校验方式

**BUG修复：**

- 修复MutilLabel设置padding 宽度异常的问题
- 修复MutilMarker moveAlong方法跨180度经线显示的问题
- 修复底图道路文字大小绘制不正确的问题
- 修复绘制mvt图层时雾化显示异常的问题

#### 2022-02-28 v1.0.28

**BUG修复：**

- 修复movealong方法在部分区域内轨迹异常问题
- 修复在非标准尺度下比例尺未动态更新的问题
- 修复地图初始化未完成时销毁地图报错的问题

**功能优化：**

- 新增支持19-20级下地图个性化样式配置

#### 2022-01-14 v1.0.27

**BUG修复：**

- 修复几何编辑器绘制部分图形后点击报错的问题

#### 2022-01-13 v1.0.26

**新增功能：**

- 底图道路新增[箭头要素](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#5)，指示道路方向
- 新增地图区域掩膜接口[enableAreaClip](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap)，支持仅显示区域内地图图层
- 新增地图[雾化配置接口](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#10)，可实现雾化颜色个性化配置

**BUG修复：**

- 修复个性化地图部分文字加粗效果异常的问题
- 修复MultiLabel Geometry 更新时碰撞不生效的问题
- 修复在Zoom层级较小时Polyline 事件触发不灵敏的问题
- 修复部分机型Polyline 绘制出现裂缝的问题
- 修复部分场景下调用setBaseMap 地图不显示的问题
- 修复updateGeometry方法更改了用户数组的原本顺序的问题
- 修复WebGL1环境下文本标记不显示的问题
- 修复MultiMarker部分场景下会混合POI图片的问题
- 修复视野进入高亮区域后，高亮和阴影区域的样式反转的问题

#### 2021-12-03 v1.0.25

**BUG修复：**

- 修复动态设置个性化地图样式失败问题

#### 2021-12-01 v1.0.24

**性能优化**

- 首屏加载速度优化

**BUG修复：**

- 修复Point的toString方法返回值异常问题
- 修复map设置boundary，部分场景下缩小地图有缩放闪动的问题
- 修复部分场景下比例尺控件展示不全问题
- 修复地图抛出center_changed事件时机不准确问题
- 修复在webgl1情况下使用label地图出现黑块异常内容问题

#### 2021-10-26 v1.0.23

**新增功能：**

- 新增[地图视角附加库](https://lbs.qq.com/webApi/javascriptGL/glDoc/glMapView)，提供以观察者视角操作地图的能力
- Map 新增[enableAreaHighlight](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)方法，可高亮显示指定区域
- Map 支持[地图动画设置关键帧](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap)功能
- multiLabel 新增支持[背景框](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLabel#4)相关样式属性设置
- multiPolyline 新增[rightclick、mouseout、mouseover](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1) 事件
- multiPolyline 样式新增[enableBloom](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#4)属性，支持启用泛光效果
- [multiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1) 新增支持设置相对地面拔起高度
- 优化个性化样式地图的地铁标牌和出入口显示效果

**BUG修复：**

- 修复控件在部分位置时的抖动问题
- 修复部分场景下地图 runPick 报错的问题
- 修复部分场景下频繁触发聚合簇事件的问题

#### 2021-09-23 v1.0.22

**新增功能：**

- JSAPI支持海外地图展示，申请权限后移动到海外即可展示，[点击申请权限](https://lbs.qq.com/product/abroad.html)
- [缩放控件](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocControl#zoomControl)新增支持开启缩放级别显示
- 新增[路线擦除接口](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1)，支持MultiPolyline 指定路线进行擦除
- 矢量图形新增[矩形](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiRectangle)、[椭圆](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#MultiEllipse)类，并支持在[编辑工具](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#1)中进行绘制和修改
- 新增标准矢量附加库，支持[加载MVT](https://lbs.qq.com/webApi/javascriptGL/glDoc/glVectorDataLayer#MVTLayer)格式数据
- 支持第三方标准[（WMS/WMTS）](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocLayer#WMSLayer)图层加载
- [路况底图](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#7)新增粒子效果，支持设置线网透明度及粒子颜色、速度
- 测量工具新增[面积测量](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocEditor#5)功能
- 新增[模型附加库](https://lbs.qq.com/webApi/javascriptGL/glDoc/glModel)，支持GLTF模型加载和沿线移动
- MultiMarker 新增支持同时配置[图片和文字](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#5)的标记

**BUG修复：**

- 修复底图建筑物在2D情况下的描边不生效问题
- 修复部分场景下背景色异常的问题
- 修复部分道路宽度设置不生效的问题
- 修复视窗进行transform变换后导致坐标位置偏移的问题
- 修复有俯仰角或旋转角时调用fitBounds会存在偏差bounds内范围无法完全显示的问题
- 修复GeometryOverlay.setStyles在地图静止时没有立即生效的问题
- 修复Geometry附加库返回值非标准格式问题

#### 2021-08-30 v1.0.21

**新增功能：**

- 新增支持[导出地图canvas截图](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#10) 的功能
- 新增[小车移动-跟随模式](https://lbs.qq.com/webDemoCenter/glAPI/glMarker/markerMoveAlongFollow)  
    ，地图视角随小车移动而动态改变。
- 底图个性化样式支持文字加粗效果
- 底图个性化样式支持文字轮廓宽度设置

**BUG修复：**

- 修复个性化图层在部分机型下出现缝隙的问题
- 修复部分场景下计算库计算形心不正确的问题
- 修复自定义窗体初始化位置偏移的问题

#### 2021-08-05 v1.0.20

**新增功能：**

- 新增[service附加库](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocService)，提供地点搜索、关键字输入提示、正逆地址解析、路线规划、行政区划与IP定位服务

**BUG修复：**

- 修复label 点击事件不灵敏的问题
- 修复部分windows 系统机器在Zoom级别较大时，MultiPolyline 不显示的问题
- 修复Zoom级别大于9时，部分折线连接处有毛刺的问题
- 修复multiLabel 在某些场景下碰撞检测失效的问题
- 修复比例尺控件在部分场景下更新异常的问题

#### 2021-07-06 v1.0.19

**新增功能：**

- MultiPolyline 新增 enableGeodesic 接口，支持绘制大圆航线
- InfoWindow 新增 enableCustom 接口，支持传入自定义DOM元素，对信息窗体整体进行定制

**BUG修复：**

- 修复部分APP内地图无法加载的问题
- 修复MultiPolyline 在部分场景下箭头分布不均匀的问题

#### 2021-06-02 v1.0.17

**BUG修复：**

- 修复部分场景下moveAlong方法报错问题

#### 2021-06-01 v1.0.16

**优化：**

- 数据加载策略优化，缩短地图白屏时间，提升瓦片加载速度
- 图形编辑器编辑状态下，鼠标捕获到编辑点时显示为选中状态，提升交互体验
- 手绘图和自定义图层默认层级顺序调整至建筑物层上方，避免楼块压盖

**BUG修复：**

- 修复marker调用setGeometries方法后，视图未更新的问题
- 修复polyline在缩放到较小zoom值时，绘制出现毛刺的问题
- 修复moveAlong速度值设置过大，小车偏离轨迹问题
- 修复easeTo及相关方法（panTo, fitbounds）配置offset后未生效问题

#### 2021-05-19 v1.0.15

**BUG修复：**

- 修复部分用户使用sentry监控报错问题

#### 2021-05-12 v1.0.14

**新增功能：**

- Map 新增moveLayer方法，支持调整图层顺序
- 图层新增getId方法，支持通过ID操作图层对象
- 新增 GeoJSONLayer 图层，支持传入geojson 数据生成图层

#### 2021-04-15 v1.0.13

**新增功能：**

- 新增地图对象mapZoomType，支持以地图中心点为焦点进行缩放

**性能优化：**

- 为jsapi文件增加缓存，提升非首次打开地图的加载速度

**BUG修复：**

- 修复通过setMapStyleId切换地图样式导致瓦片未加载问题
- 修复地图初始化之前用户点击地图异步兼容
- 修复ios12等部分机型下部分safari及qq浏览器无法正常加载地图问题
- 修复初始化不加载控件，后续无法正常创建控件问题
- 修复移动控件位置后，移除控件，再次创建并设置位置失效问题

#### 2021-03-18 v1.0.12

**性能优化：**

- 降低首屏内存占用率

**BUG修复：**

- 修复通过setMapStyleId切换地图样式导致灰屏问题
- 修复初始化地图出现白色闪屏问题
- 修复地图单击事件经常无法响应问题
- 修复MultiLabel的position高度未生效问题

#### 2021-03-03 v1.0.11

**BUG修复：**

- 兼容用户通过{lat, lng}形式设置地图中心点，对于非正确使用进行控制台提示

#### 2021-03-02 v1.0.10

**新增功能：**

- 支持动态修改maxZoom/minZoom
- 支持分别禁用pitch/rotation

**性能优化：**

- 降低加载瓦片内存占用率

**BUG修复：**

- 修复切换卫星图时poi重叠以及无法动态设置poi显隐的问题
- 修复3D罗盘长按不会停止的问题
- 修复同时设置pitch/rotation3D罗盘指向错误的问题

#### 2021-01-06 v1.0.9

**BUG修复：**

- 修复点聚合中marker特定角度消失问题
- 修复polygon透明度受到背景色影响的问题

#### 2020-12-03 v1.0.8

**BUG修复：**

- 修复部分场景下室内图展示时的异常告警
- 修复室内数据兼容性问题
- 修复ios14部分个性化文字不显示的问题
- 修复楼块高度缩放后显示问题

#### 2020-11-16 v1.0.7

**新增功能：**

- 编辑器新增drawing和adjusting事件
- 编辑器支持修改icon
- 编辑器支持通过接口选择几何图形、中断绘制或编辑
- 新增鼠标右键事件

**BUG修复：**

- 性能优化
- 修复旋转控件初始位置错误以及2D模式下仍可以操作的问题
- 修复polyline的告警问题
- 修复部分Windows上出现的闪烁问题

#### 2020-09-23 v1.0.6

**新增功能：**

- 新增旋转控件
- MultiMarker/MultiPolygon/MultiLabel新增rank属性

**BUG修复：**

- 修复移动端无法点击拾取POI的问题
- 修复设置offset后，DOMOverlay没有同步改变位置的问题
- 修复点聚合图层的点击事件问题

#### 2020-08-13 v1.0.5

**新增功能：**

- 新增遮罩图层
- 新增几何计算附加库
- map支持中心点offset
- MultiPolyline支持彩虹线

**BUG修复：**

- 修复安卓手机无法双击放大的问题
- 修复moveAlong使用过程中偶现的卡顿问题
- 修复MultiLabel初始化不传入map的报错问题
- 修复MultiPolyline箭头颜色问题
- 修复部分场景下的雾化问题

#### 2020-07-09 v1.0.4

**新增功能：**

- Map支持动态设置底图样式
- Map支持动态设置底图类型
- 点标记沿线移动支持设置动画时长

**BUG修复：**

- 修复点聚合maxZoom参数无效的问题
- 修复瓦片拼接处透明度叠加的问题
- 修复交互过程中部分瓦片无法显示的问题

#### 2020-06-09 v1.0.3

**新增功能：**

- Map新增scale参数及访问器，设置显示比例
- Map新增默认控件的显示控制及控件访问接口
- 开放Control类，提供控件位置操作及样式自定义能力
- MultiPolyline支持沿路线显示方向箭头

**BUG修复：**

- 修复多个MultiMarker图层偶现图标压盖的问题
- 修复重复定义marker样式导致图标重叠的问题
- 修复MultiLabel在数据或样式变更后未更新碰撞避让结果的问题

#### 2020-05-08 v1.0.2

**新增功能：**

- MultiLabel支持自动碰撞避让
- 地图底图新增卫星路网图、实时路况图，并支持多底图类型叠加显示
- 地图缓动变化接口（panTo、rotateTo、pitchTo、zoomTo、fitBounds）支持设置动画时长
- 地图新增easeTo接口，实现多属性缓动变化

**BUG修复：**

- 修复MarkerCluster使用自定义样式时minimumClusterSize失效的问题
- 修复MarkerCluster在地图缩放等级较小时点标记消失并报错的问题
- 修复几何覆盖物（MultiMarker等）调用setStyles后新增样式无法生效的问题
- 修复几何覆盖物（MultiMarker等）在鼠标高频移动时hover事件触发失常的问题
- 修复MultiMarker沿线移动但不自动旋转时报错的问题
- 修复MultiMarker的moving事件返回参数中passedLatLngs与文档不符的问题
- 修复MultiMarker先后执行pauseMove和resumeMove后点标记无法自动旋转的问题
- 修复MultiPolyline线段重合时消失或闪烁的问题

#### 2020-04-02 v1.0.1

**新增功能：**

- 地图click事件的返回对象中增加POI信息
- 地图fitBounds支持设置边距和缩放级别范围
- 地图新增rotateTo、pitchTo、zoomTo接口，渐变到指定状态
- 覆盖物支持hover事件
- 点标记沿线移动触发moving事件时返回实时角度信息

**功能优化：**

- 地图18级以上显示更详细的POI信息

**BUG修复：**

- 修复MultiMarker在个性化样式下无法显示的问题
- 修复MarkerCluster初始化时map引用错误的问题
- 修复babel-polyfill冲突问题

#### 2020-03-11 v1.0.0

**新增功能：**

- 覆盖物及可视化图层支持设置z-index
- 点标记支持设置朝向、旋转角度及透明度
- 点标记沿线移动支持自动旋转角度
- 基础矢量图层支持建筑物2D/3D两种展示形式

**BUG修复：**

- 修复地图fitBounds计算缩放层级有误的问题
- 修复GeometryEditor多边形拆分有误的问题  
    
#### 2020-02-24 v1 beta7

**新增功能：**

- 支持数据编辑能力
- 支持测量功能
- 新增DOMOverlay接口，支持用户自定义样式覆盖物
- 支持经纬度与屏幕坐标相互转换
- 2D、3D地图模式切换
- 新增地面叠加图层ImageGroundLayer、CanvasGroundLayer
- 新增点聚合功能
- 新增圆形覆盖物
- 支持底图内置图层显示控制

**功能优化：**

- MultiPolygon支持设置线宽和虚线
- MultiPolyline支持虚线样式
- MultiMarker/MultiPolyline/MultiPolygon支持setVisible方法
- MultiMarker新增moveAlong方法
- Map新增地图销毁方法

**BUG修复：**

- MultiMarker图片边缘会变黑  
    
#### 2019-12-04 v1 beta6

**新增功能：**

- 支持室内地图能力；

**BUG修复：**

- MultiMarker标记点载入的图片在个性化样式下会出现划线的问题。
- InfoWindow里面的DOM元素增加事件，移动端不起效问题。  
    
#### 2019-10-21 v1 beta5

**新增功能：**

- 支持个性化图层能力

**BUG修复：**

- PC端使用移动端模拟器时拖动地图报错的问题  
    
#### 2019-10-08 v1 beta4

**功能优化：**

- zoom级别最大增加到20级
- 俯仰角最大角度增加到80度
- 俯仰角大于45度增加雾化效果  
    
#### 2019-09-17 v1 beta3

**新增功能：**

- 支持个性化地图能力
- 地图增加范围限制功能  
    
#### 2019-08-29 v1 beta2

**新增功能：**

- 覆盖物支持各类交互事件。

**BUG修复：**

- 创建MultiPolyline后同步执行add报错的问题

**功能优化：**

- 主流移动端兼容性优化
- MultiMarker性能优化，目前支持10w数据量
- 抗锯齿优化  
    
#### 2019-08-07 v1 beta1

**v1 beta1版本发布。常用功能齐备：**

- 折线（MultiPolyline）:丰富的样式控制参数,图层化的资源管理方式。
- 多边形（MultiPolygon）：用于显示行政区划、园区、建筑物、电子围栏等面状区域范围轮廓，支持多边形拔地而起，形成3D棱柱的效果。
- 文本标记：可在地图上标注文字
- 自定义栅格图层\  
    ![](http://p.qpic.cn/lbsconsole/0/52dc314b9e2d391fde5b963a98aa0ba5/0)  
    
#### 2019-06-26 v1 beta0

**v1 beta0版本发布。主要提供以下功能：**

- 基本地图操作：平移、旋转、缩放等；
- 地图覆盖物: 点标记、信息窗口

**主要特色：**

- 基于WebGL技术打造的地图API库，使得浏览器环境下也可实现APP端的应用体验，提供2D/3D模式，运行流畅；
- 地图操作流畅：地图拖动、缩放平滑，标记动感十足；

## 2. 数据可视化JS API

> 原文：https://lbs.qq.com/webApi/visualizationApi/visualizationGuide/visualizationOverview
> 收录页面：28 篇（按官网左侧文档树顺序）

### 2.1 概述

数据可视化 JS API，是基于腾讯位置服务[JavaScript API GL](https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview)实现的专业地理空间数据可视化渲染引擎。
通过这套API，可以实现轨迹数据、坐标点数据、热力、迁徙、航线等空间数据的可视化展现。

#### 效果展示

| Head | Head | Head |
| --- | --- | --- |
| **点图层** |  |  |
| ![](http://p.qpic.cn/lbsconsole/0/690880985940b0ac6cd886be5963f996/0) | ![](http://p.qpic.cn/lbsconsole/0/6915455b1e2d4671a0bf38b3a291c342/0) | ![](http://p.qpic.cn/lbsconsole/0/d03e41def17aaafb70c813583d20f261/0) |
| 单色散点图 | 图标散点图 | 分类散点图 |
| **线图层** |  |  |
| ![](http://p.qpic.cn/lbsconsole/0/b836b8c6d2608d947924f4e75e2d58fc/0) | ![](http://p.qpic.cn/lbsconsole/0/e4a5fa6c9ba99aae59007eadf9408f1b/0) |  |
| 动态轨迹图 | 弧线流向图 |  |
| **面图层** |  |  |
| ![](http://p.qpic.cn/lbsconsole/0/2352e116f12e55a2f75af47f943b901a/0) | ![](http://p.qpic.cn/lbsconsole/0/17f2ba7eca2d82058b145cd0375fbe19/0) |  |
| 动态围墙面 | 行政区划图 |  |
| **热力图层** |  |  |
| ![](http://p.qpic.cn/lbsconsole/0/dd9f97bb4e9f0bc2cedf83e586ce0f3d/0) | ![](http://p.qpic.cn/lbsconsole/0/1d2478dc4b436ba11646617e62c520e3/0) |  |
| 2D 经典热力 | 3D 经典热力 |  |
| **网格热力图层** |  |  |
| ![](http://p.qpic.cn/lbsconsole/0/4f783e6c3fe08478225df03329f2f362/0) | ![](http://p.qpic.cn/lbsconsole/0/292ac2659dfed673b4fadd341c9325c6/0) |  |
| 2D 网格热力图 | 3D 网格热力图 |  |
| **蜂窝热力图层** |  |  |
| ![](http://p.qpic.cn/lbsconsole/0/2e5d3ef4faf6826f8fcabdc9dd733497/0) | ![](http://p.qpic.cn/lbsconsole/0/2604876a4127d2d84fde70313e82a6b8/0) |  |
| 2D 蜂窝热力图 | 3D 蜂窝热力图 |  |

### 2.2 基础入门

#### 准备开始

**使用步骤**：
1.登录腾讯位置服务控制台，如果没有注册过账号，请点击注册按钮注册成为腾讯位置服务开发者
![](https://p.qpic.cn/lbsconsole/0/3c30f54a38bf66e8f7b82a2641045faf/0)

2.创建应用和Key：

进入控制台后，展开[应用管理](https://lbs.qq.com/dev/console/application/mine)菜单并选择我的应用

点击右侧创建应用，如果已经创建过应用，可以直接选择添加Key（在引入API库时需要将key做为参数传入）

![](https://p.qpic.cn/lbsconsole/0/b4e9ff4f9f5bd8b9baa3699633f50e70/0)

**可视化图层**
数据可视化 JS API（以下简称可视化API），所提供的可视化效果是以图层的方式叠加在JavaScript API GL之上，图层中所显示的数据由实例化的对象统一管理。
![](http://p.qpic.cn/lbsconsole/0/b07115e4ea4fe55ae1e90c8577c09b59/0)

**加载可视化API**
可视化API是以 [Javascript API GL](https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview)的附加库的形式加载的，请确保：
引入时须传入&libraries=visualization参数（查看：[Javascript API GL加载参数说明](https://lbs.qq.com/webApi/javascriptGL/glGuide/glBasic#3)）

```
<script src="https://map.qq.com/api/gljs?v=1.exp&key=YOUR_KEY&libraries=visualization"></script>
```

#### Hello world!

下面以一个实例为您说明，以便您对它有一个整体的认识

```html
<!DOCTYPE html>
<html>
<head>
     <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
     <title>Hello world!</title>
     <style type="text/css">
     #container{
          /*地图(容器)显示大小*/
          width:1200px;height:400px;
     }
     </style>
     <!--引入Javascript API GL，参数说明参见下文-->
     <script charset="utf-8" src="https://map.qq.com/api/gljs?v=1.exp&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&libraries=visualization"></script>
     <script>
     //地图初始化函数，本例取名为init，开发者可根据实际情况定义
     function initMap() {
          //定义地图中心点坐标
          var center=new TMap.LatLng(40.040523,116.273654)
          //定义map变量，调用TMap.Map构造函数创建地图
          var map = new TMap.Map(document.getElementById('container'), {
               center: center,//设置地图中心点坐标
               zoom:17,   //设置地图缩放级别
               mapStyleId: 'style1' //个性化地图样式设置
          });
          //初始化散点图层并添加至map
          var dot = new TMap.visualization.Dot({
               //自定义散点样式（可选）
               styles: {
                    circle:{
                         type: "circle",
                         fillColor: "#FF0000"
                    }                
               },
          }).addTo(map);//将图层添加到map中
          //为dot图层添加数据
          dot.setData([
               {lat: 40.040934, lng: 116.272677, styleId:"circle"},
               {lat: 40.040350, lng: 116.272666, styleId:"circle"},
               //其它点省略...
          ])
     }
     </script>
</head>
<!-- 页面载入后，调用init函数 -->
<body onload="initMap()">
     <!-- 定义地图显示容器 -->
     <div id="container"></div>
</body>
</html>
```

[散点效果图：](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dot)
![](http://p.qpic.cn/lbsconsole/0/32c25d0fb7cbef256f25f85dca4c62ed/0)

#### 个性化地图样式

您可登录腾讯位置服务官网控制台，在[个性化地图编辑平台](https://lbs.qq.com/dev/console/custom/mapStyle) 选用我们精心设计的地图样式，也可尽情发挥您的创意，定制出出您专属风格。
![](http://p.qpic.cn/lbsconsole/0/5f174c08918242c38ceb6fb437277534/0)

### 2.3 散点图

---

#### 产品介绍

散点图是用以展示海量独立数据点的可视化类型，支持圆形图形或用户自定义图标。目前支持百万级的数据点展示。

![](http://p.qpic.cn/lbsconsole/0/9fc1cee8a61da85fe24c39b5e607b0e2/0)

---

#### 使用说明

##### • 创建散点图

```javascript
// 创建地图
var map = new TMap.Map('container', {
    center: new TMap.LatLng(40.040934, 116.272677)
});
 
// 创建散点图
var dot = new TMap.visualization.Dot({
    faceTo: 'screen', // 设置散点朝向
    styles: {
        redCircle: {  // 定义一个红色圆形样式
            type: 'circle',
            fillColor: '#FF0000'
        }
    }
}).addTo(map); // 通过addTo()添加到指定地图实例
 
// 设置数据，若需要更新数据则再次调用setData方法即可
dot.setData([
    { lat: 40.040934, lng: 116.272677, styleId: "redCircle" },
    { lat: 40.040350, lng: 116.262432, styleId: "redCircle" }
]);
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#1) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dot)

##### • 获取点击的数据点

如果您希望获取鼠标点击的散点图形的具体信息，可以监听散点图的click事件。
```javascript
dot.on('click', function(evt) {
    if (evt.detail.dot) {
        console.log('点击了：', evt.detail.dot); // 用户所点击的图形所对应的数据
    } else {
        console.log('未点击到图形');
    }
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotClick)

### 2.4 热力图

---

#### 产品介绍

热力图以颜色来表现数据强弱大小及分布趋势。

![](http://p.qpic.cn/lbsconsole/0/fe8ecf4c60438996ece5a96c9c45717d/0)

---

#### 使用说明

##### • 创建热力图

```javascript
//创建热力图
var heat = new TMap.visualization.Heat({
    max: 120, // 热力最强阈值
    min: 0, // 热力最弱阈值
    height: 100, // 峰值高度
    gradientColor: new TMap.GradientColor({
     stops: {
       0.6: "#673198",
       0.8: "#e53390",
       0.9: "#ffc95a",
       }
     }),
    radius: 30 // 最大辐射半径
 
}).addTo(map);
 
heat.setData(heatData);//设置数据
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#1) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/heat3D)

### 2.5 蜂窝热力图

---

#### 产品介绍

蜂窝热力图将离散的数据点以六边形区域进行聚合，根据落入区域内的数据点数量渲染不同颜色的高度的六边形棱柱

![](http://p.qpic.cn/lbsconsole/0/89c25a784ac5813f4421c88b6ca8da6e/0)

---

#### 使用说明

##### • 创建蜂窝热力图

```javascript
//创建蜂窝热力图
var hexagon = new TMap.visualization.Hexagon({
    radius: 1000, //六边形中心点到端点的距离（半径）
    extrudable: true,//六边形是否可拔起
    colorList: [
        'rgb(1, 152, 189)',
        'rgb(73, 227, 206)',
        'rgb(216, 254, 181)',
        'rgb(254, 237, 177)',
        'rgb(254, 173, 84)',
        'rgb(209, 55, 78)'
    ],//颜色层级
    heightRange:[1, 5000], // 高度变化区间
    showRange:[1, 100] //蜂窝聚合数据显示区间
 
}).addTo(map);
 
hexagon.setData(data);//设置数据
// 数据聚合之后才能够真正获取值域范围
hexagon.setShowRange(hexagon.getValueRange());
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHexagon#1) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonExtrud)

##### • 绑定事件

使用on方法添加绑定事件，通过事件对象可以获取相关事件信息代码示例：
```javascript
// 绑定事件
hexagon.on('click', evt => {
    var aggregator = evt && evt.detail && evt.detail.aggregator;
    if (aggregator) {
        infoDom.style.display = 'block';
        infoDom.innerHTML = '原始数据索引：' + aggregator.indexes.join() + '; 聚合热力值：' + aggregator.count;
    } else {
        infoDom.style.display = '';
    }
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonClick)

### 2.6 网格热力图

---

#### 产品介绍

网格热力图将离散的数据点以正方形区域进行聚合，根据落入区域内的数据点数量渲染不同颜色的高度的正方形棱柱。

![](http://p.qpic.cn/lbsconsole/0/f3c954e46a8ccfb0773fa25baccb25a0/0)

---

#### 使用说明

##### • 创建网格热力图

```javascript
//创建网格热力图
var grid =new TMap.visualization.Grid({
    sideLength: 1000, // 设置网格边长
    extrudable: true, // 网格是否可拔起
    colorList: [
        'rgb(11, 152, 159)',
        'rgb(73, 207, 206)',
        'rgb(216, 254, 181)',
        'rgb(255, 237, 177)',
        'rgb(254, 173, 84)',
        'rgb(239, 55, 78)'
    ],//颜色层级
    heightRange:[1, 3000], // 高度变化区间
    showRange:[1, 100] // 聚合数据显示区间
 
}).addTo(map);
 
grid.setData(data);//设置数据
 
// 数据聚合之后才能够真正获取值域范围
grid.setShowRange(grid.getValueRange());
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocGrid#1) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridExtrud)

##### • 绑定事件

使用on方法添加绑定事件，通过事件对象可以获取相关事件信息代码示例：
```javascript
// 绑定事件
grid.on('click', evt => {
    var aggregator = evt && evt.detail && evt.detail.aggregator;
    if (aggregator) {
        infoDom.style.display = 'block';
        infoDom.innerHTML = '原始数据索引：' + aggregator.indexes.join() + '; 聚合热力值：' + aggregator.count;
    } else {
        infoDom.style.display = '';
    }
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridClick)

### 2.7 弧线图

---

#### 产品介绍

弧线图用以展示两点之间的关联，可以用在迁徙图等表示流向的场景中。

![](http://p.qpic.cn/lbsconsole/0/11bae7f7a1059d2a3d6cefa4da112f4c/0)

---

#### 使用说明

##### • 创建弧线图

```javascript
// 创建地图
var map = new TMap.Map('container', {
    center: new TMap.LatLng(40.040934, 116.272677)
});
 
// 创建弧线图
var arc = new TMap.visualization.Arc({
    pickStyle: function(arcLine) { // 样式映射函数
        var red = {
            color: '#DD0000', 
            animateColor:'#FF0000'
        };
        var blue = {
            color: '#0000DD',
            animateColor: '#0000FF'
        };
        return arcLine.id == 'red' ? red : blue;
    },
}).addTo(map); // 通过addTo()添加到指定地图实例
 
// 设置数据，若需要更新数据则再次调用setData方法即可
arc.setData([
    {
        id: 'red',
        from: { lat: 40.040934, lng: 116.272677 }, // 弧线起点
        to: { lat: 38.040934, lng: 116.272677 }  // 弧线终点
    },
    {
        id: 'red',
        from: { lat: 40.040934, lng: 116.272677 },
        to: { lat: 38.040934, lng: 116.272677 }
    }
]);
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#1) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arc)

##### • 获取点击的弧线

如果您希望获取鼠标点击的弧线图形的具体信息，可以监听弧线图的click事件。
```javascript
arc.on('click', function(evt) {
    if (evt.detail.arc) {
        console.log('点击了：', evt.detail.arc); // 用户所点击的图形所对应的数据
    } else {
        console.log('未点击到图形');
    }
});
```

[查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arcClick)

### 2.8 轨迹图

---

#### 产品介绍

轨迹图以流动线条展示目标移动轨迹，常用于查看特定时间段内物体的定位变化。

![](http://p.qpic.cn/lbsconsole/0/f99d0adc33a44c67c26cca36d0deb3cc/0)

---

#### 使用说明

##### • 创建轨迹图

```javascript
// 创建地图
var map = new TMap.Map('container', {
    center: new TMap.LatLng(40.040934, 116.272677)
});
 
// 创建轨迹图
var trail = new TMap.visualization.Trail({
    pickStyle: function(trailLine) { // 样式映射函数
        var red = {
            color: '#FF0000'
        };
        var blue = {
            color: '#0000FF'
        };
        return trailLine.style == 'red' ? red : blue;
    },
    showDuration: 10, // 动画中轨迹点高亮的持续时间
    startTime: 15, // 动画循环周期的起始时间戳
    endTime: 60， // 动画循环周期的结束时间戳
    playRate: 2 // 动画播放倍速, 即以2米/秒的速度移动
}).addTo(map); // 通过addTo()添加到指定地图实例
 
// 设置数据，若需要更新数据则再次调用setData方法即可
trail.setData([
    { 
        style: "red", 
        path: [ // 轨迹点数组，轨迹点需要按照时间从小到大排序
            [39.792151,116.397607,14], // 轨迹点为纬度、经度、时间戳构成的数组
            [39.791717,116.39763,29],
            [39.791823,116.398773,43],
            [39.791861,116.399422,58],
            [39.792784,116.399336,72]
        ]
    },
    { 
        style: "blue", 
        path: [
            [39.792151,116.397607,10],
            [39.791717,116.39763,20],
            [39.791823,116.398773,30]
        ]
    },
]);
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocTrail#1) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrTail/trail)

### 2.9 围墙面

---

#### 产品介绍

围墙面指垂直于地面的连续曲面，适用于划分空间隔断和突出重点区域。支持自定义样式和动态效果。

![](http://p.qpic.cn/lbsconsole/0/ae98b469cc2ec9be107c8951ae796f91/0)

---

#### 使用说明

##### • 创建围墙面

```javascript
//创建地图
var map = new TMap.Map("container", {
    center: new TMap.LatLng(40.0324251949936, 116.23647955854779)
});

//设置围墙面数据
var wallLint = [
    [40.071569, 116.066299],
    [40.059555, 116.068659],
    [40.051028, 116.067166],
    [40.038325, 116.072276],
    [40.037207, 116.077507],
    [40.031095, 116.087242],
    [40.029615, 116.093683],
    [40.031623, 116.103707],
    [40.028207, 116.121939],
];
var path = convertToPath(wallLint);
var wallData = {
      path: path, //经纬度点串
      height: 4500, //设置围墙面高度
      styleId: "style1", //设置围墙面样式配置id
};

//创建围墙面
var Wall = new TMap.visualization.Wall({
      styles: {
        style1: {
          color: new TMap.GradientColor({
            stops: {
              0: "rgba(1,124,247,0.6)",
              1: "rgba(29,250,242,1)",
            },//设置渐变色的颜色，此处为rgba()格式
            angle: 90, //设置渐变色的渐变方向，此处为90度
          }),
        },
      },
      processAnimation: {
        animationType: "breath", //设置动画类型，此处为呼吸
        breathAmplitude: 0.5, //设置呼吸幅度
        yoyo: true, //设置回弹效果
        duration: 1000, //设置动画时长
      },
}).addTo(map);
Wall.setData([wallData]);
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocWall) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/wall)

### 2.10 区域图

---

#### 产品介绍

区域图可以将用户自定义轮廓数据通过二维面块进行呈现，支持多边形、带洞多边形，适用于展示区域分布，也可以通过区域色彩填充来表现数据对比。

![](https://p.qpic.cn/lbsconsole/0/4554f4bbfa5a27f1f43d31f0e2257f42/0)

---

#### 使用说明

##### • 创建区域图

```javascript
//创建地图
var map = new TMap.Map("container", {
    center: new TMap.LatLng(40.046598363138266, 116.28675579028959), //设置地图中心点坐标
});

//设置区域数据
paths = [
    {
    path:[40.044908, 116.28292, 40.045069, 116.283019, 40.045177, 116.283158, 40.04527, 116.283311, 40.045317, 116.283486],
    styleId:"styel1"
    },
    {
    path:[40.051751, 116.288379, 40.051908, 116.289468, 40.051894, 116.289548, 40.051847, 116.289586, 40.050994, 116.289776, 40.050929, 116.289746, 40.050899, 116.289688],
    styleId:"styel2"
    },
];

//创建区域图
var area = new TMap.visualization.Area({
    styles: { //设置区域图样式
        styel1: {
            fillColor: 'rgba(56,124,234,0.8)', //设置区域填充色
            strokeColor: '#6799EA' //设置区域边线颜色,
        }, 
        styel2: {
            fillColor: 'rgba(56,124,234,0.5)', //设置区域填充色
            strokeColor: '#6799EA' //设置区域边线颜色
        },
    }
}).setData(paths).addTo(map)
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/Area)

### 2.11 辐射圈

---

#### 产品介绍

辐射圈展示围绕坐标点的圆形辐射区域，适用于表示影响范围，也常用于突出表现目标点。

![](https://p.qpic.cn/lbsconsole/0/a634eb74b75be4791f63892fd74bcdf9/0)

---

#### 使用说明

##### • 创建辐射圈

```javascript
//创建地图
var map = new TMap.Map("container", {
    center: new TMap.LatLng(40.046598363138266, 116.28675579028959), //设置地图中心点坐标
});

//创建辐射圈
var radiationCircle = new TMap.visualization.Radiation({
    styles: {
        style2: {
        fillColor: "rgba(29,250,242,0.9)", //设置辐射圈填充颜色
        },
    },
    processAnimation: {
        duration: 3000, //辐射圈半径从0动态过渡到最大半径的时长，单位为ms
    },
}).addTo(map);

//设置辐射圈数据
radiationData = [
    {
    center: new TMap.LatLng(39.947956, 116.193726, 0),
    radius: 600,
    styleId: "style1" //设置辐射圈样式配置id
    },
    {
    center: new TMap.LatLng(39.959471, 116.431851, 0),
    radius: 2000,
    styleId: "style2" //设置辐射圈样式配置id
    },
];

radiationCircle.setData(radiationData)
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocRadiation) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/radiationCircle)

### 2.12 水晶体

---

#### 产品介绍

水晶体可以将用户自定义轮廓数据通过三维立体面进行呈现，支持顶面、侧面等样式设置，常用于规划中控规盒子的三维化展示。

![](http://p.qpic.cn/lbsconsole/0/b080e21c3265aad98cb69bc7f1468128/0)

---

#### 使用说明

##### • 创建水晶体

```javascript
//创建地图
var map = new TMap.Map("container", {
    center: new TMap.LatLng(40.046598363138266, 116.28675579028959), //设置地图中心点坐标
    renderOptions: {
        enableBloom: true, // 泛光
    },
});

//设置水晶体边界线数据
var paths = [];
prismDatas.forEach((item, index) => {
    if (index % 3 === 1) {
        paths.push({
            path: item, //设置水晶体边界线经纬度点串
            styleId: 'styel1' //设置水晶体样式id
        })
    } else if (index % 3 === 2) {
        paths.push({
          path: item, //设置水晶体边界线经纬度点串
          styleId: 'styel2' //设置水晶体样式id
        })
    } else {
        paths.push({
          path: item, //设置水晶体边界线经纬度点串
          styleId: 'styel3' //设置水晶体样式id
        })
    }
 })

//创建水晶体
var prism = new TMap.visualization.Prism({
    styles: { //设置水晶体样式
        styel1: {
            topFillColor: 'rgba(1,99,196,0.5)', //水晶体顶面颜色
            sideFillColor: 'rgba(1,99,196,0.5)', //水晶体侧面颜色
            height: 50, //水晶体拔起高度
        },
        styel2: {
            topFillColor: 'rgba(9,159,246,0.5)', //水晶体顶面颜色
            sideFillColor: 'rgba(9,159,246,0.5)', //水晶体侧面颜色
            height: 150, //水晶体拔起高度
        },
        styel3: {
            topFillColor: 'rgba(29,250,242,0.5)', //水晶体顶面颜色
            sideFillColor: 'rgba(29,250,242,0.5)', //水晶体侧面颜色
            height: 300, //水晶体拔起高度
        },
    },
    enableBloom: true, //水晶体呈现泛光效果
    enableLighting: true, //水晶体是否开启光照
}).addTo(map).setData(paths)
```

[参考手册](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPrism) | [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/prism)

### 2.13 散点图

#### Dot

---

是用于创建3D散点图的类，散点图用以展示海量的独立数据点。

| 构造函数 |
| --- |
| TMap.visualization.Dot(options:[DotOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#5)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setStyles(styles: Object) | this | 设置样式集合，styles为key-value形式。key对应数据中的styleId，value为样式对象，需符合DotCircleStyle或DotImageStyle对象规范。 |
| setFaceTo(faceTo: String) | this | 设置散点朝向，可取map（贴地）或screen（直立）。 |
| setData(dataList:[DotPoint](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#4)[]) | this | 设置数据。 |
| getData() | [DotPoint](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#4)[] | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| updateAnimation(type:String,animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类别动画参数，type支持’toggle’,‘process’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持’toggle’,‘process’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击散点时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### DotCircleStyle

---

散点图圆形样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 取值为circle。 |
| fillColor | String\|[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 圆形样式属性，填充颜色，支持rgb(),rgba(), #RRGGBB格式，默认为rgba(56,124,234,0.75), 同时支持渐变色，只支持双色渐变，默认沿弧线生长方向渐变，其中渐变色断点集合需符合GradientColor对象规范。 |
| strokeColor | String | 圆形样式属性，边线颜色，支持rgb(),rgba(), #RRGGBB格式。 |
| strokeWidth | Number | 圆形样式属性，边线宽度，不可为负数，默认为0(px)。 |
| radius | Number | 圆形样式属性，圆形半径，不可为负数，默认为4(px)。 |

#### DotImageStyle

---

散点图图片样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 取值为image。 |
| width | Number | 图片样式属性，图片显示宽度，不可为负数，默认为10(px)。 |
| height | Number | 图片样式属性，图片显示高度，不可为负数，默认为10(px)。 |
| anchor | Object | 图片的锚点位置，对象字面量{x:Number, y:Number}形式，以图片左上角为原点，x轴向右为正，y轴向下为正，默认为{ x: width/2, y: height/2 }，即图片中心点。 |
| src | String | 图片样式属性，图片url或base64地址。 |

#### DotPoint

---

单点数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| lat | Number | （必需）纬度。 |
| lng | Number | （必需）经度。 |
| styleId | String | 点样式ID。 |
| properties | Object | 附加的属性值。 |

#### RadiatedAnimationOptions 对象规范

---

辐射动画配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 动画类型为辐射动画，取值radiated |
| playRate | Number | 动画播放倍速，默认为1(播放周期为1000ms) |
| enableFade | Boolean | 动画的辐射效果是否渐变消失，默认为false |

#### BeatingAnimationOptions 对象规范

---

跳动动画配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| type | String | 动画类型为跳动动画，取值beating |
| playRate | Number | 动画播放倍速，默认为1(播放周期为1000ms) |
| amplitude | Number | 动画跳动的幅度，单位为像素高度 |

#### DotAnimationOptions

---

属性。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| enable | Boolean | 是否启用，默认为true。 |
| beatingAmplitude | Number | beating幅度，默认为5，仅在动画类型为‘beating’时生效。 |
| enableFade | Boolean | 动画的辐射效果是否渐变消失，默认为false，仅在动画类型为‘radiated’时生效。 |
| animationType | String | 动画类型名称，支持‘beating’跳动，‘radiated’辐射两种类型，默认为‘radiated’辐射。 |
| duration | Number | 动画时长，单位毫秒，默认2000。 |
| repeat | Number | 迭代次数，默认Infinity，不支持设置为其他值。 |
| yoyo | Boolean | 是否回弹，默认false。 |

#### DotOptions

---

散点图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| styles | Object | 散点图样式集合，key-value形式。key对应数据中的styleId，value为样式对象，需符合 [CircleDotStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#2) 或 [ImageDotStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#3) 对象规范。 |
| faceTo | String | 散点固定的朝向，可取map（贴地）或screen（直立），默认为screen。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式、是否使用高亮效果，其中选中样式需符合CircleDotStyle或ImageDotStyle对象规范。 |
| animation | [RadiatedAnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#6) \| [BeatingAnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#7) | 散点动画参数 (1.1.0及以上版本即将下线，请使用processAnimation设置动画属性）。 |
| enableBloom | Boolean | 散点图呈现泛光效果，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果，支持animationType为‘fade’淡入淡出一种类型，默认为‘fade’淡入淡出 |
| processAnimation | [DotAnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#8) | 过程动画配置参数，不配置则无过程动画 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

### 2.14 热力图

#### Heat

---

是用于创建热力图的类，热力图以颜色来表现数据强弱大小及分布趋势。

| 构造函数 |
| --- |
| TMap.visualization.Heat(options:[HeatOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#3)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setMin(min:Number) | this | 设置热力最弱阈值，小于该值的不显示，默认为0。 |
| getMin() | Number | 获取热力最弱阈值。 |
| setMax(max:Number) | this | 设置热力最强阈值，大于该值的显示为最强色，默认为数据中的最大值。 |
| getMax() | Number | 获取热力最强阈值。 |
| setRadius(radius: Number) | this | 设置热力图辐射半径。 |
| getRadius() | Number | 获取热力图辐射半径。 |
| setGradientColor(gradientColor: [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4)) | this | 设置热力图渐变颜色。 |
| getGradientColor() | [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 获取热力图渐变颜色。 |
| setHeight(height: Number) | this | 设置热力图高度。 |
| getHeight() | Number | 获取热力图高度。 |
| setOpacity(opacity: Number) | this | 设置热力图透明度。 |
| getOpacity() | Number | 获取热力图透明度。 |
| setThreshold(min:Number, max:Number) | this | 设置热力阈值范围。 |
| setData(dataList:[HeatPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#3) ) | this | 设置数据。 |
| getData() | [HeatPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#3) | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| setOffset(offset: Number) | this | 设置图层底部离地高度。 |
| getOffset() | Number | 获取图层底部离地高度。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) ) | this | 添加至指定地图实例。 |
| updateAnimation(type:String, animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) ) | this | 更新指定类别动画参数，type支持’toggle’，'transit’两种。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类别动画参数，type支持’toggle’，'transit’两种。 |
| setHeatDotEnable(enable: Boolean) | this | 设置是否开启自动切换散点图功能 |
| getHeatDotEnable() | Boolean | 获取是否开启自动切换散点图状态 |
| setHeatDotOptions(heatDotOptions: [HeatDotOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4)) | this | 设置自动切换散点图相关配置 |
| getHeatDotOptions() | [HeatDotOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4) | 获取自动切换散点图相关配置 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |

#### HeatOptions

---

热力图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| radius | Number | 最大辐射半径，默认为50。 |
| height | Number | 峰值高度，默认为100。 |
| gradientColor | [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 渐变颜色，渐变方向由[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4)对象的angle属性决定，其中渐变色断点集合需符合GradientColor对象规范 |
| min | Number | 热力最弱阈值，小于该值的不显示，默认为0。 |
| max | Number | 热力最强阈值，大于该值的显示为最强色，默认为数据中的最大值。 |
| opacity | Number | 全局透明度，取值范围[0，1]，默认为0.8。 |
| enableAggregation | Boolean | 是否启用自动聚合预处理，适用于万级数据量，启用后可优化运行时性能，但对数据分布略有影响。默认为false。 |
| enableLighting | Boolean | 热力图是否呈现光照效果，默认为false。 |
| transitAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 热力图数据源切换过渡动画配置参数，不配置则无过渡动画。支持animationType为‘mix’渐变一种类型，默认animationType为‘mix’渐变。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出一种类型，默认animationType为‘fade’淡入淡出。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |
| offset | Number | 图层底部离地高度，默认为0。 |
| distanceUnit | String | radius(半径)、height(峰值高度)、offset(离地高度)三个参数的单位，支持’pixel’ 像素、‘meter’ 米，默认为’pixel’。 |
| enableHeatDot | Boolean | 热力图是否开启自动切换散点图效果，默认为false。 |
| heatDotOptions | [HeatDotOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4) | 自动切换散点图相关配置参数。 |

#### HeatPoint

---

热力图单点数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| lat | Number | 纬度。 |
| lng | Number | 经度。 |
| count | Number | （可选）热力权重，正整数，默认为1。 |
| properties | Object | （可选）附加的属性值。 |

#### HeatDotOptions

---

切换散点图相关配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| radius | Number | 散点半径，默认为热力图最大辐射半径的一半 |
| minZoom | Number | 散点图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，minZoom需大于等于热力图设定的minZoom，默认为14 |
| maxZoom | Number | 散点图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，maxZoom需小于等于热力图设定的maxZoom，默认为热力图设定的maxZoom |
| opacity | Number | 散点图层透明度，取值范围[0, 1]，默认为1.0 |
| fillColors | String[] | 散点颜色数组，每个散点将根据自身count属性值指定为数组中的对应颜色，默认为热力图中配置的渐变颜色，如[ ‘#13B06A’, ‘#13B06A’, ‘#E9AB1D’, ‘#E9AB1D’, ‘#E05649’]，支持rgb(),rgba(), #RRGGBB格式 |
| strokeColor | String | 散点边线颜色，支持rgb(),rgba(), #RRGGBB格式，默认为’#FFF’ |
| strokeWidth | Number | 散点边线宽度，不可为负数，默认为0(px) |
| fadeArray | Number[] | 展现切换动画的层级，默认为[14,16], 表示在zoom层级为14时，热力图开始淡出（透明度减少），散点图开始淡入（透明度增加）； 在zoom层级为16时，热力图完全隐藏，散点图达到指定的散点图层透明度； fadeArray中的数值必须在散点图指定的minZoom与maxZoom范围内，且fadeArray[0]小于fadeArry[1]。 [查看示例](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/heatToDot) |

### 2.15 蜂窝热力图

#### Hexagon

---

是用于创建蜂窝热力图的类，蜂窝热力图将离散的数据点以六边形区域进行聚合，根据落入区域内的数据点数量渲染不同颜色的高度的六边形棱柱。

| 构造函数 |
| --- |
| TMap.visualization.Hexagon(options:[HexagonOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHexagon#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getValueRange() | Number[] | 获取聚合数据取值范围，[min, max]。 |
| setShowRange(showRange:Number[]) | this | 设置聚合数据显示区间范围，[min, max]。 |
| getShowRange() | Number[] | 获取聚合数据显示区间范围。 |
| setRadius(radius: Number) | this | 设置六边形中心点到端点的距离, 单位为米。 |
| getRadius() | Number | 获取六边形中心点到端点的距离, 单位为米。 |
| setExtrudable(extrudable: Boolean) | this | 设置六边形是否可拔起。 |
| getExtrudable() | Boolean | 获取六边形是否可拔起。 |
| setColorList(colorList: String[]) | this | 设置颜色层级。 |
| getColorList() | String[] | 获取颜色层级。 |
| setHeightRange(heightRange: Number[]) | this | 设置高度变化区间，需要传入正整数,若extrudable为false，则不生效。 |
| getHeightRange() | Number[] | 获取高度变化区间。 |
| setData(dataList:[HeatPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4)) | this | 设置数据。 |
| getData() | [HeatPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4) | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map: [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| updateAnimation(type:String, animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | void | 更新指定类别动画参数，type支持‘toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持‘toggle’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| setCoverage(coverage: Number) | this | 设置六边形覆盖范围比例系数, 取值范围(0, 1.0] |
| getCoverage() | Number | 获取六边形覆盖范围比例系数 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 删除图层。 |
| destroy() | this | 销毁图层对象。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击棱柱时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### HexagonOptions

---

蜂窝热力图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| radius | Number | 六边形中心点到端点的距离, 单位为米, 默认1000。 |
| extrudable | Boolean | 六边形是否可拔起，默认为true。 |
| colorList | String[] | 颜色层级，颜色支持rgb(),rgba(), #RRGGBB格式, 默认为[’#D8AFA7’, ‘#842610’, ‘#641200’]。 |
| heightRange | Number[] | 高度变化区间，需要传入正整数，默认为[1, 100]，若extrudable为false，则不生效。 |
| showRange | Number[] | 蜂窝聚合数据显示区间，需要传入正整数，区间外的数据不显示，区间内的数据线性映射到高度区间及颜色层级。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式、是否使用高亮效果，其中选中样式为String类型的颜色值。 |
| enableBloom | Boolean | 蜂窝热力图呈现泛光效果，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，'grow’生长两种类型，默认animationType为‘fade’淡入淡出。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |
| heightScale | Number | 蜂窝热力图高度缩放系数，需要传入正数，默认为1.0。 |
| coverage | Number | 网格覆盖范围比例系数，可用于调整网格间的间隙，取值范围(0, 1.0]，默认为0.8 |

### 2.16 网格热力图

#### Grid

---

是用于创建网格热力图的类，网格热力图将离散的数据点以正方形网格区域进行聚合，根据落入区域内的数据点数量渲染不同颜色的高度的正方形棱柱。

| 构造函数 |
| --- |
| TMap.visualization.Grid(options:[GridOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocGrid#2)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getValueRange() | Number[] | 获取聚合数据取值范围，[min, max]。 |
| setShowRange(showRange:Number[]) | this | 设置聚合数据显示区间范围，[min, max]。 |
| getShowRange() | Number[] | 获取聚合数据显示区间范围。 |
| setSideLength(sideLength: Number) | this | 设置单位正方形网格边长, 单位为米, 单位为米。 |
| getSideLength() | Number | 获取单位正方形网格边长, 单位为米, 单位为米。 |
| setExtrudable(extrudable: Boolean) | this | 设置网格是否可拔起。 |
| getExtrudable() | Boolean | 获取网格是否可拔起。 |
| setColorList(colorList: String[]) | this | 设置颜色层级。 |
| getColorList() | String[] | 获取颜色层级。 |
| setHeightRange(heightRange: Number[]) | this | 设置高度变化区间，需要传入正整数,若extrudable为false，则不生效。 |
| getHeightRange() | Number[] | 获取高度变化区间。 |
| setData(dataList:[HeatPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4)) | this | 设置数据。 |
| getData() | [HeatPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocHeat#4) | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) ) | this | 添加至指定地图实例。 |
| updateAnimation(type:String, animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | void | 更新指定类别动画参数，type支持‘toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持‘toggle’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| setCoverage(coverage: Number) | this | 设置网格覆盖范围比例系数, 取值范围(0, 1.0] |
| getCoverage() | Number | 获取网格覆盖范围比例系数 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 删除图层。 |
| destroy() | this | 销毁图层对象。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击棱柱时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### GridOptions

---

网格热力图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| sideLength | Number | 单位正方形网格边长, 单位为米, 默认1000。 |
| extrudable | Boolean | 网格是否可拔起，默认为true。 |
| colorList | String[] | 颜色层级，颜色支持rgb(), rgba(),#RRGGBB格式, 默认为[’#D8AFA7’, ‘#842610’, ‘#641200’]。 |
| heightRange | Number[] | 高度变化区间，需要传入正整数，默认为[1, 100]，若extrudable为false，则不生效。 |
| showRange | Number[] | 网格聚合数据显示区间，需要传入正整数，区间外的数据不显示，区间内的数据线性映射到高度区间及颜色层级。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式、是否使用高亮效果，其中选中样式为String类型的颜色值。 |
| enableBloom | Boolean | 网格热力图呈现泛光效果，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，‘grow’生长两种类型，默认animationType为‘fade’淡入淡出。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |
| heightScale | Number | 网格热力图高度缩放系数，需要传入正数，默认为1.0。 |
| coverage | Number | 网格覆盖范围比例系数，可用于调整网格间的间隙，取值范围(0, 1.0]，默认为0.8 |

### 2.17 弧线图

#### Arc

---

是用于创建3D弧线图的类，弧线图用以展示两点之间的关联，可以用在迁徙图等表示流向的场景中。

| 构造函数 |
| --- |
| TMap.visualization.Arc(options:[ArcOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#4)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setData(dataList:[ArcLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#3)) | this | 设置数据。 |
| getData() | [ArcLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#3) | 获取数据。 |
| setZIndex(zIndex:Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| setPickStyle(pickStyle: Function) | this | 设置弧线图样式映射函数。 |
| getPickStyle() | Function | 获取弧线图样式映射函数。 |
| setCurvature(curvature: Number) | this | 设置弧线的曲度。 |
| getCurvature() | Number | 获取弧线的曲度。 |
| setMode(mode: String) | this | 设置弧线的模式，是贴地的弧线或垂直的弧线。 |
| getMode() | String | 获取弧线的模式。 |
| setAnimDuration(duration: Number) | this | 设置动画时间，从起点到终点的运动时间(即将下线，请使用updateAnimation设置duration属性进行动画时间设置)。 |
| getAnimDuration() | Number | 获取动画时间，从起点到终点的运动时间(即将下线，请使用getAnimation获取duration属性)。 |
| setHighlightDuration(HighlightTime: Number) | this | 设置动画的高亮时间，影响弧线上高亮的长度(即将下线，请使用updateAnimation设置tailFactor属性进行动画尾迹时间设置)。 |
| getHighlightDuration() | Number | 获取高亮时间(即将下线，请使用getAnimation获取tailFactor属性)。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| updateAnimation(type:String, animationOptions: [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类型的动画参数，type支持‘process’，‘toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持‘process’，‘toggle’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| getMidPositions() | LatLng[] | 获取图层所有弧线的中点坐标，不支持在大地曲线绘制模式下使用。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 删除图层。 |
| destroy() | this | 销毁图层对象。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击弧线时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### ArcStyle

---

弧线图样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String\|[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 弧线颜色，支持rgb(), rgba(), #RRGGBB格式，默认为rgba(56,124,234,0.3)，同时支持渐变色，只支持双色渐变，默认沿弧线生长方向渐变，其中渐变色断点集合需符合GradientColor对象规范。 |
| animateColor | String | 动画颜色，支持rgb(), rgba(), #RRGGBB格式，默认为rgba(29,211,253,1)。 |
| width | Number | 弧线的宽度，默认为4(px)。 |

#### ArcLine

---

单条弧线数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| from | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 弧线起点。 |
| to | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 弧线终点。 |
| tilt | Number | 弧线相对于`vertical`模式的倾斜度，当mode为`horizontal`时此参数不生效，默认值为0，取值范围为[-90, 90]。以从弧线起点到弧线终点为正方向作参考，左边倾斜度为负数，右边倾斜度为正数，弧线与地面垂直时倾斜度为0。 |
| properties | Object | 附加的属性值。 |

#### ArcOptions

---

轨迹图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| pickStyle | Function | 轨迹图样式映射函数，接收ArcLine数据返回对应样式，样式对象规范详见 [ArcStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#2) 。 |
| animatable | Boolean | 是否开启动画，默认为true(即将下线，请使用processAnimation设置enable属性)。 |
| opacity | Number | 弧线透明度，取值范围(0, 1]，默认0.5，(即将下线，请在ArcStyle中使用rgba格式设置透明度)。 |
| width | Number | 弧线的宽度，默认为1，单位是屏幕像素，(即将下线，请在ArcStyle定义弧线宽度)。 |
| mode | String | 弧线模式，horizontal 代表贴地的弧线，vertical 代表弧线所在平面会垂直于底图平面，默认为vertical。 |
| curvature | Number | 弧线曲度，取值范围(0, 1]，默认为0.6。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式、是否使用高亮效果，其中选中样式需符合ArcStyle对象规范。 |
| enableBloom | Boolean | 弧线图呈现泛光效果，默认为false。 |
| enableGeodesic | Boolean | 弧线是否开启大地曲线绘制模式，当线段起始端点经度跨度大于180度时，开启后则两端点连线会跨越180度经线进行连线，不开启则跨越0度经线进行连线，默认为false |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，‘grow’生长两种类型，默认animationType为‘fade’淡入淡出。 |
| processAnimation | [ArcAnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#5) | 过程动画配置参数，不配置则启用默认流动动画。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

#### ArcAnimationOptions

---

弧线图过程动画规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| enable | Boolean | 是否启用，默认为true。 |
| tailFactor | Number | 尾迹比例，取值范围0～1，默认为0.3。 |
| animationType | String | 动画类型名称，支持‘flow’流动一种动画类型，默认为‘flow’流动。 |
| duration | Number | 动画时长，单位毫秒，默认3000。 |
| yoyo | Boolean | 是否回弹，默认false。 |
| repeat | Number | 动画执行次数，默认为Infinity，不支持设置为其他值。 |

### 2.18 轨迹图

#### Trail

---

是用于创建轨迹图的类，轨迹图用以展示目标移动轨迹。

| 构造函数 |
| --- |
| TMap.visualization.Trail(options:[TrailOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocTrail#5)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setData(dataList:[TrailLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocTrail#3)) | this | 设置数据。 |
| getData() | [TrailLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocTrail#3) | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| setPickStyle(pickStyle: Function) | this | 设置轨迹样式映射函数。 |
| getPickStyle() | Function | 获取轨迹样式映射函数。 |
| setShowDuration(showDuration: Number) | this | 设置动画中轨迹点高亮的持续时间。 |
| getShowDuration() | Number | 获取动画中轨迹点高亮的持续时间。 |
| setPlayRate(playRate: Number) | this | 设置轨迹图播放倍速。 |
| getPlayRate() | Number | 获取轨迹图播放倍速。 |
| updateAnimation(type:String, animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | void | 更新指定类别动画参数，类别包括‘toggle’一种。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，类别包括‘toggle’一种。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击轨迹时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### TrailStyle

---

轨迹图样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String \| [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 轨迹颜色，支持rgb()、rgba()、#RRGGBB格式，默认为#387CEA。同时支持渐变色，默认沿轨迹生长方向渐变，其中渐变色断点集合需符合GradientColor对象规范 。 |
| width | Number | 轨迹宽度，默认为4(px)。 |

#### TrailLine

---

单条轨迹数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| path | [TrailPoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocTrail#4) | 轨迹点数组，轨迹点为纬度、经度、时间戳（可选）构成的数组，轨迹点需要按照时间从小到大排序。 |
| colorOffset | Number[] | （可选）轨迹点对应的颜色偏移值数组，偏移值范围为[0,1]，数组长度与轨迹点数组需保持一致，且值顺序一一对应，，若不传入颜色偏移数组或者传入数据不符合要求，则默认按照轨迹点所处轨迹线的位置百分比进行线性渐变。 |
| properties | Object | （可选）附加的属性值。 |

#### TrailPoint

---

单条轨迹数据规范。

| 索引 | 类型 | 说明 |
| --- | --- | --- |
| 0 | Number | 纬度。 |
| 1 | Number | 经度。 |
| 2 | Number \| String | （可选）时间戳，支持Unix Timestamp或者符合RFC2822的字符串，若不传入时间点，则默认以1m/s匀速移动。 |

#### TrailOptions

---

轨迹图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| pickStyle | Function | 轨迹图样式映射函数，接收TrailLine数据返回对应样式，样式对象规范详见TrailStyle。 |
| showDuration | Number | 动画中轨迹亮部持续时间，正数，默认5s，当设置为Infinity时轨迹将一直显示。 |
| startTime | Number | 动画循环周期的起始时间戳，支持Unix Timestamp或者符合RFC2822的字符串，默认为数据中的最小时间。 |
| endTime | Number | 动画循环周期的结束时间戳，支持Unix Timestamp或者符合RFC2822的字符串，默认为数据中的最大时间，需大于startTime。 |
| playRate | Number | 动画播放倍速，默认为1。 |
| playTimes | Number | 动画播放次数，正整数，默认为Infinity。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式、是否使用高亮效果，其中选中样式需符合TrailStyle对象规范。 |
| enableGeodesic | Boolean | 轨迹线是否开启大地曲线绘制模式，当线段起始端点经度跨度大于180度时，开启后则两端点连线会跨越180度经线进行连线，不开启则跨越0度经线进行连线，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为’fade’淡入淡出动画一种类型。 |
| enableHighlightPoint | Boolean | 是否显示头部高亮点，默认值为false。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |
| enableColorOffset | Boolean | 是否根据colorOffset来进行渐变色渲染，默认为false。 |

### 2.19 管道图

#### Pipe

---

是用于创建管线图的类，用以展示管道线。

| 构造函数 |
| --- |
| TMap.visualization.Pipe(options:[PipeOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#5)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setPickStyle(pickStyle: Function) | this | 设置样式集合。 |
| setData(dataList: [PipeLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#3)) | this | 设置数据。 |
| getData() | [PipeLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#3) | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map:[Map](https://lbs.qq.com/Vis/JavascriptAPI/APIDoc/map#1)) | this | 添加至指定地图实例。 |
| updateAnimation(type:String,animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类别动画参数，type支持’toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持’toggle’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击管道线时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null |

#### PipeStyle

---

管道图样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| color | String | 管道颜色，支持`rgb()`、`rgba()`、`#RRGGBB`格式，默认为rgba(56, 124, 234, 0.7) 。 |

#### PipeLine

---

管道线数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| path | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) \| [PipePoint[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#4) | 管道线经纬度点串。 |
| radius | Number | 管道半径，单位为米。 |
| styleId | String | 样式id。 |
| properties | Object | 附加的属性值。 |

#### PipePoint

---

管道线单点数据规范，PipePoint是一个Array类型

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| 0 | Number | 纬度。 |
| 1 | Number | 经度。 |
| 2 | Number | （可选）高度，单位为米，默认为0。 |

#### PipeOptions

---

管道图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| pickStyle | Function | 管道图样式映射函数，接收 [PipeLine](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#3) 数据返回对应样式，样式对象规范详见 [PipeStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#2)。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式，其中选中样式需符合 [PipeStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPipe#2) 对象规范。 |
| enableBloom | Boolean | 管道图呈现泛光效果，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，‘grow’生长两种类型，animationType默认为‘fade’淡入淡出 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

### 2.20 围墙面

#### Wall

---

是用于创建围墙面，用以展示重点区域、围栏等。

| 构造函数 |
| --- |
| TMap.visualization.Wall(options:[WallOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocWall#4)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setData(dataList:[WallLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocWall#3)) | this | 设置数据。 |
| getData() | [WallLine[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocWall#3) | 获取数据。 |
| setZIndex(zIndex:Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| setStyles(styles:Object) | this | 设置样式。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| updateAnimation(type:String, animationOptions: [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类型的动画参数，type支持‘process’，‘toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持‘process’，‘toggle’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 删除图层。 |
| destroy() | this | 销毁图层对象。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击围墙面时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### WallStyle

---

围墙面样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| texture | String | 纹理文件路径url，在墙体上重复拼接的图片，支持png、jpg、jpeg格式，优先级高于color。 |
| color | String\|[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 围墙面颜色，支持纯色或渐变色，颜色支持rgb()、rgba()、#RRGGBB格式，默认为rgba(255, 255, 255, 1)，渐变方向由GradientColor对象的angle属性决定，其中渐变色断点集合需符合GradientColor对象规范。 |
| repeatX | Number | 纹理横轴重复次数，取值范围 (0,100]默认1。 |
| repeatY | Number | 纹理纵轴重复次数，取值范围 (0,100]默认1。 |
| strokeColor | String | 边线颜色，只支持纯色，颜色支持`rgb()`、`rgba()`、`#RRGGBB`格式，默认值为`#1DFAF2` |
| strokeWidth | Number | 边线宽度，单位为像素，默认为0 |

#### WallLine

---

围墙面数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| styleId | String | 围墙面样式配置id。 |
| path | [LatLng[]](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 经纬度数组。 |
| height | Number | 围墙面高度，取值范围(0,500000]，默认10。 |
| properties | Object | 附加的属性值。 |

#### WallOptions

---

围墙面配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| styles | Object | 围墙面样式集合，key-value形式。key对应数据中的styleId，value为样式对象，需符合WallStyle对象规范。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式、是否使用高亮效果，其中选中样式为String类型的颜色值。 |
| enableBloom | Boolean | 围墙面呈现泛光效果，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，‘grow’生长两种类型，默认animationType为‘fade’淡入淡出。 |
| processAnimation | [WallAnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocWall#5) | 过程动画配置参数，不配置则无过程动画。 |
| enableAutoClose | Boolean | 设置围墙面是否自动闭合，设置为自动闭合，则会自动把首尾点连起来构成封闭的围墙面，默认为false |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击棱柱时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### WallAnimationOptions

---

围墙面过程动画规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| enable | Boolean | 是否启用，默认为true。 |
| flowDirection | String | 流动方向，‘horizontal‘水平流动，’vertical‘垂直流动，默认‘horizontal’水平流动，仅在动画类型为‘flow’时生效。 |
| breathAmplitude | Number | 呼吸幅度，透明度降低，默认0.2，如默认透明度为0.8，幅度设为0.3后则透明度将在0.5～0.8之间波动，仅在动画类型为‘breath’时生效。 |
| animationType | String | 动画类型名称，支持‘flow’流动，‘breath’呼吸两种动画类型，默认为‘flow’流动。 |
| duration | Number | 动画时长，单位毫秒，默认2000。 |
| yoyo | Boolean | 是否回弹，默认false。 |
| repeat | Number | 动画执行次数，默认为Infinity，不支持设置为其他值。 |

### 2.21 区域图

#### Area

---

是用于创建区域图的类，用以展示不同地区的轮廓形状和数据分布。

| 构造函数 |
| --- |
| TMap.visualization.Area(options:[AreaOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea#4)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setStyles(styles: Object) | this | 设置样式集合。 |
| setData(dataList:[AreaPlane[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea#3)) | this | 设置数据。 |
| getData() | [AreaPlane[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea#3) | 获取数据。 |
| setZIndex(zIndex:Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |
| updateAnimation(type:String, animationOptions: [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类型的动画参数，type支持‘toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持‘toggle’。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 回调参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击区域时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### AreaStyle

---

区域图样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| fillColor | String\|[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 区域填充颜色，支持rgb(),rgba(), #RRGGBB格式，默认为rgba(56,124,234,0.7)，同时支持渐变色，渐变方向由GradientColor对象的angle属性决定，其中渐变色断点集合需符合GradientColor对象规范。 |
| strokeColor | String | 区域边线颜色，支持rgb()、rgba()、#RRGGBB格式，默认为rgb(103, 153, 234)。 |
| strokeWidth | Number | 区域边线宽度，默认为1(px)。 |
| strokeDashArray | Number[] | 边线虚线展示方式，[0, 0]为实线，[10, 10]表示十个像素的实线和十个像素的空白（如此反复）组成的虚线，默认为[0, 0]。 |

#### AreaPlane

---

单个区域数据规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| path | Number[]，Number[][],Number[][][] | 区域边界线经纬度点串，纬度、经度依次排列。可支持1维数组（简单多边形），如[lat_0, lng_0, lat_1, lng_1, …]；可支持2维数组（带洞多边形），如[[lat_0, lng_0, lat_1, lng_1, …],[lat_2, lng_2, lat_3, lng_3, …]]，第一个数组代表外环，其余数组代表内环；可支持3维数组（飞地，可由多个独立的带洞或简单多边形组成），如[[[lat_0, lng_0, lat_1, lng_1, …],[lat_2, lng_2, lat_3, lng_3, …]], [[lat_4, lng_4, lat_5, lng_5, …]]]，由一个带洞多边形和一个简单多边形组成。 |
| styleId | String | 区域样式id。 |
| properties | Object | 附加的属性值。 |

#### AreaOptions

---

区域图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| styles | Object | 区域图样式集合，key-value形式。key对应数据中的styleId，value为样式对象，需符合AreaStyle对象规范。包含default属性，其值作为默认样式，可被覆盖。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式，其中选中样式需符合AreaStyle对象规范。 |
| enableBloom | Boolean | 区域图呈现泛光效果，默认为false。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出一种类型，默认animationType为‘fade’淡入淡出。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

### 2.22 辐射圈

#### Radiation

---

是用于创建辐射图的类，用以展示圆形辐射区域。

| 构造函数 |
| --- |
| TMap.visualization.Radiation(options:[RadiationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocRadiation#2)) |

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setStyles(styles:Object) | this | 设置样式集合。 |
| setData(dataList:[RadiationPlane[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocRadiation#4)) | this | 设置数据。 |
| getData() | [RadiationPlane[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocRadiation#4) | 获取数据。 |
| setZIndex(zIndex: Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| updateAnimation(type:String, animationOptions:[AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类别动画参数，type支持’toggle’,‘process’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持’toggle’,‘process’。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 回调参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击辐射圈时触发 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null |

#### RadiationOptions 对象规范

辐射图配置参数。

**属性**

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| styles | Object | 辐射图样式集合，key-value形式。key对应数据中的styleId，value为样式对象，需符合[RadiationStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocRadiation#3)对象规范。包含default属性，其值作为默认样式，可被覆盖 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式，其中选中样式需符合[RadiationStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocRadiation#3)对象规范 |
| number | Number | 每一时刻，辐射圈的同心圆个数，默认为1 |
| enableBloom | Boolean | 辐射图呈现泛光效果，默认为false |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，‘grow’生长两种类型，animationType默认为‘fade’淡入淡出 |
| processAnimation | [RadiationProcessAnimationOptions](./visualizationDocRadiation#5) | 过程动画配置参数，不配置则开启默认辐射动画，animationType支持‘radiated’辐射一种动画类型，默认为‘radiated’；repeat仅支持Infinity，默认为Infinity |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

#### RadiationStyle 对象规范

辐射图样式规范。

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| fillColor | String | 辐射圈填充颜色，支持`rgb()`、`rgba()`、`#RRGGBB`格式，默认为rgba(56, 124, 234, 0.7) |
| strokeColor | String | 辐射圈边线颜色，支持`rgb()`、`rgba()`、`#RRGGBB`格式，默认为rgb(103, 153, 234) |
| strokeWidth | Number | 区域边线宽度，单位为米，默认为1 |
| strokeFadeMode | [RADIATION_STROKE_FADE_MODE](./visualizationDocRadiation#6) | 边线渐隐模式，默认为`RADIATION_STROKE_FADE_MODE.NONE` |

#### RadiationPlane 对象规范

辐射圈数据规范。

**属性**

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| center | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 辐射圈中心点经纬度。 |
| styleId | String | 样式id。 |
| radius | Number | 辐射圈半径，单位为米。 |
| properties | Object | 附加的属性值。 |

#### RadiationProcessAnimationOptions 对象规范

辐射圈过程动画配置参数，继承自 [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)，增加了以下属性。

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| fadeFrom | Number | 辐射过程中颜色淡化起始值，取值范围为0~1，默认为`0`，即从中心开始淡化，直到半径最大处消失。若设置为1，则不会有淡化效果 |

#### TMap.visualization.constants.RADIATION_STROKE_FADE_MODE 常量说明

辐射圈边线渐隐模式常量。

| 常量 | 说明 |
| --- | --- |
| RADIATION_STROKE_FADE_MODE.NONE | 无渐隐 |
| RADIATION_STROKE_FADE_MODE.OUTWARD | 向外侧渐隐 |
| RADIATION_STROKE_FADE_MODE.INWARD | 向内侧渐隐 |
| RADIATION_STROKE_FADE_MODE.BOTHWAY | 双向渐隐 |

### 2.23 水晶体

#### Prism

---

是用于创建水晶体的类，用以展示不同高度的建筑轮廓形状和数据分布。

| 构造函数 |
| --- |
| TMap.visualization.Prism(options:[PrismOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocPrism#3)) |

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| setStyles(styles: Object) | this | 设置样式集合。 |
| setData(dataList:[AreaPlane[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea#3)) | this | 设置数据。 |
| getData() | [AreaPlane[]](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea#3) | 获取数据。 |
| setZIndex(zIndex:Number) | this | 设置图层绘制顺序。 |
| getZIndex() | Number | 获取图层绘制顺序。 |
| setMinZoom(minZoom: Number) | this | 设置图层最小缩放层级，当地图缩放层级小于该值时该图层不显示。 |
| getMinZoom() | Number | 获取图层最小缩放层级。 |
| setMaxZoom(maxZoom: Number) | this | 设置图层最大缩放层级，当地图缩放层级大于该值时该图层不显示。 |
| getMaxZoom() | Number | 获取图层最大缩放层级。 |
| addTo(map:[Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1)) | this | 添加至指定地图实例。 |
| getSelectOptions() | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 获取拾取配置。 |
| setSelectOptions(selectOptions: [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4)) | this | 设置拾取配置。 |
| show() | this | 显示图层。 |
| hide() | this | 隐藏图层。 |
| remove() | this | 从地图中删除图层。 |
| destroy() | this | 销毁图层对象。 |
| updateAnimation(type:String, animationOptions: [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1)) | this | 更新指定类型的动画参数，type支持‘toggle’。 |
| getAnimation(type:String) | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 获取指定类型的动画参数，type支持‘toggle’。 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |

| 事件名 | 回调参数 | 说明 |
| --- | --- | --- |
| click | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 点击区域时触发。 |
| hover | evt:[VisualEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#1) | 鼠标悬停目标改变时触发，若悬停在图形外部，则返回结果中的拾取对象为null。 |

#### PrismStyle

---

区域图样式规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| topFillColor | String\|[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 水晶体顶面颜色，支持`rgb()`、`rgba()`、`#RRGGBB`格式，默认为#017CF7，同时支持渐变色，渐变方向由GradientColor对象的angle属性决定，其中渐变色断点集合需符合GradientColor对象规范。 |
| sideFillColor | String\|[GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 水晶体侧面颜色，支持`rgb()`、`rgba()`、`#RRGGBB`格式，默认为#017CF7，同时支持渐变色，渐变方向由GradientColor对象的angle属性决定，其中渐变色断点集合需符合GradientColor对象规范。 |
| height | Number | 水晶体拔起高度，单位为米，默认为0。 |
| offset | Number | 水晶体距离地面高度，单位为米，默认为0。 |

#### PrismOptions

---

区域图配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| styles | Object | 水晶体样式集合，key-value形式。key对应数据中的styleId，value为样式对象，需符合PrismStyle对象规范。包含default属性，其值作为默认样式，可被覆盖。 |
| selectOptions | [VisualSelectOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#4) | 拾取配置，可设置拾取动作、选中样式，其中选中样式需符合PrismStyle对象规范，不支持设置height和offset。 |
| enableBloom | Boolean | 水晶体呈现泛光效果，默认为false。 |
| enableLighting | Boolean | 水晶体是否开启光照，默认为true。 |
| toggleAnimation | [AnimationOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualBasicClass#1) | 开关动画配置参数，不配置则无开关动画效果。支持animationType为‘fade’淡入淡出，‘grow’生长两种类型，默认animationType为‘fade’淡入淡出。 |
| zIndex | Number | 图层绘制顺序。 |
| minZoom | Number | 图层最小缩放层级，当地图缩放层级小于该值时该图层不显示，默认为3。 |
| maxZoom | Number | 图层最大缩放层级，当地图缩放层级大于该值时该图层不显示，默认为20。 |

### 2.24 行政区划

#### DistrictOverlay

---

行政区划图层，支持传入行政区划adcode，提供高品质的行政区划显示能力。

| 构造函数 |
| --- |
| TMap.visualization.DistrictOverlay(options:[DistrictOverlayOptions](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#2)) |

**方法**

| 方法名 | 返回值 | 说明 |
| --- | --- | --- |
| setStyle(style: [DistrictOverlayStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#3)) | this | 设置行政区划图层样式 |
| getStyle() | [DistrictOverlayStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#3) | 获取行政区划图层样式 |
| setAdcode(adcode: String) | this | 设置行政区划adcode |
| getAdcode() | String | 获取行政区划adcode |
| setVisible(visible: Boolean) | this | 设置行政区划图层的可见性 |
| getVisible() | Boolean | 获取行政区划图层的可见性 |
| setBGImageVisible(visible: Boolean) | this | 设置背景图的可见性 |
| getBGImageVisible() | Boolean | 获取背景图的可见性 |
| on(eventName:String, listener:Function) | this | 添加listener到eventName事件的监听器数组中。 |
| off(eventName:String, listener:Function) | this | 从eventName事件的监听器数组中移除指定的listener。 |
| destroy() |  | 销毁添加的行政区划图层 |

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| click | [DistrictOverlayEvent](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#5) | 点击事件 |

#### DistrictOverlayOptions 对象规范

行政区划图层参数

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| map | [Map](https://lbs.qq.com/webApi/javascriptGL/glDoc/docIndexMap#1) | 地图对象 |
| adcode | String | 行政区划的编码 |
| style | [DistrictOverlayStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#3) | 行政区划的样式配置 |

#### DistrictOverlayStyle 对象规范

行政区划样式

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| topColor | String \| [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 行政区划顶面填充色，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，支持设置渐变色，支持设置自定义图片url或base64地址，若为url地址图片一定要在服务器端配置允许跨域。 |
| sideColor | String \| [GradientColor](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#4) | 行政区划侧面填充色，支持`rgb()`，`rgba()`，`#RRGGBB`等形式，支持设置渐变色，支持设置自定义图片url或base64地址，若为url地址图片一定要在服务器端配置允许跨域。 |
| extrudeHeight | Number | 行政区划拔起高度，单位米，默认值为2500 |
| backgroundImage | String | 行政区划周边背景图url或base64地址，若为url地址图片一定要在服务器端配置允许跨域。 |
| borderColor | String | 边线颜色，支持rgb()，rgba()，#RRGGBB等形式，默认为#75baff。 |
| borderWidth | Number | 边线宽度，正整数，单位为像素，默认为2。 |
| wallHeight | Number | 发光围墙高度，高度从行政区划顶面起算，取值范围[0,500000]，单位为米。默认值为2500。 |
| wallColor | String | 发光围墙颜色，支持rgb()，rgba()，#RRGGBB等形式。 |
| childrenStyle | [DistrictChildrenStyle](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#4) | 子行政区样式。 |

#### DistrictChildrenStyle 对象规范

子行政区划样式

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| borderColor | String | 子行政区划边线颜色，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(255,255,255,1)。 |
| borderWidth | Number | 子行政区划边线宽度，正整数，单位为像素，默认为2。 |
| borderDashArray | Number[] | 子行政区划边线虚线虚线展示方式，[0, 0]为实线，[10, 10]表示十个像素的实线和十个像素的空白（如此反复）组成的虚线，默认为[0, 0]。 |
| showLabel | Boolean | 是否显示子行政区划文字，默认为true。 |
| labelSize | String | 子行政区划文字大小属性，默认为14。 |
| labelColor | String | 子行政区划文字颜色属性，支持rgb()，rgba()，#RRGGBB等形式，默认为rgba(255,255,255,1)。 |
| labelFaceTo | String | 子行政区划文字的朝向，可取map（贴地）或screen（直立），默认为map。 |

#### DistrictOverlayEvent 对象规范

行政区划点击事件返回参数规范。

**属性**

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| adcode | String | 子行政区划的adcode |
| name | String | 子行政区划的全称 |
| location | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 子行政区划的经纬度位置 |
| latLng | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 事件发生时的经纬度坐标 |
| type | String | 事件类型 |
| target | [DistrictOverlay](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDistrictOverlay#2) | 事件的目标对象 |
| originalEvent | MouseEvent 或 TouchEvent | 浏览器原生的事件对象 |

### 2.25 事件

#### VisualEvent

---

可视化事件返回参数规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| latLng | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 事件发生时的经纬度坐标。 |
| type | String | 事件类型。 |
| target | Object | 事件的目标对象。 |
| originalEvent | MouseEvent 或 TouchEvent | 浏览器原生的事件对象。 |
| detail | [VisualDetail](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#2) | 与可视化组件实例相关的数据对象，包含特定事件下返回的数据信息。 |

#### VisualDetail

---

可视化事件实例数据对象规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| aggregator | [AggregatorObject](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualEvent#3) | 与拾取到的聚合后的物体相关的数据对象；该属性适用于Grid和Hexagon实例上的相关事件。 |
| arc | [ArcLine](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArc#3) | 拾取到的弧线的原始数据对象；该属性适用于Arc实例上的相关事件。 |
| dot | [DotPoint](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocDot#4) | 拾取到的散点的数据对象；该属性适用于Dot实例上的相关事件。 |
| area | [AreaPlane](https://lbs.qq.com/webApi/visualizationApi/visualizationDoc/visualizationDocArea#3) | 拾取到的区域的数据对象；该属性适用于Area实例上的相关事件。 |

#### AggregatorObject

---

与拾取到的聚合后的物体相关的数据对象规范。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| count | Number | 热力值。 |
| centroid | [LatLng](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocClass#1) | 聚合中心点的经纬度。 |
| rawData | Object[] | 参与聚合的原始数据列表。 |
| indexes | Number[] | 参与聚合的原始数据在原data中的索引位置。 |

#### VisualSelectOptions

---

可视化图形拾取配置。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| action | Null / String | 拾取动作，可枚举值为null、‘click’、‘hover’，默认为null。若为null，则不会触发任何图形被选中；若为’click’则单击图形将触发其被选中；若为’hover’则鼠标悬停于图形上方触发其被选中。 |
| style | * | 选中样式，图形被选中后将显示为该样式，在不同可视化类型中该参数的对象规范不同。默认为null，即不更改样式。注：配置style时需对支持的各个属性都进行指定才会生效，否则无选中效果。选中样式暂不支持渐变色。 |
| enableHighlight | Boolean | 是否使用高亮效果。默认为true，即未被选中的图形透明度将大幅降低，以凸显选中图形和地图。 |

### 2.26 基础类

#### AnimationOptions

---

动画配置参数。

| 属性名称 | 类型 | 说明 |
| --- | --- | --- |
| enable | Boolean | 是否启用，默认为true |
| animationType | String | 动画类型，各图层类型可支持动画类型不同，详见各图层类型动画说明 |
| duration | Number | 动画时长，单位毫秒 默认2000 |
| repeat | Number | 动画执行次数，正整数，默认1。 |
| yoyo | Boolean | 是否回弹，若开启动画会从0过渡到1后再从1过渡回0，整个过程算两次执行，当repeat大于1时生效，默认false。 |

### 2.27 示例

| Head | Head | Head |
| --- | --- | --- |
| **点图层** | **热力图层** | **蜂窝热力图层** |
| ![](http://p.qpic.cn/lbsconsole/0/8ac1b815fd014f4a864be7e572da570e/0) | ![](http://p.qpic.cn/lbsconsole/0/28de81a0bde86992c6fc99e93e20f6c2/0) | ![](http://p.qpic.cn/lbsconsole/0/48de87db2b7a2fe2150c63ada0edfb92/0) |
| [单色散点图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dot) | [2D经典热力图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/heat2D) | [2D蜂窝热力](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonUnextrud) |
| [图标散点图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotImg) | [3D经典热力图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/heat3D) | [3D蜂窝热力](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonExtrud) |
| [分类散点图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotSort) | [热力时序动画](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/heatAnimation) | [蜂窝热力动画](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonAnimation) |
| [散点动画](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotAnimation) | [动态设置热力参数](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/updateHeat) | [蜂窝热力图点击事件](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonClick) |
| [散点图朝向设置](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotSet) | [热力图自动切换散点](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHeat/heatToDot) | [蜂窝热力图鼠标选定样式设置](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationHexagon/hexagonSelect) |
| [散点图点击事件](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotClick) |  |  |
| [散点图鼠标选定样式设置](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationDot/dotSelect) |  |  |

| Head | Head | Head |
| --- | --- | --- |
| **网格热力图层** | **弧线图** | **轨迹图** |
| ![](http://p.qpic.cn/lbsconsole/0/42593ca24f37400ec8939a3255e02323/0) | ![](http://p.qpic.cn/lbsconsole/0/c343922fad3a74648303fc33191a1b84/0) | ![](http://p.qpic.cn/lbsconsole/0/d2e9c81cb7ee9cf20f4f5a93e41fde72/0) |
| [2D网格热力](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridUnextrud) | [弧线图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arcNoanimate) | [动态轨迹图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrTail/trail) |
| [3D网格热力](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridExtrud) | [贴地弧线流向图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arcHorizontal) | [轨迹回放动画](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrTail/trackPlayback) |
| [网格热力动画](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridAnimation) | [弧线流向图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arc) | [轨迹图鼠标事件选定样式设置](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrTail/trailSelect) |
| [网格热力图点击事件](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridClick) | [航线图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arcRoute) |  |
| [网格热力图鼠标选定样式设置](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationGrid/gridSelect) | [弧线图点击事件](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arcClick) |  |
|  | [弧线图鼠标选定样式设置](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/arcSelect) |  |
|  | [动态设置弧线图参数](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationArc/updateArc) |  |

| Head |
| --- |
| **面图层** |
| ![](http://p.qpic.cn/lbsconsole/0/a9a519362694c21a7161a0f76622de14/0) |
| [区域图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/Area) |
| [区域图鼠标事件](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/areaEvent) |
| [区域图鼠标双击事件](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/areaDbClick) |
| [区域图使用编辑器](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/areaEditor) |
| [区域图使用geojson数据](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/geojsonToAreaData) |
| [区域图数据转换为geojson](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/areaDataToGeojson) |
| [全国行政区划图](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/administrativeMap) |
| [动态围墙面](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/wall) |
| [动态辐射圈](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/radiationCircle) |
| [水晶体](https://lbs.qq.com/webDemoCenter/visualizationApi/visualizationrArea/prism) |

### 2.28 更新日志

#### 2024-07-29 v1.1.16

**新增功能：**

- 热力图支持根据zoom级别自动切换为散点效果
- 网格图、蜂窝图支持setCoverage和getCoverage用来设置、获取格子之间的间隙

#### 2024-06-18 v1.1.15

**新增功能：**

- 网格热力图、蜂窝热力图新增coverage参数用于调整格子间隙

**功能优化：**

- 优化区域图边线渲染效果
- 优化热力图在移动端部分机型显示效果

#### 2023-02-21 v1.1.11.3

**新增功能：**

- 新增行政区划图层功能，传入行政区划adcode，可以显示高品质的行政区划

#### 2022-09-27 v1.1.10.0

**BUG修复：**

- 修复轨迹图（Trail） setData不兼容空数组的问题
- 修复热力图（Heat）开启enableAggregation后会报错的问题

#### 2022-08-10 v1.1.9.1

**BUG修复：**

- 修复部分场景下图层遮挡关系异常的问题

#### 2022-07-12 v1.1.8.1

**新增功能：**

- 围墙面Wall支持离地高度
- 围墙面Wall的纹理的repeat上限增大至10000

#### 2022-04-06 v1.1.6.0

**新增功能：**

- 支持所有可拾取图层的data传入properties属性，并在悬停、点击交互拾取返回的结果中返回对应的properties属性

**BUG修复：**

- 修复dot图层同时调用setdata、setstyles会引发dot图标显示异常的问题
- 修复dot图层多次调用setdata、setstyles会引发icon资源重复请求的问题

#### 2022-03-03 v1.1.5.2

**新增功能：**

- 扩展Trai功能：  
    支持多渐变色，且支持用户自定义颜色映射方案；  
    支持设置动画播放次数；  
    支持设置轨迹持续显示；

**BUG修复：**

- 修复在特定场景下Area颜色显示异常的问题

#### 2022-01-06 v1.1.4.2

**新增功能：**

- 热力图新增支持离地高度offset设置
- 热力图新增支持对半径（radius）、高度（height）、离地高度（offset）进行单位设置，支持’pixel’ 像素、‘meter’ 米两种单位

**BUG修复：**

- 修复wall、prism、area多次调用setstyles导致渲染异常的问题

#### 2021-11-03 v1.1.3.1

**新增功能：**

- 弧线图新增支持用户自定义单条弧线相对于垂直方向的倾斜度

#### 2021-09-14 v1.1.2.3

**新增功能：**

- 所有图层新增setMaxZoom,getMaxZoom,setMinZoom,getMinZoom接口
- 所有可拾取图层新增setSelectOption,getSelectOption接口
- 弧线图新增获取弧线中点坐标的接口

**BUG修复：**

- 修复网格以及蜂窝热力默认10倍高度的逻辑问题
- 修复围墙面纹理不支持跨域图片且无明确错误信息的问题

**功能升级：**

- 围墙面最大高度限制调整为500000米

#### 2021-08-09 v1.1.1.6

**新增功能：**

- 新增wall边线绘制、自动封闭逻辑
- 新增Trail头部高亮逻辑
- 新增热力图响应光照
- 新增水晶体模块

#### 2021-07-22 v1.1.0.11

**BUG修复：**

- 修复热力时序动画，在鼠标右键按住拖拽时渲染结果滞后问题
- 修复初始化heat传入的gradientColor带有透明度时，setdata的调用时机会影响显示结果，透明度会有细微变化问题
- 修复当地图初始化开启泛光支持后，heat不渲染问题

#### 2021-07-05 v1.1.0.10

**新增功能：**

- 新增动画效果（开关、过程、切换、拾取高亮）
- 新增泛光效果
- 新增渐变色配置
- 新增围墙面模块
- 新增参数访问器接口

#### 2021-06-24 v1.0.6

**新增功能：**

- 轨迹图、弧线图支持大地曲线模式

**BUG修复：**

- 修复网格热力图偏移问题

#### 2021-05-11 v1.0.4

**新增功能：**

- 新增辐射圈图层类型

#### 2021-04-07 v1.0.3

**新增功能：**

- 新增管道线图层类型

#### 2021-03-05 v1.0.2

**新增功能：**

- 散点图支持跳动动画和辐射动画

#### 2020-11-23 v1.0.1

**新增功能：**

- 热力图支持启用数据聚合预处理，优化海量数据性能

#### 2020-07-06 v1.0.0

**新增功能：**

- 轨迹图支持hover、click事件
- 轨迹图支持配置selectOptions属性，可设置拾取动作、选中样式、是否使用高亮效果
- 轨迹图新增轨迹样式映射函数、轨迹动画高亮持续时间、倍速播放的参数访问器
- 弧线图新增弧线样式映射函数、曲度、模式、总动画时间、动画高亮时间的参数访问器
- 热力图新增半径、渐变颜色、高度、透明度、热力阈值的参数访问器

#### 2020-04-21 v1.0.0 beta6

**新增功能：**

- 蜂窝热力图、网格热力图、弧线图、散点图支持hover事件
- 弧线图ArcStyle支持设置宽度，颜色配置支持rbga格式
- 新增区域图，可展示指定区域的形状轮廓

**功能升级：**

- 各类型图内置默认样式  
    
#### 2020-02-24 v1.0.0 beta5

**新增功能：**

- 轨迹图支持线宽度  
    
#### 2019-12-04 v1.0.0 beta4

**新增功能：**

- 热力图支持配置全局透明度

**BUG修复：**

- 修复可视化图形被地图楼块及墙体压盖的问题
- 修复热力图在较大俯仰角时渲染卡顿的问题  
    
#### 2019-09-17 v1.0.0 beta3

**BUG修复：**

- 修复Arc水平模式弧线显示不全问题  
    
#### 2019-08-29 v1.0.0 beta2

**BUG修复：**

- 修复透明度效果偏差
- 修复Arc弧线显示不全问题  
    
#### 2019-08-21 v1.0.0 beta1

**BUG修复：**

- 设备像素比为小数时散点图报错的问题
- 高缩放等级下图形偏移的问题  
    
#### 2019-06-26 v1.0.0 beta0

**v1.beta.0版本发布。主要提供以下可视化功能：**

- 散点图
- 热力图
- 蜂窝热力图
- 网格热力图
- 弧线图
- 轨迹图

**主要特色：**

- 基于WebGL技术打造的全新可视化库，性能较v2版可视化类库指数级提升
- 散点图百万量级运行流畅，极限数量千万级

## 3. H5地图定位组件

> 原文：https://lbs.qq.com/webApi/component/componentGuide/componentGeolocation

### 3.1 概述

> 前端定位组件更新公告：\
> 为了提升前端定位组件定位能力，同时提升前端定位组件的体验、规范定位组件服务的使用，防止公用额度占满造成调用失效影响业务，请各位开发者尽快升级到新版本，旧版本将逐步关停；

### 3.2 前端定位组件

前端定位组件，旨在优化纯HTML5 Geolocation定位能力弱，定位成功率不高的问题，提供简单、易用的接口帮助业务层获取用户当前的位置信息（需用户授权），以降低开发成本，提升定位精准度。
说明：由于微信7.0版本升级了对https的安全限制，在微信7.0版本及以上版本使用http协议访问定位组件会导致定位失败。开发者如遇到上述问题，请切换至https协议访问。

### 3.3 服务依赖

前端定位组件依赖WebService API服务，在调用前请确保传入的key已分配以下WebService API服务额度；
| 服务名 | 相关功能点 | 官方文档 |
| --- | --- | --- |
| 逆地址解析 | 由经纬度到文字地址及相关位置信息能力 | [https://lbs.qq.com/service/webService/webServiceGuide/address/Gcoder](https://lbs.qq.com/service/webService/webServiceGuide/address/Gcoder) |
| IP定位 | 在其他定位方式失效时IP定位获取位置 | [https://lbs.qq.com/service/webService/webServiceGuide/position/webServiceIp](https://lbs.qq.com/service/webService/webServiceGuide/position/webServiceIp) |
| 坐标转换 | 标准GPS坐标系转换到腾讯地图坐标系 | [https://lbs.qq.com/service/webService/webServiceGuide/webServiceTranslate](https://lbs.qq.com/service/webService/webServiceGuide/webServiceTranslate) |

### 3.4 调用示例

|  |  |
| --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/9be750f19648270519ff477b8f8abea6/0) | ![](http://p.qpic.cn/lbsconsole/0/d5ed6c41130d71626f741a4613f7e59e/0) |

### 3.5 调用方式一

> 引入封装好的静态JS文件，通过多种经纬度获取方法，并配合调用WebserviceAPI服务获取，让定位效率和准确性更出色。本方式JS文件资源形式改为了CDN维护，能够支撑更大量级的访问量；另外，本方式的调用日志更加健全，在排查问题的时候能够更加高效且精准的定位并解决问题。

### 3.6 代码地址

js引入地址：[https://mapapi.qq.com/web/lbs/h5-components/geolocation/geolocation.min.js](https://mapapi.qq.com/web/lbs/h5-components/geolocation/geolocation.min.js)

### 3.7 参考类：window.LBS.WebComponent.Geolocation

| 构造函数 | 说明 |
| --- | --- |
| `window.LBS.WebComponent.Geolocation({key, referer, domain})` | **参数说明**:<br>- `key`：选填（与domain二选一必填），开发密钥(key)，[可在腾讯位置服务官网申请注册](https://lbs.qq.com/dev/console/application/mine)<br>- `referer`：必填，调用来源（应用名称），示例：`referer=mapqq`<br>- `domain`：选填（与key二选一必填），开发者代理服务的域名 |

### 3.8 实例方法

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getLocation(sucCallback, errCallback, [options: {timeout?: number, highAccuracy?: boolean, maximumAge?: number}]) |  | 获取当前所在地理位置，调用一次即重新定位一次，定位数据比较精确。<br>sucCallback为定位成功回调函数，必填；<br>errCallback为定位失败回调函数，选填，如果不填，请设为null；<br>options为定位选项，选填，具体可配置项如下：<br>● timeout：定位的超时时间（单位为毫秒），默认值为5000（即5秒）；<br>● highAccuracy: 是否进行严格的高精度定位，若为true则在高精度获取失败时不会进行IP兜底；<br>● maximumAge: 浏览器原生API navigator.geolocation.getCurrentPosition配置项，用于控制获取经纬度的缓存时间，默认为0。 |
| getIpLocation(sucCallback, [errCallback]) |  | 立即获取当前所在地理位置，适用于非精确定位场景，是IP定位，城市级别。<br>sucCallback为定位成功回调函数，必填；<br>errCallback为定位失败回调函数，选填。 |
| watchPosition(sucCallback, [options: {timeout: number, highAccuracy: boolean}]) |  | 监听位置信息的改变，类似HTML5 Geolocation的watchPosition。<br>sucCallback为定位成功回调函数，必填；<br>options为定位选项，选填，具体可配置项如下：<br>● timeout：定位的超时时间（单位为毫秒），默认值为5000（即5秒）；<br>● highAccuracy: 是否进行严格的高精度定位，若为true则在高精度获取失败时不会进行IP兜底。<br>● maximumAge: 浏览器原生API navigator.geolocation.getCurrentPosition配置项，用于控制获取经纬度的缓存时间，默认为0。 |
| clearWatch() |  | 清除监听，类似HTML5 Geolocation的clearWatch。 |

### 3.9 定位成功时返回的结果

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| nation | string | 国家 |
| province | string | 省份 |
| city | string | 城市 |
| district | string | 区县 |
| adcode | string | 行政区划代码，规则详见：[腾讯位置服务行政区划文档](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
| addr | string | 详细地址 |
| lat | number | 纬度 |
| lng | number | 经度 |
| accuracy | number | 定位精确度 |
| gcoder_request_id | string | 逆地址解析的请求id（非必有） |
| ip_request_id | string | IP定位的请求id（非必有） |
| module | ‘geolocation’ | 固定字符串，表示数据为前端定位组件返回值 |
| type | CoreType | 获取经纬度的具体定位方式，详见CoreType |
| logs | { status: PositionStatus, type: CoreType }[] | 不同定位类型的定位情况 |

### 3.10 定位失败时返回的结果

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| status | PositionStatus | 定位状态码，用于排查定位失败的原因 |
| message | string | 错误信息，为空字符串时请根据status查看失败原因 |
| logs | { status: PositionStatus; message: string; type?: CoreType }[] | 完整定位日志，会返回定位过程中各个节点的定位情况 |

### 3.11 CoreType说明

| 枚举值 | 说明 |
| --- | --- |
| h5 | 基于浏览器原生API navigator.geolocation.getCurrentPosition获取的经纬度，详见：[MDN文档](https://developer.mozilla.org/zh-CN/docs/Web/API/Geolocation/getCurrentPosition) |
| wx | 基于微信JSSDK获取的经纬度，详见：[微信文档](https://developers.weixin.qq.com/doc/offiaccount/OA_Web_Apps/JS-SDK.html#36) |
| qq | 基于QQ能力获取的经纬度 |
| x5 | 基于QQ浏览器提供的API获取的经纬度 |
| ip | 基于IP定位获取的经纬度，详见：[腾讯位置服务IP定位](https://lbs.qq.com/service/webService/webServiceGuide/position/webServiceIp) |

### 3.12 PositionStatus说明

| 枚举值 | 说明 |
| --- | --- |
| 10000 | 定位成功 |
| 10001 | 所有获取经纬度的方式均失败 |
| 10002 | 所有定位途径均超时 |
| 10101 | 浏览器原生API - 地理位置信息的获取失败，因为该页面没有获取地理位置信息的权限 |
| 10102 | 浏览器原生API - 地理位置获取失败，因为至少有一个内部位置源返回一个内部错误 |
| 10103 | 浏览器原生API - 获取地理位置超时 |
| 10104 | 浏览器原生API - 所用浏览器不支持该API |
| 10201 | 微信JSSDK - 定位失败 |
| 10202 | 微信JSSDK - 页面未加载SDK |
| 10203 | 微信JSSDK - 页面已加载SDK但不支持wx.getLocation方法 |
| 10301 | QQ定位 - SDK未加载成功 |
| 10302 | QQ定位 - 未获取经纬度授权 |
| 10303 | QQ定位 - 未开启传感器 |
| 10304 | QQ定位 - 未知错误 |
| 10305 | QQ定位 - 用户拒绝授权 |
| 10306 | QQ定位 - SDK不支持getLocation |
| 10307 | QQ定位 - iframe加载失败 |
| 10401 | QQ浏览器API - 定位失败 |
| 10402 | QQ浏览器API - 定位超时 |
| 10501 | IP定位 - 定位失败 |
| 10502 | IP定位 - 定位超时 |
| 10601 | 逆地址解析服务报错 |
| 10602 | 坐标转换服务报错 |

### 3.13 完整示例

```html
<!doctype html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>H5定位组件Demo - 调用方式一</title>
    <meta
      name="viewport"
      content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no"
    />
    <style>
      * {
        margin: 0;
        padding: 0;
        border: none;
      }

      body {
        width: 100%;
        height: 100%;
        font-size: 16px;
      }

      #map-el {
        width: 100vw;
        height: 100vh;
      }

      .buttons {
        position: absolute;
        left: 10px;
        top: 10px;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
        padding: 10px;
      }

      button {
        padding: 8px 6px;
        border-radius: 8px;
        background-color: rgba(255, 132, 132, 0.9);
        color: white;
        cursor: pointer;
      }

      #watch-status {
        padding: 8px 6px;
        border-radius: 8px;
        background-color: rgba(255, 132, 132, 0.9);
        color: white;
      }
    </style>
    <script src="https://mapapi.qq.com/web/lbs/h5-components/geolocation/geolocation.min.js"></script>
    <script src="https://map.qq.com/api/gljs?v=1.exp&key=[your key]"></script>
  </head>
  <body>
    <div id="map-el"></div>

    <div class="buttons">
      <button onClick="getLocation()">getLocation</button>
      <button onClick="getIpLocation()">getIpLocation</button>
      <button onClick="watchPosition()">watchPosition</button>
      <button onClick="clearWatch()">clearWatch</button>
      <span id="watch-status">位置监听状态：关</span>
    </div>

    <script>
      /** LBS申请的key */
      const key = '[your key]';
      /** 项目标识 */
      const referer = 'h5-geolocation-demo-4';
      /** 定位组件实例 */
      const geoInstance = new window.LBS.WebComponent.Geolocation({ key, referer });
      /** 精确定位配置项 */
      const options = { timeout: 6000, highAccuracy: true };

      /** 地图实例 */
      const map = new window.TMap.Map(document.querySelector('#map-el'));
      /** 地图marker图层 */
      const markerLayer = new window.TMap.MultiMarker({ id: 'markers', map });

      /** 展示定位结果 */
      const onSuccess = (result) => {
        console.log('>>> 定位成功回调数据', result);
        const { lat, lng } = result;
        const origin = new window.TMap.LatLng(lat, lng);
        markerLayer.setGeometries([{ id: 1, position: origin }]);
        map.easeTo({ center: origin, zoom: 17 });
      };
      /** 失败回调 */
      const onError = (error) => console.log('>>> 定位失败回调数据', error);

      /** 高精定位 */
      const getLocation = () => geoInstance.getLocation(onSuccess, onError, options);
      /** IP定位 */
      const getIpLocation = () => geoInstance.getIpLocation(onSuccess, onError);

      const watchStatusDOM = document.querySelector('#watch-status');
      /** 开启定位监听 */
      const watchPosition = () => {
        geoInstance.watchPosition(onSuccess, onError, options);
        watchStatusDOM.innerHTML = '位置监听状态：开';
      };
      /** 结束定位监听 */
      const clearWatch = () => {
        geoInstance.clearWatch();
        watchStatusDOM.innerHTML = '位置监听状态：关';
      };
    </script>
  </body>
</html>
```

### 3.14 调用方式二

> 将方式一的JS资源封装成html文件形式，方便需要在iframe中使用的场景。

### 3.15 HTML结构

```html
<iframe src="https://mapapi.qq.com/web/lbs/h5-components/geolocation/geolocation.html?key=[your key]
&referer=[your referer]&immediate=[0 | 1]" width="0" height="0" frameborder="none" scrolling="no"
 style="display: none" allow="geolocation *" />
</iframe>
```

### 3.16 调用参数

| 参数名 | 必填 | 参数说明 |
| --- | --- | --- |
| key | 否（domain或key必填其一） | 开发密钥(key)，[可在腾讯位置服务官网申请注册](https://lbs.qq.com/dev/console/application/mine) |
| domain | 否（domain或key必填其一） | 开发者代理服务的域名 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ |
| immediate | 否 | 传入为1时会在iframe加载完成后立刻触发一次getLocation，默认为1 |

### 3.17 调用iframe函数

父页面通过调用iframe页面的contentWindow.postMessage方法来告知iframe进行定位，本调用方式支持两种调用传值方式，具体如下：
传值方式一：入参为方法名字字符串，该方式适合在不用传入其他配置项时使用
```javascript
const iframeDOM = document.querySelector('iframe');
iframeDOM.contentWindow.postMessage('getIpLocation', '*');
```

传值方式二：入参为Object对象，对象传递两个属性，分别是“func”用于告知iframe调用的函数名、“options”告知iframe调用的函数具体的配置项，该方式适合在需要传入函数配置项时使用

```javascript
const iframeDOM = document.querySelector('iframe')
iframeDOM.contentWindow.postMessage({ func: 'getLocation', options: {timeout: 8000, highAccuracy: true} }, '*')
```

### 3.18 监听iframe函数执行回调

在完成上述“调用iframe函数”后，iframe会调用被告知的函数，并将函数执行结果通过message事件传递给父页面，因此需要在父页面对message事件进行监听处理，iframe具体会在事件的data中传递三个属性："source"用于标识本次message事件是由定位组件触发（具体传值为’lbs-geolocation’）、"func"用于标识本次定位结果是执行哪个函数的结果、"result"用于传递本次执行的具体结果，示例代码如下：

```javascript
window.addEventListener('message', ({ data }) => {
    if(data?.source !== 'lbs-geolocation' && !data?.func) {
        return;
    }
    
    switch(data.func) {
        // 返回的是getLocation方法的执行结果
        case 'getLocation': 
        // 返回的是getIpLocation方法的执行结果
        case 'getIpLocation':
        // 返回的是getIpLocation方法的执行结果
        case 'watchPosition': {
            const { result } = data
            result?.module ? onSuccess(result) : onError(result)
            break;
        }
        // 未知类型可以打印查看
        default: {
            console.log('Unknown Function: ', data.func, data);
            break;
        }
    }
})
```

### 3.19 完整示例

```html
<!doctype html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>H5定位组件Demo - 调用方式二</title>
    <meta
      name="viewport"
      content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no"
    />
    <style>
      * {
        margin: 0;
        padding: 0;
        border: none;
      }

      body {
        width: 100%;
        height: 100%;
        font-size: 16px;
      }

      #map-el {
        width: 100vw;
        height: 100vh;
      }

      .buttons {
        position: absolute;
        left: 10px;
        top: 10px;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
        padding: 10px;
      }

      button {
        padding: 8px 6px;
        border-radius: 8px;
        background-color: rgba(255, 132, 132, 0.9);
        color: white;
        cursor: pointer;
      }

      #watch-status {
        padding: 8px 6px;
        border-radius: 8px;
        background-color: rgba(255, 132, 132, 0.9);
        color: white;
      }
    </style>
    <script src="https://map.qq.com/api/gljs?v=1.exp&key=[your key]"></script>
  </head>
  <body>
    <div id="map-el"></div>

    <div class="buttons">
      <button onClick="getLocation()">getLocation</button>
      <button onClick="getIpLocation()">getIpLocation</button>
      <button onClick="watchPosition()">watchPosition</button>
      <button onClick="clearWatch()">clearWatch</button>
      <span id="watch-status">位置监听状态：关</span>
    </div>

    <script>
      /** 地图实例 */
      const map = new window.TMap.Map(document.querySelector('#map-el'));
      /** 地图marker图层 */
      const markerLayer = new window.TMap.MultiMarker({ id: 'markers', map });

      /** LBS申请的key */
      const key = '[your key]';
      /** 项目标识 */
      const referer = 'h5-geolocation-demo-4';
      /** 立即触发标识 */
      const immediate = 1;
      /** iframeDOM */
      const iframeDOM = document.createElement('iframe');
      iframeDOM.width = 0;
      iframeDOM.height = 0;
      iframeDOM.src = `https://mapapi.qq.com/web/lbs/h5-components/geolocation/geolocation.html?key=${key}&referer=${referer}&immediate=${immediate}&v=${Date.now()}`;
      iframeDOM.allow = 'geolocation *';

      /** 展示定位结果 */
      const onSuccess = (result) => {
        console.log('>>> 定位成功回调数据', result);
        const { lat, lng } = result;
        const origin = new window.TMap.LatLng(lat, lng);
        markerLayer.setGeometries([{ id: 1, position: origin }]);
        map.easeTo({ center: origin, zoom: 17 });
      };
      /** 失败回调 */
      const onError = (error) => console.log('>>> 定位失败回调数据', error);

      window.addEventListener('message', ({ data }) => {
        if (data?.source !== 'lbs-geolocation' && !data?.func) {
          return;
        }

        switch (data.func) {
          // 返回的是getLocation方法的结果
          case 'getLocation':
          // 返回的是getIpLocation的结果
          case 'getIpLocation':
          // 返回的是watchPosition的结果
          case 'watchPosition': {
            const { result } = data;
            result?.module ? onSuccess(result) : onError(result);
            break;
          }
          // 未知类型可以打印查看
          default: {
            console.log('data.func', data.func);
            break;
          }
        }
      });
      document.body.appendChild(iframeDOM);

      const onPost = (payload) => iframeDOM.contentWindow.postMessage(payload, '*');

      const getLocation = () => onPost({ func: 'getLocation', options: { timeout: 5000, highAccuracy: true } });
      const getIpLocation = () => onPost('getIpLocation');
      const watchStatusDOM = document.querySelector('#watch-status');
      const watchPosition = () => {
        onPost('watchPosition');
        watchStatusDOM.innerHTML = '位置监听状态：开';
      };
      const clearWatch = () => {
        onPost('clearWatch');
        watchStatusDOM.innerHTML = '位置监听状态：关';
      };
    </script>
  </body>
</html>
```

## 4. H5地图位置展示组件

> 原文：https://lbs.qq.com/webApi/component/componentGuide/componentMarker

### 4.1 位置展示组件

位置展示组件，可以在地图上展示一个或多个位置点。数据来源支持三种方式：通过URL传递数据、地图检索数据和自有定制数据。 可以展示每个位置点的名称、地址等详细信息，也可查看该位置点的街景信息或发起到该位置的路线规划。\

### 4.2 调用示例

|  |  |  |
| --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/695b037515191483feadc85cc547a3b8/0) | ![](http://p.qpic.cn/lbsconsole/0/4207014df41bbce3235da15f589c3a3d/0) | ![](http://p.qpic.cn/lbsconsole/0/4207014df41bbce3235da15f589c3a3d/0) |

> 下面按照数据来源的三种方式，分别介绍调用的地址及参数说明。

### 4.3 1. 使用URL传递数据


### 4.4 1.1 调用地址

> [https://apis.map.qq.com/tools/poimarker?type=0&marker=coord:39.96554,116.26719;title:成都;addr:北京市海淀区复兴路32号院|coord:39.87803,116.19025;title:成都园;addr:北京市丰台区射击场路15号北京园博园|coord:39.88129,116.27062;title:老成都;addr:北京市丰台区岳各庄梅市口路西府景园六号楼底商|coord:39.9982,116.19015;title:北京园博园成都园;addr:北京市丰台区园博园内&key=yourkey&referer=myapp](https://apis.map.qq.com/tools/poimarker?type=0&marker=coord:39.96554,116.26719;title:%E6%88%90%E9%83%BD;addr:%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E5%A4%8D%E5%85%B4%E8%B7%AF32%E5%8F%B7%E9%99%A2%7Ccoord:39.87803,116.19025;title:%E6%88%90%E9%83%BD%E5%9B%AD;addr:%E5%8C%97%E4%BA%AC%E5%B8%82%E4%B8%B0%E5%8F%B0%E5%8C%BA%E5%B0%84%E5%87%BB%E5%9C%BA%E8%B7%AF15%E5%8F%B7%E5%8C%97%E4%BA%AC%E5%9B%AD%E5%8D%9A%E5%9B%AD%7Ccoord:39.88129,116.27062;title:%E8%80%81%E6%88%90%E9%83%BD;addr:%E5%8C%97%E4%BA%AC%E5%B8%82%E4%B8%B0%E5%8F%B0%E5%8C%BA%E5%B2%B3%E5%90%84%E5%BA%84%E6%A2%85%E5%B8%82%E5%8F%A3%E8%B7%AF%E8%A5%BF%E5%BA%9C%E6%99%AF%E5%9B%AD%E5%85%AD%E5%8F%B7%E6%A5%BC%E5%BA%95%E5%95%86%7Ccoord:39.9982,116.19015;title:%E5%8C%97%E4%BA%AC%E5%9B%AD%E5%8D%9A%E5%9B%AD%E6%88%90%E9%83%BD%E5%9B%AD;addr:%E5%8C%97%E4%BA%AC%E5%B8%82%E4%B8%B0%E5%8F%B0%E5%8C%BA%E5%9B%AD%E5%8D%9A%E5%9B%AD%E5%86%85&key=yourkey&referer=myapp)

### 4.5 1.2 调用参数

| 参数名 |  | 必填 | 参数说明 | 示例 |
| --- | --- | --- | --- | --- |
| type |  | 是 | 0：使用URL传递的数据 <br>1：使用地图检索数据，支持region和nearby检索。参考[WebService API - 地点搜索](https://lbs.qq.com/webservice_v1/guide-search.html)<br>2：使用自有定制数据[暂未开放，后续会陆续支持] | type=0 |
| marker |  | 是 | marker参数的格式：marker=markerAttributesImarkerAttributes，每个markerAttributes定义了一个标注的全部属性，markerAttributes之间以"I"分隔。markerAttributes格式：<br>coord:lat,lng;title:标注点名称;addr:标注点地址。不同属性之间用英文分号隔开，属性名称和属性值之间用英文冒号隔开。特别提醒，URL中最多传递4个marker信息，且每个marker中title和addr的长度不能超过10个汉字。 | 单点标注：<br>marker=coord:39.892326,116.342763;title:超好吃冰激凌;addr:手帕口桥北铁路道口<br>多点标注：<br>marker=coord:39.96554,116.26719;title:成都;addr:复兴路32号院Icoord:39.87803,116.19025;title:成都园;addr:北京园博园 |
| marker属性集 | coord | 是 | 位置点的坐标：lat,lng（英文逗号隔开） <br>这里的坐标是火星坐标，可用 [坐标拾取器](https://lbs.qq.com/tool/getpoint/index.html) 获取 | coord:39.892326,116.342763 |
|  | coordtype | 否 | 输入的coord坐标类型<br>可选值为[1,6]之间的整数，每个数字代表的类型说明： <br>1. GPS坐标<br>2. sogou经纬度<br>3. baidu经纬度<br>4. mapbar经纬度<br>5. [默认]腾讯、google、高德坐标<br>6. sogou墨卡托 | coordtype:5 |
|  | title | 是 | 位置点名称 | title:超好吃冰激凌 |
|  | addr | 是 | 位置点地址 | addr:北京市手帕口桥北铁路道口 |
| init_view |  | 否 | 初始化显示视图，默认：显示地图 2：显示列表，此参数只在多点标注下生效 | init_view=2 |
| key |  | 是 | 开发密钥(key) | key=your key<br>特别说明：若您的key已设置webservice域名白名单，请在 [白名单](https://lbs.qq.com/dev/console/key/manage) 中增加本组件域名 |
| referer |  | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=myapp |

### 4.6 2. 使用地图检索数据


### 4.7 2.1 调用地址

> [https://apis.map.qq.com/tools/poimarker?type=1&keyword=酒店&center=39.908491,116.374328&radius=1000&key=yourkey&referer=myapp](https://apis.map.qq.com/tools/poimarker?type=1&keyword=%E9%85%92%E5%BA%97&center=39.908491,116.374328&radius=1000&key=yourkey&referer=myapp)

### 4.8 2.2 调用参数

| 参数名 | 必填 | 参数说明 | 示例 |
| --- | --- | --- | --- |
| type | 是 | 0：使用URL传递的数据 <br>1：使用地图检索数据，支持region和nearby检索。参考[WebService API - 地点搜索](https://lbs.qq.com/webservice_v1/guide-search.html)<br>2：使用自有定制数据[暂未开放，后续会陆续支持] | type=1 |
| keyword | 是 | 检索的关键字 | keyword=酒店 |
| region | 三选一 | 城市名称，指定城市的地点搜索 | region=北京 |
| bound |  | 矩形范围区域，参数需给定矩形 左下(西南) 和 右上(东北) 位置坐标lat,lng &lt;左下角>,lat,lng &lt;右上角> | bound=39.907293,116.368935,39.914996,116.379321 |
| center |  | 中心点坐标，指定中心点的周边地点搜索,center=lat,lng,注意center=CurrentLocation时表示自动获取设备当前位置作为中心点 | center=39.908491,116.374328或center=CurrentLocation |
| radius | 是 | 以center为中心的查询范围半径，单位：米。<br>注意：<br>1、只有在指定中心点的检索时，才是必填<br>2、当限定范围内无数据返回，会自动扩大范围（依次按照按1公里、2公里、5公里，最大到全城市范围搜索） | radius=1000 |
| georetry | 否 | center=CurrentLocation条件下，当定位失败时是否显示定位重试按钮。<br>0：不显示重试按钮，使用城市级别的检索结果<br>1：显示重试按钮(缺省值) | georetry=0 |
| tonav | 否 | 0：不显示去这里按钮<br>1：显示去这里按钮(缺省值) | tonav=0 |
| init_view | 否 | 初始化显示视图，默认：显示地图 2：显示列表 | init_view=2 |
| key | 是 | 开发密钥(key) | key=your key |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=myapp |

### 4.9 预览

请在下方输入框填入您的key，点击按钮生成二维码(key可在控制台应用管理中自行创建)

## 5. H5地图路线规划组件

> 原文：https://lbs.qq.com/webApi/component/componentGuide/componentRoute

### 5.1 路线规划组件

路线规划组件，可根据指定的起、终点（没有指定起点时，系统将自动获取用户当前的位置作为起点），智能规划一条最佳的出行路线，并支持调起实时导航。开发者也可以通过URL参数设定出行方式（比如指定公交或驾车）。\

### 5.2 调用示例

|  |  |
| --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/aa9d07cfdb807cea88b15ead7497f259/0) | ![](http://p.qpic.cn/lbsconsole/0/e6f26c7cfe4a42622380178633bd23ed/0) |
| ![](http://p.qpic.cn/lbsconsole/0/3232b136f1421f401551ff6b4351d1de/0) | ![](http://p.qpic.cn/lbsconsole/0/d684c85a0861909756e9614803a3e3a8/0) |
| ![](http://p.qpic.cn/lbsconsole/0/f4b21cfe42bd353257f22d388817525c/0) | ![](http://p.qpic.cn/lbsconsole/0/64d9af87a9c6d017da4cb85689db364d/0) |

### 5.3 调用地址

> [https://apis.map.qq.com/tools/routeplan/eword=故宫博物馆&epointx=116.39710&epointy=39.917200?referer=myapp&key=yourKey](https://apis.map.qq.com/tools/routeplan/eword=%E6%95%85%E5%AE%AB%E5%8D%9A%E7%89%A9%E9%A6%86&epointx=116.39710&epointy=39.917200?referer=myapp&key=yourKey)

### 5.4 调用参数

> 特别提醒：以下列表里的参数请在URL的path上传递，不要放在URL ？后面的query里。\
> 正确示例：[https://apis.map.qq.com/tools/routeplan/key=](https://apis.map.qq.com/tools/routeplan/key=)your key

| 参数名 | 必填 | 参数说明 | 示例 |
| --- | --- | --- | --- |
| eword | 是 | 终点的名称 | eword=中国技术交易大厦 |
| epointx | 否 | 终点的经度 | epointx=116.30759 |
| epointy | 否 | 终点的纬度 | epointy=39.98411 |
| sword | 否 | 起点的名称，默认是“我的位置” | sword=故宫博物院 |
| spointx | 否 | 起点的经度，默认是当前定位的经度 | spointx=116.45925 |
| spointy | 否 | 起点的纬度，默认是当前定位的纬度 | spointy=39.907534 |
| footdetail | 否 | 0：底部详情条完全不显示，也不显示“详情”二字<br>1：底部详情条不显示，但显示“详情”二字 <br>2：底部详情条完全显示（缺省值） | footdetail=1 |
| topbar | 否 | 0：顶部交通方式栏，不显示<br>1：顶部交通方式栏，显示（缺省值） | topbar=0 |
| transport | 否 | 0：智能推荐交通方式【小于1公里时步行，大于1公里时驾车】（缺省值） <br>1：指定使用公交方案 <br>2：指定使用驾车方案 <br>3：指定使用步行方案 | transport=1 |
| editstartbutton | 否 | 0：修改起点按钮，不显示<br>1：修改起点按钮，显示（缺省值） | editstartbutton=1 |
| transmenu | 否 | 三种方案的排列组合，可以指定显示某两种或某三种显示在顶部，传递过来的参数是以‘，’分隔的字符串,例如，‘1,2’ '1,3’等<br>注：缺省值为空 | transmenu=‘1,2’ |
| positionbutton | 否 | 0：定位按钮，不显示<br>1：定位按钮，显示（缺省值） | positionbutton=1 |
| zoombutton | 否 | 0：放大缩小按钮，不显示<br>1：放大缩小按钮，显示（缺省值） | zoombutton=1 |
| trafficbutton | 否 | 0：路况按钮，不显示<br>1：路况按钮，显示（缺省值） | trafficbutton=1 |
| coordtype | 否 | 输入的locations的坐标类型<br>可选值为[1,6]之间的整数，每个数字代表的类型说明：<br>1 GPS坐标<br>2 sogou经纬度<br>3 baidu经纬度<br>4 mapbar经纬度<br>5 [默认]腾讯、google、高德坐标<br>6 sogou墨卡托 | coordtype=5 |

> 特别提醒：以下参数请以query的形式传递。\
> 正确示例：[https://apis.map.qq.com/tools/routeplan/?key=](https://apis.map.qq.com/tools/routeplan/?key=)your key

| 参数名 | 必填 | 参数说明 | 示例 |
| --- | --- | --- | --- |
| back | 否 | 0：返回按钮，不显示 <br>1：返回按钮，显示（缺省值） | back=1 |
| backurl | 否 | 指定的返回地址，开发者指定传该参数时，页面左上角显示返回icon。 <br>用户点击返回icon，进入开发者指定的url。 <br>注：缺省值为空 | backurl=http://qq.com/ |
| key | 是 | 开发密钥(key) | key=your key<br>特别说明：若您的key已设置webservice域名白名单，请在 [白名单](https://lbs.qq.com/dev/console/key/manage) 中增加本组件域名 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=myapp |

### 5.5 预览

![](https://p.qpic.cn/lbsconsole/0/3f76d0e099c96b01f68fb78b9cd64d09/0)

## 6. H5地图选点组件

> 原文：https://lbs.qq.com/webApi/component/componentGuide/componentPicker

### 6.1 地图选点组件

地图选点组件，类似微信中的“发送位置”功能，该组件可以让用户快速、准确地选择并确认自己的当前位置，并将相关位置信息回传给开发者。\

### 6.2 调用示例

|  |  |
| --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/762423fc01cb28002a042854173e3608/0) | ![](http://p.qpic.cn/lbsconsole/0/e0b495ebe045edae7bb93b2da8ec432a/0) |

### 6.3 调用方式一

> 通过iframe内嵌调用，地图选点组件的页面会根据开发者设置的iframe宽高自适应。\
> 注：1、使用iframe调用时,为防止在大屏手机上字体过小，需在源码中加入meta信息，&lt;meta name=“viewport” content=“width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no”> \
> \
> 2、开发者可以在自己的页面里通过iframe内嵌的方式调用该组件的时候，由于存在跨域的问题，需要通过html5 postMessage的方式回传用户选择的位置信息，开发者需要在自己的页面中实现一个监听函数，例如：

```html
<iframe id="mapPage" width="100%" height="100%" frameborder=0
    src="https://apis.map.qq.com/tools/locpicker?search=1&type=1&key=your key&referer=myapp">
</iframe>
 
<script>
    window.addEventListener('message', function(event) {
        // 接收位置信息，用户选择确认位置点后选点组件会触发该事件，回传用户的位置信息
        var loc = event.data;
        if (loc && loc.module == 'locationPicker') {//防止其他应用也会向该页面post信息，需判断module是否为'locationPicker'
          console.log('location', loc);
        }
    }, false);
</script>
```

### 6.4 返回的位置信息格式

```javascript
{
    module:'locationPicker',
    latlng: {
        lat: 39.998766,
        lng: 116.273938
    },
    poiaddress: "北京市海淀区新建宫门路19号",
    poiname: "颐和园",
    cityname: "北京市"
}
```

### 6.5 调用方式二

> 通过页面跳转的方式调用该组件的时候，开发者需要设置backurl参数，用户点击选中的位置点后，页面跳转至开发者指定的返回地址（backurl），并将位置信息添加到回跳地址（backurl）上。

> 例如：[https://apis.map.qq.com/tools/locpicker?search=1&type=0&backurl=http://3gimg.qq.com/lightmap/components/locationPicker2/back.html&key=yourkey&referer=myapp](https://apis.map.qq.com/tools/locpicker?search=1&type=0&backurl=http://3gimg.qq.com/lightmap/components/locationPicker2/back.html&key=yourkey&referer=myapp)

### 6.6 调用参数

| 参数名 | 必填 | 参数说明 | 示例 |
| --- | --- | --- | --- |
| type | 是 | 该参数代表该组件的两种不同的调用方法。<br>0：表示该组件是以页面跳转的方式调用的，此时需要加上backurl参数，backurl参数表示用户点击选择的位置点后的回跳地址。<br>1：表示该组件是以iframe内嵌页面的形式调用的。 | 示例1，type=0&backurl=XXX<br>示例2，type=1 |
| search | 否 | 0：不显示搜索区域<br>1：显示搜索区域（缺省值） | search=1 |
| policy | 否 | 该参数代表关键词输入提示的策略。<br>0：默认，常规策略（缺省值）。<br>1：本策略主要用于收货地址、上门服务地址的填写，提高了小区类、商务楼宇、大学等分类的排序，过滤行政区、道路等分类（如海淀大街、朝阳区等），排序策略引入真实用户对输入提示的点击热度，使之更为符合此类应用场景，体验更为舒适。 | policy=1 |
| mapdraggable | 否 | 0：地图区域不可拖动<br>1：地图区域可拖动（缺省值） | mapdraggable=0 |
| zoom | 否 | 地图区域的缩放级别，取值范围是1-18，默认值是15 | zoom=13 |
| coord | 否 | 在指定位置附近进行位置选择,coord用英文逗号分隔，纬度在前，经度在后 | coord=40.022964,116.319723 |
| coordtype | 否 | 输入的coord坐标类型<br>可选值为[1,6]之间的整数，每个数字代表的类型说明： <br>1. GPS坐标 <br>2. sogou经纬度 <br>3. baidu经纬度 <br>4. mapbar经纬度 <br>5. [默认]腾讯、google、高德坐标 <br>6. sogou墨卡托 | coordtype=5 |
| radius | 否 | 周边检索的半径，默认值是在1000米范围内检索，取值范围是1000-5000 | radius=2000 |
| total | 否 | 显示周边检索的结果数 | total=10 |
| key | 是 | 开发密钥(key) | key=your key<br>特别说明：若您的key已设置webservice域名白名单，请在 [白名单](https://lbs.qq.com/dev/console/key/manage) 中增加本组件域名 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=myapp |

### 6.7 预览

请在下方输入框填入您的key，点击按钮生成二维码（key可在控制台应用管理中自行创建）

## 7. URI API（地图调起）

> 原文：https://lbs.qq.com/webApi/uriV1/uriGuide/uriOverview
> 收录页面：11 篇（按官网左侧文档树顺序）

### 7.1 概述

![](http://p.qpic.cn/lbsconsole/0/8a21838dc8e9064d5d7c6a805aa75a28/0)

#### 关于 URI API

URI API是一组用于打开腾讯地图网站或者打开用户手机上安装的腾讯地图产品的协议接口，一般在第三方网站或应用中需要用到地图相关的功能时，可以通过这套接口启动腾讯地图产品的不同功能模块，为用户提供地图及导航服务。
全面覆盖腾讯地图功能，包括周边地点搜索、公交搜索、路线导航、逆地址解析、地点标注、街景展示。
零代码开发，没有编程基础的用户，也可以通过简单设置，在应用中加入地图、导航功能。
#### 适用平台

面向浏览器：WebPC版腾讯地图、移动端浏览器H5版腾讯地图。 
面向移动端APP：Android版腾讯地图、iOS版腾讯地图。

### 7.2 接口调用说明

适用于在手机端APP 和 手机浏览器中，调起腾讯地图APP。
iOS、HarmonyOS NEXT通过scheme调用，Android使用Intent调用，统一协议为： 
qqmap://map/

#### APP判断手机中是否安装腾讯地图

1. Android系统：请检测包名 com.tencent.map
2. iOS系统：腾讯地图的URL Sheme 是qqmap:// ，直接调用系统的canOpenURL进行判断
3. HarmonyOS NEXT系统：腾讯地图的URL Sheme 是qqmap:// ，可以通过调用canOpenLink进行判断，[详情可参考文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/canopenlink)

#### 手机中未安装腾讯地图APP的处理方式 
##### Android&iOS系统： 
打开腾讯地图下载页 
当用户手机中未安装腾讯地图APP时，可通过浏览器调起腾讯地图下载页，为用户提供下载，实现体验闭环。
下载页链接：
[https://pr.map.qq.com/j/tmap/download?key=YourKey](https://pr.map.qq.com/j/tmap/download?key=YourKey)
a. 该页面会自动区分Android 与 iOS ，并下载相应APP包；
b. YourKey：开发者Key，选填（[点此申请](https://lbs.qq.com/dev/console/key/add)，Key类型选择“浏览器”），用于标识开发者身份。
##### HarmonyOS NEXT系统： 
腾讯地图需要跳转到应用商店下载，可以通过[鸿蒙使用App Link](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/app-linking-startup)实现应用间跳转，跳转到应用商店的[腾讯地图详情页](https://appgallery.huawei.com/app/detail?id=com.tencent.mapohos) 
鸿蒙腾讯地图的包名:com.tencent.mapohos

#### 手机端调用结果

![](http://p.qpic.cn/lbsconsole/0/07df961cd44b3b87daa2507bc10e2554/0)

### 7.3 导航/路线规划

#### 导航和路线规划

根据指定起点、终点以及出行方式，调起腾讯地图APP的路线规划功能，查询出行路线，并在地图中展示。

Android、iOS 、HarmonyOS NEXT调用地址：qqmap://map/routeplan
#### 功能参数列表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| type | 是 | 路线规划方式参数：<br>公交：bus <br>驾车：drive <br>步行：walk <br>骑行：bike（HarmonyOS 暂不支持） | type=bus 或 type=drive 或 type=walk 或 type=bike |
| from | 否 | 起点名称 | from=鼓楼 |
| fromcoord | 是 | 起点坐标，格式：lat,lng （纬度在前，经度在后，逗号分隔） <br>功能参数值：CurrentLocation ：使用定位点作为起点坐标 | fromcoord=39.907380,116.388501 <br>fromcoord=CurrentLocation |
| to | 否 | 终点名称 | to=奥林匹克森林公园 |
| tocoord | 是 | 终点坐标 | tocoord=40.010024,116.392239 |
| touid | 否 | 终点POI ID（可通过腾讯位置服务地点搜索接口得到），当目的地为<br>较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>注：所传入POI不可与tocoord距离过远，否则将不起作用 | touid=12609347545913930473 |
| passes | 否 | 途经点，最多支持15个，格式：<br>name:名称;coord:纬度,经度<br>注：每个途经点后面都需用 “\|” 分隔\ | passes=name:新业路(地铁站);coord:30.248015,120.207788;\|name:华联·全景天地;coord:30.245793,120.218048\| |
| referer | 是 | 请填写开发者key， [[点此申请](https://lbs.qq.com/dev/console/key/add)] | referer=OB4BZ-D4W3U-***** |

#### 调用示例

> //调起腾讯地图APP，显示由清华大学到怡和世家小区的驾车路线 \
> qqmap://map/routeplan?type=drive&from=清华&fromcoord=39.994745,116.247282&to=怡和世家&tocoord=39.867192,116.493187&referer=OB4BZ-D4W3U-*****

![](http://p.qpic.cn/lbsconsole/0/017894eda42a5d116376981eae17169b/0)

### 7.4 地点搜索

#### 周边搜索

调起腾讯地图APP，实现周边 或 指定城市范围搜索，并在地图上显示符合搜索条件的地点。

Android 和 iOS 调用地址：qqmap://map/search

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| keyword | 是 | 搜索关键字 | keyword=肯德基 |
| center | 是 | 中心点位置,注意center=CurrentLocation只在手机端有效，表示自动获取设备当前位置作为中心点 | center=39.907534,116.459256或<br>center=CurrentLocation |
| radius | 是 | 以center为中心的查询范围半径，单位：米 | radius=800 |
| referer | 是 | 请填写开发者key， [[点此申请](https://lbs.qq.com/dev/console/key/add)] | referer=OB4BZ-D4W3U-***** |

#### 调用示例

调起腾讯地图APP，搜索center坐标周边1000米的美食

> qqmap://map/search?keyword=美食&center=39.977169,116.336954&radius=1000&referer=OB4BZ-D4W3U-*****

![](http://p.qpic.cn/lbsconsole/0/badb4dbc7890ba529d6d8b14946364d8/0)

#### 城市范围搜索

Android 和 iOS 调用地址：qqmap://map/search

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| keyword | 是 | keyword=麦当劳 | 查询关键字 |
| region | 否 | region=北京 | 限定搜索城市 |
| referer | 是 | 请填写开发者key， [[点此申请](https://lbs.qq.com/dev/console/key/add)] | referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77 |

#### 调用示例：

> //调起腾讯地图APP，在上海搜索美食 \
> qqmap://map/search?keyword=美食& region=上海&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77

![](http://p.qpic.cn/lbsconsole/0/1de38720a10cb9a0e10e623fcafe88fc/0)

### 7.5 探索周边

调起腾讯地图APP，根据指定坐标，显示周边热门地点。

Android 和 iOS 调用地址：qqmap://map/nearby

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| coord | 是 | lat&lt;纬度>,lng&lt;经度>，中心点经纬度 | coord=39.904956,116.389449 |
| placeName | 是 | 地点名称，用于探索周边页面Title展示 | placeName=中关村 |
| referer | 是 | 请填写开发者key， [[点此申请](https://lbs.qq.com/dev/console/key/add)] | referer=OB4BZ-D4W3U-***** |

#### 调用示例

> //调起腾讯地图APP，探索中关村周边 \
> qqmap://map/nearby?coord=39.984026,116.307492&placeName=中关村&referer=OB4BZ-D4W3U-*****

![](http://p.qpic.cn/lbsconsole/0/c6c5a594c045ca982ad6de92d27ecf9a/0)

### 7.6 地点标注

根据指定参数，调起腾讯地图APP，并在地图指定坐标位置添加标注。

Android 和 iOS 调用地址：qqmap://map/marker
| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| marker | 是 | marker参数的格式： marker=markerAttributes\|markerAttributesI… <br>每个markerAttributes定义了一个标注的全部属性，markerAttributes之间以"I"分隔。<br>markerAttributes格式： key:value;key:value… key是属性名，取值包括： <br>coord：标的坐标，格式：lat,lng 纬度在前经度在后 <br>title：标注点名称 <br>addr：地址<br>各key和value之间用英文冒号分隔，各key/value对之间用英文分号分隔。<br>注：目前仅支持添加一个标注 | marker=coord:39.892326,116.342763; <br>title:超好吃冰激凌; <br>addr:手帕口桥北铁路道口 |
| referer | 是 | 请填写开发者key， [[点此申请](https://lbs.qq.com/dev/console/key/add)] | referer=OB4BZ-D4W3U-***** |

#### 调用示例

> //调起腾讯地图APP，并在图上标注位置
> qqmap://map/marker?marker=coord:39.892326,116.342763;title:超好吃冰激凌;addr:手帕口桥北铁路道口&referer=OB4BZ-D4W3U-*****

![](http://p.qpic.cn/lbsconsole/0/298ded0b1ac2c8b6c6c608d9f75790f4/0)

#### 地点标注（坐标自动生成标注名称）

当您要标注的地点只有坐标而没有相关名称、地址等信息时可使用本接口，本接口通过传入的坐标自动生成地址，并标注在地图中。

Android 和 iOS 调用地址：qqmap://map/geocoder

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| coord | 是 | at&lt;纬度>,lng&lt;经度> | coord=39.904956,116.389449 |
| referer | 是 | 请填写开发者key， [[点此申请](https://lbs.qq.com/dev/console/key/add)] | referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77 |

#### 调用示例：

> //调起腾讯地图APP，并在图上标注位置，标注名称由腾讯地图自动生成 \
> qqmap://map/geocoder?coord=39.916748,116.318221&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77

![](http://p.qpic.cn/lbsconsole/0/c888397e3d8a453428f743ccd7890bd8/0)

### 7.7 接口调用说明

#### 引用地址

指定启用的腾讯地图产品类型；

Web/Wap版地图： [https://apis.map.qq.com/uri/v1/](https://apis.map.qq.com/uri/v1/)

#### 方法及参数

指定启用的功能及该功能需要设定的参数。格式：method?param=value[&param=value&…]

其中，method是方法名，具体支持的方法有：

search，地点/公交搜索，周边搜索；

routeplan，路线规划，包括公交、驾车；

geocoder，逆地址解析；

marker，地点标注；

streetview，街景展示。

#### 一个示例

> [https://apis.map.qq.com/uri/v1/search?keyword=酒店&region=北京&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/search?keyword=%E9%85%92%E5%BA%97&region=%E5%8C%97%E4%BA%AC&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

注意：一次完整的URI调用需要包含两部分信息：引用地址、方法及参数。

说明：[https://apis.map.qq.com/uri/v1/](https://apis.map.qq.com/uri/v1/) 是引用地址，search是方法名，keyword、region、referer是参数名。

#### 在Web浏览器打开示例效果

![](http://p.qpic.cn/lbsconsole/0/62799fe2d865a74351a93a5c9fc93394/0)

#### 在手机浏览器打开示例效果

![](http://p.qpic.cn/lbsconsole/0/e39c137abf393307f3890501b6856156/0)
![](http://p.qpic.cn/lbsconsole/0/ba07bc5aaa6e69f8f503ba34709fecc7/0)

### 7.8 地点标注

#### 自定义标注

根据指定参数，调起腾讯地图产品的地点标注功能，在地图上指定坐标处添加标注，标注支持用户点击查看详情，详情由调用方设定。

方法名：marker

#### 功能参数表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| marker | 是 | marker参数的格式：<br>marker=markerAttributesImarkerAttributesI…<br>每个markerAttributes定义了一个标注的全部属性，markerAttributes之间以"I"分隔。<br>markerAttributes格式：<br>key:value;key:value…<br>key是属性名，key取值包括coord、title、addr、tel、uid等属性名，参见marker属性表。<br>value是属性值，如coord的value形式为"lat,lng"。各属性的取值说明请参考：marker属性表。<br>各key和value之间用英文冒号分隔，各key/value对之间用英文分号分隔。<br>注：目前PC端仅支持添加一个标注，也即只能有一个属性集。移动端支持多个点的标注，参考 [位置展示组件](https://lbs.qq.com/tool/component-marker.html) | marker=coord:39.892326,116.342763;<br>title:超好吃冰激凌;<br>addr:手帕口桥北铁路道口 |
| coord_type | 否 | 坐标类型，取值如下：<br>1 GPS<br>2 腾讯坐标（默认）<br>如果用户指定该参数为非腾讯地图坐标系，则URI API自动进行坐标处理，以便准确对应到腾讯地图底图上。 | coord_type=1 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=您的应用名 |

#### marker属性表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| coord | 是 | 标注点的位置坐标：<br>lat,lng<br>注意：纬度在前，经度在后，两值之间用英文逗号分隔。 | coord:39.892326,116.342763 |
| title | 是 | 标注点名称 | title:超好吃冰激凌 |
| addr | 是 | 地址 | addr:北京市手帕口桥北铁路道口 |
| tel | 否 | 电话 | tel:010-88888888 |
| uid | 否 | 该参数将指定一个POI的唯一标识，<br>可根据id获取腾讯基础库中的POI详情 | uid:11031837053015339230 |

#### 调用示例

> [https://apis.map.qq.com/uri/v1/marker?marker=coord:39.892326,116.342763;title:超好吃冰激凌;addr:手帕口桥北铁路道口&referer=myapp](https://apis.map.qq.com/uri/v1/marker?marker=coord:39.892326,116.342763;title:%E8%B6%85%E5%A5%BD%E5%90%83%E5%86%B0%E6%BF%80%E5%87%8C;addr:%E6%89%8B%E5%B8%95%E5%8F%A3%E6%A1%A5%E5%8C%97%E9%93%81%E8%B7%AF%E9%81%93%E5%8F%A3&referer=myapp)

该示例将调用Web(或Wap)地图产品的地点标注功能，在地图上坐标为coord处加标注。用户点开还可以看title、addr等详情。

#### 手机端调用结果

![](http://p.qpic.cn/lbsconsole/0/3f7caae764ed535dfd6fe912aa639641/0)

#### 逆地址标注

根据指定坐标，调起腾讯地图产品的逆地址解析功能，在地图上标注坐标的位置，同时展示根据坐标解析出来的地址详情。

方法名：geocoder

#### 功能参数表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| coord | 是 | lat&lt;纬度>,lng&lt;经度> | coord=39.904956,116.389449 |
| coord_type | 否 | 坐标类型，取值如下：<br>1 GPS<br>2 腾讯坐标（默认）<br>如果用户指定该参数为非腾讯地图坐标系，则URI API自动进行坐标处理，以便准确对应到腾讯地图底图上。 | coord_type=1 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=您的应用名 |

#### 调用示例

> [https://apis.map.qq.com/uri/v1/geocoder?coord=40.040452,116.273486;title:腾讯北京总部大楼;addr:北京市海淀区西北旺东路10号&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/geocoder?coord=40.040452,116.273486;title:%E8%85%BE%E8%AE%AF%E5%8C%97%E4%BA%AC%E6%80%BB%E9%83%A8%E5%A4%A7%E6%A5%BC;addr:%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E8%A5%BF%E5%8C%97%E6%97%BA%E4%B8%9C%E8%B7%AF10%E5%8F%B7&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的逆地址解析功能，在地图上坐标为coord处加标注，用户点开还可以看该坐标对应的地址详情。

#### 手机端调用结果

![](https://p.qpic.cn/lbsconsole/0/055d8e5e8ed3caef470cf94241a452fd/0)

### 7.9 地点搜索

#### 城市搜索

根据指定的搜索词，及搜索范围等参数，调起腾讯地图产品的搜索功能，发起地点、地址、公交搜索，并直接在地图上展示搜索结果。

注意：这里的公交搜索是指公交线搜索。例如搜索110路的信息。如果要进行公交换乘方案搜索，请使用路线规划接口。

方法名：search

#### 功能参数表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| keyword | 是 | 搜索关键字 | keyword=酒店 |
| region | 否 | 限定搜索城市 | region=北京 |
| bound | 否 | 限定搜索坐标范围：<br>矩形范围区域，参数需给定矩形 左下(西南) 和 右上(东北) 位置坐标<br>lat,lng &lt;左下角>,lat,lng &lt;右上角> | bound=39.907293,116.368935,39.914996,116.379321 |
| coord_type | 否 | 坐标类型，取值如下：<br>1 GPS<br>2 腾讯坐标（默认）<br>如果用户指定该参数为非腾讯地图坐标系，则URI API自动进行坐标处理，以便准确对应到腾讯地图底图上。 | coord_type=1 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=您的应用名 |

#### 调用示例1

> [https://apis.map.qq.com/uri/v1/search?keyword=酒店&region=北京&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/search?keyword=%E9%85%92%E5%BA%97&region=%E5%8C%97%E4%BA%AC&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的地点搜索功能，在北京市范围内，搜索“酒店”。

#### 手机端调用示例1结果

![](http://p.qpic.cn/lbsconsole/0/49db5cdface3a89bfafd8d296fee5b7b/0)
![](http://p.qpic.cn/lbsconsole/0/377ba5aff18af56ce81ba8293d0031bc/0)

#### 调用示例2

> [https://apis.map.qq.com/uri/v1/search?keyword=110路&region=北京&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/search?keyword=110%E8%B7%AF&region=%E5%8C%97%E4%BA%AC&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的地点搜索功能，在北京市范围内，搜索公交线路“110路”。

#### 手机端调用示例2结果

![](http://p.qpic.cn/lbsconsole/0/d17d7498bc945b519764fca49dabd963/0)
![](http://p.qpic.cn/lbsconsole/0/eeaf8dde34a0394452db995dc845d418/0)

#### 调用示例3

> [https://apis.map.qq.com/uri/v1/search?keyword=北京市海淀区复兴路28号&region=北京&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/search?keyword=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E5%A4%8D%E5%85%B4%E8%B7%AF28%E5%8F%B7&region=%E5%8C%97%E4%BA%AC&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的地点搜索功能，在北京市范围内，搜索地址“北京市海淀区复兴路28号”。

#### 调用示例3结果

![](http://p.qpic.cn/lbsconsole/0/15d6d14ba5e0268fa9766eab0b3ff7aa/0)
![](http://p.qpic.cn/lbsconsole/0/bf4a195be62d50e6ea6ff50d7d47670f/0)

#### 周边搜索

根据指定的中心点，搜索半径，搜索词，调起腾讯地图的周边搜索功能，搜索中心点周围的地点，并在地图上显示符合搜索条件的地点。

方法名：search

#### 功能参数表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| keyword | 是 | 搜索关键字 | keyword=肯德基 |
| center | 是 | 中心点位置,注意center=CurrentLocation只在手机端有效，表示自动获取设备当前位置作为中心点 | center=39.907534,116.459256或center=CurrentLocation |
| radius | 是 | 以center为中心的查询范围半径，单位：米 | radius=800 |
| coord_type | 否 | 坐标类型，取值如下：<br>1 GPS<br>2 腾讯坐标（默认）<br>如果用户指定该参数为非腾讯地图坐标系，则URI API自动进行坐标处理，以便准确对应到腾讯地图底图上。 | coord_type=1 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=您的应用名 |

#### 调用示例

> [https://apis.map.qq.com/uri/v1/search?keyword=肯德基&center=39.908491,116.374328&radius=1000&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/search?keyword=%E8%82%AF%E5%BE%B7%E5%9F%BA&center=39.908491,116.374328&radius=1000&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的周边搜索功能，以center为中心，半径1000米范围内，搜索“肯德基”。

#### 手机端调用结果

![](http://p.qpic.cn/lbsconsole/0/8cd4ffb27ec6a5da2e585de03eeb638a/0)
![](http://p.qpic.cn/lbsconsole/0/58c13f876c4a0f531e3a89fc47ac6aa8/0)

### 7.10 路线规划

根据指定起点、终点，以及出行方式，调起腾讯地图产品的路线规划功能，查询出行路线，并基于地图展示路线。

方法名：routeplan

#### 功能参数表

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| type | 是 | 路线规划方式参数：<br>公交：bus<br>驾车：drive<br>步行：walk（仅适用移动端） | type=bus<br>type=drive <br>type=walk |
| from | 二选一 | 起点名称 | fromcoord=39.907380,116.388501 |
| fromcoord |  | 起点坐标<br>移动端如果起点名称和起点坐标均未传递，则使用当前定位位置作为起点 | to=奥林匹克森林公园 |
| to | 是 | 终点名称 | to=奥林匹克森林公园 |
| tocoord | 否 | 终点坐标 | tocoord=40.010024,116.392239 |
| coord_type | 否 | 坐标类型，取值如下：<br>1 GPS<br>2 腾讯坐标（默认）<br>如果用户指定该参数为非腾讯地图坐标系，则URI API自动进行坐标处理，以便准确对应到腾讯地图底图上。 | coord_type=1 |
| policy | 否 | 本参数取决于type参数的取值<br>公交：type=bus，policy有以下取值<br>0：较快捷<br>1：少换乘<br>2：少步行<br>3：不坐地铁<br>驾车：type=drive，policy有以下取值<br>0：较快捷<br>1：无高速<br>2：距离<br>policy的取值缺省为0 | policy=1 |
| referer | 是 | 调用来源，一般为您的应用名称，为了保障对您的服务，请务必填写！ | referer=您的应用名 |

#### 调用示例1

> [https://apis.map.qq.com/uri/v1/routeplan?type=bus&from=我的家&fromcoord=39.980683,116.302&to=中关村&tocoord=39.9836,116.3164&policy=1&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/routeplan?type=bus&from=%E6%88%91%E7%9A%84%E5%AE%B6&fromcoord=39.980683,116.302&to=%E4%B8%AD%E5%85%B3%E6%9D%91&tocoord=39.9836,116.3164&policy=1&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的路线规划功能，以fromcoord为起点坐标，以tocoord为终点坐标，查询公交换乘方案，策略是换乘最少，在地图上展示规划出的路线，起点名称显示from参数，终点名称显示to参数。

#### 手机端调用结果

![](http://p.qpic.cn/lbsconsole/0/a063171f764433b53806feb0c2db1e86/0)
![](http://p.qpic.cn/lbsconsole/0/210807ad747c85b2923748dd88e9bcc8/0)

#### 调用示例2

> [https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=中关村&to=望京&policy=0&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77](https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=%E4%B8%AD%E5%85%B3%E6%9D%91&to=%E6%9C%9B%E4%BA%AC&policy=0&referer=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

该示例将调用Web(或Wap)地图产品的路线规划功能，以from为起点，以to为终点，查询驾车行驶方案，策略是较快捷，在地图上展示规划出的路线。

#### PC端浏览器调用示例结果

![](http://p.qpic.cn/lbsconsole/0/e9140971e2a189e8e92e11404a1e96b2/0)

### 7.11 更新日志

#### 2025-06-18 v2.1

鸿蒙版本腾讯地图APP调起功能上线：

- 支持HarmonyOS通过scheme调起腾讯地图APP
- 支持导航/路线规划功能
- [查看详情](https://lbs.qq.com/webApi/uriV1/uriGuide/uriMobileGuide)  
    
#### 2018-05-30 v2.0

腾讯地图APP调起功能上线：

- 支持iOS通过scheme、Android使用Intent调用调起腾讯地图APP
- 支持导航/路线规划、地点搜索、地点标注、街景等多项功能
- [查看详情](https://lbs.qq.com/uri_v1/index.html)  
    
#### 2015-11-05 v1.5

V1.5版本主要更新如下：

- 更新优化移动端交互  
    
#### 2014-04-21 v1.0

V1.0版本发布，主要功能：

- 地点搜索：支持指定城市内搜索、周边搜索，搜索类型有公交、地点、地址；
- 路线导航：公交路线导航、驾车路线导航；
- 逆地址解析：解析坐标，获取坐标在地图上的地址，并标注该位置；
- 地点标注：在给定坐标处添加图标，同时可设置；
- 街景展示：根据给定场景ID以及视角，打开该场景的街景。
