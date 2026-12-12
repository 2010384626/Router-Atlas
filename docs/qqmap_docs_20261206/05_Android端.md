# 腾讯位置服务 · Android端

> 来源：https://lbs.qq.com/docs-square ｜ 分类产品数：5 ｜ 抓取时间：2026-12-06

## 目录

- [1. Android地图SDK](#1-android地图sdk)
  - [1.1 概述](#11-概述)
  - [1.2 基础知识](#12-基础知识)
  - [1.3 获取Key](#13-获取key)
  - [1.4 AndroidStudio配置](#14-androidstudio配置)
  - [1.5 开发注意事项](#15-开发注意事项)
  - [1.6 隐私合规接口](#16-隐私合规接口)
  - [1.7 显示基础地图](#17-显示基础地图)
  - [1.8 切换地图类型](#18-切换地图类型)
  - [1.9 室内图](#19-室内图)
  - [1.10 离线地图](#110-离线地图)
  - [1.11 个性化地图](#111-个性化地图)
  - [1.12 显示3D建筑物](#112-显示3d建筑物)
  - [1.13 设置地图视野](#113-设置地图视野)
  - [1.14 视野范围设置](#114-视野范围设置)
  - [1.15 限制显示区域](#115-限制显示区域)
  - [1.16 基础控件设置](#116-基础控件设置)
  - [1.17 控件位置调整](#117-控件位置调整)
  - [1.18 绘制点标记](#118-绘制点标记)
  - [1.19 绘制信息窗口](#119-绘制信息窗口)
  - [1.20 绘制线](#120-绘制线)
  - [1.21 绘制圆弧](#121-绘制圆弧)
  - [1.22 绘制面](#122-绘制面)
  - [1.23 自定义瓦片层](#123-自定义瓦片层)
  - [1.24 个性化图层](#124-个性化图层)
  - [1.25 元素压盖顺序](#125-元素压盖顺序)
  - [1.26 OpenGL绘制](#126-opengl绘制)
  - [1.27 AOI面](#127-aoi面)
  - [1.28 蜂窝图](#128-蜂窝图)
  - [1.29 矢量热力图](#129-矢量热力图)
  - [1.30 弧线图](#130-弧线图)
  - [1.31 轨迹图](#131-轨迹图)
  - [1.32 散点图](#132-散点图)
  - [1.33 gltf三维模型](#133-gltf三维模型)
  - [1.34 GroundOverlay](#134-groundoverlay)
  - [1.35 显示定位](#135-显示定位)
  - [1.36 检索功能概述](#136-检索功能概述)
  - [1.37 地点搜索](#137-地点搜索)
  - [1.38 周边推荐](#138-周边推荐)
  - [1.39 ID查询](#139-id查询)
  - [1.40 关键词输入提示](#140-关键词输入提示)
  - [1.41 行政区划](#141-行政区划)
  - [1.42 地址解析](#142-地址解析)
  - [1.43 逆地址解析](#143-逆地址解析)
  - [1.44 路线规划服务](#144-路线规划服务)
  - [1.45 手势控制](#145-手势控制)
  - [1.46 状态事件回调](#146-状态事件回调)
  - [1.47 地图组件接入指南](#147-地图组件接入指南)
  - [1.48 点聚合](#148-点聚合)
  - [1.49 小车平滑移动](#149-小车平滑移动)
  - [1.50 地图截屏](#150-地图截屏)
  - [1.51 坐标转换](#151-坐标转换)
  - [1.52 参考手册](#152-参考手册)
  - [1.53 3D版地图SDK](#153-3d版地图sdk)
  - [1.54 合规说明](#154-合规说明)
- [2. Android定位SDK](#2-android定位sdk)
  - [2.1 概述](#21-概述)
  - [2.2 创建工程](#22-创建工程)
  - [2.3 快速开始](#23-快速开始)
  - [2.4 隐私合规接口](#24-隐私合规接口)
  - [2.5 连续定位](#25-连续定位)
  - [2.6 单次定位](#26-单次定位)
  - [2.7 场景定位](#27-场景定位)
  - [2.8 后台定位](#28-后台定位)
  - [2.9 地理围栏](#29-地理围栏)
  - [2.10 步骑行惯导](#210-步骑行惯导)
  - [2.11 北斗定位](#211-北斗定位)
  - [2.12 辅助功能](#212-辅助功能)
  - [2.13 错误码对照表](#213-错误码对照表)
  - [2.14 状态码对照表](#214-状态码对照表)
  - [2.15 RequestLevel说明](#215-requestlevel说明)
  - [2.16 适配文档](#216-适配文档)
  - [2.17 下载](#217-下载)
  - [2.18 合规说明](#218-合规说明)
- [3. Android导航SDK](#3-android导航sdk)
  - [3.1 概述](#31-概述)
  - [3.2 快速集成](#32-快速集成)
  - [3.3 隐私合规接口](#33-隐私合规接口)
  - [3.4 快速开始](#34-快速开始)
  - [3.5 驾车路径规划](#35-驾车路径规划)
  - [3.6 驾车导航控制](#36-驾车导航控制)
  - [3.7 导航事件监听](#37-导航事件监听)
  - [3.8 驾车导航地图控制](#38-驾车导航地图控制)
  - [3.9 默认UI](#39-默认ui)
  - [3.10 导航语音播报](#310-导航语音播报)
  - [3.11 定位管理](#311-定位管理)
  - [3.12 货车导航路径规划](#312-货车导航路径规划)
  - [3.13 货车路径规划参数](#313-货车路径规划参数)
  - [3.14 摩托车导航路径规划](#314-摩托车导航路径规划)
  - [3.15 快速开始](#315-快速开始)
  - [3.16 骑行路径规划](#316-骑行路径规划)
  - [3.17 骑行导航控制](#317-骑行导航控制)
  - [3.18 导航事件监听](#318-导航事件监听)
  - [3.19 骑行导航地图控制](#319-骑行导航地图控制)
  - [3.20 默认UI](#320-默认ui)
  - [3.21 导航语音播报](#321-导航语音播报)
  - [3.22 定位管理](#322-定位管理)
  - [3.23 快速开始](#323-快速开始)
  - [3.24 步行路径规划](#324-步行路径规划)
  - [3.25 步行导航控制](#325-步行导航控制)
  - [3.26 导航事件监听](#326-导航事件监听)
  - [3.27 步行导航地图控制](#327-步行导航地图控制)
  - [3.28 默认UI](#328-默认ui)
  - [3.29 导航语音播报](#329-导航语音播报)
  - [3.30 定位管理](#330-定位管理)
  - [3.31 常见问题](#331-常见问题)
  - [3.32 参考文档](#332-参考文档)
  - [3.33 Android导航SDK](#333-android导航sdk)
  - [3.34 合规说明](#334-合规说明)
- [4. Android轨迹SDK](#4-android轨迹sdk)
  - [4.1 概述](#41-概述)
  - [4.2 使用限制](#42-使用限制)
  - [4.3 创建工程](#43-创建工程)
  - [4.4 隐私合规接口](#44-隐私合规接口)
  - [4.5 轨迹上报](#45-轨迹上报)
  - [4.6 轨迹查询](#46-轨迹查询)
  - [4.7 服务通知](#47-服务通知)
  - [4.8 相关下载](#48-相关下载)
  - [4.9 合规说明](#49-合规说明)
- [5. RTK服务鉴权SDK](#5-rtk服务鉴权sdk)
  - [5.1 版本变更历史](#51-版本变更历史)
  - [5.2 概述](#52-概述)
  - [5.3 SDK API接口](#53-sdk-api接口)
  - [5.4 Android 平台API接口](#54-android-平台api接口)
  - [5.5 Linux 平台SDK 集成示例](#55-linux-平台sdk-集成示例)
  - [5.6 Android 平台SDK集成示例](#56-android-平台sdk集成示例)
  - [5.7 下载](#57-下载)
  - [5.8 合规说明](#58-合规说明)

## 1. Android地图SDK

> 原文：https://lbs.qq.com/mobile/androidMapSDK/developerGuide/androidSummary
> 收录页面：54 篇（按官网左侧文档树顺序）

### 1.1 概述

3D地图SDK

最后更新时间:

2026-10-13

地图效果炫，支持旋转，3D楼块，提供更多实用接口如热力图、路况等。

适用于对地图强依赖场景，如导航、打车、代驾等。也可用于可穿戴设备。

SDK名称：腾讯地图地图SDK

开发者：深圳市腾讯计算机系统有限公司

版本：[6.15.1](https://lbs.qq.com/mobile/androidMapSDK/download/3dDownload#6.15.1)

> 注意：如果您从4.5.6版本以下升级上来，需要注意[隐私合规接口](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/AgreePrivacy)。

主要功能：基础地图、地图视野、地图控件、覆盖物、数据可视化、定位、检索、地图事件、组件等

个人信息处理规则：[https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40](https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40)

使用说明：[https://lbs.qq.com/mobile/androidMapSDK/developerGuide/getKey](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/getKey)

参考手册：[https://mapapi.qq.com/sdk/map/android/javadoc/index.html](https://mapapi.qq.com/sdk/map/android/javadoc/index.html)

合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/mapSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/mapSdkComplianceGuide)

功能介绍

| Head | Head | Head |
| --- | --- | --- |
|  |  |  |
| ![](https://p.qpic.cn/lbsconsole/0/d2db66b8fbfb364dc53f7d2a1353a4a0/0) 地图显示显示平面地图及路网。 | ![](https://p.qpic.cn/lbsconsole/0/284ed710c7b7b9e1cb3f9929b9a4e393/0) 3D楼块3D版支持3D，卫星地图的显示以及地图平移、缩放、倾斜、旋转等地图操作。 | ![](https://p.qpic.cn/lbsconsole/0/86c5afc8b416b06b6eb95b30fbdcc7c0/0) 热力图用不同颜色的区块叠加在地图上描述业务数据分布，密度和变化趋势。 |
| \ | \ | \ |
| \ | \ | \ |
| ![](https://p.qpic.cn/lbsconsole/0/7482a66eada2c36787d7205ea797ee13/0) 线路显示支持多线路同界面显示。 | ![](https://p.qpic.cn/lbsconsole/0/90d75de46fb09c75720a8ff469f1a89c/0) 覆盖物支持点、线、面、圆以及自定义覆盖物的添加和删除。 | ![](https://p.qpic.cn/lbsconsole/0/8a2d5abaea38c623ec105211bb321cbc/0) 实时路况图支持全国主要城市的实时交通路况。 |
| \ | \ | \ |
| \ | \ | \ |
| ![](https://p.qpic.cn/lbsconsole/0/b29f563c549291df4b29d81f272a83f7/0) 卫星图显示卫星地图及路网。 |  |  |

### 1.2 基础知识

最后更新时间:2025-03-13

腾讯位置服务地图SDK（Android）是一套基于Android 4.3及以上版本的多种地理位置服务的应用程序接口。 通过调用该接口，您可以轻松访问腾讯地图服务和数据，构建功能丰富、交互性强、契合各种行业场景的地图类应用程序。也可以在自己的Android应用中加入地图相关的功能，包括：地图展示、标注、绘制图形等。

使用本平台地图SDK之前，在技术层面，您需具备一定的android编程经验并理解面向对象概念。此外，还需对地图类产品有一定程度的了解。

接入工程前您需要先熟悉下开发指南以及接口[参考手册](https://mapapi.qq.com/sdk/map/android/javadoc/index.html)，以方便您更快的接入。

您在使用中遇到任何问题，都可以及时向我们反馈。我们推荐您以下几种方式来获得解答：

1、在腾讯位置服务官网提交[工单](https://lbs.qq.com/dev/console/ticket/create?name=Android%E5%9C%B0%E5%9B%BESDK)，系统会将您的问题分配给专业的技术支持进行解答。

2、加入腾讯位置服务地图SDK开发者QQ群，群里有众多开发者和您一起讨论问题，群内管理员也会定期收集开发者提出的问题，安排专业技术支持进行解答。

QQ群号: 42043129

（请注意，地图作为一个 UI 控件，请保证对地图所有接口的使用都在**主线程调用** ！）

### 1.3 获取Key

**获取Key**

最后更新时间:2025-03-13

#### 1.注册开发者

登录腾讯位置服务[控制台](https://lbs.qq.com/dev/console/application/mine)，未注册过账号可以注册成为腾讯位置服务开发者：

![](https://p.qpic.cn/lbsconsole/0/798c1bf65a9dac3fa494d60e3d14b533/0)

#### 2.创建应用

点击创建应用，设置应用名称和应用类型，点击创建：

![](https://p.qpic.cn/lbsconsole/0/45bbe000cfa73a2fe0793f419ab5835b/0)

#### 3. 生成秘钥

```
1）填写KEY名称、描述、阅读并同意使用条款等应用信息；
2）勾选地图SDK配置，可以设置包名，包名要和APP一致；
3）使用检索功能需要勾选WebService API；
4）点击添加生成KEY；
```

![](https://p.qpic.cn/lbsconsole/0/047f2f55b67aaab1103bb8c8c5578dce/0)

### 1.4 AndroidStudio配置

最后更新时间:2025-03-13

推荐使用AndroidStudio作为开发工具。这里我们提供了腾讯地图 SDK 在 AndroidStudio 中的工程配置方法。

#### 第1步： 获取Key

[获取Key](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/getKey)

#### 第2步：创建AndroidStudio项目

在AndroidStudio中创建一个空的Android项目。

#### 第3步：在项目中集成SDK

在 AndroidStudio 项目中集成腾讯地图 SDK 主要有两种方式：

1. 手动将腾讯地图 sdk 的 jar 包和 so 库或者aar包导入到工程  
2. 通过 Gradle 配置 maven 或 jcenter 仓库集成 SDK  
    
我们更推荐用户使用第二种方式，通过 maven 导入腾讯地图 SDK，下面我们详细介绍下两种方式。

##### **方式一：通过拷贝 jar 包、so 库添加 SDK**

1. 首先，请您在[这里](https://lbs.qq.com/android_v1/log.html)获取腾讯地图 SDK for Andorid 及其 Demo。  
2. 解压下载的压缩包并拷贝文件  
    以4.3.4版本的地图功能为例，解压后，得到一个 libs文件夹，该文件夹中包含tencent-mapsdk-release-4.3.4.b8edc92f.jar文件和一个jniLibs文件夹(文件中包含所有的so库文件)。  
3. 将 libs 目录下的"*.jar"文件拷贝到 AndroidStudio 项目对应的 app/libs/ 文件夹下:  
    ![](https://p.qpic.cn/lbsconsole/0/2cecaee7bd725639d6743be94b052613/0)

4.右键该jar包，选择add as library，弹出如下窗口：

![](https://p.qpic.cn/lbsconsole/0/f5138490c1e6c6609b46a9a445362c08/0)

5.点击OK即可，变成下图所示就是导入成功：

![](https://p.qpic.cn/lbsconsole/0/7681d7ca63b119e850ff821a0c2a0d27/0)

6. 将 jniLibs 目录下的所有文件按照原目录格式，拷贝到AndroidStudio项目对应的 app/src/main/jniLibs/ 目录下:  
    ![](https://p.qpic.cn/lbsconsole/0/7fc1ca0c53da067e9bcdc87ca4829087/0)

##### **方式二：通过 Gradle 配置 maven 或 jcenter 仓库集成 SDK**

1. 在 Project 的 build.gradle 文件中配置 repositories，添加 maven 或 jcenter 仓库地址。  
    AndroidStudio 默认会在 Project 的 build.gradle 为所有module自动添加 jcenter 仓库地址，如果已存在，则不需要重复添加:

```java
buildscript {
    repositories {
        google()
        jcenter()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:3.5.0'
    }
}
//向所有模块配置仓库：
allprojects {
    repositories {
        google()
        jcenter()
        mavenCentral()
    }
}
```

2. 在 Project 的 build.gradle 文件中配置 maven 地址：

```java
maven {
     url "https://mirrors.tencent.com/repository/maven/tencent_public/"
}
maven {
     url "https://mirrors.tencent.com/repository/maven/tencent_public_snapshots"
}
maven {
     url "https://oss.sonatype.org/content/groups/public"
}
maven {
     url "https://oss.sonatype.org/content/repositories/snapshots/"
}
maven {
     url "https://oss.sonatype.org/content/repositories/staging/"
}
```

3. 在主工程 app module 的 build.gradle 文件配置 dependencies。  
    如需引入指定版本 SDK（所有 SDK 版本号与官网发版一致），则在 app module 的 build.gradle 中修改 maven 仓库版本号:

```java
dependencies {
    implementation fileTree(dir: 'libs', include: ['*.jar'])
   //最新版本号参考：https://lbs.qq.com/mobile/androidMapSDK/download/3dDownload
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.7.0'
}
```

#### 第4步：在AndroidManifest.xml的application标签中配置key

开发者申请key后，把Key输入工程的AndroidManifest.xml文件中，在application标签里，添加名称为TencentMapSDK的meta，如下所示(value值为申请的key)：

```java
	<meta-data
        android:name="TencentMapSDK"
        android:value="*****-*****-*****-*****-*****-*****"/>
```

#### 第5步：在AndroidManifest.xml中添加权限配置

地图SDK需要使用网络，访问硬件存储等系统权限，在AndroidManifest.xml文件里，添加如下权限：

```java
<!--腾讯地图 SDK 要求的权限(开始)-->
<!--访问网络获取地图服务-->
<uses-permission android:name="android.permission.INTERNET"/>
<!--检查网络可用性-->
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>
<!-- 访问WiFi状态 -->
<uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
<!--需要外部存储读写权限用于读取保存地图缓存-->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE"/>
<!--腾讯地图 SDK 要求的权限(结束)-->
```

#### 第6步： 在proguard-rules.pro中添加混淆配置

如果需要混淆您的工程，请在module里找到proguard-rules.pro文件，添加如下混淆脚本：

```java
-keep public class com.tencent.lbssearch.** {*;}
-keep public class com.tencent.map.** {*;}
-keep public class com.tencent.mapsdk.** {*;}
-keep public class com.tencent.tencentmap.**{*;}
-keep public class com.tencent.tmsbeacon.**{*;}
-keep public class com.tencent.tmsbeacon.**{*;}
-dontwarn com.qq.**
-dontwarn com.tencent.**
```

#### 注意事项

1. 依照上述方法集成SDK以后，就不需要使用第一种方式集成地图 SDK，否则会出现类冲突。
2. 对于2D地图只需要把jar包集成进去便可。

### 1.5 开发注意事项

最后更新时间:2025-03-13
- 开发者必须到腾讯地图官网申请开发者Key，才能正常使用SDK的功能，如果输入Key不正确，则地图无法正常浏览，所有的查询功能都无法使用。
- Key的输入位置，统一在AndroidManifest.xml文件中输入，其他地方输入无效，具体位置请参见demo或者开发指南。
- 项目必须使用UTF-8编码格式，如果出现类似“at java.net.URLEncoder.encode”的错误，请检查项目编码格式
- 建议使用继承自官方demo里的SupportMapFragmentActivity类的窗体来装载地图，因为SupportMapFragmentActivity会自动管理MapView的生命周期。如果不使用，则开发者需要自己管理MapView的生命周期。
- 如果出现oom(Out of Memory)异常，请确认是否使用了继承自官方demo里的SupportMapFragmentActivity的类来装载地图，如果没有使用，则需要在相应的父窗体生命周期函数里，调用MapView的相应生命周期方法，如MapView.onPause()，MapView.onDestroy()等。如果因为开发者其他功能占用太多内存而影响到地图模块的内存使用，建议把地图模块放在独立进程中运行，可以通过设置Activity的LaunchMode实现。
- 地理编码类GeocoderSearch的地理编码功能，如果查询没有结果，建议加入行政区划信息，或者使用更加详细的位置描述，例如，如果查询“银科大厦”没有结果，可以使用“北京海淀区银科大厦”。
- 地图SDK不包含定位功能，如果用户想使用定位功能，可以使用单独的腾讯定位SDK。
- 地图SDK使用国测局坐标系，GPS坐标需要转换到国测局坐标系，才能在腾讯地图中正确标注，目前暂时不提供坐标转换方法。使用腾讯定位sdk获取的坐标，是可以在腾讯地图SDK中正确标注的。
- 如有问题，可以到腾讯地图开发者论坛或者技术支持qq群寻求帮助。

#### 数据安全说明

为了保障用户的数据安全及APP的合规使用，在调用腾讯地图SDK时需要传入用户的实际位置信息，腾讯地图SDK会基于用户所在位置动态分配对应服务，对于上传的定位内容仅读取，不保存到本地，也不上传服务器；

新增接口如下：

| 类 | 方法&属性 | 说明 |
| --- | --- | --- |
| `CustomLocationProvider` | `void setMyLocationSource(CustomLocationProvider.MyLocationSource myLocationSource)` | 设置定位源 |
|  | `void setMyLocationSource(Handler requestHandler, CustomLocationProvider.MyLocationSource myLocationSource)` | 设置定位源，支持指定发起请求过程的线程 |
| `MyLocationSource` | `Location getMyLocation()` | 新增定位源接口 |

### 1.6 隐私合规接口

最后更新时间:2025-03-13

Android地图SDK自v4.5.6版本起增加了隐私合规接口，与之前版本不兼容，开发者使用v4.5.6及之后的版本需要保证用户同意隐私协议，设置同意地图SDK的隐私协议后才能正常使用地图SDK功能。

#### 1. 新增地图SDK隐私协议确认接口 setAgreePrivacy(boolean isAgree)，接口说明如下：

```java
/**
 * 设置用户是否同意隐私协议
 * 需要在初始化地图之前完成，传入true后才能正常使用地图功能
 * @param isAgree 是否同意隐私协议
 */
TencentMapInitializer.setAgreePrivacy(true);
```

注意：如果接入5.3.x版本或6.x及以上版本需要按序调用：

```java
TencentMapInitializer.setAgreePrivacy(context, true);
TencentMapInitializer.start(context);
```

#### 2. 若不要求sdk服务端不上传统计参数，如OAID，则可以配置全局扩展属性

```java
/**
 * 设置扩展属性
 * 需要在初始化地图之前完成，传入开发者自定义值用于调试地图功能
 */
TencentMapInitializer.addExtra("device_id", "自定义唯一设备ID");
```

### 1.7 显示基础地图

最后更新时间:2025-04-17

显示基础地图提供创建、获取、销毁相关能力的介绍，适合初级开发者使用。

#### 地图创建

创建过程分四步：

1. 准备工程
2. 创建地图视图
3. 自定义地图配置
4. 绑定地图生命周期

按照以下操作步骤，正常运行工程，展示基础地图的效果如图:

![](https://p.qpic.cn/lbsconsole/0/aef68ea5ef2de9686d1c7ef9264206ab/0)

#### 提前准备

按照[AndroidStudio配置](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/configuration)完成之后，在应用工程中新建一个Activity文件，在onCreate方法中创建地图。

#### 创建地图视图

提供三种视图类型，分别是：

1. MapView 普通地图视图
2. TextureMapView 纹理化地图视图
3. MapRenderLayer 地图渲染层容器  
    
**不同地图视图类型的差异**

| 视图类型 | 内部实现 | 视图动画 | 性能 | ListView显示 | 多实例 |
| --- | --- | --- | --- | --- | --- |
| MapView | GLSurfaceView | 不支持 | 高 | 不流畅 | 支持 |
| TextureMapView | TextureView | 支持 | 中 | 不流畅 | 支持 |
| MapRenderLayer | Surface+GLThread | 外部控制 | 外部控制 | 流畅 | 支持 |

**通过MapView创建地图**

```java
MapView mapView = new MapView(context);
parentView.addView(mapView);
```

**通过TextureMapView创建地图**

```java
TextureMapView mapView = new TextureMapView(context);
parentView.addView(mapView);
```

**通过MapRenderLayer创建地图**

```java
SurfaceTexture surface =new SurfaceTexture(TEXTURE_ID);
TencentMapOptions mapOptions = new TencentMapOptions();
mapOptions.setExtSurface(surface);
mapOptions.setExtSurfaceDimension(900, 900);
MapRenderLayer mapView = new MapRenderLayer(context, mapOptions);
parentView.addView(mapView);
```

**自定义地图配置**

在地图视图创建的时候，可以通过配置TencentMapOptions来自定义地图

| 方法 | 说明 |
| --- | --- |
| setTypeface(Typeface typeface) | 自定义字体库 |
| setExtSurface(Object surface) | 自定义Surface |
| setExtSurfaceDimension(int width,int h****eight) | 设置自定义Surface大小 |
| setCustomLocalPath(String path) | 设置资源目录 |
| setCustomAssetsPath(String path) | 设置Asset资源目录 |
| setSubInfo(String subKey, String subId) | 设置扩展KEY |
| setHandDrawMapEnable(boolean enable) | 设置手绘图开关 |
| setMultipleInfoWindowEnable(boolean enable) | 设置InfoWindow多窗口模式开关 |

**绑定地图生命周期**

创建地图视图之后，需要跟应用绑定生命周期，以保障地图在应用的不同生命周期中，能够正确地处理显示和刷新逻辑

| 应用生命周期 | 地图生命周期 |
| --- | --- |
| onStart() | onStart() |
| onResume() | onResume() |
| onPause() | onPause() |
| onStop() | onStop() |
| onDestroy() | onDestroy() |

**Fragment包装类**

地图提供SupportMapFragment容器包装MapView创建地图，里面内含生命周期的绑定调用

#### 获取地图

创建地图视图成功之后，通过视图对象可以直接获取地图实例

```java
//获取地图实例
TencentMap mTencentMap = mapView.getMap();
//第一次渲染成功的回调
mTencentMap.setOnMapLoadedCallback(new OnMapLoadedCallback() {
  	public void onMapLoaded() {
       //地图正常显示
    }
});
```

#### 销毁地图

地图创建之后，与应用的生命周期绑定，应用触发onDestroy()时，地图也将进行销毁。

#### 常见问题

1. 地图白屏  
    常见的白屏原因是地图正常绘制渲染，但内部资源没有被正常加载，请开发者检查一下网络、权限、存储是否正常。  
    另外，Android 10的适配版本为4.2.8，请同步更新SDK版本。
2. 地图黑屏  
    黑屏情况主要的可能原因是地图没有正常绘制渲染，请开发者检查一下地图视图有没有正常绑定各个生命周期方法。
3. 初始化出现崩溃  
    初始化崩溃常见的问题是地图引擎库没有正常配置，或者混淆出现问题导致，请参考[工程配置](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/configuration)进行完整的配置。
4. 地图中间出现“鉴权失败,请检查你的key”  
    检查是否正确填写KEY，注意TencentMapSDK的必须放在标签内，同时需要检查此KEY是否绑定了应用的包名。
5. TencentMap设置加载完成回调接口有概率不回调  
    Android地图SDK从4.4.5.6.2版本新增TencentMapOptions中添加OnMapLoadedCallback回调，解决通过TencentMap设置有概率不回调问题  
    。
6. 地图崩溃或者不显示  
    Android地图SDK从4.5.6版本开始需要在地图初始化前调用隐私接口，详细可参考[隐私合规接口](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/AgreePrivacy)  
    。

### 1.8 切换地图类型

最后更新时间:2025-05-27

Android 地图 SDK 底图类型目前共三种：普通地图、卫星地图
和暗色地图

TencentMap 类提供图层类型常量，详细如下：

| 类 | 常量 | 说明 |
| --- | --- | --- |
| TencentMap | MAP_TYPE_NORMAL | 普通地图（默认地图类型） |
| TencentMap | MAP_TYPE_SATELLITE | 卫星地图 |
| TencentMap | MAP_TYPE_DARK | 暗色地图 |
| TencentMap | MAP_TYPE_NEW_3D_IMMERSIVE | 新3D沉浸地图 |

下面就4种地图类型做简单介绍：

#### 普通地图

普通地图的信息包括精细的面区域信息，道路信息、建筑物及重要的POI（兴趣点–地图上的图标及文字）

设置显示普通地图的示例代码如下：

```java
tencentMap.setMapType(TencentMap.MAP_TYPE_NORMAL);
```

显示效果如下：

![](https://p.qpic.cn/lbsconsole/0/428b03e70e593547c7835a0a96591876/0)

#### 卫星地图

设置卫星地图代码如下：

```java
tencentMap.setMapType(TencentMap.MAP_TYPE_SATELLITE);
```

效果图如下：

![](https://p.qpic.cn/lbsconsole/0/5e7dccfccf54d7a3d3c098bb7914ca59/0)

#### 暗色地图

设置暗色地图代码如下：

```java
tencentMap.setMapType(TencentMap.MAP_TYPE_DARK);
```

效果图如下：

![](https://p.qpic.cn/lbsconsole/0/ea03c0d5599d6568f75759735f89dc08/0)

#### 新3D沉浸地图

设置新3D沉浸地图代码如下：

```java
tencentMap.setMapType(TencentMap.MAP_TYPE_NEW_3D_IMMERSIVE);
```

效果图如下：

![](https://p.qpic.cn/lbsconsole/0/232694348e737ad18aab2523f58ca5be/0)

#### 样式特性配置

地图展示支持配置多个特性。初始化地图时，通过TencentMapOptions来配置：

```java
TencentMapOptions#setNew3DImmersiveConfig(New3DImmersiveConfig new3DImmersiveConfig);
```

可配置的属性有（立面AOI、POI麻点展示和法线窗格效果只在“新3D沉浸图”类型下生效）：

| 方法名 | 解释 | 说明 |
| --- | --- | --- |
| set3DAOIEnable(boolean enable); | 设置立面AOI | 16-22级展示，默认关闭 |
| setPOIDotStyleEnable(boolean enable); | POI麻点展示 | 默认打开 |
| setRoadNameTranslucentEnable(boolean enable); | 道路名被楼块遮挡时半透明效果 | 默认关闭 |
| setSwitchCameraBuildingCollision(boolean switchOn); | 楼块碰撞相机隐藏 | 使用部分碰撞，默认关闭 |
| setBuildingExtEffectEnable(boolean enable); | 楼块墙体法线窗格 | 默认关闭 |
| setShadowEnable(boolean enable); | 楼块阴影 | 18级开始展示，默认关闭 |

#### 实时路况

腾讯地图SDK还提供了实时路况图层，可以为提供实时交通数据的城市展示实时交通状况。

```java
//开启路况服务
tencentMap.setTrafficEnabled(true);
```

效果图如下：

![](https://p.qpic.cn/lbsconsole/0/5dd342dc504c0ebcf4df503ae8e12e1d/0)

#### 路况自定义样式

腾讯地图SDK在4.3.9.3版本中添加了路况样式自定义功能，该功能支持自定义路况线段的颜色、宽度、描边等。

###### TrafficStyle说明

TrafficStyle 类是路况样式的自定义项，可自行配置一种或多种交通状态的样式(如颜色、线宽和描边)。

| 属性 | 说明 |
| --- | --- |
| setCongestedColor | 设置路况拥堵的颜色 |
| setCongestedStrokeColor | 设置路况拥堵的描边颜色 |
| setSeriousCongestedColor | 设置路况极度拥堵的颜色 |
| setSeriousCongestedStrokeColor | 设置路况极度拥堵的描边颜色 |
| setSlowColor | 设置路况慢行的颜色 |
| setSlowStrokeColor | 设置路况缓行的描边颜色 |
| setSmoothColor | 设置路况畅通的颜色 |
| setSmoothStrokeColor | 设置路况畅通描边的颜色 |
| setStrokeWidth | 设置路况描边颜色的宽度 |
| setWidth | 设置路况填充颜色的宽度 |

###### 使用自定义路况样式

1. 初始化 TrafficStyle并设置配色  
    <!--CODEINLINE-->  
    TrafficStyle trafficStyle = new TrafficStyle();  
    //交通顺畅配色  
    trafficStyle.setSmoothColor(int smoothColor);  
    trafficStyle.setSlowColor(int slowColor);  
    ...  
    <!--/CODEINLINE-->
2. 赋值到 TencentMapOptions 类中  
    <!--CODEINLINE-->  
    TencentMapOptions mapOptions = new TencentMapOptions();  
    mapOptions.setTrafficStyle(trafficStyle);  
    <!--/CODEINLINE-->
3. 通过MapView 展示到效果  
    <!--CODEINLINE-->  
    MapView mMapView = new MapView(this, mapOptions);  
    <!--/CODEINLINE-->

#### 注意事项

1. 路况图TencentMap.MAP_MODE_NORMAL_TRAFFIC 从4.1.2弃用，建议使用TencentMap.setTrafficEnabled(true)。

2.地图sdk请求瓦片图是通过http协议的，所以需要在manifest文件里面要加 android:usesCleartextTraffic="true"。

3.路况样式为地图配置中的一种，需在地图初始化时传入，地图初始化后无法再更改样式。

4.只有setMapType在 MAP_TYPE_NORMAL 时，才修改地图个性化样式。

### 1.9 室内图

最后更新时间:2025-04-17

腾讯地图SDK提供室内图展示能力，该能力是高级付费功能，用户可通过[腾讯地图室内官网](https://lbs.qq.com/lbsindoor/home/index.html)详细了解。

下面将分接入展示、操作交互两部分来介绍室内图能力:

#### 接入展示

接入展示分三步：

1. 申请并配置室内图签权KEY
2. 打开室内图展示开关
3. 查看指定建筑的室内效果  
    
#### 室内图签权KEY

室内图签权KEY和地图KEY是相同的，还没有申请地图KEY，可以到[腾讯地图位置服务中心官网](https://lbs.qq.com/)注册账号，申请地图KEY，目前室内图权限申请没有开通在线申请，如需要请联系[室内图商务](https://lbs.qq.com/contractus.html)协助办理。

已开通室内图权限的KEY，按照AndroidStudio配置中的在AndroidManifest.xml的application标签中配置key。

#### 室内图展示开关

腾讯地图SDK默认不开启室内图开关，通过以下代码可以已控制室内图启动状态。

```java
mTencentMap.setIndoorEnabled(true);
```

#### 显示3D建筑物

```java
//开启3D建筑物
mTencentMap.setBuilding3dEffectEnable(true);
```

#### 室内展示效果

室内图是私有数据，只能展示签权KEY绑定的建筑物，通过地图SDK的API可以将地图视野移动到指定建筑物，调整地图缩放级别到建筑物室内开放级别内（一般在17～18级）

```java
// 移动地图到北京中关村领展广场并调整缩放级别到18级
mTencentMap.moveCamera(
  CameraUpdateFactory.newLatLngZoom(new LatLng(39.979381,116.314128),18));
```

以北京中关村领展广场为例的效果图如下：

![](https://p.qpic.cn/lbsconsole/0/15a2a35264b82ef9e8d1533170f747bd/0)

#### 操作交互

室内图的操作交互分楼层控件、状态监听回调、数据处理三部分。

##### 楼层控件

腾讯地图SDK提供默认的楼层控件实现，当地图上显示室内图时，楼层控件默认自动显示。楼层控件支持自定义，用户通过注册室内状态回调，获取相关数据来自定义楼层控件。

1.显示/隐藏开关

```java
//获取UI控件设置
UiSettings uiSettings = mTencentMap.getUiSettings();
//设置隐藏楼层控件
uiSettings.setIndoorLevelPickerEnabled(false);
```

2.自定义控件

```java
//获取当前激活室内图的楼层名列表
String[] floorNames = mTencentMap.getActivedIndoorFloorNames();
//获取当前激活室内图的楼层ID
int floorId = mTencentMap.getIndoorFloorId();
//初始化室内图的楼层
mTencentMap.setIndoorFloor(建筑物ID,楼层名);
//设置室内图楼层
mTencentMap.setIndoorFloor(楼层ID);
```

##### 状态监听回调

地图SDK支持室内图状态激活的监听OnIndoorStateChangeListener

```java
mTencentMap.setOnIndoorStateChangeListener(new TencentMap.OnIndoorStateChangeListener() {
  @Override
  public boolean onIndoorBuildingFocused() {
    //当室内图在地图展示中心处于激活状态
    return false;
  }

  @Override
  public boolean onIndoorLevelActivated(IndoorBuilding building) {
		//获取在地图展示中心处于激活状态的建筑物
    return false;
  }

  @Override
  public boolean onIndoorBuildingDeactivated() {
    //当室内图在地图展示中心处于非激活状态
    return false;
  }
});
```

##### 处理数据

室内图的数据处理将介绍获取数据和添加室内数据两部分

1.获取数据

所有相关数据封装在IndoorBuilding模型中

| 属性&方法 | 说明 |
| --- | --- |
| getBuidlingId()->String | 获取建筑ID |
| getBuildingName()->String | 获取建筑名 |
| getActiveLevelIndex()->Int | 获取当前楼层索引序号 |
| getLevels()->List | 获取建筑的楼层 |
| getBuildingLatLng()->LatLng | 获取建筑的坐标 |

在IndoorLevel模型中包含了楼层相关信息

| 属性&方法 | 说明 |
| --- | --- |
| getName()->String | 楼层名（B1、F1、F2等） |

2.添加室内数据

添加在室内的标注、线、只有在该室内图在激活状态下，才可以在地图中展示

1）创建指定建筑楼层模型

```java
//当前激活楼层序号
int activeLevelIndex = building.getActiveLevelIndex();
//当前激活楼层列表
List<IndoorLevel> levels = building.getLevels();
//当前激活楼层
IndoorLevel activeLevel = levels.get(activeLevelIndex);
//创建室内指定建筑楼层
IndoorInfo indoorInfo = new IndoorInfo(building.getBuidlingId(),activeLevel.getName());
```

2）添加室内标注

```java
//在指定的建筑楼层中，创建一个标注
mTencentMap.addMarker(new MarkerOptions(new LatLng(39.979303,116.314246))
                      .indoorInfo(indoorInfo));
```

3）添加室内路线

```java
//在指定的建筑楼层中，创建一条路线
mTencentMap.addPolyline(new PolylineOptions().latLngs(lines).indoorInfo(indoorInfo));
```

#### 设置室内遮盖层背景颜色

```java
//sdk4.3.5版本新增方法
tencentMap.setIndoorMaskColor(R.color.color_C71585);
```

![](https://p.qpic.cn/lbsconsole/0/5768ec38a42a440b7456107d12e44d62/0)

#### 室内支持暗色模式

地图SDK在4.3.8.1版本中新增了室内图暗色模式，当室内图功能开启时，修改当前地图类型为MAP_TYPE_DARK，室内图的样式也会相应转变为暗色模式。

```java
 tencentMap.setIndoorEnabled(true); //设置室内图打开
 tencentMap.setMapType(TencentMap.MAP_TYPE_DARK); //设置地图样式为暗色
```

效果图

![](https://p.qpic.cn/lbsconsole/0/c3614df7c1e954992abe269eaaa536e5/0)

#### 常见问题

1.室内图不可见

> 检查地图KEY是否已经授权了室内图能力，并绑定了指定的室内建筑，再调整地图缩放级别到室内图可用级别。

### 1.10 离线地图

最后更新时间:2025-03-13

为了在无网、弱网或者特殊外网环境下也能流畅地显示地图，腾讯地图SDK从4.3.5版本开始，提供了一套离线地图方案。可支持离线地图开关、城市列表获取、离线城市数据下载、下载状态回调、离线缓存管理等能力。

开启离线地图能力可按照以下步骤进行：

1. 打开离线地图开关
2. 获取离线地图的城市列表
3. 获取某个城市的离线控制器
4. 判断该城市是否有数据更新
5. 执行离线数据下载  
    
#### 打开离线地图开关

通过TencentMapOptions可以配置离线地图开关，在多个地图实例的情况下，离线地图开关状态保持一致。

```java
TencentMapOptions options = new TencentMapOptions();
options.setOfflineMapEnable(true);
MapView mapView = new MapView(context, options);
TencentMap map = mapView.getMap();
```

#### 获取离线地图的城市列表

在离线地图开关打开的前提下，通过TencentMap的getMapComponent接口，来获取离线地图组件

```java
OfflineMapComponent offlineComp = map.getMapComponent(OfflineMapComponent.class);
```

离线地图组件提供4个接口：

```java
public interface OfflineMapComponent extends TencentMapComponent.Component {

    /**
     * 判断离线地图是否打开
     *
     * @return 离线地图状态
     */
    boolean isOfflineMapEnable();

    /**
     * 同步最新数据
     *
     * @param listener 同步结果回调
     */
    void syncLatestData(OfflineMapSyncedListener listener);

    /**
     * 获取某一Item的离线地图数据
     *
     * @param item     指定离线Item
     * @param listener 状态监听
     * @return 离线地图数据，当传入的Item无效（null或者未包含在离线服务内）
     * 或 没有开启离线地图模式
     * 或 离线地图初始化未完成时，返回null
     */
    OfflineItemController getOfflineItemController(OfflineItem item, OfflineStatusChangedListener listener);

    /**
     * 获取离线数据列表
     *
     * @return 最新离线Item列表
     */
    List<OfflineItem> getOfflineItemList();

    /**
     * 异步获取离线数据列表，触发重新请求
     *
     * @param callback 回调最新离线Item列表
     */
    void getOfflineItemList(Callback<List<OfflineItem>> callback);
}
```

通过syncLatestData接口，刷新获取最新的数据

```java
offlineComp.syncLatestData(new OfflineMapSyncedListener() {
  @Override
  public void onSynced(boolean result) {
    Log.i("初始化同步结果：" + result);
    if (result) {
      //处理离线数据
    }
  }
});
```

通过getOfflineItemList接口可异步获取离线城市列表数据，也可以等待syncLatestData结果，同步获取离线列表

```java
//异步获取离线城市列表
offlineComp.getOfflineItemList(new Callback<List<OfflineItem>>(){
  @Override
  public void callback(List<OfflineMapCity> result) {
    if(result != null) {
      mOfflineCityList = result;
      //拿到数据之后，选择城市进行下一步操作
    }
  }
});

//同步获取，当syncLatestData结果为true时，列表不为空
mOfflineCityList = offlineComp.getOfflineItemList();
```

在返回的OfflineItem列表中，将提供每个离线城市的相关数据，OfflineItem分三类：

1. OfflineNation（国家）
2. OfflineProvince（省会）
3. OfflineCity（城市）  
    数据  
    类型  
    说明  
    name  
    String  
    下载项显示名称  
    pinyin  
    String  
    唯一标示的拼音  
    size  
    long  
    数据大小  
    upgrade  
    boolean  
    是否需要更新  
    percentage  
    int  
    数据百分比[0-100]  
    
#### 获取某个城市的离线控制器

通过离线地图组件获取对某个城市的离线控制器，在三种情况下，会返回null：

1. 离线地图开关没有开启
2. 传入非法城市（只支持全国概要、直辖市、地级市，不支持下载一个省）
3. 地图初始化未完成

```java
OfflineItem beijing = findCity("北京");
OfflineItemController cityController = offlineComp.getOfflineItemController(beijing, statusChangedListener);
```

状态变化监听接口

```java
public interface OfflineStatusChangedListener {

    /**
     * 离线状态回调
     *
     * @param item   城市
     * @param status 状态
     */
    void onStatusChanged(OfflineItem item, OfflineStatus status);
}
```

离线城市控制器提供4个接口：

```java
public interface OfflineItemController {

    /**
     * 检查是否无效
     *
     * @return true表示有远程更新或者本地缓存被破坏，需要执行下载
     */
    boolean checkInvalidate();

    /**
     * 开启离线
     *
     * @return 开启结果
     */
    boolean open();

    /**
     * 关闭离线
     *
     * @return 关闭结果
     */
    boolean close();

    /**
     * 开始下载
     */
    void startDownload();

    /**
     * 停止下载
     */
    void stopDownload();

    /**
     * 移除缓存，不影响当前正在使用的离线城市
     * @return true，清理成功
     */
    boolean removeCache();
}
```

#### 判断该城市是否有数据更新

在获取城市控制器之后，通过控制器可以检查城市是否需要进行数据更新，当该城市的离线数据未下载、数据版本升级或者缓存被清理之后，都会返回true

```java
if(cityController != null) {
  boolean needDownload = cityController.checkInvalidate();
  if(needDownload) {
    //执行下载
    cityController.startDownload();
  } else {
    //跳过更新，打开离线
    cityController.open();
  }
}
```

#### 执行离线数据下载

如果没有判断城市是否存在更新，直接执行下载，其内部也会进行数据更新的校验，结果都将在OfflineMapStatusChangedListener回调中返回枚举定义的数据类型

```java
public enum OfflineStatus {
    /**
     * 离线错误
     */
    ERROR,
    /**
     * 准备下载
     */
    READY,
    /**
     * 开始下载
     */
    START,
    /**
     * 下载中
     */
    DOWNLOADING,
    /**
     * 取消下载
     */
    CANCEL,
    /**
     * 完成下载
     */
    COMPLETED,
    /**
     * 开启离线
     */
    OPEN,
    /**
     * 关闭离线
     */
    CLOSE
}
```

##### 停止下载

通过城市控制器可以停止正在下载中的城市

```java
 if (cityController != null) {
     cityController.stopDownload();
  }
```

##### 清理缓存

通过城市控制器可以清理当前城市的缓存

```java
//关闭离线
cityController.close();
//清理该城市缓存
boolean ret = cityController.removeCache();
```

#### 常见问题

##### 离线地图如何下载本地离线包？

地图目前所支持的是在线加载离线地图数据，在下次无网或者弱网情况下依然显示，暂时不提供离线包

### 1.11 个性化地图

最后更新时间:2025-03-13

腾讯地图SDK从4.1.1版本开始支持个性化配置地图样式，开发者通过[腾讯个性化地图官网](https://lbs.qq.com/console/customized/set/)，创建配置个性化地图。

腾讯位置服务为开发者免费提供了 4 种基础地图样式模版（经典、墨渊、白浅、烟翠），另有 2 款高级模版（玉露、澹月）供办理商业授权的企业客户使用。注意：样式模版免费使用不等于地图服务免授权——服务的免费使用资格取决于开发者主体身份，企业或其他非公益组织须办理商业授权，详见《配额限制说明》：[https://lbs.qq.com/quotaImprove](https://lbs.qq.com/quotaImprove)

![](https://p.qpic.cn/lbsconsole/0/1a28abe48d40b2199ff0cbe7054ef1ce/0)

同时为满足开发者们深度个性化需求，腾讯位置服务提供在线编辑平台，支持4大类，44种小类地图元素的样式自定义。对地图上的绿地、水系、公园等背景面、道路网、POI的展示效果进行调整，目前支持透明度、颜色、描边、级别等属性修改。

无论是选用模板还是开发者自定义的个性化地图样式，在SDK使用之前都需要和Key绑定。目前一个Key支持绑定3个个性化样式:

![](https://p.qpic.cn/lbsconsole/0/0bf7977beb886ebaba6c5e194daf0a51/0)

![](https://p.qpic.cn/lbsconsole/0/a8b5ac41da9a49dd18b71582ef5c786e/0)

如果已经创建好了个性化地图，使用腾讯地图SDK接入分两步：

1. 准备好地图
2. 设置地图样式  
    
#### 准备好地图

准备好可展示个性化样式的地图，需要分两步：

1. 可正常展示地图
2. 正确地处理个性化的资源  
    **展示地图**  
    按照之前[创建基础地图](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/showMap)的步骤，完成基本地图的展示。  
    **处理资源**  
    腾讯地图SDK提供两种配置个性化资源方式：在线更新、离线资源。  
    **在线更新**  
    腾讯地图SDK默认支持动态更新开发者在“我的样式”中修改的个性化样式。  
    **离线资源**  
    为了节省下载资源过程的时间，并达到首次加载成功的目的。开发者可以将个性化地图资源直接下载到本地，通过腾讯地图SDK的个性化离线配置接口部署到手机中。  
    
#### 设置离线样式

1. 提供地图离线包下载入口

![](https://p.qpic.cn/lbsconsole/0/99230201332f5b59b988a46554183f73/0)

2. 下载并且解压离线包

![](https://p.qpic.cn/lbsconsole/0/8f0c81dda2331c7d5150cb5397e4a656/0)

3. 解压后的离线包放到asset目录下

![](https://p.qpic.cn/lbsconsole/0/6329bdaf0577318b4afa9723f6afb13e/0)

离线包配置的代码示例如下：

```java
TencentMapOptions mapOptions = new TencentMapOptions();
//1.将本地资源打包到apk的asset目录中
mapOptions.setCustomAssetsPath("styleMapView");
//2.从手机指定目录共享资源
mapOptions.setCustomLocalPath("/sdcard/package_name/local_map_style/");
```

#### 设置地图样式

地图样式的设置和之前的[地图类型切换](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/switchStyle)是相同的接口，其中参数为“我的样式”中配置的style编号。如上图中style1为白浅样式，style 2为墨渊样式。

```java
//参数1对应的是“我的样式”中应用样式序号
mTencentMap.setMapStyle(1);
```

#### 常见问题

##### 个性化样式不显示

和设置的地图类型有关，只有setMapType为MAP_TYPE_NORMAL 时setMapStyle个性化样式才会生效。

### 1.12 显示3D建筑物

最后更新时间:2025-04-17

腾讯Android 3D地图支持是否显示3D立体建筑物效果的配置，在默认情况下，是显示3D建筑物的。

使用到的接口介绍：

| 类 | 方法 | 说明 |
| --- | --- | --- |
| TencentMap | setBuilding3dEffectEnable(boolean enableEffect) | 是否使用3D的模式绘制楼块,默认为true |

设置隐藏3D建筑物：

```java
//隐藏3D建筑物
tencentMap.setBuilding3dEffectEnable(false);
```

效果图：

![](http://p.qpic.cn/lbsconsole/0/f7b6988f1f44efb0ff298df04589f259/0)

设置显示3D建筑物：

```java
//显示3D建筑物
tencentMap.setBuilding3dEffectEnable(true);
```

效果图：

![](http://p.qpic.cn/lbsconsole/0/e9af9fe052c72852b59706029f021a02/0)

### 1.13 设置地图视野

#### 地图视野

最后更新时间:2025-04-17

CameraPosition可以认为是在展示区域的地图上空的一台相机，相机的状态可以通过以下参数描述:

- 级别(zoom) : 要展示的地图级别
- 中心点(target) : 要展示的地图中心点经纬度坐标
- 倒伏角度(skew) : 以相机为顶点与地图平面的垂线和地图中心点之间的夹角
- 旋转角度(rotate): 相机与地图中心点之间的夹角在地图平面上的投影与北极的夹角  
    
#### 相机构造工厂

CameraUpdateFactory 提供了一些工厂方法帮助用户快速构造需要的地图视野参数

| 方法名 | 说明 |
| --- | --- |
| newLatLng(LatLng latlng) | 地图中心点为 latlng |
| newLatLngZoom(LatLng latlng, float zoom) | 以 latlng 为地图中心点，以 zoom 为地图级别 |
| zoomIn() | 把地图放大一级 |
| zoomOut() | 把地图缩小一级 |
| zoomTo(float zoomLevel) | 把地图缩放到目标级别 |
| zoomBy(float zoomLevelDelta) | 在当前的缩放级别下，把缩放级别变化zoomLevelDelta，如果超出了范围，则停止在范围内 |
| zoomBy(float zoomLevelDelta, Point point) | 以 point 屏幕坐标为缩放中心修改缩放级别 zoomLevelDelta |
| rotateTo(float rotate, float skew) | 设置地图的倒伏角度为 skew，旋转角度为 rotate |
| newCameraPosition(CameraPosition cameraposition) | 用户自己构造需要的相机参数 |

#### 设置视野

在构造出相机更新对象后，通过 TencentMap.moveCamera(CameraUpdate cameraUpdate) 将地图视野设置为用户期望的状态。

```java
CameraUpdate cameraSigma =
    CameraUpdateFactory.newCameraPosition(new CameraPosition(
        new LatLng(39.977290,116.337000), //中心点坐标，地图目标经纬度
        19,  //目标缩放级别
        45f, //目标倾斜角[0.0 ~ 45.0] (垂直地图时为0)
        45f)); //目标旋转角 0~360° (正北方为0)
tencentMap.moveCamera(cameraSigma); //移动地图
```

#### 视野动画

地图视野还支持动画，可以让用户平滑切换地图的展示区域

TencentMap 类提供了动画移动视野的多个重载方法：

| 方法名 | 说明 |
| --- | --- |
| animateCamera(CameraUpdate cameraUpdate) | 在 500ms 内以匀速将地图状态设置为 cameraUpdate |
| animateCamera(CameraUpdate cameraUpdate, CancelableCallback cancelableCallback) | 在 500ms 内以匀速将地图状态设置为 cameraUpdate 并在动画结束或取消的时候给用户回调通知 cancelableCallback |
| animateCamera(CameraUpdate cameraUpdate, long duration, CancelableCallback cancelableCallback) | 在 duration(ms) 内以匀速将地图状态设置为 cameraUpdate 并在动画结束或取消的时候给用户回调通知 cancelableCallback |

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/7053e3c2e2c8bb4c15206f8c6d6d5b96/0)

### 1.14 视野范围设置

最后更新时间:2025-04-17

允许用户将地图设置到合适的视野并把一系列点、地图覆盖物都在一屏内展示出来。

#### 构造方式

CameraUpdateFactory 提供了一些工厂方法帮助用户快速构造需要的地图视野参数。

| 方法名 | 说明 |
| --- | --- |
| newLatLngBounds(LatLngBounds latlngbounds, int padding) | 把地图移到到以指定的经纬度范围的，并且在这个范围四周加上padding像素的填充 |
| newLatLngBoundsRect(LatLngBounds latlngbounds, int leftPadding, int rightPadding, int topPadding, int bottomPadding) | 把地图移动到指定经纬度范围，以适应当前屏幕的显示，并且可以为上下左右分别设置填充的像素， 需要注意的是，sdk 内部的计算是在CameraPosition.bearing 和 CameraPosition.tilt 都为 0 时得到的计算结果， 用户如果需要地图完全展示 latlngbounds，也需要将地图的 CameraPosition.bearing 和 CameraPosition.tilt 都置为 0 |
| newLatLngBoundsWithMapCenter(LatLngBounds latLngBounds, LatLng mapCenter, int padding) | 以mapCenter为中心，将latLngBounds对应的区域刚好缩放到可视区域内，并且在这个范围四周加上padding像素填充 |

TencentMap 提供了一个方法帮助用户计算含有 Marker、Polyline、Polygon和 Circle元素时的地图视野范围。

| 方法名 | 说明 |
| --- | --- |
| calculateZoomToSpanLevel(java.util.List elements, java.util.List points, int leftPadding, int rightPadding, int topPadding, int bottomPadding) | 计算出要在当前底图可视区域内显示一组元素及一组点的比例尺和中心点（有填边）<br>目前只有在 CameraPosition.bearing == 0 且 CameraPosition.tilt == 0 时才能获取到正确的值<br>**这个方法只有在 OnMapLoadedCallback 回调后才能计算出正确的值** |

#### 使用示例

1、设置经纬度范围的同时设置地图中心点

```java
List<LatLng> latLngs = new ArrayList<>();
latLngs.add(new LatLng(40.042893, 116.269673));
latLngs.add(new LatLng(40.038951, 116.275241));
LatLng center = new LatLng(40.040429, 116.273525);
tencentMap.addMarker(new MarkerOptions(latLngs.get(0))
        .anchor(0.5f, 1));
tencentMap.addMarker(new MarkerOptions(latLngs.get(1))
        .anchor(0.5f, 1));
tencentMap.addMarker(new MarkerOptions(center)
        .anchor(0.5f, 1));
tencentMap.moveCamera(CameraUpdateFactory.newLatLngBoundsWithMapCenter(
        new LatLngBounds.Builder()
                .include(latLngs)
                .build(),
        center,
        100));
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/47ec7ee8a9422ebcfc7436fb5329c4c9/0)

2、将所有的Marker展示出来：

```java
List<LatLng> latLngs = new ArrayList<>();
latLngs.add(new LatLng(40.042893, 116.269673));
latLngs.add(new LatLng(40.038951, 116.275241));
Marker marker1 = tencentMap.addMarker(new MarkerOptions(latLngs.get(0))
        .anchor(0.5f, 1)
        .title("西山壹号院北区"));
marker1.showInfoWindow();
Marker marker2 = tencentMap.addMarker(new MarkerOptions(latLngs.get(1))
        .anchor(0.5f, 1));
List<IOverlay> overlays = new ArrayList<>();
overlays.add(marker1);
overlays.add(marker2);
tencentMap.moveCamera(CameraUpdateFactory.newCameraPosition(
        tencentMap.calculateZoomToSpanLevel(
                overlays, null,
                0, 0, 0, 0)));
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/51c5d4d8597e6d27350d901f3f925e46/0)

### 1.15 限制显示区域

最后更新时间:2025-04-17

腾讯地图 SDK 支持将地图限制在指定的经纬度范围内，即只能在一定区域内缩放、移动地图视野。

#### 相关接口

| 方法名 | 说明 |
| --- | --- |
| setRestrictBounds(LatLngBounds restrictBounds, RestrictBoundsFitMode fitMode) | 限制地图的显示范围。此接口同时会限制地图的最小缩放 **整数** 级别，用户还可以通过 setMinZoomLevel(int) 修改自己需要的最小缩放级别获取需要的展示效果<br>**这个方法只有在 OnMapLoadedCallback 回调后才能正常使用** |

> 注意：LatLngBounds构造函数中第一个入参是东北角，第二个入参是西南角

\## 使用示例{#3}

```java
List<LatLng> latLngs = new ArrayList<>();
latLngs.add(new LatLng(40.042893, 116.269673));
latLngs.add(new LatLng(40.038951, 116.275241));
LatLngBounds bounds = LatLngBounds.builder()
        .include(latLngs)
        .build();
tencentMap.addPolygon(new PolygonOptions()
        .add(bounds.getNorthEast())
        .add(bounds.getNorthWest())
        .add(bounds.getSouthWest())
        .add(bounds.getSouthEast())
        .strokeColor(Color.RED)
        .strokeWidth(2));
tencentMap.setRestrictBounds(
        bounds,
        RestrictBoundsFitMode.FIT_WIDTH);
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/599dab51ae9743353a9b0edbbe72484b/0)

### 1.16 基础控件设置

最后更新时间:2025-04-17

地图控件包含 Logo、比例尺、指南针、缩放和定位。

![](https://p.qpic.cn/lbsconsole/0/0a6aba10f837dd3fd393edee93de4727/0)

#### Logo

在您的应用中使用我们的地图 SDK 时，按照[腾讯地图开放API服务协议](https://lbs.qq.com/terms.html)我们要求始终保持我们的Logo 是可见的，不允许对腾讯地图的 Logo 进行遮盖、修改等弱化地图品牌的行为。

- 调整大小  
    我们的 Logo 虽然不允许关闭，但如果开发者在使用地图时需要展示一个小尺寸的地图，标准尺寸的 Logo 可能会影响地图的内容展示，所以我们提供了一个接口允许用户在一定范围内调整 Logo 的大小。

```java
//logoScale 设置Logo的缩放比例，比例范围(0.7~1.3)
setLogoScale(float logoScale)
```

#### 比例尺

比例尺是表示图上一条线段的长度与地面相应线段的实际长度之比，是地图使用过程中帮助用户了解实际距离不可缺少的工具。在地图 SDK 中，比例尺只有在地图缩放时才会淡入展示，当地图停止缩放会淡出消失，所以虽然比例尺是默认打开的，但在地图静止时用户可能看不到比例尺。

- 开关  
    与 Logo 不同，比例尺控件允许关闭。地图控件相关的控制在 UiSettings类中提供，用户可以通过 TencentMap.getUiSettings() 获取这个类的实例，最小比例为1 : 1000km，最大比例为1 : 5m。
- 比例尺淡出  
    enable - true 比例尺只在地图级别变化的时候淡入，并在地图级别停止变化后淡出； false 如果 isScaleViewEnabled() == true 比例尺常驻展示

```java
//show控件是否展示
setScaleViewEnabled(boolean show)
//设置比例尺是否淡出
setScaleViewFadeEnable(boolean enable)
```

#### 指南针

可以指示地图的南北方向，默认是关闭的状态，并且该控件的默认点击事件会将地图视图的俯仰角和偏航角动画到0的位置。

- 开关  
    与比例尺一样，它的开关控制接口由 UiSettings类提供。

```java
//指南针控件是否展示
setCompassEnabled(boolean enabled)
```

#### 缩放控件

用于放大或者缩小地图一级

```java
//设置是否显示缩放按钮
setZoomControlsEnabled(boolean flag);
```

#### 定位按钮

用于将地图中心点移动到当前定位点

```java
//设置是否显示定位按钮
setMyLocationButtonEnabled(boolean flag);
```

### 1.17 控件位置调整

最后更新时间:2025-04-17

腾讯地图 SDK 的 Logo、比例尺、指南针和缩放控件允许开发者调整它们在 MapView 中的位置，以满足开发者自己应用的设计需求。

#### Logo

开发者在修改 Logo 位置时，应满足[腾讯地图开放API服务协议](https://lbs.qq.com/terms.html)提出的要求，不允许对 Logo 进行遮挡等弱化地图品牌行为。Logo 的位置调整接口由 UiSettings 类提供，我们推荐使用下面两个接口设置地图商标的位置：

1. setLogoPosition(int logoAnchor)  
    `logoAnchor` 设置地图商标位置
  - TencentMapOptions.LOGO_POSITION_BOTTOM_CENTER 底边中心
  - TencentMapOptions.LOGO_POSITION_BOTTOM_LEFT 左下角
  - TencentMapOptions.LOGO_POSITION_BOTTOM_RIGHT 右下角
  - TencentMapOptions.LOGO_POSITION_TOP_CENTER 顶部中心
  - TencentMapOptions.LOGO_POSITION_TOP_LEFT 左上角
  - TencentMapOptions.LOGO_POSITION_TOP_RIGHT 右上角
2. setLogoPosition(int logoAnchor, int[] marginParams)  
    这个接口中 `logoAnchor` 只支持将地图商标放到 MapView 的四个角落，但提供了设置商标与 MapView 边缘的间距的能力，比上一个接口功能更强大。  
    `logoAnchor` 设置地图商标位置  
    `marginParams` 是一个长度为 2 的数组，表示商标与 MapView 边缘的间距
  - TencentMapOptions.LOGO_POSITION_BOTTOM_LEFT 左下角
  - TencentMapOptions.LOGO_POSITION_BOTTOM_RIGHT 右下角
  - TencentMapOptions.LOGO_POSITION_TOP_LEFT 左上角
  - TencentMapOptions.LOGO_POSITION_TOP_RIGHT 右上角
  - 若 `logoAnchor` 为 LOGO_POSITION_BOTTOM_LEFT, 则 Logo 的 bottomMargin 为 marginParams[0], leftMargin 为 marginParams[1]
  - 若 `logoAnchor` 为 LOGO_POSITION_BOTTOM_RIGHT, 则 Logo 的 bottomMargin 为 marginParams[0], rightMargin 为 marginParams[1]
  - 若 `logoAnchor` 为 LOGO_POSITION_TOP_RIGHT, 则 Logo 的 topMargin 为 marginParams[0], rightMargin 为 marginParams[1]
  - 若 `logoAnchor` 为 LOGO_POSITION_TOP_LEFT，则 Logo 的 topMargin 为 marginParams[0], leftMargin 为 marginParams[1]  
      
##### 使用示例

```java
tencentMap.getUiSettings().setLogoPosition(
        //logo 放到左下角
        TencentMapOptions.LOGO_POSITION_BOTTOM_LEFT,
        //logo 距离 mapView 底边 50 像素，左边 100 像素
        new int[]{50, 100});
```

默认在右下角的商标就被调整到了左下角，且指定了距离 MapView 边缘的像素值：

![](https://p.qpic.cn/lbsconsole/0/6d1ce81b5b2549ff88584d71ce5f67bc/0)

#### 比例尺

我们在 `UiSettings` 类中提供了两个方法设置比例尺在 MapView 中的位置：

1. setScaleViewPosition(int position)  
    `position` 设置比例尺位置
  - TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_CENTER 底边中心
  - TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_LEFT 左下角
  - TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_RIGHT 右下角
  - TencentMapOptions.SCALEVIEW_POSITION_TOP_CENTER 顶部中心
  - TencentMapOptions.SCALEVIEW_POSITION_TOP_LEFT 左上角
  - TencentMapOptions.SCALEVIEW_POSITION_TOP_RIGHT 右上角  
2. setScaleViewPositionWithMargin(int position, int top, int bottom, int left, int right)  
    `position` 设置比例尺位置  
    `top` position 为 `TencentMapOptions.SCALEVIEW_POSITION_TOP_LEFT` 或 `TencentMapOptions.SCALEVIEW_POSITION_TOP_RIGHT` 时，该值生效，不需要偏移请传负数  
    `bottom` position 为 `TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_LEFT` 或 `TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_RIGHT` 时，该值生效，不需要偏移请传负数  
    `left` position 为 `TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_LEFT` 或 `TencentMapOptions.SCALEVIEW_POSITION_TOP_LEFT` 时，该值生效，不需要偏移请传负数  
    `right` position 为 `TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_RIGHT` 或 `TencentMapOptions.SCALEVIEW_POSITION_TOP_RIGHT` 时，该值生效，不需要偏移请传负数  
  - TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_LEFT 左下角
  - TencentMapOptions.SCALEVIEW_POSITION_BOTTOM_RIGHT 右下角
  - TencentMapOptions.SCALEVIEW_POSITION_TOP_LEFT 左上角
  - TencentMapOptions.SCALEVIEW_POSITION_TOP_RIGHT 右上角

#### 指南针

我们在 `UiSettings` 类中提供了设置指南针在 MapView 中的位置的方法：

1. setCompassExtraPadding(int padding)  
    `padding` 设置指南针上边缘距离 MapView 上边缘的距离，单位：像素
2. setCompassExtraPadding(int xPadding, int yPadding)  
    设置指南针距离 MapView 左边缘和上边缘的距离  
    `xPadding` 指南针左边缘距离 MapView 左边缘的值，单位：像素  
    `yPadding` 指南针上边缘距离 MapView 上边缘的值，单位：像素  
    
#### 缩放控件

我们在 `UiSettings` 类中提供了设置缩放控件在 MapView 中的位置的方法：

1. setZoomPosition(int position);\  
    `position`可以取值：

- TencentMapOptions#ZOOM_POSITION_BOTTOM_LEFT
- TencentMapOptions#ZOOM_POSITION_BOTTOM_RIGHT
- TencentMapOptions#ZOOM_POSITION_TOP_LEFT
- TencentMapOptions#ZOOM_POSITION_TOP_RIGHT

> 但从4.3.1弃用，建议使用自定义View

### 1.18 绘制点标记

最后更新时间:2025-04-17

点标记，是在地图上用来标记一个经纬度坐标的覆盖物，包括点图标和浮在点之上的信息窗（常称之为InfoWindow）。腾讯地图SDK为点标记提供了丰富的样式和场景使用，此篇着重介绍点标记图标相关内容，信息窗单独在[另一篇文章](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/infoWindow)中介绍，那么接下来我们将分五部分来详细介绍点标记：

1. 常用属性解释
2. 添加一个默认的Marker
3. 自定义Marker属性
4. Marker的事件操作
5. 点标记的碰撞
6. 移除Marker  
    
#### 常用属性解释

MarkerOptions对象

| 属性 | 接口 | 说明 |
| --- | --- | --- |
| position | position(LatLng):MarkerOptions | 指定经纬度坐标，必填参数 |
| icon | icon(BitmapDescriptor):MarkerOptions | 设置点图标样式，默认为系统图标，使用BitmapDescriptorFactory创建自定义的icon |
| anchor | anchor(float,float):MarkerOptions | 设置锚点，默认为(0.5,0.5)为图标中心，该属性影响Marker的位置、旋转、变形动画等操作 |
| alpha | alpha(float):MarkerOptions | 设置透明度，默认1不透明 |
| flat | flat(boolean):MarkerOptions | 设置是否支持3D悬浮，默认false |
| rotation | rotation(float):MarkerOptions | 设置旋转角度，默认为0，旋转中心点以锚点为中心 |
| clockwise | clockwise(boolean):MarkerOptions | 设置旋转方向是否顺时针，默认true为顺时针 |
| level | level(int):MarkerOptions | 设置图层级别，默认OverlayLevel.OverlayLevelAboveLabels显示在所有POI之上，还可以设置为OverlayLevelAboveBuildings、OverlayLevelAboveRoads，分别是在楼块之上POI之下、在道路之上楼块之下 |
| zIndex | zIndex(int):MarkerOptions | 设置显示顺序，在相同level情况下，值越大显示越靠近顶部 |
| visible | visible(boolean):MarkerOptions | 设置可见性，默认可见 |
| draggable | draggable(boolean):MarkerOptions | 设置是否支持拖拽，默认false |
| fastload | fastLoad(boolean):MarkerOptions | 设置允许快速加载模式，默认true，影响icon的更新性能，建议在频繁更新icon的情况关闭此模式 |
| infoWindow<br>Enable | infoWindowEnable<br>(boolean):MarkerOptions | 设置是否开启InfoWindow，默认true为开启 |
| infoWindow<br>Anchor | infoWindowAnchor<br>(float,float):MarkerOptions | 设置InfoWindow的锚点，默认为(0.5,1)为底边中心点 |
| infoWindow<br>Offset | infoWindowOffset<br>(int,int):MarkerOptions | 设置InfoWindow的偏移量 |
| viewInfoWindow | viewInfoWindow<br>(boolean):MarkerOptions | 设置InfoWindow类型为View，默认为false |
| title | title(String):MarkerOptions | 设置默认InfoWindow的标题 |
| snippet | snippet(String):MarkerOptions | 设置默认InfoWindow的描述 |
| indoorInfo | indoorInfo(IndoorInfo):MarkerOptions | 关联室内建筑，将Marker显示在室内楼层内 |

Marker对象

| 属性 | 相关接口 | 说明 |
| --- | --- | --- |
| animation | setAnimation(Animation):void<br>startAnimation():boolean | 设置动画<br>开始动画 |
| fixingPoint | setFixingPointEnable(boolean):void | 设置当前Marker固定在屏幕上，不跟随地图拖动 |
| clickable | setClickable(boolean):void | 设置是否可被点击 |
| tag | setTag(Object):void | 设置标签 |
| remove | remove():void | 移除Marker |
| showInfoWindow | showInfoWindow():void | 显示信息窗口 |
| refreshInfoWindow | refreshInfoWindow():void | 刷新信息窗口 |
| hideInfoWindow | hideInfoWindow():void | 隐藏信息窗口 |
| isInfoWindowShown | isInfoWindowShown():boolean | 信息窗口是否正在显示 |

#### 添加一个默认的Marker

腾讯地图SDK提供很多默认的Marker样式，通过TencentMap添加Marker接口，即可添一个默认样式的Marker

```java
LatLng position = new LatLng(40.011313,116.391907);
Marker marker = mTencentMap.addMarker(new MarkerOptions(position));
```

效果如下图：

![](https://p.qpic.cn/lbsconsole/0/83f94f0bde8ff895a015cd122f3f5374/0)

#### 自定义Marker属性

开发者如果想自定义Marker的样式属性，可以通过两个阶段进行修改：

1. 创建Marker对象之前，可以通过修改MarkerOptions选项来初始化Marker
2. 创建Marker对象之后，可以通过Marker对象，来修改属性

```java
//创建Marker对象之前，设置属性
LatLng position = new LatLng(40.011313,116.391907);
BitmapDescriptor custom = BitmapDescriptorFactory.fromResource(R.drawable.marker);
mCustomMarker = mTencentMap.addMarker(new MarkerOptions(position)
                                      .icon(custom)
                                      .alpha(0.7f)
                                      .flat(true)
                                      .clockwise(false)
                                      .rotation(30));
```

```java
//创建Marker对象之后，修改属性
Animation animation = new AlphaAnimation(0.7f, 0f);
animation.setDuration(2000);
mCustomMarker.setAnimation(animation);
mCustomMarker.startAnimation();
```

效果如下图：

![](https://p.qpic.cn/lbsconsole/0/a0320a44f961a77c6dd7896577f06f1b/0)

#### Marker的事件操作

在Marker上，目前支持点击、拖拽两种事件：

**点击事件**

```java
mTencentMap.setOnMarkerClickListener(new TencentMap.OnMarkerClickListener(){
    @Override
    public boolean onMarkerClick(Marker marker) {
      	if(marker.getId().equals(mCustomMarker.getId())) {
          //自定义Marker被点击
        }
    }
});
//设置Marker支持点击
mMarker.setClickable(true);
```

**拖拽事件**

```java
mTencentMap.setOnMarkerDragListener(new TencentMap.OnMarkerDragListener(){
    @Override
    public void onMarkerDragStart(Marker marker) {
      //当前手指按住Marker拖拽开始
    }
    @Override
    public void onMarkerDrag(Marker marker) {
      //当前手指按住Marker拖拽中
    }
    @Override
    public void onMarkerDragEnd(Marker marker) {
      //当前手指按住Marker拖拽结束
    }
});
//设置Marker支持拖拽
mMarker.setDraggable(true);
```

#### 点标记的碰撞

腾讯地图SDK4.4.1版本起，支持点标记与地图POI元素的碰撞功能，当开启碰撞功能时，与点标记重合的POI元素将会被隐藏，示例代码如下：

```java
   //通过监听地图拿到poi
   mTencentMap.setOnMapPoiClickListener(this);
  //绘制点标记
   @Override
    public void onClicked(MapPoi mapPoi) {
        BitmapDescriptor custom = BitmapDescriptorFactory.fromResource(R.drawable.location);
        MarkerOptions options = new MarkerOptions().position(latLng);
        options.icon(custom);
        mMarker= mTencentMap.addMarker(options);
        //设置碰撞关系
        mMarker.setCollisions(MarkerCollisionItem.POI);
       //判断碰撞关系
      //mMarker.isCollisionBy(MarkerCollisionItem.POI);
    }
```

效果如下图：

![](https://p.qpic.cn/lbsconsole/0/a420f0b787c8c039e2f5508d14d3161e/0)

> 腾讯地图SDK5.5.4版本起，支持点标记与点标记之间的碰撞功能，当开启碰撞功能时，与点标记重合的其他点标记将会被隐藏。详见[ChangeLog](https://lbs.qq.com/mobile/androidMapSDK/download/3dDownload)中v5.5.4。
#### 移除Marker

```java
//从地图中移除Marker
mMarker.remove();
```

#### 常见问题

1. 如何添加海量的Marker  
    Marker是绘制在地图之上的图片资源，当使用海量的Marker数据时，为了性能体验，建议使用[点聚合](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/pointsCluster)来辅助显示
2. 如何添加Marker动画  
    Marker支持Animation动画，目前支持平移、缩放、旋转、渐变四种

### 1.19 绘制信息窗口

最后更新时间:2025-04-17

信息窗口，是依附于Marker之上的展现元素，用于对Marker进行详细描述，腾讯地图SDK默认提供的InfoWindow分标题和简述两部分，开发者也可以自定义InfoWindow，满足个性化场景的要求。

按照实现方式，可将InfoWindow分为两类：

1. Bitmap型，通过View布局转化成Bitmap，然后由渲染引擎绘制在地图上展示
2. View型，通过View布局直接在地图上展示

两者之间的对比表格

| 类型 | 定制化 | 动画 | 性能 | 复杂度 |
| --- | --- | --- | --- | --- |
| Bitmap型 | 低 | 有限 | 高 | 低 |
| View型 | 高 | 支持 | 低 | 高 |

开发者需要针对不同场景选择适合的类型，展示信息窗口，下面我们来分五个部分介绍InfoWindow：

1. 默认信息窗口的显示和隐藏
2. 创建一个自定义信息窗口
3. 注册信息窗口的事件监听
4. 播放信息窗口的动画
5. 开启多窗口模式  
    
#### 默认信息窗口的显示和隐藏

开发者使用MarkerOptions或者Marker来开启InfoWindow和设置信息内容

当点击Marker的时候，将显示InfoWindow

```java
//通过MarkerOptions配置
LatLng position = new LatLng(39.908710,116.397499);
MarkerOptions options = new MarkerOptions(position);
options.infoWindowEnable(false);//默认为true
options.title("天安门")//标注的InfoWindow的标题
  		 .snippet("地址: 北京市东城区东长安街")//标注的InfoWindow的内容
  		 .icon(BitmapDescriptorFactory.fromResource(R.drawable.marker));//设置自定义Marker图标
mMarker = mTencentMap.addMarker(options);

//开启信息窗口
mMarker.setInfoWindowEnable(true);
```

通过接口显示和隐藏InfoWindow

```java
//显示信息窗口
mMakrer.showInfoWindow();
//隐藏信息窗口
mMakrer.hideInfoWindow();
```

信息窗口展现效果图：

![](https://p.qpic.cn/lbsconsole/0/8cd9e054b8575d6d5919b069947b1c9c/0)

#### 创建一个自定义信息窗口

腾讯地图SDK在TencenMap接口中，TencentMap.InfoWindowAdapter类用来提供自定义窗口能力，该类提供两个接口:无边框自定义View和带边框自定义View。

当开发者配置了InfoWindowAdapter时，MarkerOptions中的title和snippet属性即失效。

```java
//配置InfoWindowAdapter
mTencentMap.setInfoWindowAdapter(new TencentMap.InfoWindowAdapter() {
  @Override
  public View getInfoWindow(final Marker marker) {
    //创建无边框自定义View
    return View.inflate(context,R.layout.custom_infowindow, null);
  }
  @Override
  public View getInfoContents(final Marker marker) {
    //创建带边框自定义View
    return View.inflate(context,R.layout.custom_infowindow, null);
  }
});
```

![](https://p.qpic.cn/lbsconsole/0/b07924ce8190492c5930996a531f06fc/0)

#### 注册信息窗口的事件监听

默认InfoWindow使用的是Bitmap类型，该类型整体是一张图片，SDK内置了InfoWindow的点击事件。

```java
//设置点击事件
mTencentMap.setOnInfoWindowClickListener(new TencentMap.OnInfoWindowClickListener() {
  @Override
  public void onInfoWindowClick(Marker marker) {
      Log.i("TAG","InfoWindow被点击时回调函数");
  }
      //  windowWidth - InfoWindow的宽度
       //windowHigh - InfoWindow的高度
      // x - 点击点在InfoWindow的x坐标点
       //y - 点击点在InfoWindow的y坐标点
  @Override
  public void onInfoWindowClickLocation(int width, int height, int x, int y) {
        Log.i("TAG","当InfoWindow点击时，点击点的回调");
  }
});
```

用户还可以指定当前Marker的InfoWindow使用View类型，通过如下方法设置：

```java
//设置此 marker 的 infowindow 是否用 view 实现 infowindow
markerOption.viewInfoWindow(true); //使用View实现
```

当使用View类型时，infoWindow的事件监听由View来接管处理。也就是可以给View的任何一个子控件设置点击事件。

#### 播放信息窗口的动画

当使用Bitmap类型时，InfoWindow的动画由引擎内部支持，仅支持有限的几种动画类型，比如：渐变、缩放、平移、旋转。

当使用View类型时，InfoWindow的动画由View系统支持，可由开发者自定义处理。

#### 开启多窗口模式

默认情况下，多窗口模式是关闭的，不能在地图上显示多个信息窗口，通过TencentMap.enableMultipleInfowindow(boolean)接口来开启和关闭多窗口模式，开启多窗口模式之后，在多个Marker上点击，都能正常显示信息窗口。

```java
//开启多窗口模式
mTencentMap.enableMultipleInfowindow(true);
```

![](https://p.qpic.cn/lbsconsole/0/3c7a3bbfbbbf9e4fe8b20000b08175ba/0)

#### 常见问题

1. InfoWindow是否支持Gif动态图  
    支持。使用View型InfoWindow可支持自定义View，然后使用Drawable动画来实现Gif动效
2. InfoWindowAdapter接口使用View失败  
    在实现该接口方法时候，应该在接口的实现内部提供一个无父级的View对象。另外，需要注意一个问题：`在接口实现中，不能调用Marker.showInfoWIndow，否则会导致方法循环调用。`

### 1.20 绘制线

最后更新时间:2025-04-17

线是由一组经纬度点按照一定的顺序连接而成，在地图上绘制线由 Polyline 类定义实现。通常用来表示一段路、轨迹等线型场景。

#### 常用属性解释

PolylineOptions对象

| 属性 | 接口 | 说明 |
| --- | --- | --- |
| listLatLngs | latLngs(List listLatlngs):PolylineOptions | 设置折线坐标 |
| thisCollisions | collisionBy(PolylineCollision… collisions):PolylineOptions | 设置碰撞关系目前只对道路线有效 |
| listLatLngs | updatePoints(Iterable latLngs):PolylineOptions | 添加顶点,该方法会清空原来顶点集合 |
| fwidth | width(float width):PolylineOptions | 设置线宽度 |
| fBorderWidth | borderWidth(float borderWidth):PolylineOptions | 描边的宽度，ARGB描边宽度(单位px) |
| colorType | colorType(ColorType type):PolylineOptions | 设置颜色类型 |
| mGradientEnable | gradient(boolean enable):PolylineOptions | 渐变色开关，只有 {@link #getLineType()} == {@link LineType#LINE_TYPE_MULTICOLORLINE} 且 {@link #isRoad()} == true 才生效 |
| iStrokeColor | color(int i):PolylineOptions | 设置线的颜色，注意：1.当使用ARGB线时为ARGB色值；2.当使用{@link com.tencent.tencentmap.mapsdk.maps.model.PolylineOptions#colorTexture(BitmapDescriptor)}设置自定义纹理，使用纹理线时，指定使用纹理的第几像素行来绘制线 |
| iColors<br>iIndexs | colors(int[] colors, int[] indexes):PolylineOptions | 设置线的分段颜色，注意：1.当使用ARGB线时为ARGB色值；2.当使用{@link com.tencent.tencentmap.mapsdk.maps.model.PolylineOptions#colorTexture(BitmapDescriptor)}设置自定义纹理，使用纹理线时，指定使用纹理的第几像素行来绘制线 |
| iBorderColors | borderColors(int[] borderColors):PolylineOptions | 设置ARGB线的描边颜色，borderColors的数量应该与{@link com.tencent.tencentmap.mapsdk.maps.model.PolylineOptions#colors(int[], int[])}接口中的colors的长度保持一致。 |
| iBorderColors | borderColor(int borderColor):PolylineOptions | 设置线ARGB的描边颜色：当线是纯色线的时候，设置border的颜色可用此接口 |
| eraseColor | eraseColor(int eraseColor):PolylineOptions | 设置ARGB类型线的擦除色，默认为 |
| fIndex | zIndex(int zIndex):PolylineOptions | 设置相同显示Level {@link PolylineOptions#level(int)} 的折线堆叠顺序，相同显示level，zIndex越大越靠上显示，level优先级大于zIndex |
| mIndoorInfo<br>boIsAbove | indoorInfo(IndoorInfo indoorInfo):PolylineOptions | 为Polyline添加室内图信息（buildingId，floorName），当添加室内图信息后，Polyline将会随着绑定的室内图状态改变而展示和隐藏 |
| boVisible | visible(boolean visible):PolylineOptions | 设置折线可见性 |
| boArraw | arrow(boolean flag):PolylineOptions | 设置方向箭头 |
| alpha | alpha(float a):PolylineOptions | 设置透明度 |
| lineCap | lineCap(boolean cap):PolylineOptions | 设置路线是否显示半圆端点 |
| lineType | lineType(int lineType):PolylineOptions | 设置线的类型，必须 |
| mCustomeColorTexture<br>colorType | colorTexture(BitmapDescriptor bitmapDescriptor):PolylineOptions | 1、当调用此接口，且LineType为LINE_TYPE_MULTICOLORLINE时，color和colors接口指定的值代表用此接口设置纹理的第几像素行，以绘制纹理线<br>2、当调用此接口，且LineType设置不为LINE_TYPE_MULTICOLORLINE时，绘制线时会连续绘制此接口设置的纹理。<br>3、提供的纹理图片最大高度不能超过16px。 |
| mIsRoad | road(boolean isRoad):PolylineOptions | 设置线是否为路线 |
| iLevel | level(int level):PolylineOptions | 设置Polyline的显示Level，level用于控制Polyline与楼块，道路，POI的显示层级关系。默认为{@link OverlayLevel#OverlayLevelAboveRoads}道路之上楼块之下，相同Level内的显示层级关系通过{@link PolylineOptions#zIndex(int)}来控制，zIndex越大越靠上显示。Level优先级高于zIndex |
| mArrowTexture | arrowTexture(BitmapDescriptor arrowTexture):PolylineOptions | 设置方向箭头的自定义纹理 |
| mArrowSpacing | arrowSpacing(int arrowSpacing):PolylineOptions | 设置方向箭头的间距，单位（px),默认是100px |
| mClickable | clickable(boolean clickable):PolylineOptions | 是否可以点击 |
| pattern | pattern(List pattern):PolylineOptions | 设置ARGB虚线的样式，pattern的元素数量必须是偶数个，每对元素分别表示虚线中实线区域的长度，以及空白区域的长度（单位px) |
| mText | text(Text text):PolylineOptions | 设置沿 polyline 展示的文字，只要调用 {@link com.tencent.tencentmap.mapsdk.maps.TencentMap#addPolyline(PolylineOptions)} 构造出 {@link Text}，就不可以再调用 {@link Polyline#setPoints(List)} 修改展示的路径，只能创建新的 |

Polyline对象

| 相关接口 | 说明 |
| --- | --- |
| setPoints(List list):void | 设置折线顶点 |
| addTurnArrow(int index, int length):void | 添加一个转弯箭头。index：路段index；length：转弯箭头长度，暂不支持，传0即可 |
| cleanTurnArrow():void | 清除当前显示的路线转弯箭头 |
| arrowSpacing(int arrowSpacing):void | 设置间距（如果是实线则设置的是方向箭头的间距；如果是点线/虚线则设置的是点/虚线之间的间距）。arrowSpacing：箭头间距（单位：pixel） 默认间距为100dp |
| setWidth(float width):void | 设置折线的宽度。width：折线宽度，单位：px，目前限制最大宽度 128 |
| setBorderColors(int[] borderColors):void | 设置描边颜色。borderColors：描边颜色数组，需保证数组个数与colors数组的个数匹配 |
| setColor(int color):void | 设置路线的颜色。color：当使用ARGB线时为ARGB色值 |
| setColors(int[] colors, int[] indexs):void | 设置线的分段颜色。colors：颜色数组，需保证数组个数与borderColors数组的个数匹配。indexs：颜色数组对应的顶点索引数组 |
| setColorTexture(BitmapDescriptor bitmapDescriptor):void | 设置定制义的纹理 |
| pattern(List pattern):void | 设置ARGB虚线的样式。pattern的元素数量必须是偶数个，每对元素分别表示虚线中实线区域的长度，以及空白区域的长度（单位px) |
| eraseTo(int index, LatLng point):void | 设置路线擦除的索引，要使此接口生效必须调用 {@link #setEraseable(boolean)}。index：擦除点相对于路线所有点集的索引 (不支持传入下标为 N-1 的最后一个点)。point 擦除点坐标，如果此坐标在 [points[index], points[index + 1]] 之外，擦除点为 points[index]；如果此坐标在 [points[index], points[index + 1]] 之间，设置的这个点即为擦除点。 |
| eraseColor(int color):void | 设置路线擦除颜色(如果eraseable为true, 擦除的路线上的颜色会彻底擦除; 若为false则擦除的路线会被置为设置的擦除色, 配合{@link #eraseTo(int, LatLng)}调用) |
| setEraseable(boolean eraseable):void | 设置路线是否可以擦除，默认为false不擦除 |
| getVisibleRect():Rect | 得到可见路线的bound |
| startAnimation(Animation animation):void | 开始播放动画，目前只有AlphaAnimation和EmergeAnimation支持 |
| getText():PolylineOptions.Text | 获取沿 polyline 展示的文字 |
| setText(PolylineOptions.Text text):void | 设置沿 polyline 展示的文字 |
| setGradientEnable(boolean enable):void | 设置渐变开关。只有线类型是{@link PolylineOptions.LineType#LINE_TYPE_MULTICOLORLINE} 且 {@link PolylineOptions#isRoad()} == true才生效。 |
| isGradientEnable():boolean | 渐变是否生效 |

#### 添加线

添加折线的同时可以设置线的颜色、宽度等属性，示例代码如下：

```java
// 构造折线点串
List<LatLng> latLngs = new ArrayList<LatLng>();
latLngs.add(new LatLng(39.984864,116.305756));
latLngs.add(new LatLng(39.983618,116.305848));
latLngs.add(new LatLng(39.982347,116.305966));
latLngs.add(new LatLng(39.982412,116.308111));
latLngs.add(new LatLng(39.984122,116.308224));
latLngs.add(new LatLng(39.984955,116.308099));

// 构造 PolylineOpitons
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线设置圆形线头
        .lineCap(true)
        // 折线的颜色为绿色
        .color(0xff00ff00)
        // 折线宽度为25像素
        .width(25)
        // 还可以添加描边颜色
        .borderColor(0xffff0000)
        // 描边颜色的宽度，线宽还是 25 像素，不过填充的部分宽度为 `width` - 2 * `borderWidth`
        .borderWidth(5);

// 绘制折线
Polyline polyline = tencentMap.addPolyline(polylineOptions);

// 将地图视野移动到折线所在区域(指定西南坐标和东北坐标)，设置四周填充的像素
tencentMap.moveCamera(CameraUpdateFactory.newLatLngBounds(
        new LatLngBounds.Builder()
                .include(getLatlons()).build(),
        100));
```

上面绘制的折线有四个顶点，折线颜色为绿色，折线宽度为15像素，效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/327c03269c37a7c02b8d7aff3a8ed410/0)

#### 绘制虚线

我们提供了两个将线设置为虚线的方式：

1. 初始化线实例时通过 PolylineOptions 对象的属性直接绘制虚线

```java
// 构造 PolylineOpitons
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线宽度为15像素
        .width(15);

// 设置虚线模式
List<Integer> pattern = new ArrayList<>();
pattern.add(35);
pattern.add(20);
polylineOptions.pattern(list);

Polyline polyline = tencentMap.addPolyline(polylineOptions);
```

2. 将已获取到的 Polyline 实例修改为虚线

```java
// 设置虚线
List<Integer> pattern = new ArrayList<>();
pattern.add(35);
pattern.add(20);
polyline.pattern(pattern);  
```

参数pattern的元素数量必须是偶数个，每对元素分别表示虚线中实线区域的长度，以及空白区域的长度（单位px)。绘制的虚线效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/f3e0d7b9fd5c438b2ef893ab1cb86610/0)

#### 带阴影效果的线

通常用户使用 ARGB 颜色值直接设置线的颜色，这能满足大部分场景，但对于希望有阴影效果的线就无法满足了。地图 SDK 支持用纹理填充线来实现阴影等效果，这个纹理可以理解为线的截面纹理，地图把这个截面的纹理沿线绘制的方向填充到整条线。地图 SDK 内置一份纹理填充颜色，用户只需要通过 `PolylineOptions.color(int i)` 接口设置 `PolylineOptions.Colors` 中定义的 [0, 10] 号对应的颜色就能展示对应的效果。

```java
// 构造 PolylineOpitons
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线设置圆形线头
        .lineCap(true)
        // 纹理颜色
        .color(PolylineOptions.Colors.GRAYBLUE)
        .width(25);

// 绘制折线
Polyline polyline = tencentMap.addPolyline(polylineOptions);
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/6b6d10b6bddcafe5696803b1d384a2ae/0)

如果我们提供的纹理不能满足您的需求，您也可以使用自己设计的纹理应用到地图上。使用方法如下：

```java
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线设置圆形线头
        .lineCap(true)
        //设置用户自己的纹理，此例中我们的纹理放在了工程的 assets 目录
        .colorTexture(BitmapDescriptorFactory
                .fromAsset("color_texture.png"))
        //使用我们纹理图片的第三行像素填充线的每个像素截面
        .color(2);
```

![](https://p.qpic.cn/lbsconsole/0/7a7f9b98507fe1391711ae0b396037e4/0)

#### 沿线展示纹理图片

地图 SDK 提供了两种方式将纹理图片沿线绘制出来。

1. 设置线路绘制类型为点，并设置自定义纹理的代码和效果如下：

```java
// 设置线路绘制类型为点，自定义点的纹理
Polyline polyline = tencentMap.addPolyline(
        new PolylineOptions()
                .addAll(latLngs)
                // 线路绘制类型
                .lineType(PolylineOptions.LineType.LINE_TYPE_DOTTEDLINE)
                // 设置图片作为线的填充纹理
                .colorTexture(BitmapDescriptorFactory.
                        fromAsset("color_point_texture.png"))
                .width(25);
);
```

![](https://p.qpic.cn/lbsconsole/0/4394f3a32dd44207251a3946f6be2b68/0)

2. 线上叠加纹理，以线上绘制箭头为例

```java
// 构造 PolylineOpitons
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线设置圆形线头
        .lineCap(true)
        // 折线的颜色为绿色
        .color(0xff00ff00)
        // 折线宽度为25像素
        .width(25)
        // 必须打开这个开关，允许在线上绘制纹理
        .arrow(true);
        // 支持设置纹理的间距
        .arrowSpacing(30);
        // 设置纹理图片
        .arrowTexture(
                BitmapDescriptorFactory
                        .fromAsset("color_arrow_texture.png"));;

// 绘制折线
Polyline polyline = tencentMap.addPolyline(polylineOptions);
```

![](https://p.qpic.cn/lbsconsole/0/a75600d09a83a8a44b48dbe1eed655cd/0)

#### 设置线的分段颜色

可以通过 PolylineOptions 对象的属性直接设置分段颜色，示例代码（也包含了其他属性的设置）如下：

```java
// 设置分段线的顶点索引，这个索引值的数量必须和下面的颜色列表数量相同
int[] indexes = {0,1,2,3,4};
// 设置每段索引之间的颜色，这个颜色同样支持纹理颜色，即 PolylineOptions.Colors 中定义的 [0, 10] 值
int[] colors = {
                0xff00ff00, // 线上点 [0, 1] 之间为绿色
                0xffffff00, // 线上点 [1, 2] 之间为黄色
                0xffff0000, // 线上点 [2, 3] 之间为红色
                0xffffff00, // 线上点 [3, 4] 之间为黄色
                0xff00ff00  // 线上点 [4, 最后一个点] 之间为绿色
        };

// 构造 PolylineOpitons
PolylineOptions polylineOptions = new PolylineOptions()
                .addAll(latLngs)
                .lineCap(true)
                .width(15f)
                //设置彩虹线的颜色
                .colors(colors, indexes);
mTencentMap.addPolyline(polylineOptions);
```

![](https://p.qpic.cn/lbsconsole/0/3a2df1840070015a3dae8a27409dccf2/0)

#### 设置线的渐变色

添加完分段颜色后可以设置渐变色，设置渐变色有两种方式：

1. 通过PolylineOptions.gradient设置渐变色开关

```java
   polylineOptions
          .gradient(true)
          .lineType(PolylineOptions.LineType.LINE_TYPE_MULTICOLORLINE)
          .width(20);
```

2. 通过Polyline.setGradientEnable设置渐变色开关

```java
    polyline = tencentMap.addPolyline(polylineOptions);
    polyline.setGradientEnable(true);
```

注意点：设置渐变开关 只有线类型是PolylineOptions.LineType.LINE_TYPE_MULTICOLORLINE 且 PolylineOptions.isRoad() 为 true才生效

![](https://p.qpic.cn/lbsconsole/0/17549d766c3525a3f6a056b6697d4f9a/0)

#### 擦除

我们支持线从 Polyline 中索引为 0 的坐标点开始擦除到用户指定的坐标点。以上面的线为例,从第一段中擦除一部分：

```java
Polyline polyline = tencentMap.addPolyline(polylineOptions);
// 必须设置 `true`，默认为 `false`
polyline.setEraseable(true);
//其中第一个参数表示要擦除到的坐标索引 `index`
// 第二个参数表示从 [`index -1`, `index`] 之间的坐标
// 如果这个坐标不在擦除的索引范围内，会一直擦除到 `index`
polyline.eraseTo(1, new LatLng(39.983919,116.305722));
```

![](https://p.qpic.cn/lbsconsole/0/cebdc601fe97f3aca1e1ff4f785cde68/0)

#### 设置擦除颜色

也有的场景下用户不希望地图上的线被擦除，而是希望保留擦除前的痕迹，地图 SDK 提供了设置擦除线颜色的接口，调用示例如下：

```java
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线设置圆形线头
        .lineCap(true)
        // 折线的颜色为绿色
        .color(0xff00ff00)
        // 折线宽度为25像素
        .width(25)
        // 设置擦除颜色为灰色
        .eraseColor(0xff999999);

Polyline polyline = tencentMap.addPolyline(polylineOptions);
// 必须设置 `false`，默认为 `true`
polyline.setEraseable(false);
//其中第一个参数表示要擦除到的坐标索引 `index`
// 第二个参数表示从 [`index -1`, `index`] 之间的坐标
// 如果这个坐标不在擦除的索引范围内，会一直擦除到 `index`
polyline.eraseTo(1, new LatLng(39.983919,116.305722));
```

![](https://p.qpic.cn/lbsconsole/0/8979a0f97b2be852bf9d86427de0d993/0)

#### 动态路名

地图 SDK 支持在线上添加文字标注，文字可以作为线的属性和在线上绘制出来。主要支持以下功能：

| 接口名称 | 功能概述 |
| --- | --- |
| PolylineOptions.text(Text text) | 置沿 polyline 展示的文字 |
| PolylineOptions.Text.Builder(SegmentText segmentText | PolylineOptions.Text 构造器 |
| PolylineOptions.Text.Builder.addSegmentText(SegmentText segmentText) | 添加线上展示文字的点串范围 |
| PolylineOptions.Text.Builder.color(int color) | 设置文字颜色 |
| PolylineOptions.Text.Builder.strokeColor(int color) | 设置文字描边颜色 |
| PolylineOptions.Text.Builder.size(int size) | 设置文字尺寸 |
| PolylineOptions.Text.Builder.priority(TextPriority priority) | 设置文字优先级 |

**可以通过以下方式修改线属性：**

1.将每条线段上添加文字

```java
public PolylineOptions.Text createText() {
List<PolylineOptions.SegmentText> segmentTexts = new ArrayList<>();
// SegmentText的三个参数分别为起点在数组中的下标，终点在数组中的下标，以及要显示的文字
segmentTexts.add(new PolylineOptions.SegmentText(0, 2, "苏州街"));
segmentTexts.add(new PolylineOptions.SegmentText(2, 3, "海淀大街"));
segmentTexts.add(new PolylineOptions.SegmentText(3, 5, "彩和坊路"));
return new PolylineOptions.Text.Builder(segmentTexts).build();
}
```

2.将文字添加到线上

```java
PolylineOptions polylineOptions = new PolylineOptions()
        .addAll(latLngs)
        // 折线设置圆形线头
        .lineCap(true)
        // 折线的颜色为绿色
        .color(0xff00ff00)
        // 折线宽度为25像素
        .width(25)
        // 设置文字
        .text(createText());

Polyline polyline = tencentMap.addPolyline(polylineOptions);
```

3.也可以通过Polyline.setText()添加动态路名以及其他属性

```java
    Polyline polyline = tencentMap.addPolyline(new PolylineOptions().addAll(latLngs));
    polyline.setText(createText());
    polyline.setColor(R.color.colorAccent);
```

![](https://p.qpic.cn/lbsconsole/0/531e5e82526991effb97d9078dbd8aa1/0)

#### 添加折线动画

可以为折线添加动画，腾讯地图SDK目前支持两种动画类型，AlphaAnimation和EmergeAnimation。AlphaAnimation 支持从一个Alpha（透明度）到另一个Alpha的渐变，取值范围为[0.0 ~ 1.0]；

EmergeAnimation 从一点开始然后向两端扩展，当然也可以设置为起点或是终点，如果设置的点不在线上，则从线与这个点最近的那个点开始。

```java
    polyline = tencentMap.addPolyline(new PolylineOptions().addAll(latLngs));
        findViewById(R.id.start_alpha_animation).setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                // 添加折线动画
                IAlphaAnimation alphaAnimation1 = tencentMap.getMapContext().createAlphaAnimation(0.1f, 1);
                alphaAnimation1.setDuration(1500);
                alphaAnimation1.setInterpolator(new AccelerateDecelerateInterpolator());
                alphaAnimation1.setAnimationListener(new AnimationListener() {
                    @Override
                    public void onAnimationStart() {

                    }

                    @Override
                    public void onAnimationEnd() {
                        // AlphaAnimation动画结束后，显示EmergeAnimation动画
                        IEmergeAnimation emergeAnimation = tencentMap.getMapContext().createEmergeAnimation(polyline.getPoints().get(polyline.getPoints().size() / 2));
                        emergeAnimation.setDuration(2500);
                        emergeAnimation.setInterpolator(new DecelerateInterpolator());
                        polyline.startAnimation(emergeAnimation);
                    }
                });
                if (polyline != null) {
                    // AlphaAnimation动画
                    polyline.startAnimation(alphaAnimation1);
                }
            }
        });
```

#### 线的动态更新

地图SDK4.3.9版本增加了线段更新功能，通过该功能解决了频繁的修改线路造成的性能问题。

```java
  //添加需要更新的点集
  List<LatLng> listPoints = new ArrayList<LatLng>();
  listPoints.add(new LatLng(39.981787, 116.306649));
  listPoints.add(new LatLng(39.982021, 116.306739));
  listPoints.add(new LatLng(39.982351, 116.306883));
  listPoints.add(new LatLng(39.98233, 116.306047));
  listPoints.add(new LatLng(39.982324, 116.305867));
  listPoints.add(new LatLng(39.981918, 116.305885));
  listPoints.add(new LatLng(39.981298, 116.305921));
  listPoints.add(new LatLng(39.981091, 116.305939));
  listPoints.add(new LatLng(39.980506, 116.305975));
  listPoints.add(new LatLng(39.980148, 116.306002));
  //在原有顶点上附加新的顶点
  polyline.appendPoints(listPoints );
```

#### 移除折线

从地图移除折线

```java
polyline.remove();
```

### 1.21 绘制圆弧

最后更新时间:2025-04-17

弧线是由一组经纬度点和夹角角度绘制而成，在地图上绘制弧线由 Arc类定义实现。

#### 配置圆弧

1.基础圆弧

```java
     LatLng startLat = new LatLng(39.89491, 116.322056);
     LatLng endtLat = new LatLng(22.547, 114.085947);
     LatLng passLat = new LatLng(32.059352, 118.796623);
     ArcOptions arcOptions = new ArcOptions();
     arcOptions.points(startLat, endtLat);
     arcOptions.pass(passLat);
     tencentMap.addArc(arcOptions);
```

这里需要注意的一点，途经点必须在起终点有效坐标范围内，否则不能生成正确的弧线，同时设置夹角角度时，以夹角角度为准

2.添加圆弧其他属性

```java
    //设置起点到终点，与起点外切线逆时针旋转的夹角角度
     arcOptions.angle(30);
    //设置线宽，默认5
     arcOptions.width(2);
    //设置线颜色，默认黑色
     arcOptions.color(Color.BLUE);
```

这里需要注意的是如果使用的是起终点绘制弧线，一定要添加夹角角度

##### 效果图

![](https://p.qpic.cn/lbsconsole/0/ffef107bd59ba2f1d48064af8e3f8dbe/0)

### 1.22 绘制面

#### 绘制面和形状

最后更新时间:2025-04-17

地图上的面一组在地图上的封闭线段组成的图形，包括圆形和多边形，用户可以为它设置描边和填充颜色。

#### 多边形

多边形是由 Polygon 类定义的一组在地图上的封闭线段组成的图形，它由一组 LatLng 点按顺序连接而成。添加折线使用 `Tencentmap.addPolygon(PolygonOptions options)` 接口返回 Polygon 实例，Polygon 是在地图上画多边形的类，可以移除`remove()`多边形、设置多边形顶点、描边的宽度和颜色、多边形的填充色、层级关系、可见性、可点击性，也可以通过`setOptions(PolygonOptions opts)`设置一组属性。

下面的代码展示了添加多边形、设置多边形属性、移除多边形的方法：

**1.添加多边形：**

```java
  LatLng[] latLngs = {
        new LatLng(39.984864, 116.305756),
        new LatLng(39.983618, 116.305848),
        new LatLng(39.982347, 116.305966),
        new LatLng(39.982412, 116.308111),
        new LatLng(39.984122, 116.308224),
        new LatLng(39.984955, 116.308099),
        new LatLng(39.984864, 116.305756)
};
PolygonOptions polygonOptions = new PolygonOptions();
//连接封闭图形的点
  polygonOptions.add(latLngs);
//添加多边形
Polygon polygon = tencentMap.addPolygon(polygonOptions );
```

**2.设置多边形属性:**

```java
   //填充颜色
   polygon.setFillColor(getResources().getColor(R.color.strokeColor));
   //边线颜色
   polygon.setStrokeColor(getResources().getColor(R.color.colorPrimary));
   //边线宽度
   polygon.setStrokeWidth(6);
   //设置多边形镂空（镂空描边与多边形外轮廓样式一致，镂空点串之间不允许相交，且点串需在多边形内部）
   polygon.setHolePoints(latList);
```

**3.多边形虚线：**

设置多边形边框有虚线和点两种方式

方式一：

```java
    //设置ARGB虚线的样式，与 texture(BitmapDescriptor) 互斥
    polygonOptions.pattern(list);
```

方式二：

```java
   //设置纹理图片
   polygonOptions.texture(BitmapDescriptorFactory.fromAsset("color_point_texture.png"));
   //纹理间隔
   polygonOptions.textureSpacing(30);
```

**4.多边形面积计算：**

```java
   double area = TencentMapUtils.calculateArea(Arrays.asList(latLngs));
```

**5.移除多边形：**

```java
   polygon.remove();
```

**6.绘制的多边形效果如下图所示：**

![](https://p.qpic.cn/lbsconsole/0/14a9b1d25c87be80edb13ffcf852b970/0)
![](https://p.qpic.cn/lbsconsole/0/7c431fabcd62919ef9cdb2ea61e2202d/0)
![](https://p.qpic.cn/lbsconsole/0/ef878bdad3021e3b696fae890df6d9ae/0)
![](https://p.qpic.cn/lbsconsole/0/0c9e079a6935621c90195265861fcae9/0)

#### 圆形

圆形是由 Circle 类定义的封闭曲线，在腾讯地图构造一个圆形需要确定它的圆心和半径。

圆的实例化需要一个 CircleOptions 对象，该对象是创建圆的参数类，可以设置圆心坐标、半径、描边的宽度和颜色、圆的填充颜色、层级、可见性、可点击性等属性。

添加圆返回的是一个 Circle 对象，该队形是在地图上画圆的类，可以通过它修改圆的属性。

**1.设置圆的基础属性：**

```java
  //添加圆
  LatLng latLng = new LatLng(39.984059,116.307771);
  circleOptions = new CircleOptions().
    // 圆心
    center(latLng).
    // 半径，单位：米
    radius(1000d).
    // 圆的填充色
    fillColor(0xff0000ff).
    // 描边的颜色
    strokeColor(0xff000000).
    // 描边宽度
    strokeWidth(15).
    // 可点击性
    clickable(false).
    // 可见性
    visible(true).
    // 层级
    zIndex(2)
  circle = tencentMap.addCircle(circleOptions);

  // 将地图视野移动到多边形所在区域，指定了经纬度和缩放级别
  tencentMap.moveCamera(CameraUpdateFactory
                .newLatLngZoom(new LatLng(39.984059,116.307771), 10));

  // 设置圆的填充色
  circle.setFillColor(0xFFFF0000);

  // 移除圆
  circle.remove();
```

**2.设置圆的描边类型：**

描边分为三种：实线描边（默认）、方块描边、圆点描边

```java
//方块描边
circleOptions.borderType(CircleOptions.CircleBorderType.DOTTEDLINE_SQUARE)
//圆点描边
circleOptions.borderType(CircleOptions.CircleBorderType.DOTTEDLINE_CIRCLE)
```

绘制的圆效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/6bbb00407d2e3e7cf9b50b05e221cb66/0)

![](https://p.qpic.cn/lbsconsole/0/1b7da0355e943da2fcb51f477bab36dc/0)

![](https://p.qpic.cn/lbsconsole/0/4a45ea48c46c2b4409c164447af912f8/0)

#### 注意点

1.设置纹理图片(texture(BitmapDescriptor texture))，这个纹理会重复的绘填充到线上，同时用户应配置纹理间隔 textureSpacing(int)，与strokeColor(int)、pattern(List)两个配置互斥，这三个接口最后调用的会生效

### 1.23 自定义瓦片层

#### 什么是瓦片

最后更新时间:2025-03-13

瓦片是组成地图形貌的基本元素，腾讯地图SDK将世界地图在不同的缩放级别下，以高清256*256或者标准512*512为单元划分成地图瓦片数据。
除了内置的瓦片覆盖层（[热力图](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/drawHotMap)、海外图、[个性化图层](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/personalized)等）之外，用户可以通过自定义TileProvider来实现添加自定义瓦片功能。

**关于地图坐标系和缩放级别**

腾讯地图坐标是使用GCJ-02坐标（投影坐标系），您可以使用[腾讯坐标转换服务](https://lbs.qq.com/webservice_v1/guide-convert.html)将其他坐标系坐标转换成GCJ-02坐标。
目前可支持编辑的缩放级别为[3-18]，您也可以通过`TencentMap.getMinZoomLevel()`和`TencentMap.getMaxZoomLevel()`接口获取当前最大和最小缩放级别，来调整对应的配置

**什么是瓦片层**

瓦片层，是为了展示地图个性化数据提供能力，您可以把某些区域内的地图瓦片，覆盖成独特风格的图片数据。地图SDK提供了非常简便的接口方法，来实现自定义瓦片能力。

如开发者没有基础地图绘制数据，腾讯地图提供了云端[个性化地图](https://lbs.qq.com/console/customized/set/)能力，可以支持在线修改地图元素的样式
以期望满足个性化配置样式的需求。

如开发者有室内CAD相关的数据，希望在地图上进行展示，我们提供了商务级[室内地图](https://lbs.qq.com/indoor/index.html)合作能力，能帮助开发者更快的完成需求。

如开发者有生产瓦片地图数据的能力，还不知道如何接入的话，接下来我们通过两部分讲解，完成这部分的指导：

1. 添加一个瓦片层
2. 移除瓦片层  
    
#### 添加一个瓦片层

使用UrlTileProvider抽象类，能够更简便地实现瓦片数据的生成，它实现了
TileProvider接口，通过(x,y)坐标和zoom级别来区分不同URL，请求URL获取瓦片数据，
并自动完成瓦片图片的生成。

详细使用方法：

1. 定义一个类，继承`UrlTileProvider`
2. 重写`getTileUrl(x, y, zoom)`方法，并提供对应的URL来构造每一个瓦片
3. 创建一个`TileProviderOptions`对象，并设置相关选项：
  - `diskCacheDir`：磁盘缓存目录，默认情况下没有磁盘缓存，可以设置一个目录名来开启磁盘缓存，  
      目录名不支持越级符号（…)，支持分级符号（/）。
  - `betterQuality`：瓦片质量，默认为true，即高清分辨率(256*256)
  - `zIndex`：设置瓦片层级序号，值越大越在地图的顶层
4. 调用`TencentMap.addTileOverlay()`接口添加到地图上

**瓦片容器类**

```java
private class MyTileProvider extends UrlTileProvider {
   @Override
   public URL getTileUrl(int x, int y, int zoom) {
      //1.过滤无效瓦片请求  
      if (!checkTileExists(x, y, zoom)){
         return null;
      }
      //2.配置瓦片请求链接
      String url = String.format("https://my.image.server/images/%d/%d/%d.png", zoom, x, y);
      try {
         //返回瓦片URL
         return new URL(url);
      } catch (MalformedURLException e) {
         throw new AssertionError(e);
      }
   }
   /**
    * 检查当前瓦片地址是否有数据
    */
   private boolean checkTileExists(int x, int y, int zoom) {
      int minZoom = 12;
      int maxZoom = 16;

      if ((zoom < minZoom || zoom > maxZoom)) {
         return false;
      }
      return true;
   }
}
```

**瓦片容器管理类**

```java
class DemoTileProviderManager {
   /**
    * 添加瓦片层
    */
   public TileOverlay addMyTileProvider(TencentMap map){
      MyTileProvider provider = new MyTileProvider();
      TileProviderOptions options = new TileProviderOptions()
              .diskCacheDir("myTile/style1")//设置瓦片缓存目录
              .betterQuality(true)//设置瓦片图片质量
              .zIndex(10)//设置瓦片压盖级别
              .provider(provider);
      return map.addTileOverlay(options);
   }
}
```

#### 移除瓦片层

您可以直接调用TileOverlay.remove()接口进行移除。

```java
class DemoProvider {
   /**
    * 移除瓦片层
    */
   public void removeTileOverlay() {
      myTileOverlay.remove();
   }
}
```

#### 其他瓦片层

**直接实现TileProvider**

```
    private static class TestTileProvider implements TileProvider {

        @Override
        public Tile getTile(int i, int i1, int i2) {
           // 图片数据，可以通过 {@link android.graphics.BitmapFactory#decodeByteArray} 生成 Bitmap 对象
           return new Tile(图片宽度, 图片高度, 图片数据);
        }
    }
```

**热力图瓦片HeatMapTileProvider**

```
    HeatMapTileProvider heatMapTileProvider = new HeatMapTileProvider.Builder().weightedData(nodes)
                        .gradient(new Gradient(colors, startPoints)).opacity(0.95).radius(28)
                        .build(tencentMap);
```

**海外图源提供器OverSeaTileProvider**

```
    class TestOverSeaProvider extends OverSeaTileProvider {

        boolean mIsNight;

        /**
         * 创建海外图源供应
         */
        public TestOverSeaProvider(BizContext context) {
            super("test", 1000, context);
        }

        @Override
        public URL getTileUrl(int x, int y, int zoom) {
            try {
                return new URL(formatUrl);
            } catch (MalformedURLException e) {
                e.printStackTrace();
            }
            return null;
        }

        @Override
        public boolean onDayNightChange(boolean dayNight) {
            mIsNight = dayNight;
            return true;
        }

        @Override
        public Bitmap getLogo(boolean dayNight) {
            return bitmap;
        }
    }
```

### 1.24 个性化图层

最后更新时间:2025-03-13

通过个性化图层能力，开发者可以按照自己的业务场景或风格喜好将精美绘图生成地图展示所用的瓦片并放到合适的位置，提升如景区、园区在地图中的展现效果。平台提供服务进行瓦片制作、图层存储、权限管理等，对于调用自定义瓦片图层（TileOverlay）接口的使用成本大幅降低。

#### 注册个性化图层

通过SDK使用个性化图层能力前，需要用户通过位置服务官网的编辑平台创建图层并生成图层id。网址：[https://lbs.qq.com/dev/console/customLayer/guide](https://lbs.qq.com/dev/console/customLayer/guide)

#### 获取个性化图层信息

**图层ID**

用来唯一标识图层的字符串

#### 在地图上添加一个个性化图层

1. 创建地图，获取TencentMap对象，等待地图完成资源加载之后
2. 从官网获取图层ID
3. 使用TencentMap.addCustomLayer()接口添加到地图上
4. 将地图中心点跳转到对应图层的坐标上

```java
CustomLayer mCustomLayer = null;
//注册地图加载回调
mTencentMap.setOnMapLoadedCallback(new TencentMap.OnMapLoadedCallback() {
    @Override
    public void onMapLoaded() {
        //创建并添加一个个性化图层
        mCustomLayer = mTencentMap.addCustomLayer(new CustomLayerOptions().layerId("用户的个性化图层ID"));
    }
});
```

#### 移除个性化图层

```java
//移除
mCustomLayer.remove();
```

#### 常见问题

##### 个性化图层无法加载成功

个性化图层需要地图加载完成以后才能触发，如果没有网络或者其它原因导致不触发onMapLoaded，个性化图层CustomLayer就无法添加成功

### 1.25 元素压盖顺序

最后更新时间:2025-04-17

腾讯地图SDK提供Level和zIndex两种属性来控制元素的压盖顺序

#### Level

图层层级，用来表达不同图层的标识ID

#### zIndex

层级次序，用来表达相同图层下，不同元素的优先次序

| 图层 | 示例 | 层级变换 | 相关接口 |
| --- | --- | --- | --- |
| View | View型InfoWindow | 支持 | addView |
| UI控件 | LOGO\标尺 | 固定 | 无 |
| 地图控件 | 罗盘\定位点 | 固定 | 无 |
| TOP自定义层 | Circle\Marker\Polyline\Polygon | 支持 | OverlayLevel.<br>OverlayLevelAboveLabels |
| POI文本 |  | 固定 | TencentMap.setPoisEnabled |
| MIDDLE自定义层 | Circle\Marker\Polyline\Polygon | 支持 | OverlayLevel.<br>OverlayLevelAboveBuildings |
| TileOverlay | 个性化图层\热力图\自定义瓦片 | 固定 | TencentMap.addTileOverlay<br>TencentMap.setHandDrawMapEnable |
| 室内图 |  | 固定 | TencentMap.setIndoorEnabled |
| 3D建筑楼块 |  | 固定 | TencentMap.setBuildingEnable |
| LOW自定义层 | Circle\Marker\Polyline\Polygon | 支持 | OverlayLevel.<br>OverlayLevelAboveRoads |
| 路况&封路 |  | 固定 | TencentMap.setTrafficEnabled<br>TencentMap.setBlockRouteEnabled |
| 卫星图 |  | 固定 | TencentMap.setSatelliteEnabled |
| 路网底图 |  | 固定 | 无 |

#### 效果讲解

1. 两个Circle重叠在一起，可以通过zIndex改变同图层下两个圆的优先次序，Marker、Polyline、Polygony原理相同

```java
  //zIndex大的会在上面显示
  circle.setZIndex(int var1);
```

![](https://p.qpic.cn/lbsconsole/0/3cf445e8b978e6d2c2cbe327a46b9aa2/0)

![](https://p.qpic.cn/lbsconsole/0/bb02115a9c90996b7fcc1afdd74e702f/0)

2.覆盖物在不同Level下的效果

```java
  //Level三种效果OverlayLevelAboveBuildings、OverlayLevelAboveRoads、OverlayLevelAboveLabels
  circle.setLevel(int var1);
```

- 在楼块之上POI之下

![](https://p.qpic.cn/lbsconsole/0/e5cce698c910abc6d4f55dcca90d4e3f/0)

- 在道路之上楼块之下

![](https://p.qpic.cn/lbsconsole/0/284da87453b895a87510febd2e696579/0)

- 显示在所有POI之上

![](https://p.qpic.cn/lbsconsole/0/06ea512f55d616817534aeb00f884e63/0)

### 1.26 OpenGL绘制

最后更新时间:2025-04-17

腾讯地图SDK自v4.3.4起，将支持使用OpenGLES 2.0进行3D模型绘制，为开发者在地图上提供更灵活的样式绘制，加强显示效果，提升用户体验。

#### 目前Android支持opengl相关接口

| 类 | 接口 | 说明 |
| --- | --- | --- |
| Projection | glProjectionMatrix() | 获取地图投影坐标矩阵 |
| Projection | glViewMatrix() | 获取地图视图坐标矩阵 |
| Projection | glModelMatrix() | 获取地图模型坐标矩阵 |
| Projection | glVertexForCoordinate() | 获取地图坐标转换 |
| Projection | glPixelRatio() | 获取地图单位像素缩放率 |
| TencentMap | setCustomRender(CustomRender) | 设置定义渲染器 |

我们将通过下面的示例代码，来说明以上接口如何进行使用。

#### 绘制3D立方体

**1. 准备3D立方体着色器和数据**

```java
private static class CubeShader {
        int mVertex;
        int mMvpMatrix;
        int mColor;
        int mProgram;

        String vertexShader = "precision mediump float;\n" +
                "        attribute vec3 mVertex;//顶点数组,三维坐标\n" +
                "        attribute vec4 mColor;//颜色数组,三维坐标\n" +
                "        uniform mat4 mMvpMatrix;//mvp矩阵\n" +
                "        varying vec4 color;//\n" +
                "        void main(){\n" +
                "            gl_Position = mMvpMatrix * vec4(mVertex, 1.0);\n" +
                "            color = mColor;\n" +
                "        }";

        String fragmentShader = "//有颜色 没有纹理\n" +
                "        precision mediump float;\n" +
                "        varying vec4 color;//\n" +
                "        void main(){\n" +
                "            gl_FragColor = color;\n" +
                "        }";

        public void init() {
            int vertexLocation = GLES20.glCreateShader(GLES20.GL_VERTEX_SHADER);
            GLES20.glShaderSource(vertexLocation, vertexShader);
            checkGlError("glShaderSource");
            GLES20.glCompileShader(vertexLocation);
            checkGlError("glCompileShader");
            int fragmentLocation = GLES20.glCreateShader(GLES20.GL_FRAGMENT_SHADER);
            GLES20.glShaderSource(fragmentLocation, fragmentShader);
            checkGlError("glShaderSource");
            GLES20.glCompileShader(fragmentLocation);
            checkGlError("glCompileShader");

            mProgram = GLES20.glCreateProgram();
            GLES20.glAttachShader(mProgram, vertexLocation);
            GLES20.glAttachShader(mProgram, fragmentLocation);
            GLES20.glLinkProgram(mProgram);
            int[] linked = new int[1];
            GLES20.glGetProgramiv(mProgram, GLES20.GL_LINK_STATUS, linked, 0);
            checkGlError("glLinkProgram");
            if (linked[0] != GLES20.GL_TRUE) {
                Log.e(TAG, "Could not link program: ");
                Log.e(TAG, GLES20.glGetProgramInfoLog(mProgram));
                GLES20.glDeleteProgram(mProgram);
                mProgram = 0;
            }

            mVertex = GLES20.glGetAttribLocation(mProgram, "mVertex");
            mMvpMatrix = GLES20.glGetUniformLocation(mProgram, "mMvpMatrix");
            mColor = GLES20.glGetAttribLocation(mProgram, "mColor");
        }
    }
```

**2. 声明顶点相关数据**

```java
  // 立方体8个顶点坐标
    private float[] mVertices = {
            -1, -1, -0,
            1, -1, -0,
            1, 1, -0,
            -1, 1, -0,
            -1, -1, 1,
            1, -1, 1,
            1, 1, 1,
            -1, 1, 1,
    };

    // 3D立方体顶点绘制顺序列表
    private short[] mDrawIndices = {
            5, 4, 0, 1, 5, 0, 6, 5, 1, 2, 6, 1,
            7, 6, 2, 3, 7, 2, 4, 7, 3, 0, 4, 3,
            6, 7, 4, 5, 6, 4, 1, 0, 3, 2, 1, 3
    };

    // 3D立方体8个顶点颜色值
    private float[] mVertexColors = {
            1f, 1f, 0f, 1f,
            0f, 1f, 1f, 1f,
            1f, 0f, 1f, 1f,
            0f, 0f, 0f, 1f,
            1f, 1f, 1f, 1f,
            1f, 0f, 0f, 1f,
            0f, 1f, 0f, 1f,
            0f, 0f, 1f, 1f
    };

    // 立方体顶点坐标Buffer
    private FloatBuffer mVertexBuffer;

    // 顶点绘制顺序Buffer
    private ShortBuffer mIndexBuffer;

    // 立方体顶点颜色Buffer
    private FloatBuffer mColorBuffer;

    // 3D立方体着色器
    private CubeShader mCubeShader;
```

**3.初始化数据**

```java
        private void initCubeData(float width, float height, float depth) {
            // 对标地图坐标
            initVertices(mVertices, width, height, depth);

            // 立方体顶点数据Buffer
            mVertexBuffer = ByteBuffer.allocateDirect(mVertices.length * 4)
                    .order(ByteOrder.nativeOrder())
                    .asFloatBuffer();
            mVertexBuffer.put(mVertices).position(0);

            // 立方体顶点绘制顺序Buffer
            ByteBuffer byteBuffer = ByteBuffer.allocateDirect(mDrawIndices.length * 4);
            byteBuffer.order(ByteOrder.nativeOrder());
            mIndexBuffer = byteBuffer.asShortBuffer();
            mIndexBuffer.put(mDrawIndices);
            mIndexBuffer.position(0);

            // 立方体顶点颜色Buffer
            ByteBuffer byteBuffer1 = ByteBuffer.allocateDirect(mVertexColors.length * 4);
            byteBuffer1.order(ByteOrder.nativeOrder());
            mColorBuffer = byteBuffer1.asFloatBuffer();
            mColorBuffer.put(mVertexColors);
            mColorBuffer.position(0);
        }

        private void initVertices(float[] vertices, float width, float height, float depth) {
            for (int i = 0; i < vertices.length / 3; i++) {
                int m = i * 3;
                vertices[m] = vertices[m] * width;
                vertices[m + 1] = vertices[m + 1] * height;
                vertices[m + 2] = vertices[m + 2] * depth;
            }
        }
```

**4. 创建CustomRender绘制立方体**

```java
  private class CubeRender implements CustomRender {

        private void initCubeData(float width, float height, float depth) {
            // 对标地图坐标
            initVertices(mVertices, width, height, depth);

            // 立方体顶点数据Buffer
            mVertexBuffer = ByteBuffer.allocateDirect(mVertices.length * 4)
                    .order(ByteOrder.nativeOrder())
                    .asFloatBuffer();
            mVertexBuffer.put(mVertices).position(0);

            // 立方体顶点绘制顺序Buffer
            ByteBuffer byteBuffer = ByteBuffer.allocateDirect(mDrawIndices.length * 4);
            byteBuffer.order(ByteOrder.nativeOrder());
            mIndexBuffer = byteBuffer.asShortBuffer();
            mIndexBuffer.put(mDrawIndices);
            mIndexBuffer.position(0);

            // 立方体顶点颜色Buffer
            ByteBuffer byteBuffer1 = ByteBuffer.allocateDirect(mVertexColors.length * 4);
            byteBuffer1.order(ByteOrder.nativeOrder());
            mColorBuffer = byteBuffer1.asFloatBuffer();
            mColorBuffer.put(mVertexColors);
            mColorBuffer.position(0);
        }

        private void initCubeShader() {
            mCubeShader = new CubeShader();
            mCubeShader.init();
        }

        private void initVertices(float[] vertices, float width, float height, float depth) {
            for (int i = 0; i < vertices.length / 3; i++) {
                int m = i * 3;
                vertices[m] = vertices[m] * width;
                vertices[m + 1] = vertices[m + 1] * height;
                vertices[m + 2] = vertices[m + 2] * depth;
            }
        }

        @Override
        public void onDrawFrame() {
            drawCube();
        }

        private void drawCube() {

            if (mIsFirstDraw3DCube) {
                float cubeWidth = 0.2f * 10000 / 2;
                float cubeHeight = 0.2f * 10000 / 2;
                float cubeDepth = 0.4f * 10000 / 2;
                initCubeData(cubeWidth, cubeHeight, cubeDepth);
                initCubeShader();
                mIsFirstDraw3DCube = false;
            }

            if (null == mCubeShader) {
                return;
            }

            // 绑定地图移动
            PointF p1f = mMap.getProjection().glVertexForCoordinate(latlng);
            float[] mvpMatrix = mMap.getProjection().glModelMatrix(p1f, 1);

            // Step2 开始绘制设置
            GLES20.glUseProgram(mCubeShader.mProgram);
            checkGlError("glUseProgram");

            GLES20.glEnable(GLES20.GL_DEPTH_TEST);
            checkGlError("glEnable");

            GLES20.glDepthMask(true);
            GLES20.glDepthFunc(GLES20.GL_LEQUAL);

            GLES20.glBindBuffer(GLES20.GL_ELEMENT_ARRAY_BUFFER, 0);
            GLES20.glBindBuffer(GLES20.GL_ARRAY_BUFFER, 0);

            //对齐矩阵
            GLES20.glUniformMatrix4fv(mCubeShader.mMvpMatrix, 1, false, mvpMatrix, 0);
            checkGlError("glUniformMatrix4fv");

            GLES20.glBindBuffer(GLES20.GL_ARRAY_BUFFER, 0);
            // 顶点指针
            GLES20.glEnableVertexAttribArray(mCubeShader.mVertex);
            checkGlError("glEnableVertexAttribArray");
            GLES20.glVertexAttribPointer(mCubeShader.mVertex, 3, GLES20.GL_FLOAT, false, 0, mVertexBuffer);
            checkGlError("glVertexAttribPointer");

            // 颜色指针
            GLES20.glEnableVertexAttribArray(mCubeShader.mColor);
            checkGlError("glEnableVertexAttribArray");
            GLES20.glVertexAttribPointer(mCubeShader.mColor, 4, GLES20.GL_FLOAT, false, 0, mColorBuffer);
            checkGlError("glVertexAttribPointer");

            GLES20.glBindBuffer(GLES20.GL_ELEMENT_ARRAY_BUFFER, 0);
            // 开始画
            GLES20.glDrawElements(GLES20.GL_TRIANGLES, mDrawIndices.length, GLES20.GL_UNSIGNED_SHORT, mIndexBuffer);
            checkGlError("glDrawElements");

            GLES20.glDisableVertexAttribArray(mCubeShader.mVertex);
            checkGlError("glDisableVertexAttribArray");

            GLES20.glDisable(GLES20.GL_DEPTH_TEST);
            checkGlError("glDisable");
        }
    }
```

**5.捕获opengl的错误提示**

```java
  static void checkGlError(String op) {
        int error;
        while ((error = GLES20.glGetError()) != GLES20.GL_NO_ERROR) {
            Log.e(TAG, op + ": glError " + error);
        }
    }
```

**6.将自定义渲染器添加到地图上**

```java
//注意：自定义渲染器需要等待地图引擎初始化成功之后，才能被激活，因此，建议放在地图加载完成回调之后进行设置
 mMap.addOnMapLoadedCallback(new TencentMap.OnMapLoadedCallback() {
            @Override
            public void onMapLoaded() {    
                //设置自定义渲染器
                mMap.setCustomRender(new CubeRender());
                mMap.removeOnMapLoadedCallback(this);
            }
        });
```

##### 效果图

![](https://p.qpic.cn/lbsconsole/0/b05c7c682827710ff6e07d9637ddf9cb/0)

### 1.27 AOI面

最后更新时间:2025-04-17

AOI面，是在地图上提供一种显示样式，它能高亮突出地显示一个或者多个POI区域信息。

一个AOI面内包含这个区域的轮廓信息和相关的子点信息，比如北京大学AOI面，包括北京大学主点和各个出入口、楼宇子点信息。

#### AOI面常用的接口方法

要使用AOI面能力，腾讯地图SDK提供一套简单的接口，实现AOI的显示和隐藏，后续还会支持更多丰富的接口能力。

AoiLayer：地图POI区域面提供的主要方法有：

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| getId() | String | 获取主ID |
| location() | LatLng | 获得当前位置 |
| name() | String | 获得名称 |
| remove() | boolean | 移除区域面 true-移除成功，false-移除失败 |

#### 添加一个AOI面

通过TencentMap对象的addAoiLayer(String,AoiLayerOptions)接口，可以创建一个AOI面对象。

```java
       //通过检索能力获取POI的ID ,以北京大学为例
        String poiId = "11107399966856067949";

        //添加一个Aoi面
        mAoiLayer = mTencentMap.addAoiLayer(poiId, null, new 
        AoiLayer.OnAoiLayerLoadListener() {

            @Override
            public void onAoiLayerLoaded(boolean b, AoiLayer aoiLayer) {
                if (b) {
                    Toast.makeText(AoiLayerActivity.this, "添加[" + aoiLayer.name() + "]成功！", Toast.LENGTH_LONG).show();
                    //配置AOI面显示/隐藏子点能力，默认显示，建议在AOI面的加载完成回调中调用
                    mAoiLayer.showSubPois(false);
                } else {
                    Toast.makeText(AoiLayerActivity.this, "添加[" + aoiLayer.getId() + "]失败！", Toast.LENGTH_LONG).show();
                }
            }
        });
    
```

#### 配置显示参数

```java
AoiLayerOptions options = new AoiLayerOptions();
//显示级别的有效范围是(0-20]
options.setDisplayLevel(10, 20);
```

#### 设置AOI面子点POI的点击事件

```java
        mTencentMap.setOnMapPoiClickListener(new TencentMap.OnMapPoiClickListener() {

            @Override
            public void onClicked(MapPoi mapPoi) {
                if (mapPoi instanceof SubPoi) {
                    Toast.makeText(AoiLayerActivity.this, "SubPoi[" + mapPoi.getName() + "]被点击！", Toast.LENGTH_LONG).show();
                }
            }
        });
```

#### 移除AOI面

```java
mAoiLayer.remove();
```

##### 效果图

![](https://p.qpic.cn/lbsconsole/0/a54a518694aa2f00a2e0bad29985026a/0)

#### 常见问题

##### 设置了poiId未添加成功

目前SDK中只有一些poi有aoi面

### 1.28 蜂窝图

#### 蜂窝热力图

最后更新时间:2025-04-17

蜂窝热力图能力升级，在2D蜂窝热力图的基础上，拓展支持3D能力，采用实例化渲染技术，添加了光照效果，将热力数据分割成蜂窝网格绘制，支持百万数据量级的热力点流畅渲染。

效果

![](https://p.qpic.cn/lbsconsole/0/7893a745951fca24a16314b7a1e8bf0d/0)

#### 蜂窝热力图支持的配置

##### HoneyCombVectorOverlayProvider

| 接口 | 说明 |
| --- | --- |
| nodes(WeightedLatLng[] nodes) | 热力数据，带权值的经纬度点 |
| zIndex | 设置z轴层级 |
| size(float size) | 设置热力格子尺寸，显示时热力单元的宽度（内切圆的直径） 单位：米 |
| gap(float gap) | 设置热力格子之间的间距，边框之间的间隔 单位：米 |
| opacity(float opacity) | 设置透明度, 取值范围[0, 1] |
| visibility(boolean visibility) | 设置是否可见 |
| minZoom(int minZoom) | 设置最小显示级别 |
| maxZoom(int maxZoom) | 设置最大显示级别 |
| colors(int[] colors) | 颜色变化数组。与startPoints配合使用。注意：colors 和 startPoints两数组长度必须一致且不能为0。 |
| displayLevel | 设置修改显示Level，用于控制Overlay与POI的显示层级关系。 |
| zoomRange | 设置显示级别范围 |
| setHeightRange | 设置蜂窝高度范围 |
| setIntensityRange | 设置蜂窝热力值范围 |
| enable3D | 设置2D/3D蜂窝热力图开关 |
| setAnimateDuration | 设置动画执行时间 |

#### 添加蜂窝热力图示例

```java
// 颜色值数组
int[] colors = {
                    Color.argb(255, 0x01, 0x2C, 0x4B),
                    Color.argb(255, 0x17, 0x3E, 0x59),
                    Color.argb(255, 0x3A, 0x73, 0x78),
                    Color.argb(255, 0x98, 0xCD, 0x9A),
                    Color.argb(255, 0xF6, 0xFB, 0xB6)
            };
//颜色变化起点，需为递增数组，每个元素代表权重的一个节点(此节点为显示颜色的切换点)
double[] startPoints = {0.f, 0.1f, 0.15f, 0.3f, 0.5f};
//AggregationOverlayProvider 为聚合覆盖物提供器
AggregationOverlayProvider aggregationOverlayProvider = new HoneyCombVectorOverlayProvider()
                    .nodes(nodes.toArray(new WeightedLatLng[0]))
                    .setHeightRange(0, 4000);
//蜂窝颜色配置数组
aggregationOverlayProvider.colors(colors, startPoints);
//添加矢量图层
aggregationOverlay = mTencentMap.addVectorOverlay(aggregationOverlayProvider);
```

#### 移除图层

```java
aggregationOverlay.remove();
```

#### 注意点

displayLevel：只用到了OverlayLevel里的2个层级，分别是 OverlayLevel.OverlayLevelAboveBuildings和OverlayLevel.OverlayLevelAboveLabels（默认层级为POI之下 OverlayLevel.OverlayLevelAboveBuildings）。相同Level内的显示层级关系通过zIndex(int)来控制，zIndex越大越靠上显示。 Level优先级高于zIndex displayLevel必须为如下值之一，否则不生效

### 1.29 矢量热力图

#### 热力图

最后更新时间:2025-04-17

通过GradientVectorOverlayProvider构建，支持2D/3D能力，与通过 HeatMapTileProvider 构建的瓦片热力图不同，展示效果大幅提升，支持百万数据量级的热力点实时渲染，达到无级缩放的展示效果。

效果

![](https://p.qpic.cn/lbsconsole/0/fb644e914542f9fbb9baae6b4aa5fce2/0)

#### 热力图支持的配置

##### GradientVectorOverlayProvider

| 接口 | 说明 |
| --- | --- |
| data(java.util.List val) | 设置坐标数据 |
| displayLevel(int displayLevel) | 设置修改显示Level，用于控制Overlay与POI的显示层级关系 |
| enable3D(boolean enable3D) | 设置2D/3D标准热力图开关 |
| gradient(int[] colors, float[] startPoints) | 设置渐变颜色 |
| opacity(float opacity) | 设置透明度, 取值范围[0, 1] |
| visibility(boolean visibility) | 设置是否可见 |
| radius(int radius) | 设置辐射半径 |
| setAnimateDuration(int animateDuration) | 设置动画执行时间 |
| setIntensityRange(float minIntensity, float maxIntensity) | 设置标准热力值范围 |
| setMaxHeight(float height) | 设置最大热力高度 |
| weightedData(java.util.List val) | 设置权重坐标数据 |
| zIndex(int zIndex) | 设置z轴层级 |
| zoomRange(int minZoom, int maxZoom) | 设置显示级别范围 |

#### 热力图示例

```java
// 颜色值数组
 int[] colors = {
                    Color.argb(255, 77, 111, 255),
                    Color.argb(255, 0, 238, 227),
                    Color.argb(255, 113, 236, 80),
                    Color.argb(255, 255, 176, 0),
                    Color.argb(255, 255, 72, 0)
            };
//渐变点，取值范围 [0,1]
 float[] startPoints = {0.1f, 0.185f, 0.3571f, 0.6142f, 1f};

//渐变热力数据提供器
 GradientVectorOverlayProvider heatMapTileProvider = new GradientVectorOverlayProvider()
                    .weightedData(nodes).enable3D(true)
                    .radius(56).setMaxHeight(500).setAnimateDuration(3000);
//透明度，默认为1。 大于1时,设为1; 小于0时, 设为0
 heatMapTileProvider.opacity(0.95f);
//设置渐变颜色
 heatMapTileProvider.gradient(colors, startPoints);
//添加矢量图层
 heatTileOverlay = mTencentMap.addVectorOverlay(heatMapTileProvider);
```

#### 移除图层

```java
heatTileOverlay.remove();
```

#### 注意点

colors数组与startPoints数组配合使用。 注意：colors 和 startPoints两数组长度必须一致且不能为0。 startPoints为(0,1]之间的递增数组。

### 1.30 弧线图

#### 弧线迁徙图

最后更新时间:2025-04-17

通过ArcLineOverlayProvider构建，支持2D(贴地弧线)/3D能力，弧线样式支持渐变色，支持飞线动画，支持渲染1万量级的弧线流畅渲染。

效果

![](https://p.qpic.cn/lbsconsole/0/9d8ab2a49ecefb157005a85545432c57/0)

#### 弧线图支持的配置

##### ArcLineOverlayProvider

| 接口 | 说明 |
| --- | --- |
| animateColor(int animateColor) | 设置动画高亮颜色 |
| data(java.util.List val) | 弧线起终点数据 |
| displayLevel(int displayLevel) | 设置修改显示Level，用于控制Overlay与POI的显示层级关系 |
| enable3D(boolean enable3D) | 设置2D/3D切换开关 |
| gradient(int[] colors) | 设置弧线渐变颜色 |
| opacity(float opacity) | 设置透明度 |
| radian(float radian) | 弧线弧度 (沿起终点连线顺时针方向) |
| setAnimateDuration(int animateDuration) | 设置动画执行时间 |
| setHighlightDuration(int highlightDuration) | 设置动画高亮时间 |
| visibility(boolean visibility) | 是否可见 |
| width(float width) | 弧线宽度 |
| zIndex(int zIndex) | 设置z轴层级 |
| zoomRange(int minZoom, int maxZoom) | 设置显示级别范围 |

#### 添加弧线图示例

```java
// 颜色值数组
int[] colors = {
                    Color.argb(255, 0, 0xd4, 0xff),
                    Color.argb((int) (255 * 0.3), 0, 0xd4, 0xff),
                    Color.argb(255, 0, 0xd4, 0xff)
            };
//弧线数据提供器
ArcLineOverlayProvider options = new ArcLineOverlayProvider()
                    .data(nodes)
                    .opacity(2f)
                    .width(4)
                    .gradient(colors)
                    .setAnimateDuration(3000)
                    .setHighlightDuration(200)
                    .animateColor(Color.argb(255, 0xff, 0xff, 0xff));
//添加弧线轨迹图图层
ArcLineOverlay arcLineOverlay = mTencentMap.addArcLineOverlay(options);
mTencentMap.setPoisEnabled(false);
```

#### 移除图层

```java
arcLineOverlay.remove();
```

#### 注意点

displayLevel 默认层级为POI之下，相同Level内的显示层级关系通过zIndex(int)来控制，zIndex越大越靠上显示。 Level优先级高于zIndex displayLevel必须为OverlayLevel.OverlayLevelAboveBuildings和OverlayLevel.OverlayLevelAboveLabels值之一，否则不生效。

### 1.31 轨迹图

最后更新时间:2025-04-17

地图SDK 447版本开始支持轨迹图图层，通过TrailOverlayProvider构建，支持渐变色和轨迹动画

效果

![](https://p.qpic.cn/lbsconsole/0/24f6c7373f1f92f82c340dfa3596c61d/0)

#### 添加轨迹图

1. 地图SDK通过addVectorOverlay添加矢量图层  
    <!--CODEINLINE-->  
    //添加轨迹图层  
    mTencentMap.addVectorOverlay(trailOverlayProvider);  
    <!--/CODEINLINE-->
2. 默认图层配置  
    <!--CODEINLINE-->  
    BufferedReader br = null;  
    //添加轨迹数据到集合  
    List<TrailLatLng> startLats = new ArrayList<>();  
    try {  
    //trailDataAll.dat文件格式（39.792151 116.397607 14 ,）  
    br = new BufferedReader(new InputStreamReader(getResources().getAssets().open("trailDataAll.dat")));  
    String line = null;  
    while ((line = br.readLine()) != null) {  
    String[] oneDot = line.split(",");  
    //轨迹图单点数据类型, 包含经纬度 + 时间戳  
    TimeLatLng[] timeLatLngs = new TimeLatLng[oneDot.length];  
    int i = 0;  
    for (String timeLatLng : oneDot) {  
    String[] values = timeLatLng.split("\t");  
    LatLng latlng = new LatLng((Double.parseDouble(values[0])), (Double.parseDouble(values[1])));  
    int timeStamp = Integer.parseInt(values[2]);  
    timeLatLngs[i++] = new TimeLatLng(latlng, timeStamp);  
    }  
    //TrailLatLng轨迹图数据类型, 由TimeLatLng数组组成，输入数据需保证按时间戳增序  
    TrailLatLng tmp = new TrailLatLng(timeLatLngs);  
    startLats.add(tmp);  
    }  
    } catch (Exception e) {  
    e.printStackTrace();  
    }  
    //配置轨迹线数据  
    trailOverlayProvider = new TrailOverlayProvider().data(startLats);  
    <!--/CODEINLINE-->

#### 轨迹图配置

| 接口 | 说明 |
| --- | --- |
| isVisibility() | 获得显隐状态 |
| opacity(float opacity) | 设置透明度 |
| setAnimateStartTime(int startTime, int endTime) | 设置动画开始、结束时间区间 |
| setHighlightDuration(int highlightDuration) | 设置动画高亮时间 |
| type(TrailOverlayProvider.TrailOverlayType type) | 设置轨迹图类型 |
| width(float width) | 轨迹线宽度 |
| zoomRange(int minZoom, int maxZoom) | 设置显示级别范围 |

1. 配置轨迹线渐变颜色  
    <!--CODEINLINE-->  
    // 颜色值数组  
    int[] colors = {Color.argb((int) (255), 0xff, 0xca, 0x1f), Color.argb((int) (255 * 0.9), 0xcc, 0x18, 0x5d)};  
    //设置轨迹线渐变颜色  
    trailOverlayProvider.gradient(colors);  
    <!--/CODEINLINE-->
2. 配置轨迹线层级  
    <!--CODEINLINE-->  
    //OverlayLevelAboveRoads：在道路之上楼块之下 OverlayLevelAboveBuildings：在楼块之上POI之下 OverlayLevelAboveLabels：显示在所有POI之上  
    trailOverlayProvider.displayLevel(OverlayLevel.OverlayLevelAboveLabels);  
    <!--/CODEINLINE-->
3. 效果  
    ![](https://p.qpic.cn/lbsconsole/0/3f2ea9744e2eada07e25d9e6026c68a7/0)

#### 移除轨迹图

```java
 vectorOverlay.remove();
```

#### 注意点

gradient用法说明：实现单色线, 则colors数组为A 实现A-B的渐变线, 则colors数组传入A, B 实现A-B-C的渐变线, 其中B为轨迹线中点, 则colors数组传入A, B, C

### 1.32 散点图

最后更新时间:2025-04-17

地图SDK 447版本开始支持散点图层，散点图分为点散点和贴图散点，支持2D/3D能力

效果

![](https://p.qpic.cn/lbsconsole/0/95126bfab4d43f08c4d19b1843a1ca5d/0)

#### 添加散点图

散点图有两种类型：

- DotScatterPlotOverlayProvider - 点散点图层数据配置类
- BitmapScatterPlotOverlayProvider - 贴图散点图层数据配置类

1. DotScatterPlotOverlayProvider配置点散点  
    <!--CODEINLINE-->  
    //添加点散点图层  
    mTencentMap.addVectorOverlay(dotScatterPlotOverlayProvider);  
    <!--/CODEINLINE-->
2. 默认图层配置  
    <!--CODEINLINE-->  
    //添加点散点数据到集合  
    ArrayList<ScatterLatLng> nodes = new ArrayList<ScatterLatLng>();  
    //读取聚合数据文件  
    br = new BufferedReader(new InputStreamReader(getResources().getAssets().open("rainwater.dat")));  
    String line = null;  
    while ((line = br.readLine()) != null) {  
    String[] lines = line.split(",");  
    if (lines.length == 3) {  
    LatLng latLng = new LatLng((Double.parseDouble(lines[0])), (Double.parseDouble(lines[1])));  
    double value = Double.parseDouble(lines[2]);  
    if (value == 0) {  
    //添加经纬度和权重值  
    nodes.add(new ScatterLatLng(new LatLng(latLng.latitude, latLng.longitude), 0));  
    } else if (value > 0) {  
    //添加经纬度和权重值  
    nodes.add(new ScatterLatLng(new LatLng(latLng.latitude, latLng.longitude), 1));  
    }  
    }  
    }  
    //配置点散点数据  
    dotScatterPlotOverlayProvider = new DotScatterPlotOverlayProvider().data(nodes);  
    <!--/CODEINLINE-->

#### 点散点配置

| 接口 | 说明 |
| --- | --- |
| enable3D(boolean draw3D) | 是否绘制3D效果 |
| opacity(float opacity) | 设置透明度 |
| radius(int radius) | 散点宽度 |
| visibility(boolean visibility) | 是否可见 |
| zIndex(int zIndex) | 设置z轴层级 |
| zoomRange(int minZoom, int maxZoom) | 设置显示级别范围 |

1. 设置散点颜色  
    <!--CODEINLINE-->  
    // 颜色值数组  
    int[] colors = {Color.argb(255, 0, 0xd4, 0xff), Color.argb((int) (255 * 0.3), 0, 0xd4, 0xff), Color.argb(255, 0, 0xd4, 0xff)};  
    dotScatterPlotOverlayProvider.colors(colors);  
    <!--/CODEINLINE-->
2. 配置散点层级  
    <!--CODEINLINE-->  
    //OverlayLevelAboveRoads：在道路之上楼块之下 OverlayLevelAboveBuildings：在楼块之上POI之下 OverlayLevelAboveLabels：显示在所有POI之上  
    dotScatterPlotOverlayProvider.displayLevel(OverlayLevel.OverlayLevelAboveRoads);  
    <!--/CODEINLINE-->
3. 配置散点动画  
    <!--CODEINLINE-->  
    //开启动画辐射效果，默认关闭  
    dotScatterPlotOverlayProvider.animate(true);  
    <!--/CODEINLINE-->
4. 效果  
    ![](https://p.qpic.cn/lbsconsole/0/387fdd829e3da2901514451dd334a659/0)

#### 贴图散点配置

1. 通过Bitmap设置贴图散点图  
    <!--CODEINLINE-->  
    //设置散点BitmapDescriptor数组  
    BitmapDescriptor[] bitmaps = {  
    BitmapDescriptorFactory.fromAsset("21.jpg"),  
    BitmapDescriptorFactory.fromAsset("22.jpg"),  
    BitmapDescriptorFactory.fromAsset("23.jpg"),  
    BitmapDescriptorFactory.fromAsset("24.jpg"),  
    BitmapDescriptorFactory.fromAsset("25.jpg"),  
    BitmapDescriptorFactory.fromAsset("26.jpg"),  
    };  
    //配置贴图散点数据  
    provider = new BitmapScatterPlotOverlayProvider().data(nodes).bitmaps(bitmaps).opacity(2f);  
    //散点贴图长宽(单位: 像素 大于0)  
    provider.scale(30, 30)  
    <!--/CODEINLINE-->
2. 效果  
    ![](https://p.qpic.cn/lbsconsole/0/8c7247250f778f447c40b5678ad2fba5/0)

#### 移除散点图

```java
 vectorOverlay.remove();
```

#### 注意点

1.bitmaps：BitmapDescriptor数组不为空且不支持动态修改

2.散点图指定type而未指定颜色，将会使用默认颜色，默认颜色对应分别为黄色、红色、紫色

3.权重值type超出了colors元素的索引最大值，则会不显示

### 1.33 gltf三维模型

最后更新时间:2025-03-13

腾讯地图SDK4.5.7版本开始，将支持gltf格式三维模型，不同于OpenGL绘制，gltf格式三维模型不需要像OpenGL设置渲染逻辑，只需要提供3D模型数据，更易于开发者使用。

#### gltf三维模型配置

##### GLModelOverlayProvider

| 接口 | 说明 |
| --- | --- |
| modelFilePath(java.lang.String modelFilePath) | 设置模型文件的路径 |
| position(LatLng position) | 设置模型的原点经纬度坐标 |
| coordType(GLModelOverlayProvider.CoordType type) | 模型的坐标类型，影响 Bounds 的取值 |
| pixelBounds(int width, int height) | 设置模型的像素范围边界 (只在CoordType为PixelType时生效, 基于position为中心点的屏幕像素范围) |
| displayLevel(int displayLevel) | 设置修改显示Level，用于控制Overlay与POI的显示层级关系。 |

#### 绘制三维模型示例

```java
    //3D gltf格式文件
    String file = "BrainStem.gltf";
    String SKELETON_PATH = "gltf/gltf-BrainStem";
    //获取文件路径
    mResourcePath = getExternalFilesDir(null).getAbsolutePath() + File.separator + SKELETON_PATH;
    //配置图层相关参数，更加详细的参数可阅读参考手册
    GLModelOverlayProvider provider = new GLModelOverlayProvider(
                mResourcePath + File.separator + file,
                new LatLng(39.987336, 116.370171));
     //添加矢量图层
     vectorOverlay = tencentMap.addVectorOverlay(provider);
```

#### 配置三维模型参数

```java
    //设置模型的像素范围边界 (只在CoordType为PixelType时生效, 基于position为中心点的屏幕像素范围)
    provider.coordType(PixelType);
    provider.pixelBounds(800,2000);
    //设置模型绕x轴、y轴、z轴的旋转角度
    provider.rotationX(90);
    provider.rotationY(0);
    provider.rotationZ(0);
     /**
     * 和其他覆盖物相同三维模型图也可控制图层的Level和zIndex，
     * 可通过 GLModelOverlayProvider的displayLevel和zIndex进行设置，
     * displayLevel - 默认层级为POI之下 OverlayLevel.OverlayLevelAboveBuildings，
     * 相同Level内的显示层级关系通过zIndex来控制，zIndex越大越靠上显示。
     */
     provider.displayLevel(OverlayLevel.OverlayLevelAboveLabels);
     provider.zIndex(1);   
     /**
     * 三维模型从4.5.8版本开始支持动画播放 ，可通过playSkeletonAnimation开启骨骼动画，对应参数如下：
     * index：动画索引，表示要播放哪一个骨骼动画。如果你的 3D 模型有多个动画，这个参数可以用来选择其中的一个。通常，动画的索引是根据它们在 3D 模型文件中出现的顺序来确定的，第一个动画的索引为 0，第二个动画的索引为 1，以此类推
     * speed：播放速度，表示动画播放的快慢。这个参数的值越大，动画播放得越快；反之，动画播放得越慢。如果这个参数的值为 1，表示按照正常速度播放动画
     * autoRepeat：自动重复标志，表示动画是否应该在播放结束后自动重新开始
     */
     vectorOverlay.playSkeletonAnimation(0, 1, true);
     //停止骨骼动画
     vectorOverlay.stopSkeletonAnimation(); 
 
```

#### 模型跟随地图缩放

1.使用地理类型(GLModelOverlayProvider.CoordType.GeoGraphicType)模型的缩放比例（scale）

```java
    provider.coordType(GeoGraphicType);
    provider.scale(80);
```

2.使用Pixel类型（GLModelOverlayProvider.CoordType.PixelType），不同缩放级别下设置pixelBounds

```java
    provider.coordType(PixelType);
   //可以在不同缩放级别下设置不同的模型的像素范围边界 
    provider.pixelBounds(400, 1200)
```

#### 模型平滑移动

平移动画可以通过GeneralTranslateAnimator实现也可以通过GLModelOverlay.setPosition设置模型位置，用户自己实现平移方式

1.创建模型平移动画

```java
        animator = new GeneralTranslateAnimator.Builder(vectorOverlay, 2000,latLngs)
                          .rotateEnabled(true)
                          .initRotate(180)
                          .modelType(GeneralTranslateAnimator.ModelType.MODEL_OVERLAY)
                          .build();
```

2.开启动画

```java
        animator.startAnimation();
```

3.取消动画

```java
        //被应用动画的对象停止在当前状态
        animator.cancelAnimation();
```

4.结束动画

```java
        //被应用动画的对象状态直接跳到动画终点状态
        animator.endAnimation();
```

#### 注意点

1. 如果想对三维模型做其他方式的调用，建议在模型动画加载完成（setVectorOverlayLoadedListener）的回调里做操作
2. pixelBounds支持在像素空间放置模型（与地理空间互斥），只在CoordType为PixelType时生效

### 1.34 GroundOverlay

最后更新时间:2025-04-17

GroundOverlay 是固定在地图上的一张图片，它会跟随地图的缩放而缩放。

目前腾讯地图 SDK 提供两种方式设置 GroundOverlay 的位置：

- 使用 LatLngBounds 设置放置图片的经纬度区域
- 使用 LatLng 设置图片的锚点的经纬度，默认我们把图片的锚点放在图片的中心，即 (0.5, 0.5), 用户可以通过 `GroundOverlayOptions.zoom(float zoom)` 设置图片原比例展示的地图级别，sdk 默认是 18 级展示原图尺寸  
    
#### GroundOverlay 支持的配置

| 接口 | 说明 |
| --- | --- |
| bitmap(BitmapDescriptor bitmapDescriptor) | 设置图片 |
| latLngBounds(LatLngBounds latLngBounds) | 设置图片展示的经纬度范围，与 `position(LatLng)` 互斥,如果用户同时调用 `position(LatLng)` 和 `latLngBounds(LatLngBounds)` , sdk 会使用 `latLngBounds(LatLngBounds)` 的值 |
| position(LatLng position) | 设置图片的位置，默认锚点为图片中心点 |
| zoom(float zoom) | 设置图片不缩放展示的地图级别，默认 18 级，只有 `position(LatLng)` 设置后才会生效 |
| anchor(float anchorU, float anchorV) | 设置图片的锚点, 只有 `position(LatLng)` 设置后才会生效 |
| alpha(float alpha) | 设置 overlay 的透明度 |
| visible(boolean visible) | 设置是否可见 |
| zIndex(int ZIndex) | 展示层级，GroundOverlay 之间的压盖关系 |

level(int level) ｜ 设置Marker的显示Level，level用于控制Marker与楼块，道路，POI的显示层级关系。默认为 `OverlayLevel.OverlayLevelAboveBuildings` ，相同Level内的显示层级关系通过 `zIndex(int)` 来控制，zIndex越大越靠上显示。Level优先级高于 zIndex。

#### 添加 GroundOverlay 示例

```java
    LatLngBounds lb = new LatLngBounds(
                             new LatLng(40.045226, 116.280069),
                             new LatLng(40.038918, 116.271873));
    groundOverlayOptions = new GroundOverlayOptions()
                        .bitmap(BitmapDescriptorFactory
                        .fromAsset("groundoverlay.jpg"))
                        .latLngBounds(lb)
                        .alpha(10);
    groundOverlay = mTencentMap.addGroundOverlay(groundOverlayOptions);
```

在 `TencentMap.addGroundOverlay(GroundOverlayOptions options)` 添加 GroundOverlay 后，可以通过返回的 GroundOverlay 实例修改它的位置、图片或在地图上移除这个 GroundOverlay。

#### 移除GroundOverlay示例

```
    if (groundOverlay != null) {
        groundOverlay.remove();
        groundOverlay = null;
    }
```

##### 效果图

![](https://p.qpic.cn/lbsconsole/0/77b7158192ba2591eb79f78b5f5e19dd/0)

### 1.35 显示定位

#### 定位点

最后更新时间:2025-04-17

地图 SDK 提供了定位点控件，帮助开发者方便地实现地图上的定位点绘制需求。

#### 展示定位点

再打开定位点展示开关前，用户必须配置为地图设置定位源（LocationSource），定位源的作用就是为定位点提供要放置的位置。作为地图 SDK 的一个接口类，用户应实现这个接口，这个类中提供了以下功能：

| 接口 | 功能 |
| --- | --- |
| activate( LocationSource.OnLocationChangedListener var1) | 当用户开启展示定位点时，SDK 会回调这个方法，并将 SDK 内部的位置监听器返回给用户，用户可以通过这个位置监听器设置定位点的坐标、精度等位置信息 |
| deactivate() | 当用户关闭定位点展示时会回调这个方法，用户应在此时销毁监听位置时申请的所有资源 |

下面我们使用腾讯定位 SDK 作为定位源演示定位点的展示功能。

**1、配置腾讯定位SDK**

```java
Location location = new Location(“LongPressLocationProvider”);
/**
* 定位的一些初始化设置
*/
private void initLocation(){
    //用于访问腾讯定位服务的类, 周期性向客户端提供位置更新
    locationManager = TencentLocationManager.getInstance(this);
    //创建定位请求
    locationRequest = TencentLocationRequest.create();
    //设置定位周期（位置监听器回调周期）为3s
    locationRequest.setInterval(3000);
}

/**
* 腾讯定位SDK位置变化回调
*/
@Override
public void onLocationChanged(TencentLocation tencentLocation, int i, String s) {
    //其中 locationChangeListener 为 LocationSource.active 返回给用户的位置监听器
    //用户通过这个监听器就可以设置地图的定位点位置
    if(i == TencentLocation.ERROR_OK && locationChangedListener != null){
        //设置经纬度
        location.setLatitude(tencentLocation.getLatitude());
        location.setLongitude(tencentLocation.getLongitude());
        //设置精度，这个值会被设置为定位点上表示精度的圆形半径
        location.setAccuracy(tencentLocation.getAccuracy());
        //设置定位标的旋转角度，注意 tencentLocation.getBearing() 只有在 gps 时才有可能获取
        //location.setBearing((float) tencentLocation.getBearing());
        //设置定位标的旋转角度，注意 tencentLocation.getDirection() 返回的方向，仅来自传感器方向，如果是gps，则直接获取gps方向
        location.setBearing((float) tencentLocation.getDirection());
        //将位置信息返回给地图
        locationChangedListener.onLocationChanged(location);
    }
}
```

**2、实现LocationSource**

```java
@Override
public void activate(OnLocationChangedListener onLocationChangedListener) {
    //这里我们将地图返回的位置监听保存为当前 Activity 的成员变量
    locationChangedListener = onLocationChangedListener;
    //开启定位
    int err = locationManager.requestLocationUpdates(
        locationRequest, this, Looper.myLooper());
    switch (err) {
        case 1:
            Toast.makeText(this, "设备缺少使用腾讯定位服务需要的基本条件", Toast.LENGTH_SHORT).show();
            break; 
        case 2:
            Toast.makeText(this, "manifest 中配置的 key 不正确", Toast.LENGTH_SHORT).show();
            break;
        case 3:
            Toast.makeText(this, "自动加载libtencentloc.so失败", Toast.LENGTH_SHORT).show();
            break;
        default:
            break;
    }
}

@Override
public void deactivate() {
    //当不需要展示定位点时，需要停止定位并释放相关资源
    locationManager.removeUpdates(this);
    locationManager = null;
    locationRequest = null;
    locationChangedListener=null;
 }
```

**3、设置定位源并打开位置显示开关**

```java
//地图上设置定位数据源
tencentMap.setLocationSource(this);
//设置当前位置可见
tencentMap.setMyLocationEnabled(true);
```

#### 修改定位点样式

通常开发者希望展示自己的定位点样式以满足自己 APP 的整体设计，我们的地图 SDK 通过 `MyLocationStyle` 这个类提供了定制化定位点样式的能力，下面列出了部分定制化能力，更多内容请参考[接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/com/tencent/tencentmap/mapsdk/maps/model/MyLocationStyle.html)

| 接口 | 功能 |
| --- | --- |
| anchor(float u, float v) | 定位图标的锚点位置，默认为 (0.5f, 0.5f) |
| icon(BitmapDescriptor myLocationIcon) | 定位点的图标 |
| fillColor(int fillColor) | 以圆形表示的定位精度的填充颜色 |
| strokeColor(int strokeColor) | 以圆形表示的定位精度的描边颜色 |
| strokeWidth(int strokeWidth) | 以圆形表示的定位精度的描边宽度 |

#### 定位点模式

在地图的各种应用场景中，用户对定位点展示时也希望地图能跟随定位点旋转、移动等多种行为。在腾讯地图 SDK 中开发者可以通过 MyLocationStyle.myLocationType(int myLocationType) 接口设置定位点展示时地图的行为模式：

| 模式 | 说明 |
| --- | --- |
| LOCATION_TYPE_FOLLOW_NO_CENTER | 连续定位，但不会移动到地图中心点，并且会跟随设备移动 |
| LOCATION_TYPE_LOCATION_ROTATE | 连续定位，且将视角移动到地图中心，定位点依照设备方向旋转，并且会跟随设备移动,默认是此种类型 |
| LOCATION_TYPE_LOCATION_ROTATE_NO_CENTER | 连续定位，但不会移动到地图中心点，定位点依照设备方向旋转，并且跟随设备移动 |
| LOCATION_TYPE_MAP_ROTATE_NO_CENTER | 连续定位，但不会移动到地图中心点，地图依照设备方向旋转，并且会跟随设备移动 |

#### 内置定位标点击回调监听

```java
//SDK版本4.3.5新增内置定位标点击回调监听
        tencentMap.setMyLocationClickListener(new TencentMap.OnMyLocationClickListener() {
            @Override
            public boolean onMyLocationClicked(LatLng latLng) {
                Toast.makeText(LocationLayerActivity.this, "内置定位标点击回调", Toast.LENGTH_SHORT).show();
                return true;
            }
        });
```

##### 效果图

![](https://p.qpic.cn/lbsconsole/0/d89e84653e8ab0a49ed21b68ab8ab593/0)

#### 注意事项

请注意，地图 SDK 只提供地图的展示效果，定位能力需要接入 [定位SDK](https://lbs.qq.com/geo/index.html)

定位蓝点层级是最高的，如果使用定位蓝点的同时设置了图层会被蓝点压盖，此时可以通过定位结果拿到旋转角度传给marker的rotation替代蓝点功能

### 1.36 检索功能概述

最后更新时间:2025-03-13

地图 SDK 提供的检索能力依托于腾讯地图开放平台提供的 WebService API，所有的检索接口都有[配额限制](https://lbs.qq.com/quotaImprove)，如果您希望更大的配额，请注册腾讯地图开发者并付费购买所需的配额。在使用检索功能前，请先阅读 [WebService API](https://lbs.qq.com/webservice_v1/index.html) 入门指南。

#### 接入步骤

1. 在[腾讯地图控制台](https://lbs.qq.com/dev/console/user/info)的Key管理页面，进入想要开启检索功能的Key设置页面，并勾选WebServiceAPI功能：  
    ![](https://p.qpic.cn/lbsconsole/0/3a3670111ddbeb8c3c695110dda8e3b0/0)

2. 通过TencentMapOptions 添加apiKey  
    <!--CODEINLINE-->  
    TencentMapOptions mTencentMapOptions = new TencentMapOptions();  
    mTencentMapOptions.setMapKey("apiKey");  
    <!--/CODEINLINE-->

3. 生成secretKey  
    ![](https://p.qpic.cn/lbsconsole/0/9de4107eefd6af75056e8fd03fe6cb39/0)

#### 签名校验

构造自带key和sk的检索服务

```ObjC
//平台生成的secretKey设置到TencentSearch参数内进行校验
TencentSearch(android.content.Context context, java.lang.String apiKey, java.lang.String secretKey)
```

#### 注意点

1. 地图SDK的检索功能是对WebServiceAPI服务能力的封装，目前SDK暂时不支持WebServiceAPI服务的授权ip，想要正常使用可勾选域名白名单或签名校验，但白名单输入框需留空。如果需要使用签名校验功能，请根据上述教程来配置。
2. 如若返回的错误码在SDK文档中没有包含，可以参考WebServiceAPI文档中对应的内容，如地点搜索：[https://lbs.qq.com/service/webService/webServiceGuide/webServiceSearch](https://lbs.qq.com/service/webService/webServiceGuide/webServiceSearch) 。

### 1.37 地点搜索

最后更新时间:2025-03-13

地点搜索 `tencentSearch.search(SearchParam object, HttpResponseListener listener)` 接口，封装了腾讯地图 WebService API 的地点搜索功能，更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-search.html)。这里对 SDK 提供的地点搜索接口做简要描述。

#### 请求参数概览

| 接口名 | 功能 |
| --- | --- |
| SearchParam(String keyword, SearchParam.Boundary boundary) | 创建搜索参数 <br>1. 创建地点搜索必须传入地点名称 `keyword`，且不允许为空字符串 <br>2. 用户可以构造 `SearchParam.Rectangle` 矩形区域、`SearchParam.Nearby` 圆形区域、`SearchParam.Region` 指定地区共三种方式构建搜索区域，关于这几个类的更多用法请查阅[接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html) |
| boundary(SearchParam.Boundary boundary) | 搜索区域 |
| filter(String… values) | 筛选条件，具体语法同 WebService API [接口描述](https://lbs.qq.com/webservice_v1/guide-search.html#filter_detail) |
| keyword(String keyword) | POI搜索关键字，用于全文检索字段 |
| orderby(boolean asce) | 设置排序方式，排序返回结果的配置仅支持 `SearchParam.Nearby` 圆形区域的地点检索 |
| pageIndex(int page_index) | 第x页，默认第1页。在检索返回时，如果查询成功，会同时返回相关地点的总个数，用户可以据此调用 `pageIndex(int page_index)` 和 `pageSize(int pagesize)` 实现翻页的效果。 |
| pageSize(int pagesize) | 每页条目数，最大限制为20条 |
| subPois(boolean isNeeded) | 是否返回子地点, 如大厦停车场、出入口等 |
| subTitleFormat(boolean isShort) | 是否返回子地点简称 |
| getCategoryCode(boolean isNeeded) | 是否返回分类代码 |

#### 返回结果

`tencentSearch.search(SearchParam object, HttpResponseListener listener)` 获取的检索结果由参数 `listener` 异步返回。当 `HttpResponseListener.onSuccess` 正常返回时，应将 `BaseObject` 强转为 `SearchResultObject` 进行解析，包含的数据请参考 [接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html), 当 `HttpResponseListener.onFailure` 返回时，请用户根据的状态码和错误信息检查自己的参数输入：

| 状态码 | 错误信息 |
| --- | --- |
| -1 | AndroidManifest 中找不到腾讯地图的开发者密钥 |
| 310 | 请求参数信息有误 |
| 311 | Key格式错误 |
| 306 | 请求有护持信息请检查字符串 |
| 110 | 请求来源未被授权 |

#### 调用示例

```java
/**
 * poi检索
 */
protected void searchPoi() {
    TencentSearch tencentSearch = new TencentSearch(this);
    String keyWord = etSearch.getText().toString().trim();
    //城市搜索
    SearchParam.Region region = new SearchParam
            //设置搜索城市
            .Region("北京")
            //设置搜索范围不扩大
            .autoExtend(false);

    //构建地点检索
    SearchParam searchParam = new SearchParam(keyWord, region);
    tencentSearch.search(searchParam, new HttpResponseListener<BaseObject>() {

        @Override
        public void onFailure(int arg0, String arg2,
                              Throwable arg3) {
            Toast.makeText(getApplicationContext(), arg2, Toast.LENGTH_LONG).show();
        }

        @Override
        public void onSuccess(int arg0, BaseObject arg1) {
            if (arg1 == null) {
                return;
            }
            SearchResultObject obj = (SearchResultObject) arg1;
            if(obj.data == null){
                return;
            }
            // 将地图中心坐标移动到检索到的第一个地点
            // tencentMap是通过MapView对象调用getMap()方法获得
            tencentMap.moveCamera(CameraUpdateFactory
                    .newCameraPosition(
                            new CameraPosition(obj.data.get(0).latLng,
                                    //设置缩放级别到 15 级
                                    15f,
                                    0,
                                    0)));
            // 将其他检索到的地点在地图上用 marker 标出来
            for(SearchResultObject.SearchResultData data : obj.data){
                Log.v("SearchDemo","title:"+data.title + ";" + data.address);
                tencentMap.addMarker(new MarkerOptions()
                        //标注的位置
                        .position(data.latLng)
                        //标注的InfoWindow的标题
                        .title(data.title)
                        //标注的InfoWindow的内容
                        .snippet(data.address)
                );

            }
        }
    });
}
```

#### 注意点

1. 如果当前城市为省直辖县级区划，city字段会返回为空，由district字段返回。省直辖县级区划adcode第3和第4位分别为9、0。
2. pageSize目前最大支持20，超出20不再召回数据，设置50会出现异常，错误码113,原因内部接口未开放。

### 1.38 周边推荐

最后更新时间:2025-03-13

只需设置检索所需的中心点及半径，即可搜索获取周边高热度地点，
一般用于发送位置、门店签到等场景，自动为用户提供备选地点列表。

#### 周边推荐配置

##### ExploreParam：

| 方法名 | 说明 |
| --- | --- |
| boundary(SearchParam.Boundary boundary) | 搜索地理范围 |
| addressFormat(boolean isShort) | 是否返回短地址 返回不包含省市区的短地址 |
| checkParams() | 检查参数输入是否正确 |
| filter(java.lang.String… values) | 筛选条件 |
| orderby(boolean asce) | 设置排序方式 |
| pageIndex(int page_index) | 第x页，默认第1页 |
| pageSize(int pagesize) | 每页条目数，最大限制为20条 |
| policy(ExploreParam.Policy policy) | 搜索策略 |

1. 创建周边推荐参数：

```java
    //周边搜索（圆形范围）：boundary=nearby(lat,lng(中心坐标),radius(半径/米)[, auto_extend])
    ExploreParam.Nearby nearBy = new ExploreParam.Nearby(latLng, 5000);

    //创建创建explore参数请求
    ExploreParam exploreParam = new ExploreParam(nearBy);
    //周边推荐模式  1.DEFAULT：默认 地点签到场景，针对用户签到的热门 地点进行优先排序    2.SHARE_LOCATION：位置共享场景
    exploreParam.policy(ExploreParam.Policy.DEFAULT);
```

2. 发起检索

```java
       //创建TencentSearch 
       TencentSearch tencentSearch = new TencentSearch(this);
      //周边推荐(Explore接口)数据请求
       tencentSearch.explore(searchParam, new HttpResponseListener<ExploreResultObject>() {
            @Override
            public void onFailure(int arg0, String arg2,
                                  Throwable arg3) {
                Log.v("SearchDemo", "onFailure"+arg0);
            }

            @Override
            public void onSuccess(int arg0, ExploreResultObject obj) {
                if (obj == null) {
                    return;
                }
                if (obj.data == null) {
                    return;
                }    
               //获取周边推荐数据
                for (ExploreResultObject.SearchResultData data : obj.data) {
                    Log.v("SearchDemo", "title:" + data.title + ";" + data.address);
                    // tencentMap是通过MapView对象调用getMap()方法获得
                    tencentMap.addMarker(new MarkerOptions()
                            .position(data.latLng)  //标注的位置
                            .title(data.title)     //标注的InfoWindow的标题
                            .snippet(data.address) //标注的InfoWindow的内容
                    );

                }
            }
        });
```

#### 注意点

1. orderby是否按照距离升序排列
2. filter取值范围可参考：[http://lbs.qq.com/webservice_v1/guide-appendix.html](http://lbs.qq.com/webservice_v1/guide-appendix.html)

### 1.39 ID查询

最后更新时间:2025-03-13

通过地图POI唯一标识ID进行查询地点信息。

#### ID查询配置

##### SearchIDParam：

| 方法名 | 说明 |
| --- | --- |
| searchIds(java.lang.String… values) | 设置检索的poiid |
| checkParams() | 检查参数输入是否正确 |
| buildParameters() | 构造参数 |

1. 创建ID查询参数：

```java
       SearchIDParam searchIDParam = new SearchIDParam();
       //设置检索的poiid
       searchIDParam.searchIds(s);
```

2. 发起检索

```java
       //创建TencentSearch 
       TencentSearch tencentSearch = new TencentSearch(this);
       Marker marker = null;
       //ID查询(detail接口)数据请求
       tencentSearch.detail(searchIDParam, new HttpResponseListener<SearchDetailResultObject>() {

            @Override
            public void onFailure(int arg0, String arg2, Throwable arg3) {
                Toast.makeText(getApplicationContext(), arg2, Toast.LENGTH_LONG).show();
            }

            @Override
            public void onSuccess(int arg0, SearchDetailResultObject obj) {
                if (obj.data.size() > 0) {
                    CameraPosition cameraPosition = new CameraPosition(obj.data.get(0).latLng, 15f, 0, 0);
                    // tencentMap是通过MapView对象调用getMap()方法获得
                    tencentMap.moveCamera(CameraUpdateFactory.newCameraPosition(cameraPosition));
                    for (SearchResultObject.SearchResultData data : obj.data) {
                        if (marker != null) {
                            marker.remove();
                            marker = null;
                        }
                        marker = tencentMap.addMarker(new MarkerOptions()
                                .position(data.latLng)  //标注的位置
                                .title(data.title)     //标注的InfoWindow的标题
                                .snippet(data.address) //标注的InfoWindow的内容
                        );
                    }
                    if (marker.getTitle() != null) {
                        Toast.makeText(getApplicationContext(), "查询成功您当前在：" + marker.getTitle(), Toast.LENGTH_LONG).show();
                    }
                } else {
                    if (marker != null) {
                        marker.remove();
                        marker = null;
                    }
                    Toast.makeText(getApplicationContext(), "请检查ID是否正确", Toast.LENGTH_LONG).show();
                }
            }
        });
```

#### 注意点

1. searchIds腾讯地图POI（地点）唯一标识，支持多poiid检索，最大支持10个

### 1.40 关键词输入提示

#### 关键字提示

最后更新时间:2025-03-13

关键字提示 `TencentSearch.suggestion(SuggestionParam object, HttpResponseListener listener)` 接口，封装了腾讯地图 WebService API 的关键字提示功能，更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-suggestion.html)。这里对 SDK 提供的关键字提示接口做简要描述。

#### 请求参数概览

| 接口名 | 功能 |
| --- | --- |
| SuggestionParam(String keyword, String region) | 创建关键字提示参数 |
| region(String region) | 城市名称，不允许为空字符串 |
| regionFix(boolean enable) | `false` - [默认]当前城市无结果时，自动扩大范围到全国匹配;<br>`true` - 固定在当前城市 |
| addressFormat(SuggestionParam.AddressFormat format) | 可选值： SuggestionParam.AddressFormat.SHORT 返回“不带行政区划的”短地址 |
| filter(String… values) | 筛选条件，具体语法同 WebService API [接口描述](https://lbs.qq.com/webservice_v1/guide-appendix.html) |
| getSubPois(boolean enable) | 是否返回子地点，如大厦停车场、出入口等取值：<br>`false` - [默认]不返回<br>`true` - 返回 |
| keyword(String keyword) | 关键字 |
| location(LatLng location) | 查询范围中心点坐标，传入后，若用户搜索关键词为类别词（如酒店、餐馆时），与此坐标距离近的地点将靠前显示 |
| pageIndex(int page_index) | 第x页，默认第1页。在检索返回时，如果查询成功，会同时返回相关地点的总个数，用户可以据此调用 `pageIndex(int page_index)` 和 `pageSize(int pagesize)` 实现翻页的效果。 |
| pageSize(int pagesize) | 每页条目数，最大限制为20条。 |
| policy(SuggestionParam.Policy policy) | 检索策略，目前支持： <br>1. policy=SuggestionParam.Policy.DEF 默认，常规策略<br>2. policy=SuggestionParam.Policy.O2O 本策略主要用于收货地址、上门服务地址的填写， 提高了小区类、商务楼宇、大学等分类的排序，过滤行政区、 道路等分类（如海淀大街、朝阳区等），排序策略引入真实用户对输入提示的点击热度， 使之更为符合此类应用场景，体验更为舒适 <br>3. policy=SuggestionParam.Policy.TRIP_START 出行场景（网约车） – 起点查询<br>4. policy=SuggestionParam.Policy.TRIP_END 出行场景（网约车） – 终点查询 |

#### 返回结果

`TencentSearch.suggestion(SuggestionParam object, HttpResponseListener listener)` 获取的检索结果由参数 `listener` 异步返回。当 `HttpResponseListener.onSuccess` 正常返回时，应将 `BaseObject` 强转为 `SuggestionResultObject` 进行解析，包含的数据请参考 [接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html), 当 `HttpResponseListener.onFailure` 返回时，请用户根据的状态码和错误信息检查自己的参数输入：

| 状态码 | 错误信息 |
| --- | --- |
| -1 | AndroidManifest 中找不到腾讯地图的开发者密钥 |
| 310 | 请求参数信息有误 |
| 311 | Key格式错误 |
| 306 | 请求有护持信息请检查字符串 |
| 110 | 请求来源未被授权 |

#### 调用示例

```java
    /**
     * 关键字提示
     * @param keyword
     */
    protected void suggestion(String keyword) {
        if (keyword.trim().length() == 0) {
            return;
        }
        TencentSearch tencentSearch = new TencentSearch(this);
        SuggestionParam suggestionParam = new SuggestionParam(keyword, "北京");
        //suggestion也提供了filter()方法和region方法
        //具体说明见文档，或者官网的webservice对应接口
        tencentSearch.suggestion(suggestionParam, new HttpResponseListener<BaseObject>() {

            @Override
            public void onSuccess(int arg0, BaseObject arg1) {
                if (arg1 == null) {
                    return;
                }
                Log.e("test", "suggestion:" + arg0);
            }

            @Override
            public void onFailure(int arg0, String arg1, Throwable arg2) {
                Log.e("test", "error code:" + arg0 + ", msg:" + arg1);
            }
        });
    }
```

#### 使用建议

通常这个接口用于帮助用户快捷输入要查找的地点，用户通过输入框输入时应设置查询间隔，避免因用户未完整输入文字触发频繁查询带来并发配额的限制问题。

### 1.41 行政区划

最后更新时间:2025-04-17

我们提供了三个行政区划相关查询接口，封装了腾讯地图 WebService API 的行政区划查询功能，更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-region.html)。这里对 SDK 提供的行政区划查询接口做简要描述。

| 接口名 | 功能 |
| --- | --- |
| getDistrictList(HttpResponseListener listener) | 获取全部行政区划数据 |
| getDistrictChildren(DistrictChildrenParam object, HttpResponseListener listener) | 获取指定行政区划的子级行政区划 |
| getDistrictSearch(DistrictSearchParam object, HttpResponseListener listener) | 根据关键词搜索行政区划 |

#### 请求参数概览

**1.** getDistrictList(HttpResponseListener listener)

查询成功后，`listener` 返回所有的行政区划数据

**2.** getDistrictChildren(DistrictChildrenParam object, HttpResponseListener listener)

| 接口名 | 功能 |
| --- | --- |
| DistrictChildrenParam() | 构造请求参数 |
| id(int id) | 父级行政区划 ID，缺省时则返回最顶级行政区划, 行政区划 ID 可以使用 `getDistrictList` 获取 |

**3.** getDistrictSearch(DistrictSearchParam object, HttpResponseListener listener)

| 接口名 | 功能 |
| --- | --- |
| DistrictSearchParam(String keyword) | 构造请求参数，并设置 询关键字 |
| keyword(String keyword) | 设置行政区划查询关键字 |

#### 返回结果

行政区划查询获取的检索结果由参数 `listener` 异步返回。当 `HttpResponseListener.onSuccess` 正常返回时，应将 `BaseObject` 强转为 `DistrictResultObject` 进行解析，包含的数据请参考 [接口文档](https://mapapi.qq.com/sdk/map/android/6_3_0/javadoc/index.html), 当 `HttpResponseListener.onFailure` 返回时，请用户根据的状态码和错误信息检查自己的参数输入：

| 状态码 | 错误信息 |
| --- | --- |
| -1 | AndroidManifest 中找不到腾讯地图的开发者密钥 |
| 310 | 请求参数信息有误 |
| 311 | Key格式错误 |
| 306 | 请求有护持信息请检查字符串 |
| 110 | 请求来源未被授权 |

#### 调用示例

```java
/**
 * 获取行政区划
 */
protected void getDistrict(int pDistrict) {
    TencentSearch tencentSearch = new TencentSearch(this);
    DistrictChildrenParam districtChildrenParam = new DistrictChildrenParam();
    // 如果不设置id，则获取全部数据
    districtChildrenParam.id(pDistrict);
    tencentSearch.getDistrictChildren(districtChildrenParam, new HttpResponseListener<BaseObject>() {

        @Override
        public void onSuccess(int arg0, BaseObject arg1) {
            // TODO Auto-generated method stub
            if (arg1 == null) {
                return;
            }
            DistrictResultObject obj = (DistrictResultObject) arg1;
            List<DistrictResultObject.DistrictResult> districtResults = obj.result.get(0);
            for (DistrictResultObject.DistrictResult result : districtResults) {
                Log.d("test", "getDistrict: " + result.fullname);
            }
        }

        @Override
        public void onFailure(int arg0, String arg1, Throwable arg2) {
            Log.e("test", "error code:" + arg0 + ", msg:" + arg1);
        }
    });
}
```

#### 拓展

实现轮廓绘制,适用于绘制停车区域等场景。

![](https://p.qpic.cn/lbsconsole/0/6c32b5841acaad32c7bc63152daf6df9/0)

实现方式，选中目标区域，拿到目标区域的轮廓点，绘制目标轮廓

```java
//这里获取目标轮廓点
List<LatLng> latLngs = districtResults .get(0).polygon.get(0);
//绘制轮廓图，可以使用多边形（polygon）也可以使用线Polyline，可以按照自己的场景去设置
tencentMap.addPolyline(new PolylineOptions().addAll(latLngs).width(6).borderWidth(2).color(PolylineOptions.Colors.RED));
```

注意点：

轮廓点串默认是不返回的，传入不同轮廓点串返回不同数据

- 0：默认值，不返回轮廓
- 1：固定3公里抽稀粒度的区划轮廓，包含海域
- 2：支持多种抽稀粒度的区划轮廓，可通过max_offset设置返回轮廓的抽稀级别，纯陆地

#### 使用建议

行政区划的数据并不会经常更新，用户可以降低查询频率。

### 1.42 地址解析

最后更新时间:2025-03-13

地址解析 `TencentSearch.address2geo(Address2GeoParam object, HttpResponseListener listener)` 接口提供由地址描述到所述位置坐标的转换功能。更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-geocoder.html)。这里对 SDK 提供的地址解析接口做简要描述。

#### 请求参数概览

地址解析 `address2geo(Address2GeoParam object, HttpResponseListener listener)`

| 接口名 | 功能 |
| --- | --- |
| Address2GeoParam(String address) | 构造请求参数，并设置解析地址 |
| address(String address) | 设置解析地址 |
| region(String region) | 指定所属城市 |

#### 返回结果

`TencentSearch.address2geo(Address2GeoParam object, HttpResponseListener listener)` 获取的检索结果由参数 `listener` 异步返回。当 `HttpResponseListener.onSuccess` 正常返回时，应将 `BaseObject` 强转为 `Address2GeoResultObject` 进行解析，包含的数据请参考 [接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html), 当 `HttpResponseListener.onFailure` 返回时，请用户根据的状态码和错误信息检查自己的参数输入：

| 状态码 | 错误信息 |
| --- | --- |
| -1 | AndroidManifest 中找不到腾讯地图的开发者密钥 |
| 310 | 请求参数信息有误 |
| 311 | Key格式错误 |
| 306 | 请求有护持信息请检查字符串 |
| 110 | 请求来源未被授权 |

#### 调用示例

```java
/**
 *地理编码
 */
protected void geocoder() {
    TencentSearch tencentSearch = new TencentSearch(this);
    String address = etGeocoder.getText().toString();
    Address2GeoParam address2GeoParam =
            new Address2GeoParam(address).region("北京");
    tencentSearch.address2geo(address2GeoParam, new HttpResponseListener<BaseObject>() {

        @Override
        public void onSuccess(int arg0, BaseObject arg1) {
            if (arg1 == null) {
                return;
            }
            Address2GeoResultObject obj = (Address2GeoResultObject)arg1;
            StringBuilder sb = new StringBuilder();
            sb.append("地址解析");
            if (obj.result.latLng != null) {
                sb.append("\n坐标：" + obj.result.latLng.toString());
            } else {
                sb.append("\n无坐标");
            }
            Log.e("test", sb.toString());
            // tencentMap是通过MapView对象调用getMap()方法获得
            tencentMap.moveCamera(CameraUpdateFactory
                    .newCameraPosition(new CameraPosition(obj.result.latLng,15f, 0, 0)));
            tencentMap.addMarker(new MarkerOptions()
                    .position(obj.result.latLng));
        }

        @Override
        public void onFailure(int arg0, String arg1, Throwable arg2) {
            Log.e("test", "error code:" + arg0 + ", msg:" + arg1);
        }
    });
}
```

### 1.43 逆地址解析

最后更新时间:2025-03-13

逆地址解析 `TencentSearch.geo2address(Geo2AddressParam object, HttpResponseListener listener)` 接口提供由坐标到坐标所在位置的文字描述的转换。更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-gcoder.html)。这里对 SDK 提供的逆地址解析接口做简要描述。

#### 请求参数概览

逆地址解析 `geo2address(Geo2AddressParam object, HttpResponseListener listener)`

| 接口名 | 功能 |
| --- | --- |
| Geo2AddressParam(LatLng latLng) | 构造请求参数，并设置要解析的经纬度 |
| getPoi(boolean isGetPoi) | 是否返回周边POI列表： true.返回；false 不返回(默认) |
| location(LatLng latLng) | 要解析的经纬度 |
| setPoiOptions(Geo2AddressParam.PoiOptions poiOptions) | 设置poi的设置选项 |

Geo2AddressParam.PoiOptions 配置说明

| 接口名 | 功能 |
| --- | --- |
| setAddressFormat(String addressFormat) | POI列表地址格式 ADDRESS_FORMAT_SHORT, 默认会返回长地址 |
| setCategorys(String… category) | 指定分类，具体语法同 WebService API [接口描述](https://lbs.qq.com/webservice_v1/guide-search.html#filter_detail) |
| setPageIndex(int pageIndex) | 页码，取值范围 1-20，如果查询成功，会同时返回相关地点的总个数，用户可以据此调用 `setPageIndex(int pageIndex)` 和 `setPageSize(int pageSize)` 实现翻页的效果。 |
| setPageSize(int pageSize) | 每页条数，取值范围 1-20 |
| setPolicy(int policy) | 场景策略<br>1. PoiOptions.POLICY_DEFAULT<br>默认场景策略， 以地标+主要的路+近距离POI为主，着力描述当前位置；<br>2. PoiOptions.POLICY_O2O<br>到家场景策略，筛选合适收货的POI，并会细化收货地址，精确到楼栋<br>3. PoiOptions.POLICY_TRIP<br>出行场景策略，过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化;<br>4. PoiOptions.POLICY_SOCIAL<br>社交签到场景策略，针对用户签到的热门地点进行优先排序<br>5. PoiOptions.POLICY_SHARE<br>位置共享场景策略，用户经常用于发送位置、位置分享等场景的热门地点优先排序 |
| setRadius(int radius) | 设置半径，取值范围 1-5000（米） |

#### 返回结果

`TencentSearch.geo2address(Geo2AddressParam object, HttpResponseListener listener)` 获取的检索结果由参数 `listener` 异步返回。当 `HttpResponseListener.onSuccess` 正常返回时，应将 `BaseObject` 强转为 `Geo2AddressResultObject` 进行解析，包含的数据请参考 [接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html), 当 `HttpResponseListener.onFailure` 返回时，请用户根据的状态码和错误信息检查自己的参数输入：

| 状态码 | 错误信息 |
| --- | --- |
| -1 | AndroidManifest 中找不到腾讯地图的开发者密钥 |
| 310 | 请求参数信息有误 |
| 311 | Key格式错误 |
| 306 | 请求有护持信息请检查字符串 |
| 110 | 请求来源未被授权 |

#### 调用示例

```java
/**
    * 逆地理编码
    */
protected void reGeocoder() {
    String str = etRegeocoder.getText().toString().trim();
    LatLng latLng = str2Coordinate(this, str);
    if (latLng == null) {
        return;
    }
    TencentSearch tencentSearch = new TencentSearch(this);
    //还可以传入其他坐标系的坐标，不过需要用coord_type()指明所用类型
    //这里设置返回周边poi列表，可以在一定程度上满足用户获取指定坐标周边poi的需求
    Geo2AddressParam geo2AddressParam = new Geo2AddressParam(latLng).getPoi(true)
            .setPoiOptions(new Geo2AddressParam.PoiOptions()
                    .setRadius(1000).setCategorys("面包")
                    .setPolicy(Geo2AddressParam.PoiOptions.POLICY_O2O));
    tencentSearch.geo2address(geo2AddressParam, new HttpResponseListener<BaseObject>() {

        @Override
        public void onSuccess(int arg0, BaseObject arg1) {
            if (arg1 == null) {
                return;
            }
            Geo2AddressResultObject obj = (Geo2AddressResultObject)arg1;
            StringBuilder sb = new StringBuilder();
            sb.append("逆地址解析");
            sb.append("\n地址：" + obj.result.address);
            sb.append("\npois:");
            for (Poi poi : obj.result.pois) {
                sb.append("\n\t" + poi.title);
                // tencentMap是通过MapView对象调用getMap()方法获得
                tencentMap.addMarker(new MarkerOptions()
                        .position(poi.latLng)  //标注的位置
                        .title(poi.title)     //标注的InfoWindow的标题
                        .snippet(poi.address) //标注的InfoWindow的内容
                );
            }
            Log.e("test", sb.toString());
        }

        @Override
        public void onFailure(int arg0, String arg1, Throwable arg2) {
            Log.e("test", "error code:" + arg0 + ", msg:" + arg1);
        }
    });
}
```

#### 注意点

policy为POLICY_SOCIAL或者POLICY_SHARE时支持分类筛选，可返回20条POI。

### 1.44 路线规划服务

#### 路线规划

最后更新时间:2025-03-13

地图 SDK 提供的路线规划功能支持多种交通方式的路线计算能力，包括：

1. 驾车（driving）：支持结合实时路况、少收费、不走高速等多种偏好，精准预估到达时间（ETA）。
2. 步行（walking）：基于步行路线规划。
3. 骑行（bicycling）：基于自行车的骑行路线。
4. 公交（transit）：支持公共汽车、地铁等多种公共交通工具的换乘方案计算。
5. 货车（trucking）：基于道路客观条件产生的宽高重限制和行政部门规定的限制，结合实时路况、少收费、不走高速、躲避拥堵等多种偏好，对货车路线进行规划。  
    
#### 请求参数概览

1. 驾车  
    接口名  
    功能  
    DrivingParam()  
    构造驾车请求参数  
    DrivingParam(LatLng from, LatLng to)  
    构造驾车请求参数，同时设置起、终点坐标  
    accuracy(int accuracy)  
    `from` 定位精度，单位：米，取 > 0数值，默认5。 当定位精度 > 30米时heading参数将被忽略  
    addWayPoint(LatLng l)  
    增加一个途经点，最多10个，如果多于 10 则不作任何操作。  
    addWayPoints(Iterable ls)  
    增加多个途经点  
    fromPOI(String fromPOI)  
    起点 POI ID （可通过腾讯位置服务地点搜索服务得到），传入后，优先级高于from（坐标）  
    fromTravel(DrivingParam.Travel travel)  
    起点轨迹： 在真实的场景中，易受各种环境及设备精度影响，导致定位点产生误差，传入起点前段轨迹，可有效提升准确度。 优先级：高于 `from` 参数，具体的参数定义请参考[接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html)  
    heading(int heading)  
    `from` 在起点位置时的车头方向，数值型，取值范围0至360（0度代表正北，顺时针一周360度） 传入车头方向，对于车辆所在道路的判断非常重要，直接影响路线计算的效果  
    policy(DrivingParam.Policy policy, DrivingParam.Preference… preferences)  
    设置驾车规划策略\  
    `policy` 可选值：\  
    Policy.LEAST_TIME [默认] 参考实时路况，时间最短 \  
    Policy.PICKUP 网约车场景 – 接乘客\  
    Policy.TRIP 网约车场景 – 送乘客\  
    `preferences` 可选值：\  
    Preference.AVOID_HIGHWAY 不走高速\  
    Preference.LEAST_FEE 少收费\  
    Preference.NAV_POINT_FIRST 该策略会通过终点坐标查找所在地点（如小区/大厦等），并使用地点出入口做为目的地，使路径更为合理\  
    Preference.REAL_TRAFFIC 参考实时路况  
    roadType(DrivingParam.RoadType roadType)  
    `from` 起点道路类型，可选值:\  
    RoadType.DEF [默认]不考虑起点道路类型\  
    RoadType.ABOVE_BRIDGE 在桥上\  
    RoadType.BELOW_BRIDGE 在桥下\  
    RoadType.ON_MAIN_ROAD 在主路\  
    RoadType.ON_SIDE_ROAD 在辅路\  
    RoadType.OPPOSITE_SIDE 在对面\  
    RoadType.ON_MAIN_ROAD_BELOW_BRIDGE 桥下主路\  
    RoadType.ON_SIDE_ROAD_BELOW_BRIDGE 桥下辅路  
    speed(int speed)  
    `from` 速度，单位：米/秒，默认3。 当速度低于1.39米/秒时，heading将被忽略  
    toPOI(String toPOI)  
    终点 POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。 该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点  
    trafficSpeed(boolean enable)  
    设置是否返回路况配速信息  
    setNoStep(int noStep)  
    不返回路线引导信息，可使回包数据量更小  
    setMultRoute(int multRoute)  
    是否返回多方案  
    setTagMode(TagMode tagMode)  
    设置返回Tag标签模式  
    fromTravel(Travel travel)  
    起点轨迹  
    departureTime(long timeStamp)  
    设置ETD时间(预计出发时间)  
    addWayPoint(LatLng l)  
    增加一个途经点,最多30个，如果多余30则不作任何操作  
    setCarNumber(String carNumber)  
    车牌号，填入后，路线引擎会根据车牌对限行区域进行避让，不填则不不考虑限行问题  
    setCarType(CarType carType)  
    设置车类型，默认{@link CarType#DEF} 代表油车，{@link CarType#NEW_ENERGY}表示新能源  
    setExtraFields(String… extraFields)  
    设置扩张字段  
    cache(boolean enable)  
    是否开启算路缓存  
    setAvoidPolygons(List&lt;List> avoidPolygons)  
    避让区域：支持32个避让区域，每个区域最多可有9个顶点（如果是四边形则有4个坐标点，如果是五边形则有5个坐标点）
2. 步行  
    接口名  
    功能  
    WalkingParam()  
    构造步行请求参数  
    WalkingParam(LatLng from, LatLng to)  
    构造步行请求参数，同时设置起、终点坐标  
    toPOI(String toPOI)  
    终点 POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。 该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点
3. 骑行  
    接口名  
    功能  
    BicyclingParam()  
    构造骑行请求参数  
    BicyclingParam(LatLng from, LatLng to)  
    构造骑行请求参数，同时设置起、终点坐标  
    toPOI(String toPOI)  
    终点 POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。 该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点
4. 公交  
    接口名  
    功能  
    TransitParam()  
    构造公交请求参数  
    TransitParam(LatLng from, LatLng to)  
    构造公交请求参数，同时设置起、终点坐标  
    departureTime(long departureTime)  
    出发时间，单位：秒。默认使用当前时间，用于过滤掉非运营时段的线路  
    policy(TransitParam.Policy policy, TransitParam.Preference… preferences)  
    设置换乘策略\  
    `policy` 可选值：\  
    Policy.LEAST_TIME 较快捷\  
    LEAST_TRANSFER 少换乘\  
    LEAST_WALKING 少走路\  
    `preferences`可选值：\  
    NO_SUBWAY 不坐地铁

5.货车

| 接口名 | 功能 |
| --- | --- |
| TruckingParam() | 货车路线规划构造参数类 |
| fromPOI(java.lang.String fromPOI) | 起点POI ID，传入后，优先级高于from（坐标） |
| toPOI(java.lang.String toPOI) | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。 该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 |
| setPolicy(TruckingParam.Policy policy) | 设置策略偏好 |
| setTruckSize(TruckSize size) | 设置车型，依据国标分类 |
| setTruckLength(double length) | 设置车辆长度，单位：米，默认 4.2 |
| setTruckHeight(double height) | 设置车辆高度，单位：米，默认 1.8 |
| setTruckWidth(double width) | 设置车辆宽度，单位：米，默认 1.9 |
| setTruckWeight(double weight) | 设置车辆总重，单位：吨，默认 2.5 |
| setTruckLoad(double load) | 设置核定载重，单位：吨，默认 2 |
| setAxleWeight(double axleWeight) | 设置轴重，单位：吨，默认 2 |
| setAxleCount(int axleCount) | 设置轴数，默认 2 |
| setTrailer(int isTrailer) | 设置是否挂车 |
| setTrailerType(TrailerType trailerType) | 设置拖挂类型 |
| setGoodsType(GoodsType goodsType) | 设置货品类型 |
| setEnergyType(EnergyType energyType) | 设置能源类型 |
| setGasEmissionStandard(GasEmissionStandard gasEmissionStandard) | 设置尾气排放标准 |
| setPassType(PassType passType) | 设置通行证类型 |
| addWayPoint(LatLng l) | 增加一个途经点,最多30个，如果多余30则不作任何操作 |
| setPlateColor(PlateColor color) | 设置车牌颜色 |
| trafficSpeed(boolean enable) | 设置是否返回路线实时路况（蚯蚓线）信息 |
| setExtraFields(String… extraFields) | 设置扩张字段 |
| setTagMode(TagMode tagMode) | 设置返回Tag标签模式 |
| setMultRoute(int multRoute) | 是否返回多条路线方案（目前支持同时返回3条） |
| setNoStep(int noStep) | 是否返回路线步骤 |
| setNoPolyline(int noPolyline) | 是否返回路线坐标点串 |

#### 返回结果

路线规划获取的检索结果由参数 `listener` 异步返回。当 `HttpResponseListener.onSuccess` 正常返回时，应将 `BaseObject` 强转为 `DrivingResultObject`(驾车)、`WalkingResultObject`(步行)、`BicyclingResultObject`(骑行) 、 `TransitResultObject`(公交)、`TruckingResultObject`(货车) 进行解析，包含的数据请参考 [接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html), 当 `HttpResponseListener.onFailure` 返回时，请用户根据的状态码和错误信息检查自己的参数输入：

| 状态码 | 错误信息 |
| --- | --- |
| -1 | AndroidManifest 中找不到腾讯地图的开发者密钥 |
| 310 | 请求参数信息有误 |
| 311 | Key格式错误 |
| 306 | 请求有护持信息请检查字符串 |
| 110 | 请求来源未被授权 |

路线规划的数据较为复杂，这里列出数据结构供用户参考使用

1. 驾车  
    **DrivingResultObject**

| 名称 |  |  |  | 说明 |
| --- | --- | --- | --- | --- |
| result |  |  |  | 不为空说明取到了路线数据 |
|  | Result.routes |  |  | 路线规划的方案集合 |
|  |  | Route.distance |  | 路线的距离，单位：米 |
|  |  | Route.duration |  | 预计所需时间，单位：分钟 |
|  |  | Route.mode |  | 路径的类型，这里只有DRIVING |
|  |  | Route.polyline |  | 路线坐标点串 |
|  |  | Route.restriction |  | 限行信息 |
|  |  | Route.tags |  | 路线策略 仅当设置需要返回多条路线时返回，且为非必有值 |
|  |  | Route.taxi_fare |  | 预估打车费 |
|  |  | Route.waypoints |  | 设置的途经点 |
|  |  | Route.steps |  | 路线分解后的详细步骤集合 |
|  |  |  | Step.accessorial_desc | 附加信息,可能为空，如“进入北四环西路”,"到达终点"等 |
|  |  |  | Step.act_desc | 本段结束时的动作，如“右转” |
|  |  |  | Step.dir_desc | 本段的方向，如“北” |
|  |  |  | Step.distance | 本段的长度，单位：米 |
|  |  |  | Step.instruction | 本段的默认信息，如“向北步行100m,右转进入北四环西路” |
|  |  |  | Step.polyline_idx | 本段的起点和终点在点串中的位置 |
|  |  |  | Step.road_name | 本段的路名，如“彩和坊路” |

2. 步行、骑行的返回结果数据结构与驾车基本一致，返回的数据可查询 [接口文档](https://lbs.qq.com/AndroidDocs/doc_3d/index.html)
3. 公交  
    **TransitResultObject**

| 名称 |  |  |  |  |  |  | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| result |  |  |  |  |  |  | 不为空说明取到了路线数据 |
|  | Result.routes |  |  |  |  |  | 路线规划的方案集合 |
|  |  | Route.bounds |  |  |  |  | 路线在地图上的经纬度范围 |
|  |  | Route.distance |  |  |  |  | 路线的距离，单位：米 |
|  |  | Route.duration |  |  |  |  | 预计所需时间，单位：分钟 |
|  |  | Route.steps |  |  |  |  | 当前路线方案的换乘\步行集合 |
|  |  |  | mode |  |  |  | 当前路段类型 包括 WALKING 和 TRANSIT |
|  |  |  | WALKING | direction |  |  | 本段的方向，如“北” |
|  |  |  |  | distance |  |  | 本段的距离，单位：米 |
|  |  |  |  | duration |  |  | 预计用时，单位：分钟 |
|  |  |  |  | polyline |  |  | 路线坐标点串 |
|  |  |  |  | accessorial_desc |  |  | 本段的附加信息 |
|  |  |  |  | steps |  |  | 路线分解后的详细步骤 |
|  |  |  |  |  | instruction |  | 本段的默认信息，如“向北步行100m,右转进入北四环西路” |
|  |  |  |  |  | polyline_idx |  | 本段的起点和终点在点串中的位置 |
|  |  |  |  |  | road_name |  | 本段的路名，如“彩和坊路” |
|  |  |  |  |  | dir_desc |  | 本段的方向，如“北” |
|  |  |  |  |  | distance |  | 本段的长度，单位：米 |
|  |  |  |  |  | act_desc |  | 本段结束时的动作，如“右转” |
|  |  |  |  |  | accessorial_desc |  | 附加信息,可能为空，如“进入北四环西路”,"到达终点"等 |
|  |  |  | TRANSIT | lines |  |  | 乘车线路集合 |
|  |  |  |  |  | vehicle |  | 线路类型，“RAIL”,“BUS”，“SUBWAY”三者之一 |
|  |  |  |  |  | id |  | 线路id |
|  |  |  |  |  | title |  | 线路名称，如“1”、“地铁1号线”等 |
|  |  |  |  |  | station_count |  | 本段中经过的站点数目 |
|  |  |  |  |  | price |  | 阶段路线所花费用 |
|  |  |  |  |  | destination |  | 终点站，用于表示乘坐线路的方向 |
|  |  |  |  |  | distance |  | 距离，单位：米 |
|  |  |  |  |  | duration |  | 预计用时，单位：分钟 |
|  |  |  |  |  | polyline |  | 路线的坐标点串，用于将线路绘制到地图上，需要注意的是这个只需要取lines中的第一个元素。 比如在公交路线中，两个站点间有多条线路选择，而且走的路线时相同的时，就会被归于同一个lines列表中。 |
|  |  |  |  |  | geton |  | 上车站 |
|  |  |  |  |  |  | id | 车站id |
|  |  |  |  |  |  | title | 车站名称 |
|  |  |  |  |  |  | latLng | 车站坐标 |
|  |  |  |  |  |  | exit | 出口信息 |
|  |  |  |  |  | getoff |  | 下车站 |
|  |  |  |  |  |  | id | 车站id |
|  |  |  |  |  |  | title | 车站名称 |
|  |  |  |  |  |  | latLng | 车站坐标 |
|  |  |  |  |  |  | exit | 出口信息 |
|  |  |  |  |  | stations |  | 经停站 |
|  |  |  |  |  |  | id | 车站id |
|  |  |  |  |  |  | title | 车站名称 |
|  |  |  |  |  |  | latLng | 车站坐标 |

4. 货车  
    **TruckingResultObject**

| 名称 |  |  |  | 说明 |
| --- | --- | --- | --- | --- |
| result |  |  |  | 不为空说明取到了路线数据 |
|  | Result.routes |  |  | 路线规划的方案集合 |
|  |  | Route.distance |  | 路线的距离，单位：米 |
|  |  | Route.duration |  | 预计所需时间，单位：分钟 |
|  |  | Route.mode |  | 路径的类型，TRUCKING |
|  |  | Route.polyline |  | 路线坐标点串 |
|  |  | Route. routeId |  | 路线ID |
|  |  | Route.tags |  | 方案标签，无标签时值为空 |
|  |  | Route. toll |  | 预估过路费 |
|  |  | Route. trafficSpeeds |  | 路况信息，只有设置了trafficSpeed才返回 |
|  |  |  | TrafficSpeed.distance | 距离，单位:米 |
|  |  |  | TrafficSpeed.level | 路况类型 0：畅通 1：缓行 2：拥堵 3：无路况 4：严重拥堵 |
|  |  |  | TrafficSpeed.polyline_idx | 阶段路线坐标点串，在路线坐标点串的位置 |
|  |  |  | TrafficSpeed.speed | 路况速度, 单位：千米/小时 |
|  |  | Route.steps |  | 路线分解后的详细步骤集合 |
|  |  |  | Step.accessorial_desc | 附加信息,可能为空，如“进入北四环西路”,"到达终点"等 |
|  |  |  | Step.act_desc | 本段结束时的动作，如“右转” |
|  |  |  | Step.dir_desc | 本段的方向，如“北” |
|  |  |  | Step.distance | 本段的长度，单位：米 |
|  |  |  | Step.instruction | 本段的默认信息，如“向北步行100m,右转进入北四环西路” |
|  |  |  | Step.polyline_idx | 本段的起点和终点在点串中的位置 |
|  |  |  | Step.road_name | 本段的路名，如“彩和坊路” |
|  |  |  | Step.type | 阶段路线的步行设施类型（type），包含： 0普通道路，1过街天桥，2地下通道，3人行横道 |

#### 调用示例

路线规划的接口用请参考 [demo](https://mapapi.qq.com/sdk/map/android/TencentMapSDK_Android_3D_v5.4.1.zip)。

### 1.45 手势控制

最后更新时间:2025-03-13

腾讯地图SDK支持多种手势，比如单指按下、单指抬起、单指点击、单指双击、单指长按、滑动、滚动、缩放、倾斜、旋转等手势，还有包含一些组合手势，比如双击放大地图、双指单击缩小地图、单指双击上下滑动缩放地图等。

以下将分四部分介绍手势的控制

1. 手势监听
2. 组合手势
3. 手势开关
4. 手势拦截  
    
#### 手势监听

开发者可以在TencentMap中调用addTencentMapGestureListener方法，设置监听回调

TencentMapGestureListener的接口说明

| 手势名 | 回调方法名 |
| --- | --- |
| 单指按下 | onUp(float x, float y) |
| 单指抬起 | onDown(float x, float y) |
| 单指点击 | onSingleTap(float x, float y) |
| 单指双击 | onDoubleTap(float x, float y) |
| 单指长按 | onLongPress(float x, float y) |
| 滑动 | onFling(float velocityX, float velocityY) |
| 滚动 | onScroll(float distanceX, float distanceY) |
| 双指捏合缩放 | onTwoFingerMoveAgainst(TwoFingerMoveAgainstStatus status, CameraPosition cameraPosition) |
| 地图稳定下来 | onMapStable() |
| 地图稳定下来 | onMapStableBy(final CameraPosition.Trigger trigger) |

```java
//添加手势监听
mTencentMap.addTencentMapGestureListener(this);
//移除手势监听
mTencentMap.removeTencentMapGestureListener(this);
```

#### 组合手势

| 手势 | 组合 | 说明 |
| --- | --- | --- |
| 平移 | 单指长按 | 用手指拖动地图四处滚动平移 |
| 滑动 | 单指滑动 | 用手指滑动地图，显示动画效果 |
| 缩放 | 1.单指双击 <br>2.双指单击 <br>3.单指双击长按屏幕上下滑动 | 缩放手势可改变地图的缩放级别 |
| 倾斜 | 双指长按屏幕上下滑动 | 通过两个手指的移动，控制地图的倾斜角 |
| 旋转 | 双指长按屏幕左右交替旋转 | 通过两个手指控制，旋转3D地图 |

#### 手势开关

手势的开关统一在UiSettings中调用

| 手势名 | 开关接口 | 开关状态 |
| --- | --- | --- |
| 滑动 | setFlingGestureEnabled(boolean flag) | 无 |
| 滚动 | setScrollGesturesEnabled(boolean flag) | isScrollGesturesEnabled() |
| 缩放 | setZoomGesturesEnabled(boolean flag) | isZoomGesturesEnabled() |
| 倾斜 | setTiltGesturesEnabled(boolean flag) | isTiltGesturesEnabled() |
| 旋转 | setRotateGesturesEnabled(boolean flag) | isRotateGesturesEnabled() |
| 所有手势 | setAllGesturesEnabled(boolean flag) | 无 |

### 1.46 状态事件回调

最后更新时间:2025-03-13

腾讯地图SDK包括很多状态回调，开发者可以通过这些回调时机，做特殊状态下的逻辑。本节将整体介绍地图的回调，分别从两个部分来说明

1. 地图状态监听
2. 地图事件监听  
    
#### 地图状态监听

| 状态 | 接口名 | 说明 |
| --- | --- | --- |
| 初始化结束状态 | TencentMap.OnMapLoadedCallback<br>onMapLoaded() | 从地图对象创建，到地图配置更新加载完成之后的第一帧回调 |
| 视野改变进行状态 | TencentMap.OnCameraChangeListener<br>onCameraChange(CameraPosition) | 当调用接口或手势触发地图Camera视野发生变化时，触发该回调 |
| 视野改变完成状态 | TencentMap.OnCameraChangeListener<br>onCameraChangeFinished(CameraPosition) | 当地图Camera视野变化完成时触发该回调，需注意当前地图状态有可能并不是稳定状态 |
| 地图变换完成状态 | TencentMap.CancelableCallback<br>void onFinish() | 当调用animateCamera操作，动画完成的回调 |
| 地图变换取消状态 | TencentMap.CancelableCallback<br>void onCancel() | 当调用animateCamera操作，动画被取消的回调 |
| 地图稳定状态 | void onMapStable() | 当地图由动态转为处于静止状态时触发，注意如果设置了手势关闭，将不会接收到状态回调，这时可使用“视野改变完成状态”来监听 |

部分代码示例：

```java
//设置地图初始化结束监听
mTencentMap.setOnMapLoadedCallback(new TencentMap.OnMapLoadedCallback());
//设置地图视野状态变化监听
mTencentMap.setOnCameraChangeListener(new TencentMap.OnCameraChangeListener());
//设置地图变化状态监听
mTencentMap.animateCamera(cameraUpdate, new CancelableCallback());
//设置地图稳定状态监听
mTencentMap.addTencentMapGestureListener(new TencentMapGestureListener());
```

#### 地图事件监听

| 事件 | 接口类 | 说明 |
| --- | --- | --- |
| 地图点击事件 | TencentMap.OnMapClickListener | 在地图上任意一点进行点击的回调，事件可能被上层覆盖物拦截 |
| 地图长按事件 | TencentMap.OnMapLongClickListener | 在地图上任意一点进行长按点击的回调，事件可能被上层覆盖物拦截 |
| 地图POI点击事件 | TencentMap.OnMapPoiClickListener | 在地图上的默认POI被点击的回调 |
| 地图标注点击事件 | TencentMap.OnMarkerClickListener | 在地图上的用户添加的标注被点击的回调 |
| 地图标注拖拽事件 | TencentMap.OnMarkerDragListener | 在地图上的用户添加的标注被拖拽的回调 |
| 地图线点击事件 | TencentMap.OnPolylineClickListener | 在地图上的用户添加的线被点击的回调 |
| 地图信息窗点击事件 | TencentMap.OnInfoWindowClickListener | 在地图上的用户添加的信息窗（InfoWindow）被点击的回调 |
| 地图罗盘点击事件 | TencentMap.OnCompassClickedListener | 在地图上的罗盘被点击的回调 |
| 地图截图事件 | TencentMap.SnapshotReadyCallback | 执行地图截图接口之后，完成截图的回调 |

部分代码示例：

```java
//设置地图点击事件
mTencentMap.setOnMapClickListener(new TencentMap.OnMapClickListener());
//设置地图长按事件
mTencentMap.setOnMapLongClickListener(new TencentMap.OnMapLongClickListener());
//设置地图POI点击事件
mTencentMap.setOnMapPoiClickListener(new TencentMap.OnMapPoiClickListener());
//设置地图标注点击事件
mTencentMap.setOnMarkerClickListener(new TencentMap.OnMarkerClickListener());
//设置地图标注拖拽事件
mTencentMap.setOnMarkerDragListener(new TencentMap.OnMarkerDragListener());
//设置地图线点击事件
mTencentMap.setOnPolylineClickListener(new TencentMap.OnPolylineClickListener());
//设置地图信息窗点击事件
mTencentMap.setOnInfoWindowClickListener(new TencentMap.OnInfoWindowClickListener());
//设置地图罗盘点击事件
mTencentMap.setOnCompassClickedListener(new TencentMap.OnCompassClickedListener());
//设置地图截图事件
mTencentMap.snapshot(new TencentMap.SnapshotReadyCallback());
```

### 1.47 地图组件接入指南

最后更新时间:2025-03-13

腾讯地图Android SDK还提供了地图组件库TencentMapUtils，目前地图组件包含了点聚合组件、小车平滑移动组件。

地图组件下载地址：[https://github.com/TencentLBS/TencentMapUtils_Android](https://github.com/TencentLBS/TencentMapUtils_Android)

地图组件参考手册：[https://mapapi.qq.com/sdk/map/tencentMapUtils/javadoc/index.html](https://mapapi.qq.com/sdk/map/tencentMapUtils/javadoc/index.html)

地图组件章节包含如下内容：

- [点聚合](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/pointsCluster)
- [小车平移动画](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/carSmoothMoving)  
    
#### 配置

地图组件库必须配合腾讯地图SDK使用，所以必须在工程中集成[腾讯地图Android SDK](https://lbs.qq.com/mobile/androidMapSDK/download/3dDownload)。除了使用腾讯地图需要申请的权限外，此组件库不需要再申请额外的权限和配置。

请在 module 中的 build.gradle 中添加工具包依赖：

```
dependencies {
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

### 1.48 点聚合

最后更新时间:2025-04-17

帮助用户快速实现需要多种接口组合而成的较为复杂的业务场景需求。

#### 使用场景

当地图上需要展示的marker过多，可能会导致界面上marker压盖、性能变差。使用点聚合功能，则可以解决该问题。

#### 使用接口

Android 地图SDK：

| 类 | 接口 | 说明 |
| --- | --- | --- |
| TencentMap | setOnCameraChangeListener(TencentMap.OnCameraChangeListener onCameraChangeListener) | 在地图变换监听接口中添加聚合 |

Android地图组件库：

ClusterManager：点聚合管理类

| 类 | 接口 | 说明 |
| --- | --- | --- |
| ClusterManager | setAlgorithm(Algorithm var1) | 设置聚合策略 |
| ClusterManager | setRenderer(ClusterRenderer var1) | 设置聚合渲染器，默认使用的是DefaultClusterRenderer |
| ClusterManager | cluster | 重新聚合时调用,如更改聚合配置或刷新地图状态 |

#### 方法讲解

第一步：为了实现聚合功能，需要对ClusterManager进行初始化

```java
        // 实例化点聚合管理者
        mClusterManager = new ClusterManager<MarkerClusterItem>(this, tencentMap);

        // 默认聚合策略，调用时不必添加，如果需要其他聚合策略可以按以下代码修改
        NonHierarchicalDistanceBasedAlgorithm<MarkerClusterItem> ndba = new NonHierarchicalDistanceBasedAlgorithm<>(this);
        // 设置点聚合生效距离，以dp为单位
        ndba.setMaxDistanceAtZoom(35);
        // 设置策略
        mClusterManager.setAlgorithm(ndba);

        // 设置聚合渲染器，默认使用的是DefaultClusterRenderer，可以不调用下列代码
        DefaultClusterRenderer<MarkerClusterItem> renderer = new DefaultClusterRenderer<>(this, tencentMap, mClusterManager);
        // 设置最小聚合数量，默认为4，这里设置为2，即有2个以上不包括2个marker才会聚合
        renderer.setMinClusterSize(2);
        // 定义聚合的分段，当超过5个不足10个的时候，显示5+，其他分段同理
        renderer.setBuckets(new int[]{5, 10, 20, 50});
        mClusterManager.setRenderer(renderer);
```

第二步：要使用腾讯地图提供的聚合功能，需要实现 ClusterItem 接口

```java
    public class MarkerClusterItem implements ClusterItem {
        private final LatLng mLatLng;

        // 自定义实例化方法
        public MarkerClusterItem(double latitude, double longitude) {
            // TODO Auto-generated constructor stub
            mLatLng = new LatLng(latitude, longitude);
        }

        @Override
        public LatLng getPosition() {
            // TODO Auto-generated method stub
            return mLatLng;
        }
    }
```

第三步：添加聚合数据

```java
    List<TencentMapItem> items = new ArrayList<TencentMapItem>();
    items.add(new TencentMapItem(39.984059，116.307621));
    items.add(new TencentMapItem(39.981954，116.304703));
    items.add(new TencentMapItem(39.984355，116.312256));
    items.add(new TencentMapItem(39.980442，116.315346));
    items.add(new TencentMapItem(39.981527，116.308994));
    items.add(new TencentMapItem(39.979751，116.310539));
    items.add(new TencentMapItem(39.977252，116.305776));
    items.add(new TencentMapItem(39.984026，116.316419));
    items.add(new TencentMapItem(39.976956，116.314874));
    items.add(new TencentMapItem(39.978501，116.311827));
    items.add(new TencentMapItem(39.980277，116.312814));
    items.add(new TencentMapItem(39.980236，116.369022));
    items.add(new TencentMapItem(39.978838，116.368486));
    items.add(new TencentMapItem(39.977161，116.367488));
    items.add(new TencentMapItem(39.915398，116.396713));
    items.add(new TencentMapItem(39.937645，116.455421));
    items.add(new TencentMapItem(39.896304，116.321182));
    items.add(new TencentMapItem(31.254487，121.452827));
    items.add(new TencentMapItem(31.225133，121.485443));
    items.add(new TencentMapItem(31.216912，121.442528));
    items.add(new TencentMapItem(31.251552，121.500893));
    items.add(new TencentMapItem(31.249204，121.455917));
    items.add(new TencentMapItem(22.546885，114.042892));
    items.add(new TencentMapItem(22.538086，113.999805));
    items.add(new TencentMapItem(22.534756，114.082031));
    mClusterManager.addItems(items);
```

第四步：添加聚合

```java
    tencentMap.setOnCameraChangeListener(mClusterManager);
```

##### 效果图

![](https://p.qpic.cn/lbsconsole/0/277d7e88d25c5f02b015916e5542de9b/0)

### 1.49 小车平滑移动

#### 平滑移动

最后更新时间:2025-04-17

该示例主要是向开发者展示如何在地图上实现轨迹点的平滑移动效果。

#### 使用场景

出行、运动等类别的app中常常会需要展示车辆或用户的行程轨迹、实时移动轨迹等数据，相应效果需要车辆在地图上平滑移动。

#### 使用产品

Android地图SDK：

| 类 | 接口 | 说明 |
| --- | --- | --- |
| TencentMap | addPolyline(PolylineOptions options) | 添加小车路线 |
| TencentMap | addMarker(MarkerOptions options) | 添加小车标记 |
| TencentMap | animateCamera(CameraUpdate cameraUpdate) | 调整最佳视野 |

Android地图组件库：

| 类 | 说明 |
| --- | --- |
| MarkerTranslateAnimator(Marker marker, long duration, LatLng[] latLngs, boolean rotateEnabled) | 创建移动动画 |
| MarkerTranslateAnimator.MarkerTranslateStatusListener | 小车平移过程状态监听 |

#### 方法讲解

第一步：解析路线

```java
    private final String mLine = "39.98409,116.30804,39.98409,116.3081,39.98409,116.3081,39.98397,116.30809,39.9823,116.30809,39.9811,116.30817,39.9811,116.30817,39.97918,116.308266,39.97918,116.308266,39.9791,116.30827,39.9791,116.30827,39.979008,116.3083,39.978756,116.3084,39.978386,116.3086,39.977867,116.30884,39.977547,116.308914,39.976845,116.308914,39.975826,116.308945,39.975826,116.308945,39.975666,116.30901,39.975716,116.310486,39.975716,116.310486,39.975754,116.31129,39.975754,116.31129,39.975784,116.31241,39.975822,116.31327,39.97581,116.31352,39.97588,116.31591,39.97588,116.31591,39.97591,116.31735,39.97591,116.31735,39.97593,116.31815,39.975967,116.31879,39.975986,116.32034,39.976055,116.32211,39.976086,116.323395,39.976105,116.32514,39.976173,116.32631,39.976254,116.32811,39.976265,116.3288,39.976345,116.33123,39.976357,116.33198,39.976418,116.33346,39.976418,116.33346,39.97653,116.333755,39.97653,116.333755,39.978157,116.333664,39.978157,116.333664,39.978195,116.33509,39.978195,116.33509,39.978226,116.33625,39.978226,116.33625,39.97823,116.33656,39.97823,116.33656,39.978256,116.33791,39.978256,116.33791,39.978016,116.33789,39.977047,116.33791,39.977047,116.33791,39.97706,116.33768,39.97706,116.33768,39.976967,116.33706,39.976967,116.33697";
    private TencentMap mMap;
    private Marker mCarMarker;
    private LatLng[] mCarLatLngArray;
    private MarkerTranslateAnimator mAnimator;
    String[] linePointsStr = mLine.split(",");
    mCarLatLngArray = new LatLng[linePointsStr.length / 2];
    for (int i = 0; i < mCarLatLngArray.length; i++) {
        double latitude = Double.parseDouble(linePointsStr[i * 2]);
        double longitude = Double.parseDouble(linePointsStr[i * 2 + 1]);
        mCarLatLngArray[i] = new LatLng(latitude, longitude);
    }
```

第二步：添加小车路线

```java
 mMap.addPolyline(new PolylineOptions().add(mCarLatLngArray));
```

第三步：添加小车

```java
    LatLng carLatLng = mCarLatLngArray[0];
    mCarMarker = mMap.addMarker(new MarkerOptions(carLatLng)
                                .anchor(0.5f, 0.5f)
                                .icon(BitmapDescriptorFactory.fromResource(R.mipmap.taxi))
                                .flat(true)
                                .clockwise(false));
```

第四步：创建移动动画

```java
    //可以设置小车平移过程状态监听
    mAnimator = new MarkerTranslateAnimator(mCarMarker, 50 * 1000, mCarLatLngArray, true, 
                        new MarkerTranslateAnimator.MarkerTranslateStatusListener() {
                            //回调的插值点信息
                            @Override
                            public void onInterpolatePoint(LatLng latLng, int i, AnimationStatus animationStatus) {
                                // 通过插值点坐标和当前点处于原始移动路线点串中的下标(便于开发者使用路线擦除接口)
                                polyline.setEraseable(true);                       
                                polyline.eraseTo(i, latLng);                     
                            }
                        });
```

第五步：调整最佳视野

```java
    //调整最佳视界
    mMap.animateCamera(CameraUpdateFactory.newLatLngBounds(
                LatLngBounds.builder().include(Arrays.asList(mCarLatLngArray)).build(), 50));
```

第六步：开启动画移动

```java
    mAnimator.startAnimation();
```

##### 效果

![](https://mapapi.qq.com/sdk/map/android/gltf.gif)

### 1.50 地图截屏

最后更新时间:2025-03-13

Android地图SDK支持对当前屏幕显示区域进行截屏。

#### 示例讲解

```java
    /**
     * 获取地图当前截图
     * callback：地图截图的回调接口,回调是在主线程中运行的。
      config:截图配置
     */
    tencentMap.snapshot(new TencentMap.SnapshotReadyCallback() {
        //截图准备完成
        @Override
        public void onSnapshotReady(Bitmap bitmap) {
            imgView.setImageBitmap(bitmap);
        }
    },Bitmap.Config.ARGB_8888);
```

#### 注意事项

1. 如果调用了 animateCamera 接口，请在 CameraChangeFinished 回调后再进行截图。
2. 地图截屏需要在地图加载完成 onMapLoaded()后处理，否则可能出现白屏或者无法显示。

### 1.51 坐标转换

最后更新时间:2025-03-13

Android地图SDK支持经纬度坐标与屏幕像素坐标互转。

#### 常用属性

| 类 | 接口 | 说明 |
| --- | --- | --- |
| TencentMap | getProjection() | 获取坐标转换操作对象 |
| Projection | toScreenLocation(LatLng latlng) | 获取当前地图经纬度对应的屏幕坐标 |
| Projection | **[fromScreenLocation](https://lbs.qq.com/AndroidDocs/doc_3d/com/tencent/tencentmap/mapsdk/maps/Projection.html#fromScreenLocation-android.graphics.Point-)**(android.graphics.Point point) | 获取屏幕上的点对应当前地图的经纬度 |
| Projection | **[getVisibleRegion](https://lbs.qq.com/AndroidDocs/doc_3d/com/tencent/tencentmap/mapsdk/maps/Projection.html#getVisibleRegion--)**() | 获取当前地图视野的经纬度 |

#### 示例

屏幕坐标与经纬度之间的转换：

```java
// 经纬度转换为像素点
Projection projection = tencentMap.getProjection();
Point screen = projection.toScreenLocation(latLng);
Toast.makeText(getApplicationContext(), ("屏幕坐标：" + new Gson().toJson(screen)), Toast.LENGTH_LONG).show();

// 像素点转换为经纬度
LatLng transferLatLng = projection.fromScreenLocation(screen);
Toast.makeText(getApplicationContext(), ("经纬度坐标：" + new Gson().toJson(transferLatLng)), Toast.LENGTH_LONG).show();
```

当前屏幕地图的视野范围：

```java
// 获取当前屏幕地图的视野范围
Projection projection = tencentMap.getProjection();
VisibleRegion region = projection.getVisibleRegion();
Toast.makeText(getApplicationContext(), ("当前地图的视野范围：" + new Gson().toJson(region)), Toast.LENGTH_LONG).show();
```

#### 注意

像素转换需要在地图加载完成 onMapLoaded()或者地图完成首屏渲染回调onMapFrameFinished()后执行。

### 1.52 参考手册

| Head | Head |
| --- | --- |
| [![](http://p.qpic.cn/lbsconsole/0/d4de9b41dd03d081d9968edc07cef147/0)](https://mapapi.qq.com/sdk/map/android/6_15_0/index.html) | [![](http://p.qpic.cn/lbsconsole/0/dc702c6470e6ea6cc1616c8758a9f75c/0)](https://mapapi.qq.com/sdk/map/android/2D/javadoc/index.html) |
| [![](http://p.qpic.cn/lbsconsole/0/486284b9c6699edcf4f7a667470ce4c5/0) 3D 地图手册](https://mapapi.qq.com/sdk/map/android/6_15_0/index.html) | [![](http://p.qpic.cn/lbsconsole/0/486284b9c6699edcf4f7a667470ce4c5/0) 2D 地图手册](https://mapapi.qq.com/sdk/map/android/2D/javadoc/index.html) |

### 1.53 3D版地图SDK

#### 资源下载

最后更新时间:2026-10-13

- [TencentMapSDK_Android_3D_v6.15.1](https://mapapi.qq.com/sdk/map/android/TencentMapSDK_Android_3D_v6.15.1.zip)

#### 2026-10-13 TencentMapSDK_3D_v6.15.1

##### 审图号：GS（2026）1546号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.15.1.261013.3d797fb0.242708926'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.9.1.6875646'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.12'
}
```

##### 新增：

1.Marker支持高度设置
2.室内图店铺支持高亮展示
3.优化楼块高亮回调
4.地理信息检索接口请求坐标加密
5.自行车路径规划、自行车/电动车距离矩阵支持返回轮渡次数
6.底图引擎升级

##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| LatLng | 已有接口 | `void setAltitude(double altitude);` | 设置海拔 |
| TencentMap | 新增接口 | `void setIndoorRegionHighlight(LatLng position, int color);`<br>`void clearIndoorRegionHighlight();` | 设置室内店铺高亮<br>清除室内店铺高亮 |
| BuildingLightResult | 新增字段 | `INVALID_PARAM(-3, "invalid param"),`<br>`OCCLUDED(-4, "building occluded"),`<br>`OFF_SCREEN(-5, "building off screen"),`<br>`UNKNOWN(-99, "unknown");` | 设置楼块高亮结果 |
| TencentSearch | 新增接口 | `void setEnableEncryptRequest(boolean enable);` | 是否开启服务类坐标加密传输 |
| BicyclingParam | 新增接口 | `BicyclingParam withFerryCount(boolean enable);` | 设置是否返回轮渡数量 |
| BicyclingMatrixParam | 新增类 | `BicyclingMatrixParam withFerryCount(boolean enable);` | 自行车距离矩阵参数 |
| EBicyclingMatrixParam | 新增接口 | `EBicyclingMatrixParam withFerryCount(boolean enable);` | 设置是否返回轮渡数量 |
| BicyclingResultObject.Route | 新增字段 | `int ferryCount;` | 轮渡数量 |
| DistanceMatrixResultObject.DistanceMatrixResult.RowResult.DistanceElement | 新增接口 | `int ferryCount;` | 轮渡数量 |

#### 2026-7-31 TencentMapSDK_3D_v6.13.0

##### 审图号：GS（2026）1546号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.13.0.260731.bb0666d5.209828299'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.9.1.6875646'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.12'
}
```

##### 新增：

1.新增应用风险监测及处理能力
2.新增电动自行车路径规划、距离矩阵服务及摩托车路径规划接口
##### 修复：

1.修复双指捏合时偶现崩溃问题
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| EBicyclingMatrixParam | 新增类 | `EBicyclingMatrixParam setPolicy(Policy policy);` | 电动自行车距离矩阵参数 |
| EBicyclingParam | 新增类 | `EBicyclingParam fromPOI(String fromPOI);`<br>`EBicyclingParam withFerryCount(boolean enable);` | 电动自行车路径规划参数 |
| MotorcyclingParam | 新增类 | `MotorcyclingParam fromPOI(String fromPOI);`<br>`MotorcyclingParam addWayPoint(LatLng l);`<br>`MotorcyclingParam addWayPoints(Iterable<LatLng> ls);`<br>`MotorcyclingParam policy(Policy policy, Preference... preferences);`<br>`MotorcyclingParam setDisplacement(int displacement);`<br>`MotorcyclingParam setPlateNumber(String plateNumber);`<br>`MotorcyclingParam setEnergyType(EnergyType energyType);`<br>`MotorcyclingParam setMultRoute(int multRoute);`<br>`MotorcyclingParam setTrafficSpeed(boolean trafficSpeed);`<br>`MotorcyclingParam setNoStep(int noStep);` | 摩托车路径规划参数 |
| EBicyclingResultObject | 新增类 | 详见[JavaDoc](https://mapapi.qq.com/sdk/map/android/6_13_0/reference/packages.html) | 电动自行车路径规划结果 |
| MotorcyclingResultObject | 新增类 | 详见[JavaDoc](https://mapapi.qq.com/sdk/map/android/6_13_0/reference/packages.html) | 摩托车路径规划结果 |

#### 2026-6-12 TencentMapSDK_3D_v6.12.0

##### 审图号：GS（2026）1546号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.12.0.260611.2117a645.209828299'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.9.1.6875646'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.12'
}
```

##### 新增：

1.优化地图SDK额度及报错体系，提升定位问题及运维效率
#### 2026-5-7 TencentMapSDK_3D_v6.11.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.11.0.260507.ab2310c2.209828299'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.9.0.e5ea763'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.12'
}
```

##### 新增：

1.碰撞 Marker 支持设置最大保留数
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| TencentMap | 新增接口 | `void setMarkerCollisionMaxRetainCount(int maxRetainCount);` | 设置碰撞检测后最大保留 Marker 数量 |
|  | 新增接口 | `int getMarkerCollisionMaxRetainCount();` | 获取当前设置的碰撞检测后最大保留 Marker 数量 |

#### 2026-3-13 TencentMapSDK_3D_v6.9.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.9.0.260312.237cbc9d.205120930'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.9.0.e5ea763'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.12'
}
```

##### 新增：

1.楼块支持高亮效果
2.迁移androidX
3.优化截图效果，保证底图资源加载完成
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| TencentMap | 新增接口 | `void setBuildingLight(BuildingLightInfo buildingLightInfo, OnSetBuildingLightListener listener);` | 指定屏幕中的地理位置高亮楼块，buildingLightInfo传入null取消高亮效果 |
| BuildingLightInfo | 新增类 | `BuildingLightInfo setLatLng(LatLng latLng);` | 设置屏幕内经纬度信息 |
|  |  | `BuildingLightInfo setRoofHighLightColor(int roofHighLightColor);` | 设置楼块顶部颜色（支持alpha，建议楼顶和墙壁颜色近似效果更佳） |
|  |  | `BuildingLightInfo setWallHighLightColor(int wallHighLightColor);` | 设置楼块墙壁颜色 |

#### 2026-1-13 TencentMapSDK_3D_v6.8.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.8.0.260113.4a5abb2f.191549524'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.8.0.07a0862'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.11'
}
```

##### 新增：

1.Marker获取点击坐标
2.动态获取审图号
3.路况自定义配置支持动态修改
##### 修复：

1.修复底图字体大小设置不生效问题
2.修复路线规划Polyline数据异常问题
3.修复三维模型场景视野内楼块偶现不展示问题
4.修复若干崩溃问题
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| Marker | 新增接口 | `PointF getClickedPoint();` | 获取屏幕点击位置（相对Marker左上角） |
| TencentMapInitializer | 新增接口 | `GSVersion getGSVersion();` | 获取审图号版本，需要在初始化地图SDK之后调用 |
| GSVersion | 新增类 | `String baseMapVer();` | 获取基础地图审图号版本 |
|  | 新增类 | `String satelliteMapVer();` | 获取卫星地图审图号版本 |
| TencentMap | 新增接口 | `void setTrafficStyle(TrafficStyle trafficStyle);` | 设置路况样式 |
|  | 新增接口 | `TrafficStyle getTrafficStyle();` | 获取路况样式 |

#### 2025-12-18 TencentMapSDK_3D_v6.7.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.7.0.251216.848d603d.191549524'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.8.0.07a0862'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

##### 新增：

1.增加相机即将变化回调
2.样式更新策略优化
3.引擎功能升级
##### 修复：

1.修复某些场景下手势回调不触发的问题
2.修复行政区划接口返回数据异常问题
3.解决若干ANR和内存泄漏问题
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| TencentMap | 新增接口 | `void setOnCameraChangeFullyListener(OnCameraChangeFullyListener onCameraChangeFullyListener);` | 设置相机变化回调 |
| TencentMap#OnCameraChangeFullyListener | 新增类 | `void onCameraWillChange(CameraPosition cameraPosition);` | 相机即将发生变化 |

#### 2025-12-29 TencentMapSDK_3D_v6.6.5

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://repo1.maven.org/maven2"
    }
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.6.5.251229.1c6ab56d.176437250'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.7.0.92a115a'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

##### 新增：

1.三维模型平移动画新增插值回调
2.楼块生长动画支持关闭
3.手势操作改变地图级别和旋转角时，可选触碰处或者屏幕中点为中心
4.设置限制区域后，新增相机受限（视野无法再移动）回调
5.单指双击放大和双指单击缩小支持自定义倍数
6.新增蒙层功能
7.设置相机移动时是否优先缩放
##### 修复：

1.修复视野缩放时ViewInfoWindow偶现的闪动问题
2.修复限制底图视野时部分接口效果异常问题
3.修复若干崩溃、内存泄漏和卡顿等问题
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| IAnimatorEndListener | 新增接口 | `void onAnimatorUpdate(int segment, LatLng latLng);` | 动画更新插值回调（segment：动画段数；latLng：当前地理位置） |
| New3DImmersiveConfig | 新增接口 | `Builder setBuildingGrowAnimationEnable(boolean enable);` | 开启/关闭楼块生长动画，默认开启 |
|  | 新增接口 | `boolean isBuildingGrowAnimationEnable();` | 楼块生长动画是否开启 |
| UiSettings | 无变化 | `void setGestureScaleByMapCenter(boolean scaleByMapCenter);` | 设置以屏幕中点为缩放中心，默认以手指触碰处为缩放中心 |
|  | 无变化 | `void setGestureRotateByMapCenter(boolean rotateByMapCenter);` | 设置以屏幕中点为旋转中心，默认以手指触碰处为旋转中心 |
|  | 新增接口 | `void setZoomLevelMultiplier(float zoomInMultiplier, float zoomOutMultiplier);` | 设置缩放系数（范围0.1-2，默认变化1级） |
| TencentMap#setOnCameraRestrictListener | 新增类 | `void onCameraRestrict();` | 相机受限回调 |
| TencentMap | 新增接口 | `void setOnCameraRestrictListener(OnCameraRestrictListener listener);` | 设置相机移动受限回调，调用设置限制区域void setRestrictBounds(LatLngBounds restrictBounds, RestrictBoundsFitMode fitMode);后生效 |
|  | 新增接口 | `MaskingLayer addMaskingLayer(MaskingLayerOptions options);` | 添加蒙层 |
| MaskingLayerOptions | 新增类 | `MaskingLayerOptions addContentOutline(List<LatLng> outline, double buffer);` | 添加一个非蒙层区域的轮廓 |
|  |  | `MaskingLayerOptions addContentOutline(List<LatLng> outline, double buffer);` | 设置蒙层颜色，不支持alpha通道 |
|  |  | `MaskingLayerOptions addContentOutline(List<LatLng> outline, double buffer);` | 设置蒙层边缘是否渐变 |
| MaskingLayer | 新增类 | `void update(MaskingLayerOptions options);` | 更新蒙层 |
| CameraUpdate | 新增接口 | `CameraUpdate scalePrefer(boolean scalePrefer);` | 相机移动时优先缩放（默认是false），主要用于设置限制区域后的相机移动场景 |

#### 2025-08-13 TencentMapSDK_3D_v6.5.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven {
        url "https://oss.sonatype.org/content/groups/public"
    }
    maven {
        url "https://repo1.maven.org/maven2"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.5.0.250804.8f933104.169941867'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.7.0.92a115a'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

##### 新增：

1.海外图国家名、瓦片等权限配置升级
2.支持Android 15的16kb pagesize新特性
3.targetSdkVersion升级到35
> 说明：如果需要支持16kb，基础库需要使用pro版本：implementation ‘com.tencent.openmap:foundation:0.7.0.92a115a-pro’
> 且额外依赖kotlin：implementation ‘org.jetbrains.kotlin:kotlin-stdlib:1.6.21’

##### 修复：

1.修复Marker透明度不生效问题
2.修复多地图场景使用协议配置不生效问题
3.修复定位精度圆异常展示问题
4.修复无缓存情况下，偶现VisualLayer展示较慢问题
5.修复热力瓦片图偶现的当前视野内不展示问题
6.修复Android低版本设备上退出地图时的崩溃问题

#### 2025-07-15 TencentMapSDK_3D_v6.4.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.4.0.250610.3d76dfd6.160361269'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.6.0.6cf68c3'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

##### 新增：

1.海外图新增展示国家和城市名称功能
> 说明：
> 1）部分样式下才能生效；
> 2）开发者有海外权限时第二次冷启动APP进入地图生效

2.新增自动清除地图缓存数据策略
3.新增清除地图缓存数据接口功能
4.优化绘制大量简单多边形场景
5.样式加载逻辑调整：支持替换内置样式模板和样式切换
6.新增地图核心业务埋点

##### 修复：

1.修复海外图若干功能问题
2.修复点击三维模型setOnVectorOverlayClickListener不响应问题
3.修复偶现的截图异常问题
4.修复偶现的POI展示和闪烁问题
5.修复Polygon描边压盖顺序异常问题
6.修复若干崩溃和内存泄漏问题

##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| TencentMapInitializer | 新增接口 | `void clearCache()` | 异步清除地图缓存数据（建议在进入地图前调用，否则会影响地图功能） |
|  | 新增接口 | `void clearCache(boolean sync)` | 清除地图缓存数据（说明同上） |
| TencentMap | 新增接口 | `List<Polygon> addPolygons(List<PolygonOptions> options)` | 绘制大量简单(无描边，不带洞)多边形优化方法，可代替循环调用Polygon addPolygon(PolygonOptions options) |
| TencentMapOptions | 无变化 | `TencentMapOptions setCustomAssetsPath(String customAssetsPath)` | 设置个性化地图资源文件(mapconfig_crc.bin.xz)在APP的assets目录下路径名称(设置后会对同一个App生命周期所有地图实例生效) |
|  | 无变化 | `TencentMapOptions setCustomLocalPath(String customLocalPath)` | 设置个性化地图资源文件(mapconfig_crc.bin.xz)在本地目录下的绝对路径(设置后会对同一个App生命周期所有地图实例生效) |

#### 2025-03-21 TencentMapSDK_3D_v6.3.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.3.0.250311.940c5007.146962199'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.5.7.fc32fe3'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

##### 新增：

1.优化了地图加载耗时
2.支持指定海外图显示效果
3.新增地图首帧更新完回调，可用于坐标计算、视野改变等操作
4.支持楼块生长动画（楼块出现时拔起效果）
5.TileOverlay功能升级，支持设置可显示级别范围

##### 修复：

1.修复线上偶现的崩溃问题
2.解决基础库获取SSID的问题
3.修复手绘图21级以上不展示问题
4.修复首次安装进入地图时偶现底图加载缓慢的问题

##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| OverSeaTileProvider | 新增构造函数 | `OverSeaTileProvider(String name, String version, BizContext bizContext)` | 海外图版本号支持设置String类型 |
| TencentMap | 新增接口 | `void setOnMapFirstFrameCallback(OnMapFirstFrameCallback onMapFirstFrameCallback)` | 设置地图首个渲染帧回调 |
|  | 废弃接口 | `void setOnMapFrameFinished(OnMapFrameFinishCallback onMapFrameFinished)` | 设置地图渲染帧回调 |
| OnMapFirstFrameCallback | 新增类 | `void onMapFrameUpdate()` | 地图首次更新完渲染帧 |
| TileOverlayOptions | 新增接口 | `TileOverlayOptions displayHD(boolean displayHD)` | 设置当前TileOverlay是否以高清模式加载 |
|  | 新增接口 | `TileOverlayOptions visibleLevelRange(int minLevel, int maxLevel)` | 设置TileOverlay可显示级别范围 |
|  | 新增接口 | `boolean isDisplayHD()` | 当前TileOverlay是否以高清模式加载 |
|  | 废弃接口 | `TileOverlayOptions betterQuality(boolean betterQuality)` | 设置当前TileOverlay是否以高清模式加载 |
|  | 废弃接口 | `boolean isBetterQuality()` | 当前TileOverlay是否以高清模式加载 |

#### 2025-01-22 TencentMapSDK_3D_v6.2.1

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图
    implementation 'com.tencent.map:tencent-map-vector-sdk:6.2.1.250120.3f971009.140342819'
    // 基础库
    implementation 'com.tencent.openmap:foundation:0.5.6.9be4e02'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.10'
}
```

##### 新增：

1.新增“新3D沉浸图”地图类型
2.新增地图新特性配置
##### 修复：

1.修复卫星图场景下偶现瓦块展示不全问题
2.修复室内图切换楼层时POI展示异常问题
3.修复若干稳定性和性能问题
##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| TencentMapOptions | 新增接口 | `TencentMapOptions setNew3DImmersiveConfig(New3DImmersiveConfig new3DImmersiveConfig)` | 设置地图新特性样式配置 |
|  | 新增接口 | `New3DImmersiveConfig getNew3DImmersiveConfig()` | 获取地图新特性样式配置 |
| New3DImmersiveConfig | 新增类 | `set3DAOIEnable(boolean enable);setPOIDotStyleEnable(boolean enable);setRoadNameTranslucentEnable(boolean enable);setSwitchCameraBuildingCollision(boolean switchOn);setBuildingExtEffectEnable(boolean enable);setShadowEnable(boolean enable)` | 设置立面AOI、POI麻点展示、道路名被楼块遮挡时半透明效果、楼块碰撞相机隐藏、楼块墙体法线窗格、楼块阴影（其中立面AOI、POI麻点展示和法线窗格效果只在“新3D沉浸图”类型下生效） |

#### 2026-5-20 TencentMapSDK_3D_v5.10.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
    maven {
        url "https://repo1.maven.org/maven2"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.10.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.12'
    
}
```

##### 新增：

1.新增文字标注类型
2.文字标注支持高分辨率

##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| MarkerOptions | 新增接口 | `MarkerOptions markerType(MarkerType markerType)` | 设置 Marker 类型<br>MarkerType#ICON_MARKER（默认）走原 IconMarker 创建路径；MarkerType#TEXT_MARKER 走引擎文字标注 marker 创建路径，需配合#text(String) 与 #textStyle(MarkerTextStyle) 使用 |
|  | 新增接口 | `MarkerType getMarkerType()` | 获取 Marker 类型 |
|  | 新增接口 | `MarkerOptions text(String text)` | 设置文字标注内容<br>（仅在 markerType=MarkerType#TEXT_MARKER 时生效）。最多 32 字，换行符为 \t；超出部分会被引擎截断/忽略。 |
|  | 新增接口 | `String getText()` | 获取文字标注内容 |
|  | 新增接口 | `MarkerOptions textStyle(MarkerTextStyle textStyle)` | 设置文字样式<br>（仅在 markerType={MarkerType#TEXT_MARKER} 时生效）。含候选位置 / 颜色 / 字号 / 描边 / 间距 / 效果 / 避让失败行为等字段。 |
|  | 新增接口 | `MarkerTextStyle getTextStyle()` | 获取文字样式 |
| Marker | 新增接口 | MarkerType getMarkerType() | 获取 Marker 类型 |
|  | 新增接口 | void setText(String text) | 设置文字标注内容 |
|  | 新增接口 | String getText() | 获取文字标注内容 |
|  | 新增接口 | void setTextStyle(MarkerTextStyle textStyle) | 设置文字样式 |
|  | 新增接口 | MarkerTextStyle getTextStyle() | 获取文字样式 |
| MarkerTextStyle | 新增类 | Builder candidatePositions(MarkerTextPosition… positions) | 设置候选方向数组。引擎按数组顺序依次尝试，选出第一个不冲突的方向 |
|  |  | Builder color(int color) | 设置文字颜色（ARGB），默认 0xFF333333 |
|  |  | Builder fontSize(float fontSize) | 设置字号（dp），默认 12f |
|  |  | Builder haloSize(float haloSize) | 设置描边宽度（0-3dp），默认 1f |
|  |  | Builder haloColor(int haloColor) | 设置描边颜色（ARGB），默认 0xFFFFFFFF |
|  |  | Builder iconSpace(float iconSpace) | 设置文字与图标的最小间距（dp），默认 2f |
|  |  | Builder effect(int effect) | 设置文字效果位掩码，参考 MarkerTextEffect。默认MarkerTextEffect#NONE |
|  |  | Builder hideWhenAvoidFailed(boolean hideWhenAvoidFailed) | 设置避让全部失败时是否隐藏文字，默认 true（隐藏文字、icon 仍然显示） |
|  |  | MarkerTextStyle build() | 构造MarkerTextStyle |
| MarkerTextPosition | 新增类 | BOTTOM,LEFT,RIGHT,TOP,CENTER | 文字 Marker 文字相对图标的候选方向枚举 |
| MarkerType | 新增类 | ICON_MARKER,TEXT_MARKER | Marker 类型枚举 |
| MarkerTextEffect | 新增类 | NONE,BOLD | 文字 Marker 文字效果位运算常量类 |

#### 2025-10-24 TencentMapSDK_3D_v5.9.0

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
    maven {
        url "https://repo1.maven.org/maven2"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.9.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.支持Android 15的16kb pagesize新特性
##### 修复：

1.修复样式文件无效下载的问题
#### 2024-12-26 TencentMapSDK_3D_v5.8.1

##### 审图号：GS（2024）4454号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.8.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.新增动态加载so能力
2.包体积优化
3.个性化图层展示和配置的级别保持一致
##### 修复：

1.修复Infowindow偶现的闪烁问题
2.修复TileOverlay数据级别请求异常问题
3.修复三维模型场景下3D楼块不展示问题
4.修复偶现的截图失败和定位精度圆异常展示问题
5.解决初始化地图时相机停止回调多次的问题
6.修复若干内存泄漏问题

##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| TencentMapInitializer | 新增接口 | `void preLoadLibrary(LibraryName libraryName, String libAbsolutePath) throws InvalidLibraryExceptions` | 预加载so库（so库名称、绝对路径（App内部存储）） |
|  | 新增接口 | `void preLoadLibrary(LibraryName libraryName, String libAbsolutePath, String libVersion, String libAbi) throws InvalidLibraryExceptions` | 预加载so库（so库名称、绝对路径、版本、架构） |
|  | 新增接口 | `void preLoadLibrary(Map<LibraryName, String> libAbsolutePaths) throws InvalidLibraryExceptions` | 预加载so库（so库名称、绝对路径映射表） |
|  | 新增接口 | `boolean isPreLoadLibrarySuccess(LibraryName libraryName)` | 预so库是否成功（so库名称） |
|  | 新增类 | `LibraryName` | so库名称 |
| InvalidLibraryExceptions | 新增类 |  | 预加载so库异常类 |

#### 2024-09-19 TencentMapSDK_3D_v5.7.0

##### 审图号：GS粤（2023）1171号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.7.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.支持定位标调整层级
2.支持底图缩放级别扩大到22级
3.TileOverlay支持数据级别调控
4.支持计算可视范围
5.新增双指捏合缩放回调

##### 修复：

1.修复设置的skew角度后，执行includepoints不生效问题
2.修复稳定性、内存泄漏相关问题
3.修复若干效果体验类问题

##### 接口变化：

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| IMyLocation | 新增接口 | `void setMyLocationConfig(MyLocationConfig)` | 设置“我的定位”信息 |
|  | 新增接口 | `MyLocationConfig getMyLocationConfig()` | 获取“我的定位”信息 |
| MyLocationConfig | 新增类 | `MyLocationConfig` | “我的定位”信息 |
| MyLocationStyle | 新增属性 | `circleZIndex、circleLevel、myLocationZIndex、myLocationLevel` | 支持调整精度圆Z轴级别、精度圆层级、定位标Z轴级别、定位标层级 |
| TencentMap | 修改接口 | `setMaxZoomLevel(int)` | 更新接口文档，缩放级别[3,22] |
|  | 修改接口 | `setMinZoomLevel(int)` | 更新接口文档，缩放级别[3,22] |
| TileOverlayOptions | 新增接口 | `dataLevelRange(int，int)` | 设置Tile请求展示数据的级别范围，支持用户设置[3,20]级，默认请求[3,18]级 |
|  | 新增属性 | `levelOffset(int)` | 设置Tile数据级别偏移，支持[-2,2] |
|  | 新增接口 | `visibleLevelRange(int，int)` | 设置Tile显示级别范围，支持用户设置[3,22]级，默认显示[3,18]级 |
| TencentMap | 新增接口 | `CameraPosition calculateMapOverlook(LatLngBounds, RectF, float, float, int, int, int, int)` | 计算可视范围 |
| TencentMapGestureListener | 新增接口 | `bool onTwoFingerMoveAgainst(TwoFingerMoveAgainstStatus, CameraPosition)` | 双指缩放时提供对外回调 |
|  | 新增枚举 | `TwoFingerMoveAgainstStatus` | 双指捏合：开始、进行中、结束 |

#### 2024-04-30 TencentMapSDK_3D_v5.6.0

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.6.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.新增境内外判断功能，提升数据安全性

##### 修复：

1.修复一系列已知问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| CustomLocationProvider.setMyLocationSource(Handler requestHandler, CustomLocationProvider.MyLocationSource myLocationSource) | 新增 | 设置定位源（requestHandler:发起请求过程的线程 、myLocationSource:定位源对象） |
| TencentMapOptions.initLogger(LoggerConfig config) | 新增 | 配置日志信息 |

#### 2024-04-24 TencentMapSDK_3D_v5.5.4

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.5.4'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.marker碰撞能力整体升级

##### 修复：

1.修复一系列已知问题
##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| Marker.addCollisionUnit(MarkerOptions markerOptions) | 新增 | 添加碰撞关联部件 |
| Marker.removeCollisionUnit(MarkerCollisionRelationUnit collisionRelationUnit) | 新增 | 移除碰撞关联部件 |
| MarkerCollisionItem.NONE/MARKER | 新增 | Marker可碰撞单元 |
| MarkerCollisionRelation.ALONE/TOGETHER | 新增 | Marker碰撞关联关系 |
| MarkerCollisionRelationUnit | 新增 | Marker碰撞关联部件 |
| MarkerOptions.getCollisionRelation() | 新增 | 获取Marker碰撞关联关系 |
| MarkerOptions.setCollisionRelation(final MarkerCollisionRelation collisionRelation) | 新增 | 设置Marker碰撞关联关系 |
| TencentMap.setOnMarkerCollisionStatusListener(OnMarkerCollisionStatusListener listener) | 新增 | 设置Marker触发碰撞时的状态回调接口 |
| TencentMap.OnMarkerCollisionStatusListener | 新增 | 当Marker触发碰撞时，显示和隐藏的状态回调 |

#### 2023-11-23 TencentMapSDK_3D_v5.4.1

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.4.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.支持调用腾讯位置服务LandMark地标的图面效果（需单独授权）

##### 修复：

1.修复地图运行过程中的稳定性问题

#### 2023-08-11 TencentMapSDK_3D_v5.2.1

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.2.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.新增LandMark白天、黑夜地标的图面效果

2.暗色模式支持黑夜天空盒

3.优化包体积

4.viewInfoWindow支持按照Marker的zIndex调整对应addView的index顺序

##### 修复：

1.修复多处地图运行过程中的稳定性问题

#### 2023-06-15 TencentMapSDK_3D_v5.1.0

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.1.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.新增圆的虚线描边能力

2.新增获取屏幕内全部Marker接口、新增Marker.setOnTop接口

3.检索接口新增周边推荐explore接口、地址ID查询、距离矩阵接口

4.新增计算线扩大点击范围的工具函数

##### 修复：

1.修复多处内存泄漏问题

2.修复覆盖物频繁添加删除可能导致的崩溃问题

3.修复多边形区域内会碰掉poi的问题

4.优化添加大量多边形的帧率

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| CircleOptions.borderType(CircleBorderType borderType) | 新增 | 设置圆的描边类型 |
| CircleOptions.pattern(List pattern) | 新增 | 设置虚线描边的样式 |
| TencentMap.getScreenMarkers() | 新增 | 获取屏幕范围内的全部标注 |
| Marker.setOnTop() | 新增 | 将当前Marker设置到全部Marker的最上层 |
| TencentSearch.explore(ExploreParam object, HttpResponseListener listener) | 新增 | 周边推荐接口 |
| TencentSearch.detail(SearchIDParam object, HttpResponseListener listener) | 新增 | 地址ID查询接口 |
| TencentSearch.getDistanceMatrix(MatrixParam object, HttpResponseListener listener) | 新增 | 距离矩阵接口，货车距离矩阵为TruckingMatrixParam，其他类型的距离矩阵可通过继承MatrixParam设置类型即可 |
| TencentMapUtils.hitTestPolyline(List points, LatLng point, double lineWidth) | 新增 | 判断点是否在线的扩大点击范围内 |

#### 2023-05-23 TencentMapSDK_3D_v5.0.0

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:5.0.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.地图渲染引擎整体升级，优化性能体验

2.TileOverlay能力效果升级, 支持跨级瓦片的复用策略加载, 提升了手绘图等场景的加载展示速度

3.地图sdk天空盒效果升级

4.三维模型支持环境光、平行光、点光源的光照配置调整

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| VisualSettings.setAmbientLight(LightColor lightColor, float intensity) | 新增 | 三维模型设置环境光配置 |
| VisualSettings.setSpotOrDirectionalLight(LightType type, LightColor lightColor, LightDirection lightDirection, float intensity) | 新增 | 三维模型设置点光源/平行光配置 |
| TileOverlayOptions.reuseTile(boolean reuseTile) | 新增 | TileOverlay 是否采用复用瓦片策略加载。如果跨级别的瓦片之间图片差异较小，则建议采用true，下载中的瓦片将以复用前序瓦片的形式加载, 可以极大提升加载展示体验; 如果跨级别的瓦片之间图片差异较大，则建议采用 false，否则可能会因为复用瓦片策略导致视觉残影的效果,默认false |

#### 2023-03-13 TencentMapSDK_3D_v4.5.13

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.13'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.9'
    
}
```

##### 新增：

1.新增多边形面积计算接口

2.新增中心点指定级别下的像素距离接口

3.检索库新增货车路线规划接口

4.检索库驾车路线规划新增未来ETD接口、逆地址解析返回结果新增phone_area_code区号字段

##### 修复：

1.修复多线程场景下Bitmap概率出现的崩溃问题

2.修复手绘图、海外图快速移除添加时的白块问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMapUtils.calculateArea(List points) | 新增 | 多边形面积计算函数 |
| Projection.metersPerPixel(double lat, double scaleLevel) | 新增 | 计算中心点指定级别下的1像素表示多少米 |
| TruckingParam | 新增 | 货车路线规划构造参数类 |
| DrivingParam.departureTime(long timeStamp) | 新增 | 设置驾车路线规划未来ETD，未来秒级时间戳（10位） |

#### 2023-02-10 TencentMapSDK_3D_v4.5.12

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.12'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.8'
    
}
```

##### 新增：

1.新增小车平移组件的中间插值点状态接口

2.新增小车平移组件的动画执行回溯能力

3.新增小车平移组件设置动画剩余时间接口

##### 修复：

1.修复蜂窝图GetUnit接口崩溃问题

2.修复多个模型设置3D楼块拍平，前序模型区域被覆盖导致没被拍平的问题

3.修复模型的平移动画连续触发两次startAnimation导致的插值错误

4.修复骨骼动画、模型材质Get接口返回值为空的异常

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| MarkerTranslateStatusListener.onInterpolatePoint(LatLng latLng, int index, AnimationStatus animationStatus) | 新增 | 回调的插值点信息（参数含义分别为当前插值点的坐标，当前点处于原始移动路线点串中的下标(便于开发者使用路线擦除接口)，当前点的动画运行状态 |
| MarkerTranslateAnimator.setAnimatorLeftTime(long leftTime) | 新增 | 设置从当前位置执行剩余路径的时间 |
| MarkerTranslateAnimator.setAnimatorPosition(int segmentIndex, float ratio) | 新增 | 设置更新当前marker的动画位置（segmentIndex表示更新到latlngs中点串的第几段区间; ratio表示当前segment的比例值） |

#### 2022-12-26 TencentMapSDK_3D_v4.5.11

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.11'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增多边形的镂空功能（镂空描边与多边形外轮廓样式一致，镂空点串之间不允许相交，且点串需在多边形内部）

2.AOI面支持显示/隐藏子点能力，默认显示

3.新增地图的抗锯齿接口，默认不开启，开启后有可能带来一定性能影响

4.gltf模型支持ktx2纹理加载，用于优化模型的摩尔纹问题

##### 修复：

1.修复地图纹理创建失败导致的白屏问题

2.修复在地图级别较大时多边形不绘制的问题

3.优化矢量热力图的部分棱角效果

4.修复多个地图崩溃、异常问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| PolygonOptions.setHolePoints | 新增 | PolygonOptions中配置镂空点串，添加多边形时使用 |
| Polygon.setHolePoints | 新增 | 动态修改多边形内的镂空点串 |
| TencentMapOptions.enableMSAA | 新增 | 地图的开启抗锯齿接口，默认关闭，开启后有可能带来一定性能影响 |
| AOILayer.showSubPois | 新增 | AOI面显示/隐藏子点能力，默认显示，建议在AOI面的加载完成回调中调用 |
|  |  |  |

#### 2022-11-01 TencentMapSDK_3D_v4.5.10

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.10'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.VisualLayer可视化图层支持当前实例的复制能力

2.3D模型支持gltf下的KHR_materials_variants扩展协议，支持模型的动态材质主题切换能力

3.3D模型的骨骼节点支持扩展到256个

4.蜂窝图支持开发者设置数据的基准中心点坐标

##### 修复：

1.修复室内图有概率不展示的问题

2.修复MapView的概率显存泄漏问题

3.修复部分场景下的logo&比例尺展示不正确的问题

4.修复多边形点击回调不正确的问题

5.修复多个地图崩溃、卡死等异常问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| VisualLayer.copy() | 新增 | 可视化图层的实例复制能力 |
| GLModelOverlay.setMonoColor(List monoColor) | 新增 | 设置模型单色模式的颜色值 |
| GLModelOverlay.resetMonoColor() | 新增 | 取消模型的单色模式颜色 |
| GLModelOverlay.getMaterialVariants() | 新增 | 获取全部材质主题信息 |
| GLModelOverlay.setMaterialVariant(int variantIndex) | 新增 | 设置模型使用的材质主题 |
| GLModelOverlay.getCurrentMaterialVariant() | 新增 | 获取当前模型使用的材质主题索引 |
| AggregationOverlayProvider.setGeoReferencePoint(LatLng mGeoReferencePoint) | 新增 | 设置地理基准点, 会用于米到墨卡托单位的转换。如果不设置则默认会使用nodes数据集的中心点 |

#### 2022-08-30 TencentMapSDK_3D_v4.5.9

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.9'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.Marker支持动态设置缩放比例（infoWindow可伴随调整）

2.修改比例尺展示策略，新增比例尺级别变化监听

##### 修复：

1.自车标罗盘方向的图片支持传null

2.修复带透明度的图片显示GroundOverlay颜色不正确的问题

3.修复Kotlin调用地点检索接口的崩溃问题

4.修复其他已知问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| Scale.setScale(float scaleX, float scaleY) | 新增 | 设置缩放系数 |
| Scale.setEqualScale(float scale) | 新增 | 设置等比缩放系数 |
| TencentMap.setOnScaleViewChangedListener(OnScaleViewChangedListener onScaleViewChangedListener) | 新增 | 设置比例尺级别变化监听 |

#### 2022-08-03 TencentMapSDK_3D_v4.5.8

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.8'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.地图俯仰角可开放到75度

2.新增gltf格式的三维模型的骨骼动画、Transform动画

3.支持加载specularGlossiness工作流的模型、透明材质可显示、astc纹理可加载

4.gltf模型支持设置点击回调

5.支持在像素空间放置模型（与地理空间互斥）

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.enableAutoMaxSkew(boolean enabled) | 新增 | 设置最大俯仰角可开放到75度（从16级开始逐步放开到20级） |
| GLModelOverlayProvider.pixelBounds(int width, int height) | 新增 | 支持在像素空间放置模型（与地理空间互斥） |
| GLModelOverlay.playSkeletonAnimation(int index, float speed, boolean autoRepeat) | 新增 | gltf三维模型执行骨骼动画 |
| GLModelOverlay.stopSkeletonAnimation() | 新增 | gltf三维模型停止骨骼动画 |
| GLModelOverlay.getSkeletonAnimationProperties() | 新增 | 获取模型中骨骼动画的属性信息 |
| BaseOverlayProvider.setVectorOverlayLoadedListener(OnVectorOverlayLoadListener listener) | 新增 | 设置可视化图层加载完成回调 |
| BaseOverlayProvider.setVectorOverlayClickListener(OnVectorOverlayClickListener clickListener) | 新增 | 设置可视化图层点击回调 |
| GLModelOverlayProvider.setTransAnimatorEndListener(IAnimatorEndListener transAnimatorEndListener) | 新增 | 设置模型Transform动画结束回调 |

#### 2022-06-06 TencentMapSDK_3D_v4.5.7

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.7'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增gltf格式的三维模型加载功能

2.新增按区域范围拍平建筑物接口

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.setBuildingBlackList(List&lt; LatLngBounds> latLngBounds) | 新增 | 按区域拍平建筑物（传null可恢复） |
| GLModelOverlayProvider | 新增 | gltf三维模型图层配置类 |
| GLModelOverlay | 新增 | gltf三维模型图层 |

#### 2022-05-10 TencentMapSDK_3D_v4.5.6

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.6'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增隐私协议接口，需要设置同意方能使用地图功能

2.扩展MyLocationStyle属性，支持显示定位罗盘、定位标导航引导线

##### 修复：

1.修复安卓路况刷新慢的问题

2.解决特定场景下的异常流量问题

3.修复已知稳定性问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMapInitializer.setAgreePrivacy | 新增 | 设置同意隐私协议, 需在初始化地图之前设置为true才能使用地图功能 |
| MyLocationStyle.setLocationCompass | 新增 | 设置定位罗盘 |
| MyLocationStyle.setLocationNavigationGravityline | 新增 | 设置定位标导航引导线 |
| TencentMap.setLocationCompassHidden | 新增 | 设置隐藏定位罗盘，默认为true |
| TencentMap.setLocationNavigationGravityLineHidden | 新增 | 设置隐藏导航引导线，默认为true |

#### 2022-04-18 TencentMapSDK_3D_v4.5.5.1

##### 审图号：GS(2022)2224 号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.5.5.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增自定义室内面样式设置和清除

2.支持清理地图数据缓存

3.支持poi点击返回poiid和室内poiid

4.新增OAID标识接入

5.Polyline支持设置擦除颜色eraseColor、箭头间距arrowSpacing、描边颜色borderColors

##### 优化：

1.地图渲染能力升级，加载速度、显示效果整体提升

2.地图手势算法优化

##### 修改：

1.更新预置导航样式

##### 修复：

1.修复蜂窝热力图坐标点不准确问题

2.修复路况显示不全的问题

3.修复若干已知稳定性问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| IIndoor.setIndoorCellInfo | 新增 | 批量设置面样式， 仅当此室内图激活时才生效 |
| IIndoor.resetIndoorCellInfo | 新增 | 清除自定义样式， 仅当此室内图激活时才生效 |
| StorageManager.clearMapCache | 新增 | 清除数据缓存接口（此接口必须在地图实例创建前调用，连续地图崩溃时调用) |
| Polyline.setBorderColors | 新增 | 设置描边颜色 |
| Polyline.eraseColor | 新增 | 设置擦除颜色 |
| Polyline.arrowSpacing | 新增 | 设置箭头间距 |
| Polyline.eraseTo | 变更 | 不支持传入下标为 N-1 的最后一个点 |

#### 2021-11-29 TencentMapSDK_3D_v4.4.7

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.7.3'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增点散点图、贴图散点图、轨迹图可视化图层

2.新增TextureMapView透明底图开关

3.Polygon覆盖物支持点击监听

4.不再获取androidId作为设备标识，开发者使用时可通过TencentMapOptions.setCustomUserID(String cuid)传入自定义标识

5.地图缓存数据统一采用沙盒目录，开发者不再需要设置android.permission.WRITE_EXTERNAL_STORAGE权限

##### 修复：

1.弱网环境下鉴权失败的鉴权重试机制

2.修复限制区域范围接口不立即生效的问题

3.修复弱网环境底图数据白块问题

4.修复Polyline线闪烁问题

5.修复其他已知问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMapOptions.setOpaque | 新增 | TencentMapOptions透明底图开关, 默认不透明 |
| TextureMapView.setOpaque | 新增 | TextureMapView透明开关, 默认不透明 |
| TencentMap.setOnPolygonClickListener | 新增 | Polygon覆盖物点击监听 |
| DotScatterPlotOverlayProvider | 新增 | 点散点图层数据配置类 |
| DotScatterPlotOverlay | 新增 | 点散点图层 |
| BitmapScatterPlotOverlayProvider | 新增 | 贴图散点图层数据配置类 |
| BitmapScatterPlotOverlay | 新增 | 贴图散点图层 |
| ScatterLatLng | 新增 | 散点数据类型，用于点散点图、贴图散点图 |
| TrailOverlayProvider | 新增 | 轨迹图图层数据配置类 |
| TrailOverlay | 新增 | 轨迹图图层 |
| TrailLatLng | 新增 | 轨迹图数据类型, 由TimeLatLng数组组成，输入数据需保证按时间戳增序 |
| TimeLatLng | 新增 | 轨迹图单点数据类型, 包含经纬度 + 时间戳 |

#### 2021-10-09 TencentMapSDK_3D_v4.4.6

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.6'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.地图文字支持大小调整（适老化）

##### 修复：

1.修复GroundOverlay透明度、颜色不准确的问题

2.修复限制区域范围不准确的问题

3.修复Marker轮播动画中首张图片不展示的问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.setMapFontSize | 新增 | 地图文字设置尺寸接口。支持5种大小尺寸，支持多实例 |

#### 2021-09-13 TencentMapSDK_3D_v4.4.5.2

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.5.2'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.检索字段补齐：驾车路线规划增加配速信息返回、地点检索新增子地点信息返回

##### 修复：

1.提升地图加载速度

2.修复地图销毁时的概率性崩溃问题

3.修复已知的ANR和异常问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| DrivingParam.trafficSpeed | 新增 | 驾车路线规划新增配速信息 |
| SearchParam.subPois | 新增 | 地点检索新增子地点信息 |

#### 2021-08-16 TencentMapSDK_3D_v4.4.5.1

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.5.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 修复：

1.提升地图稳定性

2.修复偶现的ANR问题

#### 2021-08-09 TencentMapSDK_3D_v4.4.5

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.5'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增海外图设置开关功能，默认开启

2.新增透明底图能力

3.优化去除IMEI隐私信息获取

##### 修复：

1.修复polyline无描边时有黑边问题

2.修复比例尺设置常驻时效果不一致问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.setOverSeaEnable | 新增 | 添加海外图开关 |

#### 2021-07-09 TencentMapSDK_3D_v4.4.3.1

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.3.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.可视化数据图层能力

##### 修复：

1.降低网络库大小

2.线程泄漏问题

3.Polyline更新pattern接口不生效问题

4.Marker和InfoWindow状态绑定问题

5.Marker偶现不展示问题

6.渐变线在线宽属性上的冲突问题

7.GroundOverlay安全边界问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.addVisualLayer | 新增 | 添加数据可视化图层 |
| AdapterType.Halley | 废弃 | Halley库废弃使用 |
| TencentMap.addArcLineOverlay | 删除 | 使用TencentMap.addVectorOverlay替换 |
| TencentMap.updateArcLineOverlay | 删除 | 使用TencentMap.updateVectorOverlay替换 |

#### 2021-05-24 TencentMapSDK_3D_v4.4.2

##### 审图号：GS(2020)1720号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.2'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增可视化图层，支持蜂窝图，热力图和弧线图

##### 修复：

1.数据引擎升级，支持poi数据实时更新

2.修复地图事件传递问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.addVectorOverlay | 新增 | 添加热力和蜂窝矢量图层 |
| TencentMap.updateVectorOverlay | 新增 | 更新热力和蜂窝矢量图层 |
| TencentMap.addArcLineOverlay | 新增 | 添加弧线轨迹图层 |
| TencentMap.updateArcLineOverlay | 新增 | 更新弧线轨迹图层 |
| TencentMap.addVectorHeatOverlay | 废弃 | 添加矢量热力图图层 |

#### 2021-04-26 TencentMapSDK_3D_v4.4.1.1

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.1.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 修复：

1.修复比例尺在切换地图场景下不消失问题

2.修复快速切换logo不生效问题

3.修复一些接口频繁调用导致ANR问题

4.修复ViewInfoWindow修改offset不生效问题

5.修复文件系统列表偶现NPE问题

6.修复华为折叠屏地图事件不处理问题

7.修复稳定性异常问题

#### 2021-03-22 TencentMapSDK_3D_v4.4.1

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增渐变线能力

2.新增Marker与底图poi的碰撞设置

3.新增Marker动态多图切换功能

##### 修复：

1.修复圆的contains功能失效问题

2.修复Marker无法拖动的问题

3.修复InfoWindowAdapter返回的Marker对象不一致问题

4.修复室内添加Polyline首次显示问题

5.修复线在road为false时添加失败问题

6.修复Marker的index和level设置偶现失效问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| BitmapDescriptorFactory.fromBitmaps | 新增 | 支持多图描述 |
| MarkerOptions.collisionBy(MarkerCollisionItem…) | 新增 | 设置可被碰撞的类型，默认无碰撞关系 |
| MarkerOptions.iconLooper(boolean enable) | 新增 | 设置图标轮播模式，默认时长500ms |
| MarkerOptions.iconLooper(boolean enable, int duration) | 新增 | 设置图标轮播模式 |
| MarkerOptions.isAvoidAnnocation() | 删除 | 使用getCollisions替代 |
| Marker.setCollisions(Collision…) | 新增 | 设置碰撞关系 |
| Marker.isCollisionBy(Collision) | 新增 | 判断碰撞关系 |
| Polyline.setPolylineOptions() | 文档 | 标记废弃 |
| Polyline.setGradientEnable(boolean enable) | 新增 | 设置渐变色开关 |
| PolylineOptions.gradient(boolean enable) | 新增 | 设置渐变色开关 |
| Polygon.setOptions() | 文档 | 标记废弃 |

#### 2021-02-03 TencentMapSDK_3D_v4.4.0.1

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.0.1'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 修正：

1.优化CameraChange回调产生大量Message问题

2.修复低性能手机在地图缩放地图时容易出现ANR的问题

3.修复添加GroundOverlay偶现异常

4.修复onTouch事件分发问题

5.修复代码检查缺陷提高稳定性

#### 2020-12-30 TencentMapSDK_3D_v4.4.0

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.4.0'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增：

1.新增圆弧线功能

2.新增最大刷新帧率的调控

3.新增多边形支持虚线

4.新增比例尺淡入淡出开关

5.新增检索服务能力，与官网WebService Api v2.0.10b功能对齐

6.新增地图和RecycleView之间的手势兼容

7.新增Http请求在Q版本以上的地图兼容适配

8.新增指定超时时间进行地图截图功能

##### 修复：

1.修复手绘图闪烁问题

2.修复稳定性问题

3.修复室内白名单解析异常问题

4.修复坐标转化接口频繁调用出现死锁问题

5.修复离线场景的内存泄漏问题

6.修复Bitmap对象回收有效性异常问题

7.修复路口放大图在频繁添加和移除操作场景下，出现NPE异常问题

##### 接口变化：

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.addArc(ArcOptions options) | 新增 | 添加弧线 |
| TencentMap.snapshot(SnapshotReadyCallback callback) | 新增 | 地图截图 |
| TencentMap.snapshot(SnapshotReadyCallback,Bitmap.Config,int) | 新增 | 超时回调地图截图 |
| TencentMap.setMapFrameRate(float frameRate) | 新增 | 设置地图刷新帧率 |
| TencentMapOptions.frameRate(float mapFrameRate) | 新增 | 设置初始化地图刷新帧率 |
| TencentMapOptions.setForceHttps(boolean forceHttps) | 新增 | 设置是否强制使用Https，默认开启 |
| TencentSearch(Context context,String secretKey) | 新增 | 设置检索SK |
| TencentSearch(Context context,String appKey, String secretKey) | 新增 | 设置检索AppKey和SK |
| TencentSearch.setDebuggable(boolean enable) | 新增 | 设置检索调试开关，建议发布时关闭 |
| UiSettings.setScaleViewFadeEnable(boolean enable) | 新增 | 设置比例尺是否淡出 |
| PolygonOptions.pattern(List pattern) | 新增 | 设置ARGB虚线的样式 |
| PolygonOptions.texture(BitmapDescriptor texture) | 新增 | 设置纹理图片 |
| PolygonOptions.textureSpacing(int textureSpacing) | 新增 | 设置纹理间隔 |

#### 2020-11-11 TencentMapSDK_3D_v4.3.9.9

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.9.9'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 修正：

1.修复稳定性问题

#### 2020-09-27 TencentMapSDK_3D_v4.3.9.6

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.9.6'
   // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 优化:

1. 禁止父 View 拦截手势，防止 listview 等控件手势与地图手势发生冲突
2. 优化线属性修改时的性能

##### 修正：

1. 解决离线地图下载数据失败问题
2. 修复离线地图切换城市失效问题
3. 解决地图控件手势失效问题
4. 解决线在多线程操作时可能导致的崩溃
5. 解决已知的内存泄漏
6. 修复地图退出时可能出现的野指针问题  
    
#### 2020-09-10 TencentMapSDK_3D_v4.3.9.4

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.9.4'
    // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 修改：

1. 解决室内图打开时可能的崩溃问题
2. 解决 GroundOverlay 可能触发的野指针问题

#### 2020-09-04 TencentMapSDK_3D_v4.3.9.3

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.9.3'
   // 地图组件库，包括小车平移、点聚合等组件功能，详见开发指南。
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 新增

1. 路况样式支持配置
2. 建筑物展示开关
3. 建筑物 3d 效果开关  
    接口名  
    变更类型  
    描述  
    TencentMap.showBuilding(boolean shown)  
    新增  
    建筑物展示开关  
    TencentMap.setBuilding3dEffectEnable(boolean)  
    新增  
    建筑物 3d 效果开关  
    TencentMapOptions.setTrafficStyle(TrafficStyle trafficStyle)  
    新增  
    在地图初始化时配置路况样式

##### 修改

1. 修复内存泄漏问题
2. 修改接口：  
    接口名  
    变更类型  
    描述  
    TencentMap.setBuildingEnable(boolean use3DStyle)  
    废弃  
    替代接口TencentMap.setBuilding3dEffectEnable(boolean)  
    TencentMap.setBaseMapEnabled(boolean enabled)  
    修改  
    仅控制底图展示效果，不再控制建筑物展示开关

#### 2020-08-05 TencentMapSDK_3D_v4.3.9

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.9'
    //依赖组件库
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

**新增**

1. 动态线能力，支持动态更新一条线的点串
2. Polyline 默认使用圆角
3. 优化Overlay管理
4. 优化海外场景的数据

**修改：**

1. 修复 MapContext 的索引越界问题
2. 修复 Logo 下载过程可能引起的死锁问题
3. 修复 AOI 面 icon 兼容适配问题
4. 修复 MapView 复用时黑屏问题

**接口变化:**

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| Polyline.appendPoint(List) | 新增 | 在原有顶点上附加新的顶点集合 |
| Polyline.appendPoint(LatLng…) | 新增 | 在原有顶点上附加新的顶点数组 |
| PolylineOptions.cap() | 修改 | 默认为true |

#### 2020-07-20 TencentMapSDK_3D_v4.3.8.2

##### 审图号：GS(2018)2236号

##### maven

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.8.2'
   //依赖组件库
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

##### 修改：

1. 解决多边形不显示问题

#### 2020-07-09 TencentMapSDK_3D_v4.3.8.1

##### 审图号：GS(2018)2236号

**maven**

```java
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.8.1'
   //依赖组件库
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

**新增：**

1. 支持AOI面

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| tencentMap.addAoiLayer(java.lang.String poiId, AoiLayerOptions options, AoiLayer.OnAoiLayerLoadListener listener) | 新增 | 添加标注点的区域面 |

2. 支持室内暗色模式

**修改：**

1. 解决 TextureView 在华为手机上不显示问题
2. 解决检索逆地址解析坐标不正确问题
3. 解决魅族手机修改默认字体后地图不能展示问题
4. 修复 GroundOverlay 属性变消失问题
5. 修复解决坐标转换引起的3D模型不展示问题
6. 解决mapview大小变化后，poi 显示不全问题
7. 解决动态路名不刷新问题

#### 2020-06-22 TencentMapSDK_3D_v4.3.7

##### 审图号：GS(2018)2236号

**maven**

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.7'
   //依赖组件库
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

**新增：**

1. 海外图服务支持自定义图源

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| OverSeaTileProvider | 新增 | 自定义海外图源抽象基类 |
| TencentMap.setOverSeaTileProvider(OverSeaTileProvider) | 新增 | 设置自定义海外图源接口 |
| OverSeaSource | 新增 | 海外图源类型 |
| TencentMapOptions.setOverSeaSource(OverSeaSource) | 新增 | 设置默认的海外图源类型 |

#### 2020-06-11 TencentMapSDK_3D_v4.3.5.1

##### 审图号：GS(2018)2236号

**maven**

```groovy
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.5.1'
   //依赖组件库
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
    
}
```

**修改：**

1. 修复已知问题提高稳定性

#### 2020-05-27 TencentMapSDK_3D_v4.3.5

##### 审图号：GS(2018)2236号

##### maven 地址

```java
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.5'
   //依赖组件库
    implementation 'com.tencent.map:sdk-utilities:1.0.6'
}
```

##### 新增

1. 离线地图
2. 蜂窝热力图
3. GroundOverlay
4. 室内蒙层颜色配置
5. sdk内置定位标点击回调

##### 修改

1. 修复自定义字体不生效问题
2. 修复自定义Marker可能出现默认样式的问题
3. 修复 “This message is already in use” 问题

| 接口名 | 变更类型 | 描述 |
| --- | --- | --- |
| TencentMap.getMapComponent(Class)-> T | 新增 | 获取地图组件对象 |
| TencentMap.addVectorHeatOverlay(VectorHeatOverlayOptions)->VectorHeatOverlay | 新增 | 新增蜂窝热力图 |
| TencentMap.addGroundOverlay(GroundOverlayOptions)->GroundOverlay | 新增 | 新增GroundOverlay |
| OfflineMapComponent组件 | 新增 | 离线地图组件 |
| setOfflineMapEnable(boolean enable)->TencentMapOptions | 新增 | 离线地图配置项开关 |
| TencentMap.setIndoorMask(int)->void | 新增 | 室内蒙层颜色配置 |
| TencentMap.setMyLocationClickListener(TencentMap.OnMyLocationClickListener)-void | 新增 | 定位点击回调 |
| MaskLayer | 废弃 | 蒙层模型 |
| MaskLayerOptions | 废弃 | 蒙层配置项 |
| MarkerGroup | 废弃 | 标注组模型 |
| BubbleGroup | 废弃 | 气泡组模型 |
| BubbleOptions | 废弃 | 气泡组配置项 |

#### 2020-04-23 TencentMapSDK_3D_v4.3.4

##### 审图号：GS(2018)2236号

##### maven 地址

```java
//maven 库
repositories {
    maven{
        url "https://oss.sonatype.org/content/groups/public"
    }
}

//module 依赖
dependencies {
    // 地图库
    implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.4'

    // 地图兼容库
    implementation 'com.tencent.map:sdk-compat-v4:4.3.4'
}
```

##### 新增

- 1、支持用户使用 OpenGL 在地图上绘制图形

| 接口 | 说明 |
| --- | --- |
| TencentMap.setCustomRender(CustomRender render) | 设置基于gles2.0的渲染器 该方法可以在地图上添加自定义的3D模型 |
| CustomRender.onDrawFrame() | 地图在渲染时每一帧会回调这个方法，用户应在这里实现自己的绘制 |

- 2、提供地理坐标和渲染坐标系的转换接口：

| 接口 | 说明 |
| --- | --- |
| Projection.glProjectionMatrix() | 获取投影矩阵数组结果，适用于3D绘制场景 |
| Projection.glModelMatrix(PointF point, float scale) | 获得指定地图坐标和缩放比例的模型矩阵 |
| Projection.glPixelRatio() | 获取像素缩放比率 |
| Projection.glViewMatrix() | 获取视图矩阵数组结果，适用于3D绘制场景 |

##### 优化

- 1、地图加载速度提升

#### 2020-03-18 TencentMapSDK_3D_v4.3.3

##### 审图号：GS(2018)2236号

##### maven 地址

```
repositories {
   maven{
    url "https://oss.sonatype.org/content/groups/public"
   }
  }
  //module 依赖
  dependencies {
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.3.2'
  // 地图兼容库
  implementation 'com.tencent.map:sdk-compat-v4:4.3.3.2'
  }
```

##### 新增

- 1.支持开发者设置自定义的 userid:

| 接口 | 说明 |
| --- | --- |
| `TencentMapOptions.setCustomUserID(String cuid)` | 开发者可设置此 id，方便线上问题跟进 |

- 2.支持交通事件展示功能

##### 优化

- 1.比例尺单位使用中文

#### 2020-02-12 TencentMapSDK_3D_v4.3.2

##### 审图号：GS(2018)2236号

##### maven 地址

```
repositories {
   maven{
    url "https://oss.sonatype.org/content/groups/public"
   }
  }
  //module 依赖
  dependencies {
   // 地图库
   implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.2'
   // 地图兼容库
   implementation 'com.tencent.map:sdk-compat-v4:4.3.2'
  }
```

##### 新增

- 1.个性化图层能力开放，使用前需要用户在地图[官网上传数据](http://lbs.qq.com/dev/console/customLayer/create)，审核通过后方可使用。

##### 优化

- 2.优化地图配置，减少地图显示异常情况；

##### 修改

- 3.解决 TileOverlay 移除时小概率出现空指针的问题；

#### 2019-12-18 TencentMapSDK_3D_v4.3.1

##### 审图号：GS(2018)2236号

##### maven 地址

```
repositories {
   maven{
    url "https://oss.sonatype.org/content/groups/public"
   }
  }
  //module 依赖
  dependencies {
   // 地图库
   implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.1'
   // 地图兼容库
   implementation 'com.tencent.map:sdk-compat-v4:4.3.1'
  }
```

##### 优化

- 1.暗色模式效果优化，海外图支持暗色模式，比例尺、指南针等地图内置控件支持暗色模式；

##### 修改

- 1.废弃接口：  
    TencentMap.isBlockRouteEnabled  
    TencentMap.setBlockRouteEnabled  
    UiSettings.setZoomPosition  
    UiSettings.setZoomControlsEnabled  
    UiSettings.isZoomControlsEnabled

#### 2019-11-27 TencentMapSDK_3D_v4.3.0

##### 审图号：GS(2018)2236号

##### maven 地址

```
 repositories {
   maven{
    url "https://oss.sonatype.org/content/groups/public"
   }
  }
  //module 依赖
  dependencies {
   // 地图库
   implementation 'com.tencent.map:tencent-map-vector-sdk:4.3.0'
   // 地图兼容库
   implementation 'com.tencent.map:sdk-compat-v4:4.3.0'
   // 地图工具包
   implementation 'com.tencent.map:sdk-utilities:1.0.5'
  }
```

##### 优化

- 1、解决无障碍模式下的 crash 问题
- 2、解决 infowindow 未保存室内状态问题
- 3、解决 ViewInfowindow 刷新时的空指针问题
- 4、解决 LineText 在 armv7a 架构上无法移除问题

##### 修改

- 1、解决已知问题，提高稳定性；

##### 新增

- 1.、统一底图类型入口 TencentMap.setMapType(int mapType)，底图类型目前共三种：TencentMap.MAP_TYPE_NORMAL、TencentMap.MAP_TYPE_DARK、TencentMap.MAP_TYPE_SATELLITE;
- 2、废弃 TencentMap.setSatelliteEnabled(boolean enable)，请使用 TencentMap.setMapType(TencentMap.MAP_TYPE_SATELLITE);
- 3、废弃 TencentMap.isSateLiteEnable(), 请使用 TencentMap.getMapType();

#### 2019-11-13 TencentMapSDK_3D_v4.2.9

##### maven 地址

```
 url "https://oss.sonatype.org/content/groups/public"
  地图库
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.2.9'
  地图兼容库
  implementation 'com.tencent.map:sdk-compat-v4:4.2.9'
  地图工具包
  implementation 'com.tencent.map:sdk-utilities:1.0.5'
```

##### 修改

- 1、解决已知问题，提高稳定性；

##### 新增

- 1、发布地图工具包，支持点聚合和 marker 平移动画；

#### 2019-10-16 TencentMapSDK_3D_v4.2.8

##### maven 地址

```
 url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.2.8'
  地图兼容库:
  implementation 'com.tencent.map:sdk-compat-v4:4.2.8'
```

##### 修改

- 1、解决 Android Q 可能白屏的问题；
- 2、解决已知问题，提高稳定性；

##### 优化

- 1、优化 InfoWindowAdapter 处理逻辑；

#### 2019-09-04 TencentMapSDK_3D_v4.2.7

##### maven 地址

```
 url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.2.7'
  地图兼容库:
  implementation 'com.tencent.map:sdk-compat-v4:4.2.7'
```

##### 新增

- 1、支持沿 polyline 展示的文字功能  
    接口  
    说明  
    PolylineOptions.text(Text text)  
    沿创建的 polyline 展示文字，满足导航场景下动态路名需求。 注：只要调用 TencentMap.addPolyline(PolylineOptions) 构造出 Polyline 实例就不可以再调用 Polyline.setPoints(List) 修改 Text 展示的路径，只能创建新的 Polyline  
    Text 支持的属性：  
    接口  
    说明  
    Builder.color(int color)  
    颜色  
    Builder.strokeColor(int color)  
    描边颜色  
    Builder.size(int size)  
    文字大小  
    Builder.priority(TextPriority priority)  
    文字间优先级关系
- 2、支持 ipv6

##### 修改

- 1、解决单指双击缩放地图时级别变化不连贯问题;
- 2、解决 ViewInfowindow 不能移除问题。从这个版本开始，用户在使用 InfoWindowAdapter 返回自定义的 view 时，应保证每个 marker 返回自己的 infowindow view;
- 3、修复 onCameraChangeFinish 回调可能返回多次问题；

##### 优化

- 1、Polyline 置灰接口效率优化，避免出现闪烁现象；
- 2、优化 sdk 包体积。其中资源文件 20k；精简 so 库 200 k，代码段精简 11%；

#### 2019-08-14 TencentMapSDK_3D_v4.2.6.2

##### maven 地址

```
- url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.2.6.2'
  地图兼容库:
  implementation 'com.tencent.map:sdk-compat-v4:4.2.6.2'
```

##### 新增

- 1、限制地图区域  
    接口  
    说明  
    TencentMap.setRestrictBounds(LatLngBounds restrictBounds, RestrictBoundsFitMode fitMode)  
    此接口同时会限制地图的最小缩放级别，用户还可以通过 {@link TencentMap#setMinZoomLevel(int)} 修改自己需要的最小缩放级别获取需要的展示效果  
    RestrictBoundsFitMode 为用户提供了两种限制屏幕中区域的方式：  
    枚举  
    说明  
    FIT_WIDTH  
    此模式会以 bounds 宽度为参考值限制地图的控制区域，在最小限制级别时 bounds 的纵向区域可能显示不完整, 可调用 TencentMap.setMinZoomLevel(int) 修改最小限制级别以展示完整的区域  
    FIT_HEIGHT  
    此模式会以 bounds 高度为参考值限制地图的控制区域，在最小限制级别时 bounds 的横向区域可能显示不完整, 可调用 TencentMap.setMinZoomLevel(int) 修改最小限制级别以展示完整的区域

##### 修改

- 1、Android Q 兼容性优化
- 2、 当用户通过 CameraUpdateFactory.newLatLngBounds 获取到的 CameraUpdate 为参数调用 TencentMap.moveCamera 或 TencentMap.animateCamera 接口修改地图视野时，不再修改地图的旋转角度和倒伏角度。
- 3、修复与导航 sdk 兼容性问题
- 4、解决已知问题，提高稳定性

##### 优化

- 1、精简 sdk 体积，降低 9%

#### 2019-07-24 TencentMapSDK_3D_v4.2.5

##### maven 地址

```
url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.2.5'
```

##### 新增

- 1、支持 ViewInfoWindow，marker 的 infoWindow 可以直接以 view 实现。开发者可通过该接口在infoWindow中添加Gif或View动画。  
    接口名称:MarkerOptions.viewInfoWindow(boolean enabled)  
    接口说明:设置此 marker 的 infoWindow 是否用 view 实现 infoWindow
- 2、添加检索功能 地图数据检索能力封装了 [lbs.qq.com](http://lbs.qq.com) 提供的 webservice 接口, 上线使用时应先[申请配额](https://lbs.qq.com/console/myquota.html?console=myquota)，避免因配额问题导致的 app 异常。目前地图 sdk 提供的检索功能包括  
    • 地点搜索  
    • 关键词输入提示  
    • 逆地址解析（坐标位置描述）  
    • 地址解析（地址转坐标）  
    • 行政区划  
    • 坐标转换  
    • 路线规划服务

##### 修改

- 1、 热力图接口标准化开放，如果用户希望使用旧版热力图接口可引入腾讯地图兼容库 tencent-mapsdk-compat-v4 包。用户可使用压缩包中提供的 jar 包或者使用 maven 引入项目  
    依赖库名称：  
    implementation ‘com.tencent.map:sdk-compat-v4:4.2.5’  
    用户需要使用 tencent-mapsdk-compat-v4 库中提供的 compat 类才能调用 comapt 库中提供的各种兼容方法，主要类的对应关系如下：  
    原始类  
    兼容类  
    MapFragment  
    MapFragmentCompat  
    MapRenderLayer  
    MapRenderLayerCompat  
    MapView  
    MapViewCompat  
    SupportMapFragment  
    SupportMapFragmentCompat  
    TencentMap  
    TencentMapCompat  
    TextureMapView  
    TextureMapViewCompat

##### 优化

- 1、3D室内图展现效果优化，欢迎开发者合作接入，详情可查看[室内位置服务解决方案](https://lbs.qq.com/lbsindoor/home/index.html)。

#### 2019-06-17 TencentMapSDK_3D_v4.2.4

##### maven 地址

```
- url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  implementation 'com.tencent.map:tencent-map-vector-sdk:4.2.4'
```

##### 新增

- 1、支持自定义字体
- 2、TileOverlay 接口

##### 修改

- 1、线宽默认为 9dp
- 2、适配 Android Q
- 3、修改指南针开关行为，不再与地图状态关联；指南针样式修改  
    影响接口：  
    设置是否显示指南针  
    @param flag 是否显示：true 显示 false 隐藏  
    public void setCompassEnabled(boolean flag)
- 4、3d 楼块展示效果开关不再与地图状态关联；  
    影响接口：  
    设置是否显示3D建筑  
    @param use3DStyle 是否使用3D的模式绘制楼快，默认是true  
    public void setBuildingEnable(boolean use3DStyle)

#### 2019-04-28 TencentMapSDK_3D_v4.2.3.1

##### 修改

- 1、修改 support 库版本为 28.0.0

##### maven 地址：

```
url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.2.3.1'；
```

#### 2019-03-25 TencentMapSDK_3D_v4.2.3

##### 新增

- 1、步行路线规划功能，详细说明参见 javadoc com.tencent.lbssearch 包下的接口

> 1. 获取路线规划接口：  
>     TencentSearch.getRoutePlan(RoutePlanningParam param, HttpResponseListener listener)：
> 2. 步行路线规划参数设置：  
>     RoutePlanningParam.from(LatLng from)  
>     [RoutePlanningParam.to](http://RoutePlanningParam.to)(LatLng to)
> 3. 步行路线规划结果：  
>     WalkingResultObject.Result 使用方法参见 demo。

##### 修改

- 1、修复已知问题，提高稳定性

##### maven 地址：

```
 url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.2.3'；
```

#### 2019-01-28 TencentMapSDK_3D_v4.2.2

##### 新增

- 1、Polyline 支持设置擦除颜色 PolylineOptions.eraseColor(int eraseColor)

##### 修改

- 1、解决已知问题，提高稳定性

##### maven 地址：

```
url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.2.2'；
```

#### 2018-12-24 TencentMapSDK_3D_v4.2.1

##### 修改

- 1、 升级渲染引擎
- 2、升级路况服务，减少流量，提高准确度
- 3、poi 文字可点，提高底图 poi 选中成功率
- 4、 同层渲染&TextureMapView帧率优化
- 5、 最大级别调整为20级
- 6、比例尺显示级别与IOS对齐，添加消失动画
- 7、 修复已知问题，提高稳定性

##### maven 地址：

```
 url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.2.1'；
```

#### 2018-10-15 TencentMapSDK_3D_v4.1.4.1

##### 新增

- 1、支持无障碍

##### 修改

- 1、优化地图抛掷手势，延长动画时间
- 2、手指落下时，停止地图视野动画
- 3、解决已知问题，提高稳定性

#### 2018-09-13 TencentMapSDK_3D_v4.1.3

##### 新增

- 1、支持[个性化地图配置](https://lbs.qq.com/console/customized/log/#link-two)

##### 修改

- 1、优化 onCamreaChange 回调

#### 2018-08-31 TencentMapSDK_3D_v4.1.2

##### 修改

- 1、适配 Android P
- 2、修复已知问题，提高稳定性

#### 2018-08-06 TencentMapSDK_3D_v4.1.1

##### 新增

- 1、infoWindow 支持偏移  
    MarkerOptions.infoWindowOffset(int offsetX, int offsetY)
- 2、newLatLngBounds并保持中心点不变接口  
    CameraUpdateFactory.newLatLngBoundsWithMapCenter(LatLngBounds latLngBounds, LatLng mapCenter, int padding)

#### 2018-07-09 TencentMapSDK_3D_v4.1.0

##### 新增

- 1、 提供多 infowindow 开关接口

> 1）TencentMap.enableMultipleInfowindow(boolean isEnable)
> 2）TencentMapOptions.setMultipleInfoWindowEnable(boolean isEnable);

##### 修改

- 1、修改设置纹理线方法，支持通过 BitmapDescriptor 设置纹理

> PolylineOptions.colorTexture(BitmapDescriptor bitmapDescriptor)

- 2、修复已知问题，提高稳定性

#### 2018-06-07 TencentMapSDK_3D_v4.0.10.1

##### 新增

- 1.TecentMap

> 1）提供根据指定地图覆盖物缩放到合适地图范围接口:
> public CameraPosition calculateZoomToSpanLevel(List elements, List points, int leftPadding, int rightPadding, int topPadding, int bottomPadding)；

- 2.UiSettings

> 1）提供 logo 缩放接口：
> public void setLogoScale(float logoScale)；
> 2）提供 logo 位置修改接口：
> public final void setLogoPosition(int logoAnchor , int[] marginParams)；

- 3.MarkerOption

> 1）提供 marker 快速加载接口：
> public void fastLoad(boolean fastLoad)；

##### 修改

- 1、优化网络
- 2、修复已知问题，提高稳定性

#### 2018-04-27 TencentMapSDK_3D_v4.0.9

##### 修改

- 1、修复已知问题，提高稳定性

#### 2018-03-08 TencentMapSDK_3D_v4.0.8.1

##### 修改

- 1、修改样式更新逻辑
- 2、其他已知问题修复，提高稳定性
- maven 地址：

```
 url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.0.8.1'；
```

#### 2018-01-16 TencentMapSDK_3D_v4.0.7.1

##### 修改

- 1、默认关闭封路效果

#### 2018-01-08 TencentMapSDK_3D_v4.0.7

##### 新增

- 1、增加封路展示  
    TencentMap 类：  
    setBlockRouteEnabled(boolean enable)  
    isBlockRouteEnabled()
- 2、 增加设置是否以中心点缩放的接口  
    UiSettings类  
    setGestureScaleByMapCenter(boolean scaleByMapCenter)

##### 修改

- 1、修改地图 logo
- 2、其他已知问题修复

##### maven 地址：

```
url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.0.7'；
```

#### 2017-12-04 TencentMapSDK_3D_v4.0.5.1

##### 修改

- 1、修复一个内存泄漏；

##### maven 地址：

```
url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.0.5.1'；
```

#### 2017-11-27 TencentMapSDK_3D_v4.0.5

##### 修改

- 1、修复已知问题；

#### 2017-10-12 TencentMapSDK_3D_v4.0.3.2

##### 新增

- 1、新增 maven 配置腾讯地图sdk方式  
    maven 地址：

```
url "https://oss.sonatype.org/content/groups/public"
  依赖库名称：
  compile 'com.tencent.map:tencent-map-vector-sdk:4.0.3.2'；
```

##### 修改

- 1、修改 logo；

#### 2017-09-18 TencentMapSDK_3D_v4.0.3.1

##### 修改

-1 、修复偶现崩溃；

#### 2017-09-04 TencentMapSDK_3D_v4.0.3

##### 修改

- 1.onCameraChangeFinished 回调接口表现改为只有手指离开地图才会回调；
- 2.修复其他 bug；

#### 2017-08-11 TencentMapSDK_3D_v4.0.2

##### 新增

- 1.LocationSource 定位三态；
- 2.Polyline 增加描边支持；
- 3.Polyline 增加虚线绘制支持；
- 4.缩放级别最大由 19 级调整为 20 级；

##### 修改

- 1.修复部分手机截图问题；
- 2.优化性能；
- 3.OnMapLoaded 回调强制在主线程回调；
- 4.修复 newLatLngBoundsRect 显示不正确问题；
- 5.缩小 logo 默认尺寸；
- 6.图形绘制长度单位由 dp 调整为 px;

#### 2017-06-19 TencentMapSDK_3D_v4.0.0

- 4.0.0版全新重构，性能、稳定性全面提升。

##### 修改

- 1、TecentMap  
    1）TencentMap.DataFetcher接口去除；  
    2）TencentMap.InfoWindowAdapter接口中，去除了 View getInfoWindowPressState(Marker marker)接口；  
    3）TencentMap.OnMyLocationButtonClickListener接口去除；  
    4）TencentMap.ScreenShotReadyCallback接口改变为TencentMap.SnapshotReadyCallback；  
    5）animateToNaviPosition/animateToNaviPosition2相关接口的去除；  
    6）calcuteZoomToSpanLevel接口去除；  
    7）calNaviLevel/calNaviLevel2接口去除；  
    8）getScreenShot(TencentMap.ScreenShotReadyCallback)接口改变为snapshot(SnapshotReadyCallback)接口；  
    9）getScreenShot(TencentMap.ScreenShotReadyCallback，Bitmap.Config)接口改变为snapshot(SnapshotReadyCallback,Bitmap.Config)接口；  
    10）setCompassExtraPadding(int)接口去除；  
    11）setDataFetcher(TencentMap.DataFetcher)接口去除；  
    12）setNaviFixingProportion(float, float)/setNaviFixingProportion2D(float, float)接口去除；  
    13）setOnMyLocationButtonClickListener(TencentMap.OnMyLocationButtonClickListener)接口去除；
- 2、CameraUpdateFactory

> 1）CameraUpdate newLatLngBounds(LatLngBounds, int, int, int)接口去除；

- 3、MapFragment

> 1）去除MapFragment newInstance(android.content.Context)/MapFragment newInstance(TencentMapOptions,android.content.Context)接口；

- 4、SupportMapFragment

> 1）SupportMapFragment newInstance(TencentMapOptions, android.content.Context接口去除；

- 5、TencentMapOptions

> 1）TencentMapOptions目前为一些常量值的存储类，包括比例尺、logo以及缩放控件的位置常量；

- ６、UiSettings

> 1）void showScaleView(boolean)改为setScaleViewEnabled(boolean)；

- 7、NetUtil

> 1）UpdateTrafficTimer接口去除；

- 8、CameraPosition.Builder

> 1）rotate(float)改变为 bearing(float)；
> 2）skew(float)改变为tilt(float)；

- 9、Marker

> 1）float getRotateAngle()接口去除；
> 2）boolean isNaviState()接口去除；
> 3）setRotateAngle(float)接口去除；

- 10、MarkerOptions

> 1）float getRotateAngle()接口去除；
> 2）rotateAngle(float)接口去除；
> 3）is3D()接口改为isFlat()；
> 4）is3D(boolean)接口改为flat(boolean)；

- 11、NetUtil类去掉
- 12、Polygon

> 1）isGeodesic()接口和setGeodesic(boolean)接口去除；

- 13、PolygonOptions

> 1）isGeodesic()接口和setGeodesic(boolean)接口去除；

- 14、Polyline

> 1）isGeodesic()接口和setGeodesic(boolean)接口去除；
> 2）setDottedLineTexture(java.lang.String)接口去除；

- 15、PolylineOptions

> 1）isGeodesic()接口和setGeodesic(boolean)接口去除；

##### 新增

- 1、TencentMap

> 1）新增接口void setMyLocationStyle(MyLocationStyle)；

- 2、Polyline

> 1）增加接口void setColorTexture(String strTextureName, int rowCount)；
> 2）增加接口void setLineCap(boolean)/boolean getLineCap()；
> 3）增加接口 void insertPoint(int index, LatLng point)；

- 3、Polygon

> 1）新增接口boolean contains(LatLng point)；

- 4、Circle

> 1）新增接口boolean contains(LatLng latLng)；

- 5、Marker

> 1）新增接口void setFixingPoint(int x, int y)，void setFixingPointEnable(boolean)；

- 6、UiSettings

> 1）新增接口 void setFlingGestureEnabled(boolean)；
> \
> 2）新增接口 void setLogoPosition(int)；
> \
> 3）新增接口void setZoomPosition(int)；
> \
> 4）新增接口setLogoPositionWithMargin(int,int,int,int,int)；
> \
> 5）新增接口void setScaleViewPosition(int)；
> \
> 6）新增接口void setScaleViewPositionWithMargin(int,int,int,int,int)；
> \
> 7）新增接口void setCompassExtraPadding(int)；

#### 2016-12-19 TencentMapSDK_3D_v3.0.6

##### 修改

- 1.修复bug；

##### 新增

- 1.增加崩溃上报机制，要开启这一功能需用户在 manifest 文件中添加 android.permission.READ_LOGS 权限，以帮助我们更好地提高地图稳定性;
- 2.全面升级为 HTTPS 服务;

#### 2016-10-24 TencentMapSDK_3D_v3.0.5

##### 修改

- 1.修复部分机型BitmapUtil报参数异常；
- 2.修复 Polyline 点集设置空时，点击事件报空指针；
- 3.修复部分机型 so 加载失败问题，提高兼容性；
- 4.修复绘制 ScaleMarker 时部分机型报参数异常；
- 5.修复 marker 的 TranslateAnimation 不生效问题；
- 6.修复 animateCamera 和 moveCamera 调用 rotateTo 及 zoomBy 的效果不一致问题；
- 7.修复 polyline zindex 值不生效问题；
- 8.修复 marker.isInfoWindowShown 始终返回 true；

#### 2016-09-19 TencentMapSDK_3D_v3.0.4

##### 修改

- 1.修复部分机型底图白斑问题；
- 2.修复截图功能逻辑，地图完全加载后再进行截图操作；
- 3.修复hideInfoWindow在 marker 点击时无效的问题；

##### 新增

- 1.支持虚线及虚线样式设置；

#### 2016-05-10 TencentMapSDK_3D_v3.0.3

##### 修改

- 1.使用新版引擎；
- 2.修复Android 6.0 兼容问题；

#### 2016-03-16 TencentMapSDK_3D_v3.0.16645

##### 修改

- 1.部分地区不能正常显示问题；

#### 2015-12-31 TencentMapSDK_3D_v3.0.16456

##### 发布

- 1.支持地图显示、视角旋转；
- 2.支持3D楼块显示；
- 3.支持添加marker；
- 4.支持图形绘制；
- 5.支持实时交通；
- 6.支持热力图；

### 1.54 合规说明

#### 腾讯地图SDK合规说明

尊敬的开发者：

感谢您选择使用腾讯地图SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为 **“未明示收集使用个人信息的目的、方式和范围”** ，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯地图SDK开发、运营您的App时，应当在使用腾讯地图SDK产品/服务前向App的最终用户披露腾讯地图SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯地图SDK的相关服务，具体合规要求参见[《腾讯地图地图SDK个人信息保护规则》](https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40)。

###### 详细说明

为帮助使用Android 地图 SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《Android 地图 SDK接入使用说明文档》（以下简称“文档”），便于您使用Android 地图 SDK 过程中符合相应的合规要求。请您在接入、使用Android 地图 SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/androidMapSDK/download/3dDownload](https://lbs.qq.com/mobile/androidMapSDK/download/3dDownload)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅Android参考示例：

| <!--CODEINLINE-->
第三方SDK名称：Android地图SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：提供地图服务，帮助构建LBS应用程序

处理的个人信息类型：网络类型、设备型号、手机屏幕密度、尺寸、操作系统及版本、IP地址 、OAID

实现SDK产品功能所需的权限：网络权限、网络可用性权限

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/androidMapSDK/developerGuide/androidSummary

处理方式（可选披露）：信息加密后通过HTTPS方案传输。

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/AgreePrivacy)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数 MapView、TextureMapView、MapRenderLayer  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/configuration)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/showMap)查看详细操作指引。
  - 指导建议  
      请您重点关注，在APP安装、运行和使用相关功能时，您应遵从国家相关法律法规、监管政策及标准的要求，收集用户个人信息或申请敏感权限，不得存在以下违规行为：  
      (1)  
      未经用户同意不得收集任何个人信息。  
      (2)  
      非服务所必需或无合理应用场景下，用户拒绝相关授权申请后，应用不得自动退出或关闭。  
      (3)  
      在用户明确拒绝权限申请后，APP不应向用户频繁弹窗或反复申请开启与当前服务场景无关的权限、影响用户正常使用，建议掌握合适时机申请敏感权限，不得影响其他功能可用。  
      (4)  
      不得未明确告知用户索取权限的目的和用途。  
      (5)  
      APP首次打开或运行中，未见使用权限对应的相关功能或服务时，不应提前向用户弹窗申请开启敏感权限。
5. Demo的使用说明  
    为了帮助您快速了解、体验SDK功能，我们向您提供SDK Demo，仅供您参考，不做为正式产品。请您理解，由于Demo运行方式与正式APP运行方式有所差异，为实现Demo正常运行以便向您提供尽可能全面的SDK功能体验，我们在Demo中引用了部分依赖库，且仅限于在Demo场景下使用。当您接入正式SDK产品时请按照SDK正式集成文档进行操作。

| <!--CODEINLINE-->
<-以下为demo场景用到的权限/信息参数/第三方SDK，不是必须的，SDK本身功能不需要>
<!-- Demo中使用了腾讯地图 sdk, 腾讯地图 sdk 还要求的以下权限 -->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />

<!--/CODEINLINE--> |
| --- |

6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入Android 地图 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入Andorid 地图 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当Android 地图 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的Android 地图 SDK升级到最新版本。
  - 其他国家相关法律法规、监管政策及标准的要求。
  - [《个人信息保护法》](http://www.npc.gov.cn/npc/c30834/202108/a8c4e3672c74491a80b53a172bb753fe.shtml)
  - [《工业和信息化部关于开展信息通信服务感知提升行动的通知》](http://www.gov.cn/zhengce/zhengceku/2021-11/06/content_5649420.htm)
  - [《工业和信息化部关于开展纵深推进APP侵害用户权益专项整治行动的通知》](http://www.gov.cn/zhengce/zhengceku/2020-08/02/content_5531975.htm)
  - [《工业和信息化部关于开展APP侵害用户权益专项整治工作的通知》](http://www.gov.cn/xinwen/2019-11/07/content_5449660.htm)
  - [《App违法违规收集使用个人信息行为认定方法》](http://www.cac.gov.cn/2019-12/27/c_1578986455686625.htm)
  - [《App违法违规收集使用个人信息自评估指南》](http://pip.tc260.org.cn/jbxt/privacy/detail/20190302114600934277)
  - [《常见类型移动互联网应用程序必要个人信息范围规定》](http://www.gov.cn/zhengce/zhengceku/2021-03/23/content_5595088.htm)
  - [《GB/T 35273-2020信息安全技术个人信息安全规范》](http://c.gb688.cn/bzgk/gb/showGb?type=online&hcno=4568F276E0F8346EB0FBA097AA0CE05E)
  - [《网络安全标准实践指南—移动互联网应用程序（App）使用软件开发工具包（SDK）安全指引》](https://www.tc260.org.cn/front/postDetail.html?id=20201126161240)
  - [《网络安全标准实践指南—移动互联网应用程序（App）系统权限申请使用指南》](https://www.tc260.org.cn/front/postDetail.html?id=20200918163359)

###### 隐私政策说明

1. 确保已使用最新版本的腾讯位置服务SDK
2. 您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3. 您务必告知App用户您的App使用了腾讯地图SDK服务，如在使用APP前以文字的方式告知用户为了使用地图、导航、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯地图SDK服务。

## 2. Android定位SDK

> 原文：https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoOverview
> 收录页面：18 篇（按官网左侧文档树顺序）

### 2.1 概述

- **定位SDK场景示例中心上新！可访问：[https://mapapi.qq.com/web/lbsComponents/v/index-v2-standalone.html](https://mapapi.qq.com/web/lbsComponents/v/index-v2-standalone.html)**

腾讯定位SDK是一套基于Android 4.4及以上版本设备的应用程序接口。通过该接口，您可以轻松使用腾讯定位服务，构建LBS应用程序。

定位SDK包括GPS定位与网络定位，实现了经纬度坐标偏转与当前位置的POI名称、地址或者行政区划的查询。采用了移动缓存策略，节省流量与电量。

SDK名称：腾讯地图定位 SDK

开发者：深圳市腾讯计算机系统有限公司

版本：7.6.1.9

主要功能：连续定位、单次定位、地理围栏、场景定位、惯导、北斗定位等

个人信息处理规则：[https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)

使用说明：[https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoCreat](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoCreat)

参考手册：[https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide)

---

#### 产品优势

##### 性能稳定可靠

- **日请求次数**：1800 亿+
- **服务可靠性**：99.99%
- **定位成功率**：99.2%

##### 数据覆盖广泛

- **Wi-Fi 数据**：19 亿
- **基站数据**：2.3 亿
- **日更新数据占比**：85%

##### 多源融合定位

集成 GNSS、Wi-Fi、基站、传感器等多种定位源，通过智能融合算法，提供高精度、高可用的定位结果。

##### 北斗单模定位

针对银行、金融、政务等高安全、高保密行业场景，提供北斗单模定位能力。开发者可选择仅使用北斗卫星系统信息进行定位，为用户提供更安全、更可控的定位服务。

##### 步骑行惯导

在 GPS 定位的基础上，融合加速度计、陀螺仪等传感器信号进行位置推导，专为步行和骑行场景优化，提供更平滑、更连续的定位轨迹。

##### 场景化定位策略

针对导航、运动、签到等不同业务场景，提供预设的定位策略配置，开发者无需手动调优参数即可获得最佳定位体验。

#### 主要功能

| 功能 | 说明 |
| --- | --- |
| **连续定位** | 按设定的时间间隔持续获取位置更新，适用于轨迹记录、实时导航等场景 |
| **单次定位** | 快速获取一次当前位置后自动停止，适用于签到、定位搜索等轻量场景 |
| **场景定位** | 针对导航、运动、出行等特定场景预设的定位策略，开箱即用 |
| **后台定位** | 应用退至后台后持续获取位置信息，支持前台服务通知配置 |
| **地理围栏** | 设定圆形或多边形区域，当设备进出围栏时触发回调通知 |
| **步骑行惯导** | 在 GPS 定位基础上融合传感器信号进行位置推导，提升步行和骑行场景的定位连续性与平滑度 |
| **北斗定位** | 支持北斗单模定位，面向银行、金融等高安全行业提供更安全可控的定位服务 |
| **辅助功能** | 提供两点距离计算、圆形区域判断、定位来源识别（GPS/网络）等实用工具方法 |

#### 适用场景

- **出行打车**：精准定位上车点和目的地，优化司乘匹配效率
- **外卖配送**：实时追踪骑手位置，为用户提供配送进度展示
- **运动健身**：记录跑步、骑行轨迹，结合惯导能力提供平滑运动路线
- **社交应用**：实现"附近的人"、实时位置分享等 LBS 社交功能
- **智能硬件**：儿童手表、宠物追踪器等设备的持续定位与围栏告警
- **物流追踪**：货物运输全程位置监控，结合地理围栏实现到站提醒

#### 文档适用对象

本文档适合具有一定 Android 编程经验并了解面向对象概念的开发者。建议开发者对地图产品和 LBS 服务有基本了解。

#### 兼容性

支持Android 4.4及以上系统。

### 2.2 创建工程

#### 获取AppKey

1.进入[控制台](https://lbs.qq.com/dev/console/application/mine)进行选择我的应用并创建应用

![](http://p.qpic.cn/lbsconsole/0/45bbe000cfa73a2fe0793f419ab5835b/0)

2.填写应用信息并勾选使用条款：

![](http://p.qpic.cn/lbsconsole/0/047f2f55b67aaab1103bb8c8c5578dce/0)

3.如果只需要使用定位功能，不需要对AppKey做额外设置。

![](http://p.qpic.cn/lbsconsole/0/c5a4bd7a3ac2c771e755232207be72d2/0)

#### 配置AppKey

```java
<application>
    ...
    <meta-data android:name="TencentMapSDK" android:value="您申请的Key" />
</application>
//代码中动态配置appkey
TencentLocationManagerOptions.setKey("您申请的Key")
```

#### Eclipse配置工程

下载定位SDK压缩包后，将其中的jar包和so放到工程libs目录下。so可以依据App目标兼容的CPU架构自行添加。

![](http://p.qpic.cn/lbsconsole/0/2a484d79eb29048451e7d99fc1642014/0)

#### Android Studio配置工程

Android Studio的配置方式有两种：

**方法1：主动添加SDK**

a)将jar放在libs目录下，配置gradle

![](http://p.qpic.cn/lbsconsole/0/8c78bc0160eb6e426797ac83c9dba1c9/0)

在 build.gradle 文件的 dependencies 中配置

compile fileTree(include: [’*.jar’], dir: ‘libs’)

![](http://p.qpic.cn/lbsconsole/0/d872d7ca63b05dc57e8cadce3c3f7f99/0)

b)将so放在jniLibs目录下

![](http://p.qpic.cn/lbsconsole/0/7a1c1595f3a17875f293b78526d4f5e2/0)

**方法2：Gradle配置引用**

a)修改根目录gradle配置

![](http://p.qpic.cn/lbsconsole/0/b53fca0c92067c9f88c451617dd598f2/0)

增加配置如下：

```java
allprojects {
    repositories {
        jcenter()
        google()
        mavenCentral()
    }
}
```

b)修改工程目录gradle配置

![](http://p.qpic.cn/lbsconsole/0/d8b39719df9c042e489f296ac1bdc3c2/0)

在 build.gradle 文件的 dependencies 中增加配置

```java
implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.8'
```

建议用户使用这种方式接入SDK。这里的7.6.1.8代表SDK版本号，引入高版本SDK可以通过提高版本号实现。版本更新可以通过查看[此页面](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoDownload)检查是否有新版本。

#### 代码混淆

如果需要混淆您的工程，请在module里找到proguard-rules.pro文件，添加如下混淆脚本：

```java
-keepattributes *Annotation*
-keepclassmembers class ** {
    public void on*Event(...);
}
-keep public class com.tencent.location.**{
    public protected *;
}
-keepclasseswithmembernames class * {
    native <methods>;
}
-keep class c.t.**{*;}
-keep class com.tencent.map.geolocation.**{*;}
-keep class com.tencent.tencentmap.lbssdk.service.*{*;}
-keep class com.tencent.tencentmap.lbssdk.officialservice.*{*;}
-dontwarn  org.eclipse.jdt.annotation.**
-dontwarn  c.t.**
-dontwarn  android.location.Location
-dontwarn  android.net.wifi.WifiManager
-dontnote ct.**
```

#### 权限配置

请在manifest文件下配置如下权限：

```java
<!-- 通过GPS得到精确位置 -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
<!-- 通过网络得到粗略位置 -->
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
<!-- 访问网络，某些位置信息需要从网络服务器获取 -->
<uses-permission android:name="android.permission.INTERNET"/>
<!-- 访问WiFi状态，需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>
<!-- 修改WiFi状态，发起WiFi扫描, 需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_WIFI_STATE"/>
<!-- 访问网络状态, 检测网络的可用性，需要网络运营商相关信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>
<!-- 访问网络的变化, 需要某些信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE"/>
<!-- 蓝牙扫描权限 -->
<uses-permission android:name="android.permission.BLUETOOTH"/>
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN"/>
<!-- 前台service权限 -->
<uses-permission android:name="android.permission.FOREGROUND_SERVICE"/>
<!-- 后台定位权限 -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION"/>
<!-- A-GPS辅助定位权限，方便GPS快速准确定位 -->
<uses-permission android:name="android.permission.ACCESS_LOCATION_EXTRA_COMMANDS"/>
```

随着Android版本的升级，权限使用方面也有变动，具体可参考实用文档中针对Android各个版本的适配文档。

定位服务是一个重度依赖用户授权的功能，因此在App设计时必须充分考虑获取用户权限的方式，合理引导用户授予权限。

### 2.3 快速开始

本文档帮助您在完成工程配置后，用最少的代码快速跑通定位功能。

> 如果尚未完成 Key 申请、Gradle 依赖、权限配置等工程准备工作，请先参考 [创建工程](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoCreat)。

---

#### 隐私合规（必须）

在调用 SDK 任何接口前，**必须**先完成隐私合规设置，否则 SDK 将无法正常工作：

```java
TencentLocationManager.setUserAgreePrivacy(true);
```

详见 [隐私合规接口](https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide)。

#### 连续定位

```java
// 1. 获取定位管理器实例（建议全局复用，避免反复创建）
TencentLocationManager manager = TencentLocationManager.getInstance(context);

// 2. 配置定位请求
TencentLocationRequest request = TencentLocationRequest.create();
request.setInterval(5000);        // 定位间隔 5 秒
request.setAllowGPS(true);        // 允许使用 GPS
request.setRequestLevel(TencentLocationRequest.REQUEST_LEVEL_NAME); // 获取经纬度+名称+地址

// 3. 创建定位监听器
TencentLocationListener listener = new TencentLocationListener() {
    @Override
    public void onLocationChanged(TencentLocation location, int error, String reason) {
        if (error == TencentLocation.ERROR_OK) {
            double latitude = location.getLatitude();   // 纬度
            double longitude = location.getLongitude();  // 经度
            float accuracy = location.getAccuracy();     // 精度（米）
            String name = location.getName();            // 位置名称
            String address = location.getAddress();      // 地址信息
        } else {
            // 定位失败，根据 error 错误码排查原因
        }
    }

    @Override
    public void onStatusUpdate(String name, int status, String desc) {
        // GPS、Wi-Fi、Cell 等定位源状态变化回调
    }
};

// 4. 启动定位（在后台线程处理回调）
HandlerThread handlerThread = new HandlerThread("LocationThread");
handlerThread.start();
int result = manager.requestLocationUpdates(request, listener, handlerThread.getLooper());

// 5. 停止定位（不再需要时务必调用，避免不必要的电量消耗）
manager.removeUpdates(listener);
```

#### 单次定位

```java
TencentLocationManager manager = TencentLocationManager.getInstance(context);

HandlerThread handlerThread = new HandlerThread("LocationThread");
handlerThread.start();

manager.requestSingleFreshLocation(new TencentLocationListener() {
    @Override
    public void onLocationChanged(TencentLocation location, int error, String reason) {
        if (error == TencentLocation.ERROR_OK) {
            double latitude = location.getLatitude();
            double longitude = location.getLongitude();
            String address = location.getAddress();
        }
    }

    @Override
    public void onStatusUpdate(String name, int status, String desc) {}
}, handlerThread.getLooper());

// 单次定位完成后自动停止，无需手动调用 removeUpdates
```

#### 请求级别说明

定位请求可通过 `setRequestLevel` 设置不同的信息详细程度：

| 级别 | 常量 | 返回内容 |
| --- | --- | --- |
| 0 | `REQUEST_LEVEL_GEO` | 仅经纬度 |
| 1 | `REQUEST_LEVEL_NAME` | 经纬度 + 位置名称 + 地址 |
| 3 | `REQUEST_LEVEL_ADMIN_AREA` | 经纬度 + 行政区划 + 地址 + 名称 |
| 4 | `REQUEST_LEVEL_POI` | 经纬度 + 行政区划 + 附近 POI |

> 级别越高，返回的信息越详细。

#### 回调错误码

| 错误码 | 值 | 含义 |
| --- | --- | --- |
| ERROR_OK | 0 | 定位成功 |
| ERROR_NETWORK | 1 | 网络问题引起的定位失败 |
| ERROR_BAD_JSON | 2 | GPS、Wi-Fi 或基站错误引起的定位失败：<br>1、用户的手机确实采集不到定位凭据，比如偏远地区、地下车库、电梯内等；<br>2、开关跟权限问题，比如用户关闭了位置信息、关闭了 Wi-Fi、未授予 App 定位权限等 |
| ERROR_WGS84 | 4 | 无法将 WGS84 坐标转换成 GCJ-02 坐标时的定位失败 |
| ERROR_UNKNOWN | 404 | 未知原因引起的定位失败 |

#### 下一步

- [连续定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoContinue) — 详细的连续定位参数配置
- [单次定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoSingle) — 单次定位使用说明
- [场景定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/mScenario) — 针对不同场景的定位策略
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html) — 完整接口文档
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/androidQSdk) — FAQ

### 2.4 隐私合规接口

自 Android 定位 SDK **v7.4.6** 起，为加强终端用户个人信息保护，SDK 新增了隐私合规接口。

该版本与此前版本不兼容，开发者在升级后**必须**完成隐私合规接口的调用，否则定位功能将无法正常使用。

---

#### 接口说明

```java
/**
 * 设置用户是否同意隐私协议
 *
 * @param isAgree 用户是否同意隐私协议，传入 true 后方可正常使用定位功能
 */
public static void setUserAgreePrivacy(boolean isAgree)
```

#### 调用要求

- **调用时机**：必须在构造 `TencentLocationManager` 实例及调用任何定位接口**之前**完成设置。
- **前置条件**：应用需先向用户展示隐私政策，在用户明确同意后再调用该接口。
- **未调用的后果**：若未调用或传入 `false`，SDK 所有定位功能将不可用。

#### 示例代码

```java
// 用户同意隐私政策后调用
TencentLocationManager.setUserAgreePrivacy(true);

// 之后方可正常初始化和使用定位功能
TencentLocationManager manager = TencentLocationManager.getInstance(context);
```

#### 相关资源

- [合规指南](https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide)
- [个人信息处理规则](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)

### 2.5 连续定位

连续定位是指发起一次定位请求后，SDK 按照指定的周期，持续返回定位结果的定位方式，是最常用的定位方式。

> 自定位 SDK **v7.2.8** 起，需通过 `TencentLocationManager.setDeviceID` 上传设备唯一标识，用于定位问题排查。Device ID 只能包含数字、字母、下划线。

---

#### 开发步骤

##### 1. 获取 TencentLocationManager 实例

首次获取实例会进行初始化操作，可能存在耗时，建议尽早初始化。`TencentLocationManager` 为单例模式，推荐使用 `ApplicationContext` 以避免内存泄漏。

```java
mLocationManager = TencentLocationManager.getInstance(this);
```

##### 2. 创建位置监听器

实现 `TencentLocationListener` 接口，通过回调接收定位结果和设备状态变化。

```java
public class MyActivity extends Activity implements TencentLocationListener {

    @Override
    public void onLocationChanged(TencentLocation location, int error, String reason) {
        // location - 新的位置，可能来自缓存；定位失败时 location 无效或为 null
        // error    - 错误码，仅当 TencentLocation.ERROR_OK 时表示定位成功
        // reason   - 错误描述
    }

    @Override
    public void onStatusUpdate(String name, int status, String desc) {
        // name   - 设备名：GPS、WIFI、CELL
        // status - 状态码：STATUS_ENABLED、STATUS_DISABLED、STATUS_UNKNOWN 等
        // desc   - 状态描述
        // 注意：使用 status 前，请先按 name 区分
    }
}
```

TencentLocation 中所有的属性和方法详见 [API 参考](https://mapapi.qq.com/sdk/locationSDK/Android/doc/com/tencent/map/geolocation/TencentLocation.html)。

状态码含义详见 [状态码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoStatus)。

##### 3. 构造 TencentLocationRequest

```java
TencentLocationRequest request = TencentLocationRequest.create();
```

默认配置如下：

| 参数 | 默认值 |
| --- | --- |
| 定位周期 | 5 秒 |
| Request Level | REQUEST_LEVEL_ADMIN_AREA |
| 允许 GPS | true |
| 获取传感器方向 | false |
| 室内定位 | false |
| 定位模式 | 高精度模式（HIGH_ACCURACY_MODE） |
| GPS 优先 | false |
| GPS 优先等待时间 | 5 秒 |
| 首次定位超时 | 15 秒 |
| 首个定位点等待地址信息 | false |

###### 常用配置

**(1) 设置定位间隔**

单位为毫秒，**不得小于 1000 毫秒**。

```java
request.setInterval(10000);
```

**(2) 设置请求级别**

根据需要获取的位置信息详细程度选择，详见 [RequestLevel 说明](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoRequestLevel)。

```java
request.setRequestLevel(TencentLocationRequest.REQUEST_LEVEL_ADMIN_AREA);
```

**(3) 设置是否允许使用 GPS**

建议开启，在室外场景可显著提升定位精度。

```java
request.setAllowGPS(true);
```

**(4) 设置是否获取传感器方向**

设置为 `true` 后，可通过 `TencentLocation.getDirection()` 获取当前设备方向。

> `getBearing()` 返回的是 GPS 方向信息，无信号时无法获取。方向功能可能增加耗电量。

```java
request.setAllowDirection(true);
```

**(5) 设置是否开启室内定位**

设置为 `true` 后，SDK 将启用室内定位策略。如果应用定位场景多在室内，建议开启以提升准确率。

```java
request.setIndoorLocationMode(true);
```

**(6) 设置定位模式**

| 模式 | 常量 | 说明 |
| --- | --- | --- |
| 高精度模式 | HIGH_ACCURACY_MODE | 同时使用网络定位和卫星定位，优先返回精度高的结果（默认） |
| 仅网络模式 | ONLY_NETWORK_MODE | 不启动 GPS，仅使用网络定位，降低功耗但精度下降 |
| 仅 GPS 模式 | ONLY_GPS_MODE | 仅返回 GPS 结果，室外精度约 3~10 米，首次定位较慢且耗电。<br>若 8 秒超时内无 GPS 结果，返回网络定位结果 |

```java
int locMode = TencentLocationRequest.HIGH_ACCURACY_MODE;
request.setLocMode(locMode);
```

**(7) 设置 GPS 优先**

设置后首次定位将等待卫星定位结果，仅在高精度模式下有效。

```java
request.setGpsFirst(true);
request.setGpsTimeOut(5 * 1000); // GPS 超时时间，单位毫秒
```

**(8) 设置首个定位点等待地址信息**

```java
request.setFirstLocationNeedAddress(true);
request.setLocFirstTimeOut(10 * 1000); // 超时时间，单位毫秒，默认 15 秒
```

##### 4. 发起连续定位请求

```java
mLocationManager.requestLocationUpdates(request, this);
```

也可指定回调线程：

```java
mLocationManager.requestLocationUpdates(request, this, Looper.getMainLooper());
```

错误码含义详见 [错误码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoError)。

##### 5. 停止定位

```java
// 移除 listener，如果只有一个 listener，效果同下
mLocationManager.removeUpdates(this);

// 彻底停止定位，会清除所有 listener
mLocationManager.removeUpdates(null);
```

> 关于停止定位后仍获取基站等信息，请参考 [FAQ - 上架常见问题](https://lbs.qq.com/faq/positionSdkFaq/androidQSdk#20)。

#### 注意事项

- 定位不区分线程，建议在**子线程**调用，以减少 ANR 风险。
- 不再需要定位时务必调用 `removeUpdates` 停止定位，避免不必要的电量消耗。
- `TencentLocationManager` 为单例，推荐使用 `ApplicationContext` 初始化。

### 2.6 单次定位

单次定位是指发起一次定位请求后，仅返回一次定位结果，无需手动停止定位。

> 单次定位一般只会返回网络定位结果，因为手机 GPS 模块获取定位信息通常晚于网络定位。

> 自定位 SDK **v7.2.8** 起，需通过 `TencentLocationManager.setDeviceID` 上传设备唯一标识，用于定位问题排查。Device ID 只能包含数字、字母、下划线。

---

#### 版本差异

| SDK 版本 | 行为变化 |
| --- | --- |
| 7.2.8 之前 | `TencentLocationRequest` 可传 `null`，单次定位按默认设置返回结果，不支持自定义 Request Level |
| 7.2.8 起 | 单次定位支持自定义 `requestLevel`，可返回行政区划、POI 等信息 |
| 7.4.9 起 | **必须**构造 `TencentLocationRequest` 对象，不可传 `null` |

#### 开发步骤

##### 1. 获取 TencentLocationManager 实例

```java
mLocationManager = TencentLocationManager.getInstance(this);
```

##### 2. 创建位置监听器

```java
TencentLocationListener singleListener = new TencentLocationListener() {

    @Override
    public void onLocationChanged(TencentLocation location, int error, String reason) {
        // location - 新的位置，可能来自缓存；定位失败时 location 无效或为 null
        // error    - 错误码，仅当 TencentLocation.ERROR_OK 时表示定位成功
        // reason   - 错误描述
    }

    @Override
    public void onStatusUpdate(String name, int status, String desc) {
        // name   - 设备名：GPS、WIFI、CELL
        // status - 状态码：STATUS_ENABLED、STATUS_DISABLED、STATUS_UNKNOWN 等
        // desc   - 状态描述
        // 注意：使用 status 前，请先按 name 区分
    }
};
```

> 建议连续定位和单次定位使用**不同的 Listener**，避免回调混淆。

##### 3. 发起单次定位

```java
TencentLocationRequest request = TencentLocationRequest.create();
request.setGpsFirst(true); // 可选：优先等待 GPS 结果

mLocationManager.requestSingleFreshLocation(request, singleListener, Looper.getMainLooper());
```

单次定位完成后自动停止，**无需手动调用 `removeUpdates`**。

#### 默认配置

| 参数 | 默认值 |
| --- | --- |
| Request Level | REQUEST_LEVEL_NAME |

#### 注意事项

- 单次定位**无需手动停止**，SDK 返回结果后会自动结束。
- 建议连续定位和单次定位使用不同的 `TencentLocationListener` 实例。

#### 相关链接

- [RequestLevel 说明](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoRequestLevel)
- [错误码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoError)
- [状态码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoStatus)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

### 2.7 场景定位

场景定位针对签到、运动、出行等典型业务场景，预设了定位策略配置。

开发者无需手动构造复杂的请求参数，直接指定场景即可获得最优的定位体验。

> 自定位 SDK **v7.2.8** 起，需通过 `TencentLocationManager.setDeviceID` 上传设备唯一标识，用于定位问题排查。

---

#### 场景类型

| 场景 | 常量 | 定位方式 | 说明 |
| --- | --- | --- | --- |
| 签到场景 | SIGN_IN_SCENE | 单次定位 | 优先返回精度较高的结果，首次定位可能延迟 1~3 秒 |
| 出行场景 | TRANSPORT_SCENE | 连续定位 | 优先使用卫星定位结果，卫星信号断开后超时 8 秒才返回网络结果 |
| 运动场景 | SPORT_SCENE | 连续定位（惯导） | 适用于步行或骑行，首次定位可能延迟 3~5 秒 |

#### 场景内部配置

##### 签到场景（SIGN_IN_SCENE）

通过 `requestSingleFreshLocation` 发起单次定位，`TencentLocationRequest` 参数预设如下：

| Request 字段 | 值 |
| --- | --- |
| locMode | HIGH_ACCURACY_MODE |
| allowGPS | true |
| gpsFirst | true |
| gpsFirstTimeOut | 3000 ms |
| requestLevel | REQUEST_LEVEL_ADMIN_AREA |
| allowCache | true（默认） |
| allowDirection | false（默认） |

##### 出行场景（TRANSPORT_SCENE）

通过 `requestLocationUpdates` 发起连续定位，`TencentLocationRequest` 参数预设如下：

| Request 字段 | 值 |
| --- | --- |
| locMode | ONLY_GPS_MODE |
| allowGPS | true |
| interval | 1000 ms |
| gpsFirst | false（默认） |
| requestLevel | REQUEST_LEVEL_NAME（默认） |
| allowCache | true（默认） |
| allowDirection | false（默认） |

##### 运动场景（SPORT_SCENE）

运动场景不通过 `TencentLocationRequest` 配置，而是直接启动 DR（惯导）引擎：

| 参数 | 值 |
| --- | --- |
| DR 类型 | DR_TYPE_WALK |
| 回调间隔 | 1000 ms |
| GPS 超时 | 5000 ms（超时前仅返回非网络定位结果） |

> 运动场景依赖步骑行惯导能力，需通过 `isDrSupport()` 判断设备是否支持。不支持时返回错误码 -1，DR so 库加载失败时返回 -7。

#### 开发步骤

##### 1. 获取 TencentLocationManager 实例

```java
mLocationManager = TencentLocationManager.getInstance(this);
```

##### 2. 发起场景定位请求

```java
// mScenario 为场景常量：SIGN_IN_SCENE / TRANSPORT_SCENE / SPORT_SCENE
mLocationManager.requestLocationWithScene(mScenario, this);
```

回调在主线程 Looper 上执行。`this` 为 `TencentLocationListener` 实现类。

##### 3. 停止定位

- **签到场景**：无需停止，单次定位自动结束。
- **出行场景 / 运动场景**：必须主动停止。

```java
mLocationManager.stopLocationWithScene(mScenario, this);
```

#### 返回值说明

- **签到场景 / 出行场景**：返回值含义参见 [错误码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoError)。
- **运动场景**：返回值含义参见 [步骑行惯导错误码](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoDrSupport)。

| 返回值 | 含义 |
| --- | --- |
| 0 | 启动成功 |
| -1 | 设备不支持 DR 引擎（仅运动场景） |
| -7 | DR so 库加载失败（仅运动场景） |

#### 注意事项

- 场景定位与连续定位/单次定位是**独立的接口**，无需额外调用 `requestLocationUpdates` 或 `requestSingleFreshLocation`。
- 运动场景需要设备支持 DR 引擎，可通过 `isDrSupport()` 提前判断。
- 出行场景使用仅 GPS 模式，卫星定位成功后不再返回网络定位结果；卫星信号丢失后等待超时才返回网络结果。

#### 相关链接

- [步骑行惯导](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoDrSupport)
- [错误码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoError)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

### 2.8 后台定位

当应用处于后台时，Android 系统会对定位操作施加限制。
通过将定位服务设置为前台服务，可以提高进程优先级，保障后台定位的正常运行。

> 如果应用本身已存在前台服务，或有其他方式保证进程处于前台，则无需使用本方案。

---

#### 配置步骤

##### 1. Manifest 声明 Service

在 `AndroidManifest.xml` 中添加 Service 声明，`foregroundServiceType` 设为 `location`：

```xml
<service
    android:name="com.tencent.map.geolocation.s"
    android:foregroundServiceType="location" />
```

##### 2. 启动前台定位

在发起定位请求**之前**，调用 `enableForegroundLocation` 开启前台服务：

```java
mLocationManager.enableForegroundLocation(LOC_NOTIFICATIONID, buildNotification());
mLocationManager.requestLocationUpdates(request, this, getMainLooper());
```

`enableForegroundLocation` 需传入一个 `int` 类型的 Notification ID 和一个 `Notification` 实例。

##### 3. 构建 Notification

前台服务需要一个通知栏通知。以下示例兼容 Android O（API 26）及以上的通知渠道机制：

```java
private Notification buildNotification() {
    Notification.Builder builder = null;
    Notification notification = null;

    if (android.os.Build.VERSION.SDK_INT >= 26) {
        if (notificationManager == null) {
            notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        }
        String channelId = getPackageName();
        if (!isCreateChannel) {
            NotificationChannel notificationChannel = new NotificationChannel(
                    channelId, NOTIFICATION_CHANNEL_NAME, NotificationManager.IMPORTANCE_DEFAULT);
            notificationChannel.enableLights(true);
            notificationChannel.setLightColor(Color.BLUE);
            notificationChannel.setShowBadge(true);
            notificationManager.createNotificationChannel(notificationChannel);
            isCreateChannel = true;
        }
        builder = new Notification.Builder(getApplicationContext(), channelId);
    } else {
        builder = new Notification.Builder(getApplicationContext());
    }

    builder.setSmallIcon(R.drawable.ic_launcher)
            .setContentTitle("LocationDemo")
            .setContentText("正在后台运行")
            .setLargeIcon(BitmapFactory.decodeResource(getResources(), R.drawable.ic_launcher))
            .setWhen(System.currentTimeMillis());

    if (android.os.Build.VERSION.SDK_INT >= 16) {
        notification = builder.build();
    } else {
        notification = builder.getNotification();
    }
    return notification;
}
```

##### 4. 停止前台定位

```java
// 停止定位
mLocationManager.removeUpdates(this);

// 调用 disableForegroundLocation 关闭前台服务释放资源。
// 参数 true 表示同时移除通知栏通知。
mLocationManager.disableForegroundLocation(true);
```

#### 注意事项

- 必须在 `requestLocationUpdates` **之前**调用 `enableForegroundLocation`，否则前台服务无法生效。
- 停止定位时务必调用 `disableForegroundLocation`，避免前台服务常驻。
- Android O 及以上版本需要创建 `NotificationChannel`，否则通知无法展示。
- 后台定位需要 `ACCESS_BACKGROUND_LOCATION` 权限（Android 10+），请确保已在 Manifest 中声明并动态申请。

#### 相关链接

- [连续定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoContinue) — 后台定位基于连续定位实现
- [适配文档](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoAdapt) — 各 Android 版本权限适配
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

### 2.9 地理围栏

地理围栏通过划定区域范围，当设备进出该区域时，以广播形式通知应用。支持**圆形区域**、**多边形区域**和**行政区划区域**三种围栏类型。

> 自定位 SDK **v7.5.3** 起支持多边形地理围栏。

> 自定位 SDK **v7.6.1.8** 起支持行政区划地理围栏。

> **前置条件**：添加地理围栏前，必须先**开启连续定位**，围栏才能生效。

---

#### 开发步骤

##### 1. 创建地理围栏管理器

`TencentGeofenceManager` 非单例，建议全局创建一次，避免反复实例化。

```java
TencentGeofenceManager mGeofenceManager = new TencentGeofenceManager(this);
```

##### 2. 创建地理围栏

###### 圆形围栏

通过 `TencentGeofence.Builder` 设置中心点经纬度、半径和有效期：

```java
TencentGeofence circleFence = new TencentGeofence.Builder()
        .setTag("CircleFence")                    // 围栏别名
        .setCircularRegion(lat, lng, 500)          // 中心点纬度、经度、半径（米）
        .setExpirationDuration(3 * 3600 * 1000)    // 有效期（毫秒）
        .build();
```

###### 多边形围栏

构造 `FencePoint` 列表，边界点**不少于 3 个**：

```java
ArrayList<TencentGeofence.FencePoint> points = new ArrayList<>();
points.add(new TencentGeofence.FencePoint(lat1, lng1));
points.add(new TencentGeofence.FencePoint(lat2, lng2));
points.add(new TencentGeofence.FencePoint(lat3, lng3));
points.add(new TencentGeofence.FencePoint(lat4, lng4));

TencentGeofence polygonFence = new TencentGeofence.Builder()
        .setTag("PolygonFence")
        .setPolygonRegion(points)
        .setExpirationDuration(30 * 60 * 1000)
        .build();
```

###### 行政区划围栏

通过 `setDistrictRegion` 设置行政区划关键字，支持行政区划名称或 adcode：

```java
TencentGeofence districtFence = new TencentGeofence.Builder()
        .setTag("DistrictFence")
        .setDistrictRegion("北京市")   // 支持名称（如"北京市"）或 adcode（如"110000"）
        .setExpirationDuration(24 * 3600 * 1000)
        .build();
```

> 行政区划围栏数据通过网络异步获取，`addFence` 调用后不会立即生效。围栏添加结果（成功或失败）会通过广播回调通知，详见下方"创建广播接收器"步骤。

##### 3. 添加地理围栏

通过 `PendingIntent` 绑定广播，接收围栏触发通知。建议使用 `FLAG_UPDATE_CURRENT` 提高对象复用率。

> Android 12（API 31）及以上需额外添加 `FLAG_MUTABLE` 标志。

```java
Intent receiver = new Intent(ACTION_TRIGGER_GEOFENCE);
receiver.setPackage(getPackageName());
receiver.putExtra("KEY_GEOFENCE_ID", fence.getTag());
receiver.putExtra("KEY_GEOFENCE_LAT", fence.getLatitude());
receiver.putExtra("KEY_GEOFENCE_LNG", fence.getLongitude());

int requestCode = (int) (Math.random() * 1E7);
PendingIntent pi;
if (Build.VERSION.SDK_INT >= 31) {
    pi = PendingIntent.getBroadcast(context, requestCode,
            receiver, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE);
} else {
    pi = PendingIntent.getBroadcast(context, requestCode,
            receiver, PendingIntent.FLAG_UPDATE_CURRENT);
}

mGeofenceManager.addFence(fence, pi);
```

##### 4. 创建广播接收器

通过 `LocationManager.KEY_PROXIMITY_ENTERING` 判断进入或退出围栏。行政区划围栏还会通过 `TencentGeofence.ERROR_CODE` 回调添加结果，支持动态或静态注册：

```java
public class GeofenceReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || !ACTION_TRIGGER_GEOFENCE.equals(intent.getAction())) {
            return;
        }

        if (intent.hasExtra(TencentGeofence.ERROR_CODE)) {
            // 行政区划围栏添加结果回调
            int errorCode = intent.getIntExtra(TencentGeofence.ERROR_CODE, TencentGeofence.ERROR_OK);
            String errorMsg = intent.getStringExtra(TencentGeofence.ERROR_MESSAGE);
            String tag = intent.getStringExtra("KEY_GEOFENCE_ID");
            if (errorCode != TencentGeofence.ERROR_OK) {
                // 添加失败，errorCode 含义见下方错误码说明
            } else {
                // 添加成功，围栏开始生效
            }
        } else if (intent.hasExtra(LocationManager.KEY_PROXIMITY_ENTERING)) {
            // 围栏进入/离开事件
            boolean enter = intent.getBooleanExtra(LocationManager.KEY_PROXIMITY_ENTERING, true);
            String tag = intent.getStringExtra("KEY_GEOFENCE_ID");
            double lat = intent.getDoubleExtra("KEY_GEOFENCE_LAT", 0);
            double lng = intent.getDoubleExtra("KEY_GEOFENCE_LNG", 0);
        }
    }
}
```

**行政区划围栏错误码说明：**

| 错误码常量 | 值 | 说明 |
| --- | --- | --- |
| `ERROR_OK` | 0 | 成功 |
| `ERROR_KEYWORD_EMPTY` | -1 | 关键字为空 |
| `ERROR_REQUEST_FAILED` | -2 | 网络请求失败 |
| `ERROR_POLYGON_INSUFFICIENT` | -3 | 返回的边界点不足 |
| `ERROR_POLYGON_INVALID` | -4 | 边界点无效 |
| `ERROR_KEYWORD_INVALID` | -5 | 关键字无效（未找到对应行政区划） |

##### 5. 移除地理围栏

```java
// 通过 Tag 移除
mGeofenceManager.removeFence(tag);

// 通过围栏对象移除
mGeofenceManager.removeFence(fence);
```

##### 6. 销毁管理器

不再使用围栏时，移除全部围栏并销毁管理器：

```java
mGeofenceManager.removeAllFences();
mGeofenceManager.destroy();
```

#### 注意事项

- 添加围栏前**必须先开启连续定位**，否则围栏不会生效。
- 可创建多个围栏，不再使用时应尽快移除以释放资源。
- `TencentGeofenceManager` 非单例，建议全局创建一次复用。
- Android 12+ 创建 `PendingIntent` 时需添加 `FLAG_MUTABLE`。
- 行政区划围栏数据通过**网络异步获取**，`addFence` 后不会立即生效，需通过广播中的 `TencentGeofence.ERROR_CODE` 确认添加结果。

#### 相关链接

- [连续定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoContinue) — 围栏依赖连续定位
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/androidQSdk)

### 2.10 步骑行惯导

步骑行惯导是在 GPS 定位的基础上融合传感器信号进行位置推导，专为步行和骑行场景优化。

该功能需要同时满足两个条件：**具备 GPS 信号**且**系统传感器模块可用**。

> 自定位 SDK **v7.2.8** 起，需通过 `TencentLocationManager.setDeviceID` 上传设备唯一标识，用于定位问题排查。

---

#### 开发步骤

##### 1. 获取 TencentLocationManager 实例

建议全局复用，避免反复创建。

```java
mLocationManager = TencentLocationManager.getInstance(this);
```

##### 2. 开启惯导引擎

先通过 `isDrSupport()` 判断设备是否支持，再启动对应模式（步行或骑行）：

```java
if (mLocationManager.isDrSupport()) {
    int result = mLocationManager.startDrEngine(TencentLocationManager.DR_TYPE_WALK);
    if (result == 0) {
        // 启动成功
    }
}
```

DR 类型常量：

| 常量 | 说明 |
| --- | --- |
| DR_TYPE_WALK | 步行惯导 |
| DR_TYPE_BIKE | 骑行惯导 |

##### 3. 获取惯导结果

与连续定位/单次定位的回调方式不同，惯导结果需要开发者**主动调用 API 获取**：

```java
TencentLocation drLocation = mLocationManager.getDrPosition();
if (drLocation != null) {
    String provider = drLocation.getProvider();     // 定位源
    double latitude = drLocation.getLatitude();     // 纬度
    double longitude = drLocation.getLongitude();    // 经度
    float accuracy = drLocation.getAccuracy();      // 精度（米）
}
```

> 建议按固定间隔（如 1 秒）轮询调用 `getDrPosition()` 获取最新位置。

##### 4. 停止惯导引擎

不再使用时及时停止，释放资源：

```java
mLocationManager.terminateDrEngine();
```

#### 注意事项

- **权限要求**：步骑行惯导要求高精度定位权限 `ACCESS_FINE_LOCATION`。
- **模式互斥**：步行和骑行同一时刻只能开启一种。切换模式需先调用 `terminateDrEngine()` 停止，再重新启动。
- **与连续定位冲突**：步骑行惯导与连续定位存在冲突。使用惯导 API 时**无需启动连续定位**。
- **结果非回调**：惯导结果不会通过 `TencentLocationListener` 回调，必须主动调用 `getDrPosition()` 获取。
- **`isDrSupport()` 含义**：该方法仅判断设备硬件是否支持惯导，不代表结果一定来自惯导推算。例如室内无 GPS 信号时，返回的可能是普通网络定位结果。

#### 相关链接

- [场景定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/mScenario) — 运动场景内部使用惯导引擎
- [示例 Demo](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoDownload)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

### 2.11 北斗定位

北斗卫星导航系统（BDS）是我国自主研制的全球卫星导航系统。
腾讯定位 SDK 提供了优先使用北斗卫星系统的定位能力。

在 GPS 卫星系统完全失效的情况下，依靠腾讯全自研的卫星解算、差分定位、网络定位和传感器推算等多源融合定位能力，
仍能保证定位精度：**开阔场景**：约 5 米、**城市 CBD**：约 10 米。

> 北斗定位属于定位增强功能，需开通额外服务权限，请联系客服了解详情。

> 自定位 SDK **v7.2.8** 起，需通过 `TencentLocationManager.setDeviceID` 上传设备唯一标识，用于定位问题排查。

---

#### 系统要求

- Android 7 及以上版本
- 仅支持 64 位设备

#### 集成步骤

##### 1. 设置授权 Key

联系客服获取独立的北斗授权 Key，在代码中传入。

获取北斗 Key 后，**无需**再在 Manifest 中配置官网普通 Key。

```java
TencentLocationManagerOptions.setExtraKey(key);
```

> **必须**在获取 `TencentLocationManager` 实例**之前**调用，否则功能不生效。

##### 2. 集成北斗定位库

联系客服获取北斗定位库，支持两种集成方式：

- **so 库集成**：将 so 库放在 `jniLibs` 目录下，与 `libtencentloc.so` 同级。
- **aar 包集成**：直接引入 aar 即可，北斗库已包含其中。

##### 3. 正常使用

完成上述配置后，即可使用北斗优先定位功能。

#### 接口说明

##### 设置卫星定位来源

通过 `setGnssSource` 选择卫星信号来源：

```java
TencentLocationRequest request = TencentLocationRequest.create();
request.setGnssSource(TencentLocationRequest.GNSS_SOURCE_BEIDOU_FIRST);
```

可选常量：

| 常量 | 说明 |
| --- | --- |
| GNSS_SOURCE_BEIDOU_FIRST | 优先使用北斗定位结果 |
| GNSS_SOURCE_GPS_FIRST | 优先使用系统 GPS 结果 |
| GNSS_SOURCE_BEIDOU_ONLY | 仅使用北斗定位结果 |

##### 获取定位结果来源

通过回调结果的 `getProvider()` 判断当前定位信号来源：

| Provider | 说明 |
| --- | --- |
| BEIDOU_PROVIDER | 卫星信号来源于北斗 |
| GPS_PROVIDER | 卫星信号来源于系统 GPS |

#### 注意事项

- 北斗定位需开通额外服务权限，请联系客服。
- `setExtraKey` 必须在获取 `TencentLocationManager` 实例**之前**调用。
- 不支持 Android 7 以下版本及 32 位设备。

#### 相关链接

- [连续定位](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoContinue) — 北斗定位基于连续定位使用
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

### 2.12 辅助功能

辅助功能提供了开发者常用的实用方法，
通过 `TencentLocationUtils` 工具类对外暴露。

---

#### 方法列表

##### 计算两点之间距离

支持两种方式：传入 `TencentLocation` 对象或直接传入经纬度。

```java
double distanceBetween(TencentLocation aLoc, TencentLocation bLoc)

double distanceBetween(double aLatitude, double aLongitude,
                       double bLatitude, double bLongitude)
```

##### 判断点是否在圆形区域内

判断目标点是否位于以 `center` 为中心、`radius` 为半径的圆内。

```java
boolean contains(TencentLocation center, double radius, TencentLocation aPoint)
```

##### 判断是否是 GPS 定位

```java
boolean isFromGps(TencentLocation location)
```

##### 判断是否是网络定位

```java
boolean isFromNetwork(TencentLocation location)
```

##### 判断设备是否支持 GPS

```java
boolean isSupportGps(Context context)
```

#### 拓展：经纬度转 TencentLocation

如果只有经纬度坐标，可通过实现 `TencentLocation` 接口来使用上述工具方法：

```java
public class MyLocation implements TencentLocation {
    private double mLatitude;
    private double mLongitude;

    public MyLocation(double latitude, double longitude) {
        mLatitude = latitude;
        mLongitude = longitude;
    }

    @Override
    public double getLatitude() {
        return mLatitude;
    }

    @Override
    public double getLongitude() {
        return mLongitude;
    }
}
```

#### 相关链接

- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/androidQSdk)

### 2.13 错误码对照表

定位 SDK 的错误码分为三类：
**返回值错误码**、**回调错误码**和**步骑行惯导错误码**。

---

#### 返回值错误码

通过 `requestLocationUpdates`、`requestSingleFreshLocation` 的返回值获取。

| 返回值 | 含义 | 排查策略 |
| --- | --- | --- |
| 0 | 注册位置监听器成功 | — |
| 1 | 设备缺少使用腾讯定位 SDK 需要的基本条件 | 检查设备是否具备 GPS、Wi-Fi 等定位硬件 |
| 2 | 配置的 Key 不正确 | 检查 Manifest 中 `TencentMapSDK` 的 Key 是否正确；<br>或检查 `TencentLocationManagerOptions.setKey()` 传入的值 |
| 3 | 自动加载 `libtencentloc.so` 失败 | 1、检查工程中 so 文件的 CPU 架构是否与设备匹配；<br>2、Android Studio 项目检查 gradle 是否正确指向 so 文件加载位置 |
| 4 | 未设置或未同意用户隐私 | 确保在调用任何 SDK 接口前已调用 `TencentLocationManager.setUserAgreePrivacy(true)` |

#### 回调错误码

通过 `TencentLocationListener.onLocationChanged` 回调中的 `error` 参数获取。

| 错误码 | 值 | 含义 | 排查策略 |
| --- | --- | --- | --- |
| ERROR_OK | 0 | 定位成功 | — |
| ERROR_NETWORK | 1 | 网络问题引起的定位失败 | 检查设备网络连接是否正常；<br>确认 `INTERNET`、`ACCESS_NETWORK_STATE` 权限已声明 |
| ERROR_BAD_JSON | 2 | GPS、Wi-Fi 或基站错误引起的定位失败 | 1、确认设备所处环境能采集到定位凭据（偏远地区、地下车库、电梯内等可能无法采集）；<br>2、检查定位开关是否开启、Wi-Fi 是否开启、App 是否已授予定位权限 |
| ERROR_WGS84 | 4 | 无法将 WGS84 坐标转换成 GCJ-02 坐标 | 检查 `libtencentloc.so` 是否正常加载（动态库加载失败会导致坐标转换不可用） |
| ERROR_UNKNOWN | 404 | 未知原因引起的定位失败 | 开启本地日志，复现后联系技术支持排查 |

#### 步骑行惯导错误码

通过 `startDrEngine` 的返回值获取。

| 返回值 | 含义 | 排查策略 |
| --- | --- | --- |
| 0 | 启动成功 | — |
| -1 | 传感器有缺失或没有 GPS 芯片 | 通过 `isDrSupport()` 提前判断设备是否支持 |
| -2 | 已经启动，无需重复启动 | 检查代码是否重复调用了 `startDrEngine`，<br>需先 `terminateDrEngine()` 后再重新启动 |
| -3 | 传感器启动失败 | 检查设备传感器模块是否正常工作 |
| -4 | GPS 启动失败 | 检查 GPS 是否开启，<br>确认已授予 `ACCESS_FINE_LOCATION` 权限 |
| -5 | 没有位置权限 | 确认已授予 `ACCESS_FINE_LOCATION` 权限 |
| -6 | 未设置或未同意隐私 | 确保已调用 `TencentLocationManager.setUserAgreePrivacy(true)` |
| -7 | lib 加载失败 | 检查 DR 定位库（so 文件）是否正确集成 |

#### 通用排查步骤

当定位失败时，建议按以下顺序逐步排查：

1. **检查权限** — `ACCESS_FINE_LOCATION`、`ACCESS_COARSE_LOCATION` 是否声明并动态授予
2. **检查隐私合规** — 是否在初始化前调用了 `setUserAgreePrivacy(true)`
3. **检查 Key 配置** — Manifest 或代码中的 Key 是否正确
4. **检查 so 库** — `libtencentloc.so` 是否存在且架构匹配
5. **检查网络** — 设备网络是否可用
6. **检查定位开关** — 系统定位服务、Wi-Fi、GPS 是否开启
7. **提供本地日志** — 开启本地日志，复现后联系技术支持排查

#### 相关链接

- [状态码对照表](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoStatus)
- [隐私合规接口](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/agreePrivacy)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/androidQSdk)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/Android/doc/index.html)

### 2.14 状态码对照表

状态码即TencentLocationListener的onStatusUpdate回调的status字段返回的。

| Name | status |  |  |
| --- | --- | --- | --- |
|  | 状态 | 状态码 | 说明 |
| cell | STATUS_DISABLED | 0 | 模块关闭 |
|  | STATUS_EABLED | 1 | 模块开启 |
|  | STATUS_DENIED | 2 | 定位权限被禁止，位置权限被拒绝通常发生在禁用当前应用的 ACCESS_COARSE_LOCATION 等定位权限 |
| wifi | STATUS_DISABLED | 0 | Wi-Fi开关关闭 |
|  | STATUS_EABLED | 1 | Wi-Fi开关打开 |
|  | STATUS_DENIED | 2 | 权限被禁止，禁用当前应用的 ACCESS_COARSE_LOCATION 等定位权限 |
|  | STATUS_LOCATION_SWITCH_OFF | 5 | 位置信息开关关闭，在android M系统中，此时禁止进行Wi-Fi扫描 |
| GPS | STATUS_DISABLED | 0 | GPS开关关闭 |
|  | STATUS_EABLED | 1 | GPS开关打开 |
|  | STATUS_GPS_AVAILABEL | 3 | GPS可用，代表GPS开关打开，且搜星定位成功 |
|  | STATUS_GPS_UNAVAILABLE | 4 | GPS不可用，不可用有多种可能，比如：<br>GPS开关被关闭，GPS开关开着但是没办法搜星或者在室内等定位不成功的情况 |

### 2.15 RequestLevel说明

request level 来自 TencentLocationRequest 的 REQUEST_LEVEL_XXX 常量，分如下几种情形：

| Request Level | 值 | 含义 |
| --- | --- | --- |
| REQUEST_LEVEL_GEO | 0 | 包含经纬度 |
| REQUEST_LEVEL_NAME | 1 | 包含经纬度, 位置名称, 位置地址 |
| REQUEST_LEVEL_ADMIN_AREA | 3 | 包含经纬度，位置所处的中国大陆行政区划 |
| REQUEST_LEVEL_POI | 4 | 包含经纬度，位置所处的中国大陆行政区划及周边POI列表 |

- 当定位请求的 request level 为 REQUEST_LEVEL_GEO 时，以下字段有效:

| 字段 | 含义 |
| --- | --- |
| latitude | 纬度 |
| longitude | 经度 |
| altitude | 海拔 |
| accuracy | 精度 |

- 当定位请求的 request level 为 REQUEST_LEVEL_NAME 时，以下字段有效:

| 字段 | 含义 |
| --- | --- |
| latitude | 纬度 |
| longitude | 经度 |
| altitude | 海拔 |
| accuracy | 精度 |
| name | 名称 |
| address | 地址 |

- 当定位请求的 request level 为 REQUEST_LEVEL_ADMIN_AREA 时，以下字段有效:

| 字段 | 含义 |
| --- | --- |
| latitude | 纬度 |
| longitude | 经度 |
| altitude | 海拔 |
| accuracy | 精度 |
| nation | 国家 |
| province | 省 |
| city | 市 |
| district | 区 |
| town | 镇 |
| village | 村 |
| street | 街道 |
| streetNo | 门号 |
| name | 名称 |
| address | 地址 |
| adCode | 城市编码, 值和 cityCode 一样 |
| cityCode | 城市编码, 值和 adCode 一样 |
| cityPhoneCode | 城市固话编码 |

- 当定位请求的 request level 为 REQUEST_LEVEL_POI 时，以下字段有效:

| 字段 | 含义 |
| --- | --- |
| latitude | 纬度 |
| longitude | 经度 |
| altitude | 海拔 |
| accuracy | 精度 |
| nation | 国家 |
| province | 省 |
| city | 市 |
| district | 区 |
| town | 镇 |
| village | 村 |
| street | 街道 |
| streetNo | 门号 |
| adCode | 城市编码, 值和 cityCode 一样 |
| cityCode | 城市编码, 值和 adCode 一样 |
| cityPhoneCode | 城市固话编码 |
| poiList | POI 列表 |

### 2.16 适配文档

#### Android 6.0适配文档

Android 6.0系统在原有的AndroidManifest.xml声明权限的基础上新增了运行时权限动态检测，定位等权限也包含在其中。如果您的应用程序设置了 targetSdkVersion ≥ 23，则需要在调用定位功能前进行权限检查，权限检查的示例代码如下：

1.请求权限

```java
@AfterPermissionGranted(1)
private void requirePermission() {
   String[] permissions = {
         Manifest.permission.ACCESS_COARSE_LOCATION,
         Manifest.permission.ACCESS_FINE_LOCATION,
         Manifest.permission.READ_PHONE_STATE,
         Manifest.permission.WRITE_EXTERNAL_STORAGE
   };
   String[] permissionsForQ = {
         Manifest.permission.ACCESS_COARSE_LOCATION,
         Manifest.permission.ACCESS_FINE_LOCATION,
         Manifest.permission.ACCESS_BACKGROUND_LOCATION, //target为Q时，动态请求后台定位权限
         Manifest.permission.READ_PHONE_STATE,
         Manifest.permission.WRITE_EXTERNAL_STORAGE
   };
   if (Build.VERSION.SDK_INT >= 29 ? EasyPermissions.hasPermissions(this, permissionsForQ) :
         EasyPermissions.hasPermissions(this, permissions)) {
      Toast.makeText(this, "权限OK", Toast.LENGTH_LONG).show();
   } else {
      EasyPermissions.requestPermissions(this, "需要权限",
            1, Build.VERSION.SDK_INT >= 29 ? permissionsForQ : permissions);
   }
}
```

2.请求权限结果处理

```java
@Override
public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
   super.onRequestPermissionsResult(requestCode, permissions, grantResults);
   EasyPermissions.onRequestPermissionsResult(requestCode, permissions, grantResults, this);
}
```

这里使用了Google推荐的EasyPermission库进行权限申请示例，开发者也可以通过自己代码实现权限动态请求，使用EasyPermission库只需在build.gradle文件的dependencies下增加：

```java
implementation 'pub.devrel:easypermissions:3.0.0'
```

#### Android 8.0 适配文档

从Android 8.0开始，出于降低功耗的目的，Android系统开始限制后台进程刷新定位结果的频率，每小时只能收到几次定位结果，腾讯定位SDK虽然还会按用户指定频率返回定位结果，但这些结果大部分都是缓存结果，为了适配8.0的策略，我们提供了后台定位方案，具体可以看功能使用中后台定位章节进行适配。

注意，如果您的应用已经存在前台服务，或者有其它任何手段可以保证进程一直处于前台，那么不需要使用我们提供的后台定位方案。

#### Android 9.0 适配文档

如果您的应用设置的targetSDK版本在28以上，同时需要使用我们的后台定位方案，请在Manifest清单文件中添加前台权限申请：

```java
<!--如果设置了target >= 28 如果需要启动后台定位则必须声明这个权限-->
<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
```

#### Android 10 适配文档

为了保护用户隐私，Android 10进一步对后台定位做了限制，如果开发者的应用targetSDK>=29，需要在Manifest清单文件中添加后台定位权限申请：

```java
<!-- Android Q新增权限，允许应用在后台发起定位，如应用target为Q，请添加此权限 -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
```

同时也需要在代码中动态申请该权限,如下：

```java
   String[] permissionsForQ = {              
         Manifest.permission.ACCESS_BACKGROUND_LOCATION, //target为Q时，动态请求后台定位权限       
   };
```

如果开发者在程序中使用了我们的后台定位策略，请声明我们的前台服务类型为location

```java
<service
    android:name="com.tencent.map.geolocation.s"
    android:foregroundServiceType="location" />
```

**注意**：我们在用户反馈中发现，有些品牌的手机即使在用户赋予了后台定位权限的情况下，依然无法及时的获取位置更新信息，这种问题一般是因为手机厂商在定制系统中做了相应的策略，需要开发者自己针对定制系统做调整。

#### Android 11 适配文档

Android 11对用户位置保护再次进行了升级，主要变更如下：

1.单次授权：

App动态申请定位权限时，出现的弹窗会新增一项【仅限这一次】的选项。该选项产生的效果如下：

a.如果应用在前台，即Activity处于可见状态，或有前台服务存在，应用可以持续获取位置。

b.如果应用进入后台，访问位置数据的权限会在一段时间后被收回。如果长时间处于后台导致权限被收回，应用会重启，位置权限被要重新授权。

2.后台访问权限：

位置权限申请的弹窗将不再出现【始终允许】的选项，如果仍需要后台定位，需要引导用户进设置页面开启【始终允许】。

#### Android 12 适配文档

Android 12 对用户可操作的定位权限的操作再次细化。新增了允许用户单独授予模糊定位权限。特性如下：

1.当应用以Android 12 为目标SDK版本时，请求位置权限时会出现允许用户选择高精定位还是模糊定位。ACCESS_COARSE_LOCATION权限必须申请，不能只申请ACCESS_FINE_LOCATION。否则系统忽略该次权限申请，并在Logcat里记录错误信息：ACCESS_FINE_LOCATION must be requested with ACCESS_COARSE_LOCATION。

2.即使应用的目标SDK不是12，用户也可以进入设置界面，控制应用获取的定位权限精度。如果用户在应用设置界面开启模糊定位，系统会重启该应用进程。

3.如果用户仅授予了模糊定位权限，而应用又请求了ACCESS_FINE_LOCATION权限。再次请求权限时，权限弹窗会提示用户是否需要升级到高精定位。

### 2.17 下载

#### 资源下载

- [TencentLocationSdk_v7.6.1.9](https://mapapi.qq.com/sdk/locationSDK/Android/TencentLocationSdk_v7.6.1.9.zip)

#### 2026-07-31

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、新增错误码: ERROR_USAGE_RESTRICTED。
- 4、定位SDK远端Maven仓库版本升级到7.6.1.9。 只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.9’ 即可。

#### 2026-04-17

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、地理围栏添加行政区划地理围栏功能。
- 4、定位SDK远端Maven仓库版本升级到7.6.1.8。 只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.8’即可。

#### 2026-03-13

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、适配 Android 14
- 4、定位SDK远端Maven仓库版本升级到7.6.1.7。 只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.7’即可。

#### 2026-03-05

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.6.1.6。 只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.6’即可。

#### 2026-02-05

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.6.1.5。 只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.5’即可。

#### 2025-11-13

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、TencentLocationRequest 中添加 setFirstLocationNeedAddress 和 setLocFirstTimeOut 配置。
- 4、定位SDK远端Maven仓库版本升级到7.6.1.4。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.4’即可。

#### 2025-08-18

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、支持 Android 15 的 16KB PageSize 特性。
- 4、定位SDK远端Maven仓库版本升级到7.6.1.3。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1.3’即可。

#### 2025-03-28

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.6.1。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.1’即可。

#### 2025-02-18

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.6.0。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.6.0’即可。

#### 2025-01-23

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.5.5.8。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.5.8’即可。

#### 2025-01-02

**更新：**

1、解决部分已知问题。

2、优化网络定位。

3、定位SDK远端Maven仓库版本升级到7.5.5.7。
只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.5.7’即可。

#### 2024-12-23

**更新：**

- 1、解决部分已知问题。
- 2、优化 GPS 在部分机型上的表现。
- 3、定位SDK远端Maven仓库版本升级到7.5.5.6。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.5.6’即可。

#### 2024-11-05

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.5.5.5。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.5.5’即可。

#### 2024-10-11

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.5.5.4。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.5.4’即可。

#### 2024-09-20

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位。
- 3、定位SDK远端Maven仓库版本升级到7.5.5.2。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.5.2’即可。

#### 2024-06-06

**更新：**

- 1、解决部分已知问题。
- 2、新增定位反作弊外部控制接口，默认关闭。  
    可在构建TencentLocationRequest对象时增加setEnableAntiMock(true)打开定位反作弊模块，返回结果仍然通过TencentLocation对象的getFakeReason和getFakeProbability接口获取
- 3、定位SDK远端Maven仓库版本升级到7.5.4.8。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.4.8’即可。

#### 2024-05-13

**更新：**

- 1、解决部分已知问题。
- 2、定位性能优化。
- 3、优化网络请求结构，减少流量消耗。
- 4、定位SDK远端Maven仓库版本升级到7.5.4.6。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.4.6’ 即可。

#### 2024-01-23

**更新：**

- 1、解决部分已知问题。
- 2、优化网络定位效果。
- 3、定位SDK远端Maven仓库版本升级到7.5.4.3。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.4.3’ 即可。

#### 2023-12-27

**更新：**

- 1、优化网络定位效果。
- 2、优化重启连续定位时, GPS迹点的一致性问题。
- 3、定位SDK远端Maven仓库版本升级到7.5.4。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.4’ 即可。

#### 2023-09-28

**更新：**

- 1、解决部分已知问题。
- 2、定位SDK远端Maven仓库版本升级到7.5.3.2。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.3.2’ 即可。

#### 2023-08-24

**更新：**

- 1、修改地理围栏接口，增加多边形地理围栏。
- 2、解决部分已知问题。
- 3、定位SDK远端Maven仓库版本升级到7.5.3。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.3’ 即可。

#### 2023-05-11

**更新：**

- 1、解决部分已知问题。
- 2、定位SDK远端Maven仓库版本升级到7.5.2。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.2’即可。

#### 2023-04-21

**更新：**

- 1、解决部分已知问题，优化网络定位效果。
- 2、定位SDK远端Maven仓库版本升级到7.5.1。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.1’即可。

#### 2023-02-22

**更新：**

- 1、增加获取oaid的接口getOaid()。
- 2、解决部分已知问题。
- 3、定位SDK远端Maven仓库版本升级到7.5.0。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.0’ 即可。

#### 2022-08-04

**更新：**

- 1、模糊定位支持返回地址信息。
- 2、解决部分已知问题。
- 3、定位SDK远端Maven仓库版本升级到7.4.9。  
    只需要在gradle中关联implementation ‘com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.9’ 即可。

#### 2022-07-21

**更新：**

- 1、新增北斗优先定位功能，开发者可以选择使用北斗定位模块为用户提供更安全的服务，若有需要可联系客服申请。
- 2、新增定位反作弊功能，检测软件HOOK系统接口进行的定位作弊行为。
- 3、定位SDK远端Maven仓库版本升级到7.4.8。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.8’即可。

#### 2022-06-29

**更新：**

- 1、新增GPS优先设置，优先返回GPS结果，通过定位请求setGpsFirst()进行设置，具体见TencentLocationRequest。
- 2、新增定位模式设置，可以选择只使用网络定位结果或卫星定位结果，可以通过定位请求setLocMode()进行设置，具体见TencentLocationRequest。
- 3、新增场景定位模式，支持签到场景、出行场景和运动场景，简化定位请求方式，具体见场景定位。
- 4、部分功能适配Android12。
- 5、定位SDK远端Maven仓库版本升级到7.4.7。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.7’即可。

#### 2022-03-28

**更新：**

- 1、新增定位SDK隐私政策确认接口，使用定位功能前，需要先设置同意定位SDK的隐私政策，否则所有定位SDK相关功能不可用。具体使用说明见隐私合规接口。
- 2、定位SDK远端Maven仓库版本升级到7.4.6。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.6’即可。

#### 2022-03-23

**更新：**

- 1、优化单次定位精度。
- 2、定位SDK远端Maven仓库版本升级到7.4.5。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.5’即可。
- 3、在集成和升级定位SDK请您按照开发者合规指南[https://lbs.qq.com/userAgreements/agreements/complianceGuidelines](https://lbs.qq.com/userAgreements/agreements/complianceGuidelines)进行开发，定位SDK的接口与权限使用声明请参考[https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40](https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40)

#### 2022-03-19

**更新：**

- 1、修复一些已知BUG。
- 2、优化隐私合规问题。
- 3、定位SDK远端Maven仓库版本升级到7.4.4.3。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.4.3’即可。

#### 2022-03-10

**更新：**

- 1、修复一些已知BUG。
- 2、定位SDK远端Maven仓库版本升级到7.4.3。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.3’即可。

#### 2022-01-26

**更新：**

- 1、增加步骑行惯导能力。
- 2、定位SDK远端Maven仓库版本升级到7.4.2。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.2’即可。

#### 2022-01-11

**更新：**

- 1、应对合规安全需求，对相关定位凭证获取进行了降频处理。
- 2、模糊定位适配。
- 3、定位SDK远端Maven仓库版本升级到7.4.1。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.4.1’即可。

#### 2021-11-10

**更新：**

- 1、应对合规安全需求，移除了对AndroidID的读取。
- 2、定位SDK远端Maven仓库版本升级到7.3.9。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.3.9’即可。

#### 2021-09-18

**更新：**

- 1、应对合规安全需求，降低了AndroidID，设备型号的读取频率。
- 2、定位SDK远端Maven仓库版本升级到7.3.7。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.3.7’即可。

#### 2021-08-26

**更新：**

- 1、修复了7.3.4版本反馈的一些bug，提高了稳定性。
- 2、定位SDK远端Maven仓库版本升级到7.3.5。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.3.5’即可。

#### 2021-08-20

**更新：**

- 1、修复了7.3.3版本反馈的一些bug，提高了稳定性。
- 2、定位SDK远端Maven仓库版本升级到7.3.4。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.3.4’即可。

#### 2021-07-14

**更新：**

- 1、降低了获取设备型号信息的频率。
- 2、修复了7.3.0版本反馈的一些bug，提高了稳定性。
- 3、定位SDK远端Maven仓库版本升级到7.3.3。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.3.3’即可。

#### 2021-03-04

**更新：**

- 1、移除了获取Mac信息的操作。
- 2、修复demo中围栏模块在Android高版本的一些bug。
- 3、修复了7.2.8版本反馈的一些bug，提高了稳定性。
- 4、定位SDK远端Maven仓库版本升级到7.3.0。只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.3.0’即可。
- 5、新增对5G NR基站制式定位的支持

#### 2020-11-24

**更新：**

- 1、移除了imei和imsi信息，不再采集设备信息；新增setDeviceID接口，允许用户设置设备唯一标识。
- 2、单次定位支持输入request_level，返回行政区划，POI等信息。
- 3、修复了7.2.6版本反馈的一些bug，提高了稳定性。
- 4、定位SDK远端Maven仓库版本升级到7.2.8。 只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.2.8’即可。

#### 2020-04-01

**更新：**

- 1、修复了7.2.5版本反馈的一些bug，提高了稳定性。
- 2、定位SDK远端Maven仓库版本升级到7.2.6。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.2.6’即可。

#### 2020-02-12

**更新：**

- 1、修复了7.2.4版本反馈的一些bug，提高了稳定性。
- 2、移除了TencentLocationUtils里面的84转02坐标系的接口。
- 3、定位SDK远端Maven仓库版本升级到7.2.5。  
    只需要在gradle中关联implementation 'com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.2.5’即可。

#### 2019-09-18

**新增：**

- 1、从7.2.4版本开始，定位SDK支持Maven或jcenter编译。  
    只需要在gradle中关联implementation’com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.2.4’即可。
- 2、支持前台定位。  
    可以在调用requestLocationUpdates前通过TencentLocationManager.enableForegroundLocation开启前台定位。  
    定位结束时再手动调用TencentLocationManager.disableForegroundLocation关闭前台定位服务。  
    *注意使用前台服务需要在清单文件中配置服务com.tencent.map.geolocation.s。具体使用方式可以看demo中的DemoIntervalActivity的实现。

#### 2019-05-23

**新增：**

- 1、从7.1.7版本开始，我们适配了Android Q，以下几点需要开发者特别注意：  
    1.1 权限改动：target为Q需在manifest中增加ACCESS_BACKGROUND_LOCATION，动态请求权限提示用户允许全局定位，只要应用运行在Android Q的设备上，这套机制就是有效的。区别在于应用的target，如果target是Q，那么需要手动在manifest中添加ACCESS_BACKGROUND_LOCATION权限，再在应用中动态申请该权限。如果target &lt;= P，那么系统会在应用安装时自动配置ACCESS_BACKGROUND_LOCATION权限，动态请求时也会看到弹窗提示用户是只允许前台定位还是全局定位。\  
    1.2 修改用户身份识别API调用方式，从Android Q开始，将不再允许三方应用读取IMEI、IMSI、SN等信息。\  
    1.3 替换Android Q删除的API。\  
    1.4 腾讯定位SDK不使用文件功能，也不存在后台服务，其他不存在影响，如果开发者自己有使用，请参考腾讯开发平台提供的Q版本适配说明。

**修改：**

- 1、7.1.7版本优化了单次定位的逻辑，使得单次定位接口的回调精度更高。
- 2、其他来自开发者极低概率定位失败的逻辑优化。

#### 2019-04-11

**修改：**

- 1、在TencentLocation中增加新接口，返回当前位置的城市编码，getCityPhoneCode()。
- 2、优化基站定位。
- 3、修复在某些机型上调用requestLocationUpdates耗时较长的问题。

#### 2019-03-04

**修改：**

- 1、废弃startIndoorLocation和stopIndoorLocation接口，但仍能使用，改为在TencentLocationRequest中，通过setIndoorLocationMode方法来设置是否启动室内定位。
- 2、其他概率性crash和bug修复。

#### 2018-09-12

**修改：**

- 1、对定位组件做了整体的架构改造和模块优化，使得定位成功率更高。
- 2、优化了网络模块，修复在某些特定机型偶现的网络模块初始化失败。
- 3、优化蓝牙定位，避免频繁采集蓝牙导致的内存消耗过大的问题。
- 4、适配Android P版本。
- 5、其他积累的概率crash和bug修复。

**新增：**

- 1、6.2.5.3版本新增蓝牙室内定位，开发者无需修改接口，当处于可扫描beacon的环境中时，自动回调蓝牙定位结果，精度在5m以内。;

**注意：**

- 本次升级，如果业务需要混淆，请注意Proguard文件变动。

#### 2017-11-03

**修改：**

- 1、优化了在定位服务开关关闭时的定位情况，当前支持此情况下的网络定位。如果开发者禁止该选项，请自行检查该开关，或者监听onStatusChange()方法中的状态，停止定位。
- 2、优化在双卡手机上的单基站定位，定位成功率在单基站场景下的成功率提升10%左右。
- 3、其他优化和非核心逻辑上的bug fix。
- 4、适配Android O版本。

**新增：**

- 1、6.2.5.3版本新增蓝牙室内定位，开发者无需修改接口，当处于可扫描beacon的环境中时，自动回调蓝牙定位结果，精度在5m以内。;

**注意：**

- 本次升级，如果业务需要混淆，请注意Proguard文件变动。

#### 2017-10-23

**新增：**

- 1、6.2.5.1版本新增蓝牙室内定位，开发者无需修改接口，当处于可扫描beacon的环境中时，自动回调蓝牙定位结果，精度在5m以内;

**修改：**

- 1、优化了在定位服务开关关闭时的定位情况，当前支持此情况下的网络定位。如果开发者禁止该选项，请自行检查该开关，或者监听onStatusChange()方法中的状态，停止定位;
- 2、优化在双卡手机上的单基站定位，定位成功率在单基站场景下的成功率提升10%左右;
- 3、其他优化和非核心逻辑上的bug fix;
- 4、混淆配置需要变动，配置方式请查看开发包中的混淆脚本;

#### 2017-06-27

**新增：**

- 1、REQ_LEVEL_ADMIN_AREA Level开始支持位置名称和位置地址，将包含 REQ_LEVEL_NAME 接口的位置信息;

**修改：**

- 1、6.X版本，对原有架构进行了重新设计，大大提升了首次定位的速度;
- 2、优化网络传输组件，提高在弱网环境下定位速度和成功率;
- 3、对特殊机型下，定位凭据较少时，做了更多的兼容性处理，提升在极端情况下的定位成功率;
- 4、对网络定位数据流量进行了优化，流量降低约10%;

#### 2017-01-17

**新增：**

- 1、新增室内定位支持\  
    1.1 在支持腾讯室内定位的建筑物内，腾讯定位SDK会自动发起室内定位，室内定位精度可达到4~5米；当离开该建筑物时，会默认停止室内定位。\  
    1.2 同步提供楼层信息和建筑物信息;
- 2、新增使用A-GPS辅助提升GPS冷启动速度。需在AndroidManifest.xml文件中新增权限：\  
    android.permission.ACCESS_LOCATION_EXTRA_COMMANDS;
- 3、新增GPS状态返回：当GPS可用时，返回GPS当前状态，状态分为:\  
    0：无信号;\  
    1：信号弱;\  
    2：信号中;\  
    3：信号强\  
    4、更新需要增加权限，demo已经更新，详细使用方式请参加demo中的示例。

**修复：**

- 1、修复在Android N上GPS一个兼容性Crash;
- 2、修复一个网络组件的HTTPS极低概率Crash;

#### 2016-12-05

**优化：**

- 升级新的网络组件，提升网络定位速度;
- 优化Wi-Fi扫描策略，更好节省功耗;
- 优化GPS定位在某些情况下不触发回调的情况，使得GPS回调结果更快;

**新增：**

- 增加单次定位接口，可在启动或者不启动连读定位的情况下，都可以强制刷新获取一次定位结果，具体使用方式详见接口文档和官方指引
- 增加离线缓存功能，在无网情况下也可以获取非高精度的网络定位;

#### 2016-07-07

**优化：**

- 适配Android M及以上系统在权限控制上的改变;
- 在TencentLocationListener的onStatusUpdate()回调中及时提醒权限与开关的变化，开发者需要监听这些变化做出相应的交互，提醒用户及时注意开关和权限的变化;
- 全新的滤波、轨迹判断和预测算法，控制定位点偏移同时解决由于时延导致的定位点滞后;
- 优化GPS定位在某些情况下不触发回调的情况，使得GPS回调结果更快;

**新增：**

- 新增反作弊接口，TencentLocation.isMockGps()接口，用于判断GPS是否来自外部注入。

#### 2016-06-21

**优化：**

- 优化联通 3G 在 wap 接入点下，https延时过高的问题。

**修复：**

- 修复 GPS 模块的一个 NPE 异常。

#### 2016-05-10

**优化：**

- 将全部网络请求由http协议切换到https协议，保障用户位置隐私数据不会受到任何形式的窃取。
- 对AP热点进行簇去重过滤，降低AP簇的权重，提高wifi定位精度。

**修复：**

- 对于其他定位逻辑的优化以及对于在某些机型上可能的由于系统接口不返回导致的ANR问题。
- 在日本以及东南亚国家由于区域边界模糊导致返回经纬度为0.0的情况，更好的支持海外定位。

**新增：**

- 新增TencentLocation中获取当前使用坐标系（wgs84、gcj02）接口。

#### 2016-02-16

**优化：**

- 优化数据加密算法，使得网络IO上下行数据传输更加安全可靠，需要注意的是V4.5版本的jar包需要升级响应的so动态链接库。
- 优化sdk整体的框架结构，使得调用逻辑更清晰，去除冗余代码。
- 优化网络IO组件，提高首次定位速度和整体的定位速度。

**新增：**

- 在TencentLocationManager类中增加pause和resume两个状态，实现快速的定位组件启停。在pause状态下，仍然可以通过getLastLocation接口获取最后的定位位置，但需要通过时间戳判断其时效性。
- 增加方向接口， TencentLocationRequest.create().setAllowDirection(allowDirection)，通过调用Request的该方法，可以启动传感器获取当前方向，通过TencentLocation的getDirection()方法获取。

#### 2015-11-19

**优化：**

- 优化基站定位算法，解决基站长时间不切换导致的定位点偏移。
- 优化TencentLocationListener中的回调接口void onStatusUpdate(String name, int status, String desc);

**新增：**

- 增加状态码：STATUS_GPS_AVAILABLE、STATUS_GPS_UNAVAILABLE、STATUS_DENIED，能够返回更多状态信息的改变。状态码说明见表格。建议业务方监听这个状态改变，设计合理的交互方式，及时提醒用户改变手机中设置项的开关状态，提高定位精度

**修复：**

- 修复对android M下当位置开关关闭时，无法进行WIFI扫描导致的无法定位的问题。此时onStatusUpdate接口会返回name=wifi时，status=2，收到该状态码后，请及时提醒用户打开位置开关。

#### 2015-09-18

**优化：**

- 全新的定位和滤波算法，大幅度优化定位点偏移，提高定位精度

**新增：**

- 新增对android M支持
- 新增支持全平台（arm64_v8，arm_v7a,x86_64）so文件

**修复：**

- 某些机型上使用新的api导致的NoSuchMethodError异常crash

#### 2015-08-18

**优化：**

- 优化网络库，提升定位速度，避免可能出现的因耗时导致的UI卡顿
- 优化定位算法和过滤规则，使得定位更精确，避免出现大范围跳点的情况
- 优化偏转算法，将偏转算法放在本地，减少网络延时，提高首次定位的速度

**新增：**

- 新增里程计算接口，输出从行程开始到结束的里程（公里数，精确到10米）  
    so文件增加对arm64位架构支持

**修复：**

- 跨版本升级导致的sqlite异常
- 因网络延时导致的定位点回撤

#### 2015-05-14

**优化：**

- 优化定位漂移的问题

**新增：**

- 允许App处理libtencentloc.so加载过程

**修复：**

- Wifi扫描不正常时定位失败或定位出错的问题
- 网络模块引起的OOM

#### 2015-02-12

**优化：**

- 优化网络模块
- 提高定位准确性

**新增：**

- 通过传感器获取方向
- 判断定位权限是否被禁止

**修复：**

- 某些机型上的crash

#### 2014-09-18

**新增：**

- 地理围栏(位置提醒)功能

#### 2014-09-11

**修复:**

- Wi-Fi热点数较多的环境中缓存无效
- 某些编译环境下出现 NoClassDefFoundError: c.t.m.g.f

#### 2014-08-29

**优化:**

- 升级网络访问模块, 提升网络稳定性

**新增：**

- 增加TencentLocationManager.getCoordinateType()用于查询当前坐标系

**修复:**

- 不能区分定位失败原因(增加ERROR_UNKNOWN错误码)
- 定位完成后未及时清理Wi-Fi扫描结果

#### 2014-08-04

**修复:**

- ACCESS_COARSE_LOCATION权限相关的问题
- 多线程下调用引起无法扫描WiFi的问题
- 定位周期为0时GPS定位引起的线程问题

#### 2014-06-23

**优化:**

- 重新设计API接口，更加简单易用
- 优化Cache减少网络请求, 更省流量

**新增：**

- 支持在主线程和非主线程中定位

**修复:**

- Context相关的内存泄露问题
- 部分机型上无法正确获取定位参数的问题

#### 2014-03-07

**修复：**

- 修复BroadcastReceiver被第三方攻击漏洞

**新增：**

- 增加Name接口

**优化：**

- 优化Key鉴权体系，更加方便的key设置方式

#### 2014-01-01

**修复：**

- 修复网络状态读取错误导致的网络失败
- 修复基站数据对齐错误

**优化：**

- 增加定位信号读取失败错误回调

#### 2013-10-18

**修复：**

- 修复拷贝错误导致的OOM异常
- 修复部分手机无法读出正确基站信息时导致无回调现象
- 修复部分刷机包GPS状态信息不准确引起的Crash

**优化：**

- 优化首次定位启动时间

#### 2013-5-30

**修复：**

- 网络包名更改
- Timer取消后置空

**新增：**

- CDMA基站经纬度获取。

**优化：**

- 数据接压缩功能取消

#### 2013-4-23

**修复：**

- 网络中断后恢复立即更新位置。
- GPS偏转失败引发错误。
- 修改平板电脑没有GPS时引发的错误。

**新增：**

- 注册码验证功能，便于更好地管理服务、发现问题，以便进一步提升服务质量。

**优化：**

- 优化网络模块，在信号较差的地方提高可使用率。

#### 2013-3-5

**v1.0 版本发布。主要提供以下功能：**

- 支持GPS定位与网络定位；
- 支持当前位置查询；
- 支持行政区划查询；
- 支持附近POI查询；

### 2.18 合规说明

尊敬的开发者：

感谢您选择使用腾讯定位SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为“未明示收集使用个人信息的目的、方式和范围”，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯定位SDK开发、运营您的App时，应当在使用腾讯定位SDK产品/服务前向App的最终用户披露腾讯定位SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯定位SDK的相关服务，具体合规要求参见[《腾讯定位SDK个人信息保护规则》](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)。

#### 详细说明

为帮助使用Android 定位 SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《Android 定位 SDK接入使用说明文档》（以下简称“文档”），便于您使用Android 定位 SDK 过程中符合相应的合规要求。请您在接入、使用Android 定位 SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/androidLocationSDK/androidGeoDownload](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoDownload)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅Android参考示例：

| <!--CODEINLINE-->
第三方SDK名称：Android 定位 SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：帮助用户定位在地图上的位置并为用户提供定位服务，以及基于《中华人民共和国反电信网络诈骗法》及相关监管要求进行的反诈监测，识别恶意应用、仿冒/篡改应用，防范电信网络诈骗风险。

处理的个人信息类型：OAID、操作系统及版本、设备型号、WIFI信息（WiFi状态、WIFI参数、附近的WIFI列表、连接的WIFI）、传感器信息（重力传感器、陀螺仪传感器 、加速度传感器 、磁场传感器 、旋转矢量传感器 ）、蓝牙信息、精确位置信息（GPS信息）、SIM卡状态、位置服务获取、电话状态获取、网络运营商名称，手机制式、集成本SDK的宿主APP包信息（应用包名、安装包sha1、安装包md5、安装包大小）

实现SDK产品功能所需的权限：位置权限（必选）、网络权限（必选）、蓝牙扫描权限（可选）、网络与wifi状态权限（可选）、前台service权限（可选）、后台定位权限（可选）。

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoOverview

处理方式（可选披露）：信息加密后通过HTTPS方案传输。

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/agreePrivacy)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数 TencentLocationManager.getInstance()  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoContinue)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoContinue)查看详细操作指引。
  - 指导建议  
      请您重点关注，在APP安装、运行和使用相关功能时，您应遵从国家相关法律法规、监管政策及标准的要求，收集用户个人信息或申请敏感权限，不得存在以下违规行为：  
      (1)  
      未经用户同意不得收集任何个人信息。  
      (2)  
      非服务所必需或无合理应用场景下，用户拒绝相关授权申请后，应用不得自动退出或关闭。  
      (3)  
      在用户明确拒绝权限申请后，APP不应向用户频繁弹窗或反复申请开启与当前服务场景无关的权限、影响用户正常使用，建议掌握合适时机申请敏感权限，不得影响其他功能可用。  
      (4)  
      不得未明确告知用户索取权限的目的和用途。  
      (5)  
      APP首次打开或运行中，未见使用权限对应的相关功能或服务时，不应提前向用户弹窗申请开启敏感权限。
5. Demo的使用说明  
    为了帮助您快速了解、体验SDK功能，我们向您提供SDK Demo，仅供您参考，不做为正式产品。请您理解，由于Demo运行方式与正式APP运行方式有所差异，为实现Demo正常运行以便向您提供尽可能全面的SDK功能体验，我们在Demo中引用了部分依赖库，且仅限于在Demo场景下使用。当您接入正式SDK产品时请按照SDK正式集成文档进行操作。

| <!--CODEINLINE-->
// <-以下为demo场景用到的权限/信息参数/第三方SDK，不是必须的，SDK本身功能不需要>
<!-- Demo中使用了腾讯地图 sdk, 腾讯地图 sdk 还要求的以下权限 -->
<uses-permission android:name="android.permission.WAKE_LOCK"/>
<uses-permission android:name="android.permission.READ_PHONE_SINTERNETWIFI_STATE"/>
<uses-permission android:name="android.permission.CALL_PHONE"/>
<!-- 非必须权限, 用于 notification 振动 -->
<uses-permission android:name="android.permission.VIBRATE"/>

<!--/CODEINLINE--> |
| --- |

6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入Android 定位 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入Andorid 定位 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当Android 定位 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的Android 定位 SDK升级到最新版本。
  - 其他国家相关法律法规、监管政策及标准的要求。
  - [《个人信息保护法》](http://www.npc.gov.cn/npc/c30834/202108/a8c4e3672c74491a80b53a172bb753fe.shtml)
  - [《工业和信息化部关于开展信息通信服务感知提升行动的通知》](http://www.gov.cn/zhengce/zhengceku/2021-11/06/content_5649420.htm)
  - [《工业和信息化部关于开展纵深推进APP侵害用户权益专项整治行动的通知》](http://www.gov.cn/zhengce/zhengceku/2020-08/02/content_5531975.htm)
  - [《工业和信息化部关于开展APP侵害用户权益专项整治工作的通知》](http://www.gov.cn/xinwen/2019-11/07/content_5449660.htm)
  - [《App违法违规收集使用个人信息行为认定方法》](http://www.cac.gov.cn/2019-12/27/c_1578986455686625.htm)
  - [《App违法违规收集使用个人信息自评估指南》](http://pip.tc260.org.cn/jbxt/privacy/detail/20190302114600934277)
  - [《常见类型移动互联网应用程序必要个人信息范围规定》](http://www.gov.cn/zhengce/zhengceku/2021-03/23/content_5595088.htm)
  - [《GB/T 35273-2020信息安全技术个人信息安全规范》](http://c.gb688.cn/bzgk/gb/showGb?type=online&hcno=4568F276E0F8346EB0FBA097AA0CE05E)
  - [《网络安全标准实践指南—移动互联网应用程序（App）使用软件开发工具包（SDK）安全指引》](https://www.tc260.org.cn/front/postDetail.html?id=20201126161240)
  - [《网络安全标准实践指南—移动互联网应用程序（App）系统权限申请使用指南》](https://www.tc260.org.cn/front/postDetail.html?id=20200918163359)

#### 隐私政策说明

1. 确保已使用最新版本的腾讯位置服务SDK。
2. 您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3. 您务必告知App用户您的App使用了腾讯定位SDK服务，如在使用APP前以文字的方式告知用户为了地图、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯定位SDK服务。
5. 定位SDK本身存在多种定位途径，由于授权提醒和开关打开提醒涉及用户交互，交互的一致性对APP非常重要，所以SDK内部不会监听手机位置服务开关状态和APP权限。
6. 可能在部分机型和场景下，虽然没有权限或者开关关闭仍然能拿到位置的情况，请开发者自行监听开关状态和位置权限来合理调用定位组件，如果由此引发的用户隐私争议，腾讯不承担任何法律责任。
7. 当开发者在其应用或产品中集成了腾讯定位产品时，我们将获取Wi-Fi状态信息、定位信息、终端设备唯一标识符，以便给开发者返回终端用户的位置信息并向终端用户提供定位服务。
8. 若遇到定位频次超过业务应有范围的情况，可参考[FAQ](https://lbs.qq.com/faq/positionSdkFaq/androidQSdk)中的解决办法。

## 3. Android导航SDK

> 原文：https://lbs.qq.com/mobile/AndroidNavigationX/guide/summary
> 收录页面：34 篇（按官网左侧文档树顺序）

### 3.1 概述

[切换至旧版本导航页面](https://lbs.qq.com/mobile/AndroidNaviSDK/naviGuide/summary)

最后更新时间:2026-11-09

腾讯导航SDK是一款对移动端开发者开放地图导航能力的产品，功能包括路径规划、路况更新、导航信息回调、导航相关事件回调、自定义UI等，开发者可以集成腾讯导航SDK轻松实现精准导航能力+获取实时导航数据。
应用场景包括网约车业务、物流业务等。
您需申请Key才能使用导航SDK，请在控制台创建Key并申请相关的地图、导航权限。
任何非营利性产品请直接使用，有商业目的产品或者定制化需求请联系商务合作，我们会提供现场支持、导航小助手、大客户企业微信群等支持。
#### SDK名称：腾讯地图导航SDK

#### 开发者：深圳市腾讯计算机系统有限公司

#### 版本：7.10.0

#### 导航能力介绍

**驾车导航**

- 支持置多种路线偏好设，如躲避拥堵、不走高速、少收费等
- 支持模拟导航功能
- 支持配置个性化地图
- 支持设置车牌号规避限行区域，提供限行信息
- 支持设置最多16个途经点，支持途经点预计剩余时间、剩余里程计算
- 支持语音播报，如有定制需求也支持开发者使用其他第三方语音播报库
- 支持设置最多32个自定义的避让区域，路径规划会智能避让
- 支持导航过程备选路线的开启、关闭、挑选等逻辑

**货车导航**

- 支持根据设置的车型并结合货车限行政策规划合理路线
- 同时继承驾车导航能力
- 自定义路线导航功能：\  
    适用于需要按照业务特定要求行驶或根据业务经验路线行驶的场景。\  
    （本功能为高级付费功能，您可[提交商务合作工单](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)试用及购买。）\  
    ![](https://p.qpic.cn/lbsconsole/0/194dabf59b133256799e27f057ecc9c4/0)

**步行导航**

- 支持模拟导航功能
- 支持配置个性化地图

**骑行导航**

- 支持电动车参数，提供精准的预计到达时间
- 支持模拟导航功能
- 支持配置个性化地图

#### 个人信息处理规则：[https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7](https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7)

#### 使用说明：[https://lbs.qq.com/mobile/AndroidNavigationX/guide/quick_integrate](https://lbs.qq.com/mobile/AndroidNavigationX/guide/quick_integrate)

#### 参考手册：[https://mapapi.qq.com/sdk/navi/Android/docs/7_5_0/reference/packages.html](https://mapapi.qq.com/sdk/navi/Android/docs/7_5_0/reference/packages.html)

#### 合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/naviSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/naviSdkComplianceGuide)

### 3.2 快速集成

最后更新时间:2025-04-10

推荐使用 AndroidStudio 作为开发工具。这里我们提供了腾讯导航 SDK 在 AndroidStudio 中的工程配置方法。

#### 创建AndroidStudio项目

在AndroidStudio中创建一个空的Android项目。

#### 在项目中集成SDK

在工程 build.gradle 文件中，添加 maven 地址：

```
maven{
    url "https://oss.sonatype.org/content/groups/public/"
}
maven{
    url "https://oss.sonatype.org/content/repositories/snapshots/"
}
```

在项目 build.gradle 文件中添加导航sdk 依赖：(参考最新版本)

```java
//module 依赖
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:${sdk_version}"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:${sdk_version}"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:${sdk_version}"
}
```

#### 在 AndroidManifest.xml 配置key

开发者申请 key 后，把 Key 输入工程的 AndroidManifest.xml 文件中，在 application 标签里，添加名称为 TencentMapSDK 的 meta，如下所示( value 值为申请的 key )：

```
<application
    <meta-data
        android:name="TencentMapSDK"
        android:value="*****-*****-*****-*****-*****-*****"/>
</application>
```

#### 在AndroidManifest.xml中添加权限配置

导航SDK需要使用网络等系统权限，在AndroidManifest.xml文件里，添加如下权限：

```java
<!-- 通过GPS得到精确位置 -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
<!-- 通过网络得到粗略位置 -->
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
<!-- 访问网络，某些位置信息需要从网络服务器获取 -->
<uses-permission android:name="android.permission.INTERNET"/>
<!-- 访问WiFi状态，需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>
<!-- 修改WiFi状态，发起WiFi扫描, 需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_WIFI_STATE"/>
<!-- 访问网络状态, 检测网络的可用性，需要网络运营商相关信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>
<!-- 访问网络的变化, 需要某些信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE"/>
<!-- 蓝牙扫描权限 -->
<uses-permission android:name="android.permission.BLUETOOTH"/>
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN"/>
<!-- 前台service权限 -->
<uses-permission android:name="android.permission.FOREGROUND_SERVICE"/>
<!-- 后台定位权限 -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION"/>
<!-- A-GPS辅助定位权限，方便GPS快速准确定位 -->
<uses-permission android:name="android.permission.ACCESS_LOCATION_EXTRA_COMMANDS"/>
```

#### 在proguard-rules.pro中添加混淆配置

如果需要混淆您的工程，请在module里找到 proguard-rules.pro文件，添加如下混淆脚本：

```
# 导航核心库
-keep class com.tencent.navix.**{*;}
-keep class com.tencent.gaya.**{*;}
-keep class com.tencent.map.**{*;}
-keep class com.tencent.mapsdk.**{*;}
-keep class com.tencent.tencentmap.**{*;}
-keep class com.tencent.bugly.**{*;}
-keep class com.tencent.feedback.**{*;}
-keep class com.tencent.tmsbeacon.**{*;}
-keep class com.tencent.tmsqmsp.**{*;}
-keep class com.tencent.lbssearch.**{*;}
-keep class com.tencent.moduleSDK.**{*;}
-keep class com.tencent.pangu.**{*;}
-keep class com.qq.taf.**{*;}
-keep class com.qq.jce.**{*;}
-keep class c.t.**{*;}

# TTS库
-keep class com.tencent.ai.**{*;}
-keep class com.tencent.btts.**{*;}
-keep class kael.tools.log.**{*;}
-keep class qrom.component.log.**{*;}
```

#### 在启动APP时调用如下代码

```java
NavigatorZygote.with(context.getApplicationContext()).init(
        NavigatorConfig.builder()
        .setUserAgreedPrivacy(true)     // 设置同意隐私协议
        .setDeviceId("custom_device_id")    // 设置自定义的设备ID，用于问题排查(只以首次设置为准)
        .setDeviceModel(Build.MODEL)        // 设置设备型号，帮助问题排查
        .setDeveloperKey("developer_key")   // 设置开发者KEY
    .build()
);

// 注意：6.11.0开始需要同意隐私后再启动导航
NavigatorZygote.with(context.getApplicationContext()).start();
```

### 3.3 隐私合规接口

最后更新时间:2025-03-14

在初始化导航SDK时，需设置同意导航SDK的隐私协议后才能正常使用导航SDK功能。

```
NavigatorZygote.with(applicationContext).init(NavigatorConfig.builder()
    .setUserAgreedPrivacy(true)  // 设置同意导航SDK隐私协议
    .build())
```

**从6.11.0起，在初始化SDK后，需要显示调用开启SDK的方法。**

以下是初始化和开启SDK的示例：

```
// 设置同意地图SDK隐私协议
TencentMapInitializer.setAgreePrivacy(getApplicationContext(), true);
// 开启地图SDK
TencentMapInitializer.start(getApplicationContext());

// 初始化导航SDK
NavigatorZygote.with(getApplicationContext()).init(
        NavigatorConfig.builder()
                // 设置同意导航SDK隐私协议
                .setUserAgreedPrivacy(true)
                // 设置自定义的可区分设备的ID
                .setDeviceId("develop_custom_id_123456")
                .build()
);
// 开启导航SDK
NavigatorZygote.with(getApplicationContext()).start();
```

### 3.4 快速开始

最后更新时间:2025-03-24

实现导航功能的最基本的步骤包括：初始化、路径规划、开启导航以及结束导航。

![](https://p.qpic.cn/lbsconsole/0/bf8eab4f074c748881ce91b1a789160d/0)

#### 初始化

```
NavigatorZygote.with(context.getApplicationContext()).init(
    NavigatorConfig.builder()
        .setUserAgreedPrivacy(true)         // 设置同意隐私协议
        .setDeviceId("custom_device_id")    // 设置自定义的设备ID，用于问题排查
        .setDeviceModel(Build.MODEL)        // 设置设备型号，帮助问题排查
        .setDeveloperKey("developer_key")   // 设置开发者KEY
    .build()
);
NavigatorZygote.with(context.getApplicationContext()).start();
```

#### 创建管理类

##### 1.创建驾车 NavigatorDrive

```java
NavigatorDrive navigatorDrive = NavigatorZygote.with(context).navigator(NavigatorDrive.class);
```

##### 2.创建导航地图层 NavigatorLayerRootDrive

```java
NavigatorLayerRootDrive layerDrive;
// 1.通过NavigatorViewStub布局创建驾车地图层
NavigatorViewStub navigatorViewStub = findViewById(R.id.navigator_view_stub);
navigatorViewStub.setTravelMode(NavRouteReqParam.TravelMode.TravelModeDriving);
navigatorViewStub.inflate();
layerDrive = navigatorViewStub.getNavigatorView();
// 2.或者手动创建驾车地图层，并添加到你自己的ViewGroup
// layerDrive = NavigatorZygote.with(context).view(NavigatorLayerRootDrive.class);
// viewGroup.addView(layerDrive.getView());
```

##### 3.创建默认面板 NavigatorLayerViewDrive，并添加到导航地图层

```java
NavigatorLayerViewDrive viewDrive = new NavigatorLayerViewDrive(context);
layerDrive.addViewLayer(viewDrive);
```

##### 4.将导航地图层绑定到Navigator

```java
navigatorDrive.bindView(layerDrive);
```

#### 路径规划

```
navigatorDrive.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeDriving)
                .start(new NavSearchPoint(39.984108, 116.308082))
                .end(new NavSearchPoint(39.896938, 116.316483))
                .build(),
        (DriveRoutePlanRequestCallback) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result
                return;
            }
        }
);
```

#### 开始导航

```
// 使用算路结果中合法的路线ID开始导航
navigatorDrive.startNavigation(routeId);
```

```
// 使用算路结果中合法的路线ID开始模拟导航
navigatorDrive.simulator()
        .setConfig(SimulatorConfig
                .builder(SimulatorConfig.Type.REPLAY_LOCATIONS_FROM_FILE)
                .setSimulateSpeed(55)  // 设置模拟导航速度
                .build()
        )
        .setEnable(true);
navigatorDrive.startNavigation(routeId);
```

#### 结束导航

```
// 结束导航
navigatorDrive.stopNavigation();
```

#### 常见问题

- 进入导航已经设置了隐私接口为什么还出现崩溃？  
    导航中设置设置导航隐私接口的同时也需要同意地图隐私接口:TencentMapInitializer.setAgreePrivacy(getApplicationContext(), true)。
- 进入导航页面编译为什么会冲突  
    使用新版本导航SDK内部已经依赖了定位和地图，外部就不可以再引入相关库。
- 从定位和地图切到导航后如何使用地图和定位  
    非导航界面地图使用方式和原地图SDK相同，定位可以参考[导航的方式](https://lbs.qq.com/mobile/AndroidNavigationX/guide/drive_navigation/location_api)，接入期间存在问题可以[工单](https://lbs.qq.com/dev/console/ticket/create?name=Android%E5%AF%BC%E8%88%AASDK)联系我们帮您解答。

### 3.5 驾车路径规划

最后更新时间:2025-03-14

路径规划可根据起点、终点、途径点的经纬度以及POI ID，给用户提供出行路线。路径规划成功后得到1～3条路线信息，根据路线信息可以在地图上进行位置标注、绘制路线等操作。 发起路径规划方法如下：

```
// 发起驾车导航路线规划
navigatorDrive.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeDriving)
                .start(new NavSearchPoint(39.984108, 116.308082))
                .end(new NavSearchPoint(39.896938, 116.316483))
                .build(),
        (DriveRoutePlanRequestCallback) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result          
                navigatorDrive.simulator()
                        .setConfig(SimulatorConfig
                                .builder(SimulatorConfig.Type.REPLAY_LOCATIONS_FROM_FILE)
                                .setSimulateSpeed(55)  // 设置模拟导航速度
                                .build()
                        )
                        .setEnable(true);
                // 发起模拟导航
                navigatorDrive.startNavigation(navRoutePlan.getRouteDatas().get(0).getRouteId());
            }
        }
);
```

#### 算路参数

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| `end` |  | `NavSearchPoint` | 是 | 路径规划终点 |
|  | `latitude` | double | 是 | 纬度坐标 |
|  | `longitude` | double | 是 | 经度坐标 |
|  | `poiId` | Striing | 否 | 终点POI ID(可通过腾讯位置服务地点搜索服务得到)，当目的地为较大园区、小区时，会以引导点作为终点（如出入口等），体验更优。<br>该参数优先级高于坐标，但是当目的地无引导点数据或POI ID失效时，仍会使用坐标作为终点 |
|  | `poiName` | String | 否 | 终点的名称 |
| `start` |  | `NavSearchPoint` | 是 | 路径规划起点，一般使用当前定位点赋值 |
|  | `latitude` | double | 是 | 纬度坐标 |
|  | `longitude` | double | 是 | 经度坐标 |
|  | `poiId` | String | 否 | 该地点的唯一标识，即poi id。解释同下方终点的uid |
| `wayPoints` |  | `List<NavSearchPoint>` | 否 | 途经点数组，最多设置16个。<br>路线规划按照数组的顺序进行，不会按路径最短原则进行调整途经点到达顺序。 |
| `options` |  | `RoutePlanOptions` | 是 | 路线规划策略 |
|  | `avoidToll` | boolean | 否 | 是否避开收费站，默认为NO |
|  | `avoidHighway` | boolean | 否 | 是否避开高速公路，默认为NO |
|  | `avoidCongestion` | boolean | 否 | 是否避开拥堵，默认为NO |
|  | `preferHighway` | boolean | 否 | 是否优先高速，默认为NO |
|  | `preferShortTime` | boolean | 否 | 是否优先时间短路线，默认为NO |
|  | `preferBigRoad` | boolean | 否 | 是否优先大路，默认为NO |
|  | `naviScene` | int | 是 | 0: 普通导航；1:接驾；2:送驾。<br>网约车场景下务必传递接送驾参数，可提升导航终点的准确性 |
|  | `licenseNumber` | Striing | 否 | 车牌号。路径规划会根据车牌号进行限行区域避让 |
|  | `preLocations` | `List<NavGpsLocation>` | 否 | 前序点。最好传入路线规划之前最新的50个定位点，以提高起点的准确性。<br>定位信息有一定的误差，所以通过历史定位点去判断起点位置会更加准确 |

#### 算路结果

###### NavRoutePlan

算路结果，包含成功与异常：

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| error |  | `NavError` | 否 | 算路失败原因 |
| navRoutePlan |  | `NavRoutePlan<NavDriveRoute>` | 否 | 算路结果 |
|  | `routeDatas` | `List<NavDriveRoute>` | 是 | 算路的路线数据，包含1～3条路线 |

###### NavDriveRoute

每条路线NavDriveRoute包含数据如下：

| 参数 |  | 类型 | 是否必填 |
| --- | --- | --- | --- |
| `recommendType` | `NavRecommendRouteInfo.Type` | 是 | 推荐该路线的理由 |
| `routeID` | String | 是 | 路线id |
| `distance` | int | 是 | 路线总距离，单位：米 |
| `time` | int | 是 | 总预计时间. 单位，分钟 |
| `trafficLightCount` |  | int | 是 |
| `fee` | int | 是 | 路线预计所需高速费 单位: 元 |
| `routePoints` | `List<LatLng>` | 是 | 路线点串数据, 可以用地图SDK绘制路线 |
| `trafficItems` | `List<NavRouteTrafficItem>` | 是 | 路况数据，可以用地图SDK绘制路线的时候加上路况颜色 |
| `waypoints` | `List<NavWaypoint>` | 否 | 途经点信息 |
| `segmentItems` | `List<NavRouteSegment>` | 否 | 路线分段信息 |
| `routeExplains` | `List<NavRouteExplain>` | 否 | 路线解释性信息 |
| `trafficLights` | `List<NavRoutePoint>` | 否 | 路线红绿灯信息 |

###### NavError.Code

算路失败错误原因：

```
// NavError.Code

NET_ERROR(1001),
NET_UNAVAILABLE(1002),
NET_TIME_OUT(1003),
DATA_INVALID(2001),
OD_ERROR(2002),
WP_ERROR(2003),
ADSORBENT_ERROR(2004),
CALC_ROUTE_ERROR(2005),
AUTHENTICATION_ERROR(2006),
POINTS_ERROR(2007),
INNER_SERVER_ERROR(2999);
```

#### 注意

在发起导航路线请求前需要先同意[隐私合规接口](https://lbs.qq.com/mobile/AndroidNavigationX/guide/privacy)

### 3.6 驾车导航控制

最后更新时间:2025-03-14

#### 驾车导航接口总览

```
public interface Navigator {

    /**
     * 请求路线规划
     *
     * @param requester 路线规划请求
     * @param callback 路线规划回调
     */
    void searchRoute(RoutePlanRequester requester, RoutePlanRequestCallback callback);

    /**
     * 发起重新算路
     *
     * @param param 通过{@link NavRerouteReqParam#newBuilder(Class)}构建Builder
     * @see NavRerouteReqParam.SearchPreferenceParamBuilder
     * @see NavRerouteReqParam.SwitchParallelRoadParamBuilder
     * @see NavRerouteReqParam.OffCourseParamBuilder
     * @see NavRerouteReqParam.RestoreParamBuilder
     * @see NavRerouteReqParam.RefreshParamBuilder
     * @see NavRerouteReqParam.DestinationParamBuilder
     * @see NavRerouteReqParam.WaypointParamBuilder
     * @see NavRerouteReqParam.DestAndWaypointParamBuilder
     */
    void reroute(NavRerouteReqParam param);

    /**
     * 开始导航
     *
     * @param routeId 开启导航使用的路线ID
     */
    void startNavigation(String routeId);

    /**
     * 停止导航
     */
    void stopNavigation();

    /**
     * 获取定位接口
     *
     * @return 定位接口类
     */
    LocationApi locationApi();

    /**
     * 是否导航中
     *
     * @return 导航状态
     */
    boolean isNavigating();

    /**
     * 获取导航模拟器
     * @return 导航模拟器
     */
    Simulator simulator();

    /**
     * 绑定导航图层
     *
     * @param navigatorView 导航图层
     */
    void bindView(NavigatorLayerRoot navigatorView);

    /**
     * 解绑导航图层
     *
     * @param navigatorView 导航图层
     */
    void unbindView(NavigatorLayerRoot navigatorView);

    /**
     * 设置TTS播报模式
     *
     * @param ttsMode 设置TTS模式
     */
    void setTTSMode(NavTTSMode ttsMode);

    NavTTSMode getTTSMode();

    /**
     * 设置TTS播放器
     *
     * @param ttsPlayer 设置TTS播放器
     */
    void setTTSPlayer(NavigatorTTSPlayer ttsPlayer);

    /**
     * 获取当前TTS播放器
     *
     * @return TTS播放器
     */
    NavigatorTTSPlayer getTTSPlayer();

    /**
     * 设置黑夜白天模式
     *
     * @param dayNightMode 黑夜白天模式
     */
    void setDayNightMode(NavDayNightMode dayNightMode);

    NavDayNightStatus getNavDayNightStatus();

    NavDayNightMode getNavDayNightMode();

    /**
     * 重复上一轮TTS播报
     */
    void repeatTTS();

    /**
     * 获取当前导航数据
     * @return 导航数据
     */
    NavRouteDataInfo getNavRouteDataInfo();

    /**
     * 注册导航监听
     *
     * @param observer 监听对象
     * @return 是否注册成功
     */
    boolean registerObserver(BaseNavigatorObserver observer);

    /**
     * 注销导航监听
     *
     * @param observer 监听对象
     * @return 是否注销成功
     */
    boolean unregisterObserver(BaseNavigatorObserver observer);

    /**
     * 注册导航监听
     *
     * @param observer 监听对象
     * @param looper 监听回调线程Looper，需保证已调用prepare方法；若为空，则等同于不指定
     * @return 是否注册成功
     */
    boolean registerObserver(BaseNavigatorObserver observer, Looper looper);

    /**
     * 注销导航日志监听
     *
     * @param observer 监听对象
     * @return 是否注销成功
     */
    boolean unregisterObserver(NavigatorLogObserver observer);

    /**
     * 注册导航日志监听
     *
     * @param observer 监听对象
     * @param looper 监听回调线程Looper，需保证已调用prepare方法；若为空，则等同于不指定
     * @return 是否注册成功
     */
    boolean registerObserver(NavigatorLogObserver observer, Looper looper);

    /**
     * 设置多路线配置
     *
     * @param multiRouteConfig 多路线配置
     */
    void setMultiRouteConfig(MultiRouteConfig multiRouteConfig);

    /**
     * 设置主路
     *
     * @param routeId 路线ID
     */
    void setMainRoute(String routeId);

    /**
     * 设置途经点判达策略
     */
    void setWaypointArriveMode(NavWaypointArriveMode arriveMode);

    /**
     * 设置终点判达配置，需要在导航开始前设置
     *
     * @param destArriveConfig 终点判达配置
     */
    void setDestArriveConfig(DestArriveConfig destArriveConfig);

    /**
     * 删除伴随路线
     *
     * @param routeId 路线ID
     * @return -1：内部错误，0:成功； 1: 此路线是导航主路线；2:没找到对应的路线；3: 当前非导航状态，无法删除
     */
    int deleteBackupRoute(String routeId);

    /**
     * 删除所有伴随路线
     */
    void deleteAllBackupRoutes();

    /**
     * 获取当前导航数据
     * @return 导航数据
     */
    NavDriveDataInfoEx getNavRouteDataInfo();

    /**
     * 设置路径规划缓存数，[1, 8]，默认 1，需要在首次算路之前设置
     * @param routePlanCacheSize
     */
    void setRoutePlanCacheSize(int routePlanCacheSize);
}
```

#### 导航中重新算路

在导航过程中可主动触发重新算路`NavigatorDrive#reroute(...)`，包括：平行路切换，刷新路线，修改目的地，修改途经点，修改途经点以及目的地，修改算路策略。

> 平行路切换相关回调：当导航过程所在的位置，具有两条相邻的平行路时，导航SDK会告知开发者可切换到的平行路类型，以解决由于系统GPS定位误差带来的道路识别不准的问题。 类型包括：主路、辅路、桥上、桥下、在对面。
> 需要注意的是，回调会通知开发者不展示任何切换按钮、展示1个切换按钮和展示2个切换按钮。 如果开发者需要自己定UI的话请处理该回调，以及用户点击按钮时需要开发者调用导航SDK相应的切换路线的方法。
> 开发者可以通过`NavigatorDriveObserver`获取平行路切换的回调，做对应处理

```
navigatorDrive.registerObserver(new SimpleNavigatorDriveObserver() {
    @Override
    public void onUpdateParallelRoad(NavParallelRoadStatus parallelRoadStatus) {
        super.onUpdateParallelRoad(parallelRoadStatus);
        // 
    }
});
```

**平行路切换**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.SwitchParallelRoadParamBuilder.class)
        .userHintType(UserHintType._ServingRoad)
        .build()
);
```

**路线刷新**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.RefreshParamBuilder.class)
        .build()
);
```

**路线还原**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.RestoreParamBuilder.class)
        .dest(new NavSearchPoint(39.896938, 116.316483))
        .routeId("routId")  // 期望还原的路线ID
        .webServiceRequestId("webServiceRequestId")  // 路线ID对应的当次请求ID
        .build()
);
```

**修改途径点**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.WaypointParamBuilder.class)
        .waypoint(new ArrayList<>())
        .build()
);
```

**修改目的地**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.DestinationParamBuilder.class)
        .dest(new NavSearchPoint(39.896938, 116.316483))
        .build()
);
```

**修改途径点和目的地**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.DestAndWaypointParamBuilder.class)
        .dest(new NavSearchPoint(39.896938, 116.316483))
        .waypoint(new ArrayList<>())
        .build()
);
```

**修改算路偏好**

```
navigatorDrive.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.SearchPreferenceParamBuilder.class)
        .avoidHighway(false)
        .preferBigRoad(true)
        .(...)
        .build()
);
```

### 3.7 导航事件监听

最后更新时间:2025-03-14

#### 导航事件监听注册

通过NavigatorDrive#registerObserver注册驾车导航回调

```
navigatorDrive.registerObserver(new SimpleNavigatorDriveObserver());
// 或
navigatorDrive.registerObserver(new NavigatorDriveObserver() {...});
```

#### 导航事件回调列表

```
public interface NavigatorDriveObserver {

    /**
     * 开始导航
     */
    void onDidStartNavigation();

    /**
     * 结束导航
     */
    void onDidStopNavigation();

    /**
     * 即将到达目的地
     */
    void onWillArriveDestination();

    /**
     * 诱导信息回调
     *
     * @param nav_data_info
     */
    void onNavDataInfoUpdate(NavDriveDataInfo nav_data_info);

    /**
     * 导航定位信息回调
     *
     * @param navLocationInfo
     */
    void onNavLocationInfoUpdate(NavLocationInfo navLocationInfo);

    /**
     * 进入偏航态
     * Init = 0,
     * OffRoute,
     * SwitchParallelRoad,
     * AddRoutes,
     * TrafficRefresh,
     * Refresh,
     * ChangeDest,
     * ChangeWaypoints,
     * ChangeDestAndWaypoints,
     * ChangeSearchPreference,
     * RestoreRoute,
     *
     * @param reason
     */
    void onStartRerouting(int reason);

    /**
     * 初始算路
     *
     * @param navRoutePlan
     */
    void onRouteRequestDidSucceed(NavDriveRoutePlan navRoutePlan);

    /**
     * 重新算路
     * Init = 0,
     * OffRoute,
     * SwitchParallelRoad,
     * AddRoutes,
     * TrafficRefresh,
     * Refresh,
     * ChangeDest,
     * ChangeWaypoints,
     * ChangeDestAndWaypoints,
     * ChangeSearchPreference,
     * RestoreRoute,
     *
     * @param reason
     * @param navRoutePlan
     */
    void onRerouteDidSucceed(int reason, NavDriveRoutePlan navRoutePlan);

    /**
     * 重新算路失败
     * <p>
     * Init = 0,
     * OffRoute,
     * SwitchParallelRoad,
     * AddRoutes,
     * TrafficRefresh,
     * Refresh,
     * ChangeDest,
     * ChangeWaypoints,
     * ChangeDestAndWaypoints,
     * ChangeSearchPreference,
     * RestoreRoute,
     *
     * @param reason
     * @param error
     */
    void onRerouteDidFail(int reason, NavError error);

    /**
     * 播放TTS
     *
     * @param nav_tts_info
     */
    void onPlayTTS(NavTTSInfo nav_tts_info);

    /**
     * GPS信号变化
     *
     * @param gpsStatusInfo
     */
    void onGPSStatusChanged(NavGpsStatusInfo gpsStatusInfo);

    /**
     * TTS模式改变
     * @param ttsMode
     */
    void onTtsModeChange(NavTTSMode ttsMode);

    /**
     * 日夜模式变更
     * @param dayNightStatus
     */
    void onDayNightStatusChange(NavDayNightStatus dayNightStatus);

    /**
     * 展示放大图
     *
     * @param navEnlargedMapInfo 放大图信息
     */
    void onShowEnlargedMap(NavEnlargedMapInfo navEnlargedMapInfo);

    /**
     * 隐藏当前放大图
     */
    void onHideEnlargedMap();

    /**
     * 展示车道线
     *
     * @param laneInfo
     */
    void onWillShowLaneGuide(NavLaneInfo laneInfo);

    /**
     * 经过途经点
     *
     * @param waypoint
     */
    void onArriveWaypoint(NavWaypoint waypoint);

    /**
     * 隐藏车道线
     */
    void onHideLaneGuide();

    /**
     * 主辅路切换
     */
    void onUpdateParallelRoad(NavParallelRoadStatus parallel_road_status);

    /**
     * Tts空闲时段
     */
    void onEnterIdleSection(NavIdleSectionInfo idle_section_info);

    /**
     * 主路线变更
     * @param routeId
     * @param reason
     */
    void onMainRouteDidChange(final String routeId, final int reason);

    /**
     * 推荐路线信息
     * @param routeInfo
     */
    void onRecommendRouteInfo(NavRecommendRouteInfo routeInfo);

    /**
     * 添加备选路线
     * @param routes
     */
    void onAddAlternativeRoutes(List<NavDriveRoute> routes);

    /**
     * 删除备选路线
     * @param routeIds
     */
    void onDeleteAlternativeRoutes(List<String> routeIds);

    /**
     * 道路路况刷新
     * @param driveNavRoutes
     */
    void onUpdateRouteTraffic(List<NavDriveRouteData> driveNavRoutes);
}
```

### 3.8 驾车导航地图控制

最后更新时间:2025-03-14

#### 驾车导航地图控制接口一览

```
public interface NavigatorLayerRootDrive {

    /**
     * 获得地图相关接口
     *
     * @return 地图接口
     */
    MapApi getMapApi();

    /**
     * 添加导航面板图层
     *
     * @param viewLayer
     */
    void addViewLayer(NavigatorLayer<T> viewLayer);

    /**
     * 移除导航面板图层
     *
     * @param viewLayer
     */
    void removeViewLayer(NavigatorLayer<T> viewLayer);

    /**
     * 设置路线元素配置
     *
     * @param routeElementConfig
     */
    void setRouteElementConfig(RouteElementConfig routeElementConfig);

    RouteElementConfig getRouteElementConfig();

    /**
     * 设置路线样式
     *
     * @param routeStyleConfig
     */
    void setRouteStyleConfig(RouteStyleConfig routeStyleConfig);

    RouteStyleConfig getRouteStyleConfig();

    /**
     * 设置路线Marker样式
     *
     * @param routeMarkerConfig
     */
    void setRouteMarkerStyleConfig(RouteMarkerStyleConfig routeMarkerConfig);

    RouteMarkerStyleConfig getRouteMarkerStyleConfig();

    /**
     * 设置自车标样式
     *
     * @param locatorStyleConfig
     */
    void setLocatorStyleConfig(LocatorStyleConfig locatorStyleConfig);

    LocatorStyleConfig getLocatorStyleConfig();

    /**
     * 设置自动比例尺配置
     *
     * @param autoScaleConfig
     */
    void setAutoScaleConfig(MapAutoScaleConfig autoScaleConfig);

    MapAutoScaleConfig getMapAutoScaleConfig();

    /**
     * 设置自动跟随配置
     *
     * @param autoFollowConfig
     */
    void setAutoFollowConfig(AutoFollowConfig autoFollowConfig);

    AutoFollowConfig getAutoFollowConfig();

    /**
     * 设置路线元素隐藏/展示
     *
     * @param hidden
     */
    void setRouteElementHidden(boolean hidden);

    /**
     * 设置伴随路线隐藏/展示
     *
     * @param routeIds
     * @param hidden
     */
    void setBackupRoutesHidden(List<String> routeIds, boolean hidden);

    /**
     * 设置自车标罗盘展示/隐藏
     *
     * @param compassEnable
     */
    void setLocatorCompassEnable(boolean compassEnable);

    /**
     * 设置导航视图模式
     *
     * @param navMode
     */
    void setNavMode(NavMode navMode);

    /** 
     * 获取当前导航视图模式
     * @return 导航视图模式
     */
    NavMode getNavMode();

    /**
     * 设置自动跟随
     *
     * @param followed
     */
    void setFollowed(boolean followed);

    /**
     * 获取当前车标是否自动跟随
     * @return true： 自动跟随，false：不自动跟随
     */
    boolean isFollowed();

    /**
     * 设置地图自定义样式
     *
     * @param style
     */
    void setMapStyle(int style);

    /**
     * 添加导航地图事件回调
     *
     * @param actionCallback
     */
    void addActionCallback(NavigatorLayerRoot.ActionCallback actionCallback);

    /**
     * 移除导航地图回调
     *
     * @param actionCallback
     */
    void removeActionCallback(NavigatorLayerRoot.ActionCallback actionCallback);

    /**
     * 添加导航视图模式改变回调
     *
     * @param callback
     */
    void addNavModeChangeCallback(NavigatorLayerRoot.NavModeChangeCallback callback);

    /**
     * 移除导航视图模式改变回调
     *
     * @param callback
     */
    void removeNavModeChangeCallback(NavigatorLayerRoot.NavModeChangeCallback callback);

    /**
     * 导航地图事件回调
     */
    interface ActionCallback {
        /**
         * 路线被点击
         * @param routeId
         */
        void onRouteLineClick(String routeId);
    }

    /**
     * 导航视图模式回调
     */
    interface NavModeChangeCallback {
        /**
         * 导航视图模式发生改变
         * @param mode
         * @param followed
         */
        void onNavModeChange(NavMode mode, boolean followed);
    }
}
```

### 3.9 默认UI

最后更新时间:2025-03-14

#### 驾车导航默认UI接口

```
public interface NavigatorLayerViewDriveApi {

	/**
	 * 设置UI组件配置
	 * @param uiComponentConfig
	 */
	void setUIComponentConfig(UIComponentConfig uiComponentConfig);

	/**
	 * 获取UI组件配置
	 * @return
	 */
	UIComponentConfig getUIComponentConfig();
	/**
	 * 设置地图元素视野相关配置
	 *
	 * @param proportionConfig
	 */
	void setNavMapVisionConfig(NavMapVisionConfig proportionConfig);

	NavMapVisionConfig getNavMapVisionConfig();

	/**
	 * 设置默认UI边距相关配置
	 * @param viewMarginConfig
	 */
	void setViewMarginConfig(ViewMarginConfig viewMarginConfig);

	/**
	 * 设置放大图UI配置
	 * @param enlargedMapUIConfig
	 */
	void setEnlargedMapUIConfig(EnlargedMapUIConfig enlargedMapUIConfig);

	EnlargedMapUIConfig getEnlargedMapUIConfig();

	/**
	 * 关闭展示中的放大图
	 */
	void closeEnlargedMap();

}
```

#### 自定义面板组件开关

开发者可通过`NavigatorLayerViewDrive#setUIComponentConfig(...)`设置默认UI中的各个组件的激活状态。

```
layerViewDrive.setUIComponentConfig(UIComponentConfig.builder()
        .setAllComponentVisibility(true)
        .setComponentVisibility(xxx,  xxx) // 开启或关闭制定模块
        .build());
```

```
public class UIComponentConfig {
    public enum UIComponent {
		// 诱导面板
        INFO_VIEW,
		// 诱导放大图面板
        ENLARGE_INFO_VIEW,
		// 车道线
        GUIDE_LANE_VIEW,
		// 底部面板
        BOTTOM_PANEL_VIEW,
		// 车速表
        SPEED_VIEW_VIEW,
		// 休息区面板
        SERVICE_AREA_VIEW,
		// 当前路名与限速
        ROAD_LIMIT_VIEW,
		// 路况条
        TRAFFIC_BAR_VIEW,
		// 路线解释
        ROUTE_EXPLAIN_VIEW,
		// 车标非自动跟随下的继续导航按钮
        CONTINUE_VIEW,
		// 默认的Toast组件
        TOAST_TIPS_VIEW,
		// 全览按钮
        PREVIEW_SWITCH_VIEW,
		// 道路类型切换按钮
        ROAD_TYPE_SWITCH_VIEW,
		// 底图路况开关
        MAP_TRAFFIC_SWITCH_VIEW,
		// 底图zoom控制条
        ZOOM_CONTROLLER_VIEW,
		// TTS静音
        TTS_MUTE_SWITCH_VIEW,
		// 刷新路线
        REROUTE_SWITCH_VIEW,
    }
}
```

### 3.10 导航语音播报

最后更新时间:2025-03-14

#### 使用内置导航语音播放

导航SDK提供默认的内置语音播报，如果需要使用，需要额外引入Tts依赖

```
dependencies {
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:${version}"
}
```

然后将`NavigatorTTSPlayer`设置给`Navigator`

```Java
navigatorDrive.setTTSPlayer(new DefaultTTSPlayer());
```

#### 使用内置语音播放能力

```
public interface TTSPlayer {

    int PLAY_PRIORITY_LOW = 10;
    int PLAY_PRIORITY_MEDIUM = 20;
    int PLAY_PRIORITY_HIGH = 30;

    /**
     * 播放文字
     * @param text 待播放的文字
     * @param priority PLAY_PRIORITY_LOW：如果正在播放，则本次不播放；
     *                 PLAY_PRIORITY_MEDIUM：如果正在播放，则在播放完后播放本次文本；
     *                 PLAY_PRIORITY_HIGH：如果正在播放，则打断当前播放播放本次文本。
     */
    void play(String text, int priority);

    /**
     * 播放器是否播放中
     * @return true: 是; false: 否
     */
    boolean isPlaying();

    /**
     * 停止播放
     */
    void stop();

    /**
     * 将播放器设置为静音
     *
     * @param muted true: 静音
     */
    void setMuted(boolean muted);

    /**
     * 设置播放器播放音量
     * @param gain 音量大小[0f, 1f]
     */
    void setVolume(float gain);
}
```

#### 使用自定义语音播放

或者自定义Tts播放器

```Java
NavigatorTTSPlayer myTtsPlayer = new NavigatorTTSPlayer() {
    @Override
    public boolean broadcast(NavTTSInfo navTTSInfo) {
        // 自定义播放操作。
        // 返回true，表示本次播放成功；
        // 返回false，表示本次播放失败或没有进行播放
        return false;
    }

    @Override
    public void setMuted(boolean b) {
        // 播放器的静音实现。如果不使用默认UI的静音按钮，则可不实现
    }
};
```

#### 常见问题

使用导航语音播报关闭语音无效

- 调用时机问题，需要在导航开始后调用，否则会被导航默认设置替代

### 3.11 定位管理

最后更新时间:2025-03-14

#### 获取定位接口

```
// 通过 NavigatorZygote
LocationApi locationApi = NavigatorZygote.with(context).locationApi();
// 或者 Navigator 获取 LocationApi
locationApi = navigatorDrive.locationApi();
```

#### 定位回调

```
GeoLocationObserver locationObserver = new GeoLocationObserver() {
    @Override
    public void onGeoLocationChanged(TencentGeoLocation tencentGeoLocation) {
        super.onGeoLocationChanged(tencentGeoLocation);
        //获取定位数据
        tencentGeoLocation.getLocation()；
    }
};

// 注册定位回调
locationApi.addLocationObserver(locationObserver, 1000);
// 移除定位回调
locationApi.removeLocationObserver(locationObserver);
```

#### 常见问题

从定位SDK切换到导航发现没有单次定位

- 目前导航中的定位主要针对于导航场景，暂时没有单次定位，非导航页面也可以使用上面的接口  
    ，返回首个位置后停止定位即可。

### 3.12 货车导航路径规划

最后更新时间:2025-03-14

```
navigatorDrive.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeDriving)
                .start(new NavSearchPoint(40.191873, 116.251917))
                .end(new NavSearchPoint(39.715935, 116.462760))
                .options(DriveRoutePlanOptions.Companion.newBuilder()
                        .licenseNumber("京A12345") // 车牌号
                        .truckOptions(DriveRoutePlanOptions.TruckOptions.newBuilder()
                                .setHeight(4) // 设置货车高度。单位：m
                                .setLength(10) // 设置货车长度。单位：m
                                .setWidth(4) // 设置货车宽度。单位：m
                                .setWeight(20) // 设置货车重量。单位：t
                                .setAxisCount(2) // 设置货车轴数
                                .setAxisLoad(4) // 设置货车轴重。单位：t
                                .setPlateColor(DriveRoutePlanOptions.TruckOptions.PlateColor.Blue)  // 设置车牌颜色。
                                .setTrailerType(DriveRoutePlanOptions.TruckOptions.TrailerType.Container) // 设置是否是拖挂车。
                                .setTruckType(DriveRoutePlanOptions.TruckOptions.TruckType.Medium) // 设置货车类型。
                                .setEmissionStandard(DriveRoutePlanOptions.TruckOptions.EmissionStandard.V)  // 设置排放标准
                                .setPassType(DriveRoutePlanOptions.TruckOptions.PassType.NoNeed) // 设置通行证。
                                .setEnergyType(DriveRoutePlanOptions.TruckOptions.EnergyType.Diesel) // 设置能源类型。
                                .setFunctionType(DriveRoutePlanOptions.TruckOptions.FunctionType.Normal) // 设置功能类型。
                                .build())
                        .build()
                )
                .build(),
        (DriveRoutePlanRequestCallback) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result
                routeView.updateRoutePlan(navRoutePlan);
            }
        }
);
```

### 3.13 货车路径规划参数

#### 货车导航参数

最后更新时间:2025-03-14

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| `licenseNumber` |  | `String` | 是 | 车牌号 |
| `truckOptions` |  | `TruckOptions` | 是 | 货车参数 |
|  | `length` | `float` | 是 | 车长，单位米 |
|  | `width` | `float` | 是 | 车宽，单位米 |
|  | `height` | `float` | 是 | 高，单位米 |
|  | `weight` | `float` | 是 | 车辆总重，单位吨 |
|  | `load` | `float` | 是 | 核定载重，单位吨 |
|  | `axisLoad` | `float` | 是 | 轴重，单位吨 |
|  | `axisCount` | `int` | 是 | 轴数 |
|  | `plateColor` | `enum` | 是 | 车牌颜色 |
|  | `trailerType` | `enum` | 是 | 拖挂类型：平板，箱货，半挂，全挂等 |
|  | `truckType` | `enum` | 是 | 车辆类型：微型，轻型，中型，重型 |
|  | `energyType` | `enum` | 是 | 能源类型：汽油，柴油，油电混动 |
|  | `functionType` | `enum` | 是 | 功能类型：标准、危险品 |
|  | `emissionStandard` | `enum` | 是 | 排放标准 |
|  | `passType` | `enum` | 是 | 无需考虑、有无、预约 |

### 3.14 摩托车导航路径规划

最后更新时间:2026-03-09

```
navigatorDrive.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeDriving)
                .start(new NavSearchPoint(40.191873, 116.251917))
                .end(new NavSearchPoint(39.715935, 116.462760))
                .options(DriveRoutePlanOptions.Companion.newBuilder()
                        .licenseNumber("京A12345") // 车牌号
                        .motorOptions(DriveRoutePlanOptions.MotorOptions.Companion.newBuilder()
                                .setMotorEnergyType(DriveRoutePlanOptions.MotorOptions.MotorEnergyType.GAS) // 设置摩托车能源类型
                                .setEngineDisplacement(250) // 设置摩托车排量
                                .build())
                        .build()
                )
                .build(),
        (DriveRoutePlanRequestCallback) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result
                routeView.updateRoutePlan(navRoutePlan);
            }
        }
);
```

### 3.15 快速开始

最后更新时间:2026-03-09

#### 初始化

```
NavigatorZygote.with(context.getApplicationContext()).init(
    NavigatorConfig.builder()
        .setUserAgreedPrivacy(true)         // 设置同意隐私协议
        .setDeviceId("custom_device_id")    // 设置自定义的设备ID，用于问题排查
        .setDeviceModel(Build.MODEL)        // 设置设备型号，帮助问题排查
        .setDeveloperKey("developer_key")   // 设置开发者KEY
    .build()
);
NavigatorZygote.with(context.getApplicationContext()).start()
```

#### 创建管理类

##### 1.创建骑行 NavigatorRide

```java
NavigatorRide navigatorRide = NavigatorZygote.with(context).navigator(NavigatorRide.class);
```

##### 2.创建导航地图层 NavigatorLayerRootRide

```java
NavigatorLayerRootRide layerRide;
// 1.通过NavigatorViewStub布局创建骑行地图层
NavigatorViewStub navigatorViewStub = findViewById(R.id.navigator_view_stub);
navigatorViewStub.setTravelMode(NavRouteReqParam.TravelMode.TravelModeRiding);
navigatorViewStub.inflate();
layerRide = navigatorViewStub.getNavigatorView();
// 2.或者手动创建骑行地图层，并添加到你自己的ViewGroup
// layerRide = NavigatorZygote.with(context).view(NavigatorLayerRootRide.class);
// viewGroup.addView(layerRide.getView());
```

##### 3.创建默认面板 NavigatorLayerViewRide，并添加到导航地图层

```java
NavigatorLayerViewRide viewRide = new NavigatorLayerViewRide(context);
layerRide.addViewLayer(viewRide);
```

##### 4.将导航地图层绑定到Navigator

```java
navigatorRide.bindView(layerRide);
```

#### 路径规划

```
navigatorRide.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeRiding)
                .start(new NavSearchPoint(39.984108, 116.308082))
                .end(new NavSearchPoint(39.896938, 116.316483))
                .build(),
        (RoutePlanRequestCallback<NavNonMotorRoute>) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result
                return;
            }
        }
);
```

#### 开始导航

```
// 使用算路结果中合法的路线ID开始导航
navigatorRide.startNavigation(routeId);
```

```
// 使用算路结果中合法的路线ID开始模拟导航
navigatorRide.simulator()
        .setConfig(SimulatorConfig
                .builder(SimulatorConfig.Type.SIMULATE_LOCATIONS_ALONG_ROUTE)
                .setSimulateSpeed(55)  // 设置模拟导航速度
                .build()
        )
        .setEnable(true);
navigatorRide.startNavigation(routeId);
```

#### 结束导航

```
// 结束导航
navigatorRide.stopNavigation();
```

### 3.16 骑行路径规划

最后更新时间:2026-03-09

路径规划可根据起点、终点以及POI ID，给用户提供出行路线。路径规划成功后得到1～3条路线信息，根据路线信息可以在地图上进行位置标注、绘制路线等操作。 发起路径规划方法如下：

```
// 发起骑行导航路线规划
navigatorRide.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeRiding)
                .start(new NavSearchPoint(39.984108, 116.308082))
                .end(new NavSearchPoint(39.896938, 116.316483))
                .build(),
        (RoutePlanRequestCallback<NavNonMotorRoute>) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result          
                navigatorRide.simulator()
                        .setConfig(SimulatorConfig
                                .builder(SimulatorConfig.Type. SIMULATE_LOCATIONS_ALONG_ROUTE)
                                .setSimulateSpeed(55)  // 设置模拟导航速度
                                .build()
                        )
                        .setEnable(true);
                // 发起模拟导航
                navigatorRide.startNavigation(navRoutePlan.getRouteDatas().get(0).getRouteId());
            }
        }
);
```

#### 算路参数

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| `start` |  | `NavSearchPoint` | 是 | 路径规划起点，一般使用当前定位点赋值 |
|  | `latitude` | double | 是 | 纬度坐标 |
|  | `longitude` | double | 是 | 经度坐标 |
|  | `poiId` | String | 否 | 该地点的唯一标识，即poi id。解释同下方终点的uid |
|  | `poiName` | String | 否 | 起点的名称 |
| `end` |  | `NavSearchPoint` | 是 | 路径规划终点 |
|  | `latitude` | double | 是 | 纬度坐标 |
|  | `longitude` | double | 是 | 经度坐标 |
|  | `poiId` | Striing | 否 | 终点POI ID(可通过腾讯位置服务地点搜索服务得到)，当目的地为较大园区、小区时，会以引导点作为终点（如出入口等），体验更优。<br>该参数优先级高于坐标，但是当目的地无引导点数据或POI ID失效时，仍会使用坐标作为终点 |
|  | `poiName` | String | 否 | 终点的名称 |
| `options` |  | `RideRoutePlanOptions` | 否 | 路线规划策略 |
|  | `multiRoute` | boolean | 否 | 是否请求多条路线，默认为TRUE |
|  | `vehicleType` | NavRouteReqParam.VehicleType | 否 | 驾驶工具类型，默认为VehicleTypeBike |

#### 算路结果

##### NavRoutePlan

算路结果，包含成功与异常：

| 参数 |  | 类型 | 说明 |
| --- | --- | --- | --- |
| error |  | `NavError` | 算路失败原因 |
| navRoutePlan |  | `NavRoutePlan<NavNonMotorRoute>` | 算路结果 |
|  | `routeDatas` | `List<NavNonMotorRoute>` | 算路的路线数据，包含1～3条路线 |

##### NavNonMotorRoute

每条路线NavNonMotorRoute包含数据如下：

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `routeID` | String | 路线id |
| `distance` | int | 路线总距离，单位：米 |
| `time` | int | 是 |
| `trafficLightCount` | int | 路线红绿灯个数 |
| `tag` | String | 路线标签 |
| `routePoints` | `List<LatLng>` | 路线点串数据, 可以用地图SDK绘制路线 |
| `origin` | `NavSearchPoint` | 起点信息 |
| `destination` | `NavSearchPoint` | 终点信息 |
| `segmentItems` | `List<NavNonMotorSegment>` | 路线分段信息 |
| `milestones` | `List<NavNonMotorMilestone>` | 里程碑信息 |

##### NavError.Code

算路失败错误原因：

```
// NavError.Code

NET_ERROR(1001),
NET_UNAVAILABLE(1002),
NET_TIME_OUT(1003),
DATA_INVALID(2001),
OD_ERROR(2002),
WP_ERROR(2003),
ADSORBENT_ERROR(2004),
CALC_ROUTE_ERROR(2005),
AUTHENTICATION_ERROR(2006),
POINTS_ERROR(2007),
INNER_SERVER_ERROR(2999);
```

### 3.17 骑行导航控制

最后更新时间:2026-03-09

#### 骑行导航接口总览

```
public interface Navigator {

    /**
     * 请求路线规划
     *
     * @param requester 路线规划请求
     * @param callback 路线规划回调
     */
    void searchRoute(RoutePlanRequester requester, RoutePlanRequestCallback callback);

    /**
     * 发起重新算路
     *
     * @param param 通过{@link NavRerouteReqParam#newBuilder(Class)}构建Builder
     * @see NavRerouteReqParam.SearchPreferenceParamBuilder
     * @see NavRerouteReqParam.SwitchParallelRoadParamBuilder
     * @see NavRerouteReqParam.OffCourseParamBuilder
     * @see NavRerouteReqParam.RestoreParamBuilder
     * @see NavRerouteReqParam.RefreshParamBuilder
     * @see NavRerouteReqParam.DestinationParamBuilder
     * @see NavRerouteReqParam.WaypointParamBuilder
     * @see NavRerouteReqParam.DestAndWaypointParamBuilder
     */
    void reroute(NavRerouteReqParam param);

    /**
     * 开始导航
     *
     * @param routeId 开启导航使用的路线ID
     */
    void startNavigation(String routeId);

    /**
     * 停止导航
     */
    void stopNavigation();

    /**
     * 获取定位接口
     *
     * @return 定位接口类
     */
    LocationApi locationApi();

    /**
     * 是否导航中
     *
     * @return 导航状态
     */
    boolean isNavigating();

    /**
     * 获取导航模拟器
     * @return 导航模拟器
     */
    Simulator simulator();

    /**
     * 绑定导航图层
     *
     * @param navigatorView 导航图层
     */
    void bindView(NavigatorLayerRoot navigatorView);

    /**
     * 解绑导航图层
     *
     * @param navigatorView 导航图层
     */
    void unbindView(NavigatorLayerRoot navigatorView);

    /**
     * 设置TTS播报模式
     *
     * @param ttsMode 设置TTS模式
     */
    void setTTSMode(NavTTSMode ttsMode);

    NavTTSMode getTTSMode();

    /**
     * 设置TTS播放器
     *
     * @param ttsPlayer 设置TTS播放器
     */
    void setTTSPlayer(NavigatorTTSPlayer ttsPlayer);

    /**
     * 获取当前TTS播放器
     *
     * @return TTS播放器
     */
    NavigatorTTSPlayer getTTSPlayer();

    /**
     * 设置黑夜白天模式
     *
     * @param dayNightMode 黑夜白天模式
     */
    void setDayNightMode(NavDayNightMode dayNightMode);

    NavDayNightStatus getNavDayNightStatus();

    NavDayNightMode getNavDayNightMode();

    /**
     * 重复上一轮TTS播报
     */
    void repeatTTS();

    /**
     * 获取当前导航数据
     * @return 导航数据
     */
    NavRouteDataInfo getNavRouteDataInfo();

    /**
     * 注册导航监听
     *
     * @param observer 监听对象
     * @return 是否注册成功
     */
    boolean registerObserver(BaseNavigatorObserver observer);

    /**
     * 注销导航监听
     *
     * @param observer 监听对象
     * @return 是否注销成功
     */
    boolean unregisterObserver(BaseNavigatorObserver observer);

    /**
     * 注册导航监听
     *
     * @param observer 监听对象
     * @param looper 监听回调线程Looper，需保证已调用prepare方法；若为空，则等同于不指定
     * @return 是否注册成功
     */
    boolean registerObserver(BaseNavigatorObserver observer, Looper looper);

    /**
     * 注销导航日志监听
     *
     * @param observer 监听对象
     * @return 是否注销成功
     */
    boolean unregisterObserver(NavigatorLogObserver observer);

    /**
     * 注册导航日志监听
     *
     * @param observer 监听对象
     * @param looper 监听回调线程Looper，需保证已调用prepare方法；若为空，则等同于不指定
     * @return 是否注册成功
     */
    boolean registerObserver(NavigatorLogObserver observer, Looper looper);

}
```

#### 导航中重新算路

在导航过程中可主动触发重新算路`NavigatorRide#reroute(...)`，包括：刷新路线，修改目的地。

**路线刷新**

```
navigatorRide.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.RefreshParamBuilder.class)
        .build()
);
```

**修改目的地**

```
navigatorRide.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.DestinationParamBuilder.class)
        .dest(new NavSearchPoint(39.896938, 116.316483))
        .build()
);
```

### 3.18 导航事件监听

最后更新时间:2026-03-09

#### 导航事件监听注册

通过NavigatorRide#registerObserver注册骑行导航回调

```
navigatorRide.registerObserver(new SimpleNavigatorRideObserver());
// 或
navigatorRide.registerObserver(new NavigatorRideObserver() {...});
```

#### 导航事件回调列表

```
public interface NavigatorRideObserver {

    /**
     * 导航数据ready，仅当驾车导航分片时有意义
     * 若回调失败，需要重新算路才能发起导航
     * @param navSessionId session id
     * @param succ true: 成功; false: 失败
     */
    void onNavigationDataReady(String navSessionId, boolean succ);

    /**
     * 开始导航
     */
    void onDidStartNavigation();

    /**
     * 开始
     * @param routeId
     * @param fail
     */
    void onDidStartNavigationFail(String routeId, NavNavigationStartFail fail);

    /**
     * 结束导航
     */
    void onDidStopNavigation();

    /**
     * 即将到达目的地
     */
    void onWillArriveDestination();

    /**
     * 诱导信息回调
     *
     * @param navDataInfo
     */
    void onNavDataInfoUpdate(NavNonMotorDataInfo navDataInfo);

    /**
     * 导航定位信息回调
     *
     * @param navLocationInfo
     */
    void onNavLocationInfoUpdate(NavLocationInfo navLocationInfo);

    /**
     * 进入偏航态
     *
     * @param reason
     * @see com.tencent.navix.api.model.NavRerouteReason
     */
    void onStartRerouting(int reason);

    /**
     * 初始算路
     *
     * @param navRoutePlan
     */
    void onRouteRequestDidSucceed(NavNonMotorRoutePlan navRoutePlan);

    /**
     * 重新算路
     *
     * @param reason
     * @see com.tencent.navix.api.model.NavRerouteReason
     * @param navRoutePlan
     */
    void onRerouteDidSucceed(int reason, NavNonMotorRoutePlan navRoutePlan);

    /**
     * 重新算路失败
     *
     * @param reason
     * @see com.tencent.navix.api.model.NavRerouteReason
     * @param error
     */
    void onRerouteDidFail(int reason, NavError error);

    /**
     * 播放TTS
     *
     * @param navTTSInfo
     */
    void onPlayTTS(NavTTSInfo navTTSInfo);

    /**
     * GPS信号变化
     *
     * @param gpsStatusInfo
     */
    void onGPSStatusChanged(NavGpsStatusInfo gpsStatusInfo);

    /**
     * TTS模式改变
     * @param ttsMode
     */
    void onTtsModeChange(NavTTSMode ttsMode);

    /**
     * 日夜模式变更
     * @param dayNightStatus
     */
    void onDayNightStatusChange(NavDayNightStatus dayNightStatus);

    /**
     * 骑行导航简要信息更新
     *
     * @param info
     */
    void onBriefInfoUpdate(String info);
}
```

### 3.19 骑行导航地图控制

最后更新时间:2026-03-09

#### 骑行导航地图控制接口一览

```
public interface NavigatorLayerRootRide {

    /**
     * 获得地图相关接口
     *
     * @return 地图接口
     */
    MapApi getMapApi();

    /**
     * 添加导航面板图层
     *
     * @param viewLayer 导航图层
     */
    void addViewLayer(NavigatorLayer<NavigatorRide> viewLayer);

    /**
     * 移除导航面板图层
     *
     * @param viewLayer 导航图层
     */
    void removeViewLayer(NavigatorLayer<NavigatorRide> viewLayer);

    /**
     * 设置路线Marker样式配置
     *
     * @param routeMarkerConfig 路线Marker样式配置
     */
    void setRouteMarkerStyleConfig(RouteMarkerStyleConfig routeMarkerConfig);

    /**
     * 获取路线Marker样式配置
     * @return 路线Marker样式配置
     */
    RouteMarkerStyleConfig getRouteMarkerStyleConfig();

    /**
     * 设置自车标样式配置
     *
     * @param locatorStyleConfig 自车标样式配置
     */
    void setLocatorStyleConfig(LocatorStyleConfig locatorStyleConfig);

    /**
     * 获取自车标样式配置
     * @return 自车标样式配置
     */
    LocatorStyleConfig getLocatorStyleConfig();

    /**
     * 设置自动跟随配置
     *
     * @param autoFollowConfig 自动跟随配置
     */
    void setAutoFollowConfig(AutoFollowConfig autoFollowConfig);

    /**
     * 获取自动跟随配置
     * @return 自动跟随配置
     */
    AutoFollowConfig getAutoFollowConfig();

    /**
     * 设置自动退出全览配置
     * @param navOverlookConfig - 自动退出全览配置
     */
    void setNavOverlookConfig(NavOverlookConfig navOverlookConfig);

    /**
     * 获取自动退出全览配置
     * @return 自动退出全览配置
     */
    NavOverlookConfig getNavOverlookConfig();

    /**
     * 设置路线元素隐藏/展示
     *
     * @param hidden true: 隐藏, false: 展示
     */
    void setRouteElementHidden(boolean hidden);

    /**
     * 设置自车标罗盘展示/隐藏
     *
     * @param compassEnable true:：展示，false：隐藏
     */
    void setLocatorCompassEnable(boolean compassEnable);

    /**
     * 设置导航视图模式
     *
     * @param navMode 导航视图模式
     */
    void setNavMode(NavMode navMode);

    /**
     * 获取当前导航视图模式
     * @return 导航视图模式
     */
    NavMode getNavMode();

    /**
     * 设置车标自动跟随
     *
     * @param followed true： 自动跟随，false：不自动跟随
     */
    void setFollowed(boolean followed);

    /**
     * 获取当前车标是否自动跟随
     * @return true： 自动跟随，false：不自动跟随
     */
    boolean isFollowed();

    /**
     * 设置地图自定义样式
     *
     * @param style 地图底图样式
     */
    void setMapStyle(int style);

    /**
     * 设置地图路况开关
     * @param enabled 开关
     */
    void setTrafficEnabled(boolean enabled);

    /**
     * 添加导航视图模式改变回调
     *
     * @param callback 回调
     */
    void addNavModeChangeCallback(NavigatorLayerRoot.NavModeChangeCallback callback);

    /**
     * 移除导航视图模式改变回调
     *
     * @param callback 回调
     */
    void removeNavModeChangeCallback(NavigatorLayerRoot.NavModeChangeCallback callback);

    /**
     * 截图
     * 传入任一参数为null停止截图
     *
     * @param snapshotConfig 截图配置
     * @param callback 截图定时回调
     */
    void snapshot(SnapshotConfig snapshotConfig, SnapshotConfig.SnapshotCallback callback);

    /**
     * 导航视图模式回调
     */
    interface NavModeChangeCallback {
        /**
         * 导航视图模式发生改变
         * @param mode 导航模式
         * @param followed 是否自动跟随
         */
        void onNavModeChange(NavMode mode, boolean followed);
    }
}
```

### 3.20 默认UI

最后更新时间:2026-03-09

#### 骑行导航默认UI接口

```
public interface NavigatorLayerViewRideApi {

    /**
     * 设置UI组件配置
     * @param uiComponentConfig
     */
    void setUIComponentConfig(UIComponentConfig uiComponentConfig);

    /**
     * 获取UI组件配置
     * @return
     */
    UIComponentConfig getUIComponentConfig();
    /**
     * 设置地图元素视野相关配置
     *
     * @param proportionConfig
     */
    void setNavMapVisionConfig(NavMapVisionConfig proportionConfig);

    NavMapVisionConfig getNavMapVisionConfig();

    /**
     * 设置默认UI边距相关配置
     * @param viewMarginConfig
     */
    void setViewMarginConfig(ViewMarginConfig viewMarginConfig);

}
```

#### 自定义面板组件开关

开发者可通过`NavigatorLayerViewRide#setUIComponentConfig(...)`设置默认UI中的各个组件的激活状态。

```
layerViewRide.setUIComponentConfig(UIComponentConfig.builder()
        .setAllComponentVisibility(true)
        .setComponentVisibility(xxx,  xxx) // 开启或关闭制定模块
        .build());
```

```
public class UIComponentConfig {
    public enum UIComponent {
        /**
         * 普通面板
         */
        INFO_VIEW,
        /**
         * 放大图面板
         */
        ENLARGE_INFO_VIEW,
        /**
         * 车道线
         */
        GUIDE_LANE_VIEW,
        /**
         * 底部面板
         */
        BOTTOM_PANEL_VIEW,
        /**
         * 车速表
         */
        SPEED_VIEW_VIEW,
        /**
         * 服务区
         */
        SERVICE_AREA_VIEW,
        /**
         * 当前道路限速视图
         */
        ROAD_LIMIT_VIEW,
        /**
         * 光柱图
         */
        TRAFFIC_BAR_VIEW,
        /**
         * 路线解释性视图
         */
        ROUTE_EXPLAIN_VIEW,
        /**
         * 继续导航视图
         * 普通驾车中废弃，仅在网约车支持
         */
        CONTINUE_VIEW,
        /**
         * Toast提示
         */
        TOAST_TIPS_VIEW,
        /**
         * 全览模式按钮
         */
        PREVIEW_SWITCH_VIEW,
        /**
         * 道路类型切换按钮
         */
        ROAD_TYPE_SWITCH_VIEW,
        /**
         * 底图路况按钮
         */
        MAP_TRAFFIC_SWITCH_VIEW,
        /**
         * ZoomBar
         * @deprecated 废弃
         */
        ZOOM_CONTROLLER_VIEW,
        /**
         * TTS静音按钮
         */
        TTS_MUTE_SWITCH_VIEW,
        /**
         * 路线刷新按钮
         */
        REROUTE_SWITCH_VIEW,
        /**
         * 超速动画控件
         */
        OVER_SPEED_ANIMATION_VIEW,
        /**
         * 推荐路线视图
         */
        ROUTE_RECOMMEND_VIEW,
        /**
         * 网约车场景中退出导航按钮
         */
        EXIT_VIEW,
        /**
         * 网约车场景中设置按钮
         */
        SETTING_VIEW
    }
}
```

### 3.21 导航语音播报

最后更新时间:2026-03-09

#### 使用内置导航语音播放

导航SDK提供默认的内置语音播报，如果需要使用，需要额外引入Tts依赖

```
dependencies {
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:${version}"
}
```

然后将`NavigatorTTSPlayer`设置给`Navigator`

```Java
navigatorRide.setTTSPlayer(new DefaultTTSPlayer());
```

#### 使用内置语音播放能力

```
public interface TTSPlayer {

    int PLAY_PRIORITY_LOW = 10;
    int PLAY_PRIORITY_MEDIUM = 20;
    int PLAY_PRIORITY_HIGH = 30;

    /**
     * 播放文字
     * @param text 待播放的文字
     * @param priority PLAY_PRIORITY_LOW：如果正在播放，则本次不播放；
     *                 PLAY_PRIORITY_MEDIUM：如果正在播放，则在播放完后播放本次文本；
     *                 PLAY_PRIORITY_HIGH：如果正在播放，则打断当前播放播放本次文本。
     */
    void play(String text, int priority);

    /**
     * 播放器是否播放中
     * @return true: 是; false: 否
     */
    boolean isPlaying();

    /**
     * 停止播放
     */
    void stop();

    /**
     * 将播放器设置为静音
     *
     * @param muted true: 静音
     */
    void setMuted(boolean muted);

    /**
     * 设置播放器播放音量
     * @param gain 音量大小[0f, 1f]
     */
    void setVolume(float gain);
}
```

#### 使用自定义语音播放

或者自定义Tts播放器

```Java
NavigatorTTSPlayer myTtsPlayer = new NavigatorTTSPlayer() {
    @Override
    public boolean broadcast(NavTTSInfo navTTSInfo) {
        // 自定义播放操作。
        // 返回true，表示本次播放成功；
        // 返回false，表示本次播放失败或没有进行播放
        return false;
    }

    @Override
    public void setMuted(boolean b) {
        // 播放器的静音实现。如果不使用默认UI的静音按钮，则可不实现
    }
};
```

#### 常见问题

使用导航语音播报关闭语音无效

- 调用时机问题，需要在导航开始后调用，否则会被导航默认设置替代

### 3.22 定位管理

最后更新时间:2026-03-09

#### 获取定位接口

```
// 通过 NavigatorZygote
LocationApi locationApi = NavigatorZygote.with(context).locationApi();
// 或者 Navigator 获取 LocationApi
locationApi = navigatorRide.locationApi();
```

#### 定位回调

```
GeoLocationObserver locationObserver = new GeoLocationObserver() {
    @Override
    public void onGeoLocationChanged(TencentGeoLocation tencentGeoLocation) {
        super.onGeoLocationChanged(tencentGeoLocation);
        //获取定位数据
        tencentGeoLocation.getLocation()；
    }
};

// 注册定位回调
locationApi.addLocationObserver(locationObserver, 1000);
// 移除定位回调
locationApi.removeLocationObserver(locationObserver);
```

#### 常见问题

从定位SDK切换到导航发现没有单次定位

- 目前导航中的定位主要针对于导航场景，暂时没有单次定位，非导航页面也可以使用上面的接口  
    ，返回首个位置后停止定位即可。

### 3.23 快速开始

最后更新时间:2026-03-09

#### 初始化

```
NavigatorZygote.with(context.getApplicationContext()).init(
    NavigatorConfig.builder()
        .setUserAgreedPrivacy(true)         // 设置同意隐私协议
        .setDeviceId("custom_device_id")    // 设置自定义的设备ID，用于问题排查
        .setDeviceModel(Build.MODEL)        // 设置设备型号，帮助问题排查
        .setDeveloperKey("developer_key")   // 设置开发者KEY
    .build()
);
NavigatorZygote.with(context.getApplicationContext()).start()
```

#### 创建管理类

##### 1.创建步行 NavigatorWalk

```java
NavigatorWalk navigatorWalk = NavigatorZygote.with(context).navigator(NavigatorWalk.class);
```

##### 2.创建导航地图层 NavigatorLayerRootWalk

```java
NavigatorLayerRootWalk layerWalk;
// 1.通过NavigatorViewStub布局创建步行地图层
NavigatorViewStub navigatorViewStub = findViewById(R.id.navigator_view_stub);
navigatorViewStub.setTravelMode(NavRouteReqParam.TravelMode.TravelModeWalking);
navigatorViewStub.inflate();
layerWalk = navigatorViewStub.getNavigatorView();
// 2.或者手动创建步行地图层，并添加到你自己的ViewGroup
// layerWalk = NavigatorZygote.with(context).view(NavigatorLayerRootWalk.class);
// viewGroup.addView(layerWalk.getView());
```

##### 3.创建默认面板 NavigatorLayerViewWalk，并添加到导航地图层

```java
NavigatorLayerViewWalk viewWalk = new NavigatorLayerViewWalk(context);
layerWalk.addViewLayer(viewWalk);
```

##### 4.将导航地图层绑定到Navigator

```java
navigatorWalk.bindView(layerWalk);
```

#### 路径规划

```
navigatorWalk.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeWalking)
                .start(new NavSearchPoint(39.984108, 116.308082))
                .end(new NavSearchPoint(39.896938, 116.316483))
                .build(),
        (RoutePlanRequestCallback<NavNonMotorRoute>) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result
                return;
            }
        }
);
```

#### 开始导航

```
// 使用算路结果中合法的路线ID开始导航
navigatorWalk.startNavigation(routeId);
```

```
// 使用算路结果中合法的路线ID开始模拟导航
navigatorWalk.simulator()
        .setConfig(SimulatorConfig
                .builder(SimulatorConfig.Type.SIMULATE_LOCATIONS_ALONG_ROUTE)
                .setSimulateSpeed(55)  // 设置模拟导航速度
                .build()
        )
        .setEnable(true);
navigatorWalk.startNavigation(routeId);
```

#### 结束导航

```
// 结束导航
navigatorWalk.stopNavigation();
```

### 3.24 步行路径规划

最后更新时间:2026-03-09

路径规划可根据起点、终点以及POI ID，给用户提供出行路线。路径规划成功后得到1～3条路线信息，根据路线信息可以在地图上进行位置标注、绘制路线等操作。 发起路径规划方法如下：

```
// 发起步行导航路线规划
navigatorWalk.searchRoute(
        RoutePlanRequester.Companion.newBuilder(NavRouteReqParam.TravelMode.TravelModeWalking)
                .start(new NavSearchPoint(39.984108, 116.308082))
                .end(new NavSearchPoint(39.896938, 116.316483))
                .build(),
        (RoutePlanRequestCallback<NavNonMotorRoute>) (navRoutePlan, error) -> {
            if (error != null) {
                // handle error
                return;
            }
            if (navRoutePlan != null) {
                // handle result          
                navigatorWalk.simulator()
                        .setConfig(SimulatorConfig
                                .builder(SimulatorConfig.Type. SIMULATE_LOCATIONS_ALONG_ROUTE)
                                .setSimulateSpeed(55)  // 设置模拟导航速度
                                .build()
                        )
                        .setEnable(true);
                // 发起模拟导航
                navigatorWalk.startNavigation(navRoutePlan.getRouteDatas().get(0).getRouteId());
            }
        }
);
```

#### 算路参数

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| `start` |  | `NavSearchPoint` | 是 | 路径规划起点，一般使用当前定位点赋值 |
|  | `latitude` | double | 是 | 纬度坐标 |
|  | `longitude` | double | 是 | 经度坐标 |
|  | `poiId` | String | 否 | 该地点的唯一标识，即poi id。解释同下方终点的uid |
|  | `poiName` | String | 否 | 起点的名称 |
| `end` |  | `NavSearchPoint` | 是 | 路径规划终点 |
|  | `latitude` | double | 是 | 纬度坐标 |
|  | `longitude` | double | 是 | 经度坐标 |
|  | `poiId` | Striing | 否 | 终点POI ID(可通过腾讯位置服务地点搜索服务得到)，当目的地为较大园区、小区时，会以引导点作为终点（如出入口等），体验更优。<br>该参数优先级高于坐标，但是当目的地无引导点数据或POI ID失效时，仍会使用坐标作为终点 |
|  | `poiName` | String | 否 | 终点的名称 |
| `options` |  | `WalkRoutePlanOptions` | 否 | 路线规划策略 |
|  | `multiRoute` | boolean | 否 | 是否请求多条路线，默认为TRUE |
|  | `vehicleType` | NavRouteReqParam.VehicleType | 否 | 驾驶工具类型，默认为VehicleTypeBike |

#### 算路结果

##### NavRoutePlan

算路结果，包含成功与异常：

| 参数 |  | 类型 | 说明 |
| --- | --- | --- | --- |
| error |  | `NavError` | 算路失败原因 |
| navRoutePlan |  | `NavRoutePlan<NavNonMotorRoute>` | 算路结果 |
|  | `routeDatas` | `List<NavNonMotorRoute>` | 算路的路线数据，包含1～3条路线 |

##### NavNonMotorRoute

每条路线NavNonMotorRoute包含数据如下：

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `routeID` | String | 路线id |
| `distance` | int | 路线总距离，单位：米 |
| `time` | int | 是 |
| `trafficLightCount` | int | 路线红绿灯个数 |
| `tag` | String | 路线标签 |
| `routePoints` | `List<LatLng>` | 路线点串数据, 可以用地图SDK绘制路线 |
| `origin` | `NavSearchPoint` | 起点信息 |
| `destination` | `NavSearchPoint` | 终点信息 |
| `segmentItems` | `List<NavNonMotorSegment>` | 路线分段信息 |
| `milestones` | `List<NavNonMotorMilestone>` | 里程碑信息 |

##### NavError.Code

算路失败错误原因：

```
// NavError.Code

NET_ERROR(1001),
NET_UNAVAILABLE(1002),
NET_TIME_OUT(1003),
DATA_INVALID(2001),
OD_ERROR(2002),
WP_ERROR(2003),
ADSORBENT_ERROR(2004),
CALC_ROUTE_ERROR(2005),
AUTHENTICATION_ERROR(2006),
POINTS_ERROR(2007),
INNER_SERVER_ERROR(2999);
```

### 3.25 步行导航控制

最后更新时间:2026-03-09

#### 步行导航接口总览

```
public interface Navigator {

    /**
     * 请求路线规划
     *
     * @param requester 路线规划请求
     * @param callback 路线规划回调
     */
    void searchRoute(RoutePlanRequester requester, RoutePlanRequestCallback callback);

    /**
     * 发起重新算路
     *
     * @param param 通过{@link NavRerouteReqParam#newBuilder(Class)}构建Builder
     * @see NavRerouteReqParam.SearchPreferenceParamBuilder
     * @see NavRerouteReqParam.SwitchParallelRoadParamBuilder
     * @see NavRerouteReqParam.OffCourseParamBuilder
     * @see NavRerouteReqParam.RestoreParamBuilder
     * @see NavRerouteReqParam.RefreshParamBuilder
     * @see NavRerouteReqParam.DestinationParamBuilder
     * @see NavRerouteReqParam.WaypointParamBuilder
     * @see NavRerouteReqParam.DestAndWaypointParamBuilder
     */
    void reroute(NavRerouteReqParam param);

    /**
     * 开始导航
     *
     * @param routeId 开启导航使用的路线ID
     */
    void startNavigation(String routeId);

    /**
     * 停止导航
     */
    void stopNavigation();

    /**
     * 获取定位接口
     *
     * @return 定位接口类
     */
    LocationApi locationApi();

    /**
     * 是否导航中
     *
     * @return 导航状态
     */
    boolean isNavigating();

    /**
     * 获取导航模拟器
     * @return 导航模拟器
     */
    Simulator simulator();

    /**
     * 绑定导航图层
     *
     * @param navigatorView 导航图层
     */
    void bindView(NavigatorLayerRoot navigatorView);

    /**
     * 解绑导航图层
     *
     * @param navigatorView 导航图层
     */
    void unbindView(NavigatorLayerRoot navigatorView);

    /**
     * 设置TTS播报模式
     *
     * @param ttsMode 设置TTS模式
     */
    void setTTSMode(NavTTSMode ttsMode);

    NavTTSMode getTTSMode();

    /**
     * 设置TTS播放器
     *
     * @param ttsPlayer 设置TTS播放器
     */
    void setTTSPlayer(NavigatorTTSPlayer ttsPlayer);

    /**
     * 获取当前TTS播放器
     *
     * @return TTS播放器
     */
    NavigatorTTSPlayer getTTSPlayer();

    /**
     * 设置黑夜白天模式
     *
     * @param dayNightMode 黑夜白天模式
     */
    void setDayNightMode(NavDayNightMode dayNightMode);

    NavDayNightStatus getNavDayNightStatus();

    NavDayNightMode getNavDayNightMode();

    /**
     * 重复上一轮TTS播报
     */
    void repeatTTS();

    /**
     * 获取当前导航数据
     * @return 导航数据
     */
    NavRouteDataInfo getNavRouteDataInfo();

    /**
     * 注册导航监听
     *
     * @param observer 监听对象
     * @return 是否注册成功
     */
    boolean registerObserver(BaseNavigatorObserver observer);

    /**
     * 注销导航监听
     *
     * @param observer 监听对象
     * @return 是否注销成功
     */
    boolean unregisterObserver(BaseNavigatorObserver observer);

    /**
     * 注册导航监听
     *
     * @param observer 监听对象
     * @param looper 监听回调线程Looper，需保证已调用prepare方法；若为空，则等同于不指定
     * @return 是否注册成功
     */
    boolean registerObserver(BaseNavigatorObserver observer, Looper looper);

    /**
     * 注销导航日志监听
     *
     * @param observer 监听对象
     * @return 是否注销成功
     */
    boolean unregisterObserver(NavigatorLogObserver observer);

    /**
     * 注册导航日志监听
     *
     * @param observer 监听对象
     * @param looper 监听回调线程Looper，需保证已调用prepare方法；若为空，则等同于不指定
     * @return 是否注册成功
     */
    boolean registerObserver(NavigatorLogObserver observer, Looper looper);

}
```

#### 导航中重新算路

在导航过程中可主动触发重新算路`NavigatorWalk#reroute(...)`，包括：刷新路线，修改目的地。

**路线刷新**

```
navigatorWalk.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.RefreshParamBuilder.class)
        .build()
);
```

**修改目的地**

```
navigatorWalk.reroute(NavRerouteReqParam.newBuilder(
        NavRerouteReqParam.DestinationParamBuilder.class)
        .dest(new NavSearchPoint(39.896938, 116.316483))
        .build()
);
```

### 3.26 导航事件监听

最后更新时间:2026-03-09

#### 导航事件监听注册

通过NavigatorWalk#registerObserver注册步行导航回调

```
navigatorWalk.registerObserver(new SimpleNavigatorWalkObserver());
// 或
navigatorWalk.registerObserver(new NavigatorWalkObserver() {...});
```

#### 导航事件回调列表

```
public interface NavigatorWalkObserver {

    /**
     * 导航数据ready，仅当驾车导航分片时有意义
     * 若回调失败，需要重新算路才能发起导航
     * @param navSessionId session id
     * @param succ true: 成功; false: 失败
     */
    void onNavigationDataReady(String navSessionId, boolean succ);

    /**
     * 开始导航
     */
    void onDidStartNavigation();

    /**
     * 开始
     * @param routeId
     * @param fail
     */
    void onDidStartNavigationFail(String routeId, NavNavigationStartFail fail);

    /**
     * 结束导航
     */
    void onDidStopNavigation();

    /**
     * 即将到达目的地
     */
    void onWillArriveDestination();

    /**
     * 诱导信息回调
     *
     * @param navDataInfo
     */
    void onNavDataInfoUpdate(NavNonMotorDataInfo navDataInfo);

    /**
     * 导航定位信息回调
     *
     * @param navLocationInfo
     */
    void onNavLocationInfoUpdate(NavLocationInfo navLocationInfo);

    /**
     * 进入偏航态
     *
     * @param reason
     * @see com.tencent.navix.api.model.NavRerouteReason
     */
    void onStartRerouting(int reason);

    /**
     * 初始算路
     *
     * @param navRoutePlan
     */
    void onRouteRequestDidSucceed(NavNonMotorRoutePlan navRoutePlan);

    /**
     * 重新算路
     *
     * @param reason
     * @see com.tencent.navix.api.model.NavRerouteReason
     * @param navRoutePlan
     */
    void onRerouteDidSucceed(int reason, NavNonMotorRoutePlan navRoutePlan);

    /**
     * 重新算路失败
     *
     * @param reason
     * @see com.tencent.navix.api.model.NavRerouteReason
     * @param error
     */
    void onRerouteDidFail(int reason, NavError error);

    /**
     * 播放TTS
     *
     * @param navTTSInfo
     */
    void onPlayTTS(NavTTSInfo navTTSInfo);

    /**
     * GPS信号变化
     *
     * @param gpsStatusInfo
     */
    void onGPSStatusChanged(NavGpsStatusInfo gpsStatusInfo);

    /**
     * TTS模式改变
     * @param ttsMode
     */
    void onTtsModeChange(NavTTSMode ttsMode);

    /**
     * 日夜模式变更
     * @param dayNightStatus
     */
    void onDayNightStatusChange(NavDayNightStatus dayNightStatus);
}
```

### 3.27 步行导航地图控制

最后更新时间:2026-03-09

#### 步行导航地图控制接口一览

```
public interface NavigatorLayerRootWalk {

    /**
     * 获得地图相关接口
     *
     * @return 地图接口
     */
    MapApi getMapApi();

    /**
     * 添加导航面板图层
     *
     * @param viewLayer 导航图层
     */
    void addViewLayer(NavigatorLayer<NavigatorWalk> viewLayer);

    /**
     * 移除导航面板图层
     *
     * @param viewLayer 导航图层
     */
    void removeViewLayer(NavigatorLayer<NavigatorWalk> viewLayer);

    /**
     * 设置路线Marker样式配置
     *
     * @param routeMarkerConfig 路线Marker样式配置
     */
    void setRouteMarkerStyleConfig(RouteMarkerStyleConfig routeMarkerConfig);

    /**
     * 获取路线Marker样式配置
     * @return 路线Marker样式配置
     */
    RouteMarkerStyleConfig getRouteMarkerStyleConfig();

    /**
     * 设置自车标样式配置
     *
     * @param locatorStyleConfig 自车标样式配置
     */
    void setLocatorStyleConfig(LocatorStyleConfig locatorStyleConfig);

    /**
     * 获取自车标样式配置
     * @return 自车标样式配置
     */
    LocatorStyleConfig getLocatorStyleConfig();

    /**
     * 设置自动跟随配置
     *
     * @param autoFollowConfig 自动跟随配置
     */
    void setAutoFollowConfig(AutoFollowConfig autoFollowConfig);

    /**
     * 获取自动跟随配置
     * @return 自动跟随配置
     */
    AutoFollowConfig getAutoFollowConfig();

    /**
     * 设置自动退出全览配置
     * @param navOverlookConfig - 自动退出全览配置
     */
    void setNavOverlookConfig(NavOverlookConfig navOverlookConfig);

    /**
     * 获取自动退出全览配置
     * @return 自动退出全览配置
     */
    NavOverlookConfig getNavOverlookConfig();

    /**
     * 设置路线元素隐藏/展示
     *
     * @param hidden true: 隐藏, false: 展示
     */
    void setRouteElementHidden(boolean hidden);

    /**
     * 设置自车标罗盘展示/隐藏
     *
     * @param compassEnable true:：展示，false：隐藏
     */
    void setLocatorCompassEnable(boolean compassEnable);

    /**
     * 设置导航视图模式
     *
     * @param navMode 导航视图模式
     */
    void setNavMode(NavMode navMode);

    /**
     * 获取当前导航视图模式
     * @return 导航视图模式
     */
    NavMode getNavMode();

    /**
     * 设置车标自动跟随
     *
     * @param followed true： 自动跟随，false：不自动跟随
     */
    void setFollowed(boolean followed);

    /**
     * 获取当前车标是否自动跟随
     * @return true： 自动跟随，false：不自动跟随
     */
    boolean isFollowed();

    /**
     * 设置地图自定义样式
     *
     * @param style 地图底图样式
     */
    void setMapStyle(int style);

    /**
     * 设置地图路况开关
     * @param enabled 开关
     */
    void setTrafficEnabled(boolean enabled);

    /**
     * 添加导航视图模式改变回调
     *
     * @param callback 回调
     */
    void addNavModeChangeCallback(NavigatorLayerRoot.NavModeChangeCallback callback);

    /**
     * 移除导航视图模式改变回调
     *
     * @param callback 回调
     */
    void removeNavModeChangeCallback(NavigatorLayerRoot.NavModeChangeCallback callback);

    /**
     * 截图
     * 传入任一参数为null停止截图
     *
     * @param snapshotConfig 截图配置
     * @param callback 截图定时回调
     */
    void snapshot(SnapshotConfig snapshotConfig, SnapshotConfig.SnapshotCallback callback);

    /**
     * 导航视图模式回调
     */
    interface NavModeChangeCallback {
        /**
         * 导航视图模式发生改变
         * @param mode 导航模式
         * @param followed 是否自动跟随
         */
        void onNavModeChange(NavMode mode, boolean followed);
    }
}
```

### 3.28 默认UI

最后更新时间:2026-03-09

#### 步行导航默认UI接口

```
public interface NavigatorLayerViewWalkApi {

    /**
     * 设置UI组件配置
     * @param uiComponentConfig
     */
    void setUIComponentConfig(UIComponentConfig uiComponentConfig);

    /**
     * 获取UI组件配置
     * @return
     */
    UIComponentConfig getUIComponentConfig();
    /**
     * 设置地图元素视野相关配置
     *
     * @param proportionConfig
     */
    void setNavMapVisionConfig(NavMapVisionConfig proportionConfig);

    NavMapVisionConfig getNavMapVisionConfig();

    /**
     * 设置默认UI边距相关配置
     * @param viewMarginConfig
     */
    void setViewMarginConfig(ViewMarginConfig viewMarginConfig);

}
```

#### 自定义面板组件开关

开发者可通过`NavigatorLayerViewWalk#setUIComponentConfig(...)`设置默认UI中的各个组件的激活状态。

```
layerViewWalk.setUIComponentConfig(UIComponentConfig.builder()
        .setAllComponentVisibility(true)
        .setComponentVisibility(xxx,  xxx) // 开启或关闭制定模块
        .build());
```

```
public class UIComponentConfig {
    public enum UIComponent {
        /**
         * 普通面板
         */
        INFO_VIEW,
        /**
         * 放大图面板
         */
        ENLARGE_INFO_VIEW,
        /**
         * 车道线
         */
        GUIDE_LANE_VIEW,
        /**
         * 底部面板
         */
        BOTTOM_PANEL_VIEW,
        /**
         * 车速表
         */
        SPEED_VIEW_VIEW,
        /**
         * 服务区
         */
        SERVICE_AREA_VIEW,
        /**
         * 当前道路限速视图
         */
        ROAD_LIMIT_VIEW,
        /**
         * 光柱图
         */
        TRAFFIC_BAR_VIEW,
        /**
         * 路线解释性视图
         */
        ROUTE_EXPLAIN_VIEW,
        /**
         * 继续导航视图
         * 普通驾车中废弃，仅在网约车支持
         */
        CONTINUE_VIEW,
        /**
         * Toast提示
         */
        TOAST_TIPS_VIEW,
        /**
         * 全览模式按钮
         */
        PREVIEW_SWITCH_VIEW,
        /**
         * 道路类型切换按钮
         */
        ROAD_TYPE_SWITCH_VIEW,
        /**
         * 底图路况按钮
         */
        MAP_TRAFFIC_SWITCH_VIEW,
        /**
         * ZoomBar
         * @deprecated 废弃
         */
        ZOOM_CONTROLLER_VIEW,
        /**
         * TTS静音按钮
         */
        TTS_MUTE_SWITCH_VIEW,
        /**
         * 路线刷新按钮
         */
        REROUTE_SWITCH_VIEW,
        /**
         * 超速动画控件
         */
        OVER_SPEED_ANIMATION_VIEW,
        /**
         * 推荐路线视图
         */
        ROUTE_RECOMMEND_VIEW,
        /**
         * 网约车场景中退出导航按钮
         */
        EXIT_VIEW,
        /**
         * 网约车场景中设置按钮
         */
        SETTING_VIEW
    }
}
```

### 3.29 导航语音播报

最后更新时间:2026-03-09

#### 使用内置导航语音播放

导航SDK提供默认的内置语音播报，如果需要使用，需要额外引入Tts依赖

```
dependencies {
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:${version}"
}
```

然后将`NavigatorTTSPlayer`设置给`Navigator`

```Java
navigatorWalk.setTTSPlayer(new DefaultTTSPlayer());
```

#### 使用内置语音播放能力

```
public interface TTSPlayer {

    int PLAY_PRIORITY_LOW = 10;
    int PLAY_PRIORITY_MEDIUM = 20;
    int PLAY_PRIORITY_HIGH = 30;

    /**
     * 播放文字
     * @param text 待播放的文字
     * @param priority PLAY_PRIORITY_LOW：如果正在播放，则本次不播放；
     *                 PLAY_PRIORITY_MEDIUM：如果正在播放，则在播放完后播放本次文本；
     *                 PLAY_PRIORITY_HIGH：如果正在播放，则打断当前播放播放本次文本。
     */
    void play(String text, int priority);

    /**
     * 播放器是否播放中
     * @return true: 是; false: 否
     */
    boolean isPlaying();

    /**
     * 停止播放
     */
    void stop();

    /**
     * 将播放器设置为静音
     *
     * @param muted true: 静音
     */
    void setMuted(boolean muted);

    /**
     * 设置播放器播放音量
     * @param gain 音量大小[0f, 1f]
     */
    void setVolume(float gain);
}
```

#### 使用自定义语音播放

或者自定义Tts播放器

```Java
NavigatorTTSPlayer myTtsPlayer = new NavigatorTTSPlayer() {
    @Override
    public boolean broadcast(NavTTSInfo navTTSInfo) {
        // 自定义播放操作。
        // 返回true，表示本次播放成功；
        // 返回false，表示本次播放失败或没有进行播放
        return false;
    }

    @Override
    public void setMuted(boolean b) {
        // 播放器的静音实现。如果不使用默认UI的静音按钮，则可不实现
    }
};
```

#### 常见问题

使用导航语音播报关闭语音无效

- 调用时机问题，需要在导航开始后调用，否则会被导航默认设置替代

### 3.30 定位管理

最后更新时间:2026-03-09

#### 获取定位接口

```
// 通过 NavigatorZygote
LocationApi locationApi = NavigatorZygote.with(context).locationApi();
// 或者 Navigator 获取 LocationApi
locationApi = navigatorWalk.locationApi();
```

#### 定位回调

```
GeoLocationObserver locationObserver = new GeoLocationObserver() {
    @Override
    public void onGeoLocationChanged(TencentGeoLocation tencentGeoLocation) {
        super.onGeoLocationChanged(tencentGeoLocation);
        //获取定位数据
        tencentGeoLocation.getLocation()；
    }
};

// 注册定位回调
locationApi.addLocationObserver(locationObserver, 1000);
// 移除定位回调
locationApi.removeLocationObserver(locationObserver);
```

#### 常见问题

从定位SDK切换到导航发现没有单次定位

- 目前导航中的定位主要针对于导航场景，暂时没有单次定位，非导航页面也可以使用上面的接口  
    ，返回首个位置后停止定位即可。

### 3.31 常见问题

最后更新时间:2025-03-14

#### Q: 为什么在导航过程中把App退到后台，导航的轨迹不准确？ 
A: 根据Android系统的策略，如果需要在后台能正常的导航，App需要额外的策略来保持App页面在后台也能及时获得准确的定位更新。 
> 从Android 10开始，**必须在Manifest里声明ACCESS_BACKGROUND_LOCATION权限，以便App能在后台运行时访问位置信息。**

```xml
<manifest ... >
  <!-- Required only when requesting background location access on
       Android 10 (API level 29) and higher. -->
  <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
</manifest>
```

> 从Android 8开始，后台应用在有后台定位的权限下，也只能获得每小时几次的定位信息更新，要解除这一限制，需要将Activity保持在前台运行。\
> ***或者显示的启动一个前台服务，声明location的前台服务类型，并调用 startForegroundService() 启动应用中某个location类型的前台服务***。此前台服务处于活动状态后，会以通知的形式持续显示在通知区域。
```xml
<service
    android:name="MyNavigationService"
    android:foregroundServiceType="location" ... >
    <!-- Any inner elements would go here. -->
</service>
```

详细的Android位置信息系统策略可参考Google的官方文档 
- [https://developer.android.com/about/versions/oreo/background-location-limits#tuning-behavior](https://developer.android.com/about/versions/oreo/background-location-limits#tuning-behavior) \
- [https://developer.android.com/training/location/permissions?hl=zh-cn#foreground](https://developer.android.com/training/location/permissions?hl=zh-cn#foreground)

#### Q: 为什么在导航过程中把手机锁屏，导航的轨迹不准确？

A. 由于Android系统的电池策略，手机在锁屏后，如果没有活跃的应用，手机可能进入休眠模式，这可能导致应用获取不到GPS定位点或所有定位点。

> 如果你希望你的导航应用在导航过程中不自动锁屏，你可以使用FLAG_KEEP_SCREEN_ON，或为布局添加android:keepScreenOn节点。

```Java
public class MainActivity extends Activity {
  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    setContentView(R.layout.activity_main);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  }
}
```

```xml
<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:keepScreenOn="true">
    ...
</RelativeLayout>
```

> **向用户倡议不要在需要频繁更新定位的场景下(比如导航)锁定屏幕电源。**

> 如果业务需要，可以将你的应用申请加入后台运行白名单，并引导用户允许并开启。

关于Android系统电池优化设置相关可参考

- [https://developer.android.com/reference/android/provider/Settings#ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS](https://developer.android.com/reference/android/provider/Settings#ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS)
- [https://developer.android.com/reference/android/os/PowerManager](https://developer.android.com/reference/android/os/PowerManager)

### 3.32 参考文档

| Head | Head |
| --- | --- |
| [![](http://p.qpic.cn/lbsconsole/0/d4de9b41dd03d081d9968edc07cef147/0)](https://mapapi.qq.com/sdk/navi/Android/docs/7_10_0/reference/packages.html) |  |
| [![](http://p.qpic.cn/lbsconsole/0/486284b9c6699edcf4f7a667470ce4c5/0) 导航SDK接口文档](https://mapapi.qq.com/sdk/navi/Android/docs/7_10_0/reference/packages.html) |  |

### 3.33 Android导航SDK

#### Demo下载

最后更新时间:2026-11-09

- [TencentNaviDemo_Android](https://mapapi.qq.com/sdk/navi/Android/sdk/TencentNaviDemo_Android_v7.10.0.zip)

#### Android导航SDK 7.10.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.10.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.9.1.6875646"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.10.0"
}
```

##### 导航功能变更

1. 定位新增车辆位置预测能力，支持获取指定时长后的预测位置，预期可提升网约车业务场景派单成单率；
2. 步行/骑行算路新增前序点入参，并补齐步骑行算路日志；
3. 驾车终点判达后偏航抑制距离支持云控下发；
4. 导航引擎升级；
5. 支持地图域名替换；
6. 修复历史版本存在的部分稳定性问题，进一步提升稳定性；

##### 导航接口变更

[***7.10.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_10_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.location` | `LocationApi` | ***新增/方法*** | `boolean openPredictLocation();`<br>`void closePredictLocation();`<br>`NavPredictPosResult getPredictPos(int predictSeconds);` | 打开轨迹预测功能，返回false表示未授权、初始化失败或当前定位引擎不支持；<br>关闭轨迹预测功能；<br>获取指定秒数后的预测位置，需在导航或巡航吸附开启后调用 |
| `com.tencent.navix.api.location` | `NavPredictPosResult` | ***新增/类*** | `long getTimestamp();`<br>`long getLinkRawId();`<br>`int getLon();`<br>`int getLat();`<br>`float getAlt();`<br>`float getSpd();`<br>`float getAziNorth();`<br>`int getSceneCode();`<br>`boolean isValid();`<br>`String getMessage();` | 预测时间戳（毫秒）；<br>路网匹配原始link id（带方向）；<br>经度（千万分之一度）；<br>纬度（千万分之一度）；<br>海拔高度（米）；<br>速度（km/h）；<br>航向（北零顺时针，单位度）；<br>场景标签（1简单场景，2复杂场景）；<br>预测结果是否有效；<br>预测结果说明信息 |
| `com.tencent.navix.api.plan` | `RideRoutePlanOptions` | ***新增/方法*** | `List<NavGpsLocation> getPreLocations();` | 获取骑行算路前序点 |
| `com.tencent.navix.api.plan` | `RideRoutePlanOptions.Builder` | ***新增/方法*** | `Builder preLocations(List<NavGpsLocation> preLocations);` | 设置骑行算路前序点 |
| `com.tencent.navix.api.plan` | `WalkRoutePlanOptions` | ***新增/方法*** | `List<NavGpsLocation> getPreLocations();` | 获取步行算路前序点 |
| `com.tencent.navix.api.plan` | `WalkRoutePlanOptions.Builder` | ***新增/方法*** | `Builder preLocations(List<NavGpsLocation> preLocations);` | 设置步行算路前序点 |

#### Android导航SDK 7.8.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.8.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.9.1.6875646"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.8.0"
}
```

##### 导航功能变更

1. 升级红绿灯倒计时服务，提升红绿灯倒计时体验；
2. 步骑行诱导卡片信息优化；
3. 增删途径点播报优化；
4. 解决部分场景下停止导航不生效问题；

##### 导航接口变更

[***7.8.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_8_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.map` | `NavNonMotorRouteData` | ***新增/方法*** | `int getActionKind();`<br>`String getAction();`<br>`String getAuxiliaryScene();`<br>`int getNextFacilityType();`<br>`boolean isSpecialPoi();`<br>`String getNextRoadNameOrigin();` | 丰富非机动车路线信息 |

#### Android导航SDK 7.7.2 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.7.2"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.9.0.e5ea763"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.7.0"
}
```

##### 导航功能变更

1. 定位角标支持控制展示与隐藏；
2. 重算路偏航时可能驳回；
3. 导航地图新增首帧渲染完成回调；
4. 导航地图新增帧率设置；
5. 导航特殊场景下迈速表展示；
6. 支持离线地图;
7. 步骑行导航算路增加绿荫、路灯信息；
8. 支持地理围栏（圆形、多边形、行政区划）能力；
9. 提升部分GPS丢失场景下的导航准确性；

##### 导航接口变更

[***7.7.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_7_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.map` | `MapApi` | ***新增/方法*** | `void addOnMapFirstFrameCallback(TencentMap.OnMapFirstFrameCallback onMapFirstFrameCallback);`<br>`void removeOnMapFirstFrameCallback(TencentMap.OnMapFirstFrameCallback onMapFirstFrameCallback);` | 导航地图首帧渲染回调 |
|  | `MapApi` | ***新增/方法*** | `void setMapFrameRate(float frameRate);` | 设置帧率 |
| `com.tencent.navix.api.model` | `NavDriveDataInfo.NavOverSpeedType` | ***新增/枚举类型*** | `EMPTY`<br>`HIDE` | 超速类型 |
| `com.tencent.navix.api.model` | `NavRerouteRejectType` | ***新增/参数*** | `RerouteRejectTypeFence`<br>`RerouteRejectTypeYawReject`<br>`RerouteRejectTypeStartUpdateReject` | 围栏<br>偏航请求驳回<br>起点更新后重新算路请求驳回 |
| `com.tencent.navix.api.observer` | `NavigatorDriveObserver` | ***新增/方法*** | `void onRerouteReject(int reason, int rerouteRejectType);` | 重新算路驳回 |
| `com.tencent.navix.ui.api.config` | `UIComponentConfig.UIComponent` | ***新增/枚举类型*** | `STATUS_VIEW` | 定位信号状态 |
| `com.tencent.map.geolocation` | `TencentGeofenceManager` | ***新增/方法*** | `TencentGeofenceManager(Context context);`<br>`void addFence(TencentGeofence tencentGeofence, android.app.PendingIntent pendingIntent);`<br>`void removeFence(TencentGeofence tencentGeofence);`<br>`void removeAllFences();`<br>`void removeFence(String tag);`<br>`List<TencentGeofence> getValidFences();` | 地理围栏管理器 |

#### Android导航SDK 7.6.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.6.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.9.0.e5ea763"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.6.0"
}
```

##### 导航功能变更

1. 定位角标信息更新；
2. 驾车导航车标自由UI适配；
3. 导航前序点功能优化；
4. 步骑行支持途径点算路；
5. 两轮车导航红绿灯倒计时显示（需联系商务开通）；

##### 导航接口变更

[***7.6.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_6_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.model` | `NavDriveDataInfo` | ***新增/方法*** | `NavSpEnhanceInfo getNavSpEnhanceInfo();` | 方向看板增强信息 |
| `com.tencent.navix.api.model` | `NavSpEnhanceInfo` | ***新增/方法*** | `String getDisplayText();`<br>`SpEnhanceType getSpEnhanceType();` | 获取方向看板增强信息文案<br>获取方向看板增强信息类型 |
| `com.tencent.navix.api.model` | `NavGpsLocation` | ***新增/方法*** | `void setTriggerBackFlag(int triggerBackFlag);`<br>`int getTriggerBackFlag()` | 设置当前连续过滤的静止点数量：riggerBackFlag 默认值为0，表示未过滤；当发生过滤时，该值为-1，表示过滤1次，以此类推。 |
| `com.tencent.navix.api` | `NavigatorConfig.ServiceConfig.Builder` | ***新增/方法*** | `Builder setNonMotorTrafficLightUrl(String nonMotorTrafficLightUrl);` | 设置步骑行红绿灯倒计时服务地址 |
| `com.tencent.navix.api` | `NavigatorConfig.ServiceConfig` | ***新增/方法*** | `String getNonMotorTrafficLightUrl();` | 获取步骑行红绿灯倒计时服务地址 |

#### Android导航SDK 7.5.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.5.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.8.0.07a0862"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.5.0"
}
```

##### 导航功能变更

1. 步骑行导航方向标效果优化；
2. 驾车导航途径点UI展示；
3. 路况自定义样式支持动态修改；
4. 新增驾车步行接驳信息；
5. 偏航时支持点串还原；

##### 导航接口变更

[***7.5.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_5_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.model` | `NavWaypoint` | ***新增/方法*** | `int getTrafficLightNum();` | 途径点红绿灯数量 |
| `com.tencent.navix.api.map` | `MapApi` | ***新增/方法*** | `void setTrafficStyle(TrafficStyle trafficStyle);` | 设置路况样式 |
| `com.tencent.navix.api.model` | `NavDriveRoute` | ***新增/方法*** | `NavDestinationWalkSceneTips getWalkSceneTips();` | 目的地步行场景提示信息 |
| `com.tencent.navix.api.model` | `NavDestinationWalkSceneTips` | ***新增/类*** | `int getDistance();`<br>`int getSceneType();`<br>`String getPopupTitle();`<br>`String getPopupContent();`<br>`String getBubbleTitle();`<br>`String getBubbleContent()` | 获取距离<br>获取步行场景类型 0（无步行），1（室内步行），2（室外步行）<br>获取弹窗标题<br>获取弹窗内容<br>获取气泡标题<br>获取气泡内容 |
| `com.tencent.navix.api.navigator` | `NavigatorDrive` | ***新增/方法*** | `void setAutoHandleOffRoute(boolean autoHandleOffRoute);` | 设置自动处理偏航时点串还原，默认true<br>如果设置为false，务必在{@link NavigatorDriveObserver#onOffRoute()}时手动调用{@link Navigator#reroute(com.tencent.navix.api.model.NavRerouteReqParam)}<br>其中{@link NavRerouteReqParam}需要使用{@link NavRerouteReqParam#newBuilder(Class)}，Class为{@link com.tencent.navix.api.model.NavRerouteReqParam.OffRouteWithParamUpdateBuilder}<br>或者 |
| `com.tencent.navix.api.model` | `NavRerouteReqParam.OffRouteWithParamUpdateBuilder` | ***新增/类*** | `OffRouteWithParamUpdateBuilder routePoints(List<NavGpsLocation> routePoints);` | 导航中重新算路参数-偏航带还原点串类型构造器 |
| `com.tencent.navix.api.observer` | `NavigatorDriveObserver` | ***新增/方法*** | `void onOffRoute();` | 偏航回调 |

#### Android导航SDK 7.4.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.4.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.8.0.07a0862"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.4.0"
}
```

##### 导航功能变更

1. 路径规划支持设置订单ID；
2. 支持导航截屏；
3. 截屏功能配置优化；
4. 支持北斗定位；
5. 导航TTS支持设置音频焦点策略；

##### 导航接口变更

[***7.4.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_4_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `void orderId(String orderId);` | 设置订单ID |
| `com.tencent.navix.api.layer` | `NavigatorLayerRoot` | ***新增/方法*** | `void snapshot(SnapshotConfig snapshotConfig, SnapshotConfig.SnapshotCallback callback);` | 导航截屏 |
| `com.tencent.navix.api.config` | `SnapshotConfig` | ***新增/方法*** | `void setCompressQuality(int compressQuality);`<br>`void setInterval(int interval);`<br>`void setPixelQuality(PixelQuality pixelQuality);`<br>`void setInterval(int interval);`<br>`setOutputType(OutputType outputType);` | 设置截屏压缩质量[0-100]<br>设置截屏间隔(ms)<br>设置截屏像素质量<br>设置截屏输出类型 |
| `com.tencent.navix.api.config` | `SnapshotConfig.PixelQuality` | ***新增/类*** | `LOW`<br>`HIGH` | 截屏像素质量 |
| `com.tencent.navix.api.config` | `SnapshotConfig.OutputType` | ***新增/类*** | `BYTE_ARRAY`<br>`BITMAP` | 截屏输出类型 |
| `com.tencent.navix.api.location` | `LocationApi` | ***新增/方法*** | `setGnssSource(int source);` | 设置GNSS定位源：<br>LocationApi#GNSS_SOURCE_GPS_FIRST(默认GPS优先)<br>LocationApi#GNSS_SOURCE_BEIDOU_FIRST(北斗优先) |
| `com.tencent.navix.tts.api` | `TTSPlayer` | ***新增/方法*** | `setAudioFocusPolicy(int policy);` | 设置音频焦点策略：<br>TTSPlayer#AUDIO_FOCUS_POLICY_NONE(无音频焦点请求)<br>TTSPlayer#AUDIO_FOCUS_POLICY_GAIN_TRANSIENT_MAY_DUCK(请求临时性音频焦点，允许其他应用降低音量播放) |

#### Android导航SDK 7.3.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.3.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.7.0.92a115a"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.3.0"
}
```

##### 导航功能变更

1. 路径规划支持摩托车；
2. 路径规划支持设置订单来源；
3. 路径规划支持设置前序点类型；
4. 路线解释性UI升级；
5. 两轮车支持简要信息透出；
6. 两轮车支持截屏；
7. 定位优化；

##### 导航接口变更

[***7.3.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_3_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `motorOptions(MotorOptions motorOptions);` | 设置摩托车路径规划参数 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.MotorOptions` | ***新增/类*** | `详见javadoc` | 摩托车导航参数配置 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `orderSource(int source);` | 0: 未知; 1: 腾讯; 2: 滴滴; 3: 高德 |
| `com.tencent.navix.api.model` | `NavGpsLocation` | ***新增/方法*** | `setSourceType(int srcType);` | 3: gps; <br>10: 网络点; <br>12: gps推算点; <br>0: 不可信点（默认） |
| `com.tencent.navix.api.observer` | `NavigatorRideObserver` | ***新增回调*** | `onBriefInfoUpdate(String info);` | 两轮车导航简要信息更新。需两轮车权限 |
| `com.tencent.navix.api.layer` | `NavigatorLayerRootRide` | ***新增/方法*** | `snapshot(SnapshotConfig snapshotConfig, SnapshotConfig.SnapshotCallback callback);` | 两轮车导航截图。需两轮车权限 |
| `com.tencent.navix.api.model` | `SnapshotConfig` | ***新增/类*** | `详见javadoc` | 两轮车导航截屏配置及回调 |

##### 两轮车导航截图代码示例和注意事项：

1. 截图会对底图和导航面板进行截图
2. 底图NavigatorLayerRootRide类型必须使用TextureView类型

```
// NavigatorLayerRootRide创建方式一：
<com.tencent.navix.api.layer.NavigatorViewStub
    android:id="@+id/navigation_view"
    android:layout_height="match_parent"
    android:layout_width="match_parent"
    android:layout_marginBottom="40dp"
    app:travel_mode="Riding"
    app:map_view_type="TextureView" />
// NavigatorLayerRootRide创建方式二：
NavigatorViewStub#setMapType(
    NavLayerRootAttributeSet.NavMapViewType.NAV_TEXTURE_VIEW)
// NavigatorLayerRootRide创建方式三：
NavigatorZygote.with(this).view(NavigatorLayerRootRide.class,
    NavLayerRootAttributeSet.newBuilder()
        .setMapViewType(NavLayerRootAttributeSet
            .NavMapViewType.NAV_TEXTURE_VIEW)
        .build());
```

3. 截图导航面板SDK提供了一个简易面板NavigatorLayerViewRideCast，可以通过addViewLayer方法添加到NavigatorLayerRootRide上，开发者也可以自定义导航面板
4. 截图参数设置：宽高（默认是256*256dp），回调间隔（1-10s，默认5s回调一次），格式（JEPG、PNG和WEBP，默认JPEG），质量（默认90，范围0-100，数字越大质量越高），截图角（RECTANGLE和ROUND，默认ROUND）
5. 截图需使用单独的两轮车底图，添加到页面容器后隐藏，不影响到正常的导航底图页面

```
private var config: SnapshotConfig? = SnapshotConfig.newBuilder().setWidth(800).setHeight(800).build()
// 注意：最好保证截图的宽高和底图的宽高一致，否则会图片会拉伸
findViewById<FrameLayout>(R.id.navigator_ride_container).apply {
    layoutParams = config?.let { 
	    FrameLayout.LayoutParams(it.width, it.height).apply { 
	        gravity = Gravity.CENTER 
	   } 
    }
    addView(navigatorLayerRootSnapshot as View)
    (navigatorLayerRootSnapshot as View).x = -3000f
}
// 用于截图的底图需要保证调用了onStart()和onResume()方法
NavigatorLayerRootRide#onStart
NavigatorLayerRootRide#onResume
NavigatorLayerRootRide.snapshot(config, callback)
// 截图完成时可以调用onPause()和onStop()方法
NavigatorLayerRootRide.snapshot(null, null)
NavigatorLayerRootRide#onPause
NavigatorLayerRootRide#onStop
// 页面退出时调用onDestroy()方法
NavigatorLayerRootRide#onDestroy
```

6. 截图回调结果SnapshotConfig.SnapshotResult有下列几种情况：

```
// 成功
SUCCESS(0, "success"),
// 导航简要信息数据版本不变
DATA_NOT_CHANGE(1, "data not change"), 
// 底图类型不是TextureView
MAP_VIEW_TYPE_INCOMPATIBLE(-1, "map view type incompatible"),
// 底图非resume状态
MAP_BACKGROUND(-2, "map must on resume"),
// 两轮车鉴权失败
AUTH_ERROR(-3, "no auth"),
// 底图截图失败
MAP_SNAPSHOT_ERROR(-4, "map snapshot error"),
// 内部错误
INTERNAL_ERROR(-5, "internal error");
```

#### Android导航SDK 7.2.7 版本

##### 产物

```
dependencies {
	// 导航核心库
	implementation "com.tencent.map:tencent-map-nav-sdk-core:7.2.7"
	// 基础依赖
	implementation "com.tencent.openmap:foundation:0.7.0.92a115a"
	// 导航内置TTS，可选
	implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.3.0"
}
```

##### 导航功能变更

1. 支持网约车场景驾车特定UI；
2. 步骑行UI升级；
3. 支持小车路径规划设置新能源类型；
4. 支持开发者设置导航日志模块上报；
5. 支持开发者设置红绿灯倒计时气泡是否展示；
6. 支持开发者配置自动退出全览；
7. 支持开发者传入点串还原导航；

##### 导航接口变更

[***7.2.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_2_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.ui.api` | `UIStyle` | ***新增/类型*** | `Classic`<br>`Travel` | 驾车默认UI样式：经典UI、网约车UI |
| `com.tencent.navix.ui` | `NavigatorLayerViewDrive` | ***新增/方法*** | `NavigatorLayerViewDrive(Context context, UIStyle style)`<br>`NavigatorLayerViewDrive(Context context, AttributeSet attrs, UIStyle style)`<br>`NavigatorLayerViewDrive(Context context, AttributeSet attrs, int defStyleAttr, UIStyle style)` | 根据UI样式初始化驾车默认UI |
| `com.tencent.navix.ui` | `NavigatorLayerViewDriveClassic` | ***新增/方法*** | `NavigatorLayerViewDriveClassic(Context context)`<br>`NavigatorLayerViewDriveClassic(Context context, AttributeSet attrs)`<br>`NavigatorLayerViewDriveClassic(Context context, AttributeSet attrs, int defStyleAttr)` | 初始化驾车默认经典UI |
| `com.tencent.navix.ui` | `NavigatorLayerViewDriveTravel` | ***新增/方法*** | `NavigatorLayerViewDriveTravel(Context context)`<br>`NavigatorLayerViewDriveTravel(Context context, AttributeSet attrs)`<br>`NavigatorLayerViewDriveTravel(Context context, AttributeSet attrs, int defStyleAttr)` | 初始化驾车默认网约车UI |
| `com.tencent.navix.ui.api.config` | `ViewMarginConfig.Builder` | ***新增/方法*** | `setExtraMarginBottom(int extraMarginBottom)` | 设置面板额外的marginBottom |
| `com.tencent.navix.ui.api.config` | `ViewMarginConfig` | ***新增/方法*** | `getExtraMarginBottom()` | 获取面板额外的marginBottom |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.CarEnergyType` | ***新增/类型*** | `Unknown`<br>`Diesel`<br>`Hybrid`<br>`Electric`<br>`Gas` | 驾车能源类型：未知、柴油、油电混动、纯电、汽油 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `setEnergyType(CarEnergyType type)` | 设置驾车能源类型 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions` | ***新增/方法*** | `getEnergyType()` | 获取驾车能源类型 |
| `com.tencent.navix.api.log` | `RefluxOptions.Builder` | ***新增/方法*** | `setBeginTime(long beginTime)` | 设置日志回流开始时间 |
| `com.tencent.navix.api.log` | `RefluxOptions.Builder` | ***新增/方法*** | `setEndTime(long beginTime)` | 设置日志回流结束时间 |
| `com.tencent.navix.api.log` | `LogManagement` | ***新增/方法*** | `reflux(RefluxOptions options)` | 回流日志 |
| `com.tencent.navix.api.config` | `RouteElementConfig.BUilder` | ***新增/方法*** | `setTrafficLightCountDownEnable(boolean enable)` | 设置是否开启红绿灯倒计时 |
| `com.tencent.navix.api.layer` | `NavigatorLayerRoot` | ***新增/方法*** | `setNavOverlookConfig(NavOverlookConfig navOverlookConfig)` | 设置自动退出全览配置 |
| `com.tencent.navix.api.layer` | `NavigatorLayerRoot` | ***新增/方法*** | `getNavOverlookConfig()` | 获取自动退出全览配置 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `customRouteLocations(List<NavGpsLocation> customRouteLocations)` | 设置自定义路线点串 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `routeCoordsCutoff(boolean isRouteCoordsCutoff)` | 设置首次算路是否支持点串根据当前起点位置截断 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `rerouteCoordsCutoff(boolean isRerouteCoordsCutoff)` | 设置重算路是否支持点串根据当前起点位置截断 |

##### 网约车UI添加用户自定义信息区示例及注意事项：

```
// 设置底部margin
val customHeight = DensityUtil.dpToPx(100f)
navigatorLayerView.setViewMarginConfig(ViewMarginConfig.builder().setExtraMarginBottom(customHeight).build())

// 初始化用户view，以TextView为例:
val customView = TextView(context)
// 注意：
// 1. 因为要实现退出确认页面以及设置页面盖在用户自定义信息区上面的效果，所以用户自定义信息区要添加到默认UI容器中，默认UI容器为ConstraintLayout，所以需要设置自定义用户信息区的约束条件
// 2. 必须设置vie的ID，否则会崩溃
// 3. 自定义信息区的高度 <= 设置的ViewMarginConfig.extraMarginBottom,否则自定义信息区会和默认UI组件有压盖
val layoutParams = ConstraintLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, customHeight)
layoutParams.bottomToBottom = ConstraintLayout.LayoutParams.PARENT_ID;
layoutParams.startToStart = ConstraintLayout.LayoutParams.PARENT_ID;
layoutParams.endToEnd = ConstraintLayout.LayoutParams.PARENT_ID;
customView.id = View.generateViewId()
customView.layoutParams = layoutParams
customView.text = "用户自定义信息区"
customView.textSize = 20f
customView.gravity = Gravity.CENTER
customView.setTextColor(Color.BLACK)
customView.setBackgroundColor(Color.GRAY)

// 将用户自定义信息区要添加到默认UI容器中，必须添加到navigatorLayerView.view中，否则添加无效
val layerView = navigatorLayerView.view
if (layerView is ViewGroup) {
  layerView.addView(customView)
}
```

#### 2025-05-27 Android导航SDK 7.1.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:7.1.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.5.5.2da11df-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:7.1.0"
}
```

##### 导航功能变更

1.导航引擎全面升级，地图渲染效果、定位效果、导航效果全新优化。

2.驾车导航默认UI全面改版，优化导航效果。

3.支持使用外部 GPS 数据进行导航。

##### 导航接口变更

[***7.1.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/7_1_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.config` | `SimulatorConfig.Type` | ***新增/类型*** | `USE_EXTERNAL_LOCATIONS` | 使用外部点进行导航 |
| `com.tencent.navix.api.simulate` | `Simulator` | ***新增/方法*** | `updateExternalLocation(NavGpsLocation location)` | 更新外部定位点 |

##### 版本适配说明

升级至 7.1.0 版本后，NavigatorLayerRootDrive 的相关方法需要在 NavigatorDrive 的 bindView() 方法执行后再调用才会生效。

```
NavigatorDrive navigator = NavigatorZygote.with(getContext()).navigator(NavigatorDrive.class);
navigator.bindView(navigatorLayerRootDrive);
// 需要在调用 bindView() 之后再调用 NavigatorLayerRootDrive 的方法，否则会导致方法调用无效
navigatorLayerRootDrive.xxx();
```

#### Android导航SDK 6.13.0 版本

##### 产物

```
dependencies {
	// 导航核心库
	implementation "com.tencent.map:tencent-map-nav-sdk-core:6.13.0"
	// 基础依赖
	implementation "com.tencent.openmap:foundation:0.6.0.0454c7c"
	// 导航内置TTS，可选
	implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.13.0"
}
```

##### 导航功能变更

1. 支持开发者设置红绿灯倒计时气泡是否展示；
2. 支持开发者配置自动退出全览；
3. 支持开发者设置是否打输出定位日志；
4. 支持开发者设置推荐路线视图是否展示；
5. 支持开发者传入点串还原导航。

##### 导航接口变更

[***6.13.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/6_13_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.config` | `RouteElementConfig.BUilder` | ***新增/方法*** | `setTrafficLightCountDownEnable(boolean enable)` | 设置是否开启红绿灯倒计时 |
| `com.tencent.navix.api.layer` | `NavigatorLayerRoot` | ***新增/方法*** | `setNavOverlookConfig(NavOverlookConfig navOverlookConfig)` | 设置自动退出全览配置 |
| `com.tencent.navix.api.layer` | `NavigatorLayerRoot` | ***新增/方法*** | `getNavOverlookConfig()` | 获取自动退出全览配置 |
| `com.tencent.navix.api` | `NavigatorConfig.LocationConfig.Builder` | ***新增/方法*** | `setOpenLog(boolean openLog)` | 设置是否打开定位日志 |
| `com.tencent.navix.api` | `NavigatorConfig.LocationConfig` | ***新增/方法*** | `isOpenLog()` | 获取是否打开定位日志 |
| `com.tencent.navix.ui.api.config` | `UIComponentConfig.UIComponent` | ***新增/类型*** | `ROUTE_RECOMMEND_VIEW` | 设置推荐路线视图显隐 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `customRouteLocations(List<NavGpsLocation> customRouteLocations)` | 设置自定义路线点串 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `routeCoordsCutoff(boolean isRouteCoordsCutoff)` | 设置首次算路是否支持点串根据当前起点位置截断 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `rerouteCoordsCutoff(boolean isRerouteCoordsCutoff)` | 设置重算路是否支持点串根据当前起点位置截断 |

#### 2025-02-13 Android导航SDK 6.12.1 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.12.1"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.5.5.2da11df-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.12.1"
}
```

##### 导航功能变更

1. 导航路况刷新支持获取秒级ETA信息。
2. 导航路况刷新时机优化。
3. 修复剩余全览模式视野更新不及时问题。
4. 定位优化。
5. 稳定性优化。
6. 已知问题修复。

##### 导航接口变更

[***6.12.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/6_12_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.model` | `NavDriveRouteData` | ***新增/方法*** | `getRemainingTimeInSeconds(...)` | 获取本次路况刷新后路线剩余预估时间，单位 秒 |

#### 2024-08-02 Android导航SDK 6.11.0 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.11.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.5.3.1eff80f-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.11.0"
}
```

##### 地图功能变更

1. 同意隐私协议TencentMapInitializer#setAgreePrivacy拆分成两个方法，开发者使用地图功能前需先后调用TencentMapInitializer#setAgreePrivacy和TencentMapInitializer#start

| 类 | 变动 | 方法&属性 | 说明 |
| --- | --- | --- | --- |
| `TencentMapInitializer` | 新增接口 | void start(Context context); | 同意隐私协议之后启动地图功能 |

2. 修复定位标精度圆加载慢问题
3. 修复手绘图场景下地图加载完成不回调问题  
    4.初始化导航接口拆分。现在需要调用NavigatorZygote#init初始化导航，再调用NavigatorZygote#start开启导航之后，才可以使用后续接口。
4. 修复Crash及Marker碰撞功能问题

##### 导航功能变更

1. 初始化导航接口拆分。现在需要调用NavigatorZygote#init初始化导航，再调用NavigatorZygote#start开启导航之后，才可以使用后续接口。
2. 初始路径规划参数支持设置距离最短。
3. 放大图支持配置指定域名。
4. 其他优化和已知问题修复。

##### 初始化和启动SDK示例

```
// 设置同意地图隐私协议
TencentMapInitializer.setAgreePrivacy(applicationContext, true)
// 开启地图SDK
TencentMapInitializer.start(applicationContext)

// 初始化导航SDK
NavigatorZygote.with(applicationContext).init(NavigatorConfig.builder()
    .setUserAgreedPrivacy(true)  // 设置同意导航隐私协议
    .setDeviceModel(deviceModel)  // 设置型号，帮助问题排查
    .setDeviceId(loadGenerateId())   //设置唯一设备ID，帮助问题排查
    .build())
// 开启导航SDK
NavigatorZygote.with(applicationContext).start()
```

##### 导航接口变更

[***6.11.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/6_11_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api` | `NavigatorZygote` | ***新增/方法*** | `start(...)` | 开启导航SDK。需要在初始化之后，其他接口调用之前调用该方法 |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `preferShortDistance(...)` | 设置驾车路线规划参数: 是否优先出距离短的路线, 默认为false |

#### 2024-07-17 Android导航SDK 6.10.1 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.10.1"
	// 基础依赖
	implementation "com.tencent.openmap:foundation:0.5.2.85dd71e-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.10.1"
}
```

##### 导航功能变更

1. 导航ETA刷新策略优化。
2. 丰富路线解释性类型。
3. 路线解释性透出限行区域ID。
4. 导航地图支持自行设置建筑物3D。
5. 支持高版本TargetApi。
6. 定位功能优化。
7. 已知问题修复。

##### 导航接口变更

[***6.10.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/6_10_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.model` | `NavRouteExplain` | ***新增/方法*** | `getDetailIDs(...)` | 获取限行区域ID，可能为null |
|  | `NavRouteExplain.Type` | ***新增/属性*** | `详见javadoc` | 新增路线解释性类型若干 |
|  | `NavTTSInfo` | ***新增/方法*** | `getType(...)` | 导航TTS播报类型 |
| `com.tencent.navix.api.loccation` | `LocationApi` | ***新增/方法*** | `setEnableAntiMock(...)` | 设置是否开启定位作弊检测功能，默认为false |
|  | `LocationApi` | ***新增/方法*** | `setCellInfoGetInterval(...)` | 设置基站获取的时间间隔, 单位为 ms (毫秒) |
|  | `LocationApi` | ***新增/方法*** | `setFirstPoiUpdateExpirationTime(...)` | 设置首次定位等待逆地址解析的超时时间, 单位为 ms (毫秒) |
| `com.tencent.navix.api.map` | `MapApi` | ***新增/方法*** | `setBuilding3dEffectEnable(...)` | 设置底图建筑物3D |

#### 2024-06-15 Android导航SDK 6.9.2 版本

##### 产物

```
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.9.2"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.5.0.e123272-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.9.2"
}
```

##### 导航功能变更

1. 导航路径规划长距离支持分片。
2. TTS播报支持设置播报速度。
3. 包体积和内存优化。
4. 鉴权错误上报和导航状态上报优化。
5. 修复点击地图路线切换伴随时回调类型不一致的问题。
6. 修复已知问题。

##### 导航接口变更

[***6.9.0版本Javadoc***](https://mapapi.qq.com/sdk/navi/Android/docs/6_9_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.plan` | [`DriveRoutePlanOptions.Builder`](https://mapapi.qq.com/sdk/navi/Android/docs/6_9_0/reference/com/tencent/navix/api/plan/DriveRoutePlanOptions.Builder.html) | ***新增/方法*** | `setRequestSlice(...)` | 设置算路分片类型。0：不分片；1：两段；2：三段。当分片类型为2时，需要NavigatorDriveObserver#onNavigationDataReady(…)回调成功后才能开启导航；如果回调失败，需要重试算路。 |
| `com.tencent.navix.api.observer` | [`NavigatorDriveObserver`](https://mapapi.qq.com/sdk/navi/Android/docs/6_9_0/reference/com/tencent/navix/api/observer/SimpleNavigatorDriveObserver.html) | ***新增/方法*** | `onNavigationDataReady(...)` | 导航数据ready，仅当驾车导航分片时有意义，若回调失败，需要重新算路才能发起导航 |
| `com.tencent.navix.api.model` | [`NavNavigationStartFail`](https://mapapi.qq.com/sdk/navi/Android/docs/6_9_0/reference/com/tencent/navix/api/model/NavNavigationStartFail.html) | ***新增/属性*** | `NavigationDataNotReady` | 新增开启导航回调失败类型，当三段分片算路未成功时 |
| `com.tencent.navix.tts.api` | [`TTSPlayer`](https://mapapi.qq.com/sdk/navi/Android/docs/6_9_0/reference/com/tencent/navix/tts/api/TTSPlayer.html) | ***新增/方法*** | `setDefaultSpeed(...)` | 设置默认播报速度 |
|  |  | ***新增/方法*** | `play(String, int, int)` | 播放指定text，支持设置单条 |

#### 2024-03-01 Android导航SDK 6.7.10 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.7.10"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.3.2.692837d-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.7.10"
}
```

##### 导航功能变更

1. 优化导航定位卡顿情况。
2. 优化定位流量消耗。
3. 优化低概率多次偏航的问题。
4. 修复稳定性问题。
5. 新增设置定位缓存大小。

#### 2024-01-26 Android导航SDK 6.7.7 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.7.7"
	// 基础依赖
	implementation "com.tencent.openmap:foundation:0.3.2.692837d-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.7.7"
}
```

##### 导航功能变更

1. 新增配置算路结果缓存数量。
2. 新增开启导航失败回调。
3. 支持在非导航状态设置全览模式，视野将不做调整。

##### 导航接口变更

- 设置导航算路缓存

```
public interface NavigatorDrive extends Navigator {

    /**
     * 设置路径规划缓存数目，[1, 8]，默认为1，需要在首次路径规划前设置
     * @param routePlanCacheSize
     */
    void setRoutePlanCacheSize(int routePlanCacheSize);
}
```

- 开启导航失败回调

```
public interface BaseNavigatorObserver {

    /**
     * 开始导航失败回调
     * @param routeId
     * @param fail
     */
    void onDidStartNavigationFail(String routeId, NavNavigationStartFail fail);

}
```

#### 2024-01-05 Android导航SDK 6.7.5 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.7.5"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.3.1.a45d56b-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.7.5"
}
```

##### 导航功能变更

1. 提升稳定性。

#### 2023-12-18 Android导航SDK 6.7.3 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.7.3"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.7.3"
}
```

##### 导航功能变更

1. 支持导航过程中动态切换车道线的展示和隐藏

#### 2023-12-06 Android导航SDK 6.7.1 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.7.1"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.7.1"
}
```

##### 导航功能变更

1. 修复已知问题

#### 2023-11-14 Android导航SDK 6.7.0 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.7.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.7.0"
}
```

##### 导航功能变更

1. 支持配置终点到达参数。
2. 定位接口首次回调定位将在添加定位回调1S以后。
3. 导航播报文案标点符号优化。
4. 已知问题修复。

##### 导航接口变更

Ref: [javadoc](https://mapapi.qq.com/sdk/navi/Android/docs/6_7_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.navigator` | `NavigatorDrive` | ***新增/方法*** | `setDestArriveConfig(...)` | 设置终点到达策略 |
| `com.tencent.navix.api.config` | `DestArriveConfig` | ***新增/类*** | `详见javadoc` | 终点到达策略配置 |

#### 2023-10-24 Android导航SDK 6.6.0 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.6.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.6.0"
}
```

##### 变更

##### 导航功能变更

1. 货车路径规划请求支持设置是否需要经验路线。
2. 货车路径规划返回经验路线ID。

##### 导航接口变更

Ref: [javadoc](https://mapapi.qq.com/sdk/navi/Android/docs/6_6_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.TruckOptions.Builder` | ***新增/方法*** | `setNeedExperienceRoute(...)` | 是否使用经验路线 |
| `com.tencent.navix.api.model` | `NavDriveRoute` | ***新增/方法*** | `getExperienceRouteId(...)` | 获取经验路线ID，当经验路线生效时有意义 |

#### 2023-09-28 Android导航SDK 6.5.3 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.5.3"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.5.3"
}
```

##### 变更

1. 修复已知问题

#### 2023-09-22 Android导航SDK 6.5.2 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.5.2"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4-lite"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.5.2"
}
```

##### 变更

1. MapApi新增接口(setInfoWindowAdapter/addVectorOverlay/setPointToCenter)
2. 优化定位，降低导航卡顿率
3. 定位服务地址配置支持从assets中读取
4. 优化步骑行导航

#### 2023-09-13 Android导航SDK 6.5.1 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.5.1"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.5.1"
}
```

##### 变更

1. 导航路径规划新增独立算路功能。
2. TTS新增播放状态回调。
3. 模拟导航支持始终沿着当前主路线行驶。
4. 导航路径规划支持自动传入前序点。
5. 步骑行导航优化。
6. 路线限行信息。
7. 货车算路鉴权。

##### 导航接口变更

Ref: [javadoc](https://mapapi.qq.com/sdk/navi/Android/docs/6_5_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.plan` | `DriveRoutePlanService` | ***新增/类*** | 详见`javadoc` | 独立路径规划 |
| `com.tencent.navix.api.model` | `NavDriveRoute` | ***新增/方法*** | `getLimitStatus(...)` | 获取限行区域信息 |
| `com.tencent.navix.api.tts` | `TTSPlayer` | ***新增/方法*** | `addTTSPlayListener(...)` | 添加TTS播放回调 |
|  |  | ***新增/方法*** | `removeTTSPlayListener(...)` | 移除TTS播放回调 |
|  | `TTSPlayListener` | ***新增/类*** | 详见`javadoc` | TTS播放回调 |
| `com.tencent.navix.api.config` | `SimulatorConfig.Type` | ***新增/属性*** | `SIMULATE_LOCATIONS_ALWAYS_ALONG_MAIN_ROUTE` | 总是沿着当前主路线模拟 |

#### 2023-09-11 Android导航SDK 6.4.3 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.4.3"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.4.3"
}
```

##### 变更

1. 修复稳定性问题。
2. 到达目的地后再向前行驶50米后再触发偏航

#### 2023-09-01 Android导航SDK 6.3.7 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.7"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.2.1b552a4"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.7"
}
```

##### 变更

1. 修复稳定性问题。

#### 2023-08-23 Android导航SDK 6.4.1 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.4.1"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.1.977ebd3"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.4.1"
}
```

##### 变更

1. 新增检索域名替换接口
2. 优化并行执行线程池
3. 修复CameraChange响应两次回调问题
4. 修复其他偶现稳定性问题

#### 2023-08-17 Android导航SDK 6.3.6 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.6"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.0.d5715b8"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.6"
}
```

##### 变更

1. 修复线、面覆盖物在一些场景下发生交互、渲染不一致问题
2. 修复地图多实例下偶现的崩溃异常
3. 修复地图多实例下偶现MapLoaded事件不回调问题
4. 修复可视化功能不生效问题
5. 修复稳定性问题。

#### 2023-08-07 Android导航SDK 6.4.0 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.4.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.0.d5715b8"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.4.0"
}
```

##### 导航功能变更

1. 定位接口增加地理围栏功能。
2. 自定义路线标签及未生效原因。
3. 其他已知问题修复。

##### 导航接口变更

Ref: [javadoc](https://mapapi.qq.com/sdk/navi/Android/docs/6_4_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.location` | `LocationApi` | ***新增/方法*** | `addFence(...)` | 添加一个围栏 |
|  |  | ***新增/方法*** | `removeFence(...)` | 移除一个围栏 |
| `com.tencent.navix.api.model` | `NavDriveRoutePlan` | ***新增/方法*** | `getCustomRouteReason()` | 自定义路线原因，仅在自定义路线未生效时有值 |
|  | `NavDriveRoute` | ***新增/方法*** | `getCustomTags()` | 自定义标签flag |
|  | `NavDriveCustomRouteReason` | ***新增/类*** | 详见`javadoc` | 路线被过滤原因 |
|  | `NavRouteFilterLink` | ***新增/类*** | 详见`javadoc` | 被过滤的路线Link信息 |

#### 2023-08-07 Android导航SDK 6.3.5 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.5"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.2.0.d5715b8"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.5"
}
```

##### 变更

1. 修复稳定性问题。
2. 修复低版本兼容性问题。

#### 2023-07-26 Android导航SDK 6.3.3 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.3"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.1.7.a5ad3da"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.3"
}
```

##### 变更

1. 修复地图Overlay概率无法移除的问题。
2. 修复导航中修改目的地Marker可能不符合预期的问题。
3. 修复延迟绑定视图时部分配置不生效的问题。
4. so库新增armeabi架构。
5. 稳定性问题修复。

#### 2023-07-14 Android导航SDK 6.3.2版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.2"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.1.7.a5ad3da"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.2"
}
```

##### 地图功能变更

1. 修复地图稳定性问题。

#### 2023-07-05 Android导航SDK 6.3.1 版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.1"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.1.7.d8cf12b"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.1"
}
```

Demo: [TencentNaviDemo_Android_6.3.1.zip](https://mapapi.qq.com/sdk/navi/Android/sdk/TencentNaviDemo_Android_6.3.1.zip)

##### 导航功能变更

1. 交规信息新增路名。
2. 导航中前方违反交规信息回调转移至NavDriveDataInfo。
3. 其他已知问题修复。

##### 导航接口变更

Ref: [javadoc](https://mapapi.qq.com/sdk/navi/Android/docs/6_3_1/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.model` | `NavDriveDataInfo` | ***新增/方法*** | `getRestrictionInfo(...)` | 前方违反交规信息 |
|  | `NavTruckRestriction` | ***新增/方法*** | `getRoadName(...)` | 当前路名 |
|  | `NavTurnRestriction` | ***新增/方法*** | `getRoadName(...)` | 当前路名 |
| ~~`com.tencent.navix.api.observer`~~ | ~~`NavigatorDriveObserver`~~ | ***删除/方法*** | ~~`onRestrictionInfoUpdate(...)`~~ | ~~前方限行信息更新。~~ 现在回调数据合并至`NavigatorDriveObserver#onNavDataInfoUpdate(...)` |

##### 地图功能变更

1. suggestion接口不强制校验Region。
2. 逆地址解析接口新增standard_address字段、控制返回street_number是否拼接路名，接口为Geo2AddressParam.streetNumberFormat(StreetNumberFormat format)。
3. 修复线和Marker的点击覆盖问题。
4. 修复稳定性问题。

#### 2023-05-31 Android导航SDK 6.3.0版本

##### 产物

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.3.0"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.1.7.a5ad3da"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.3.0"
}
```

##### 导航功能变更

1. 路径规划结果路线新增收费路段里程。
2. 导航中新增前方违反交规信息。
3. 导航中新增智能定位能力。
4. 默认UI放大图可配置圆角弧度。
5. 其他已知问题修复。

##### 导航接口变更

Ref: [javadoc](https://mapapi.qq.com/sdk/navi/Android/docs/6_3_0/index.html)

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.observer` | `NavigatorDriveObserver` | ***新增/方法*** | `onRestrictionInfoUpdate(...)` | 前方限行信息更新 |
| `com.tencent.navix.api.model` | `NavDriveRoute` | ***新增/方法*** | `getTollDistance(...)` | 收费路段长度，单位米 |
|  |  | ***新增/方法*** | `getTruckRestrictions(...)` | 违反交规的货车限制信息 |
|  |  | ***新增/方法*** | `getTurnRestrictions(...)` | 违反交规的转向限制信息 |
|  | `NavRestrictionInfo` | ***新增/类*** | 详见`javadoc` | 导航中前方限制信息 |
|  | `NavTruckRestriction` | ***新增/类*** | 详见`javadoc` | 货车限制信息 |
|  | `NavTruckRestrictionType` | ***新增/类*** | 详见`javadoc` | 货车限制类型 |
|  | `NavTruckRestrictionInfo` | ***新增/类*** | 详见`javadoc` | 导航中货车限制信息 |
|  | `NavTurnRestriction` | ***新增/类*** | 详见`javadoc` | 转向限制信息 |
|  | `NavTurnRestrictionType` | ***新增/类*** | 详见`javadoc` | 转向限行类型 |
|  | `NavTurnRestrictionInfo` | ***新增/类*** | 详见`javadoc` | 导航中转向限制信息 |
| `com.tencent.navix.ui.api.config` | `EnlargedMapUIConfig.Builder` | ***新增/方法*** | `setRoundCorners(...)` | 设置放大图圆角 |

##### 地图功能变更

1. 定位标精度圈默认隐藏
2. 货车路线规划新增toll_distance、traffic_light_count、restriction、searchByCityList字段
3. 路线点击回调bugfix
4. 线扩大范围判定接口GeometeryUtil.isPolylineHitTest
5. 实线多边形帧率优化

#### 2023-05-15 Android导航SDK 6.2.0版本

##### 产物

依赖：

```java
dependencies {
    // 导航核心库
    implementation "com.tencent.map:tencent-map-nav-sdk-core:6.2.0.20230515205609-SNAPSHOT"
    // 基础依赖
    implementation "com.tencent.openmap:foundation:0.1.6.f419064"
    // 导航内置TTS，可选
    implementation "com.tencent.map:tencent-map-nav-sdk-tts:6.2.0.20230515205609-SNAPSHOT"
}
```

javadoc：[https://mapapi.qq.com/sdk/navi/Android/docs/6_2_0/index.html](https://mapapi.qq.com/sdk/navi/Android/docs/6_2_0/index.html)
demo：[https://mapapi.qq.com/sdk/navi/TencentNavigation_Android_6.2.0_SNAPSHOT_0515.zip](https://mapapi.qq.com/sdk/navi/TencentNavigation_Android_6.2.0_SNAPSHOT_0515.zip)

##### 功能

1. 导航地图新增API接口
2. 导航默认UI新增放大图回调
3. 算路参数新增忽略车重、是否规避限行
4. 算路Segment新增所属城市adcode
5. 算路SegmentRoadName新增道路等级、属性及长度
6. 导航中新增获取已驶过距离、已行驶时间信息
7. 导航中回调前方电子眼信息
8. 导航中红绿灯倒计时功能
9. 导航中路线新增剩余红绿灯数量
10. 导航中路线变更回调新增路线刷新类型
11. 默认UI新增路况光柱图对外能力，提供自定义接口

##### 接口变更

| 包名 | 类/接口 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- | --- |
| `com.tencent.navix.api.plan` | `DriveRoutePlanOptions.Builder` | ***新增/方法*** | `avoidLimit(...)` | 路径规划是否规避限行 |
|  | `DriveRoutePlanOptions.TruckOptions.Builder` | ***新增/方法*** | `setIgnoreWeight(...)` | 货车路径规划是否忽略车重 |
| `com.tencent.navix.api.observer` | `NavigatorDriveObserver` | ***新增/方法*** | `onCameraInfoUpdate(...)` | 前方电子眼信息更新回调 |
| `com.tencent.navix.api.model` | `NavCameraInfo` | ***新增/类*** | 详见`javadoc` | 电子眼信息 |
|  | `NavMainRouteChangeReason` | ***新增/类*** | 详见`javadoc` | 主路线变更原因 |
|  | `NavDriveDataInfo` | ***新增/方法*** | `getPassedDistance(...)` | 获取本次导航已走过距离 |
|  |  | ***新增/方法*** | `getPassedTime(...)` | 获取本次导航已走过时间 |
|  | `NavDriveRouteData` | ***新增/方法*** | `getRemainingTrafficLightCount(...)` | 获取路线上剩余红绿灯数量 |
|  | `NavRouteSegment` | ***新增/方法*** | `getAdCode(...)` | 获取Segment所属adcode |
|  | `NavRouteSegmentRoadName` | ***新增/方法*** | `getLength(...)` | 获取SegmentRoadName长度 |
|  |  | ***新增/方法*** | `getGrade(...)` | 获取SegmentRoadName等级 |
|  |  | ***新增/方法*** | `getKind(...)` | 获取SegmentRoadName属性 |
| `com.tencent.navix.ui.api` | `NavigatorLayerViewDriveApi` | ***新增/方法*** | `getUIComponent(...)` | 获取特定默认面板指定View |
|  |  | ***新增/方法*** | `addViewCallback(...)` | 向导航面板添加视图回调 |
|  |  | ***新增/方法*** | `removeViewCallback(...)` | 向导航面板移除视图回调 |
|  | `NavigatorLayerViewDriveApi.ViewCallback` | ***新增/方法*** | `onEnlargedMapUIShow(...)` | 导航面板展示放大图回调，给出放大图位置信息 |
|  |  | ***新增/方法*** | `onEnlargedMapUIHide(...)` | 导航面板隐藏放大图回调 |
| `com.tencent.navix.ui.component` | `NavTrafficBar` | ***新增/类*** | 详见`javadoc` | 提供对外的路况光柱图能力 |
| `com.tencent.navix.api.map` | `MapApi` | ***新增/方法*** | `addTencentMapGestureListener(...)` | 向地图添加手势回调 |
|  |  | ***新增/方法*** | `removeTencentMapGestureListener(...)` | 向地图移除手势回调 |
|  |  | ***新增/方法*** | `getCameraPosition(...)` | 获取地图相机位置 |
|  |  | ***新增/方法*** | `getMapContext(...)` | 获取地图MapContext |
|  |  | ***新增/方法*** | `getUiSettings(...)` | 获取地图UiSettings |

#### Android地图SDK 5.1.0版本

##### 功能

1. Marker调整到最上层: Marker.setOnTop();
2. 获取屏幕内全部marker: TencentMap.getScreenMarkers();
3. 新增距离矩阵接口: TencentSearch.getDistanceMatrix(MatrixParam param, HttpResponseListener listener); （货车距离矩阵计算构造参数使用TruckingMatrixParam)
4. 货车路线规划新增接口字段: TruckingParam.setTruckLoad、setTrailerType、setGoodsType、setEnergyType、setGasEmissionStandard、setPassType
5. 驾车/货车路线规划返回结果Route新增字段: toll_distance、routeSearchCityList
6. 地点检索SearchParam新增接口字段: SearchParam.subTitleFormat、getCategoryCode
7. 地点检索返回结果新增POI分类码字段: category_code
8. 圆形的虚线描边: 配置描边疏密: CircleOptions.pattern(List pattern); 配置描边类型: CircleOptions.borderType(CircleBorderType borderType);

### 3.34 合规说明

#### 腾讯导航SDK合规说明

尊敬的开发者：

感谢您选择使用腾讯导航SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为 **“未明示收集使用个人信息的目的、方式和范围”** ，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯导航SDK开发、运营您的App时，应当在使用腾讯导航SDK产品/服务前向App的最终用户披露腾讯导航SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯导航SDK的相关服务，具体合规要求参见[《腾讯地图导航SDK个人信息保护规则》](https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7)。

###### 详细说明

为帮助使用Android 导航 SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《Android 导航 SDK接入使用说明文档》（以下简称“文档”），便于您使用Android 导航 SDK 过程中符合相应的合规要求。请您在接入、使用Android 导航 SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/AndroidNaviSDK/download/naviSDK](https://lbs.qq.com/mobile/AndroidNaviSDK/download/naviSDK)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅Android参考示例：

| <!--CODEINLINE-->
第三方SDK名称：Android 导航 SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：提供导航服务，帮助构建LBS应用程序

处理的个人信息类型：网络类型、设备型号、操作系统及版本、系统属性、系统设置、手机屏幕密度、尺寸、IP地址 、OAID、运营商基站信息(Cellid）、
WIFI信息（WiFi状态、WIFI参数、附近的WIFI列表、连接的WIFI）、传感器信息（重力传感器、线性加速度传感器 、陀螺仪传感器 、加速度传感器 、
磁场传感器 、光线传感器 、旋转矢量传感器、压力传感器 、方向传感器 、线性加速度传感器 、蓝牙信息、精确位置信息（GPS信息）、IP地址

实现SDK产品功能所需的权限：网络权限、网络可用性权限、存储读写权限、位置权限

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/AndroidNaviSDK/naviGuide/summary

处理方式（可选披露）：信息加密后通过HTTPS方案传输。

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/AndroidNaviSDK/naviGuide/privacy)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数TencentCarNaviManager  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/AndroidNaviSDK/naviGuide/quickIntegration)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/AndroidNaviSDK/naviGuide/driveNavi/quickStart)查看详细操作指引。
  - 指导建议  
      请您重点关注，在APP安装、运行和使用相关功能时，您应遵从国家相关法律法规、监管政策及标准的要求，收集用户个人信息或申请敏感权限，不得存在以下违规行为：  
      (1)  
      未经用户同意不得收集任何个人信息。  
      (2)  
      非服务所必需或无合理应用场景下，用户拒绝相关授权申请后，应用不得自动退出或关闭。  
      (3)  
      在用户明确拒绝权限申请后，APP不应向用户频繁弹窗或反复申请开启与当前服务场景无关的权限、影响用户正常使用，建议掌握合适时机申请敏感权限，不得影响其他功能可用。  
      (4)  
      不得未明确告知用户索取权限的目的和用途。  
      (5)  
      APP首次打开或运行中，未见使用权限对应的相关功能或服务时，不应提前向用户弹窗申请开启敏感权限。
5. Demo的使用说明  
    为了帮助您快速了解、体验SDK功能，我们向您提供SDK Demo，仅供您参考，不做为正式产品。请您理解，由于Demo运行方式与正式APP运行方式有所差异，为实现Demo正常运行以便向您提供尽可能全面的SDK功能体验，我们在Demo中引用了部分依赖库，且仅限于在Demo场景下使用。当您接入正式SDK产品时请按照SDK正式集成文档进行操作。

| <!--CODEINLINE-->
<-以下为demo场景用到的权限/信息参数/第三方SDK，不是必须的，SDK本身功能不需要>
<!-- Demo中使用了腾讯导航 sdk, 腾讯导航 sdk 还要求的以下权限 -->
<!-- 用于网络定位和辅助网络定位精度和定位更新速度 -->
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE" />

<!--/CODEINLINE--> |
| --- |

6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入Android 导航 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入Andorid 导航 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当Android 导航 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的Android 导航 SDK升级到最新版本。
  - 其他国家相关法律法规、监管政策及标准的要求。
  - [《个人信息保护法》](http://www.npc.gov.cn/npc/c30834/202108/a8c4e3672c74491a80b53a172bb753fe.shtml)
  - [《工业和信息化部关于开展信息通信服务感知提升行动的通知》](http://www.gov.cn/zhengce/zhengceku/2021-11/06/content_5649420.htm)
  - [《工业和信息化部关于开展纵深推进APP侵害用户权益专项整治行动的通知》](http://www.gov.cn/zhengce/zhengceku/2020-08/02/content_5531975.htm)
  - [《工业和信息化部关于开展APP侵害用户权益专项整治工作的通知》](http://www.gov.cn/xinwen/2019-11/07/content_5449660.htm)
  - [《App违法违规收集使用个人信息行为认定方法》](http://www.cac.gov.cn/2019-12/27/c_1578986455686625.htm)
  - [《App违法违规收集使用个人信息自评估指南》](http://pip.tc260.org.cn/jbxt/privacy/detail/20190302114600934277)
  - [《常见类型移动互联网应用程序必要个人信息范围规定》](http://www.gov.cn/zhengce/zhengceku/2021-03/23/content_5595088.htm)
  - [《GB/T 35273-2020信息安全技术个人信息安全规范》](http://c.gb688.cn/bzgk/gb/showGb?type=online&hcno=4568F276E0F8346EB0FBA097AA0CE05E)
  - [《网络安全标准实践指南—移动互联网应用程序（App）使用软件开发工具包（SDK）安全指引》](https://www.tc260.org.cn/front/postDetail.html?id=20201126161240)
  - [《网络安全标准实践指南—移动互联网应用程序（App）系统权限申请使用指南》](https://www.tc260.org.cn/front/postDetail.html?id=20200918163359)

###### 隐私政策说明

1. 确保已使用最新版本的腾讯位置服务SDK
2. 您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3. 您务必告知App用户您的App使用了腾讯导航SDK服务，如在使用APP前以文字的方式告知用户为了使用地图、导航、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯导航SDK服务。

## 4. Android轨迹SDK

> 原文：https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidSummary
> 收录页面：9 篇（按官网左侧文档树顺序）

### 4.1 概述

#### 轨迹SDK

轨迹云是一套轨迹管理服务，可应用于车辆管理、外业人员管理、设备管理追踪、位置/行程分享等场景中，可帮助开发者快速实现业务需求。
Android 轨迹SDK是一款封装轨迹云服务用于Android端开发产品，支持轨迹上报、轨迹查询等服务。

SDK名称：腾讯地图轨迹SDK

开发者：深圳市腾讯计算机系统有限公司

版本：1.2.1

主要功能：轨迹上报、轨迹查询等

个人信息处理规则：[https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a](https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a)

使用说明：[https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidGeoCreat](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidGeoCreat)

参考手册：[https://mapapi.qq.com/sdk/track/android/reference/packages.html](https://mapapi.qq.com/sdk/track/android/reference/packages.html)

合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/traceSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/traceSdkComplianceGuide)

### 4.2 使用限制

#### 使用说明

1. 轨迹SDK不支持服务创建，与轨迹云服务一样，需要在控制台-轨迹云-[我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)中创建。

#### 配额限制

在接入轨迹SDK后，需要在官网控制台-配额管理-[账户额度](https://lbs.qq.com/dev/console/quota/account)中找到 **轨迹上传（轨迹SDK）** 进行额度配置。

|  | 个人开发者 |  | 企业开发者 |  | 商业授权开发者 |  |
| --- | --- | --- | --- | --- | --- | --- |
| 接口 | 调用量上限（次/日） | 并发量上限（次/秒） | 调用量上限（次/日） | 并发量上限（次/秒） | 调用量上限（次/日） | 并发量上限（次/秒） |
| 轨迹上传（轨迹SDK） | 10,000 | 5 | 10,000 | 5 | 500,000 | 50 |

### 4.3 创建工程

#### 获取KEY

跳转查看如何[获取KEY](https://lbs.qq.com/mobile/androidMapSDK/developerGuide/getKey)

#### 创建Android Studio项目

在Android Studio中创建一个空的 Android项目。

#### 在项目中集成轨迹SDK

Android轨迹 SDK提供三种，需三选二

|  |  |
| --- | --- |
| trackx | 必须，仅提供轨迹上报和轨迹查询功能，上报轨迹需要 开发者自行采集上报 |
| trackx-support-nav-loc | 可选，需结合导航sdk，将导航sdk采集的轨迹点进行上报 |
| trackx-support-std-loc | 可选，需结合定位sdk，将定位sdk采集的轨迹点进行上报 |

1、手动集成离线aar文件
将下载好的离线aar文件传入libs中

![](https://p.qpic.cn/lbsconsole/0/83acd5eaec7d2217d728a2ad53d1d915/0)

之后在项目的buidl.gradle中集成轨迹sdk

```java
implementation(fileTree("libs"))
```

2、通过 Gradle 配置 maven 仓库集成 SDK
在项目 build.gradle 文件中添加 轨迹SDK 依赖

```java
implementation "com.google.protobuf:protobuf-javalite:3.21.12"
// 基础库，必须依赖
implementation "com.tencent.openmap:foundation:0.5.5.2da11df"

// 实际使用时只需要依赖trackx+location+trackxSupportStdLoc 或者 trackx+navi+trackxSupportNavLoc
// 轨迹sdk，必须依赖
implementation "com.tencent.map:tencent-map-trackx:1.2.1"

// std—loc 为定位源轨迹
implementation "com.tencent.map.geolocation:TencentLocationSdk-openplatform:7.5.2"
implementation "com.tencent.map:tencent-map-trackx-support-std-loc:1.2.1"

// nav-loc 为导航源轨迹
implementation "com.tencent.map:tencent-map-nav-sdk-core:6.12.1"
implementation "com.tencent.map:tencent-map-trackx-support-nav-loc:1.2.1"
```

#### 在 AndroidManifest.xml 配置key

```xml
<application>
    <meta-data
        android:name="TencentMapSDK"
        android:value="您的KEY"/>
</application>   
```

#### 在AndroidManifest.xml 声明service组件

```xml
<application>
    <service android:name="com.tencent.trackx.core.trace.TracerService" />
</application> 
```

#### 在AndroidManifest.xml 配置权限

```xml
<!-- 通过定位权限 -->
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<!-- Android Q新增权限，允许应用在后台发起定位，如应用target为Q，请添加此权限 -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
<!-- 访问网络. 某些位置信息需要从网络服务器获取 -->
<uses-permission android:name="android.permission.INTERNET" />
<!-- 访问WiFi状态. 需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />
<!-- 修改WiFi状态. 发起WiFi扫描, 需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_WIFI_STATE" />
<!-- 访问网络状态, 检测网络的可用性. 需要网络运营商相关信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<!-- 访问网络的变化, 需要某些信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE" />
<!-- 访问手机当前状态, 需要某些信息用于网络定位 -->
<uses-permission android:name="android.permission.READ_PHONE_STATE" />
<!-- 轨迹数据的缓存需要 sd 卡读写 -->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<!-- 使用wakelock权限 -->
<uses-permission android:name="android.permission.WAKE_LOCK" />
<!-- android P 以上前台服务需要这个权限 -->
<uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
```

#### 混淆

```
# 轨迹sdk混淆
-keep class com.tencent.trackx.** { *; }
```

### 4.4 隐私合规接口

在调用相关服务前需要保证用户同意隐私政策后调用setUserAgreePrivacy接口，设置同意轨迹SDK的隐私政策后才能正常使用轨迹SDK功能。

```java
TrackerXCreator.setUserAgreePrivacy(true);
```

注意：轨迹采集依赖定位SDK或导航SDK的定位能力，需要根据您选择的定位源同时设置对应SDK的隐私合规接口，否则将无法实现定位。

**定位源：**

```java
TencentLocationManager.setUserAgreePrivacy(true);
```

详细参考[定位SDK文档](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/agreePrivacy)

**导航源：**

```java
// 设置同意地图SDK隐私协议
TencentMapInitializer.setAgreePrivacy(getApplicationContext(), true);
// 开启地图SDK
TencentMapInitializer.start(getApplicationContext());

// 初始化导航SDK
NavigatorZygote.with(getApplicationContext()).init(
        NavigatorConfig.builder()
                // 设置同意导航SDK隐私协议
                .setUserAgreedPrivacy(true)
                // 设置自定义的可区分设备的ID
                .setDeviceId("develop_custom_id_123456")
                .build()
);
// 开启导航SDK
NavigatorZygote.with(getApplicationContext()).start();
```

详细参考[导航SDK文档](https://lbs.qq.com/mobile/AndroidNavigationX/guide/privacy)

### 4.5 轨迹上报

本章介绍轨迹上报的实现方式，以及相关的上报配置。

#### 初始化SDK

通过TrackerXCreator初始化SDK

**注意：** secretKey 是必须填入的，轨迹上报的KEY要在控制台-应用管理-[我的应用](https://lbs.qq.com/dev/console/application/mine)开启签名校验，将系统生成的SecretKey进行设置。

```java
TrackerX mTrackX = TrackerXCreator.instance(this).newTrackX();

mTrackX.init(
    InitConfig.newBuilder()
      .appKey("您的KEY")
      .deviceId("设备ID")
      .secretKey("SecretKey") // 在官网控制台-应用管理-我的应用中给KEY开启签名校验，系统分配的 SecretKey
      .build(), 
    new InitCallback() { 
        @Override 
        public void onInitResult(InitResult result) {
            // 初始化SDK回调
        }
    }
);
```

#### 获取轨迹采集实例

在对应服务下创建终端，包括终端id，终端名称，终端描述以及自定义字段。
轨迹sdk不提供 服务service_id 创建，需要在官网控制台-[我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)中进行创建。

```java
Tracer mTracer = mTrackX.tracer(
    TerminalOptions.newBuilder(
        "service_id",  // 服务id
        "entity_name" // 终端名称
    )
    .entityId("entity_id") // 终端id
    .entityDesc("entity_desc") // 终端描述
    .entityFields("{\"name\":\"张三\"}") // 终端自定义字段
    .build())   
```

**注意**：终端自定义字段要提前通过 [创建终端自定义字段](https://lbs.qq.com/service/tracks/tracksInterface/entity_field#2) 服务进行创建。

#### 设置轨迹源

目前支持定位轨迹TrackerXStandardLocation、导航轨迹TrackerXNavLocation以及自有轨迹TracePointSource

```java
// 定位轨迹源
mTracer.setTracePointSource(TrackerXStandardLocation.create(this))

// 导航轨迹源
mTracer.setTracePointSource(TrackerXNavLocation.create(this))

// 自有轨迹，不依赖定位或导航sdk，需要开发者自定义实现TracePointSource
mTracer.setTracePointSource(TracePointSource tracePointSource)
```

#### 设置轨迹采集配置

```java
TraceConfig traceConfig = TraceConfig.newBuilder().build();

// 轨迹采集配置
traceConfig = TraceConfig.newBuilder(traceConfig)
    .traceInterval(1) // 设置采集频率，1s
    .packInterval(60) // 设置上报频率，60s
    .maxCacheCount(1000) // 设置最大缓存条数，1000条
    .build();

mTracer.setConfig(traceConfig);
```

#### 添加轨迹采集监听

```java
mTracer.addTraceEventCallback(new TraceEventCallback() {
    @Override
    public void onEntityVerified(EntityVerifiedResult entityVerifiedResult) {
          // 设备验证结果
    }
    
    @Override
    public void onTraceDidStart() {
        // 轨迹采集开始回调
    }

    @Override
    public void onTraceDidStop() {
        // 轨迹采集结束回
    }

    @Override
    public void onTracePointPreCache(CacheTracePoint cacheTracePoint) {
        // 轨迹点入库前回调
    }

    @Override
    public void onTracePointRefluxed(RefluxResult refluxResult) {
        // 轨迹点回流结果回调
    }

    @Override
    public void onTracePointEvicted(EvictedInfo evictedInfo) {
        // 轨迹点淘汰回调
    }
}
```

#### 轨迹点自定义字段

轨迹点自定义字段需要提前通过 [轨迹自定义字段管理](https://lbs.qq.com/service/tracks/tracksInterface/trace_field)创建。
在轨迹采集监听的 onTracePointPreCache 回调中通过 CacheTracePoint 设置轨迹点自定义字段。

```java
mTracer.addTraceEventCallback(new TraceEventCallback() {
    ...

    @Override
    public void onTracePointPreCache(CacheTracePoint cacheTracePoint) {
        // 轨迹点入库前回调
       cacheTracePoint.addExtraParam("test", "测试点")
       cacheTracePoint.addExtraParam("id", 1)
    }
   ...
}
```

#### 开始采集

```java
mTracer.beginTrace()
```

#### 停止采集

```java
mTracer.endTrace(ture)
```

### 4.6 轨迹查询

本章介绍轨迹查询以及轨迹优化的实现方式。

#### 初始化SDK

通过TrackerXCreator初始化SDK

**注意：** secretKey 是必须填入的，轨迹查询的KEY要在控制台-应用管理-[我的应用](https://lbs.qq.com/dev/console/application/mine)开启签名校验，将系统生成的SecretKey进行设置。

```java
TrackerX mTrackX = TrackerXCreator.instance(this).newTrackX();

mTrackX.init(
    InitConfig.newBuilder()
      .appKey("您的KEY")
      .deviceId("设备ID") 
      .secretKey("SecretKey") // 在官网控制台-应用管理-我的应用中给KEY开启签名校验，系统分配的 SecretKey
      .build(), 
    new InitCallback() { 
        @Override 
        public void onInitResult(InitResult result) {
            // 初始化SDK回调
        }
    }
);
```

#### 轨迹查询

轨迹查询支持查询某段时间的轨迹，结束时间距离开始时间不能超过24小时。

```java
// 获取轨迹查询实例
Querier mQuerier = mTrackX.querier();

// 轨迹查询
NetRequest netRequest = mQuerier.queryTrace(
    QueryOptions.newBuilder(
        "service_id", // 服务id
        "entity_id", // 终端id
        1691685446, // 开始时间戳
        1691739446 // 结束时间戳
    ).build(), 
    new QueryCallback() {
        @Override
        public void onQueryResult(QueryResult result) {
                // 轨迹查询结果回调
        }
    }
);
```

#### 轨迹优化

因为定位会存在定位偏移以及定位失败的情况，为更好的还原行驶轨迹，轨迹查询同时提供了优化轨迹的方法，如去噪、绑路、抽稀以及路线补偿等。

优化轨迹各个功能可以通过 QueryOptions.newBuilder() 设置。

```java
QueryOptions.newBuilder()
        .mode("driving") // 优化方式，
        .optimize(1) // 是否优化轨迹，0 不优化， 1 优化
        .denoising(1) // 是否去噪，0 不去噪，1 去噪
        .snapToRoads(1) // 是否绑路，0 不绑路，1 绑路
        .supplement(1) // 是否补偿，0 不补偿，1 补偿
        .compression(1) // 抽稀，0-5个档位，0 不抽稀，1-5值越大抽稀粒度越大
        .accuracy(50) // 精度过滤，单位：米，精度大于此值时将被过滤
        .build()
```

### 4.7 服务通知

本章介绍如何为应用开启后台采集上报。

注意：需要在 AndroidMainfest.xml 中注册 service 组件。

#### 创建服务

```java
private Notification createForegroundNotification() {
    NotificationCompat.Builder builder = new NotificationCompat.Builder(this.getApplicationContext(), "tracer_service_channel");
    //通知小图标
    builder.setSmallIcon(R.mipmap.ic_launcher_round);
    //通知标题
    builder.setContentTitle("轨迹Title");
    //通知内容
    builder.setContentText("轨迹Content");
    //设置通知显示的时间
    builder.setWhen(System.currentTimeMillis());
    //设定启动的内容
    Intent activityIntent = new Intent(this, Activity.class);
    PendingIntent pendingIntent = PendingIntent.getActivity(this, 1, activityIntent, PendingIntent.FLAG_IMMUTABLE);
    builder.setContentIntent(pendingIntent);
    //设置通知优先级
    builder.setPriority(Notification.PRIORITY_HIGH);
    //设置为进行中的通知
    builder.setOngoing(true);
    //创建通知并返回
    return builder.build();
}
```

#### 开启服务

```java
// 通过轨迹采集实例开启服务，轨迹采集实例可参考 轨迹上报 文档。
mTracer.startService(createForegroundNotification);
```

#### 结束服务

```java
mTracer.stopService();
```

### 4.8 相关下载

#### 示例下载

[TencentMapTrackxDemo](https://mapapi.qq.com/sdk/trackSDK/demo/android/TencentMapTrackxDemo.zip)

#### 资源下载

#### TencentMapSDK_Trackx_v1.2.2

2025-05-22

- [Android_TencentMapSDK_Trackx_v1.2.2](https://mapapi.qq.com/sdk/trackSDK/android/TencentMapSDK_Trackx_v1.2.2.zip)

##### 修复

- 修复了一些已知问题

#### TencentMapSDK_Trackx_v1.2.1

2024-02-28

- [Android_TencentMapSDK_Trackx_v1.2.1](https://mapapi.qq.com/sdk/trackSDK/android/TencentMapSDK_Trackx_v1.2.1.zip)

##### 修复

- 修复了一些已知问题

#### TencentMapSDK_Trackx_v1.2.0

2024-01-12

- [Android_TencentMapSDK_Trackx_v1.2.0](https://mapapi.qq.com/sdk/trackSDK/android/TencentMapSDK_Trackx_v1.2.0.zip)

#### TencentMapSDK_Trackx_v1.1.6

2023-11-08

- [Android_TencentMapSDK_Trackx_v1.1.6](https://mapapi.qq.com/sdk/trackSDK/android/TencentMapSDK_Trackx_v1.1.6.zip)

### 4.9 合规说明

#### Android轨迹SDK合规说明

尊敬的开发者：

感谢您选择使用腾讯地图轨迹SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为“未明示收集使用个人信息的目的、方式和范围”，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯地图轨迹SDK开发、运营您的App时，应当在使用地图轨迹SDK产品/服务前向App的最终用户披露腾讯地图轨迹SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯定位SDK的相关服务，具体合规要求参见[《腾讯地图轨迹SDK个人信息保护规则》](https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a)。

##### 详细说明

为帮助使用Android 轨迹 SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《Android 轨迹 SDK接入使用说明文档》（以下简称“文档”），便于您使用Android 轨迹 SDK 过程中符合相应的合规要求。请您在接入、使用Android 轨迹 SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/androidTrackSDK/androidGeoDownload](https://lbs.qq.com/mobile/androidTrackSDK/androidGeoDownload)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅Android参考示例：

| <!--CODEINLINE-->
第三方SDK名称：Android 轨迹 SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：用户使用轨迹功能时提供轨迹上报，以及轨迹查询等功能

处理的个人信息类型：网络类型、设备信息、操作系统及版本、IP地址、OAID、SSID、应用当前正在运行的进程名、SD卡文件内容相关信息等

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidSummary

处理方式（可选披露）：1、采用SSL协议加密及HTTPS传输加密技术保障安全；2、采取加密、去标识化等安全措施脱敏处理

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/agreePrivacy)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数 TrackerXCreator.instance(this).newTrackX()  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/uploadTrack#4)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/uploadTrack)查看详细操作指引。
  - 指导建议  
      请您重点关注，在APP安装、运行和使用相关功能时，您应遵从国家相关法律法规、监管政策及标准的要求，收集用户个人信息或申请敏感权限，不得存在以下违规行为：  
      (1)  
      未经用户同意不得收集任何个人信息。  
      (2)  
      非服务所必需或无合理应用场景下，用户拒绝相关授权申请后，应用不得自动退出或关闭。  
      (3)  
      在用户明确拒绝权限申请后，APP不应向用户频繁弹窗或反复申请开启与当前服务场景无关的权限、影响用户正常使用，建议掌握合适时机申请敏感权限，不得影响其他功能可用。  
      (4)  
      不得未明确告知用户索取权限的目的和用途。  
      (5)  
      APP首次打开或运行中，未见使用权限对应的相关功能或服务时，不应提前向用户弹窗申请开启敏感权限。
5. Demo的使用说明  
    为了帮助您快速了解、体验SDK功能，我们向您提供SDK Demo，仅供您参考，不做为正式产品。请您理解，由于Demo运行方式与正式APP运行方式有所差异，为实现Demo正常运行以便向您提供尽可能全面的SDK功能体验，我们在Demo中引用了部分依赖库，且仅限于在Demo场景下使用。当您接入正式SDK产品时请按照SDK正式集成文档进行操作。

| <!--CODEINLINE-->
<!--以下为demo场景用到的权限/信息参数/第三方SDK，不是必须的，SDK本身功能不需要>

<!-- 通过GPS得到精确位置 -->
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
<!-- 通过网络得到粗略位置 -->
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
<!-- 访问网络，某些位置信息需要从网络服务器获取 -->
<uses-permission android:name="android.permission.INTERNET"/>
<!-- 访问WiFi状态，需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_WIFI_STATE"/>
<!-- 修改WiFi状态，发起WiFi扫描, 需要WiFi信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_WIFI_STATE"/>
<!-- 访问网络状态, 检测网络的可用性，需要网络运营商相关信息用于网络定位 -->
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE"/>
<!-- 访问网络的变化, 需要某些信息用于网络定位 -->
<uses-permission android:name="android.permission.CHANGE_NETWORK_STATE"/>
<!-- 蓝牙扫描权限 -->
<uses-permission android:name="android.permission.BLUETOOTH"/>
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN"/>
<!-- 后台定位权限 -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION"/>
<!-- A-GPS辅助定位权限，方便GPS快速准确定位 -->
<uses-permission android:name="android.permission.ACCESS_LOCATION_EXTRA_COMMANDS"/>

<!--/CODEINLINE--> |
| --- |

6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入Android 定位 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入Andorid 定位 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当Android 定位 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的Android 定位 SDK升级到最新版本。
  - 其他国家相关法律法规、监管政策及标准的要求。
  - [《个人信息保护法》](http://www.npc.gov.cn/npc/c30834/202108/a8c4e3672c74491a80b53a172bb753fe.shtml)
  - [《工业和信息化部关于开展信息通信服务感知提升行动的通知》](http://www.gov.cn/zhengce/zhengceku/2021-11/06/content_5649420.htm)
  - [《工业和信息化部关于开展纵深推进APP侵害用户权益专项整治行动的通知》](http://www.gov.cn/zhengce/zhengceku/2020-08/02/content_5531975.htm)
  - [《工业和信息化部关于开展APP侵害用户权益专项整治工作的通知》](http://www.gov.cn/xinwen/2019-11/07/content_5449660.htm)
  - [《App违法违规收集使用个人信息行为认定方法》](http://www.cac.gov.cn/2019-12/27/c_1578986455686625.htm)
  - [《App违法违规收集使用个人信息自评估指南》](http://pip.tc260.org.cn/jbxt/privacy/detail/20190302114600934277)
  - [《常见类型移动互联网应用程序必要个人信息范围规定》](http://www.gov.cn/zhengce/zhengceku/2021-03/23/content_5595088.htm)
  - [《GB/T 35273-2020信息安全技术个人信息安全规范》](http://c.gb688.cn/bzgk/gb/showGb?type=online&hcno=4568F276E0F8346EB0FBA097AA0CE05E)
  - [《网络安全标准实践指南—移动互联网应用程序（App）使用软件开发工具包（SDK）安全指引》](https://www.tc260.org.cn/front/postDetail.html?id=20201126161240)
  - [《网络安全标准实践指南—移动互联网应用程序（App）系统权限申请使用指南》](https://www.tc260.org.cn/front/postDetail.html?id=20200918163359)

##### 隐私政策说明

1. 确保已使用最新版本的腾讯位置服务SDK。
2. 您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3. 您务必告知App用户您的App使用了腾讯轨迹SDK服务，如在使用APP前以文字的方式告知用户为了、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯轨迹SDK服务。
5. 定位SDK本身存在多种定位途径，由于授权提醒和开关打开提醒涉及用户交互，交互的一致性对APP非常重要，所以SDK内部不会监听手机位置服务开关状态和APP权限。
6. 可能在部分机型和场景下，虽然没有权限或者开关关闭仍然能拿到位置的情况，请开发者自行监听开关状态和位置权限来合理调用定位组件，如果由此引发的用户隐私争议，腾讯不承担任何法律责任。
7. 当开发者在其应用或产品中集成了腾讯定位产品时，我们将获取Wi-Fi状态信息、定位信息、终端设备唯一标识符，以便给开发者返回终端用户的位置信息并向终端用户提供定位服务。

## 5. RTK服务鉴权SDK

> 原文：https://lbs.qq.com/mobile/rtkLocationSDK/rtkLog
> 收录页面：8 篇（按官网左侧文档树顺序）

### 5.1 版本变更历史

| 版本 | 时间 | 内容 |
| --- | --- | --- |
| 1.0 | 20230731 | 初始版本 |
| 1.1 | 20230804 | 增加Android版本 |
| 1.2 | 20230913 | 增加隐私合规接口 |

### 5.2 概述

#### 关于 RTK鉴权 SDK

腾讯RTK鉴权SDK是一套基于Android 4.4及以上版本设备和Linux系统的应用程序接口。通过该接口与腾讯网络RTK帐号，您可以轻松使用腾讯网络RTK，获取高精度的差分改正数，为高精度GNSS定位提供必不可少的改正数据。
SDK名称：RTK鉴权SDK
开发者：深圳市腾讯计算机系统有限公司
版本：1.2
主要功能：为用户提供接入腾讯网络RTK服务的接口
个人信息处理规则：[https://privacy.qq.com/document/preview/405bbb7bd2824aec8c3d55aa384251f6](https://privacy.qq.com/document/preview/405bbb7bd2824aec8c3d55aa384251f6)
合规指南：[https://lbs.qq.com/mobile/rtkLocationSDK/rtkCompliance](https://lbs.qq.com/mobile/rtkLocationSDK/rtkCompliance)

#### 文档适用的对象

RTK鉴权SDK是提供给具有一定Android或者Linux编程经验的开发者使用。此外，开发者还应该 GNSS定位和数据有所了解。在使用RTK鉴权SDK中遇到任何问题，都可以及时向我们反馈。

#### SDK功能描述

RTK定位是目前常用的GNSS高精度定位方式之一，其实现不仅依赖终端定位算法，还需要基准站的原始观测数据用于差分定位。该部分的基准站数据来自于网络RTK服务，腾讯位置面向不同行业和终端设备，提供了不同方式接入腾讯网络RTK服务，帮助终端实现高精度差分定位。根据终端是否已集成Ntrip协议，可分为两类方式。

第一类Ntrip账号接入，该类方式需要定位终端支持标准的Ntrip协议，只需要获取腾讯网络RTK账号，即可进行终端RTK定位，无需额外的集成工作。

第二类Ntrip SDK接入，该类方式适合各类硬件开发商，通过适配腾讯位置提供的Ntrip SDK，可获得网络RTK服务，集成方式扩展性和安全性都更好，但是需要根据硬件平台的不同，适配SDK。

本文档主要说明第二类接入方式，目前支持Android、Linux和Windows环境，其他操作环境如嵌入式环境，可能需要额外的适配工作，请联系我们获取。

#### 接入流程与参数配置

##### 接入流程

用户通过移植腾讯NTRIP SDK库文件，调用封装好的API接口，传入正确NTRIP账号配置，上报自身概略GGA位置信息，即可接入腾讯网络RTK服务，获取到差分数据。主要流程如下图：

![](https://p.qpic.cn/lbsconsole/0/4e9d52daebdaa0cbb29f85c6e64bbd78/0)

##### 参数配置

该部分主要是对Ntrip账号进行配置，部分配置项如端口、挂载点需要根据使用需求进行配置，配置项的详细信息也可参考腾讯位置服务官网：[https://lbs.qq.com/rtk/](https://lbs.qq.com/rtk/)

| 参数名称 | 说明 |
| --- | --- |
| hostname | 网络RTK域名，[默认为cors.tencent.com](http://xn--cors-uh5fx663agd2a.tencent.com) |
| port | 接入端口，默认使用8002和一般地图底图框架一致 |
| mountPoint | 接入挂载点，可根据终端支持的卫星系统进行配置 |
| brdint | RTCM播发间隔，默认使用1s |
| username | 网络RTK账号 |
| password | 网络RTK密码 |
| device_id | 设备ID，需保持设备ID唯一 |
| device_type | 设备类型 |

端口配置说明:

![](https://p.qpic.cn/lbsconsole/0/8d1979da914439839e6c93f040f8fcd4/0)

挂载点配置说明：

![](https://p.qpic.cn/lbsconsole/0/36c4637a46c7661f2def580cbb315ce6/0)

### 5.3 SDK API接口

#### tx_ntrip_setUserAgreePrivacy

**功能描述**：设置是否同意用户隐私协议，正常使用Ntrip，需要同意用户隐私协议

**函数定义**：void tx_ntrip_setUserAgreePrivacy(int isAgree)

**函数参数**：是否同意用户隐私协议，0为不同意，1为同意

**返回值**：无

#### tx_ntrip_start

**功能描述**：传入Ntrip配置参数和RTCM回调函数，启动腾讯Ntrip

**函数定义**：int tx_ntrip_start(tx_ntrip_config* ntrip_settings,tx_ntrip_rtcm_callback rtcm_callback)

**函数参数**：Ntrip配置参数结构体，RTCM回调函数

**返回值**：1：OK，其他：FAIL

**tx_ntrip_config 结构体定义**：

| 参数编号 | 数据格式 | 成员名称 | 参数描述（Units） |
| --- | --- | --- | --- |
| 1 | char | hostname[128] | Ntrip 服务域名 |
| 2 | int | port | Ntrip接入端口 |
| 3 | char | moutPoint | Ntrip接入挂载点 |
| 4 | int | brdint | Ntrip播发间隔 |
| 5 | char | username[32] | Ntrip账号 |
| 6 | char | password[32] | Ntrip密码 |
| 7 | char | device_id[128] | 设备ID |
| 8 | char | device_type[128] | 设备类型 |

**tx_ntrip_rtcm_callback回调函数定义**：typedef void (*tx_ntrip_rtcm_callback)(const char *buff, int len);

#### tx_ntrip_stop

**功能描述**：停止腾讯Ntrip

**函数定义**：int tx_ntrip_stop()

**函数参数**：无

**返回值**：1：OK，其他：FAIL

#### tx_ntrip_send_nmea

**功能描述**：更新NMEA消息到腾讯NTRIP

**函数定义**：int tx_ntrip_send_nmea(const char* nmea);

**函数参数**：nmea字符串

**返回值**：1：OK，其他：FAIL

#### tx_ntrip_start_log

**功能描述**：开启NTRIP日志记录

**函数定义**： int tx_ntrip_start_log(TX_NTRIP_LOG_LEVEL level, tx_ntrip_log_callback log_callback);

**函数参数**：日志记录级别，日志回调函数

**返回值**：1：OK，其他：FAIL

**TX_NTRIP_LOG_LEVEL定义**：

| 枚举值 | 字段说明 |
| --- | --- |
| 0: TX_NTRIP_LOG_DEBUG | 日志级别为debug |
| 1: TX_NTRIP_LOG_INFO | 日志级别为info |
| 2: TX_NTRIP_LOG_WARN | 日志级别为warning |
| 3: TX_NTRIP_LOG_ERROR | 日志级别为error |
| 4: TX_NTRIP_LOG_NONE | 不输出日志 |

#### tx_ntrip_stop_log

**功能描述**：停止NTRIP日志记录

**函数定义**： int tx_ntrip_stop_log();

**函数参数**：无

**返回值**：1：OK，其他：FAIL

#### tx_ntrip_get_version

**功能描述**：获取NTRIP SDK 版本号

**函数定义**： void tx_ntrip_get_version(char* version);

**函数参数**：接收NtripSDK版本号字符串

**返回值**：无

### 5.4 Android 平台API接口

Android提供TencentNtripSettings类用于配置NTRIP，两个Listener接口用于处理RTCM数据和日志，TencentNtripManager类用于管理Ntrip接入的所有操作。

#### TencentNtripSettings

| 类型 | 方法名 | 说明 |
| --- | --- | --- |
| TencentNtripSettings | setDeviceId(String deviceId) | 设置设备device ID |
| TencentNtripSettings | setDeviceType(String deviceType) | 设置设备类型 |
| TencentNtripSettings | setHostName(String hostname) | 设置差分服务域名 |
| TencentNtripSettings | setInterval(int interval) | 设置播发间隔 |
| TencentNtripSettings | setMountPoint(String mountPoint) | 设置挂载点 |
| TencentNtripSettings | setPassword(String password) | 设置密码 |
| TencentNtripSettings | setUserName(String username) | 设置用户名 |
| TencentNtripSettings | setPort(int port) | 设置端口 |
| String | getDeviceId() | 获取设备ID |
| String | getDeviceType() | 获取设备类型 |
| String | getHostName() | 获取差分服务域名 |
| int | getInterval() | 获取播发间隔 |
| String | getMountPoint() | 获取挂载点 |
| String | getPassword() | 获取密码 |
| String | getUserName() | 获取用户名 |
| int | getPort() | 获取端口 |

#### TencentNtripManager

| 类型 | 方法名 | 说明 |
| --- | --- | --- |
| static TencentNtripManager | getInstance(Context context) | 获取TencentNtripManager实例 |
| void | setUserAgreePrivacy(boolean isAgree) | 设置用户是否同意隐私协议，需要用户同意后才能正常使用相关功能 |
| String | getVersion | 获取版本号 |
| void | addNtripLogListener(TencentNtripLogListener listener) | 增加Ntrip Log监听 |
| void | addRtcmListener(TencentRtcmListener listener) | 增加RTCM数据监听 |
| void | removeNtripLogListener(TencentNtripLogListener listener) | 移除Ntrip Log监听 |
| void | removeRtcmListener(TencentRtcmListener listener) | 移除RTCM数据监听 |
| int | startNtrip(TencentNtripSettings settings) | 开启NTRIP，相关配置可参考之前的描述 |
| int | sendNmea(String nmea) | 发送GGA信息 |
| void | startLog(int level) | 开启日志记录，<br>level=0,日志级别为Debug；<br>level=1,日志级别为Info；<br>level=2,日志级别为Warn；<br>level=3,日志级别为Error；<br>level=4,日志级别为None |
| void | stopNtrip() | 停止NTRIP |
| void | stopLog() | 停止日志记录 |

#### TencentRtcmListener

| 类型 | 方法名 | 说明 |
| --- | --- | --- |
| void | onRtcmCallback(byte[] rtcm) | Rtcm数据回调 |

#### TencentNtripLogListener

| 类型 | 方法名 | 说明 |
| --- | --- | --- |
| void | onNtripLogListener(char[] log) | 日志数据回调 |

### 5.5 Linux 平台SDK 集成示例

#### SDK 目录结构

![](https://p.qpic.cn/lbsconsole/0/e58c3c6d93f144bfdb3132764c7df96c/0)

用户在自己工程中导入txntrip_interface头文件，默认提供x86_64架构的库文件，如果需要其他Linux的架构可联系我们获取。使用方法可以参考代码示例 ，搭建自己的应用，值得注意的是需要同意用户隐私协议后，才能正常使用功能。

#### 代码示例

```c++
#include <stdio.h>
#include <unistd.h>
#include "txntrip/txntrip_interface.h"

void init_config(tx_ntrip_config* p_ntrip_config);
void start_rtcm_test();
static void rtcm_callback(const char *buff, int len)
{
 printf("CALLBACK [rtcm] recv, len:%d\n",len);
 }

int main()
{
 // 测试获取rover_rtcm
  start_rtcm_test();

 while (1) {
 sleep(1);
 }
 return 0;
 }

// ntrip rtcm 测试
void start_rtcm_test() {
//设置用户隐私权限
tx_ntrip_setUserAgreePrivacy(1)；
// 启动日志模块
tx_ntrip_start_log(TX_NTRIP_LOG_DEBUG, log_callback);
tx_ntrip_config ntrip_config;
// 初始化ntrip配置
init_config(&ntrip_config);
tx_ntrip_start(&ntrip_config, rtcm_callback);
char str_buf[256] = {0};
// 传入gga
sprintf(str_buf,"$GNGGA,030529.00,3025.86189669,N,11417.18133192,E,1,29,0.61,29.7846,M,-14.2709,M,,*52\r\n");

tx_ntrip_send_nmea(str_buf);
sleep(20);
tx_ntrip_stop();
tx_ntrip_stop_log();
}

 // 初始化config参数，以下均为必填项
void init_config(tx_ntrip_config* p_ntrip_config)
{
sprintf(p_ntrip_config->hostName, "cors.tencent.com"); // 请求域名
p_ntrip_config->port = 8002; // 请求端口
p_ntrip_config->brdint = 1; // rtcm播发间隔
sprintf(p_ntrip_config->mountPoint, "RTCM32_GRECJ2"); // 挂载点
sprintf(p_ntrip_config->userName, "*****"); // 用户名
sprintf(p_ntrip_config->password, "*****"); // 密码
sprintf(p_ntrip_config->device_id, "*****"); // 设备id
sprintf(p_ntrip_config->device_type, "*****"); // 设备类型
}
```

### 5.6 Android 平台SDK集成示例

#### 构建工程

**（1）将aar包放入libs依赖中，配置gradle**

![](https://p.qpic.cn/lbsconsole/0/cb52fff1ffef6f82e65fe6a396864af9/0)

在 build.gradle 文件的 dependencies 中增加配置

```python
implementation fileTree(includes: ['*.jar','*.aar'],dir:'libs')
```

**(2) 代码混淆配置**

如果需要混淆您的工程，请在module里找到proguard-rules.pro文件，添加如下混淆脚本：

```c++
-keepattributes *Annotation*
-keepclasseswithmembernames class * {
    native <methods>;
}
-keep class c.t.**{*;}
# sdk api
-keep class com.tencent.map.ntrip.**{*;}
-keep class com.tencent.map.ntrip.impl.Ntirp_JNI {*;}
-dontwarn  c.t.**
```

**（3）权限配置**

差分服务请求需要开启网络请求权限

```html
<!-- 访问网络，某些位置信息需要从网络服务器获取 -->
<uses-permission android:name="android.permission.INTERNET"/>
```

#### 代码示例

**（1）设置用户隐私接口，获取TencentNtripManager 实例**

```python
TencentNtripManager ntrip=TencentNtripManager.getInstance(getApplicationContext());
ntrip.setUserAgreePrivacy(true);//用户协议设置为同意后，才能正常使用
```

**（2）配置Ntrip参数**

```c++
TencentNtripSettings settings = new TencentNtripSettings();
settings.setHostName("cors.tencent.com").setPort(8002).setMountPoint("****")
.setUserName("****").setPassword("****")
.setDeviceId("****").setDeviceType("****")
.setInterval(1);
```

其中缺省的部分需要用户根据账号和实际使用要求进行配置，参数说明可以参考概述中的参数配置。其中对于当前账号，每台设备的DeviceId需要配置唯一，不能重复。DeviceType根据实际设备类型进行配置，例如手机配置为Phone等。

**（3）注册监听**

用户可通过实现RTCM和NTRIP Log的监听，来对接收的差分数据进行处理，并对产生的日志进行分析。

```c++
public class rtcmlistener implements TencentRtcmListener{
    @Override
    public void onRtcmCallback(byte[] rtcm){
        // do your work
    }
}
public class ntripLoglistener implements TencentNtripLogListener{
    @Override
    public void onNtripLogListener(char[] log){
       // do your work
    }
}
ntrip.addRtcmListener(new rtcmlistener());
ntrip.addNtripLogListener(new ntripLoglistener());
```

**（4）启动日志和NTRIP**

日志级别和Ntrip配置参考上面的描述。

```c++
ntrip.startLog(1);
ntrip.startNtrip(settings);
```

**（5）发送GGA**

用户根据自身位置，调用接口发送GGA信息。该示例只发送了一次GGA信息，常规情况下GGA信息需要定频发送。

```c++
ntrip.sendNmea("$GNGGA,084800.00,2425.66614388,N,10925.04991572,E,4,28,0.3,100.814,M,0.000,M,1.0,3350*67\r\n");
```

**（6）停止日志和NTRIP**

```c++
ntrip.stopLog();
ntrip.stopNtrip();
```

### 5.7 下载

#### 资源下载

- [tx_ntrip_sdk_2b52548_Android](https://mapapi.qq.com/sdk/rtkSDK/tx_ntrip_sdk_2b52548_Android.zip)  
- [tx_ntrip_sdk_2b52548_Linux](https://mapapi.qq.com/sdk/rtkSDK/tx_ntrip_sdk_2b52548_Linux.zip)

### 5.8 合规说明

尊敬的开发者：

感谢您选择使用腾讯RTK鉴权SDK产品及服务。
根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为“未明示收集使用个人信息的目的、方式和范围”，从而可能违反《网络安全法》。
为充分落实法律与监管部门的要求，在使用腾讯RTK鉴权SDK开发、运营您的App时，应当在使用腾讯RTK鉴权SDK产品/服务前向App的最终用户披露腾讯RTK鉴权SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯RTK鉴权SDK的相关服务。本SDK仅收集必须的个人信息，不存在可选的个人信息选项，且仅有基本业务功能，无扩展业务功能。具体合规要求参见[《腾讯RTK鉴权SDK个人信息保护规则》](https://privacy.qq.com/document/preview/405bbb7bd2824aec8c3d55aa384251f6)

#### 详细说明

为帮助使用腾讯RTK鉴权SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司 （以下简称"我们"）特制定《腾讯RTK鉴权SDK接入使用说明文档》（以下简称“文档”），便于您使用腾讯RTK鉴权SDK过程中符合相应的合规要求。请您在接入、使用腾讯RTK鉴权SDK前，充分阅读和了解本文档内容。

##### 1.接入/升级至满足监管新规的最新SDK版本

- a.我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
- b.SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/rtkLocationSDK/rtkDownload](https://lbs.qq.com/mobile/rtkLocationSDK/rtkDownload)

##### 2.APP隐私政策中应披露第三方SDK相关情况

- a.请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
- b.我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
- c.仅Android参考示例：

```
第三方SDK名称：腾讯RTK鉴权SDK
第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司   
使用目的及功能场景：为使用腾讯网络RTK账号的用户提供差分改正数据    
处理的个人信息类型：精确位置信息（GPS信息）
实现SDK产品功能所需的权限：位置权限（必选）、网络权限（必选）
第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/405bbb7bd2824aec8c3d55aa384251f6
第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/rtkLocationSDK/rtkLog  
处理方式（可选披露）：信息加密后通过HTTPS方案传输。 
```

##### 3.获得用户同意后再初始化SDK

为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。

- a.第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
- b.第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。

请您重点关注，在APP安装、运行和使用相关功能时，您应遵从国家相关法律法规、监管政策及标准的要求，收集用户个人信息或申请敏感权限，不得存在以下违规行为：
(1) 未经用户同意不得收集任何个人信息。
(2) 非服务所必需或无合理应用场景下，用户拒绝相关授权申请后，应用不得自动退出或关闭。
(3) 在用户明确拒绝权限申请后，APP不应向用户频繁弹窗或反复申请开启与当前服务场景无关的权限、影响用户正常使用，建议掌握合适时机申请敏感权限，不得影响其他功能可用。
(4) 不得未明确告知用户索取权限的目的和用途。
(5) APP首次打开或运行中，未见使用权限对应的相关功能或服务时，不应提前向用户弹窗申请开启敏感权限。

#### 6.联系方式

我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:
1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [https://lbs.qq.com/dev/console/ticket/categories](https://lbs.qq.com/dev/console/ticket/categories) 与我们联系
2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054
我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。

#### 7.注意事项

##### 1.您接入腾讯RTK鉴权SDK前的合规自查

为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入腾讯RTK鉴权SDK前进行合规自查。

- a.请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
- b.请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
- c.当腾讯RTK鉴权SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的腾讯RTK鉴权SDK升级到最新版本。
- d.其他国家相关法律法规、监管政策及标准的要求。

##### 2.以下合规文件供开发者参考

- e.[《个人信息保护法》](http://www.npc.gov.cn/npc/c30834/202108/a8c4e3672c74491a80b53a172bb753fe.shtml)
- f.[《工业和信息化部关于开展信息通信服务感知提升行动的通知》](http://www.gov.cn/zhengce/zhengceku/2021-11/06/content_5649420.htm)
- g.[《工业和信息化部关于开展纵深推进APP侵害用户权益专项整治行动的通知》](http://www.gov.cn/zhengce/zhengceku/2020-08/02/content_5531975.htm)
- h.[《工业和信息化部关于开展APP侵害用户权益专项整治工作的通知》](http://www.gov.cn/xinwen/2019-11/07/content_5449660.htm)
- i.[《App违法违规收集使用个人信息行为认定方法》](http://www.cac.gov.cn/2019-12/27/c_1578986455686625.htm)
- j.[《App违法违规收集使用个人信息自评估指南》](http://pip.tc260.org.cn/jbxt/privacy/detail/20190302114600934277)
- k.[《常见类型移动互联网应用程序必要个人信息范围规定》](http://www.gov.cn/zhengce/zhengceku/2021-03/23/content_5595088.htm)
- l.[《GB/T 35273-2020信息安全技术个人信息安全规范》](http://c.gb688.cn/bzgk/gb/showGb?type=online&hcno=4568F276E0F8346EB0FBA097AA0CE05E)
- m.[《网络安全标准实践指南—移动互联网应用程序（App）使用软件开发工具包（SDK）安全指引》](https://www.tc260.org.cn/front/postDetail.html?id=20201126161240)
- n.[《网络安全标准实践指南—移动互联网应用程序（App）系统权限申请使用指南》](https://www.tc260.org.cn/front/postDetail.html?id=20200918163359)

#### 隐私政策说明

1.确保已使用最新版本的腾讯RTK鉴权SDK。
2.您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3.您务必告知App用户您的App使用了腾讯RTK鉴权SDK服务，如在使用APP前以文字的方式告知用户为了地图、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯RTK鉴权SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4.您务必确保App用户点击同意《隐私政策》之后，再调用腾讯RTK鉴权SDK服务。
