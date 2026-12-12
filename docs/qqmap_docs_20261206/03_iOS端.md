# 腾讯位置服务 · iOS端

> 来源：https://lbs.qq.com/docs-square ｜ 分类产品数：4 ｜ 抓取时间：2026-12-06

## 目录

- [1. iOS地图SDK](#1-ios地图sdk)
  - [1.1 概述](#11-概述)
  - [1.2 基础知识](#12-基础知识)
  - [1.3 自动部署](#13-自动部署)
  - [1.4 手动配置](#14-手动配置)
  - [1.5 开发者注意事项](#15-开发者注意事项)
  - [1.6 隐私合规接口](#16-隐私合规接口)
  - [1.7 显示基础地图](#17-显示基础地图)
  - [1.8 设置地图类型](#18-设置地图类型)
  - [1.9 室内地图](#19-室内地图)
  - [1.10 个性化地图](#110-个性化地图)
  - [1.11 显示建筑物](#111-显示建筑物)
  - [1.12 离线地图](#112-离线地图)
  - [1.13 基础控件设置](#113-基础控件设置)
  - [1.14 地图视野控制](#114-地图视野控制)
  - [1.15 视野范围设置](#115-视野范围设置)
  - [1.16 限制显示区域](#116-限制显示区域)
  - [1.17 绘制点标记](#117-绘制点标记)
  - [1.18 绘制线](#118-绘制线)
  - [1.19 绘制弧线](#119-绘制弧线)
  - [1.20 绘制面](#120-绘制面)
  - [1.21 自定义瓦片图层](#121-自定义瓦片图层)
  - [1.22 瓦片热力图](#122-瓦片热力图)
  - [1.23 GroundOverlay](#123-groundoverlay)
  - [1.24 元素压盖顺序介绍](#124-元素压盖顺序介绍)
  - [1.25 个性化图层](#125-个性化图层)
  - [1.26 OpenGL绘制](#126-opengl绘制)
  - [1.27 AOI图层](#127-aoi图层)
  - [1.28 矢量热力图](#128-矢量热力图)
  - [1.29 蜂窝热力图](#129-蜂窝热力图)
  - [1.30 迁徙图](#130-迁徙图)
  - [1.31 轨迹图](#131-轨迹图)
  - [1.32 散点图](#132-散点图)
  - [1.33 三维模型](#133-三维模型)
  - [1.34 检索功能概述及接入](#134-检索功能概述及接入)
  - [1.35 地点搜索](#135-地点搜索)
  - [1.36 关键词输入提示](#136-关键词输入提示)
  - [1.37 行政区划](#137-行政区划)
  - [1.38 地址解析](#138-地址解析)
  - [1.39 逆地址解析](#139-逆地址解析)
  - [1.40 路线规划](#140-路线规划)
  - [1.41 距离矩阵计算](#141-距离矩阵计算)
  - [1.42 基础手势](#142-基础手势)
  - [1.43 手势回调](#143-手势回调)
  - [1.44 自定义手势](#144-自定义手势)
  - [1.45 地图组件接入指南](#145-地图组件接入指南)
  - [1.46 点聚合](#146-点聚合)
  - [1.47 小车平滑移动组件](#147-小车平滑移动组件)
  - [1.48 定位](#148-定位)
  - [1.49 地图截屏](#149-地图截屏)
  - [1.50 距离计算](#150-距离计算)
  - [1.51 坐标转换](#151-坐标转换)
  - [1.52 多边形面积计算](#152-多边形面积计算)
  - [1.53 点是否在overlay内](#153-点是否在overlay内)
  - [1.54 判断线是否被点击](#154-判断线是否被点击)
  - [1.55 参考手册](#155-参考手册)
  - [1.56 3D版地图SDK](#156-3d版地图sdk)
  - [1.57 合规说明](#157-合规说明)
- [2. iOS定位SDK](#2-ios定位sdk)
  - [2.1 概述](#21-概述)
  - [2.2 工程配置](#22-工程配置)
  - [2.3 快速接入](#23-快速接入)
  - [2.4 隐私合规接口](#24-隐私合规接口)
  - [2.5 连续定位](#25-连续定位)
  - [2.6 单次定位](#26-单次定位)
  - [2.7 地理围栏](#27-地理围栏)
  - [2.8 步骑行惯导](#28-步骑行惯导)
  - [2.9 辅助功能](#29-辅助功能)
  - [2.10 适配文档](#210-适配文档)
  - [2.11 下载](#211-下载)
  - [2.12 合规说明](#212-合规说明)
- [3. iOS导航SDK](#3-ios导航sdk)
  - [3.1 概述](#31-概述)
  - [3.2 获取Key及相关权限](#32-获取key及相关权限)
  - [3.3 快速集成](#33-快速集成)
  - [3.4 快速开始](#34-快速开始)
  - [3.5 驾车路径规划](#35-驾车路径规划)
  - [3.6 实时导航数据和事件回调](#36-实时导航数据和事件回调)
  - [3.7 导航语音播报](#37-导航语音播报)
  - [3.8 导航中重新算路](#38-导航中重新算路)
  - [3.9 定位管理](#39-定位管理)
  - [3.10 导航视图UI组件自定义](#310-导航视图ui组件自定义)
  - [3.11 驾车导航控制](#311-驾车导航控制)
  - [3.12 导航地图控制项](#312-导航地图控制项)
  - [3.13 导航地图个性化](#313-导航地图个性化)
  - [3.14 路口放大图以及车道线](#314-路口放大图以及车道线)
  - [3.15 伴随路线](#315-伴随路线)
  - [3.16 摩托车导航路径规划](#316-摩托车导航路径规划)
  - [3.17 货车路径规划](#317-货车路径规划)
  - [3.18 快速开始](#318-快速开始)
  - [3.19 步行路径规划](#319-步行路径规划)
  - [3.20 导航控制与事件回调](#320-导航控制与事件回调)
  - [3.21 快速开始](#321-快速开始)
  - [3.22 骑行路径规划](#322-骑行路径规划)
  - [3.23 导航控制与事件回调](#323-导航控制与事件回调)
  - [3.24 隐私合规接口](#324-隐私合规接口)
  - [3.25 参考手册](#325-参考手册)
  - [3.26 导航SDK](#326-导航sdk)
  - [3.27 合规说明](#327-合规说明)
- [4. iOS轨迹SDK](#4-ios轨迹sdk)
  - [4.1 概述](#41-概述)
  - [4.2 使用限制](#42-使用限制)
  - [4.3 创建工程](#43-创建工程)
  - [4.4 隐私合规接口](#44-隐私合规接口)
  - [4.5 轨迹上报](#45-轨迹上报)
  - [4.6 轨迹查询](#46-轨迹查询)
  - [4.7 相关下载](#47-相关下载)
  - [4.8 合规说明](#48-合规说明)

## 1. iOS地图SDK

> 原文：https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/summary
> 收录页面：57 篇（按官网左侧文档树顺序）

### 1.1 概述

最后更新时间:2026-10-08

---

#### 3D地图SDK

地图效果炫，支持旋转，3D楼块，提供更多实用接口如热力图、路况等。

适用于对地图强依赖场景，如导航、打车、代驾等。也可用于可穿戴设备。

SDK名称：腾讯地图地图SDK

开发者：深圳市腾讯计算机系统有限公司

版本：6.15.2

主要功能：基础地图、地图视野、地图控件、覆盖物、数据可视化、定位、检索、地图事件、组件等

个人信息处理规则：[https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40](https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40)

使用说明：[https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introAuto](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introAuto)

参考手册：[https://mapapi.qq.com/sdk/map/iOS/doc/index.html](https://mapapi.qq.com/sdk/map/iOS/doc/index.html)

合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/mapSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/mapSdkComplianceGuide)

#### 功能介绍

| Head | Head | Head |
| --- | --- | --- |
| ![](https://p.qpic.cn/lbsconsole/0/2874b8e4be71997f5122460f0c404653/0) 地图显示默认地图可以支持多点触摸，双击放大，多点单击缩小等操作，并都附带动画效果，其中3D底图SDK支持3D楼块的显示。 | ![](https://p.qpic.cn/lbsconsole/0/d500eea6641424049a41787f450cd84f/0) 卫星底图3D底图SDK显示卫星底图，包括路网展示。 | ![](https://p.qpic.cn/lbsconsole/0/b2d992da9216cbfc8392317092c2da4d/0) 实时交通3D底图SDK支持实时交通的显示。 |
| \ | \ | \ |
| \ | \ | \ |
| ![](https://p.qpic.cn/lbsconsole/0/b651c9bdd54ed6d896bda4dac39862b4/0) 覆盖物地图上自定义的标注点和覆盖物我们统称为地图覆盖物。您可以通过定制QAnnotation和QOverlay来添加对应的标注点和覆盖物。地图覆盖物的设计遵循数据与View分离的原则。 | ![](https://p.qpic.cn/lbsconsole/0/db4a5cda469de0d949d87e51c61c0b5b/0)地理定位修改您的ViewController.h文件，使您的ViewController实现QGeocoderDelegate协议。 |  |

### 1.2 基础知识

最后更新时间:2025-03-21

---

腾讯地图SDK (iOS) 是一套基于 iOS 8.0及以上版本的地理位置服务应用程序开发接口。 通过调用腾讯地图SDK接口，您可以轻松访问腾讯地图服务和数据，构建功能丰富、交互性强、契合各种行业场景的地图类应用程序。您也可以在自己的iOS应用中加入地图相关的功能，包括：地图展示、标注、绘制图形等。

使用本平台地图SDK之前，在技术层面您需具备一定的iOS开发经验。此外，开发者应当对地图产品有一定的了解。您在使用中遇到任何问题，都可以及时向我们反馈。我们推荐您以下方式来获得解答：

在腾讯位置服务官网提交[工单](https://lbs.qq.com/dev/console/ticket/create?name=iOS%E5%9C%B0%E5%9B%BESDK)，系统会将您的问题分配给专业的技术支持进行解答。

（请注意，地图作为一个 UI 控件，请保证对地图所有接口的使用都在**主线程调用** ！）

### 1.3 自动部署

最后更新时间:2025-03-25

---

用户使用腾讯地图 iOS SDK 支持项目开发时，可以通过 Cocoapods 自动部署将 SDK 添加到工程当中。**自动部署目前仅支持 腾讯地图 iOS SDK 4.2.6.2 及以上版本**。

#### 一、获取CocoaPods

CocoaPods 是一种支持 Swift 和 Objective-C 项目的第三方库资源管理器，用户可通过 Cocoapods 获取腾讯地图 iOS SDK。

如果您已安装了CocoaPods，请直接跳到第二步：通过CocoaPods安装SDK。

##### 1. 配置 ruby 的软件源

```sh
# CocoaPods宣布将于2026年12月改变为只读模式，届时将无法再发布新的Pod版本。若下载新版本，请在podfile上新增源：

source 'https://github.com/TencentLBS/Specs.git'   
```

建议通过ruby安装CocoaPods。由于默认的 ruby 的软件源 “[http://mirrors.tencent.com/rubygems/](http://mirrors.tencent.com/rubygems/)” 被墙阻拦导致 CocoaPods 安装失败，因此需要更新一下 ruby 的源。依次执行如下命令：

```sh
# 添加 TUNA 源并移除默认源
gem sources --add http://mirrors.tencent.com/rubygems/ --remove https://rubygems.org/
   
#(查看当前ruby的源是否成功更换)
gem sources -l 
```

完成上述命令后，显示如下文字则表示更新成功

```
*** CURRENT SOURCES *** 
http://mirrors.tencent.com/rubygems/
```

##### 2. 升级 gem

将 gem 的版本更新到最新确保 Cocoapods 安装成功

```sh
sudo gem update --system
```

##### 3. 安装 Cocoapods

请使用以下命令安装 Cocoapods：

```sh
sudo gem install -n /usr/local/bin cocoapods pod setup
```

注：Cocoapods 安装过程可能会耗时较长，也有可能受网络的状况导致失败，如果安装失败请再次尝试

#### 二、通过 CocoaPods 安装 SDK

##### 1. 创建 Podfile

###### 6.x.x版本：

从6.13.0版本起，腾讯地图iOS SDK按功能模块支持.xcframework产物

| Pod | 说明 | 描述 |
| --- | --- | --- |
| Tencent-MapFoundation-XC | 版本 >=5.2.4 | 提供地图相关基础方法，网络请求处理等 |
| Tencent-MapSDK-XC | 6.13.0版起,依赖项 Tencent-MapFoundation, >= 5.2.4 | 地图核心功能 |
| Tencent-MapVisualPlugin-XC | 版本 >=3.1.0, 依赖项:Tencent-MapSDK, >= 6.13.0 | 可视化模块，提供包括热力，蜂窝，轨迹等功能 |
| Tencent-MapUtils-XC | 版本 >=1.2.6, 依赖项:Tencent-MapSDK, >= 6.13.0 | 点聚合，小车平移等功能 |

###### 5.x.x版本：

从5.1.0版本起，腾讯地图iOS SDK按功能模块划为: **‘Tencent-MapFoundation’**, **‘Tencent-MapSDK’**, **‘Tencent-MapVisualPlugin’**, **'Tencent-MapUtils’**

| Pod | 说明 | 描述 |
| --- | --- | --- |
| Tencent-MapFoundation | 版本 >=3.3.0 | 提供地图相关基础方法，网络请求处理等 |
| Tencent-MapSDK | 5.x.x版起,依赖项 Tencent-MapFoundation, >= 3.3.0 | 地图核心功能 |
| Tencent-MapVisualPlugin | 版本 >=3.1.0, 依赖项:Tencent-MapSDK, >= 5.1.0 | 可视化模块，提供包括热力，蜂窝，轨迹等功能 |
| Tencent-MapUtils | 版本 >=1.2.3, 依赖项:Tencent-MapSDK, >= 5.1.0 | 点聚合，小车平移等功能 |

Podfile示例内容如下:

```Objc
source 'https://github.com/CocoaPods/Specs.git'

platform :ios, '10.0'

target 'QMapKitDemo' do
  # Comment the next line if you don't want to use dynamic frameworks
  use_frameworks!
  pod 'Tencent-MapSDK', '5.1.0'
  pod 'Tencent-MapVisualPlugin', '3.1.0'
  pod 'Tencent-MapFoundation', '>=3.3.0'
  pod 'Tencent-MapUtils', '1.2.3'
  # Pods for QMapKitDemo

end
```

---

###### 4.x.x版本:
腾讯地图SDK pod 4.4.2版本起新增子模块模式, 目前有QMapKit、QMapVisualPlugin、QMapSDKUtils和QMapFoundation模块。

自腾讯地图SDKpod 4.5.6版本起，项目中需要同时集成QMapFoundationKit方能使用地图SDK。

在当前 **工程文件 (.xcodeproj) 所在文件夹**下创建一个名为 Podfile 的文件。Podfile 内容如下：

```Objc
platform :ios, "8.0" 		# 手机系统版本
target "QMapKitDemo" do	        # 工程的名字
    
    pod 'Tencent-MapSDK'		# 默认添加地图SDK所有子模块

    # 如果只需要添加SDK的指定子模块，请参考下面代码：
    # pod 'Tencent-MapSDK/QMapKit'               # 添加地图SDK模块                     
    # pod 'Tencent-MapSDK/QMapVisualPlugin'      # 添加地图可视化库模块
    # pod 'Tencent-MapSDK/QMapSDKUtils'          # 添加地图工具库模块
    # pod 'Tencent-MapSDK/QMapFoundation'        # 添加地图基础库模块，在4.5.6版本后需要添加

end
   
#当有多个target时，不同的target也需要各自设置
#target "QMapKitDemo1" do		# 工程的名字
#	pod 'Tencent-MapSDK'		# 添加地图SDK所有子模块
#end
   
#target "QMapKitDemo2" do		# 工程的名字
#	pod 'Tencent-MapSDK'		# 添加地图SDK所有子模块
#end
```

##### 2. 安装SDK

```sh
#用于保证本地地图相关 SDK 为最新版 
pod repo update 
   
#安装 SDK
pod install
```

命令执行成功后，会生成 .xcworkspace 文件，打开.xcworkspace 文件以启动工程（注意：此时不能同时开启.xcodeproj文件，示例：

![](https://p.qpic.cn/lbsconsole/0/97fa62ba07e21a387a306e8ee80c346c/0)

##### 3. 升级 SDK

若已通过自动部署安装了腾讯地图 iOS SDK，想要更新到最新版本，可在 Podfile 文件所在目录下执行以下指令：

```sh
pod repo update # 用于保证本地地图相关SDK为最新版 
pod update
```

##### 4. 安装指定版本 SDK

自动部署目前仅支持地图 iOS SDK 4.2.6.2及以上版本，使用指定版本 SDK，需修改 Podfile 文件，示例：

```sh
platform :ios, "8.0" 				# 手机系统版本
target "QMapKitDemo" do			        # 工程的名字
pod 'Tencent-MapSDK', '~> 4.2.6.2'  	        # 在此修改或添加 3D SDK 版本号
end
```

然后执行命令：

```sh
#用于保证本地地图相关 SDK 为最新版 
pod repo update 

# 安装 SDK
pod install
```

### 1.4 手动配置

最后更新时间:2025-03-25

---

#### 手动配置SDK

从[官网](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)下载最新版本后，这里我们提供XCode的腾讯地图SDK工程配置方法。

##### 一、添加framework

开发者需在[腾讯地图 iOS SDK官网](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)下载sdk资源包，解压后在sdk文件夹中找到QMapKit.framework文件，然后在工程界面选中 **library文件夹** 右键弹出菜单中选择"Add Files To…"，从**文件夹sdk** 中将文件QMapKit.framework添加到工程中，在弹出窗口中勾选"Copy items into destination group’s folder(if needed)" 。

![](https://p.qpic.cn/lbsconsole/0/750ccbab039238105aebcd6db81cfabd/0)

**注意：**
从腾讯地图 iOS SDK 4.5.6版本起，项目中需要QMapFoundation.framework文件才能正常使用地图功能。**

![](https://p.qpic.cn/lbsconsole/0/e4e7841e26b3489ad21a649071622f4e/0)

##### 二、添加资源文件

在工程界面右键弹出菜单中选择"Add Files To…"，从文件夹sdk（同步骤1）-> QMapKit.framework中将资源文件QMapKit.bundle添加到工程中，在弹出窗口中勾选"Copy items into destination group’s folder(if needed)" 。

![](https://p.qpic.cn/lbsconsole/0/f6e7338527b2bfde3a86377de8412bb7/0)

添加需要的编译选项：在TARGETS-Build Settings-Other Linker Flags 中添加如下内容： -ObjC 。其中，**O**和**C**大写。

![](https://p.qpic.cn/lbsconsole/0/93c5a64ccfdc9ccb2e4158d0e47191bc/0)

地图SDK依赖以下库： libsqlite3.tbd、libc++.tbd、QMapKit.framework。

最终链接库配置如下：

![](https://p.qpic.cn/lbsconsole/0/cf05863bfdaf306a51aa3225522b2251/0)

##### 三、注意事项

如果没有正确添加资源文件，则有可能出现地图加载不成功现象，如下图：

![](https://p.qpic.cn/lbsconsole/0/512c6a089be8be0f1c2869b1b2d28a8d/0)

### 1.5 开发者注意事项

最后更新时间:2025-03-25

---

#### 一、获取开发秘钥

1、登录腾讯位置服务控制台，如果没有注册过账号，请点击注册按钮注册成为腾讯位置服务开发者：

![](https://p.qpic.cn/lbsconsole/0/63dd78bba460899035d5279396d0c06a/0)

2、创建应用和Key：
i. 进入控制台后，展开应用管理菜单并选择我的应用；
ii. 点击右侧创建应用，如果已经创建过应用，可以直接选择添加Key；
iii. 在添加面板中勾选地图SDK功能，可以选择性在下方输入框中输入授权包名（对应包名的app才可使用该Key）；
![](https://p.qpic.cn/lbsconsole/0/63930f28131172e4a54a1f3aed675cf6/0)

3、如果需要使用SDK中的检索功能，请同时勾选WebService API功能：

![](https://p.qpic.cn/lbsconsole/0/21b7efd50deaede694f69d4471822991/0)

#### 二、在SDK中配置开发秘钥

在使用地图SDK时，需要对应用做Key机制验证，如果地图不添加key，地图将显示**鉴权失败,请检查你的Key**的错误信息，控制台也同时会显示**key 鉴权失败:xxx**的错误日志和原因。

key的使用方法如下：

```objC
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
    // Override point for customization after application launch.
    [QMapServices sharedServices].APIKey = @"您的key";
    return YES;
}
```

#### 三、隐私合规接口说明

参考:[隐私合规接口文档](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/privacyAgreement)

#### 四、配置查询ID

可选配置，QMapServices提供了供传入的设备标识的userId接口，用于方便定位问题。此接口为可选接口。

```Objc
/**
  * @brief 自定义的用户ID，用于与开发者联调查询服务端日志的唯一标识
  */
@property (nullable, nonatomic, copy) NSString *userId;
```

#### 五、数据安全说明

为了保障用户的数据安全及APP的合规使用，在调用腾讯地图SDK时需要传入用户的实际位置信息，腾讯地图SDK会基于用户所在位置动态分配对应服务，对于上传的定位内容仅读取，不保存到本地，也不上传服务器；

接口如下：

```objc
// 新增QMapCustomLocation、QMapCustomLocationSource

/// 自定义定位位置协议
@protocol QMapCustomLocationDelegate <NSObject>

@optional
/// @brief 位置判定定位来源获取回调
/// @return QMapCustomLocationSource 自定义位置信息对象
- (QMapCustomLocationSource * _Nullable )parseQMapCustomLocationSource;
@end

NS_ASSUME_NONNULL_BEGIN
/**
* @brief 自定义位置相关单例 
*/
@interface QMapCustomLocation : NSObject
+ (QMapCustomLocation *)shareInstance;
  
/// QMapCustomLocationDelegate 代理
/// @note 必须在地图初始化前设置
@property (nonatomic, nullable, weak) id <QMapCustomLocationDelegate> delegate;
@end

/// @brief 地图自定义定位数据
@interface QMapCustomLocationSource : NSObject
/// 经纬度值
@property (nonatomic, assign) CLLocationCoordinate2D coordinate;
@end

NS_ASSUME_NONNULL_END
```

### 1.6 隐私合规接口

最后更新时间:2025-03-25

---

#### 隐私合规接口说明

1.腾讯地图SDK隐私合规接口介绍：

```objc
/**
* @brief 隐私合规接口, 必须在地图初始化前调用, 默认为false
*        设置为false, 地图实例返回nil, 地图功不能使用
*        IDFV会被收集，用于用户定位，处理用户反馈定位问题和反作弊
*        隐私政策官网: https://lbs.qq.com/userAgreements/agreements/privacy
*/
- (void)setPrivacyAgreement:(BOOL)isAgree;
```

2.在构造QMapView之前，必须调用隐私合规接口：

```objc
[[QMapServices sharedServices] setPrivacyAgreement:YES];
```

3.在构造QMapView之前，开发者应向用户展示授权弹窗，并提示用户授权前请仔细阅读腾讯位置服务隐私协议内容: [https://lbs.qq.com/userAgreements/agreements/privacy](https://lbs.qq.com/userAgreements/agreements/privacy)，如果用户拒绝授权则无法正常显示地图页面。

4.如果不需要SDK服务端上传用户标识类数据（例如IDFV），可以通过隐私配置开关来禁用该功能。

```objc
/**
* 项目根目录下建立 server_protocol.json 文件
* 业务方配置项-隐私开关（是否上传统计参数）. 此项为整个app共享配置，与单个地图实例无关
* 当privacy_protection设置为false代表不上传用户标识类数据
*/
{
	"sdk_protocol": "1.0",
	"_private_partner": "业务KEY",
	"business_conf": {
		"privacy_protection": false
	}
}
```

至此地图SDK的工程配置完成，后面的文档将介绍如何在工程中使用地图SDK显示地图。

### 1.7 显示基础地图

最后更新时间:2025-03-26

---

在显示地图之前，请您保证已正确的配置SDK和为地图SDK设置了正确的Key。具体步骤请参考[接入指南](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introAuto)。

在本篇中，我们介绍如何将地图显示出来。显示地图通常有2种方法：StoryBoard和代码动态添加。

#### 一、方法1：通过StoryBoard显示地图

1. 根据接入指南，在Build Phases中添加链接QMapKit.framework并在Other Linker Flags中添加`-ObjC`
2. 在Storyboard的ViewController中为地图添加UIView，并将其Custom Class指定为QMapView  
    ![](https://p.qpic.cn/lbsconsole/0/ac3ac5ab1a068d33d62f0a10d15ec8ef/0)  
3. 运行工程。

#### 二、方法2：通过代码动态显示地图

##### 1、配置头文件

创建您自己的ViewController.h和.m文件。并在ViewController.h头文件中引入地图的头文件，并遵循地图的协议接口

```objC
#import <UIKit/UIKit.h>

//引入地图库头文件
#import <QMapKit/QMapKit.h>
 
//为了接受地图回调，需要符合QMapViewDelegate协议
@interface ViewController : UIViewController <QMapViewDelegate>
@property (nonatomic, strong) QMapView *mapView;
@end
```

##### 2、实例化地图实例

在ViewController中创建一个QMapView的视图实例(View)，并将它添加到View系统上即可显示地图内容。

在ViewController.m文件添加实例化QMapView的代码如下：

```objC
- (void)viewDidLoad
{
    [super viewDidLoad];
    //初始化地图实例
  	self.mapView = [[QMapView alloc] initWithFrame:self.view.bounds];
  	//接受地图的delegate回调
  	self.mapView.delegate = self;
  	//把mapView添加到view中进行显示
    [self.view addSubview:self.mapView];
}
```

##### 3、运行工程

地图显示效果如下：

![img](https://p.qpic.cn/lbsconsole/0/665f0837d9cfd9b192a3c16f5520b1cc/0)

#### 常见问题

##### 1、地图白屏或紫屏

> 原因：没有正确添加资源文件，则有可能出现地图加载不成功现象。

![](https://p.qpic.cn/lbsconsole/0/512c6a089be8be0f1c2869b1b2d28a8d/0)

> 解决：将QMapKit.bundle添加到工程中，如下图所示：

![](https://p.qpic.cn/lbsconsole/0/06016ab66f9494603bfa826d9e4b51f2/0)

##### 2、显示地图时崩溃

> 原因：工程的链接参数未正确配置 -ObjC。请保证已添加和大小写一致。

##### 3、地图显示"**鉴权失败,请检查你的Key**"

> 原因：key不正确，或者bundleId不正确。请在官网检索是否为本key开通了SDK权限。

### 1.8 设置地图类型

最后更新时间:2025-05-29

---

腾讯地图SDK（iOS）提供几种预置基本的地图图层：标准地图，卫星地图，和路况图层。

#### 一、地图类型

iOS 地图SDK底图类型目前包含四种，普通地图、卫星地图、暗色地图和3D沉浸地图，用户可通过调用接口切换地图类型。

| 地图类型 | 说明 |
| --- | --- |
| 标准地图（默认类型） | QMapTypeStandard |
| 卫星地图 | QMapTypeSatellite |
| 暗色地图 | QMapTypeDark |
| 3D沉浸式地图 | QMapType3DImmersiveMap |

接口：

```objC
// 地图类型
@property (nonatomic, assign) QMapType mapType;
```

##### 路况图层

地图还支持路况图层，用于实时展示道路的交通状况。标准地图和卫星地图均可显示路况信息。

#### 二、标准地图

标准地图的信息包括精细的面区域信息，道路信息、建筑物及重要的POI（兴趣点–地图上的图标及文字）；

设置显示标准地图的示例代码如下：

```objC
// 显示标准地图（默认也是标准地图）
[self.mapView setMapType:QMapTypeStandard]; 
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/5127c088e1c813ed541f74fa8babb7a7/0)

#### 三、卫星图

设置显示卫星地图的示例代码如下：

```objC
// 显示卫星地图
[self.mapView setMapType:QMapTypeSatellite];
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/dfe932eeeb218e4438d923dde3eae581/0)

#### 四、暗色图

设置暗色图实例代码如下：

```Objc
// 显示暗色地图
[self.mapView setMapType:QMapTypeDark];
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/a04567fe2534c403536bd483b24f138d/0)

#### 五、3D沉浸式地图

设置3D沉浸式地图实例代码如下：

```Objc
// 显示暗色地图
[self.mapView setMapType:QMapType3DImmersiveMap];
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/0d63b4bf146bd6df8c77ff0415c40207/0)

#### 六、样式特性配置

地图展示支持配置多个特性。初始化地图时，通过`QNew3DImmersiveConfig`来配置：

示例代码如下

```objc
QMapConfig *cfg = [[QMapConfig alloc] initWithSubID:nil subKey:nil];

QNew3DImmersiveConfig *new3DImmersiveConfig = [[QNew3DImmersiveConfig alloc] init];
QNew3DImmersiveAOIDisplayConfig *aoiSetting = [[QNew3DImmersiveAOIDisplayConfig alloc] init];
aoiSetting.enable3DAOI = YES;
new3DImmersiveConfig.qNew3DImmersiveAOIDisplayConfig = aoiSetting;
new3DImmersiveConfig.enablePoiDotStyle = YES;
new3DImmersiveConfig.enableRoadNameTranslucent = YES;
new3DImmersiveConfig.enableSwitchCameraBuildingCollision = YES;
new3DImmersiveConfig.enableBuildingExtEffect = YES;
new3DImmersiveConfig.enableShadow = YES;
cfg.qNew3DImmersiveConfig = new3DImmersiveConfig;

self.mapView = [[QMapView alloc]
                initWithFrame: CGRectMake(0,
                                            0,
                                            CGRectGetWidth(self.view.frame),
                                            CGRectGetHeight(self.view.frame) - CGRectGetMaxY(self.navigationController.navigationBar.frame)) config:cfg];
```

可配置的属性有（立面AOI、POI麻点展示和法线窗格效果只在“新3D沉浸图”类型下生效）：

| 方法名 | 解释 | 说明 |
| --- | --- | --- |
| @property (nonatomic, assign) BOOL enable3DAOI; | 设置立面AOI | 16-22级展示，默认关闭 |
| @property (nonatomic, assign) BOOL enablePoiDotStyle; | POI麻点展示 | 默认打开 |
| @property (nonatomic, assign) BOOL enableRoadNameTranslucent; | 道路名被楼块遮挡时半透明效果 | 默认关闭 |
| @property (nonatomic ,assign) BOOL enableSwitchCameraBuildingCollision; | 楼块碰撞相机隐藏 | 使用部分碰撞，默认关闭 |
| @property (nonatomic, assign) BOOL enableBuildingExtEffect; | 楼块墙体法线窗格 | 默认关闭 |
| @property (nonatomic, assign) BOOL enableShadow; | 楼块阴影 | 18级开始展示，默认关闭 |

#### 七、实时路况

腾讯地图还提供了实时路况图层，可以为提供实时交通数据的城市展示实时交通状况。

实时路况的示例代码如下：

```objC
// 开启实时路况
self.mapView.showsTraffic = YES; 
// 关闭实时路况
self.mapView.showsTraffic = NO; 
```

带实时路况的标准地图和卫星图的效分别果如下所示：

![](https://p.qpic.cn/lbsconsole/0/69f231f6c6871d0c99781df1ba90861f/0)

![](https://p.qpic.cn/lbsconsole/0/b0ec19d33a3f513ea3b01209ecca073e/0)

#### 八、路况自定义样式

腾讯地图SDK在4.3.9.1版本中添加了路况样式自定义功能，该功能支持自定义路况线段的颜色、宽度、描边等。

##### 1、QTrafficStyle说明

QTrafficStyle 类是路况样式的自定义项，可自行配置一种或多种交通状态的样式(如颜色、线宽和描边)。

| 属性 | 说明 |
| --- | --- |
| UIColor *smoothColor | 交通顺畅配色 |
| UIColor *smoothBorderColor | 交通顺畅描边配色 |
| UIColor *slowColor | 交通缓慢配色 |
| UIColor *slowBorderColor | 交通缓慢描边配色 |
| UIColor *congestedColor | 交通拥堵配色 |
| UIColor *congestedBorderColor | 交通拥堵描边配色 |
| UIColor *seriouseCongestedColor | 交通非常拥堵配色 |
| UIColor *seriouseCongestedBorderColor | 交通非常拥堵描边配色 |
| int borderWidth | 路况的线宽 |
| int lineWidth | 路况的描边宽度 |

注：**路况样式为地图配置中的一种，需在地图初始化时传入，地图初始化后无法再更改样式**

##### 2、使用自定义路况样式

1. 初始化 QTrafficStyle  
    <!--CODEINLINE-->  
    QTrafficStyle *style = [[QTrafficStyle alloc] init];  
    style.borderWidth = 2;  
    style.lineWidth = 2;  
    style.smoothColor = [UIColor cyanColor];  
    style.smoothBorderColor = [UIColor blackColor];  
    style.slowBorderColor = [UIColor blackColor];  
    style.slowColor = [UIColor grayColor];  
    <!--/CODEINLINE-->
2. 赋值到 QMapConfig 类中, 地图初始化时传入地图配置  
    <!--CODEINLINE-->  
    QMapConfig *cfg = [[QMapConfig alloc] initWithSubID:@"您的subID"  
    subKey:@"您的subkey"];  
    cfg.trafficStyle = style;  
    self.mapView = [[QMapView alloc] initWithFrame: CGRectMake(0, 0, 500, 500) config:cfg];  
    ......  
    <!--/CODEINLINE-->

### 1.9 室内地图

最后更新时间:2025-03-25

---

#### 一、使用说明

**室内图功能为付费功能**，已申请APIKey的开发者请确认是否已有室内图权限，如没有，开发者则需将开发者账户升级为[企业级](https://lbs.qq.com/dev/console/user/info)，开通成功后[联系腾讯位置服务](https://lbs.qq.com/contractus.html)进行服务开通。
把已申请室内图权限的key在AppDelegate.m文件里填入：

```objC
// Configure API Key.
[QMapServices sharedServices].APIKey = @"有室内图权限的key";
```

#### 二、室内图功能开关

| 功能 | 实现接口 |
| --- | --- |
| 开启/关闭室内图，默认为NO | - (void)setIndoorEnabled:(BOOL)indoorEnabled; |
| 内置楼层选择控件，默认为YES | BOOL indoorPicker |

当开启室内图功能后，对应建筑的室内图会在一定缩放级别开始显示（显示的缩放级别与室内图的大小有关）。如下图，为北京中关村领展购物广场的室内图：

```objC
// 显示室内图
[self.mapView setIndoorEnabled:YES];
// 显示室内图楼层控件
[self.mapView setIndoorPicker:YES];
```

![](https://p.qpic.cn/lbsconsole/0/6759d65a6e46f35f77ab4f07f31365ba/0)

用户也可以设置不显示默认楼层控件

```objC
[self.mapView setIndoorPicker:NO];
```

![](https://p.qpic.cn/lbsconsole/0/4aedf6ffd873439d45f5954f5383a23e/0)

#### 三、获取室内建筑物数据

室内建筑数据对应的类是QIndoorBuilding，可通过QMapView的activeBuilding获取（当前无室内图激活时为nil）。类的数据成员如下表：

| 属性 | 实现接口 |
| --- | --- |
| 建筑物唯一标识 | NSString *guid |
| 默认加载的楼层索引 | NSUInteger defaultLevelIndex |
| 本建筑的所有楼层数据 | NSArray&lt;QIndoorLevel *> *levels |
| 建筑物名称 | NSString *name |
| 建筑物的外接矩形 | QMapRect boundingMapRect |

通过QMapView的实例获取当前激活建筑物的数据和楼层的接口如下：

| 说明 | 实现接口 |
| --- | --- |
| 当前处于激活态的整个室内图数据（当前屏幕内有可能有多个室内图，但仅会有一栋处于屏幕中心区域的建筑物处于“激活”态） | [QIndoorBuilding](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_indoor_building.html) *activeBuilding |
| 当前正在展示的室内楼层 | @property(nonatomic, strong) [QIndoorLevel](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_indoor_level.html) *activeLevel; |

#### 四、切换室内图的楼层

QIndoorInfo包含室内图标识楼号和楼层

| 属性 | 实现接口 |
| --- | --- |
| 室内图唯一标识楼号 | NSString *buildUid |
| 室内图楼层 | NSString *levelName |
| 初始化室内图数据类 | - (instancetype)initWithBuildUid:(NSString *)buildUid levelName:(NSString *)levelName; |
| 改变指定建筑物默认楼层 | - (void)setActiveIndoorInfo:(QIndoorInfo *)indoorInfo; |

生成所需的QIndoorInfo类，改变对应建筑物默认楼层的实现如下：

```objC
QIndoorInfo *indoorInfo = [[QIndoorInfo alloc] initWithBuildUid:@"********" levelName:@"B1"];
// "********"需要更换为对应建筑物的buildUid
// 改变对应建筑物默认楼层
[self.mapView setActiveIndoorInfo:indoorInfo];
```

如下图显示，中关村领展购物广场室内图从F4切换到F2：

![](https://p.qpic.cn/lbsconsole/0/1e8756f7b7b8fc6283947afbb313c407/0)

![](https://p.qpic.cn/lbsconsole/0/0a85739672f81dbc7857aee0cb2a22b1/0)

#### 五、室内图变化回调

在室内建筑物激活或切换时，也会收到室内变化或楼层变化的回调：

| 功能 | 实现接口 |
| --- | --- |
| 获取更新后的室内建筑信息（切换室内图 后会调用此函数） | - (void)mapView:(QMapView *)mapView didChangeActiveBuilding:([QIndoorBuilding](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_indoor_building.html) *)building; |
| 获取更新后楼层信息 （切换楼层后会调用此函数） | - (void)mapView:(QMapView *)mapView didChangeActiveLevel:([QIndoorLevel](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_indoor_level.html) *)level; |

示例如下：

```objC
// 切换室内图回调
- (void)mapView:(QMapView *)mapView didChangeActiveBuilding:(QIndoorBuilding *)building {
    NSLog(@"Current active building ID is %@", building.guid);
    NSLog(@"Current active building name is %@", building.name);
}

// 切换楼层回调
- (void)mapView:(QMapView *)mapView didChangeActiveLevel:(QIndoorLevel *)level {
    NSLog(@"Active level is %@", level.name);
}
```

#### 六、室内POI点击

点击室内图上文字图标获取数据信息 （QIndoorPoiInfo类）

| 属性 | 实现接口 |
| --- | --- |
| 所在室内图楼层 | NSString *levelName |
| 所在室内图唯一标识 | NSString *buildingGUID |
| 所在室内图楼的名称 | NSString *buildingName |

POI点击回调

| 功能 | 实现接口 |
| --- | --- |
| 获取室内POI信息 （点击地图poi图标处会调用此接口，需要把poi转换为QIndoorPoiInfo类） | - (void)mapView:(QMapView *)mapView didTapPoi:(QPoiInfo *)poi; |

回调示例如下：

```objC
// 点击POI回调
- (void)mapView:(QMapView *)mapView didTapPoi:(QPoiInfo *)poi
{
    if ([poi isKindOfClass:[QIndoorPoiInfo class]]) {
        QIndoorPoiInfo *poiInfo = (QIndoorPoiInfo *)poi;
        NSLog(@"POI building ID %@",poiInfo.buildingGUID);
        NSLog(@"POI building Name %@",poiInfo.buildingName);
        NSLog(@"POI building level %@",poiInfo.levelName);
    }
}
```

#### 七、带室内属性的地图覆盖物

腾讯地图提供了带室内楼层属性的元素，目前包括 marker、polyline。在增加室内属性以后，该marker或polyline仅在该建筑物的该楼层展示。

以 marker 为例说明设置室内属性的方法和展示效果：

```objC
- (void)handleTestAction
{
    // ******需要替换为对应建筑物的BuildUid
    QIndoorInfo *indoorInfo = [[QIndoorInfo alloc] initWithBuildUid:@"******" levelName:@"B1"];
    self.annotation = [[QPointAnnotation alloc] init];
    self.annotation.coordinate = CLLocationCoordinate2DMake(39.865105,116.378345);
    // 设置室内数据到indoor属性，标明它为室内的覆盖物
    self.annotation.indoorInfo = indoorInfo;
    [self.mapView addAnnotation:self.annotation];
}

//marker的render
- (QAnnotationView *)mapView:(QMapView *)mapView viewForAnnotation:(id<QAnnotation>)annotation
{
    if ([annotation isKindOfClass:[QPointAnnotation class]]) {
        static NSString *pointReuseIndetifier = @"pointReuseIndetifier";
        QAnnotationView *render = [[QAnnotationView alloc] initWithAnnotation:annotation reuseIdentifier:pointReuseIndetifier];
        if (render == nil)
        {
            render = [[QAnnotationView alloc] initWithAnnotation:annotation reuseIdentifier:pointReuseIndetifier];
        }
        render.canShowCallout   = YES;
        UIImage *img = [UIImage imageNamed:@"marker"];
        render.image = img;
        render.centerOffset = CGPointMake(0, -img.size.height / 2.0);
        return render;
    }
    return nil;
}
```

如图所示，添加的 marker 只在中关村领展购物广场的 B1 层展示，在其他层不展示

![](https://p.qpic.cn/lbsconsole/0/b9f828271a9a6430a466e62a482db2e6/0)

![](https://p.qpic.cn/lbsconsole/0/4e5c1eafc2ba215cc0a01dcb2f4cd55b/0)

#### 八、自定义楼层控件

开发者可以通过室内图状态的回调信息定制自己的楼层控件，包括UI样式和位置都可以灵活定义。定制前，先隐藏默认的楼层控件：

```objC
// 显示室内图
[self.mapView setIndoorEnabled:YES];
// 不显示室内图楼层控件
[self.mapView setIndoorPicker:NO];
```

然后通过室内图变化回调中获取的信息，来实现建筑物的状态展示，和楼层信息的实时切换

```objC
- (void)mapView:(QMapView *)mapView didChangeActiveBuilding:(QIndoorBuilding *)building {    
    // 根据建筑物信息显示楼层控件
  	if (buiding == nil)
    {
      	// myPicker.hidden = YES;
    }
  	else
    {
      	// myPicker.hidden = NO;
    }
}
- (void)mapView:(QMapView *)mapView didChangeActiveLevel:(QIndoorLevel *)level {
    // 根据建筑物信息更新楼层控件
  	int NSUInteger index = [self findIndex:level];  // 查询索引
    if (index < mapView.activeBuilding.levels.count) 
    {
        self.picker.selectIndex = index;
    }
}

- (void)handleSelectLevel:(MyPicker *)picker {
    // 用户点击楼层控件时更换楼层
  	int selectedIndex = picker.selectIndex;  // b1的索引
    if ([mapView.activeBuilding.guid isEqualToString:@"xxxxxxxx"]) {
        mapView.activeLevel = mapView.activeBuilding.levels[selectedIndex];
    }
}
```

#### 九、室内地图蒙层

地图SDK在4.3.5版本中新增了室内地图蒙层功能，通过一个简单的接口即可在显示室内地图的同时，将室内地图的周边地图覆盖一层自定义颜色的蒙层。

当开启了室内图功能时，通过下例代码可以为室内图周边设置蒙层：

```objc
// 设置显示室内图时的蒙层颜色，alpha=0时不显示，默认不显示
[self.mapView setIndoorMaskColor:[UIColor colorWithRed:0 green:0 blue:1 alpha:0.3]];
```

效果图如下：

![](https://p.qpic.cn/lbsconsole/0/c1f8812f092980abc698c0b8218e8a6c/0)

#### 十、室内地图暗色模式

地图SDK在4.3.8版本中新增了室内图暗色模式，当室内图功能开启时，修改当前地图类型为`QMapTypeDark`，室内图的样式也会相应转变为暗色模式。

```objc
[self.mapView setIndoorEnabled:YES];
[self.mapView setMapType:QMapTypeDark];
```

![](https://p.qpic.cn/lbsconsole/0/04aee5c87c94dedbb8930efb87be3654/0)

### 1.10 个性化地图

最后更新时间:2025-06-23

---

腾讯 iOS 3D 地图 SDK自 v4.1.1起，支持使用个性化地图模版，通过选择不同的模版可实现底图配色风格的切换。

前往选择[个性化地图模版](https://lbs.qq.com/console/customized/set/)，设定好模板后可根据地图模板ID切换个性化地图。

示例代码：

```objC
[self.mapView setMapStyle: (int)];	//个性化地图的ID从 1 开始，具体数量依据个人配置为准
```

假如用户在个性化配置平台中的样式按次序依次是：经典，墨渊，白浅。

如图：

![](https://p.qpic.cn/lbsconsole/0/ded64a53d8cbb1b92afea313dc252914/0)

通过接口调用时设置样式如下：

```objC
//个性化地图的ID从 1 开始，具体数量依据个人配置为准
// case1: 设置为1（在配置列表中，第1个是经典）
[self.mapView setMapStyle: 1];
// case2: 设置为2（在配置列表中，第2个是墨渊）
[self.mapView setMapStyle: 2];
// case3: 设置为3（在配置列表中，第3个是白浅）
[self.mapView setMapStyle: 3];
```

则最终显示的效果中，样式依次分别为经典、墨渊、白浅。

![](https://p.qpic.cn/lbsconsole/0/52efae980fcb52897e737139d421fc6a/0)![](https://p.qpic.cn/lbsconsole/0/2ce03eac6b47e28a54a0999436199887/0)![](https://p.qpic.cn/lbsconsole/0/100ca9874bf14c31082176a4c8da6327/0)

#### 设置地图默认背景色

设置背景颜色，在样式加载前作为兜底颜色，可用于匹配容器或地图样式的底色。

```objC
// 设置默认背景色（示例使用灰色）
[self.mapView setGLMapDefaultGroundColor:[UIColor grayColor]];
```

> **注意**
> - 如不设置，地图内部默认使用白色
> - 传入`nil`无效

#### 离线资源包

开发者在配置平台保存自己配置后就会立即生效，用户会在下一次地图加载展示时看到对应的效果。需要注意的是，如果这个样式在修改前后的风格差异过大，用户会察觉到样式的变化过程。如果开发者不希望用户看到此视觉效果差异，则需要在腾讯位置服务官网下载离线资源包并将其正确集成在工程中，具体做法如下：

1. 在官网下载 Key 对应的离线资源包，并将其解压。
2. 在按照工程设置正确的集成了 SDK 的工程中，找到 QMapKit.bundle 文件，在 Finder 下右键点击“显示包内容”。  
    ![](https://p.qpic.cn/lbsconsole/0/6c8431b1e15268d3e0fb3dad3b17ad1f/0)
3. 将下载的离线资源包中的全部文件移动到 QMapKit.bundle 中，如果存在相同的文件则全部替换。  
    ![](https://p.qpic.cn/lbsconsole/0/5d7e99efbbc20a11545f8defe0610f73/0)

###### 使用示例

假设当前工程使用的 Key 的自定义样式列表配置为（样式1、样式2、样式3），那么创建一个样式为样式2的地图的方法如下：

```objC
self.mapView = [[QMapView alloc] initWithFrame:self.view.bounds];
[self.mapView setMapStyle:2];
[self.view addSubview:self.mapView];
```

### 1.11 显示建筑物

最后更新时间:2025-03-25

---

腾讯 iOS 3D 地图 SDK支持建筑物是否显示的开关配置，也支持是否显示3D立体效果的配置。当显示3D建筑物时，地图有一定的倒伏角效果会更好。

接口介绍：

| 功能 | 实现接口 |
| --- | --- |
| 开启/关闭建筑物 (默认为YES) | @property (nonatomic) BOOL showsBuildings; |
| 显示/关闭3D效果（默认为YES） | @property (nonatomic) BOOL shows3DBuildings; |

示例代码：

```objC
// 显示建筑物
self.mapView.showsBuildings = YES;
// 显示建筑物的3D效果
self.mapView.shows3DBuildings = YES;
```

效果图：(左边为3D效果，右边为非3D效果)

![](https://p.qpic.cn/lbsconsole/0/066fc0b1f3bfc1f51deb4b448962a955/0)![](https://p.qpic.cn/lbsconsole/0/d4861d4cc983f5fa76a6857bfbeea696/0)

### 1.12 离线地图

最后更新时间:2025-03-25

---

地图SDK 4.3.5版本中新增了离线地图功能，通过下载指定城市的离线地图，可以在设备处于离线模式时仍然可以显示该区域的地图。

#### 一、开启离线地图

离线地图功能默认情况下处于关闭状态，需要通过mapView新增的接口打开该功能：

```objc
self.mapView.offlineMapEnable = YES;
```

#### 二、下载离线地图

1. 离线地图QOfflineMap类采用单例模式调用，首次使用离线地图之前，需要调用`- (void)reloadItems:`方法来重建离线地图数据，否则离线地图数据可能为空值：  
    <!--CODEINLINE-->  
    [[QOfflineMap sharedOfflineMap] reloadItems:^(BOOL setUpSuccess) {  
    NSLog(@"setup:%d", setUpSuccess);  
    }];  
    <!--/CODEINLINE-->
2. 获取离线文件列表，包括全国概要、直辖市、省市、城市信息：  
    <!--CODEINLINE-->  
    NSArray *items = [QOfflineMap sharedOfflineMap].items;  
    <!--/CODEINLINE-->  
    该方法会返回包含了QOfflineItem或QOfflineProvince的数组，这两个类分别包含了城市、省市的信息  
    QOfflineItem属性如下：  
    属性  
    说明  
    NSString *name  
    城市名称  
    NSString *pinyin  
    城市名称的拼音  
    long long size  
    该城市地图的数据包大小  
    QOfflineItemStatus status  
    离线文件状态，包含：\  
    QOfflineItemStatusNone：文件不存在\  
    QOfflineItemStatusUpdated：文件已更新\  
    QOfflineItemStatusOutdated：文件已过期  
    QOfflineProvince属性如下：  
    属性  
    说明  
    NSArray &lt;QOfflineItem *> *items  
    省份包含的所有城市离线文件信息
3. 获取离线文件列表之后，可以根据需要下载指定城市的离线文件，以北京市为例：  
    <!--CODEINLINE-->  
    // 取出北京  
    NSArray *items = [[QOfflineMap sharedOfflineMap] items];  
    QOfflineItem *bjItem;  
    for (QOfflineItem *item in items) {  
    if ([item.name isEqualToString:@"北京市"]) {  
    bjItem = item;  
    }  
    break;  
    }  
    [[QOfflineMap sharedOfflineMap] downloadItem:bjItem callback:^(QOfflineItem * _Nonnull downloadItem, QOfflineItemDownloadStatus status, id _Nonnull info) {  
    if (status == QOfflineItemDownloadNone) {  
    NSLog(@"无下载项目");  
    } else if (status == QOfflineItemDownloading) {  
    NSLog(@"下载中");  
    } else if (status == QOfflineItemDownloadCompleted) {  
    NSLog(@"下载完成");  
    } else {  
    NSLog(@"下载失败");  
    }  
    }];  
    <!--/CODEINLINE-->

#### 三、取消下载

正在下载的离线地图数据，可以通过以下接口来取消地图的下载：

```objc
[[QOfflineMap sharedOfflineMap] cancelDownload:item];
```

调用了下载方法的离线地图数据，会自动添加到下载列表中，可以通过以下接口来获取正在下载的离线地图数据：

```objc
@property (nonatomic, readonly) NSArray <QOfflineItem *> *downloadingItems;
```

#### 四、删除离线文件

已经下载完毕的离线地图数据，可以通过以下接口来删除该区域的地图数据：

```objc
[[QOfflineMap sharedOfflineMap] deleteItem:item];
```

### 1.13 基础控件设置

最后更新时间:2025-03-25

---

地图中的基础控件可以帮您直观的了解地图当前的状态，包含：地图Logo、比例尺和指南针。本篇内容介绍如何控制地图控件的显隐以及位置。

#### 一、地图Logo控件

##### 1、地图Logo控制开关

地图Logo作为腾讯地图SDK的标识，默认显示在地图的左下方。开发者不应隐藏、遮挡。因此地图Logo无法控制其显隐。

但是可以通过`-(void)setLogoScale:`方法改变地图Logo的大小，示例代码如下：

```objC
// scale: Logo大小. 基于原始大小的比例值, 默认为1.0. 有效区间[0.7, 1.3]
[self.mapView setLogoScale:1.3];
```

![](https://p.qpic.cn/lbsconsole/0/d6fd2b075877af285ba0ff73922fe0ad/0)

##### 2、地图Logo位置调整

地图Logo控件以地图四角为基准点，例如可以通过以下代码来将Logo控件设置到地图的右上角，并预留出指定的边距：

```objC
[self.mapView setLogoMargin:CGPointMake(20, 20) anchor:QMapLogoAnchorRightTop];
```

![](https://p.qpic.cn/lbsconsole/0/0b16e773eeb95b79f4fd0cadea229f60/0)

QMapLogoAnchor用于设置地图的基准点，共有以下位置：

| 位置 | 说明 |
| --- | --- |
| QMapLogoAnchorRightBottom | 默认值，右下对齐 |
| QMapLogoAnchorLeftBottom | 左下对齐 |
| QMapLogoAnchorLeftTop | 左上对齐 |
| QMapLogoAnchorRightTop | 右上对齐 |
| QMapLogoAnchorMax | 边界，自身无实际意义，即默认的右下对齐 |

#### 二、比例尺控件

##### 1、比例尺控件开关

比例尺控件默认隐藏，显示在地图的左下角，最小比例为1 : 1000km，最大比例为1 : 5m，可通过`showsScale`属性来控制显隐。示例代码如下：

```objC
// YES为显示，NO为隐藏
self.mapView.showsScale = YES;
```

地图在一段时间内没有发生缩放级别变化时，将逐渐隐藏。当再次缩放时，将会显示出来。

![](https://p.qpic.cn/lbsconsole/0/cc4a9414694de9c879ab9a279406664a/0)

地图SDK在4.4.0版本中新增了比例尺常驻功能，默认情况下调整地图的zoomLevel之后，比例尺会淡出隐藏。通过比例尺常驻接口，可以让比例尺常驻显示在地图页面：

```ObjC
/**
 *  @brief 设置比例尺是否淡出,比例尺只在地图级别变化的时候淡入，并在地图级别停止变化后淡出
 *  @param enable 为true时，比例尺会淡出；为false时，比例尺常驻
 */
- (void) setScaleViewFadeEnable:(BOOL)enable;
```

##### 2、比例尺控件位置调整

比例尺控件默认显示在地图的左下角，在开启了比例尺控件显示之后，可以通过以下代码来控制其偏移量：

```objC
// x值取正表示向右偏移，取负表示向左偏移
// y值取正表示向下偏移，取负表示向上偏移
[self.mapView setScaleViewOffset:CGPointMake(20, -20)];
```

![](https://p.qpic.cn/lbsconsole/0/0e39a2ccd769ff41ef5d4c1a18e0fea5/0)

#### 三、指南针控件

##### 1、指南针控件开关

地图控件默认隐藏，显示在地图的左上角，可通过`showsCompass`属性来控制显隐。示例代码如下：

```objC
// YES为显示，NO为隐藏
self.mapView.showsCompass = YES;
```

![](https://p.qpic.cn/lbsconsole/0/e78a5d33263e0c32f64ccf73b8506dd1/0)

##### 2、指南针控件位置调整

指南针控件默认显示在地图的左上角，在开启了指南针控件显示之后，可以通过代码来控制其偏移量：

```objC
// x值取正表示向右偏移，取负表示向左偏移
// y值取正表示向下偏移，取负表示向上偏移
[self.mapView setCompassOffset:CGPointMake(20, 20)];
```

![](https://p.qpic.cn/lbsconsole/0/7340a408d35a3fa32282914bf97d774f/0)

### 1.14 地图视野控制

最后更新时间:2025-03-21

---

#### 基础视野操作

---

腾讯地图SDK的基础视野操作包含：

1. 地图中心点
2. 缩放级别
3. 旋转角度
4. Overlooking(倾斜)
5. 视野动画操作

##### 一、设置地图中心点

地图始终以中心点为准显示，可以通过调整中心点的坐标来移动地图的显示范围，示例代码如下：

```objC
// 将地图中心点移动到腾讯北京总部
[self.mapView setCenterCoordinate:CLLocationCoordinate2DMake(40.040219, 116.273348)];
```

还可以通过以下地图的 `centerCoordinate` 属性，实时获取当前地图的中心点坐标，示例代码如下：

```objC
// 获取地图中心点的坐标
CLLocationCoordinate2D centerCoordinate = self.mapView.centerCoordinate;
```

##### 二、地图缩放级别

地图缩放级别相关属性如下：

| 属性 | 说明 |
| --- | --- |
| CGFloat zoomLevel | 地图的缩放级别，范围 [minZoomLevel, maxZoomLevel] |
| CGFloat minZoomLevel | 最小缩放级别, 默认 minZoomLevel = 3 |
| CGFloat maxZoomLevel | 最大缩放级别, 默认 maxZoomLevel = 20 |

地图显示的默认缩放级别为13，可以通过以下方法来调整地图的缩放等级：

```objC
// 设置缩放级别为15
[self.mapView setZoomLevel:15];
```

通过minZoomLevel和maxZoomLevel可以限制地图的最小、最大缩放级别：

```objC
// 将地图缩放级别限制在 [11, 14]
[self.mapView setMinZoomLevel:11 maxZoomLevel:14];
```

**注意：**

1. 如果设置了minZoomLevel和maxZoomLevel，手势操作地图缩放级别，将无法超过这个区间。
2. 通过 `setZoomLevel:` 方法设置的缩放级别小于minZoomLevel或大于maxZoomLevel，则实际调整的级别就为minZoomLevel和maxZoomLevel。

##### 三、旋转角度

旋转角度的范围是[0.f 360.f]，单位为角度，以顺时针为正向。可以通过调用 `setRotation:` 方法来调整。示例代码如下：

```objC
// 调整地图旋转角度为180度
[self.mapView setRotation:180];
```

##### 四、Overlooking(倾斜)

倾斜角度范围为[0.f, 45.f]，单位为角度，可以通过调用 `setOverlooking:` 方法来调整。示例代码如下：

```objC
// 调整地图倾斜角度为30度
[self.mapView setOverlooking:30];
```

**注: 自4.5.8版本起，地图俯最大仰角调整为75度，可通过以下接口来开启该功能:**

```objC
- (void)enableAutoMaxOverlooking:(BOOL)enable
```

##### 五、视野动画操作

腾讯地图SDK提供了动画形式过渡的视野操作，示例如下：

设置地图中心点：

```objC
[self.mapView setCenterCoordinate:CLLocationCoordinate2DMake(40.040219, 116.273348) animated:YES];
```

设置缩放级别：

```objC
[self.mapView setZoomLevel:15 animated:YES];
```

调整旋转角度：

```objC
[self.mapView setRotation:180 animated:YES];
```

调整倾斜：

```objC
[self.mapView setOverlooking:30 animated:YES];
```

##### 六、常见问题

1. 地图在缩放时默认是以地图的中心点，如何改为以点击的坐标为中心点进行缩放？  
    地图在缩放时，默认是以地图中心点为准进行缩放。在SDK 4.3.4在mapView中提供了新的属性`BOOL keepCenterDuringZoom`，该属性默认为YES。设置为NO表示缩放以点击的坐标中心点为准进行缩放。

### 1.15 视野范围设置

最后更新时间:2025-03-25

---

视野范围设置分为：

1.设置地图当前可见范围(mapRect)
2.设置地图当前可视区域(region)

#### 一、设置地图可见范围

QMapView类中的的 `setVisibleMapRect:` 方法用于设置地图显示范围，并使mapRect四周保留insets指定的边界区域，示例如下：

```objC
/**
 *  @brief 设置当前地图可见范围的mapRect，并保留insets指定的边界区域
 *
 *  @param mapRect  目标mapRect
 *  @param insets   要嵌入的边界
 *  @param animated 是否采用动画
 */
[self.mapView setVisibleMapRect:QMapRectMake(220911420, 101575260, 24000, 38592)
                  edgePadding:UIEdgeInsetsMake(10, 10, 10, 10)
                     animated:YES];
```

#### 二、设置地图可见区域

region表示地图中的一块区域，通常用于将地图当前视野调整到指定的区域范围显示，示例如下：

```objC
// 创建region
QCoordinateRegion region = QCoordinateRegionMake(CLLocationCoordinate2DMake(39.927642, 116.559448), QCoordinateSpanMake(1, 1));

/**
 *  @brief 设定当前地图的region
 *
 *  @param region   要设定的地图范围，用经纬度的方式表示
 *  @param insets   要嵌入的边界
 *  @param animated 是否采用动画
 */
[self.mapView setRegion:region
            edgePadding:UIEdgeInsetsMake(10, 10, 10, 10)
               animated:YES];
```

#### 三、常用方法

##### 1、展示Annotation、Polyline和多边形：

i. 获取构成Annotation、Polyline和多边形的的坐标

ii. 计算这些坐标构成的最小外接region
更新地图显示region

```objC
// 点标注坐标
CLLocationCoordinate2D coordinates[4];
coordinates[0] = CLLocationCoordinate2DMake(40.041554,116.271508);
coordinates[1] = CLLocationCoordinate2DMake(40.041652,116.274619);
coordinates[2] = CLLocationCoordinate2DMake(40.03863,116.271787);
coordinates[3] = CLLocationCoordinate2DMake(40.038745,116.275134);

// 计算最小外接区域
QCoordinateRegion region = QBoundingCoordinateRegionWithCoordinates(coordinates, 4);
// 更新可见region
[self.mapView setRegion:region edgePadding:UIEdgeInsetsZero animated:YES];
```

iii. 效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/be957d1ffc6bfc0c6d49d0b4c20bb479/0)

![](https://p.qpic.cn/lbsconsole/0/3227aecf23dd8fa12d87443e10865124/0)

##### 2、展示Circle

i. 圆形的数据模型QCircle，包含了构成圆形的中心点和半径，`circle.boundingMapRect`属性表示该圆形的外接矩形

ii. 更新地图显示mapRect

```objC
// 获取外接矩形
QMapRect maprect = _circle.boundingMapRect;
// 更新显示mapRect
[self.mapView setVisibleMapRect:maprect edgePadding:UIEdgeInsetsMake(20, 20, 20, 20) animated:YES];
```

iii. 效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/a85d9952ab2b20f815a6fcdf5cda3ead/0)

#### 四、常见问题

1. `setVisibleMapRect:edgePadding:animated:`方法中的`edgePadding`参数的作用  
    `edgePadding`参数接收`UIEdgeInsets`类型的值，显示指定的mapRect范围时，可以在四周加入边界。如展示Circle案例中，左右各预留20的边界，这样可以让Circle显示在更靠中间的位置
2. 调用`setVisibleMapRect:edgePadding:animated:`方法没有效果，或者出现了地图移动到指定的范围之外  
    设置`edgePadding`参数时，如果`UIEdgeInsets`的left-right和top-bottom值的和不能超过屏幕的宽高。

### 1.16 限制显示区域

最后更新时间:2025-03-25

---

地图SDK可以设置地图只能在指定的区域范围内移动，如果希望设置仅显示在一块矩形区域，可使用此功能。

使用方法如下：

```objC
// 矩形四角坐标
CLLocationCoordinate2D coordinates[4];
coordinates[0] = CLLocationCoordinate2DMake(40.041554,116.271508);
coordinates[1] = CLLocationCoordinate2DMake(40.041652,116.274619);
coordinates[2] = CLLocationCoordinate2DMake(40.03863,116.271787);
coordinates[3] = CLLocationCoordinate2DMake(40.038745,116.275134);

// 计算最小外接区域
QCoordinateRegion region = QBoundingCoordinateRegionWithCoordinates(coordinates, 4);
    
// 将region转为maprect
QMapRect maprect = QMapRectForCoordinateRegion(region);

/**
 * @brief 根据边界留宽显示限制地图区域范围(2D北朝上场景时)
 * @param mapRect 待调整的地理范围
 * @param mode    限制地区区域的对齐方式，分等宽对齐和等高对齐
 */
[self.mapView setLimitMapRect:maprect mode:QMapLimitRectFitWidth];
```

限制区域显示的限制方式 QMapLimitRectFitMode，分别以区域宽度为参考值和以区域高度为参考值：

| 限制模式 | 说明 |
| --- | --- |
| QMapLimitRectFitWidth | 此模式会以 mapRect宽度为参考值限制地图的控制区域，保证横向区域完全展示 |
| QMapLimitRectFitHeight | 此模式会以 mapRect高度为参考值限制地图的控制区域，保证纵向区域完全展示 |

当传入的mapRect的值都为0时，即可取消区域限制，示例如下：

```objC
[self.mapView setLimitMapRect:QMapRectMake(0, 0, 0, 0) mode:QMapLimitRectFitWidth];
```

---

#### 常见用法

将地图的显示范围固定在一个区域，通过拖动地图也无法离开这个区域，如将区域固定在腾讯北京总部大楼：

```objC
[self.mapView setLimitMapRect:rectangle.boundingMapRect mode:QMapLimitRectFitWidth];
```

![](https://p.qpic.cn/lbsconsole/0/bfc7dc43cb8cf098acf5b2606a3c84c1/0)

### 1.17 绘制点标记

最后更新时间:2025-06-23

---

#### 点标记

点标记，即Annotation，用于在地图中标记位置，如POI位置、车辆位置等带有位置属性的事物。

腾讯地图SDK点标记功能分为两个部分，点标记数据对象(Annotation)和点标记的信息窗(CalloutView)。

Annotation和CalloutView提供了默认样式，同时也可以自定义样式。

##### 一、添加默认样式点标记

SDK提供了默认的点标记数据对象(QPointAnnotation)和默认的大头针样式点标注View(QPinAnnotationView)，基本使用步骤如下：

1. 创建点标记数据对象，QPointAnnotation提供了点标记的位置、标题等信息：  
    <!--CODEINLINE-->  
    QPointAnnotation *pointAnnotation = [[QPointAnnotation alloc] init];  
    pointAnnotation.coordinate = CLLocationCoordinate2DMake(40.040219, 116.273348);  
    // 点标注的标题  
    pointAnnotation.title = @"腾讯";  
    // 副标题  
    pointAnnotation.subtitle = @"腾讯北京总部";  
    // 将点标记添加到地图中  
    [self.mapView addAnnotation:pointAnnotation];  
    <!--/CODEINLINE-->

2. 实现`<QMapViewDelegate>`协议的`mapView:viewForAnnotation:`方法，创建点标注：  
    <!--CODEINLINE-->  
    - (QAnnotationView *)mapView:(QMapView *)mapView viewForAnnotation:(id<QAnnotation>)annotation {  
    if ([annotation isKindOfClass:[QPointAnnotation class]]) {  
    static NSString *annotationIdentifier = @"pointAnnotation";  
    QPinAnnotationView *pinView = (QPinAnnotationView *)[self.mapView dequeueReusableAnnotationViewWithIdentifier:annotationIdentifier];  
    if (pinView == nil) {  
    pinView = [[QPinAnnotationView alloc] initWithAnnotation:annotation reuseIdentifier:annotationIdentifier];  
    pinView.canShowCallout = YES;  
    }  
    return pinView;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
3. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/a408512cd4c397b76097875ea52a4925/0)

##### 二、自定义样式点标记

腾讯地图SDK可以自定义点标记样式，包括自定义点标记和自定义点标记信息窗口：

###### 1、自定义点标记图标

如果默认的点标记样式无法满足需求，可以在创建QPinAnnotationView时自定义点标记图标：

```objC
// 修改点标记图标
pinView.image = [UIImage imageNamed:@"greenPin"];
```

效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/a408512cd4c397b76097875ea52a4925/0)

###### 2、自定义信息窗口

通过自定义信息窗口，可以展示更多标记点的信息，步骤如下：

自定义信息窗口类，示例代码如下：

```objC
#import <UIKit/UIKit.h>
	
@interface CustomCalloutView : UIView
// 图标
@property (nonatomic, strong) UIImage *image;
// 标题
@property (nonatomic, strong) NSString *title;
// 地址
@property (nonatomic, strong) NSString *address;
@end
	
	
#import "CustomCalloutView.h"
	
@interface CustomCalloutView ()
@property (nonatomic, strong) UILabel *titleLabel;
@property (nonatomic, strong) UILabel *addressLabel;
@property (nonatomic, strong) UIImageView *coverImageView;
@end
	
@implementation CustomCalloutView
	
- (instancetype)initWithFrame:(CGRect)frame {
    if (self = [super initWithFrame:frame]) {
        self.backgroundColor = [UIColor colorWithRed:124/255.0 green:238/255.0 blue:240/255.0 alpha:1];
        [self initSubviews];
    }
    return self;
}
	
- (void)initSubviews {
    CGFloat margin = 5;
    
    // 图标控件
    self.coverImageView = [[UIImageView alloc] initWithFrame:CGRectMake(margin, margin, 50, 50)];
    [self addSubview:self.coverImageView];
    
    // 标题控件
    self.titleLabel = [[UILabel alloc] initWithFrame:CGRectMake(margin * 2 + 50, margin, 50, 20)];
    self.titleLabel.font = [UIFont systemFontOfSize:15];
    self.titleLabel.textColor = [UIColor blackColor];
    [self addSubview:self.titleLabel];
    
    // 地址控件
    self.addressLabel = [[UILabel alloc] initWithFrame:CGRectMake(margin * 2 + 50, 35, 50, 20)];
    self.addressLabel.font = [UIFont systemFontOfSize:12];
    self.addressLabel.textColor = [UIColor blackColor];
    [self addSubview:self.addressLabel];
}
	
- (void)setTitle:(NSString *)title {
    _title = title;
    self.titleLabel.text = title;
}
	
- (void)setAddress:(NSString *)address {
    _address = address;
    self.addressLabel.text = address;
}
	
- (void)setImage:(UIImage *)image {
    _image = image;
    self.coverImageView.image = image;
}
	
@end
```

在创建Annotation时，指定customCalloutView属性，示例代码如下：

```objC
- (QAnnotationView *)mapView:(QMapView *)mapView viewForAnnotation:(id<QAnnotation>)annotation
{
    if ([annotation isKindOfClass:[QPointAnnotation class]])
    {
        static NSString *pointReuseIndetifier = @"pointReuseIndetifier";
        
        QPinAnnotationView *annotationView = (QPinAnnotationView *)[self.mapView dequeueReusableAnnotationViewWithIdentifier:pointReuseIndetifier];
        
        // 取出自定义信息窗口控件
        CustomCalloutView *customCalloutView = (CustomCalloutView *)annotationView.customCalloutView;
        
        if (annotationView == nil)
        {
            annotationView = [[QPinAnnotationView alloc] initWithAnnotation:annotation reuseIdentifier:pointReuseIndetifier];
            annotationView.canShowCallout = YES;
            
            // 如果annotationView为新创建，同时创建customCalloutView并赋值
            customCalloutView = [[CustomCalloutView alloc] initWithFrame:CGRectMake(0, 0, 15 + 100, 10 + 50)];
            annotationView.customCalloutView = customCalloutView;
        }
        
        customCalloutView.image = [UIImage imageNamed:@"good"];
        customCalloutView.title = annotation.title;
        customCalloutView.address = annotation.subtitle;
            
        return annotationView;
    }
    
    return nil;
}
```

效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/0c69f7c4671c1c4fdd8131da98eabf1c/0)

##### 三、点标记的删除和批量操作

单独添加一个点标记，已经在添加默认样式点标记中介绍了，本小结将介绍如何删除单个点标记、批量添加点标记和批量删除点标记。

1. 删除单个点标记：  
    <!--CODEINLINE-->  
    [self.mapView removeAnnotation:annotation];  
    <!--/CODEINLINE-->
2. 批量添加点标记：  
    <!--CODEINLINE-->  
    [self.mapView addAnnotations:annotationArray];  
    <!--/CODEINLINE-->
3. 批量删除点标记  
    <!--CODEINLINE-->  
    [self.mapView removeAnnotations:annotationArray];  
    <!--/CODEINLINE-->

##### 四、点标记的动画效果和拖拽效果

点标记在添加到地图中时，可以添加动画效果，点标记会添加掉落动画：

```objC
annotationView.animatesDrop = YES;
```

通过对点标记进行长按手势，可以将点标记拖动到其他的位置：

```objC
annotationView.draggable = YES;
```

##### 五、点标记的事件监听

点标记默认可以响应点击事件并切换到选中状态，事件响应可以控制开启、关闭。实现&lt;QMapViewDelegate>中的代理方法，可以监听点标记的事件。

1. 点标记的事件响应开关：  
    <!--CODEINLINE-->  
    // 默认为YES, 当为NO时view忽略触摸事件  
    annotationView.enable = NO;  
    // 获取当前点标记是否处于选中状态  
    if (annotationView.selected) {  
    ...  
    }  
    <!--/CODEINLINE-->
2. 点标注的监听方法  
    <!--CODEINLINE-->  
    // 当mapView新添加annotation views时，调用此接口  
    - (void)mapView:(QMapView *)mapView didAddAnnotationViews:(NSArray<QAnnotationView *> *)views;  
    // 当选中一个annotation view时，调用此接口  
    - (void)mapView:(QMapView *)mapView didSelectAnnotationView:(QAnnotationView *)view;  
    // 当取消选中一个annotation view时，调用此接口  
    - (void)mapView:(QMapView *)mapView didDeselectAnnotationView:(QAnnotationView *)view;  
    // 拖动annotationView时view的状态变化  
    - (void)mapView:(QMapView *)mapView annotationView:(QAnnotationView *)view didChangeDragState:(QAnnotationViewDragState)newState  
    fromOldState:(QAnnotationViewDragState)oldState;  
    <!--/CODEINLINE-->
3. 点标注的拖动状态：QAnnotationViewDragState  
    状态  
    说明  
    QAnnotationViewDragStateNone  
    静止状态  
    QAnnotationViewDragStateStarting  
    开始拖动  
    QAnnotationViewDragStateDragging  
    拖动中  
    QAnnotationViewDragStateCanceling  
    取消拖动  
    QAnnotationViewDragStateEnding  
    拖动结束

##### 六、点标记与地图POI元素的碰撞

腾讯地图SDK自4.4.1版本起，支持点标记与地图POI元素的碰撞功能，当开启碰撞功能时，与点标记重合的POI元素将会被隐藏，示例代码如下：

```ObjC
/**
 * @enum QAnnotationViewCollisionType
 *  QAnnotationView的碰撞类型
 */
/*
typedef enum {
    QAnnotationViewCollisionTypeNone,
    QAnnotationViewCollisionWithLabel = 1,        /// 可以与地图POI元素碰撞
} QAnnotationViewCollisionType;
*/

- (QAnnotationView *)mapView:(QMapView *)mapView viewForAnnotation:(id<QAnnotation>)annotation {
    static NSString *annotationId = @"id";
    
    QPinAnnotationView *pinView = [mapView dequeueReusableAnnotationViewWithIdentifier:annotationId];
    if (pinView == nil) {
        pinView = [[QPinAnnotationView alloc] initWithAnnotation:annotation reuseIdentifier:annotationId];
        pinView.collisionType = QAnnotationViewCollisionWithLabel;
    }
    
    return pinView;
}
```

示例图如下（左侧为开启碰撞，右侧为关闭碰撞）：

![](https://p.qpic.cn/lbsconsole/0/ed6d54853012cba392462f4620e5fe32/0)

##### 七、常用方法

###### 1、调增地图显示范围，使其显示范围内的所有点标记：

1. 获取构成Annotation、Polyline和多边形的的坐标
2. 计算这些坐标构成的最小外接region
3. 更新地图显示region

```objC
// 点标注坐标
CLLocationCoordinate2D coordinates[4];
coordinates[0] = CLLocationCoordinate2DMake(40.041554,116.271508);
coordinates[1] = CLLocationCoordinate2DMake(40.041652,116.274619);
coordinates[2] = CLLocationCoordinate2DMake(40.03863,116.271787);
coordinates[3] = CLLocationCoordinate2DMake(40.038745,116.275134);
    
// 计算最小外接区域
QCoordinateRegion region = QBoundingCoordinateRegionWithCoordinates(coordinates, 4);
// 更新可见region
[self.mapView setRegion:region edgePadding:UIEdgeInsetsZero animated:YES];
```

4. 效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/ff62718b19b490ba917cfec31230532a/0)

###### 2、设置地图使其可以显示数组中所有的点标记

SDK提供了`showAnnotations:edgePadding:animated:`方法，可自动调整地图显示范围以容纳所有点标记：

- 当只有一个点标记时，将其作为地图的中心点
- 当存在多个点标记时，计算最小外接矩形并显示

```objC
// 创建点标记数组
NSArray<id<QAnnotation>> *annotations = @[annotation1, annotation2, annotation3];

// 显示所有点标记（带20pt边距）
[self.mapView showAnnotations:annotations 
                  edgePadding:UIEdgeInsetsMake(20, 20, 20, 20) 
                     animated:YES];
```

##### 八、常见问题

1. 多个点标记距离较近，出现相互覆盖的情况  
    AnnotationView提供了zIndex属性，该值默认为0，值大的会覆盖在值小的上面。
2. 如何添加海量点标记  
    Marker是绘制在地图之上的图片资源，当使用海量的Marker数据时，为了性能体验，建议使用[点聚合](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/utilsCluster)来辅助显示

### 1.18 绘制线

最后更新时间:2025-05-19

---

折线类QPolyline，由一组经纬度坐标组成，并以有序序列形式建立一系列的线段。本节介绍绘制折线的各个基本用法

#### 一、基础线绘制

##### 1、绘制折线

绘制折线需要使用两个基本的类：折线数据类QPolyline、折线视图类QPolylineView，基本使用步骤如下：

i. 创建QPolyline数据对象：

```objC
// 创建折线起始点、折点坐标
CLLocationCoordinate2D polylineCoords[6];
polylineCoords[0].latitude = 39.984864;
polylineCoords[0].longitude = 116.305756;

polylineCoords[1].latitude = 39.983618;
polylineCoords[1].longitude = 116.305848;

polylineCoords[2].latitude = 39.982347;
polylineCoords[2].longitude = 116.305966;

polylineCoords[3].latitude = 39.982412;
polylineCoords[3].longitude = 116.308111;

polylineCoords[4].latitude = 39.984122;
polylineCoords[4].longitude = 116.308224;

polylineCoords[5].latitude = 39.984955;
polylineCoords[5].longitude = 116.308099;
	
// 根据坐标点创建折线数据对象
QPolyline *polyline = [QPolyline polylineWithCoordinates:polylineCoords count:6];
// 将折线数据对象添加到地图中
[self.mapView addOverlay:polyline];
```

ii. 实现&lt;QMapViewDelegate>协议的`mapView:(QMapView *)mapView viewForOverlay:`方法来创建折线视图：

```objC
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
	if ([overlay isKindOfClass:[QPolyline class]])
	{
		QPolylineView *polylineRender = [[QPolylineView alloc] initWithPolyline:overlay];
		// 设置线宽
		polylineRender.lineWidth   = 15;
		// 设置线段颜色
		polylineRender.strokeColor = [UIColor colorWithRed:0 green:0 blue:1 alpha:0.2];
		// 设置边框宽度
		polylineRender.borderWidth = 2;
		// 设置边框颜色
		polylineRender.borderColor = [UIColor grayColor];
		
		return polylineRender;
	}
	
	return nil;
}
```

iii. 效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/66b85e6586df07bd91a0e6b7a31a3923/0)

##### 2、绘制虚线

虚线的绘制方法与普通的折线绘制基本一样，不同的是在创建QPolylineView时，调用 `setLineDashPattern:` 方法设置虚线线段的样式，实线和虚线的线长序列(元素个数必须是偶数)，示例如下：

```objC
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QPolyline class]])
        {
        QPolylineView *polylineRender = [[QPolylineView alloc] initWithPolyline:overlay];
        polylineRender.lineWidth   = 6;
        polylineRender.strokeColor = [UIColor colorWithRed:1 green:0 blue:0 alpha:.8];
        
        // 设置overlay虚线样式
        [polylineRender setLineDashPattern:[NSArray<NSNumber*> arrayWithObjects:[NSNumber numberWithInt:30],[NSNumber numberWithInt:30],[NSNumber numberWithInt:30],[NSNumber numberWithInt:30], nil]];
        
        return polylineRender;
        }
    
    return nil;
}
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/36c7e3eb7d7c3b1024a64f3f3f708c8b/0)

#### 二、绘制纹理线

自定义纹理折线类QTexturePolyline，可以对构成折线的每条线段进行自定义。
自定义纹理折线支持使用纹理图片的方式填充折线的线段，图片应为以1像素为单位的多行的图片；若设置了纹理图片，设置线段颜色类型将无效。
自定义纹理折线还支持在线段中绘制箭头，表示路线的前进方向，基本使用方法如下例所示：

##### 1、纹理线属性

| 属性 | 说明 | 适用纹理类型 |
| --- | --- | --- |
| drawType | 默认为QTextureLineDrawType_SliceAsBackground. 添加完成后不支持修改 | – |
| useGradient | 是否使用渐变效果，渐变时, 以QSegmentColor的startIndex作为渐变点颜色标记位 | QTextureLineDrawType_ColorLine |
| segmentColor | 定义了各子线段的颜色，支持实时修改 | QTextureLineDrawType_ColorLine |
| styleTextureImage | 绘制线所采用的纹理，可为nil. 为nil时则采用默认样式的纹理 | 非QTextureLineDrawType_ColorLine |
| segmentStyle | 定义了各子线段的样式，支持实时修改 | 非QTextureLineDrawType_ColorLine |
| drawSymbol | 是否绘制箭头图标 | QTextureLineDrawType_SliceAsBackground，QTextureLineDrawType_ColorLine |
| symbolImage | 箭头图标。默认采用默认样式箭头 | QTextureLineDrawType_SliceAsBackground，QTextureLineDrawType_ColorLine |
| symbolGap | 箭头之间的间距. 单位：Point | QTextureLineDrawType_SliceAsBackground，QTextureLineDrawType_ColorLine |
| eraseColor | 擦掉时时采用的颜色. 默认为灰色(置灰) | QTextureLineDrawType_ColorLine |
| footprintStep | footprints之间的间距。 单位：Point | TextureLineDrawType_FootPrint |

##### 2、基础纹理线

i. 创建QPolyline的子类QRouteOverlay，用于保存折线的分段信息，示例如下：

```objC
@interface QRouteOverlay : QPolyline

- (id)initWithCoordinates:(CLLocationCoordinate2D *)coords count:(NSUInteger)count arrLine:(NSArray<QSegmentStyle*> *)arrLine;

// 保存折线每条线段的分段信息
@property(nonatomic, strong) NSMutableArray<QSegmentStyle *>* arrLine;

@end

@implementation QRouteOverlay

- (id)initWithCoordinates:(CLLocationCoordinate2D *)coordinateArray count:(NSUInteger)count arrLine:(NSArray<QSegmentStyle *> *)arrLine
{
	if (count == 0 || arrLine.count == 0) {
		return nil;
	}
	
	if (self = [super initWithCoordinates:coordinateArray count:count])
	{
		self.arrLine = [NSMutableArray array];
		[self.arrLine addObjectsFromArray:arrLine];
	}
	
	return self;
}

@end
```

ii. 添加分段纹理绘制折线数据：

```objC
const int COUNT = 6;
CLLocationCoordinate2D polylineCoords[COUNT];
polylineCoords[0].latitude = 39.984864;
polylineCoords[0].longitude = 116.305756;

polylineCoords[1].latitude = 39.983618;
polylineCoords[1].longitude = 116.305848;

polylineCoords[2].latitude = 39.982347;
polylineCoords[2].longitude = 116.305966;

polylineCoords[3].latitude = 39.982412;
polylineCoords[3].longitude = 116.308111;

polylineCoords[4].latitude = 39.984122;
polylineCoords[4].longitude = 116.308224;

polylineCoords[5].latitude = 39.984955;
polylineCoords[5].longitude = 116.308099;
	
NSMutableArray* routeLineArray = [NSMutableArray array];
// 创建分段样式
for (int i = 0; i < COUNT-1; i++)
{
	QSegmentStyle *subLine = [[QSegmentStyle alloc] init];
	subLine.startIndex = i;
	subLine.endIndex  = i+1;
	// 指定随机颜色: 如果使用了纹理图片，则取值为图片的像素值
	subLine.colorImageIndex = arc4random() % 6;
	[routeLineArray addObject:subLine];
}

// 创建分段纹理线段
QRouteOverlay *polyline = [[QRouteOverlay alloc] initWithCoordinates:polylineCoords count:COUNT arrLine:routeLineArray];

[self.mapView addOverlay:polyline];
```

iii. 实现代理方法，创建纹理折线视图，并开启箭头显示：

```objC
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
	if ([overlay isKindOfClass:[QRouteOverlay class]])
	{
		QRouteOverlay *ro = (QRouteOverlay*)overlay;
		QTexturePolylineView *polylineRender = [[QTexturePolylineView alloc] initWithPolyline:overlay];
		
		// 设置分段样式
		polylineRender.segmentStyle = ro.arrLine;
		
		if ([self.lines indexOfObject:overlay] == 0) {
			// 使用纹理图片
			polylineRender.styleTextureImage = [UIImage imageNamed:@"colorSample"];
		polylineRender.lineWidth = 10;
			// 开启箭头绘制
			polylineRender.drawSymbol = YES;
			// 设置箭头图片: 如果没有指定，则使用默认的箭头样式
			polylineRender.symbolImage = [UIImage imageNamed:@"arrow.png"];
			// 设置箭头之间的间距
			polylineRender.symbolGap = 30;
		}
		return polylineRender;
	}
	
	return nil
}
```

**注意**：绘制箭头纹理时`drawSymbol`需要设置为`YES`；`symbolImage`属性如果不设置则采用默认箭头样式

iv. 效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/a308a368ab647f54e1585f83cc22917b/0)

##### 3、 彩色线 (QTextureLineDrawType_ColorLine)

在mapView的绘制线代理方法中，创建`QTexturePolylineView`，设置`drawType`属性为`QTextureLineDrawType_ColorLine`可将线段设置不同的颜色

###### 基础彩色线

关键代码如下：

```objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QPolyline class]])
    {
		QPolyline *poly = (QPolyline*)overlay;
		QTexturePolylineView *polylineRender = [[QTexturePolylineView alloc] initWithPolyline:poly];	
		polylineRender.lineWidth = 11;	
		polylineRender.drawType = QTextureLineDrawType_ColorLine;
		polylineRender.segmentColor = [self createRandomSegmentColor:poly];
		return polylineRender;
    }
    
    return nil;
}

// 设置各线段颜色, 这里用的随机颜色
- (NSArray *)createRandomSegmentColor:(QPolyline *)line {
    int count = (int)line.pointCount;
    {
        NSMutableArray* segColors = [NSMutableArray array];
        for (int i = 0; i < count-1; i++) {
            QSegmentColor *style = [[QSegmentColor alloc] init];
            style.startIndex  = i;
            style.endIndex  = i+1;
#define randcolor   ((arc4random()%257)/255.0)
    
#define randomAlpha (((arc4random()% 10) + 5)/10.0)
            style.color = [UIColor colorWithRed:randcolor green:randcolor blue:randcolor alpha:randomAlpha];
            style.borderColor = [UIColor colorWithRed:randcolor green:randcolor blue:1 alpha:randomAlpha];
            [segColors addObject:style];
        }
        
        return segColors;
    }
}
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/d669c4120a6d2f2012d66bf1020d1658/0)

###### 渐变色线：

腾讯地图SDK自4.4.1版本开始，支持渐变色线功能，该功能可以在纹理折线
基础上实现线段颜色的渐变

基本使用步骤如下：
通过设置`useGradient`为`YES`

核心代码如下：

```objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay {
	if ([overlay isKindOfClass:[QPolyline class]]){
		QPolyline *poly = (QPolyline*)overlay;
		QTexturePolylineView *polylineRender = [[QTexturePolylineView alloc] initWithPolyline:poly];
		polylineRender.displayLevel = QOverlayLevelAboveLabels;
		polylineRender.lineWidth = 11;		
		polylineRender.useGradient = YES;
		polylineRender.drawType = QTextureLineDrawType_ColorLine;
		polylineRender.segmentColor = [self createRandomSegmentColor:poly];
		return polylineRender;
    }
    
    return nil;
}

- (NSArray *)createRandomSegmentColor:(QPolyline *)line {
    int count = (int)line.pointCount;
    {
        NSMutableArray* segColors = [NSMutableArray array];
        for (int i = 0; i < count-1; i++) {
            QSegmentColor *style = [[QSegmentColor alloc] init];
            style.startIndex  = i;
            style.endIndex  = i+1;
#define randcolor   ((arc4random()%257)/255.0)
            style.color = [UIColor colorWithRed:randcolor green:randcolor blue:randcolor alpha:1];
            [segColors addObject:style];
        }
        
        return segColors;
    }
}
```

效果如下

![](https://p.qpic.cn/lbsconsole/0/95feeaa28333d4bd0c2aab2c831569ae/0)

##### 4、 分段彩色线 (QTextureLineDrawType_SliceAsBackground)

将图片以1像素为单位按行切片，根据下标从图片选取1像素来绘制线路样式(最大支持16像素高)

核心代码如下：

```objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QPolyline class]])
    {
        QPolyline *poly = (QPolyline*)overlay;
        QTexturePolylineView *render = nil;
        render = [self createSliceTextureline:poly];
        return render;
    }
    return nil;
}

- (QTexturePolylineView *)createSliceTextureline:(QPolyline *)line {
    QPolyline *poly = (QPolyline*)line;
    QTexturePolylineView *polylineRender = [[QTexturePolylineView alloc] initWithPolyline:poly];
    polylineRender.drawType = QTextureLineDrawType_SliceAsBackground;
    polylineRender.displayLevel = QOverlayLevelAboveLabels;
    polylineRender.styleTextureImage = [UIImage imageNamed:@"color_texture.png"];
    polylineRender.lineWidth = 20;
    polylineRender.segmentStyle = [self creatRandonSegStyle:line];
    
    return polylineRender;
}

- (NSArray *)creatRandonSegStyle:(QPolyline *)line {
    NSMutableArray<QSegmentStyle*> *styles = [NSMutableArray array];
    for (int i = 0; i < line.pointCount - 1; i++)
    {
        QSegmentStyle *color = [[QSegmentStyle alloc] init];
        color.startIndex = i;
        color.endIndex = i + 1;
        // 这里以纹理图片index=8的像素行为例，该像素是一个渐变效果
        color.colorImageIndex = 8;
        
        [styles addObject:color];
    }
    
    return styles;
}
```

纹理图片放大如图（实际每行高度为1像素）

![](https://p.qpic.cn/lbsconsole/0/761b1fd897c3a58f5ac0d7cf1b7d4c1b/0)

效果如下

![](https://p.qpic.cn/lbsconsole/0/de27418e29d0ecfb67163eb8b4acf2b2/0)

**区别**：相较于`QTextureLineDrawType_ColorLine`，`QTextureLineDrawType_SliceAsBackground`可绘制更丰富的效果

##### 5、 重复图片纹理线 (QTextureLineDrawType_RepeatDraw)

重复绘制整个图片

主要代码如下

```objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QPolyline class]])
    {
        QPolyline *poly = (QPolyline*)overlay;
        QTexturePolylineView *render = [self createRepeatDrawTexturePolylineView:poly];
        return render;
    }
    
    return nil;
}

- (QTexturePolylineView *)createRepeatDrawTexturePolylineView:(id<QOverlay>)overlay
{
    if (overlay == nil) return nil;
    
    QTexturePolylineView *polylineView = [[QTexturePolylineView alloc] initWithPolyline:overlay];
    polylineView.drawType = QTextureLineDrawType_RepeatDraw;
    polylineView.displayLevel = QOverlayLevelAboveLabels;
    polylineView.lineWidth = 20;
    
    QPolyline *polyline = (QPolyline *)overlay;
    NSMutableArray<QSegmentStyle*> *styles = [NSMutableArray array];
    for (int i = 0; i < polyline.pointCount - 1; i++)
    {
        QSegmentStyle *color = [[QSegmentStyle alloc] init];
        color.startIndex = i;
        color.endIndex = i + 1;
        [styles addObject:color];
    }
    
    polylineView.segmentStyle = styles;
    
    polylineView.styleTextureImage = [UIImage imageNamed:@"foot.png"];
    
    return polylineView;
}
```

效果如下

![](https://p.qpic.cn/lbsconsole/0/3896c44c9c2aa607369f56d802f1eb76/0)

##### 6、 足迹纹理线 (QTextureLineDrawType_FootPrint)

以足迹的形式重复绘制整个图片

关键代码

```objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QPolyline class]])
    {
        QPolyline *poly = (QPolyline*)overlay;
        QTexturePolylineView *render = [self createFootprintTexturePolylineView:poly];
        return render;
    }
    
    return nil;
}

- (QTexturePolylineView *)createFootprintTexturePolylineView:(id<QOverlay>)overlay
{
    if (overlay == nil) return nil;
    
    QTexturePolylineView *polylineView = [[QTexturePolylineView alloc] initWithPolyline:overlay];
    polylineView.drawType = QTextureLineDrawType_FootPrint;
    polylineView.displayLevel = QOverlayLevelAboveLabels;
    polylineView.lineWidth = 20;
    
    QPolyline *polyline = (QPolyline *)overlay;
    NSMutableArray<QSegmentStyle*> *styles = [NSMutableArray array];
    for (int i = 0; i < polyline.pointCount - 1; i++)
    {
        QSegmentStyle *color = [[QSegmentStyle alloc] init];
        color.startIndex = i;
        color.endIndex = i + 1;
        
        color.colorImageIndex = i % 10;
        
        [styles addObject:color];
    }
    
    polylineView.segmentStyle = styles;
    
    polylineView.styleTextureImage = [UIImage imageNamed:@"foot.png"];
    
    return polylineView;
}
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/27ef417dccfbb594501145715c28ef3e/0)

#### 三、折线的擦除与置灰

擦除与置灰功能，必须在自定义纹理折线的基础上使用。该功能可以擦除折线中的某一条线段，或者将其置灰，示例代码如下：

```objC
// 创建线, 参考：添加分段纹理绘制折线数据
self.polyline = [[QRouteOverlay alloc] initWithCoordinates:polylineCoords count:COUNT arrLine:routeLineArray];

//擦除路线
-(void) handleEraseLine
{
    QTexturePolylineView *polylineView = (QTexturePolylineView *)[self.mapView viewForOverlay:self.polyline];
    [polylineView eraseFromStartToCurrentPoint:CLLocationCoordinate2DMake(39.984955, 116.308099) searchFrom:1 toColor:YES];
}

//置灰路线
- (void)handleTestAction
{
    QTexturePolylineView *polylineView = (QTexturePolylineView *)[self.mapView viewForOverlay:self.lines.firstObject];
    
    [polylineView eraseFromStartToCurrentPoint:CLLocationCoordinate2DMake(39.948517, 116.484256) searchFrom:1 toColor:NO];
    
    self.navigationItem.rightBarButtonItems.firstObject.enabled = NO;
}
```

效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/a308a368ab647f54e1585f83cc22917b/0)

![](https://p.qpic.cn/lbsconsole/0/2939997e4e1c987ada82440d01dc7d27/0)

![](https://p.qpic.cn/lbsconsole/0/8337905782f3d6b54ef12b3b17cf5f6e/0)

#### 四、动态路名

在创建QPolylineView时，text属性用于在折现线段上面绘制文字，可以用来显示路名。基本使用步骤如下：

1. 创建分段文字  
    <!--CODEINLINE-->  
    // 创建分段文字  
    NSMutableArray *segments = [NSMutableArray array];  
    for (int i = 0; i < 5; i++) {  
    QSegmentText *text = [[QSegmentText alloc] init];  
    text.name = [NSString stringWithFormat:@"第%i条线", i + 1];  
    text.startIndex = i;  
    text.endIndex = i + 1;  
    [segments addObject:text];  
    }  
    <!--/CODEINLINE-->
2. 创建文字样式  
    <!--CODEINLINE-->  
    // 创建样式  
    QTextStyle *style = [[QTextStyle alloc] init];  
    // 设置优先级为normal, 可以被其他高优先级的线遮盖  
    style.priority = QTextPriority_High;  
    style.textColor = [UIColor blackColor];  
    style.strokeColor = [UIColor whiteColor];  
    style.fontSize = 14;  
    <!--/CODEINLINE-->
3. 创建QText对象，调整polylineView的显示层级，并设置文字  
    <!--CODEINLINE-->  
    // 创建QText  
    QText *text = [[QText alloc] initWithSegments:segments];  
    // 设置显示等级: 需要设置为 QOverlayLevelAboveBuildings 或 QOverlayLevelAboveRoads  
    polylineView.displayLevel = QOverlayLevelAboveRoads;  
    // 设置文字  
    polylineView.text = text;  
    <!--/CODEINLINE-->
4. 效果如图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/2bbd28e83f1d7c89d398d475f44b2049/0)  
    **注：如果线段的长度小于线上的文字长度，字会被隐藏，如图：**  
    ![](https://p.qpic.cn/lbsconsole/0/a0eeed37d1360e6ba5c59639ec94b0df/0)  
    
#### 五、线的点击事件

实现&lt;QMapViewDelegate>中的`mapView: didTapOverlay:`方法，点击折线覆盖物时调用该方法，示例代码如下：

```objC
- (void)mapView:(QMapView *)mapView didTapOverlay:(id<QOverlay>)overlay {
    if ([overlay isKindOfClass:[QPolyline class]]) {
        NSLog(@"折线点击事件");
    }
}
```

#### 六、折线的更新

地图SDK4.3.9版本增加了线段更新功能，在之前版本中如果想要更改线段的坐标，需要先将原线段移除，然后创建新的QPolylineView对象。通过该能力可以解决频繁的修改线路，以致QPolylineView重复删除、添加造成的性能问题。

##### 1、QPolylineView的更新

对于普通的线覆盖物，获取新的坐标点串，然后传入对应的个数，即可刷新该线覆盖物，示例代码如下：

```ObjC
// 创建新的坐标点数组
CLLocationCoordinate2D polylineCoords[6];
polylineCoords[0].latitude = 39.9542;
polylineCoords[0].longitude = 116.324;
	
polylineCoords[1].latitude = 39.9542;
polylineCoords[1].longitude = 116.444;
	
polylineCoords[2].latitude = 39.9142;
polylineCoords[2].longitude = 116.454;
	
polylineCoords[3].latitude = 39.9142;
polylineCoords[3].longitude = 116.334;
	
polylineCoords[4].latitude = 39.8542;
polylineCoords[4].longitude = 116.334;
	
polylineCoords[5].latitude = 39.8542;
polylineCoords[5].longitude = 116.434;

// 更新构成PolylineView的坐标
[_polylineView updateOverlayPoints:polylineCoords pointCount:6];
```

##### 2、QTexturePolylineView

更新多段线覆盖物的时候，应当注意同时修改其线段对应的样式。如多段线覆盖物结尾新加一段线，修改示例如下：

```ObjC
CLLocationCoordinate2D polylineCoords[5];
polylineCoords[0].latitude = 39.9442;
polylineCoords[0].longitude = 116.324;

polylineCoords[1].latitude = 39.9442;
polylineCoords[1].longitude = 116.444;

polylineCoords[2].latitude = 39.9042;
polylineCoords[2].longitude = 116.454;

polylineCoords[3].latitude = 39.9042;
polylineCoords[3].longitude = 116.334;

// 新加的点
polylineCoords[4].latitude = 39.8442;
polylineCoords[4].longitude = 116.334;

// 获取需要修改的线覆盖物
QTexturePolylineView *pv = (QTexturePolylineView *)[self.mapView viewForOverlay:self.testLine];
// 修改线的样式
NSMutableArray *sg = [[NSMutableArray alloc] init];

QSegmentStyle *style = [[QSegmentStyle alloc] init];
style.startIndex = 0;
style.endIndex = 1;
style.colorImageIndex = 2;

[sg addObject:style];

QSegmentStyle *style2 = [[QSegmentStyle alloc] init];
style2.startIndex = 1;
style2.endIndex = 2;
style2.colorImageIndex = 4;

[sg addObject:style2];

QSegmentStyle *style3 = [[QSegmentStyle alloc] init];
style3.startIndex = 2;
style3.endIndex = 3;
style3.colorImageIndex = 5;

[sg addObject:style3];

// 新增的线段样式 QSegmentStyle *style4 = [[QSegmentStyle alloc] init];
style4.startIndex = 3;
style4.endIndex = 4;
style4.colorImageIndex = 6;

[sg addObject:style4];

// 更新坐标点信息 
[pv updateOverlayPoints:polylineCoords pointCount:5];

// 更新线段样式
pv.segmentStyle = sg;
```

线段的坐标点删除更新和上面示例同理。

#### 七、常见问题

1. 折线正常显示，但是路名文字没有显示：  
    需保证最上层显示的文本信息中QTextStyle的priority属性为`QTextPriority_High`，以及对应的polylineView的displayLevel属性为`QOverlayLevelAboveRoads`或者`QOverlayLevelAboveBuildings`。
2. 两条折线的路名文字发生重叠如何解决：  
    当绘制的两个polylineView相交时，两个polylineView的文本信息便有可能发生碰撞。需要显示的文本信息需将QTextStyle的priority属性设置为`QTextPriority_High`，不需要显示的文本信息则将QTextStyle的priority属性设置为`QTextPriority_Normal`。文本信息显示样式支持动态修改。

### 1.19 绘制弧线

最后更新时间:2025-03-25

---

弧线类QArc，在起点、终点的经纬度坐标基础上，可以通过途经点坐标或弧线的弧度来构成。本节介绍绘制弧线基本用法。

#### 一、通过途经点坐标绘制弧线

绘制弧线需要使用两个基本的类：弧线数据类QArc、弧线视图类QArcView，基本使用步骤如下：

1. 创建QArc数据对象：  
    <!--CODEINLINE-->  
    // 起点、终点、途经点坐标  
    CLLocationCoordinate2D startPoint = CLLocationCoordinate2DMake(39.89491,116.322056);  
    CLLocationCoordinate2D endPoint = CLLocationCoordinate2DMake(22.547,114.085947);  
    CLLocationCoordinate2D passedPoint = CLLocationCoordinate2DMake(32.059352,118.796623);  
    // 添加弧线  
    QArc *arc1 = [[QArc alloc] initWithStartPoint:startPoint  
    endPoint:endPoint  
    passedPoint:passedPoint];  
    // 将弧线数据添加到地图中  
    [self.mapView addOverlay:arc1];  
    <!--/CODEINLINE-->
2. 实现&lt;QMapViewDelegate>协议的`mapView:(QMapView *)mapView viewForOverlay:`方法来创建弧线视图：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QArc class]])  
    {  
    QArcView *arcView = [[QArcView alloc] initWithArc:overlay];  
    // 设置线宽  
    arcView.lineWidth = 3;  
    // 设置弧线颜色  
    arcView.strokeColor = [UIColor colorWithRed:70/255.0 green:119/255.0 blue:223/255.0 alpha:.8];  
    return arcView;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
3. 效果如图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/bf211de8eb7cc562a107c7d1e22bda7f/0)

#### 二、通过弧度绘制弧线

除了通过途经点坐标的方法绘制弧线之外，SDK还支持通过弧度的方式来绘制弧线，示例如下：

```objC
- (void)setupArc {
    // 添加Annotation
    CLLocationCoordinate2D startPoint  =    CLLocationCoordinate2DMake(39.89491,116.322056);
    CLLocationCoordinate2D endPoint    =    CLLocationCoordinate2DMake(22.547,114.085947);
    
    // 添加弧线
    QArc *arc1 = [[QArc alloc] initWithStartPoint:startPoint
                                         endPoint:endPoint tangentAngle:30];
    [self.mapView addOverlay:arc1];
}
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/326d15bec3537b5712dbf36eba7e673e/0)

### 1.20 绘制面

最后更新时间:2025-06-23

---

面图形，是由地图上一组线段组成的封闭图形，包括多边形和圆，用户可以描边、填充颜色等属性。
绘制面的基本绘制需要两个类，数据类(QPolygon、QCircle)提供绘制视图所需的数据，图形视图(QPolygonView、QCircleView)则使用数据来绘制图形。

#### 一、多边形

##### 1、创建多边形

在地图中使用QPolygon和QPolygonView绘制多边形的基本步骤如下：

1. 创建数据类QPolygon：  
    <!--CODEINLINE-->  
    CLLocationCoordinate2D coordinates[7];  
    coordinates[0].latitude = 39.984864;  
    coordinates[0].longitude = 116.305756;  
    coordinates[1].latitude = 39.983618;  
    coordinates[1].longitude = 116.305848;  
    coordinates[2].latitude = 39.982347;  
    coordinates[2].longitude = 116.305966;  
    coordinates[3].latitude = 39.982412;  
    coordinates[3].longitude = 116.308111;  
    coordinates[4].latitude = 39.984122;  
    coordinates[4].longitude = 116.308224;  
    coordinates[5].latitude = 39.984955;  
    coordinates[5].longitude = 116.308099;  
    coordinates[6].latitude = 39.984864;  
    coordinates[6].longitude = 116.305756;  
    QPolygon *polygon = [QPolygon polygonWithCoordinates:coordinates count:7];  
    [self.mapView addOverlay:polygon];  
    <!--/CODEINLINE-->

2. 实现&lt;QMapViewDelegate>的`mapView: viewForOverlay:`方法，创建QPolygonView：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QPolygon class]])  
    {  
    QPolygonView *polygonRender = [[QPolygonView alloc] initWithPolygon:overlay];  
    // 设置线宽  
    polygonRender.lineWidth = 4;  
    // 设置描边颜色  
    polygonRender.strokeColor = [UIColor redColor];  
    // 设置填充颜色  
    polygonRender.fillColor = [[UIColor greenColor] colorWithAlphaComponent:0.5];  
    return polygonRender;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
3. 效果如图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/407edc894676c69604fc50785a34d955/0)

##### 2、多边形虚线边框

地图SDK在4.4.0版本中 QPolygonView 新增了 lineType 属性来选择多边形的边框样式，使多边形的边框除了实线样式外，还支持虚线和点两种样式，属性说明如下：

| 属性 | 说明 |
| --- | --- |
| QOverlayStrokeType QOverlayStrokeType_Default | 实线边框，默认属性 |
| QOverlayStrokeType QOverlayStrokeType_Dash | 虚线边框 |
| QOverlayStrokeType QOverlayStrokeType_Dot | 圆点虚线 |

1. 绘制虚线：在创建 QPolygonView时，指定 lineType 为 QOverlayStrokeType_Dash，示例代码如下：  
    <!--CODEINLINE-->  
    polygonView.lineType = QOverlayStrokeType_Dash;  
    // 样式为QOverlayStrokeType_Dash时, lineDashPattern为实线和虚线的线长序列（元素个数必须是偶数）  
    polygonView.lineDashPattern = @[@20, @20];  
    <!--/CODEINLINE-->

2. 绘制点：在创建 QPolygonView时，指定 lineType 为 QOverlayStrokeType_Dot，示例代码如下：  
    <!--CODEINLINE-->  
    polygonView.lineType = QOverlayStrokeType_Dot;  
    // 样式为QOverlayStrokeType_Dot时, textureGap为圆点的密集度  
    polygonView.textureGap = 10;  
    <!--/CODEINLINE-->  
    **注：绘制圆点虚线时，如果`lineWidth`太小，圆点效果不明显**  
    
3. 绘制自定义纹理虚线：绘制QOverlayStrokeType_Dot类型虚线时，可以通过设置styleTextureImage属性指定自定义图片来绘制，示例代码如下  
    <!--CODEINLINE-->  
    view.styleTextureImage = [UIImage imageNamed:@"foot.png"];  
    <!--/CODEINLINE-->
4. 示例图片如下：  
    ![](https://p.qpic.cn/lbsconsole/0/a6a6588bd5064ac5de33fa881ffbb52a/0)  
    ![](https://p.qpic.cn/lbsconsole/0/5dd60e71e4da057f03452c8be6c17d45/0)  
    ![](https://p.qpic.cn/lbsconsole/0/dedc6b2c289a83dcb2931153ae199f35/0)

##### 3、批量添加多边形

地图SDK在6.4.0版本新增批量添加多边形功能，可一次性添加多个多边形：

```objC
// 创建多边形数组
NSMutableArray<QPolygon *> *polygons = [NSMutableArray array];

// 多边形1
CLLocationCoordinate2D coords1[3] = {
    CLLocationCoordinate2DMake(39.9442, 116.514),
    CLLocationCoordinate2DMake(39.9442, 116.574),
    CLLocationCoordinate2DMake(39.8642, 116.574)
};
QPolygon *polygon1 = [QPolygon polygonWithCoordinates:coords1 count:3];
[polygons addObject:polygon1];

// 多边形2
CLLocationCoordinate2D coords2[4] = {
    CLLocationCoordinate2DMake(39.9242, 116.504),
    CLLocationCoordinate2DMake(39.9242, 116.554),
    CLLocationCoordinate2DMake(39.8742, 116.554),
    CLLocationCoordinate2DMake(39.8742, 116.504)
};
QPolygon *polygon2 = [QPolygon polygonWithCoordinates:coords2 count:4];
[polygons addObject:polygon2];

// 批量添加
[self.mapView addMultiPolygons:polygons];
```

**注意事项**：

1. 仅支持不带洞和不带描边的多边形（设置描边属性无效）
2. 代理方法中避免设置`strokeColor`/`lineWidth`等描边属性：

```objC
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QPolygon class]]) {
        QPolygonView *view = [[QPolygonView alloc] initWithPolygon:overlay];
        // 仅设置填充色有效
        view.fillColor = [[UIColor blueColor] colorWithAlphaComponent:0.3];
        return view;
    }
    return nil;
}
```

#### 二、圆形

在地图中使用QCircle和QCircleView绘制多边形的基本步骤如下：

1. 创建QCircle只需要提供圆心坐标以及圆半径(米)即可，示例如下：  
    <!--CODEINLINE-->  
    QCircle *circle = [QCircle circleWithCenterCoordinate:CLLocationCoordinate2DMake(39.8842, 116.264) radius:4000];  
    [self.mapView addOverlay:circle];  
    <!--/CODEINLINE-->

2. 实现&lt;QMapViewDelegate>的`mapView: viewForOverlay:`方法，创建QCircleView：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QCircle class]])  
    {  
    QCircleView *circleView = [[QCircleView alloc] initWithCircle:overlay];  
    circleView.lineWidth = 3;  
    circleView.strokeColor = [UIColor colorWithRed:.2 green:.1 blue:.1 alpha:.8];  
    circleView.fillColor = [[UIColor blueColor] colorWithAlphaComponent:0.2];  
    return circleView;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
3. 效果如图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/4ab7c5ba2ca96aaaa2f28b2cfb14de88/0)

#### 三、面覆盖物的更新

地图SDK4.3.9版本增加了线段更新功能，在之前版本中如果想要更改面覆盖物的位置、构成坐标，需要将原覆盖物删除然后重新创建。通过该能力可以解决频繁的移动面覆盖物，导致QPolygonView和QCircleView重复删除、添加造成的性能问题。

##### 1、QPolygonView

多边形覆盖物通过传入新的坐标点串数据和对应的count即可修改。

```ObjC
CLLocationCoordinate2D coordinates[5];
coordinates[0].latitude = 39.9442;
coordinates[0].longitude = 116.514;

coordinates[1].latitude = 39.9442;
coordinates[1].longitude = 116.574;

coordinates[2].latitude = 39.8642;
coordinates[2].longitude = 116.574;

coordinates[3].latitude = 39.8142;
coordinates[3].longitude = 116.514;
// 新加的点
coordinates[4].latitude = 39.806979;
coordinates[4].longitude = 116.461366;

QPolygonView *polygonView = (QPolygonView *)[self.mapView viewForOverlay:self.myPolygon];

// 更新坐标点
[polygonView updateOverlayPoints:coordinates pointCount:5];
```

**注：当删除polygon的坐标点时，如果坐标点个数小于3，则修改无效**

效果如下

![](https://p.qpic.cn/lbsconsole/0/d012db6dfb598fc516c73cf8f54fb90c/0)

##### 2、QCircleView

圆形覆盖物现支持修改圆心的坐标，只需传入一个坐标点即可，多于一个，按第一个点数据更新圆心位置。

```ObjC
QCircleView *cv = (QCircleView *)[self.mapView viewForOverlay:self.testCircle];

CLLocationCoordinate2D circleCenter[1];
circleCenter[0].latitude = 39.9442;
circleCenter[0].longitude = 116.324;

// 更新半径
cv.circle.radius = 5000;
// 更新坐标点
[cv updateOverlayPoints:circleCenter pointCount:1];
```

#### 四、常见问题

1. 为什么多边形的连线是中间交叉的？  
    在创建QPolygon数据模型时，需要注意传入的坐标要按照顶点连接顺序传入，保证图形闭合时顶点连线不会交叉。

### 1.21 自定义瓦片图层

最后更新时间:2025-03-25

---

---

##### 什么是瓦片

瓦片是组成地图形貌的基本元素，腾讯地图SDK将世界地图在不同的缩放级别下，以高清256*256或者标准512*512为单元划分成地图瓦片数据。 除了内置的瓦片覆盖层（热力图、海外图、个性化图层等）之外，用户可以通过自定义QTileOverlay来实现添加自定义瓦片功能。

##### 关于地图坐标系和缩放级别

腾讯地图坐标是使用GCJ-02坐标（投影坐标系），您可以使用腾讯坐标转换服务将其他坐标系坐标转换成GCJ-02坐标。目前可支持编辑的缩放级别为[3-18]，您也可以通过`self.mapView.minZoomLevel`和`self.mapView.maxZoomLevel`接口获取当前最大和最小缩放级别，来调整对应的配置。

##### 什么是瓦片覆盖层

瓦片覆盖层，是为了展示地图个性化数据提供能力，您可以把某些区域内的地图瓦片，覆盖成独特风格的图片数据。地图SDK提供了非常简便的接口方法，来实现自定义瓦片能力。

如开发者没有基础地图绘制数据，腾讯地图提供了云端个性化地图能力，可以支持在线修改地图元素的样式 以期望满足个性化配置样式的需求。

如开发者有室内CAD相关的数据，希望在地图上进行展示，我们提供了商务级室内地图合作能力，能帮助开发者更快的完成需求。

如开发者有生产瓦片地图数据的能力，还不知道如何接入的话，接下来我们通过两部分讲解，完成这部分的指导：

1. 添加瓦片覆盖层
2. 移除瓦片覆盖层

#### 一、添加瓦片覆盖层

1. 创建瓦片图层数据模型类LocalTile继承自QTileOverlay，并重载方法`loadTileAtPath: result:`加载本地瓦片图片，示例代码如下：  
    <!--CODEINLINE-->  
    - (void)loadTileAtPath:(QTileOverlayPath)path result:(void (^)(NSData *, NSError *))result  
    {  
    NSString *imagePath = [NSString stringWithFormat:@"%d-%d-%d.png", (int)path.z, (int)path.x, (int)path.y];  
    NSString *filePath = [[[NSBundle mainBundle] resourcePath] stringByAppendingPathComponent:@"localTiles"];  
    // 使用本地瓦片图片创建NSData  
    NSData *data = [NSData dataWithContentsOfFile:[filePath stringByAppendingPathComponent:imagePath]];  
    if (data.length != 0)  
    {  
    // 将data数据传入回调block中  
    result(data,nil);  
    }  
    else  
    {  
    NSError *error = [NSError errorWithDomain:@"QTileLoadErrorDomain" code:-1 userInfo:@{NSLocalizedDescriptionKey: @"load tile data error"}];  
    result(nil, error);  
    }  
    }  
    <!--/CODEINLINE-->
2. 创建LocalTile类，并添加到mapView中，示例代码如下：  
    <!--CODEINLINE-->  
    LocalTile *localTile = [[LocalTile alloc] init];  
    [self.mapView addOverlay:localTile];  
    <!--/CODEINLINE-->
3. 实现&lt;QMapViewDelegate>协议的`mapView: viewForOverlay:`方法，并创建瓦片图层QTileOverlayView，示例如下：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    // 生成瓦片图的render  
    if ([overlay isKindOfClass:[QTileOverlay class]]) {  
    QTileOverlayView *render = [[QTileOverlayView alloc] initWithTileOverlay:overlay];  
    return render;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
4. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/730ac1c2bc34fda7182fa1a850bc941a/0)

#### 二、移除瓦片覆盖层

您可以直接调用`removeOverlay:`方法进行移除，示例如下：

```objC
[self.mapView removeOverlay:_localTile];
```

### 1.22 瓦片热力图

最后更新时间:2025-03-25

---

瓦片热力图是一种瓦片覆盖层，它能够在地图上表达数据的密度和分布状况。下面是一张截图效果：

![](https://p.qpic.cn/lbsconsole/0/d4d2614da36add1080ee5b1ec1e364a0/0)

开发者可以通过自定义瓦片热力图的渐变颜色和其他属性，来调整自己需要的样式。下面我们将分三部分，帮助开发者熟悉瓦片热力图的配置：

1. 添加一个简单的瓦片热力图
2. 自定义瓦片热力图样式
3. 移除瓦片热力图

#### 一、添加一个简单的瓦片热力图

为了添加一个简单的瓦片热力图，你需要提前准备好带有坐标分布的数据集。基本使用步骤如下：

1. 准备热力节点需要的坐标分布数据，示例如下：  
    <!--CODEINLINE-->  
    // 纬度 经度 权值  
    116.895579 24.306521 43  
    <!--/CODEINLINE-->  
    示例热力文件：[热力图数据](https://mapapi.qq.com/sdk/map/iOS/data_resources/heatTest_2.heat)
2. 遍历所有数据创建QHeatTileNode热力节点对象，保存在数组中，然后添加到mapView中，示例如下：  
    <!--CODEINLINE-->  
    NSString *filePath = [[NSBundle mainBundle] pathForResource:@"heatTest_2" ofType:@"heat"];  
    NSString* fileContents = [NSString stringWithContentsOfFile:filePath encoding:NSUTF8StringEncoding error:nil];  
    // first, separate by new line  
    NSArray* allLinedStrings = [fileContents componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];  
    self.nodes = [NSMutableArray array];  
    // 将所有的热力节点数据保存在数组中遍历  
    [dataStringArray enumerateObjectsUsingBlock:^(NSString * _Nonnull obj, NSUInteger idx, BOOL * _Nonnull stop) {  
    NSArray *ar = [obj componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];  
    // 纬度.  
    double lat = [ar[1] doubleValue];  
    // 经度.  
    double lon = [ar[0] doubleValue];  
    // 权值.  
    double val = [ar[2] doubleValue];  
    QHeatTileNode *node = [[QHeatTileNode alloc] init];  
    // 热力节点坐标  
    node.coordinate = CLLocationCoordinate2DMake(lat, lon);  
    // 热力节点权值  
    node.value = val;  
    [self.nodes addObject:node];  
    }];  
    QHeatTileOverlay *heat = [[QHeatTileOverlay alloc] initWithHeatTileNodes:self.nodes];  
    <!--/CODEINLINE-->
3. 最后，实现&lt;QMapViewDelegate>的`mapView: viewForOverlay:`方法，创建QHeatTileOverlayView，示例如下：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QHeatTileOverlay class]]) {  
    QHeatTileOverlayView *render = [[QHeatTileOverlayView alloc] initWithTileOverlay:overlay];  
    return render;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
4. 效果图如下  
    ![](https://p.qpic.cn/lbsconsole/0/fdcae541514ef119e8d7e2c6b8bfb88f/0)

#### 二、设置瓦片热力图样式

QHeatTileOverlay提供一些属性来满足自定义样式的热力效果，包括：衰变半径、透明度、颜色梯度。为了能够正常显示新的图层，改变样式之后需要重新reload图层。

QHeatTileOverlay为瓦片热力图的数据对象，下表为属性说明：

| 属性 | 说明 |
| --- | --- |
| NSInteger decayRadius | 衰变半径，单位：point。<br>范围越大计算耗时越长，默认20。建议100以内。 |
| CGFloat opacity | 透明度，默认为0.6，范围：0-1。 |
| [QHeatTileGradient](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_heat_tile_gradient.html) *gradient | 颜色梯度 |

QHeatTileGradient为瓦片热力图的颜色梯度对象，下表为属性说明：

| 属性 | 说明 |
| --- | --- |
| NSArray&lt;UIColor *> *colors | 颜色变化数组 |
| NSArray&lt;NSNumber *> *startPoints | 颜色变化节点，需为严格递增数组，区间为[0, 1.0] |

更改属性基本使用方法如下：

1. 更改瓦片热力图颜色梯度  
    <!--CODEINLINE-->  
    // 自定义的色值  
    self.heatTileOverlay.gradient = [[QHeatTileGradient alloc] initWithColor:@[[UIColor grayColor],[UIColor brownColor], [UIColor blueColor],[UIColor greenColor],[UIColor yellowColor],[UIColor redColor]] andWithStartPoints:@[@(0.1),@(0.3),@(0.5), @(0.6), @(0.8),@(0.9)]];  
    <!--/CODEINLINE-->
2. 设置热力半径  
    <!--CODEINLINE-->  
    // 设置瓦片热力图半径  
    [self.heatTileOverlay setDecayRadius:50];  
    <!--/CODEINLINE-->
3. 调用QHeatTileOverlayView的`reloadData`方法，刷新瓦片热力图：  
    <!--CODEINLINE-->  
    QHeatTileOverlayView *heatView = (QHeatTileOverlayView *)[self.mapView viewForOverlay:self.heatTileOverlay];  
    [heatView reloadData];  
    <!--/CODEINLINE-->
4. 示例图如下：  
    ![](https://p.qpic.cn/lbsconsole/0/aa9f47571f48067e7725e717c8dfb594/0)

### 1.23 GroundOverlay

最后更新时间:2025-03-26

---

---

地图SDK 4.3.5版本新增了自定义图层GroundOverlay功能，该功能可以在地图的指定位置上，添加一张自定义图片。

#### 一、创建自定义图层数据对象

GroundOverlay为图层的数据对象，通过数据对象并调用mapView的`addOverlay:`方法，将图层数据添加到地图中。

GroundOverlay的创建提供了以下两个类方法：

##### 1、根据指定区域生成一个groundOverlay

i. 接口如下所示：

```objc
/**
	* @brief 根据指定区域生成一个groundOverlay
	* @param bounds 指定的经纬度区域
	* @param icon 绘制使用的图片
	* @return 新生成的groundOverlay对象
	*/
+ (QGroundOverlay *)groundOverlayWithBounds:(QCoordinateBounds)bounds
										icon:(UIImage*)icon;
```

ii. QCoordinateBounds为包含了东北角和西南角经纬度坐标的结构体，这两个方向坐标围成的矩形范围区域，就是自定义图层的区域：

```objc
typedef struct {
	CLLocationCoordinate2D northEast; /// 东北角点经纬度坐标
	CLLocationCoordinate2D southWest; /// 西南角点经纬度坐标
} QCoordinateBounds;
```

iii. 示例代码如下：

```objc
QCoordinateBounds bounds;
bounds.northEast = CLLocationCoordinate2DMake(40.041936,116.274711);
bounds.southWest = CLLocationCoordinate2DMake(40.03865,116.271739);

UIImage *image = [UIImage imageNamed:@"groundOverlay"];
QGroundOverlay *overlay = [QGroundOverlay groundOverlayWithBounds:bounds icon:image];
[self.mapView addOverlay:overlay];
```

##### 2、根据指定经纬度坐标生成一个groundOverlay

i. 接口如下所示：

```objc
/**
	* @brief 根据指定经纬度坐标生成一个groundOverlay
	* @param position 图片在地图上的经纬度坐标
	* @param zoomLevel 不损失精度绘制原始图片的地图等级
	* @param anchor 绘制图片的锚点. 左上角为(0,1). 有效区间[0,1]
	* @param icon   绘制使用的图片
	* @return 新生成的groundOverlay对象
	*/
+ (QGroundOverlay *)groundOverlayWithCoordinate:(CLLocationCoordinate2D)position
										zoomLevel:(CGFloat)zoomLevel
											anchor:(CGPoint)anchor
											icon:(UIImage*)icon;
```

ii. 示例代码如下：

```objc
UIImage *image = [UIImage imageNamed:@"groundOverlay"];
QGroundOverlay *groundOverlay = [QGroundOverlay groundOverlayWithCoordinate:CLLocationCoordinate2DMake(40.040219,116.273348) zoomLevel:17 anchor:CGPointMake(0.5, 0.5) icon:image];

[self.mapView addOverlay:groundOverlay];
```

#### 二、将自定义图层添加到地图中

GroundOverlay图层数据对象添加到mapView之后，实现`<QMapViewDelegate>`的`mapView: viewForOverlay:`方法，创建GroundOverlayView视图对象，将图层显示在地图中，示例代码如下：

```objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay {
    if ([overlay isKindOfClass:[QGroundOverlay class]]) {
        _groundOverlayView = [[QGroundOverlayView alloc] initWithOverlay:overlay];
        return _groundOverlayView;
    }
    
    return nil;
}
```

示例图如下所示：

![](https://p.qpic.cn/lbsconsole/0/cd319999624f3eeedbe06bd49903555f/0)

#### 三、调整自定义图层的层级

GroundOverlayView提供的`displayLevel`属性，可以修改图层在地图中的层级，从而调整poi、图层、道路等之间的压盖关系。

```objc
/**
 * @brief 覆盖物的显示级别，决定了与POI等地理元素的压盖关系
 */
typedef NS_ENUM(NSInteger, QOverlayLevel) {
    QOverlayLevelAboveRoads = 0,    // 在道路之上楼块之下
    QOverlayLevelAboveBuildings,    // 在楼块之上POI之下
    QOverlayLevelAboveLabels        // 显示在所有POI之上
};
```

GroundOverlayView在道路之上，楼块之下：

![](https://p.qpic.cn/lbsconsole/0/cd319999624f3eeedbe06bd49903555f/0)

GroundOverlayView在楼块之上，POI之下：

![](https://p.qpic.cn/lbsconsole/0/45647e69d22520500e460d634f23077f/0)

GroundOverlayView在道路之上，楼块之下：

![](https://p.qpic.cn/lbsconsole/0/b0e2295ce77955516d219366e2febdf9/0)

#### 四、更新GroundOverlay数据源

GroundOverlay数据对象通过构造方法添加到mapView之后，可以通过以下两个API来更新GroundOverlay的信息：

```objc
/**
 * @brief 更新GroundOverlay. 
 * @param bounds 图片的在地图的覆盖范围
 * @param icon   覆盖图片
 */
- (void)setGroundOverlayWithBounds:(QCoordinateBounds)bounds icon:(UIImage *)icon;
/**
 * @brief 更新GroundOverlay, 内部会自动计算覆盖物大小，以满足zoomLevel下显示大小为icon大小.
 * @param position 图片在地图上的经纬度坐标
 * @param zoomLevel  图片在地图尺寸等同于像素的zoom值
 * @param anchor 绘制图片的锚点. 左上角为(0,1). 有效区间[0,1]
 * @param icon       覆盖图片
 */
- (void)setGroundOverlayWithCoordinate:(CLLocationCoordinate2D)position
                             zoomLevel:(CGFloat)zoomLevel
                                anchor:(CGPoint)anchor
                                  icon:(UIImage *)icon;
```

### 1.24 元素压盖顺序介绍

最后更新时间:2025-03-25

---

#### 元素压盖顺序

腾讯地图SDK提供displayLevel和zIndex两种属性来控制元素的压盖顺序

QOverlayLevel：地图覆盖物的显示级别，决定了与POI等地理元素的压盖关系，枚举类型如下表所示：

| 类型 | 说明 |
| --- | --- |
| QOverlayLevelAboveRoads | 在道路之上楼块之下 |
| QOverlayLevelAboveBuildings | 在楼块之上POI之下 |
| QOverlayLevelAboveLabels | 显示在所有POI之上 |

zIndex：覆盖物的显示顺序，决定了它与其它QOverlayView的压盖关系，默认为0。只有同displayLevel的QOverlayView才会比较zIndex。

示例：

```Objc
- (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay
{
    if ([overlay isKindOfClass:[QGLOverlay class]])
    {
        QModelOverlayView *view = [[QModelOverlayView alloc] initWithOverlay:overlay];
        view.zIndex = 3;
        view.displayLevel = QOverlayLevelAboveLabels;
        return view;
    }
    
    return nil;
}
```

##### 一、常见使用方法

---

1. 两个点标记重叠在一起，无法点击下层的点标记：  
    i. zIndex属性默认值为0，设置`greenAnnotation.zIndex = 1;`即可将下层的Annotation提到上层。其他覆盖物如QCircle、QPolygon同理。示例图如下：  
    ![](https://p.qpic.cn/lbsconsole/0/8810c6644261a5a0a19052f12637f92e/0)  
    ![](https://p.qpic.cn/lbsconsole/0/caa004047fcd0bc30cf6a86dd99ac2cd/0)
2. 覆盖物需要放置在不同的显示级别会有什么样的效果：  
    i. QOverlayLevelAboveRoads：覆盖物位于道路之上，楼块之下  
    ![](https://p.qpic.cn/lbsconsole/0/0d000ef14a02296f28acc29e06806df6/0)  
    ii. QOverlayLevelAboveBuildings：覆盖物位于楼块之上，POI之下  
    ![](https://p.qpic.cn/lbsconsole/0/f6a8c03a31d495c2133e6e55168e896c/0)  
    iii. QOverlayLevelAboveLabels：覆盖物现在在所有POI之上  
    ![](https://p.qpic.cn/lbsconsole/0/54ecee7cc4f35d424624a4c9b1e5878b/0)

##### 二、常见问题

---

1. 为什么QPolylineView绘制的路线，会让POI标志物消失？  
    线覆盖物与其他图形不同，由于一般线是绘制在道路中的，因此具有POI避让规则，会让线周围的POI自动隐藏。

### 1.25 个性化图层

最后更新时间:2025-03-25

---

图展示所用的瓦片并放到合适的位置，提升如景区、园区在地图中的展现效果。平台提供服务进行瓦片制作、图层存储、权限管理等，对于调用自定义瓦片图层（QCustomLayer）接口的使用成本大幅降低。

#### 一、创建图层

通过SDK使用个性化图层能力前，需要用户通过位置服务官网的编辑平台创建图层并生成图层id。网址：[https://lbs.qq.com/dev/console/customLayer/guide](https://lbs.qq.com/dev/console/customLayer/guide)

#### 二、添加图层

##### 1、工程配置

腾讯地图 iOS SDK 接入示例请参考：[https://github.com/TencentLBS/TencentMapDemo_iOS](https://github.com/TencentLBS/TencentMapDemo_iOS) 中的 README 文档。

地图其他功能使用请一同参考上述链接。

##### 2、申请用户key

1. 访问 [控制台](https://lbs.qq.com/dev/console/key/add) 申请密钥。
2. 填写应用名称，描述，验证码，阅读并同意使用条款。
3. 申请完成后，通过密钥设置勾选地图SDK选项，获得使用权限。

##### 3、在项目中添加key

在使用地图SDK时，需要对应用做Key机制验证，如果地图不添加key，地图将不能运行，控制台会显示没有key的错误日志。

在AppDelegate.m中配置key方法如下：

```objC
#import <QMapKit/QMapKit.h>

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
    // Override point for customization after application launch.
    [QMapServices sharedServices].APIKey = @"您的key";
    return YES;
}
```

##### 4、创建自定义图层类

使用个性化图层功能时，需初始化自定义图层的类 （QCustomLayer），它包含一个图层的唯一标识 （layerID），在个性化图层编辑平台成功上传图层时得到的其标识字符串。初始化 QCustomLayer 后，把得到的图层标识进行赋值，示例如下：

```objC
QCustomLayer *testlayer = [[QCustomLayer alloc] init];
testlayer.layerID = @"填入图层标识";
```

##### 5、添加自定义图层

当 QCustomLayer 类初始化完，并进行图层标识赋值后，就可以把自定义图层添加到地图上，示例如下：

```objC
// 将自定义图层添加到地图上
[self.mapView addCustomLayer:testlayer];
```

##### 6、移除自定义图层

当自定义图层不需要显示时，可以把对应的自定义图层在地图上移除，示例如下：

```objC
[self.mapView removeCustomLayer:testlayer];
```

### 1.26 OpenGL绘制

最后更新时间:2025-03-25

---

腾讯地图SDK自v4.3.4起，将支持使用OpenGLES 2.0进行3D模型绘制，为开发者在地图上提供更灵活的样式绘制，加强显示效果，提升用户体验。

目前支持opengl相关接口有：

| 类 | 接口 | 说明 |
| --- | --- | --- |
| QMapView | glProjectionMatrix | 获取地图投影坐标矩阵 |
| QMapView | glViewMatrix | 获取地图视图坐标矩阵 |
| QMapView | glVertexForCoordinate:coordinate | 从经纬度转换成对应的地图坐标 |
| QMapView | glPointRatio | 获取地图单位Point缩放比率 |
|  | - (void)mapViewDrawFrame:(QMapView *)mapView | 实现自定义渲染回调 |

我们将通过下面的示例代码，来说明以上接口如何进行使用

#### 一、绘制3D立方体

1. 声明顶点相关数据  
    <!--CODEINLINE-->  
    // 顶点坐标  
    float _vertext[totalVertexCount * 3];  
    // 索引  
    short _indecies[indexCount];  
    // 每个顶点的颜色  
    float _color[totalVertexCount * 4];  
    // 立方体的缩放因  
    float _scale[16];  
    <!--/CODEINLINE-->
2. 初始化数据  
    <!--CODEINLINE-->  
    - (void)initVertext  
    {  
    // 初始化每个顶点坐标。本例中基于像素单位  
    _vertext[i] = vertext[i] * kEdgeLength;  
    // ...  
    // 索引  
    _indecies[i] = indices[i];  
    // ...  
    // 每个顶点的颜色  
    _color[i] = colors[i];  
    // ...  
    // 立方体的缩放因子  
    _scale[i] = scale[i];  
    // ...  
    }  
    - (void)initShader  
    {  
    // ...  
    }  
    <!--/CODEINLINE-->
3. 创建drawCube方法绘制立方体  
    <!--CODEINLINE-->  
    // 绘制固定像素大小的立方体  
    - (void)drawCube  
    {  
    // 0. 准备opengl渲染环境  
    // 1. 传入opengl立方体的顶点坐标和和各自的颜色值  
    glEnableVertexAttribArray(_vertexLocation);  
    glVertexAttribPointer(_vertexLocation, 3, GL_FLOAT, false, 0, _vertext);  
    glEnableVertexAttribArray(_colorLocation);  
    glVertexAttribPointer(_colorLocation, 4, GL_FLOAT, false, 0, _color);  
    // 2. 为了固定像素大小绘制立方体，需要将绽放因子_scale乘以glPointRatio比例值  
    // 显示屏幕point宽度时需要乘以此scale  
    float scalePerPoint = [self.mapView glPointRatio];  
    // 当前级别下的像素宽  
    GLKMatrix4 sm = GLKMatrix4MakeScale(scalePerPoint, scalePerPoint, scalePerPoint);  
    for (int i = 0; i < 16; i++)  
    {  
    viewMatrix[i] = vm.m[i];  
    projectionMatrix[i] = pm.m[i];  
    // 当前级别下的像素宽  
    _scale[i] = sm.m[i];  
    }  
    // 3.　应用地图的矩阵glViewMatrix和glProjectionMatrix  
    // 当前地图view矩阵  
    float * map_viewMatrix = [self.mapView glViewMatrix];  
    // 当前地图projection矩阵  
    float * map_projectionMatrix = [self.mapView glProjectionMatrix];  
    float viewMatrix[16], projectionMatrix[16];  
    GLKMatrix4 pm = GLKMatrix4MakeWithArray(map_projectionMatrix);  
    GLKMatrix4 vm = GLKMatrix4MakeWithArray(map_viewMatrix);  
    glUniformMatrix4fv(_scaleMatrixLocation, 1, false, _scale);  
    glUniformMatrix4fv(_viewMatrixLocation, 1, false, viewMatrix);  
    glUniformMatrix4fv(_projectionMatrixLocation, 1, false, projectionMatrix);  
    // 4. 调用opengl的渲染接口，绘制固定像素大小的立方体  
    glDrawElements(GL_TRIANGLES, 36, GL_UNSIGNED_SHORT, _indecies);  
    // 说明：  
    // 本例中为固定像素大小的立方体。如果需要地理尺寸的绘制内容，需要将其每个经纬度点转换为对应的opengl坐标.  
    // 此时不再需要使用glPointRatio  
    // 样例如下：  
    // for (int i = 0; i < count; i++) {  
    // CLLocationCoordinate2D coord = coordinates[i];  
    // CGPoint vt = [self.mapView glVertexForCoordinate:coord];  
    // _vertext[i] = vt;  
    // }  
    }  
    <!--/CODEINLINE-->
4. 实现自定义渲染回调  
    <!--CODEINLINE-->  
    // 地图渲染每一帧过程中都会调用此接口  
    - (void)mapViewDrawFrame:(QMapView *)mapView  
    {  
    [self drawCube];  
    }  
    <!--/CODEINLINE-->

#### 二、效果图

![](https://p.qpic.cn/lbsconsole/0/283ee666882812d7e1c2323c4adba6e1/0)

### 1.27 AOI图层

最后更新时间:2025-03-26

---

腾讯地图SDK自4.3.8版本起，将支持AOI(Area Of Interest)图层功能。

#### 一、介绍

AOI面，是在地图上提供一种显示样式，它能高亮突出地显示一个或者多个Poi区域信息。

一个AOI面内包含这个区域的轮廓信息和相关的子点信息，比如北京大学AOI面，包括北京大学主点和各个出入口、楼宇子点信息。

示例如下图所示：

![](https://p.qpic.cn/lbsconsole/0/425c4ca02a7615188f025b6425ec4686/0)

要使用AOI面能力，腾讯地图提供一套简单的接口，实现AOI的显示和隐藏，后续还会支持更多丰富的接口能力。

#### 二、添加AOI面

1. 要添加AOI面，首先要通过检索功能来获取该区域POI的ID，如通过POI搜索接口：  
    <!--CODEINLINE-->  
    - (void)search {  
    [QMSSearchServices sharedServices].apiKey = @"请输入您的检索Key";  
    _searcher = [[QMSSearcher alloc] initWithDelegate:self];  
    QMSPoiSearchOption *poiSearchOption = [[QMSPoiSearchOption alloc] init];  
    [poiSearchOption setKeyword:@"北京大学"];  
    [poiSearchOption setBoundaryByRegionWithCityName:@"北京" autoExtend:NO];  
    [_searcher searchWithPoiSearchOption:poiSearchOption];  
    }  
    - (void)searchWithPoiSearchOption:(QMSPoiSearchOption *)poiSearchOption didReceiveResult:(QMSPoiSearchResult *)poiSearchResult  
    {  
    // 获取poi id  
    QMSPoiData *poiData = [poiSearchResult.dataArray objectAtIndex:0];  
    _poiId = poiData.id_;  
    // 创建AOILayer  
    [self createAOILayer];  
    }  
    <!--/CODEINLINE-->
2. 根据POI ID，初始化QAOILayer对象：  
    <!--CODEINLINE-->  
    // 通过检索能力获取Poi的ID  
    self.aoiLayer = [[QAOILayer alloc] initWithUID:self.poiId];  
    <!--/CODEINLINE-->
3. SDK会根据AOI面积计算一个最优的默认显示级别，同时也可以设置AOI面显示的ZoomLevel，：  
    <!--CODEINLINE-->  
    self.aoiLayer.maxZoom = 18;  
    self.aoiLayer.minZoom = 15;  
    <!--/CODEINLINE-->
4. 添加AOI面，并且监听加载成功的回调：  
    <!--CODEINLINE-->  
    [self.mapView addAOILayer:self.aoiLayer callback:^(BOOL success) {  
    // 判断是否加载成功  
    NSLog(@"success:%@", success? @"YES":@"NO");  
    }];  
    <!--/CODEINLINE-->

#### 三、移除AOI面

AOI面添加到地图中之后，`maxZoom`和`minZoom`将无法修改，删除AOI面可调用下例方法：

```objc
if (self.aoiLayer) {
	[self.mapView removeAOILayer:self.aoiLayer];
}
```

### 1.28 矢量热力图

最后更新时间:2025-03-25

---

腾讯地图SDK自4.4.2版本起，将支持矢量热力图功能，该功能可以在地图上以3D或2D的形式表达数据的密度和分布状况，示例图如下：

![](https://p.qpic.cn/lbsconsole/0/72598c241ecba907babc635dedc892f5/0)

![](https://p.qpic.cn/lbsconsole/0/6a7327af06455fb679d6abebcfb0232d/0)

#### 一、添加矢量热力图

为了添加一个简单的热力图，你需要提前准备好带有坐标分布的数据集。基本使用步骤如下：

1. 准备热力节点需要的坐标分布数据，示例如下：  
    <!--CODEINLINE-->  
    // 纬度 经度 权值  
    116.895579 24.306521 43  
    <!--/CODEINLINE-->  
    腾讯地图sdk提供了热力图示例文件：[热力图数据](https://mapapi.qq.com/sdk/map/iOS/data_resources/heatTest_2.heat)  
2. 遍历所有数据并创建节点对象，保存在数组中：  
    <!--CODEINLINE-->  
    NSString *filePath = [[NSBundle mainBundle] pathForResource:@"heatTest_2" ofType:@"heat"];  
    NSString* fileContents = [NSString stringWithContentsOfFile:filePath encoding:NSUTF8StringEncoding error:nil];  
    NSArray* allLinedStrings = [fileContents componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];  
    NSMutableArray <QHeatNode *> *nodes = [NSMutableArray array];  
    [allLinedStrings enumerateObjectsUsingBlock:^(NSString * _Nonnull obj, NSUInteger idx, BOOL * _Nonnull stop) {  
    NSArray *ar = [obj componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];  
    if(ar.count == 3 ){  
    // 纬度.  
    double lat = [ar[1] doubleValue];  
    // 经度.  
    double lon = [ar[0] doubleValue];  
    // 权值.  
    double val = [ar[2] doubleValue];  
    QHeatNode *node = [[QHeatNode alloc] init];  
    node.coordinate = CLLocationCoordinate2DMake(lat, lon);  
    node.value = val;  
    [nodes addObject:node];  
    }  
    }];  
    <!--/CODEINLINE-->
3. 创建热力图层对象，并创建热力渐变属性对象QHeatGradient，指定矢量热力图的属性：  
    <!--CODEINLINE-->  
    QHeatOverlay *heatOverlay = [[QHeatOverlay alloc] initWithHeatNodes:nodes];  
    // 默认初始化热力图渐变属性会使用默认配色方案  
    QHeatGradient *grad = [[QHeatGradient alloc] init];  
    heatOverlay.gradient = gradient;  
    <!--/CODEINLINE-->
4. 配置热力图层对象的其他属性，最后添加到mapView上：  
    <!--CODEINLINE-->  
    // 调整热力的最大高度  
    heatOverlay.maxHeight = 50;  
    // 调整热力的衰退半径  
    heatOverlay.decayRadius = 20;  
    // 是否开启3D效果  
    self.heatOverlay.enable3D = YES;  
    // 将热力图添加到地图上，配合mapView:viewForOverlay:回调使用  
    [self.mapView addOverlay:heatOverlay];  
    <!--/CODEINLINE-->
5. 实现mapView的代理方法，将热力图层展示到地图上：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QHeatOverlay class]]) {  
    QHeatOverlayView *hv = [[QHeatOverlayView alloc] initWithOverlay:overlay];  
    // 设置在POI之上  
    hv.displayLevel = QOverlayLevelAboveLabels;  
    return hv;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
6. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/6f7bf82c4747b2438d968db834772064/0)

#### 二、 配置矢量热力图的参数

QHeatOverlay热力图层对象常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| NSArray&lt;id > *nodes | 热力图数据：原始的节点数据 |
| NSInteger decayRadius | 热力图样式：衰变半径，单位 point<br>范围越大计算耗时越长，默认10，取值范围 [6, 50]。 |
| QHeatGradient *gradient | 热力图样式：颜色梯度 |
| CGFloat maxHeight | 热力图最大拔高高度，单位point，默认20。 |
| BOOL enable3D | 是否支持拔高3D效果，默认NO。 |
| QAnimation *animation | 显示时的动画 |

##### 1、配置矢量热力图颜色方式如下所示：

QHeatGradient对象为矢量热力图的颜色梯度对象，配置矢量热力图颜色方式如下：

```objc
NSArray *styleColors =  @[
	[UIColor colorWithRed:77 / 255.0 green:111 / 255.0 blue:255 / 255.0 alpha:1.0],
	[UIColor colorWithRed:0 / 255.0 green:238 / 255.0 blue:227 / 255.0 alpha:1.0],
	[UIColor colorWithRed:113 / 255.0 green:236 / 255.0 blue:80 / 255.0 alpha:1.0],
	[UIColor colorWithRed:255 / 255.0 green:176 / 255.0 blue:0 / 255.0 alpha:1.0],
	[UIColor colorWithRed:255 / 255.0 green:72 / 255.0 blue:0 / 255.0 alpha:1.0]
];
// 颜色变化节点列表，需为严格递增数组(无相同值)，区间为[0, 1.0]
NSArray *startPoints = @[@0.1f, @0.185f, @0.3571f, @0.6142f, @1.f];
	
QHeatGradient *grad = [[QHeatGradient alloc] initWithColor:styleColors andWithStartPoints:startPoints];
	
self.heatOverlay.enable3D = YES;
self.heatOverlay.gradient = grad;
	
// 刷新样式需调用此接口，否则新样式不生效
[self.heatOverlay setNeedsDisplay];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/902dee8af5e748ea08e7fc83ea0c1292/0)

##### 2、切换矢量热力图展示层级：

矢量热力图与其他Overlay图层对象相同，展示层级默认在POI之上(QOverlayLevelAboveLabels)。如果需要调整展示层级，可以通过如下方法：

```objc
QHeatOverlayView *hv = (QHeatOverlayView *) [self.mapView viewForOverlay:self.heatOverlay];
// 在楼块之上POI之下
hv.displayLevel = QOverlayLevelAboveBuildings;
// 刷新样式需调用此接口，否则新样式不生效
[self.heatTileOverlay setNeedsDisplay];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/8a93856591b6217dc0d331de2c0452e5/0)

##### 3、矢量热力图动画效果：

矢量热力图在显示时将支持动画效果，使用方法如下：

```objc
// 通用动画类
QAnimation *animation = [[QAnimation alloc] init];
animation.duration = 2;

QVectorHeatOverlayOption *option = [[QVectorHeatOverlayOption alloc] init];

// 矢量热力图显示时的动画
heatOverlay.animation = animation;
```

效果如下：

![](https://p.qpic.cn/lbsconsole/0/e1e9383b3391a6294a470d1ecf568778/0)

#### 三、移除热力图

调用mapView的`removeOverlay:`即可将热力图移除：

```objc
[self.mapView removeOverlay:heatOverlay];
```

### 1.29 蜂窝热力图

最后更新时间:2025-03-26

---

---

腾讯地图SDK自4.4.2版本起，将支持蜂窝热力图功能，该功能可以让热力图以蜂窝形状或正方形状绘制，并支持2D和3D样式切换，以及点击区域显示详细信息功能，示例图如下：

![](https://p.qpic.cn/lbsconsole/0/6d001bd02b2bae0fb58ba514dd94f8fc/0)![](https://p.qpic.cn/lbsconsole/0/9ae4120227e13afae50991cb929d54ea/0)

#### 一、添加蜂窝热力图

为了添加一个简单的热力图，你需要提前准备好带有坐标分布的数据集。基本使用步骤如下：

1. 准备热力节点需要的坐标分布数据，示例如下：  
    <!--CODEINLINE-->  
    // 纬度 经度 权值  
    116.4151898097858 39.91718071931067 150517  
    <!--/CODEINLINE-->
2. 遍历所有数据并创建节点对象，保存在数组中：  
    <!--CODEINLINE-->  
    NSMutableArray <QHeatNode *> *nodes = [NSMutableArray array];  
    {  
    // 读取本地包含热力节点数据的文件  
    NSString *filePath = [[NSBundle bundleForClass:[self class]] pathForResource:@"weightdot.data" ofType:nil];  
    NSString* fileContents = [NSString stringWithContentsOfFile:filePath encoding:NSUTF8StringEncoding error:nil];  
    NSArray* allLinedStrings = [fileContents componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];  
    [allLinedStrings enumerateObjectsUsingBlock:^(NSString * _Nonnull obj, NSUInteger idx, BOOL * _Nonnull stop) {  
    NSArray *ar = [obj componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];  
    if (ar.count == 3)  
    {  
    // 纬度.  
    double lat = [ar[1] doubleValue];  
    // 经度.  
    double lon = [ar[0] doubleValue];  
    // 权值.  
    double val = [ar[2] doubleValue];  
    // 创建节点对象并添加到数组中  
    QHeatNode *node = [[QHeatNode alloc] init];  
    node.coordinate = CLLocationCoordinate2DMake(lat, lon);  
    node.value = val;  
    [nodes addObject:node];  
    }  
    }];  
    }  
    <!--/CODEINLINE-->
3. 创建热力图属性对象QVectorHeatOverlayOption，指定蜂窝热力图的属性：  
    <!--CODEINLINE-->  
    // 蜂窝热力图属性配置项，如不设置，则使用默认配置  
    QVectorHeatOverlayOption *option = [[QVectorHeatOverlayOption alloc] init];  
    // 显示时边框单元的宽度  
    option.size = 1500 / 10 * self.mapView.zoomLevel;  
    // 显示时边框之间的间隔, 单位：米  
    option.gap = option.size / 4 ;  
    // 最大高度, 默认100  
    option.maxHeight = 500;  
    // 最小高度, 默认0  
    option.minHeight = 0;  
    // 是否支持拔高3D效果,默认NO  
    option.enable3D = YES;  
    // 热力图类型, (默认为蜂窝状类型QVectorHeatTypeHoneyComb)  
    option.type = QVectorHeatTypeSquare;  
    <!--/CODEINLINE-->
4. 通过QVectorHeatOverlayOption创建QVectorHeatOverlay热力图图层对象，并添加到地图中，最后通过地图的代理方法显示热力图：  
    <!--CODEINLINE-->  
    - (void)setupVectorHeatOverlay {  
    QVectorHeatOverlay *heat = [[QVectorHeatOverlay alloc] initWithHeatNodes:nodes option:option];  
    [self.mapView addOverlay:heat];  
    }  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QVectorHeatOverlay class]])  
    {  
    QVectorHeatOverlayView *heatView = [[QVectorHeatOverlayView alloc] initWithHeatOverlay:overlay];  
    heatView.displayLevel = QOverlayLevelAboveLabels;  
    return heatView;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
5. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/e4cf9663f80ba8c8f60f7e36a4c11c2d/0)

#### 二、配置蜂窝热力图的参数

QVectorHeatOverlayOption对象用于配置热力图的属性，常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| QVectorHeatType type | QVectorHeatTypeHoneyComb：蜂窝形<br>QVectorHeatTypeSquare：正方形 |
| CLLocationDistance size | 显示时边框单元的宽度（内切圆的直径），单位：米 |
| CLLocationDistance gap | 显示时边框之间的间隔，单位：米 |
| CGFloat opacity | 透明度，取值范围[0,1] ，默认为1不透明 |
| CGFloat minZoom | 最小显示级别，默认4 |
| CGFloat maxZoom | 最大显示级别，默认22 |
| CGFloat minHeight | 最小高度，默认0 |
| CGFloat maxHeight | 最大高度，默认100 |
| CGFloat minIntensity | 最小热力值，默认0 |
| CGFloat maxIntensity | 最大热力值，默认2000 |
| NSArray&lt;UIColor *> *colors | 颜色变化数组，与startPoints配合使用。<br>注意：colors和startPoints两数组长度必须一致且不能为0， |
| NSArray&lt;NSNumber *> *startPoints | 颜色变化起点，需为递增数组，每个元素代表权重的一个节点，与colors配合使用。<br>注意：colors和startPoints两数组长度必须一致且不能为0。 |
| BOOL enable3D | 是否支持拔高3D效果，默认NO |
| QAnimation *animation | 显示时的动画 |

###### 1. 配置蜂窝热力图颜色方式如下所示：

```objc
NSArray *styleColors =  @[
    [UIColor colorWithRed:0x3B / 255.0 green:0x12 / 255.0 blue:0x30 / 255.0 alpha:1.0],
    [UIColor colorWithRed:0x90 / 255.0 green:0x09 / 255.0 blue:0x3B / 255.0 alpha:1.0],
    [UIColor colorWithRed:0xCB / 255.0 green:0x01 / 255.0 blue:0x34 / 255.0 alpha:1.0],
    [UIColor colorWithRed:0xF4 / 255.0 green:0x6A / 255.0 blue:0x25 / 255.0 alpha:1.0],
    [UIColor colorWithRed:0xFF / 255.0 green:0xAA / 255.0 blue:0x00 / 255.0 alpha:1.0]
];

NSArray *startPoints = @[@0.f, @0.1f, @0.15f, @0.3f, @0.5f];

[self.heatTileOverlay setColors:styleColors startPoints:startPoints];

// 刷新样式需调用此接口，否则新样式不生效
[self.heatTileOverlay setNeedsDisplay];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/6723c5c30ddf6db9097dc9f0feca6b1d/0)

###### 2. 切换蜂窝热力图展示层级：

蜂窝热力图与其他Overlay图层对象相同，展示层级默认在POI之上(QOverlayLevelAboveLabels)。如果需要调整展示层级，可以通过如下方法：

```objc
QVectorHeatOverlayView *vectorHeatOverlayView = (QVectorHeatOverlayView *) [self.mapView viewForOverlay:self.heatTileOverlay];
// 在楼块之上POI之下
hv.displayLevel = QOverlayLevelAboveBuildings;
// 刷新样式需调用此接口，否则新样式不生效
[self.heatTileOverlay setNeedsDisplay];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/1d460a67a4c77babcfb057bba4642041/0)

###### 3. 蜂窝热力图动画效果：

地图SDK自4.4.2版本起，蜂窝热力图在显示时将支持动画效果，使用方法如下：

```objc
// 通用动画类
QAnimation *ani = [[QAnimation alloc] init];
ani.duration = 2;

QVectorHeatOverlayOption *option = [[QVectorHeatOverlayOption alloc] init];

// 蜂窝热力图显示时的动画
option.animation = ani;
```

#### 三、点击热力图返回区域信息

QVectorHeatAggregationUnit表示一个热力图展示单元，其基本属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| CLLocationCoordinate2D center | 中心点坐标 |
| float intensity | 当前热力值，求和后的权重 |
| NSArray&lt;NSNumber *> *nodeIndices | 落在此单元区域内的所有热力点的索引数组 |

QVectorHeatOverlay提供的 `getAggregationUnit:` 方法可以根据传入的坐标参数来获取该坐标点的热力图单元对象，如果该坐标点没有热力单元对象，则返回nil。搭配mapView的点击方法 `mapView: didTapAtCoordinate:` 可以获得点击点的热力单元：

```objc
- (void)mapView:(QMapView *)mapView didTapAtCoordinate:(CLLocationCoordinate2D)coordinate
{
	QVectorHeatAggregationUnit *unit = [self.heatTileOverlay getAggregationUnit:coordinate];
	if (unit)
	{
		NSLog(@"count=%ld. intensity=%f. || center=(%f,%f). pt=(%f,%f)", unit.nodeIndices.count, unit.intensity, unit.center.latitude, unit.center.longitude, QMapPointForCoordinate(unit.center).x, QMapPointForCoordinate(unit.center).y);
	}
}
```

#### 四、移除热力图

调用mapView的`removeOverlay:`即可将热力图移除：

```objc
[self.mapView removeOverlay:self.heatTileOverlay];
```

#### 常见问题

1. 蜂窝热力图displayLevel设置为QOverlayLevelAboveRoads无效  
    蜂窝热力图的displayLevel属性只支持QOverlayLevelAboveBuildings和QOverlayLevelAboveLabels。

### 1.30 迁徙图

最后更新时间:2025-03-26

---

腾讯地图SDK自4.4.2版本起支持迁徙图功能，该功能可以根据起点坐标和终点坐标在地图上展示迁徙轨迹效果，示例图如下：

![](https://p.qpic.cn/lbsconsole/0/aa4d051d3c6a38721ba8990b3ab75a0f/0)

#### 一、添加迁徙图

为了添加一个简单的迁徙图，你需要提前准备好带有坐标分布的数据集。基本使用步骤如下：

1. 准备起点坐标和终点坐标，示例如下：  
    <!--CODEINLINE-->  
    // 起点坐标  
    31.23037 121.4737  
    // 终点坐标  
    40.07733 116.60039  
    <!--/CODEINLINE-->  
    [迁徙图测试数据](https://mapapi.qq.com/sdk/map/iOS/data_resources/arc.dat)
2. 遍历所有数据并创建曲线数据对象，保存在数组中：  
    <!--CODEINLINE-->  
    NSMutableArray<QArcData *> *curvDatas = [[NSMutableArray alloc] init];  
    // Demo中预设的数据  
    NSString *filePath = [[NSBundle mainBundle] pathForResource:@"arc.dat" ofType:nil];  
    NSString *fileContents = [NSString stringWithContentsOfFile:filePath encoding:NSUTF8StringEncoding error:nil];  
    NSArray* allLinedStrings = [fileContents componentsSeparatedByCharactersInSet:[NSCharacterSet newlineCharacterSet]];  
    [allLinedStrings enumerateObjectsUsingBlock:^(NSString * _Nonnull obj, NSUInteger idx, BOOL * _Nonnull stop) {  
    NSArray *ar = [obj componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];  
    if (ar.count == 5)  
    {  
    // 纬度. start point  
    double lat = [ar[0] doubleValue];  
    // 经度.  
    double lon = [ar[1] doubleValue];  
    // end point  
    double lat2 = [ar[2] doubleValue];  
    // 经度.  
    double lon2 = [ar[3] doubleValue];  
    // 曲线数据对象  
    QArcData *data = [[QArcData alloc] init];  
    data.startPoint = CLLocationCoordinate2DMake(lat, lon);  
    data.endPoint = CLLocationCoordinate2DMake(lat2, lon2);  
    [curvDatas addObject:data];  
    }  
    }];  
    <!--/CODEINLINE-->
3. 通过曲线数据对象创建曲线图层对象，并配置曲线图层的样式，添加到地图上：  
    <!--CODEINLINE-->  
    QArcOverlay *arcOverlay = [[QArcOverlay alloc] init];  
    arcOverlay.curves = curvDatas;  
    // 默认曲线样式  
    QArcStyle *curstyle = [[QArcStyle alloc] init];  
    // 开启3D效果  
    arcOverlay.enable3D = YES;  
    self.arcOverlay.style = curstyle;  
    [self.mapView addOverlay:arcOverlay];  
    <!--/CODEINLINE-->
4. 实现mapView的代理方法，将迁徙图层展示到地图上：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QArcOverlay class]]) {  
    QArcOverlayView *av = [[QArcOverlayView alloc] initWithOverlay:overlay];  
    return av;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
5. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/c7edff8c762787fad6f12724e8df811e/0)

#### 二、配置迁徙图的参数

QArcOverlay迁徙图层对象常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| NSArray&lt;QArcData *> *curves | 曲线线数据集合 |
| QArcStyle *style | 曲线的样式 |
| QArcOverlayAnimation *animation | 曲线的动画类 |
| BOOL enable3D | 是否开启3D效果，默认关闭 |

QArcData类型如下

| 属性 | 说明 |
| --- | --- |
| CLLocationCoordinate2D startPoint | 起点坐标 |
| CLLocationCoordinate2D endPoint | 终点坐标 |

QArcStyle对象用于配置曲线的样式，常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| NSArray&lt;UIColor *> *gradient | 曲线的三端渐变颜色<br>颜色个数少于一个时，设置无效<br>颜色个数一个时, 无渐变效果<br>颜色个数两个时, 起点颜色到终点颜色渐变<br>颜色个数三个时, 渐变顺序为起点-中间点-终点<br>颜色个数大于三个时, 设置无效 |
| CGFloat width | 线宽，默认值2，单位：屏幕像素 |
| CGFloat degree | 起点切线的角，角度需在(0,90]区间内 |

迁徙曲线支持动画效果，QArcOverlayAnimation用于设置动画的样式，支持的属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| UIColor *highlightColor | 高亮颜色 |
| CGFloat highlightDuration | 高亮持续时间 |

##### 1、配置迁徙图颜色方式如下所示：

QHeatGradient对象为矢量热力图的颜色梯度对象，配置矢量热力图颜色方式如下：

```objc
self.arcOverlay.style.gradient = @[
    [UIColor colorWithRed:0x00/255.0 green:0xFF / 255.0 blue: 0xAA /255.0 alpha:1.0],
    [UIColor colorWithRed:0x00/255.0 green:0xFF / 255.0 blue: 0x55 /255.0 alpha:1.0],
    [UIColor colorWithRed:0x00/255.0 green:0xFF / 255.0 blue: 0xAA /255.0 alpha:1.0]
];

QArcOverlayAnimation *ani = [[QArcOverlayAnimation alloc] init];
ani.highlightColor = [UIColor colorWithRed:0x99/255.0 green:0xFF / 255.0 blue: 0xDD /255.0 alpha:1.0];
ani.highlightDuration = 0.5;

self.arcOverlay.animation = ani;
// 刷新样式需调用此接口，否则新样式不生效
[self.arcOverlay setNeedsDisplay];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/693033330c71d7664ffed459f9622141/0)

##### 2、切换矢量热力图展示层级：

迁徙图与其他Overlay图层对象相同，展示层级默认在POI之上(QOverlayLevelAboveLabels)。如果需要调整展示层级，可以通过如下方法：

```objc
QArcOverlayView *av = (QArcOverlayView *) [self.mapView viewForOverlay:self.arcOverlay];

av.displayLevel = QOverlayLevelAboveBuildings;
// 刷新样式需调用此接口，否则新样式不生效
[self.arcOverlay setNeedsDisplay];
```

##### 3、矢量热力图动画效果：

迁徙图支持配置动画时间、高亮时间两个动画效果，使用方法如下：

```objc
// 通用动画类
self.arcOverlay.animation.highlightColor = [UIColor orangeColor];
self.arcOverlay.animation.highlightDuration = 6;
self.arcOverlay.animation.duration          = 10;
// 刷新样式需调用此接口，否则新样式不生效
[self.arcOverlay setNeedsDisplay];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/43297cba70832b3c637f916cccd88ecf/0)

#### 三、移除迁徙图

调用mapView的`removeOverlay:`即可将迁徙图移除：

```objc
[self.mapView removeOverlay:arcOverlay];
```

### 1.31 轨迹图

最后更新时间:2025-03-25

---

腾讯地图SDK自4.4.7版本起支持轨迹图功能，该功能可以根据起点坐标和终点坐标在地图上展示轨迹效果，示例图如下：

![](https://p.qpic.cn/lbsconsole/0/31ba19af2d8a69ebcf416a554afc5aa9/0)

#### 一、添加轨迹图

为了添加一个简单的轨迹，你需要提前准备好带有轨迹点坐标及时间戳的数据集。基本使用步骤如下：

1. 准备轨迹点坐标和时间戳，示例如下：  
    <!--CODEINLINE-->  
    // 起点坐标，终点坐标，时间戳  
    39.792151 116.397607 14  
    <!--/CODEINLINE-->  
    [轨迹图测试数据](https://mapapi.qq.com/sdk/map/iOS/data_resources/trailData.dat)
2. 遍历所有数据并创建轨迹点数据对象，保存在数组中：  
    <!--CODEINLINE-->  
    NSMutableArray <QTrailNode *> *nodes = [NSMutableArray array];  
    [ar enumerateObjectsUsingBlock:^(id _Nonnull obj2, NSUInteger idx, BOOL * _Nonnull stop) {  
    NSArray *finalArray = [obj2 componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];  
    if ((int)finalArray.count >= 3)  
    {  
    // 纬度.  
    double lat = [finalArray[0] doubleValue];  
    // 经度.  
    double lon = [finalArray[1] doubleValue];  
    // 时间戳.  
    double val = [finalArray[2] doubleValue];  
    // 判断经纬度是否正确  
    if ( (lat >= -90) && (lat <= 90) && (lon >= -180) && (lon <= 180) ) {  
    QTrailNode *node = [[QTrailNode alloc] init];  
    node.coordinate = CLLocationCoordinate2DMake(lat, lon);  
    node.timeStamp = val;  
    // 判断时间戳是否为升序，轨迹线的数据点要按照升序排序  
    if (val > temp)  
    {  
    temp = val;  
    }  
    [nodes addObject:node];  
    }  
    }  
    }];  
    <!--/CODEINLINE-->
3. 通过轨迹点数据对象创建轨迹线图层对象，并配置轨迹线图层的样式，添加到地图上：  
    <!--CODEINLINE-->  
    // 单条线的数据  
    QTrailLine *singleLine = [[QTrailLine alloc] init];  
    // 设置轨迹线的数据点，数据点中的时间戳要保证升序排序  
    singleLine.nodes = nodes;  
    // 将轨迹线添加到数组中  
    [self.lines addObject:singleLine];  
    // 使用轨迹线数组创建轨迹Overlay  
    QTrailOverlay *trail = [[QTrailOverlay alloc] initWithTrailData:self.line];  
    // 设置轨迹Overlay的样式  
    QTrailLineStyle *style = [[QTrailLineStyle alloc] init];  
    style.width = 5;  
    // 将轨迹Overlay添加到地图中  
    [self.mapView addOverlay:trail];  
    <!--/CODEINLINE-->
4. 实现mapView的代理方法，将轨迹图层展示到地图上：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QTrailOverlay class]])  
    {  
    QTrailOverlayView *tv = [[QTrailOverlayView alloc] initWithTrailOverlay:overlay];  
    return tv;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->

#### 二、配置轨迹图的参数

QTrailOverlay轨迹图层对象常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| NSArray &lt;QTrailLine *> *lines | 轨迹线数据 |
| QTrailLineStyle *style | 轨迹线样式 |

QTrailLineStyle对象用于配置轨迹线的样式，常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| NSArray &lt;UIColor *> *colors | 轨迹线的颜色数组，数组长度需大于0，且最大长度为3。<br>用法说明: 实现单色线，则colors数组为A。实现A-B的渐变线，则colors数组传入A, B。 |
| int highlightDuration | 轨迹高亮时间，单位：毫秒。取值大于等于0，等于0时无动画，默认200ms。 |
| CGFloat animateRatio | 动画速率，取值大于0，默认1。 |
| CGFloat width | 轨迹线线宽，单位：point，默认值2。 |

##### 1、配置轨迹图颜色方式如下所示：

QHeatGradient对象为矢量热力图的颜色梯度对象，配置矢量热力图颜色方式如下：

```objc
NSArray<UIColor *> *colorDB = @[
            [UIColor purpleColor],
            [UIColor cyanColor],
            [UIColor greenColor]
];

self.trail.style.colors = colorDB;

// 设置颜色后，要调用该方法刷新轨迹图
[self.trail setNeedsDisplay];
```

##### 2、切换轨迹图展示层级：

轨迹图展示层级默认在楼块之上POI之下(QOverlayLevelAboveBuildings)。如果需要调整展示层级，可以通过如下方法：

```objc
QTrailOverlayView *hv = (QTrailOverlayView *) [self.mapView viewForOverlay:self.trail];

hv.displayLevel = QOverlayLevelAboveLabels;
```

##### 3、轨迹图动画效果：

轨迹图支持配置动画速率、高亮时间两个动画效果，使用方法如下：

```objc
// 动画速率
self.trail.style.animateRatio = 10;
// 高亮时间
self.trail.style.highlightDuration = arc4random() % 2000 + 1000;
// 刷新样式需调用此接口，否则新样式不生效
[self.trail setNeedsDisplay];
```

#### 二、移除轨迹图

调用mapView的`removeOverlay:`即可将轨迹图移除：

```objc
[self.mapView removeOverlay:self.trail];
```

### 1.32 散点图

最后更新时间:2025-03-25

---

腾讯地图SDK自4.4.7版本起支持散点图功能，该功能可以根据大量的点坐标在地图上展示散点效果，示例图如下：

![](https://p.qpic.cn/lbsconsole/0/765fa52b8d505330378718dacf560a33/0)

#### 一、添加散点图

为了添加一个简单的散点图，你需要提前准备好带有散点坐标的数据集。基本使用步骤如下：

1. 准备轨迹点坐标和时间戳，示例如下：  
    <!--CODEINLINE-->  
    // 散点坐标1  
    116.4151898097858 39.91718071931067  
    // 散点坐标2  
    116.4221401125229 39.90512390527111  
    // 散点坐标3，以此类推...  
    <!--/CODEINLINE-->
2. 遍历所有数据并创建散点数据对象，保存在数组中：  
    <!--CODEINLINE-->  
    self.node2 = [NSMutableArray array];  
    [allLinedStrings enumerateObjectsUsingBlock:^(NSString * _Nonnull obj, NSUInteger idx, BOOL * _Nonnull stop) {  
    NSArray *ar = [obj componentsSeparatedByCharactersInSet:[NSCharacterSet whitespaceCharacterSet]];  
    if (ar.count == 3)  
    {  
    // 纬度  
    double lat = [ar[1] doubleValue];  
    // 经度  
    double lon = [ar[0] doubleValue];  
    // 散点对象  
    QScatterNode *node = [[QScatterNode alloc] init];  
    node.coordinate = CLLocationCoordinate2DMake(lat, lon);  
    // 节点的类型，用于贴图散点的图片和点散点的颜色的映射关系  
    node.type = arc4random()%3;  
    [self.node2 addObject:node];  
    }  
    }];  
    <!--/CODEINLINE-->
3. 通过散点数据对象创建散点图层对象，并配置散点图层的样式，添加到地图上：  
    <!--CODEINLINE-->  
    QDotScatterOverlay *dotOverlay = [[QDotScatterOverlay alloc] init];  
    // 设置散点图节点数据  
    dotOverlay.nodes = self.nodes;  
    // 开启3D效果  
    dotOverlay.enable3D = YES;  
    // 单个散点的半径  
    dotOverlay.radius = 9;  
    // 将散点overlay添加到地图上  
    [self.mapView addOverlay:dotOverlay];  
    <!--/CODEINLINE-->
4. 实现mapView的代理方法，将散点图层展示到地图上：  
    <!--CODEINLINE-->  
    - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:(id<QOverlay>)overlay  
    {  
    if ([overlay isKindOfClass:[QDotScatterOverlay class]])  
    {  
    QDotScatterOverlayView *view = [[QDotScatterOverlayView alloc] initWithOverlay:overlay];  
    return view;  
    }  
    return nil;  
    }  
    <!--/CODEINLINE-->
5. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/f65390fcce91b7e150016eb4ac69af26/0)

#### 二、配置散点图的参数

QDotScatterOverlay散点图层对象常用属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| NSArray &lt;id > *nodes; | 散点图数据：原始的节点数据.。<br>数组每个元素符合 QScatterNodeProtocol 协议。 |
| NSArray &lt;UIColor *> *colors | 散点颜色数据；<br>散点颜色与 QScatterNodeProtocol 中的type成映射关系。 |
| double radius | 散点半径，单位：point 默认 2。 |
| BOOL enable3D | 是否开启3D效果，默认为NO。 |
| BOOL animated | 是否开启动画辐射效果，默认NO。 |

##### 1、配置轨迹图颜色方式如下所示：

QDotScatterOverlay中的 `NSArray <UIColor *> *colors` 属性用于设置散点图每个节点颜色，数组中的元素个数，要与QScatterNodeProtocol中的type形成映射关系，示例如下：

```objc
// 创建节点对象时，type取值范围为0-1
QScatterNode *node = [[QScatterNode alloc] init];
node.type = arc4random() % 2;

// 配置颜色时，要与type指定的数值一一对应，否则会使用默认透明色来渲染散点
dotOverlay.colors = @[color1,color2];
```

效果如下图所示：

![](https://p.qpic.cn/lbsconsole/0/453c2eefcfca61f77ab49d2d0092868f/0)

##### 2、切换轨迹图展示层级：

散点图展示层级默认在楼块之上POI之下(QOverlayLevelAboveBuildings)。如果需要调整展示层级，可以通过如下方法：

```objc
QIconScatterOverlayView *hv = (QIconScatterOverlayView *) [self.mapView viewForOverlay:self.dotOverlay];

hv.displayLevel = QOverlayLevelAboveLabels;
```

##### 3、散点图3D效果：

散点图默认开启3D效果，当3D开启时，散点图在地图倾角任何角度下都展示为圆形。如果关闭了3D效果，散点图会表现为贴地效果：

![](https://p.qpic.cn/lbsconsole/0/fb30bced02664469c45d47e01ee98097/0)

##### 4、散点图动画效果：

散点图带有点扩散动画效果，该功能默认关闭，可通过QDotScatterOverlay的
`animated` 属性开启，效果图如下：

![](https://p.qpic.cn/lbsconsole/0/f8311664797f3402bdb06b132b01d36d/0)

#### 三、移除散点图图

调用mapView的`removeOverlay:`即可将轨迹图移除：

```objc
[self.mapView removeOverlay:self.dotOverlay];
```

#### 四、注意

1. 散点图颜色默认色对应type0-2分别为黄色、红色、紫色，如果指定了type而没有指定颜色的话，将会使用默认颜色：  
    <!--CODEINLINE-->  
    // 指定type范围为0-2  
    QScatterNode *node = [[QScatterNode alloc] init];  
    node.type = arc4random() % 3;  
    // 颜色数组传入空数组  
    dotOverlay.colors = [NSArray array];  
    <!--/CODEINLINE-->  
    ![](https://p.qpic.cn/lbsconsole/0/b5af0b38cc8bfd2589cffe6e056396fd/0)
2. 如果type的值超出了colors元素的索引最大值，则会以透明色渲染散点。下图中出现部分颜色缺失的散点，实际是被透明色的散点遮盖住导致：  
    <!--CODEINLINE-->  
    // 指定type范围0-9  
    QScatterNode *node = [[QScatterNode alloc] init];  
    node.type = arc4random() % 10;  
    // 颜色数组长度为3  
    dotOverlay.colors = [NSArray array];  
    <!--/CODEINLINE-->  
    ![](https://p.qpic.cn/lbsconsole/0/289c98253dfae671563f913e5f10b80b/0)

### 1.33 三维模型

最后更新时间:2025-03-25

---

#### gltf三维模型

腾讯地图SDK4.5.7版本开始，将支持gltf格式的三维模型可视化图层，不同于OpenGL绘制，gltf格式三维模型不需要像OpenGL设置渲染逻辑，只需要提供3D模型数据，更易于开发者使用。

##### 一、添加模型

```objC
  QModelOverlay *overlay = [[QModelOverlay alloc] init];
  self.overlay = overlay;
  //设置中⼼点
  overlay.coordinate = CLLocationCoordinate2DMake(31.247172,121.522410);
  //配置模型的渲染模式，地理单位/像素单位
   {
       QGLOverlayGeoRenderMode *mode = [[QGLOverlayGeoRenderMode alloc] init];
       mode.scale = 400;
       overlay.renderMode = mode;
  }
  //配置模型⽂件路径
  overlay.path = [[NSBundle mainBundle] pathForResource:@"XXXX" ofType:nil];
  //配置旋转参数
  overlay.rotationX = 90;
  overlay.rotationY = 0;
  overlay.rotationZ = 0;
  //添加到地图
  [self.mapView addOverlay:overlay];
  //创建overlayView
  - (QOverlayView *)mapView:(QMapView *)mapView viewForOverlay:
  (id<QOverlay>)overlay
  {
     if ([overlay isKindOfClass:[QGLOverlay class]])
     {
         QModelOverlayView *view = [[QModelOverlayView alloc] initWithOverlay:overlay];
         view.zIndex = 3;
         view.displayLevel = QOverlayLevelAboveLabels;
         return view;
     }    
     return nil;
  }
```

##### 二、模型属性

| 属性 | 类型 | 描述 |
| --- | --- | --- |
| renderMode | QGLOverlayRenderMode | 设置可视化覆盖物的渲染模式，默认为：QGLOverlayGeoRenderMode，可视化覆盖物的地理单位渲染模式；QGLOverlayPixelRenderMode，可视化覆盖物的像素单位渲染模式 |
| *path | NSString | 模型文件的全路径(请将文件放到同一目录下) |
| coordinate | CLLocationCoordinate2D | 模型原点对应的经纬坐标 |
| altitude | double | 模型原点对应的高度。（单位：米） |
| rotationX | CGFloat | x轴的旋转角度 |
| rotationY | CGFloat | y轴的旋转角度 |
| rotationZ | CGFloat | z轴的旋转角度 |
| animateType | QModelAnimationType | 动画类型,0: 无动画。1：拔起。拍平 |
| exposure | CGFloat | 曝光度。默认1.0 |
| unlit | BOOL | 设置是否为无光照模式。默认为NO |

##### 三、模型自定义颜色和KHRMaterialVariants材质

```objc
  /**
   * @brief gltf模型⾃定义KHRMaterialVariants材质(需在模型加载完成调⽤)
   * @param index ⾃定义材质的下标
  */
  - (void)setMaterialVariant:(NSUInteger)index;

  /**
   * @brief 获取gltf模型当前的KHRMaterialVariants材质下标 (需在模型加载完成调⽤)
  */
  - (int)getCurrentMaterialVariant;

  /**
   * @brief 获取gltf模型⽀持的KHRMaterialVariants材质信息 (需在模型加载完成调⽤)
  */
  - (NSArray <QModelVariantInfo *> *)getMaterialVariantsInfo;

  /**
   * @brief 模型⾃定义颜⾊(需在模型加载完成调⽤)
   * @param color ⾃定义颜⾊
  */
  - (void)setMonoColor:(UIColor *)color;

  /**
   * @brief 重置模型⾃定义颜⾊(需在模型加载完成调⽤)
  */
  - (void)resetMonoColor;
```

##### 四、骨骼动画

1.开启骨骼动画

```objc
  //播放对应的⻣骼动画
  [self.overlay playAnimationWithIndex:0 speed:0.5 autoRepeat:YES];
```

2.停止骨骼动画

```objc
  //停⽌播放模型动画
  [self.overlay stopAnimation];
```

3.获取骨骼动画

```objc
  //获取模型的⻣骼动画
  NSArray<QModelAnimationInfo*> *animations = [self.overlay
  getAnimationInformation];
```

##### 五、平移动画

```objc
  /**
   *  @brief 图层平移动画接⼝, 仅⽀持模型可视化数据图层
   *  @param positions    图层轨迹点 [lat, lng, lat, lng...]
   *  @param duration      动画持续时间, 单位: 秒
   *  @param rotateOffset     初始旋转⻆度，单位⻆度
   *  @param enableRotate   是否需要⾃动旋转
  */
  - (void)startTranslateAnimation:(NSArray<NSNumber *> *)positions duration:
  (CGFloat)duration initRotation:(CGFloat)rotateOffset autoRotate:(BOOL)enableRotate;
```

##### 六、模型事件回调

```objc
  //平移动画结束回调
  - (void)glOverlay:(QGLOverlay *)glOverlay translateAnimationDidComplete:
  (BOOL)finished
  {
       NSLog(@"%s", __FUNCTION__);
  }
  //点击回调
  - (void)glOverlay:(QGLOverlay *)glOverlay didTap:(QOverlayObject *)overlayObject
  {
       NSLog(@"%s. name:%@", __FUNCTION__, overlayObject.name);
  }

  //加载状态回调
  - (void)glOverlay:(QGLOverlay *)overlay loadStatus:(QGLOverlayLoadStatus)status
  withProgress:(CGFloat)progress
  {
       NSLog(@"%s. %d. %.2f", __FUNCTION__, (int)status, progress);
  }
```

### 1.34 检索功能概述及接入

最后更新时间:2025-03-25

---

地图 SDK 提供的检索能力依托于腾讯地图开放平台提供的 WebService API，所有的检索接口都有[配额限制](https://lbs.qq.com/quotaImprove)，如果您希望更大的配额，请注册腾讯地图开发者并付费购买所需的配额。在使用检索功能前，请先阅读 [WebService API](https://lbs.qq.com/webservice_v1/index.html) 入门指南。

#### 一、接入步骤

1. 在[腾讯地图控制台](https://lbs.qq.com/dev/console/user/info)的Key管理页面，进入想要开启检索功能的Key设置页面，并勾选WebServiceAPI功能：  
    ![](https://p.qpic.cn/lbsconsole/0/3a3670111ddbeb8c3c695110dda8e3b0/0)

2. 在AppDelegate文件中引入头文件，并在`application: didFinishLaunchingWithOptions:`方法中设置apiKey  
    <!--CODEINLINE-->  
    #import "AppDelegate.h"  
    #import <QMapKit/QMSSearchServices.h>  
    @implementation AppDelegate  
    - (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {  
    // 启用检索功能  
    [QMSSearchServices sharedServices].apiKey = @"ApiKey";  
    return YES;  
    }  
    @end  
    <!--/CODEINLINE-->
3. 在使用检索功能的控制器中，引入QMSSearcher头文件，初始化QMSSearcher对象并指定当前控制器为代理：  
    <!--CODEINLINE-->  
    #import <QMapKit/QMSSearcher.h>  
    @interface KeywordHintViewController () <QMSSearchDelegate>  
    @property (nonatomic, strong) QMSSearcher *mapSearcher;  
    @end  
    @implementation KeywordHintViewController  
    - (void)viewDidLoad {  
    [super viewDidLoad];  
    self.mapSearcher = [[QMSSearcher alloc] initWithDelegate:self];  
    }  
    <!--/CODEINLINE-->

#### 二、签名校验

iOS SDK在4.4.0版本加入了签名校验功能，在配置检索功能的Key时，可以通过下列代码来设置secret key。

```ObjC
[[QMSSearchService sharedServices] setSecretKey:@"SecretKey"];
```

#### 三、注意点

1. 地图SDK的检索功能是对WebServiceAPI服务能力的封装，目前SDK暂时不支持WebServiceAPI服务的授权ip，想要正常使用可勾选区域白名单以及授权ip但输入框留空。如果需要使用签名校验功能，请根据上述教程来配置。
2. 如果需要在SDK端使用WebServiceAPI的加密功能，则需要自行调用WebServiceAPI接口。
3. 如若返回的错误码在SDK文档中没有包含，可以参考WebServiceAPI文档中对应的内容，如地点搜索：[https://lbs.qq.com/service/webService/webServiceGuide/webServiceSearch。](https://lbs.qq.com/service/webService/webServiceGuide/webServiceSearch%E3%80%82)

### 1.35 地点搜索

最后更新时间:2025-03-26

---

地点搜索 `searchWithPoiSearchOption:(QMSPoiSearchOption *)poiSearchOption;` 接口，封装了腾讯地图 WebService API 的地点搜索功能，更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-search.html)。这里对 SDK 提供的地点搜索接口做简要描述。

地点搜索根据搜索参数的不同，主要分为以下几个功能：

1. 搜索参数概览
2. 发起搜索和结果回调
3. 指定地区搜索
4. 周边搜索
5. 矩形搜索

#### 一、搜索参数概览

##### 1. 参数概览

QMSPoiSearchOption类型为地点搜索的请求参数，该类型包含如下属性：

| 属性 | 说明 |
| --- | --- |
| NSString *keyword | **必填**<br>POI搜索关键字，用于全文检索字段<br>例如：keyword=酒店 |
| NSString *boundary | **必填**<br>搜索地理范围, 语法请参考[官网](http://lbs.qq.com/webservice_v1/guide-search.html#boundary_detail)介绍 |
| NSString *filter | 筛选条件，语法请参考[官网](https://lbs.qq.com/webservice_v1/guide-search.html#filter_detail) |
| NSUInteger page_size | 请求数据每页条目数，最大限制为20条，默认10条。 |
| NSUInteger page_index | 第x页，默认第1页 |
| NSString *orderby | 排序，目前仅周边搜索（boundary=nearby） |

##### 2. 构建关键字搜索参数

i. 设置关键字搜索参数 QMSPoiSearchOption，keyword为必填字段

```
```objC
QMSPoiSearchOption poiSearchOption = [[QMSPoiSearchOption alloc] init];

[poiSearchOption setKeyword:@"餐厅"];
// 或者
poiSearchOption.keyword = @"餐厅";
```
```

ii. page_size 和 page_index 参数
+ page_size：每页条目数，最大限制为20条，默认10条。
+ page_index：为搜索结果的页数索引，第x页，默认为第1页。

```
```objC
// 每页条目数
[poiSearchOption setPage_size:5];
或者
poiSearchOption.page_size = 10;

// 页数索引
[poiSearchOption setPage_index:3];
或者
self.poiSearchOption.page_index = 3;
```
```

iii. filter参数

```
filter为筛选条件，用户通过设置特定的条件对搜索结果进行过滤，最多支持5个分类词。

搜索指定分类：

例如传入"category=公交站"则最终会被组装为filter=category=公交站，筛选出包含“公交站”的结果分类

```objC
[poiSearchOption setFilter:@"category=公交站"];
```

搜索多个分类：

举例："category=大学,中学"（以英文逗号分隔筛选条件）筛选出包含“大学,中学”的结果分类

```objC
[poiSearchOption setFilter:@"category=大学,中学"];
```

用户还可以传入NSString类型数组通过 `setFilterByCategories:` 接口构建filter，最多支持5个分类词。

```objC
NSArray <NSString *> *filterArray = [NSArray arrayWithObjects:@"烧烤", @"日料", @"中餐", nil];
[poiSearchOption setFilterByCategories:filterArray];
```

注：腾讯地图POI分类关键词参考：[http://lbs.qq.com/webservice_v1/guide-appendix.html](http://lbs.qq.com/webservice_v1/guide-appendix.html)
```

iv. orderby参数

```
orderby为排序方式，目前仅支持周边搜索（boundary=nearby)。支持按距离由近到远排序，默认取值取值：_distance，以到boundary的中心点距离排序；当orderby为空时，以POI权重排序。
```

#### 二、发起搜索和结果回调

##### 1、发起POI检索：

调用QMSSearcherAPI中的`searchWithPoiSearchOption:`发起指定区域检索

```objC
[self.mySearcher searchWithPoiSearchOption:poiSearchOption];
```

##### 2、回调中出解析数据

当检索成功后，会调用到`searchWithPoiSearchOption: didReceiveResult:`回调函数:

```objC
- (void)searchWithPoiSearchOption:(QMSPoiSearchOption *)poiSearchOption didReceiveResult:(QMSPoiSearchResult *)poiSearchResult
{
  // 获取结果中的第一个POI数据 
  QMSPoiData *poiData = [poiSearchResult.dataArray objectAtIndex:0];
	
  NSLog(@"result is: %@", self.poiSearchResult);
	
  // 详细POI数据解析，请参考 [demo](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)
}
```

QMSPoiSearchResult参数说明：

| 属性 | 说明 |
| --- | --- |
| NSUInteger count | 本次搜索结果总数 |
| NSArray *dataArray | 搜索结果POI数组，每项为一个POI(QMSPoiData)对象 |

QMSPoiData参数说明：

| 属性 | 说明 |
| --- | --- |
| NSString *id_ | POI唯一标识 |
| NSString *title | poi名称 |
| NSString *address | 地址 |
| NSString *tel | 电话 |
| NSString *category | POI分类 |
| QMSPoiType type | POI类型，值说明：<br>0：普通POI<br>1：公交车站<br>2：地铁站<br>3：公交线路<br>4：行政区划 |
| CLLocationCoordinate2D location | 坐标(经纬度) |
| NSArray *boundary | 轮廓，坐标数组，面积较大的POI会有，如住宅小区。数组里为CLLocationCoordinate2D类型数据。<br>**非必有字段** |
| double _distance | 距离，单位： 米，在周边搜索、城市范围搜索传入定位点时返回 |

##### 3、错误信息回调

当检索失败时，回调函数`searchWithSearchOption: didFailWithError:`会返回对应的错误信息：

```objC
- (void)searchWithSearchOption:(QMSSearchOption *)searchOption didFailWithError:(NSError *)error
{
    NSLog(@"%@",error);
}
```

更详细设置请参考demo

#### 三、指定地区搜索

QMSPoiSearchOption搜索参数中的boundary属性为指定搜索的地区，该参数可以通过字符串方式构建，也可以通过QMSPoiSearchOption提供的`setBoundaryByRegionWithCityName:`方法来构建。

##### 1、以字符串形式配置请求参数：

参数格式：`boundary=region(city_name, [auto_extend], [lat,lng])`

参数说明：

| 参数 | 说明 |
| --- | --- |
| city_name | 检索区域名称，城市名字，如：`city_name=@"北京市"`。 |
| auto_extend | 可选参数，取值为0和1。<br>取值1：默认值，若当前城市搜索无结果，则自动扩大范围；​<br>取值0：仅在当前城市搜索。 |
| lat,lng | 可选参数。<br>当用户使用泛关键词搜索时（如酒店、超市），这类搜索多为了查找附近，使用此参数，搜索结果以此坐标为中心，返回就近地点，体验更优。 |

示例如下：

```objC
// 仅在北京搜索
poiSearchOption.boundary = @"region(北京,0)"; 
	
// 以坐标 (39.901268, 116.9403854) 为中心，返回就近地点搜索结果;
poiSearchOption.boundary = @"region(北京, 0, 39.901268, 116.9403854)";
```

##### 2、通过`setBoundaryByRegionWithCityName:`方法指定参数：

```objC
// 在北京搜索
[poiSearchOption setBoundaryByRegionWithCityName:@"北京" autoExtend:YES];
setBoundaryByRegionWithCityName:(NSString *)cityName autoExtend:(BOOL)isAutoEntend;
	
// 在北京以坐标 (39.901268, 116.9403854) 为中心点搜索
[option setBoundaryByRegionWithCityName:@"北京" autoExtend:YES center:CLLocationCoordinate2DMake(39.901268, 116.9403854)];
```

##### 3、指定地区搜索示例：

指定在北京地区搜索餐厅，示例如下：

```objC
poiSearchOption.boundary = @"region(北京,0)";
poiSearchOption.keyword  = @"餐厅";
[self.mySearcher searchWithPoiSearchOption: poiSearchOption];
```

下图仅在地图上标记第一页的搜索：

![](https://p.qpic.cn/lbsconsole/0/479749e4041c19782786fa1cd3106506/0)

#### 四、周边搜索

周边搜索参数与指定地区搜索参数类似，同样是使用`boundary`属性指定，不同的是周边搜索使用的关键字为`nearby`。周边搜索指定一个中心坐标，一个半径，以这两个参数构成的圆形区域进行搜索。

##### 1、以字符串形式配置参数

参数格式：`nearby([lat,lng], radius<半径/米>, [auto_extend])`

参数说明：

| 参数 | 说明 |
| --- | --- |
| lat,lng | 搜索结果以此坐标为中心，返回就近地点。 |
| radius | 半径，最大支持1000米 |
| auto_extend | 可选参数，当前范围无结果时，是否自动扩大范围，取值为0或1。<br>取值1，默认值，自动扩大范围；<br>取值0，不扩大范围。 |

示例如下：

```objC
// 以 (39.908491, 116.374328) 为中心，搜索半径500米范围
poiSearchOption.boundary = @"nearby(39.908491,116.374328,500,0)";
```

##### 2、通过`setBoundaryByNearbyWithCenterCoordinate: radius: autoExtend:`方法指定参数

```objC
// 以 (39.908491,116.374328) 为中心点，在搜索半径为500米
[poiSearchOption setBoundaryByNearbyWithCenterCoordinate:CLLocationCoordinate2DMake(39.908491, 116.374328)
                                                  radius:10
                                              autoExtend:NO];
```

##### 3、周边搜索示例：

指定坐标(39.908491, 116.374328)为中心点，半径500米范围内搜索餐厅，示例如下：

```objC
poiSearchOption.boundary = @"nearby(39.908491, 116.374328, 500, 0)";
poiSearchOption.keyword  = @"餐厅";
[self.mySearcher searchWithPoiSearchOption: poiSearchOption];
```

下图仅在地图上标记第一页的搜索结果：

![](https://p.qpic.cn/lbsconsole/0/159ebfaad177f059f26fefcd9324fea0/0)

#### 五、矩形搜索

矩形搜索参数与周边搜索参数类似，同样是使用`boundary`属性指定，不同的是矩形搜索使用的关键字为`rectangle`，并使用两个坐标构成的矩形区域进行搜索。

##### 1、以字符串形式配置参数

参数格式：`boundary=rectangle(lat1, lng1<左下/西南>, lat2, lng2<右上/东北>)`

参数说明：

| 参数 | 说明 |
| --- | --- |
| lat1,lng1 | 左下即西南方向的坐标 |
| lat2,lng2 | 右上即东北方向的坐标 |

示例如下：

```objC
// 在左下角 (39.908491, 116.374328)，右上角(39.918491, 116.384328)的矩形内搜索
poiSearchOption.boundary = @"rectangle(39.908491, 116.374328, 39.918491, 116.384328)";
```

##### 2、通过`setBoundaryByRectangleWithleftBottomCoordinate: rightTopCoordinate:`方法指定参数

```objC
[poiSearchOption setBoundaryByRectangleWithleftBottomCoordinate:CLLocationCoordinate2DMake(39.908491,116.374328)
                                      rightTopCoordinate:CLLocationCoordinate2DMake(39.918491,116.384328)];
```

##### 3、矩形搜索示例：

指定西南(39.907293,116.368935)和东北(39.914996,116.379321)坐标构成的矩形范围搜索餐厅，示例如下：

```objC
[poiSearchOption setBoundaryByRectangleWithleftBottomCoordinate:CLLocationCoordinate2DMake(39.907293,116.368935)
                                             rightTopCoordinate:CLLocationCoordinate2DMake(39.914996,116.379321)];

poiSearchOption.keyword = @"餐厅";

[self.mySearcher searchWithPoiSearchOption:poiSearchOption];
```

下图仅在地图上标记第一页的搜索结果：

![](https://p.qpic.cn/lbsconsole/0/7e078453acccb25ab75f4a74100ad0f6/0)

### 1.36 关键词输入提示

最后更新时间:2025-03-25

---

关键词输入提示 `searchWithSuggestionSearchOption:` 接口，封装了腾讯地图 WebService API 的关键字提示功能，关键字提示检索是指根据用户输入的关键词，给出对应的提示信息，将最有可能的搜索词呈现给用户，减少用户输入信息，大大提升用户体验。如：输入“北京”，提示“北京站”，“北京西站”等。效果示例图如下：

![](https://p.qpic.cn/lbsconsole/0/25106872f3d06529651e34b209bf27da/0)

更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-suggestion.html)。这里对 SDK 提供的地点搜索接口做简要描述。

#### 一、关键词输入提示参数说明

##### 1、构建参数

设置关键字输入提示参数 QMSSuggestionSearchOption，其中 keyword 和 region 是必填字段：

```objC
QMSSuggestionSearchOption sugOption = [[QMSSuggestionSearchOption alloc] init];

sugOption.keyword = @"北京南";

sugOption.region = @"北京";
```

##### 2、其他参数说明

| 属性 | 说明 |
| --- | --- |
| NSString *filter | 搜索指定分类，可搜索多个分类。语法请参考[官网](http://lbs.qq.com/webservice_v1/guide-search.html#boundary_detail)介绍。<br>举例：category=大学,中学。 |
| NSNumber *region_fix | 是否自动扩大搜索范围，取值为0或1。<br>取值0：默认值，当前城市无结果时，自动扩大范围到全国匹配；<br>取值1：固定在当前城市 |
| NSString *location | 定位坐标<br>传入后，若用户搜索关键词为类别词（如酒店、餐馆时），与此坐标距离近的地点将靠前显示。<br>格式：location=lat,lng |
| NSNumber *get_subpois | 是否返回子地点，如大厦停车场、出入口等，取值为0或1；<br>取值0：默认值，不返回；<br>取值1：返回。 |
| NSNumber *policy | 检索策略，目前支持：<br>policy=0：默认，常规策略；<br>policy=1：本策略主要用于收货地址、上门服务地址的填写，提高了小区类、商务楼宇、大学等分类的排序，过滤行政区、道路等分类（如海淀大街、朝阳区等），排序策略引入真实用户对输入提示的点击热度，使之更为符合此类应用场景，体验更为舒适；<br>policy=10：出行场景（网约车） – 起点查询；<br>policy=11：出行场景（网约车） – 终点查询 |
| NSString *address_format | 可选值，示例:`address_format=short`，返回“不带行政区划的”短地址 |
| NSNumber *page_index | 页码，从1开始，最大页码需通过count进行计算，必须与page_size同时使用 |
| NSNumber *page_size | 每页条数，取值范围1-20，必须与page_index 时使用 |

#### 二、发起关键字提示检索

1. 调用QMSSearcherAPI中的 `searchWithSuggestionSearchOption:` 发起关键字提示检索  
    <!--CODEINLINE-->  
    [self.mySearcher searchWithSuggestionSearchOption:sugOption];  
    <!--/CODEINLINE-->
2. 在回调中处理搜索数据  
    当检索成功后，会调用到 `searchWithSuggestionSearchOption: didReceiveResult:` 回调函数，通过解析 QMSSuggestionResult 数据把所需的结果绘制到地图上。  
    <!--CODEINLINE-->  
    - (void)searchWithSuggestionSearchOption:(QMSSuggestionSearchOption *)suggestionSearchOption didReceiveResult:(QMSSuggestionResult *)suggestionSearchResult  
    {  
    self.sugResult = suggestionSearchResult;  
    NSLog(@"suggest result:%@", suggestionSearchResult);  
    }  
    <!--/CODEINLINE-->  
    在回调中，可通过 QMSSuggestionResult 中的 dataArray 获取 QMSSuggestionPoiData 对象，从中得到POI数据。  
    <!--CODEINLINE-->  
    // 获取第一个POI数据  
    QMSSuggestionPoiData *poiData = [suggestionSearchResult.dataArray objectAtIndex:0];  
    // 获取第一个subPOI数据  
    QMSSuggestionSubPoiData *subPOIData = [suggestionSearchResult.sub_pois objectAtIndex:0];  
    <!--/CODEINLINE-->

#### 三、检索结果参数说明

##### 1、QMSSuggestionResult属性说明

| 属性 | 说明 |
| --- | --- |
| NSUInteger count | 本次搜索结果总数。 |
| NSArray *dataArray | 提示词数组，每项为一个POI(QMSSuggestionPoiData)对象。 |
| NSArray *sub_pois | 子地点列表，仅在输入参数get_subpois=1时返回。<br>每项为一个POI(QMSSuggestionSubPoiData)对象。 |

##### 2、QMSSuggestionPoiData属性说明

| 属性 | 说明 |
| --- | --- |
| NSString *id_ | POI唯一标识 |
| NSString *title | 提示文字 |
| NSString *address | 地址详细描述 |
| NSNumber *adcode | 行政区划代码 |
| NSString *province | 省 |
| NSString *city | 市 |
| NSString *district | 区/县，当type（POI类型）为3（公交线路）时，district由city补全 |
| QMSPoiType type | POI类型，值说明：<br>0：普通POI<br>1：公交车站<br>2：地铁站<br>3：公交线路<br>4：行政区划 |
| CLLocationCoordinate2D location | 坐标(经纬度) |
| double _distance | 距离，单位： 米，传入location（定位坐标）参数时，返回定位坐标到各POI的距离 |

##### 3、QMSSuggestionSubPoiData属性说明

| 属性 | 说明 |
| --- | --- |
| NSString *parent_id | POI唯一标识 |
| NSString *id_ | POI唯一标识 |
| NSString *title | 提示文字 |
| NSString *address | 地址详细描述 |
| CLLocationCoordinate2D location | 坐标(经纬度) |
| NSNumber *adcode | 行政区划代码 |
| NSString *city | 市 |
| NSString *category | POI分类 |
| NSString *category_code | POI分类编码，需在额外字段added_fields中填入category_code |

#### 四、效果示例

示例代码如下：

```objC
QMSSuggestionSearchOption sugOption = [[QMSSuggestionSearchOption alloc] init];

sugOption.keyword = @"北京南";

sugOption.region = @"北京"

[self.mySearcher searchWithSuggestionSearchOption:sugOption];
```

提示输入检索结果的第一页数据：

![](https://p.qpic.cn/lbsconsole/0/742d06330211c2cbfd26041abedfeba6/0)

点击选择北京南站后：

![](https://p.qpic.cn/lbsconsole/0/62737c0216635e11adfe345519f248b5/0)

#### 五、错误信息回调

当检索失败时，回调函数 `searchWithSearchOption: didFailWithError:` 会返回对应的错误信息

```objC
- (void)searchWithSearchOption:(QMSSearchOption *)searchOption didFailWithError:(NSError *)error
{
    NSLog(@"%@",error);
}
```

更详细设置请参考 [demo](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)

### 1.37 行政区划

最后更新时间:2025-03-25

---

QMSSearcherAPI提供了三个行政区划相关查询接口，封装了腾讯地图 WebService API 的行政区划查询功能，更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-region.html)。这里对 SDK 提供的行政区划查询接口做简要描述。

| 接口名 | 功能 |
| --- | --- |
| searchWithDistrictSearchSearchOption: | 根据关键词搜索行政区划 |
| searchWithDistrictListSearchOption: | 发起全国行政区域检索 |
| searchWithDistrictChildrenSearchOption: | 发起子级行政区域检索 |

#### 一、构建行政区划搜索参数

##### 1、QMSDistrictSearchSearchOption关键词检索参数

构建关键字行政区域检索参数 QMSDistrictSearchSearchOption，其中 keyword 为必填字段：

```objC
QMSDistrictSearchSearchOption *distOpt = [[QMSDistrictSearchSearchOption alloc] init];
[distOpt setKeyword:@"北京"];
```

参数说明：

| 参数 | 说明 |
| --- | --- |
| NSString *keyword | 搜索关键词：<br>支持输入一个文本关键词：keyword=北京<br>支持多个行政区划代码，英文逗号分隔：keyword=130681,419001 |

##### 2、QMSDistrictListSearchOption全国行政区域检索参数

该参数无必填字段，初始化后即可发起行政区域检索。

```objC
QMSDistrictListSearchOption *listOpt = [[QMSDistrictListSearchOption alloc] init];
```

##### 3、QMSDistrictChildrenSearchOption子级行政区域检索参数

构建子级行政区域检索参数QMSDistrictChildrenSearchOption，id为非必填字段，缺省时返回最顶级行政区划：

```objC
QMSDistrictChildrenSearchOption *childOpt = [[QMSDistrictChildrenSearchOption alloc] init];
[childOpt setID:@"110000"];
```

参数说明：

| 参数 | 说明 |
| --- | --- |
| NSString *ID | 父级行政区划ID，缺省时则返回最顶级行政区划 |

#### 二、发起行政区域检索

调用QMSSearcherAPI中的`searchWithDistrictSearchSearchOption:`发起关键词行政区域检索

```objC
[self.mySearcher searchWithDistrictSearchSearchOption:distOpt];
```

调用QMSSearcherAPI中的`searchWithDistrictListSearchOption:`发起全国行政区域检索

```objC
[self.mySearcher searchWithDistrictListSearchOption:listOpt];
```

调用QMSSearcherAPI中的`searchWithDistrictChildrenSearchOption:`发起子级行政区域检索

```objC
[self.mySearcher searchWithDistrictChildrenSearchOption:childOpt];
```

#### 三、在回调中处理搜索数据

当检索成功后，会调用到`searchWithDistrictSearchOption: didReceiveResult:`回调函数，通过解析QMSDistrictSearchResult 数据把所需的结果绘制到地图上。

```objC
- (void)searchWithDistrictSearchOption:(QMSDistrictBaseSearchOption *)districtSearchOption didRecevieResult:(QMSDistrictSearchResult *)districtSearchResult
{
    self.distResult = districtSearchResult;
    NSLog(@"%@",self.distResult);
}
```

##### 1、QMSDistrictSearchResult类属性说明：

| 属性 | 说明 |
| --- | --- |
| NSArray&lt;NSArray&lt;QMSDistrictData *> *> *result | 结果数组：<br>第0项，代表一级行政区划；<br>第1项，代表二级行政区划，以此类推；<br>使用getchildren接口时，仅为指定父级行政区划的子级；<br>元素类型包含QMSDistrictData元素的数组 |

##### 2、QMSDistrictData类属性说明：

| 属性 | 说明 |
| --- | --- |
| NSString *id_ | 行政区划唯一标识；注：省直辖地区，在数据表现上有一个重复的虚拟节点（其id最后两位为99），其目的是为了表明省直辖关系而增加的，开发者可根据实际需要选用 |
| NSString *name | 简称，如“内蒙古” |
| NSString *fullname | 全称，如“内蒙古自治区” |
| CLLocationCoordinate2D location | 中心点坐标(经纬度) |
| NSArray&lt;NSString *> *pinyin | 行政区划拼音，每一下标为一个字的全拼<br>如：[“nei”,“meng”,“gu”] |
| NSArray&lt;NSNumber *> *cidx | 子级行政区划在下级数组中的下标位置 |
| NSArray *polygon | 行政区域轮廓坐标点串,类型为encode的CLLocationCoordinate2D |
| NSArray &lt;NSArray &lt;NSValue *> *> *polygons | 一个或多个行政区域轮廓坐标点串数组,元素类型为encode的CLLocationCoordinate2D |

获取检索结果result里的数据可以参考demo

#### 四、效果示例

##### 1、关键词检索行政区划

使用 QMSDistrictSearchSearchOption 参数搜索 “北京”：

```objC
QMSDistrictSearchSearchOption *distOpt = [[QMSDistrictSearchSearchOption alloc] init];
[distOpt setKeyword:@"北京"];
[self.mySearcher searchWithDistrictSearchSearchOption:distOpt];
```

![](https://p.qpic.cn/lbsconsole/0/3b019d3888e4f4f2b884d529fee98820/0)

##### 2、全国行政区划检索

使用 QMSDistrictListSearchOption 参数搜索：

```objC
QMSDistrictListSearchOption *listOpt = [[QMSDistrictListSearchOption alloc] init];
[self.mySearcher searchWithDistrictListSearchOption:listOpt];
```

![](https://p.qpic.cn/lbsconsole/0/5625be803764c9d89760fbbe908e420f/0)

##### 3、子级行政区划检索

使用 QMSDistrictChildrenSearchOption 参数搜索"110000"：

```objC
QMSDistrictChildrenSearchOption *childOpt = [[QMSDistrictChildrenSearchOption alloc] init];
[childOpt setID:@"110000"];
[self.mySearcher searchWithDistrictChildrenSearchOption:childOpt];
```

![](https://p.qpic.cn/lbsconsole/0/95fecd813d16e22d290dabf2ebe51850/0)

#### 五、行政区域轮廓点串

腾讯地图SDK自4.4.0版本起支持搜索行政区域点串。

1. 构造检索参数：如果需要获取行政区域的轮廓点串，在构造检索参数时 keyword 属性需要制定为行政区域的adcode，使用行政区域的名称则不会生效：  
    <!--CODEINLINE-->  
    // 以北京市为例  
    QMSDistrictSearchSearchOption *option = [[QMSDistrictSearchSearchOption alloc] init];  
    option.keyword = @"110000";  
    // 纯陆地行政区划，可通过max_offset设置返回轮廓的抽稀级别  
    option.get_polygon = QMSDistrictPolygonWithLandOnly;  
    // 轮廓点的抽吸精度  
    option.max_offset = 100;  
    [self.searcher searchWithDistrictSearchSearchOption:option];  
    <!--/CODEINLINE-->
2. 获取检索结果：QMSDistrictData 检索结果数据类型新增了 `NSArray *polygon` 属性，该属性包含了行政区域轮廓坐标点串：  
    <!--CODEINLINE-->  
    - (void)searchWithDistrictSearchOption:(QMSDistrictBaseSearchOption *)districtSearchOption didRecevieResult:(QMSDistrictSearchResult *)districtSearchResult {  
    NSArray *districtArray = districtSearchResult.result.firstObject;  
    QMSDistrictData *data = districtArray.firstObject;  
    CLLocationCoordinate2D coords[data.polygon.count];  
    for (int i = 0; i < data.polygon.count; i++) {  
    NSValue *coordValue = data.polygon[i];  
    coords[i] = [coordValue coordinateValue];  
    }  
    QPolygon *polygon = [[QPolygon alloc] initWithWithCoordinates:coords count:data.polygon.count];  
    [self.mapView addOverlay:polygon];  
    }  
    <!--/CODEINLINE-->
3. 效果如下图所示：  
    ![](https://p.qpic.cn/lbsconsole/0/61804ebadd9e1996c238fc09b6bb7dec/0)

#### 六、错误信息回调

当检索失败时，回调函数`searchWithSearchOption: didFailWithError:`会返回对应的错误信息

```objC
- (void)searchWithSearchOption:(QMSSearchOption *)searchOption didFailWithError:(NSError *)error
{
    NSLog(@"%@",error);
}
```

更详细设置请参考 [demo](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)

### 1.38 地址解析

最后更新时间:2025-03-21

---

地址解析`searchWithGeoCodeSearchOption:revGeoOption`接口提供由地址描述到所述位置坐标的转换功能。更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-geocoder.html)。这里对 SDK 提供的地址解析接口做简要描述。

#### 一、地址解析接口参数

设置地址解析检索参数 QMSGeoCodeSearchOption，其中 address 为必填字段：

| 属性 | 说明 |
| --- | --- |
| NSString *address | 必填，用于做地理编码的地址；<br>如：address=北京市海淀区彩和坊路海淀西大街74号 |
| NSString *region | 指定地址所属城市；<br>如：region=北京 |

示例如下：

```objC
QMSGeoCodeSearchOption *geoOption = [[QMSGeoCodeSearchOption alloc] init];
[geoOption setAddress:@"北京市海淀区彩和坊路海淀西大街74号"];
[geoOption setRegion:@"北京"];
```

#### 二、发起地址解析检索

调用QMSSearcherAPI中的`searchWithGeoCodeSearchOption:`发起地址解析检索

```objC
[self.mySearcher searchWithGeoCodeSearchOption:revGeoOption];
```

#### 三、在回调中处理搜索数据

当检索成功后，会调用到`searchWithGeoCodeSearchOption: didReceiveResult:`回调函数，通过解析 QMSGeoCodeSearchResult 数据把所需的结果绘制到地图上。

```objC
- (void)searchWithGeoCodeSearchOption:(QMSGeoCodeSearchOption *)geoCodeSearchOption didReceiveResult:(QMSGeoCodeSearchResult *)geoCodeSearchResult
{ 
    NSLog(@"geoCodeResult: %@", geoCodeSearchResult);
}
```

##### 1. QMSReverseGeoCodeSearchResult类属性说明：

| 属性 | 说明 |
| --- | --- |
| NSString *address | 地址描述 |
| [QMSReGeoCodeFormattedAddresses](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_re_geo_code_formatted_addresses.html) *formatted_addresses | 位置描述 |
| [QMSAddressComponent](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_address_component.html) *address_component | 地址部件，address不满足需求时可自行拼接 |
| [QMSReGeoCodeAdInfo](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_re_geo_code_ad_info.html) *ad_info; | 行政区划信息 |
| [QMSReGeoCodeAddressReference](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_re_geo_code_address_reference.html) *address_reference | 坐标相对位置参考 |
| NSArray &lt;[QMSReGeoCodePoi](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_re_geo_code_poi.html) *> *poisArray | POI数组，对象中每个子项为一个POI(QMSReGeoCodePoi)对象 |
| [QMSAddressComponent](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_address_component.html) *address_components | 解析后的地址部件 |
| NSUInteger poi_count | 查询的周边poi的总数 |

详细类别请参考QMSSearchResult.h文件说明

#### 四、效果示例

在北京地区检索“北京市海淀区彩和坊路海淀西大街74号”，示例如下：

```objC
QMSGeoCodeSearchOption *geoOption = [[QMSGeoCodeSearchOption alloc] init];
[geoOption setAddress:@"北京市海淀区彩和坊路海淀西大街74号"];
[geoOption setRegion:@"北京"];
[self.mySearcher searchWithGeoCodeSearchOption:revGeoOption];
```

根据地址检索出的结果生成对应的POI点：

![](https://p.qpic.cn/lbsconsole/0/a9f356214a67b280c67108b2167d8052/0)

POI信息详情如下：

![](https://p.qpic.cn/lbsconsole/0/1ede25d9680ffa10c1d86d4cafdd3013/0)

#### 五、错误信息回调

当检索失败时，回调函数`searchWithSearchOption: didFailWithError:`会返回对应的错误信息

```objC
- (void)searchWithSearchOption:(QMSSearchOption *)searchOption didFailWithError:(NSError *)error
{
    NSLog(@"%@",error);
}
```

更详细设置请参考 [demo](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)

### 1.39 逆地址解析

最后更新时间:2025-03-25

---

逆地址解析`searchWithReverseGeoCodeSearchOption:`接口提供由坐标到坐标所在位置的文字描述的转换。输入坐标返回地理位置信息和附近poi列表。目前应用于物流、出行、O2O、社交等场景。服务响应速度快、稳定，支撑亿级调用。更详细的接口描述可以查阅[官网](https://lbs.qq.com/webservice_v1/guide-gcoder.html)。

1. 满足传统对省市区、乡镇村、门牌号、道路及交叉口、河流、湖泊、桥、poi列表的需求。
2. 提供易于人理解的地址描述：海淀区中钢国际广场(欧美汇购物中心北)。
3. 提供精准的商圈、知名的大型区域、附近知名的一级地标、代表当前位置的二级地标等。

#### 一、逆地址解析接口参数

设置逆地址解析检索参数 QMSReverseGeoCodeSearchOption，其中 location 为必填字段

```objC
QMSReverseGeoCodeSearchOption revGeoOption = [[QMSReverseGeoCodeSearchOption alloc] init];

[revGeoOption setLocationWithCenterCoordinate:CLLocationCoordinate2DMake(39.907053,116.395984)];
```

##### 1、QMSReverseGeoCodeSearchOption参数说明

| 参数 | 说明 |
| --- | --- |
| NSString *location | 位置坐标，格式：`location=lat<纬度>,lng<经度>` |
| NSString *poi_options | 周边POI（AOI）列表控制参数：<br>1.返回短地址，缺省时返回长地址<br>poi_options=address_format=short<br>2. 半径，取值范围 1-5000（米）<br>poi_options=radius=5000<br>3. 控制返回场景，<br>poi_options=policy=1/2/3/4/5<br>policy=1[默认] 以地标+主要的路+近距离POI为主，着力描述当前位置；<br>policy=2 到家场景：筛选合适收货的POI，并会细化收货地址，精确到楼栋；<br>policy=3 出行场景：过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化。<br>policy=4 社交签到场景，针对用户签到的热门 地点进行优先排序。<br>policy=5 位置共享场景，用户经常用于发送位置、位置分享等场景的热门地点优先排序<br>注：policy=1/2/3最多返回10条周边POI，policy=4/5最多返回20条，<br>4. 按距离排序<br>poi_options=orderby=_distance，开启POI距离排序<br>注：仅在policy=1/2/3时生效<br>5. 返回POI附加字段：<br>added_fields=字段1,字段2,…<br>可同时指定多个字段，逗号分隔，支持：<br>is_aoi 是否为aoi：1是（即该POI包含轮廓边界），0否<br>category_code 分类代码（仅policy=1/2/3时、及无poi分类筛选时支持）<br>area 控制aoi返回面积，单位：平方米，非aoi返回-1 |
| BOOL get_poi | 是否返回周边POI列表 默认不返回 |
| QMSStreetNumberFormat street_number_format | 控制返回street_number要不要拼上路名,默认值： QMSStreetNumberFormatJoined,具体见 QMSStreetNumberFormat |

##### 2、poi_options单个参数写法示例：

```objC
option.poi_options=@"address_format=short";
```

##### 3、poi_options多个参数英文分号间隔，写法示例：

```objC
option.poi_options=@"address_format=short;radius=5000;page_size=20;page_index=1;policy=2";
```

#### 二、发起逆地址解析检索

调用QMSSearcherAPI中的`searchWithReverseGeoCodeSearchOption:`发起逆地址解析检索

```objC
[self.mySearcher searchWithReverseGeoCodeSearchOption:revGeoOption];
```

#### 三、在回调中处理搜索数据

当检索成功后，会调用到`searchWithReverseGeoCodeSearchOption: didReceiveResult:`回调函数，通过解析 QMSReverseGeoCodeSearchResult 数据把所需的结果绘制到地图上。

```objC
- (void)searchWithReverseGeoCodeSearchOption:(QMSReverseGeoCodeSearchOption *)reverseGeoCodeSearchOption didReceiveResult:(QMSReverseGeoCodeSearchResult *)reverseGeoCodeSearchResult
{
    self.revResult = reverseGeoCodeSearchResult;
    NSLog(@"get result %@",self.revResult);   
}
```

##### 1、QMSReverseGeoCodeSearchResult属性说明：

| 属性 | 说明 |
| --- | --- |
| NSString *address | 地址描述 |
| QMSReGeoCodeFormattedAddresses *formatted_addresses | 位置描述 |
| QMSAddressComponent *address_component | 地址部件，address不满足需求时可自行拼接 |
| QMSReGeoCodeAdInfo *ad_info | 行政区划信息 |
| QMSReGeoCodeAddressReference *address_reference | 坐标相对位置参考 |
| NSArray *poisArray | POI数组，对象中每个子项为一个POI(QMSReGeoCodePoi)对象 |
| NSUInteger poi_count | 查询的周边poi的总数 |

##### 2、QMSReGeoCodePoi属性说明：

从poisArray中可获取地址附近的POI（QMSReGeoCodePoi类）信息，属性说明：

| 属性 | 说明 |
| --- | --- |
| NSString *id_ | POI唯一标识 |
| NSString *title | poi名称 |
| NSString *address | 地址 |
| NSString *category | POI分类 |
| CLLocationCoordinate2D location | 坐标(经纬度) |
| double _distance | 该POI到逆地址解析传入的坐标的直线距离 |
| [QMSReGeoCodePoiAdInfo](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_re_geo_code_poi_ad_info.html) *ad_info | 行政区划信息 |
| NSString *_dir_desc | 逆地址解析传入的坐标的相对方位描述 |

QMSReverseGeoCodeSearchResult 属性说明表格的其他类详情请参考 QMSSearchResult.h文件。

#### 四、效果示例

解析坐标(39.939791, 116.444579)的位置信息：

```objC
QMSReverseGeoCodeSearchOption *revGeoOption = [[QMSReverseGeoCodeSearchOption alloc] init];

[revGeoOption setLocationWithCenterCoordinate:CLLocationCoordinate2DMake(39.939791, 116.444579)];

[revGeoOption setGet_poi:YES];

revGeoOption.poi_options = @"page_size=5;page_index=1";

[self.mySearcher searchWithReverseGeoCodeSearchOption:revGeoOption];
```

在地图上生成的标记点：

![](https://p.qpic.cn/lbsconsole/0/34c5400e2dcdea06a9e8731fb9adc79b/0)

逆地址解析的信息：

![](https://p.qpic.cn/lbsconsole/0/ef63185808908f8e737b96cd37ebcaae/0)

#### 五、错误信息回调

当检索失败时，回调函数`searchWithSearchOption: didFailWithError:`会返回对应的错误信息

```objC
- (void)searchWithSearchOption:(QMSSearchOption *)searchOption didFailWithError:(NSError *)error
{
    NSLog(@"%@",error);
}
```

更详细设置请参考 [demo](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)

### 1.40 路线规划

最后更新时间:2025-03-25

---

iOS 地图 SDK 提供的路线规划功能支持多种交通方式的路线计算能力，包括：

1. 驾车（driving）：支持结合实时路况、少收费、不走高速等多种偏好，精准预估到达时间（ETA）。
2. 步行（walking）：基于步行路线规划。
3. 骑行（bicycling）：基于自行车的骑行路线。
4. 公交（transit）：支持公共汽车、地铁等多种公共交通工具的换乘方案计算。
5. 货车（trucking）：基于道路客观条件产生的宽高重限制和行政部门规定的限制，结合实时路况、少收费、不走高速、躲避拥堵等多种偏好，对货车路线进行规划。

#### 一、请求参数概览

##### 1、驾车

QMSDrivingRouteSearchOption参数列表如下：

| 属性 | 说明 |
| --- | --- |
| NSString *from | 起点坐标格式: from=lat&lt;纬度>,lng&lt;经度> |
| NSString *from_poi | 起点POI ID，传入后，优先级高于from（坐标）, 样例: 4077524088693206111 |
| NSString *from_track | 起点轨迹，可通过`setTrackPoints`生成，格式样例：40.037029,116.316633,16,500,160…. |
| NSString *to | 终点坐标格式: to=lat&lt;纬度>,lng&lt;经度> |
| NSString *to_poi | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优；<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点样例: 4077524088693206111 |
| NSString *policy | 路线规划条件参考一下枚举值: <br>LEAST_TIME: 表示速度优先；<br>LEAST_FEE: 表示费用优先；<br>LEAST_DISTANCE: 表示距离优先；<br>REAL_TRAFFIC: 表示根据实时路况计算最优路线 |
| QMSDrivingRoutePolicyTypeNew policyType | 置查询策略，单独设置policy 中 策略参数,目前支持的策略类型<br>QMSDrivingRoutePolicyTypeNewLeastTime: 参考实时路况，时间最短;<br>QMSDrivingRoutePolicyTypeNewPickup: 网约车场景 - 接乘客;<br>QMSDrivingRoutePolicyTypeNewTrip: 网约车场景 – 送乘客 |
| QMSDrivingRoutePerference perference | 设置查询偏好，单独设置policy中偏好参数<br>1.无偏好（默认）QMSDrivingRoutePerferenceNone=0,<br>2.参考实时路况QMSDrivingRoutePerferenceRealTraffic=1&lt;&lt;0,<br>3.少收费QMSDrivingRoutePerferenceLeastFee=1&lt;&lt;1,<br>4.高速优先QMSDrivingRoutePerferenceHighwayFirst=1&lt;&lt;2,<br>5.不走高速QMSDrivingRoutePerferenceAvoidHighway=1&lt;&lt;3,<br>6.大路优先QMSDrivingRoutePerferenceHighroadFirst=1&lt;&lt;4,<br>7.该策略会通过终点坐标查找所在地点（如小区/大厦等），并使用地点出入口做为目的地，使路径更为合理QMSDrivingRoutePerferenceNavPointFirst=1&lt;&lt;5 |
| QMSRouteTagType tag_mode | 路线标签形式,默认QMSRouteTagTypeAll:0,返回全部标签v1+v2,中文标签混合返回;QMSRouteTagTypeChinese:1,返回全中文&lt;=4字标签(仅包含v2，不包含解释性标签); |
| NSString *waypoints | 途径点，元素类型为CLLocationCoordinate2D的NSValue类型 |
| NSString *avoid_polygons | 避让区域,元素类型为CLLocationCoordinate2D的NSValue类型 避让区域：支持32个避让区域，每个区域最多可有9个顶 格式：纬度在前，经度在后，用半角逗号 “,” 分隔，小数点后不超过6位，各经纬度之间用半角分号 “;” 分隔。各区域多边形间，用竖线符号分隔 “ |
| NSNumber *heading | 在起点位置时的车头方向，数值型，取值范围0至360（0度代表正北，顺时针一周360度）传入车头方向，对于车辆所在道路的判断非常重要，直接影响路线计算的效果 |
| NSNumber *speed | from辅助参数，速度，单位：米/秒，默认3。 当速度低于1.39米/秒时，heading将被忽略 |
| NSNumber *accuracy | from辅助参数，定位精度，单位：米，取>0数值，默认5。 当定位精度>30米时heading参数将被忽略 |
| NSString *plate_number | 车牌号，填入后，路线引擎会根据车牌对限行区域进行避让，不填则不不考虑限行问题 |
| int get_mp | 是否返回多方案，取值：<br>0：默认，仅返回一条路线方案; <br>1：返回多方案（最多可返回三条方案供用户备选） |
| int no_step | 是否返回路线引导信息，可使回包数据量更小，取值：<br>0：默认，返回路线引导信息; <br>1：不返回 |
| int cartype | 车辆类型（影响限行规则），取值：<br>0：默认，普通汽车; <br>1：新能源 |
| int get_speed | 返回路况信息, 取值：0: [默认]不返回；1: 返回 |
| NSDate *departure_time | 出发时间。若传入时间小于当前时间或者为空，服务端则使用当前时间\ |

##### 2、步行

QMSWalkingRouteSearchOption参数列表如下：

| 属性 | 说明 |
| --- | --- |
| NSString *from | 起点坐标 格式：from=lat&lt;纬度>,lng&lt;经度> |
| NSString *to | 终点坐标 格式：to=lat&lt;纬度>,lng&lt;经度> |
| NSString *from_poi | 起点POI ID，传入后，优先级高于from（坐标）<br>样例: 4077524088693206111 |
| NSString *to_poi | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点。<br>样例: 4077524088693206111 |

##### 3、公交

QMSBusingRouteSearchOption参数列表如下：

| 属性 | 说明 |
| --- | --- |
| NSString *from | 起点坐标 格式：from=lat&lt;纬度>,lng&lt;经度> |
| NSString *to | 终点坐标 格式：to=lat lat&lt;纬度>,lng&lt;经度> |
| NSString *policy | 路线规划优先条件（非必填）<br>排序策略，以下三选一：<br>policy=LEAST_TIME：时间短（默认）<br>policy=LEAST_TRANSFER：少换乘<br>policy=LEAST_WALKING：少步行<br>额外限制条件，可与排序策略配合使用，如：policy=LEAST_TRANSFER,NO_SUBWAY：NO_SUBWAY，不坐地铁 |
| NSDate *departure_time | 出发时间，用于过滤掉非运营时段的线路，不传时默认使用当前时间(非必填) |

#### 二、发起检索

##### 1、发起驾车路线检索

构建驾车路线检索请求参数，然后调用QMSSearcherAPI中的`searchWithDrivingRouteSearchOption:`发起驾车路线检索：

```objC
QMSDrivingRouteSearchOption *drivingOpt = [[QMSDrivingRouteSearchOption alloc] init];
[drivingOpt setPolicyWithType:QMSDrivingRoutePolicyTypeLeastTime];
[drivingOpt setFrom:@"39.983906,116.307999"];
[drivingOpt setTo:@"39.979381,116.314128"];

[self.mySearcher searchWithDrivingRouteSearchOption:drivingOpt];
```

##### 2、发起步行路线检索

构建步行路线检索请求参数，然后调用QMSSearcherAPI中的`searchWithWalkingRouteSearchOption:`发起步行路线检索：

```objC
QMSWalkingRouteSearchOption *walkingOpt = [[QMSWalkingRouteSearchOption alloc] init];
[walkingOpt setFrom:@"39.983906,116.307999"];
[walkingOpt setTo:@"39.979381,116.314128"];

[self.mySearcher searchWithWalkingRouteSearchOption:walkingOpt];
```

##### 3、发起公交路线检索

构建公交路线检索请求参数，然后调用QMSSearcherAPI中的`searchWithBusingRouteSearchOption:`发起公交路线检索

```objC
QMSBusingRouteSearchOption *busOpt = [[QMSBusingRouteSearchOption alloc] init];
[busOpt setFrom:@"40.015109,116.313543"];
[busOpt setTo:@"40.151850,116.296881"];
[busOpt setPolicyWithType:QMSBusingRoutePolicyTypeLeastTime];

[self.mySearcher searchWithBusingRouteSearchOption:busOpt];
```

#### 三、返回结果

##### 1、驾车检索返回结果

当检索成功后，会调用到`searchWithDrivingRouteSearchOption: didReceiveResult:`回调函数，通过解析 QMSDrivingRouteSearchResult 获取路径数据：

```objC
- (void)searchWithDrivingRouteSearchOption:(QMSDrivingRouteSearchOption *)drivingRouteSearchOption didRecevieResult:(QMSDrivingRouteSearchResult *)drivingRouteSearchResult
{
    self.drivingRouteResult = drivingRouteSearchResult;

    NSLog(@"Result: %@", self.drivingRouteResult);
}
```

QMSDrivingRouteSearchResult类属性说明：

| 属性 | 说明 |
| --- | --- |
| QMSResultCode status | 状态码, 0为成功 |
| NSString *message | 状态说明 |
| NSArray *routes | 路径规划方案数组, 元素类型为[QMSRoutePlan](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_route_plan.html) |
| NSString *request_id | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |

QMSRoutePlan类属性详见[QMSSearchResult.h](https://mapapi.qq.com/sdk/map/iOS/doc/_q_m_s_search_result_8h_source.html)

| 属性 | 说明 |
| --- | --- |
| NSString *mode | 方案交通方式 |
| CGFloat distance | 方案整体距离 单位:米 |
| CGFloat duration | 方案估算时间 单位:分钟 四舍五入 |
| NSString *direction | 方案整体方向描述 |
| NSArray *polyline | 方案路线坐标点串, 导航方案经过的点, 每个step中会根据索引取得自己所对应的路段,类型为encode的CLLocationCoordinate2D。具体获取方式可参考demo |
| NSArray *steps | 标记如何通过一个路段的信息，类型为QMSRouteStep |
| QMSDriveRestriction *restriction | 限行信息 |
| QMSTaxiFare *taxi_fare | 预估打车费 |
| CGFloat toll | 预估过路费 |
| CGFloat toll_distance | 收费路段整体距离 单位:米, 需在额外字段added_fields中填入toll_distance |
| int traffic_light_count | 预估红绿灯数 |
| NSArray *tags | 中文标签 |
| NSArray &lt;QMSTrafficCondition *> *speed | 路况信息，对象中每个子项为一个QMSTrafficCondition对象 |
| NSArray &lt;QMSRouteWayPoint *> *waypoints | 途经点，顺序与输入waypoints一致，输入此参数时，才会有此结点返回, 类型为QMSRouteWayPoint |
| NSArray &lt;QMSRoutePlanCityInfo *> *cities | 途径城市列表，元素为 QMSRoutePlanCityInfo, 需在额外字段added_fields中填入cities |

表中涉及到的类详见：[QMSSearchResult.h](https://mapapi.qq.com/sdk/map/iOS/doc/_q_m_s_search_result_8h_source.html)

QMSRouteStep类属性说明：

| 属性 | 说明 |
| --- | --- |
| NSString *instruction | 阶段路线描述 |
| NSString *road_name | 阶段路线路名(非必有) |
| NSString *dir_desc | 阶段路线方向(如"南", 非必有) |
| CGFloat distance | 阶段路线距离 单位:米 |
| CGFloat duration | 时间 单位:分钟 四舍五入 |
| NSString *act_desc | 阶段路线末尾动作(如 ”向南转“, 非必有) |
| NSString *accessorial_desc | 末尾辅助动作(如 “到达终点”, 非必有) |
| NSArray *polyline_idx | 阶段路线坐标点串在方案路线坐标点串的位置<br>从经纬度数组中 根据索引查询这一段路的途经点。 在WebService原始接口做了除2处理, 数据类型为NSNumber。<br>polyline_idx[0]:起点索引<br>polyline_idx[1]:终点索引 |
| int type | 阶段路线的步行设施类型（type），包含：0普通道路，1过街天桥，2地下通道，3人行横道 |

**QMSRouteStep中一重要属性需说明：**

- NSArray *polyline_idx：阶段路线坐标点串在方案路线坐标点串的位置，从经纬度数组中，根据索引查询这一段路的途经点。在WebService原始接口做了除2处理, 数据类型为NSNumber。polyline_idx[0]:起点索引，polyline_idx[1]:终点索引。

获取到的起点索引和终点索引代表着 QMSRoutePlan类中的 NSArray *polyline 相应元素索引的坐标点串值。

##### 2、步行检索返回结果

当检索成功后，会调用到`searchWithWalkingRouteSearchOption: didReceiveResult:`回调函数，通过解析 QMSWalkingRouteSearchResult 获取路线数据：

```objC
- (void)searchWithWalkingRouteSearchOption:(QMSWalkingRouteSearchOption *) walkingRouteSearchOption didRecevieResult:(QMSWalkingRouteSearchResult *) walkingRouteSearchResult
{
    self.walkingRouteResult = walkingRouteSearchResult;

    NSLog(@"Result: %@", self.walkingRouteResult);
}
```

腾讯地图SDK自4.4.1版本，步行路线规划检索结果会返回阶段路线的步行设施类型：

```ObjC
/*!
 *  @brief  阶段路线的步行设施类型（type），包含：0普通道路，1过街天桥，2地下通道，3人行横道
 */
@property (nonatomic, assign) int type;
```

步行的其他返回结果数据结构与驾车基本一致，返回的数据可查询QMSSearchResult.h文件。

##### 3、公交检索返回结果

当检索成功后，会调用到 searchWithBusingRouteSearchOption: didReceiveResult: 回调函数，通过解析 QMSBusingRouteSearchResult 获取路径数据：

```objC
- (void)searchWithBusingRouteSearchOption:(QMSBusingRouteSearchOption *) busingRouteSearchOption didRecevieResult:(QMSBusingRouteSearchResult *) busingRouteSearchResult
{
    self.busRouteResult = busingRouteSearchResult;

    // 获取第一个路线
    NSLog(@"bus result is: %@", self.busRouteResult.routes[0]);
}
```

QMSBusingRouteSearchResult类属性说明：

| 属性 | 说明 |
| --- | --- |
| NSArray *routes | 路径规划方案数组, 元素类型QMSBusingRoutePlan，可在routes中获取不同的路线 |
| QMSResultCode status | 状态码, 0为成功 |
| NSString *message | 状态说明 |
| NSString *request_id | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |

QMSBusingRoutePlan 类型详见 [QMSSearchResult.h](https://mapapi.qq.com/sdk/map/iOS/doc/_q_m_s_search_result_8h_source.html)

### 1.41 距离矩阵计算

最后更新时间:2025-03-26

---

距离矩阵（DistanceMatrix），用于批量计算一组起终点的路面距离（或称导航距离），可应用于网约车派单、多目的地最优路径智能计算等场景中，支持货车驾车、步行、骑行多种交通方式，满足不同应用需要。

#### 一、入参说明

##### 1、驾车、步行、骑行距离矩阵入参(QMSDistanceMatrixSearchOption)

| 属性 | 说明 |
| --- | --- |
| NSString *from | 起点坐标<br>**格式**： lat,lng,[header],[roadtype],[speed],[accuracy],[timestamp]｜lat,lng,[header],[roadtype],[speed],[accuracy],[timestamp]…<br>（经度与纬度用英文逗号分隔，坐标间用英文分号分隔）<br>[必填]lat 为纬度，lng 为经度<br>[选填] header 为车头方向（正北为0度，顺时针一周为360度）<br>如下参数为前序点传参，仅在驾车(driving)模式下生效<br>[选填] roadtype 为道路类型，取值：0 不考虑道路类型、1 在桥上、2 在桥下、3 在主路、4 在辅路、5 在对面、6 桥下主路、7 桥下辅路<br>[选填] speed 为速度，无具体值时可传-1<br>[选填] accuracy 为GPS精度，单位：毫米，无具体值时可传0<br>[选填] timestamp 为时间戳，精确到秒，请传真实时间戳，否则前序点会不生效<br>**注意**：<br>1、 前序点之间使用“｜”分隔，前序点最多支持设置5个（包含起点），最后一个点会作为此次计算的起点<br>2、起点经纬度附近5公里内没有道路，会计算失败，返回“存在无法吸附的坐标点”<br>**个数限制**： 多对一计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个 |
| NSString *to | 终点坐标<br>**格式**： lat,lng;lat,lng…<br>（经度与纬度用英文逗号分隔，坐标间用英文分号分隔）<br>**个数限制**： 一对多计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个<br>**注意**： 终点经纬度附近5公里内没有道路，会计算失败，返回“存在无法吸附的坐标点” |
| NSString *mode | 计算方式，取值: driving; walking; bicycling; trucking。例如 mode = driving |

##### 2、货车距离矩阵入参(QMSTruckDistanceMatrixSearchOption)

相比基类QMSDistanceMatrixSearchOption，QMSTruckDistanceMatrixSearchOption拥有更多的参数设置

| 属性 | 说明 |
| --- | --- |
| QMSTruckType size | 货车类型，默认轻型（QMSTruckTypeLightTruck） |
| CGFloat height | 车辆高度，单位：米 ，默认1.8 |
| CGFloat width | 车辆宽度度，单位：米 ，默认1.9 |
| CGFloat weight | 车辆长度，单位：米，默认4.2 |
| CGFloat length | 车辆长度，单位：米，默认4.2 |
| CGFloat load | 核定截重，单位：吨，默认2吨 |
| CGFloat axle_weight | 轴重，单位：吨，默认2 |
| CGFloat axle_count | 轴数，默认2 |
| QMSTruckTrailerType trailer_type | 拖挂类型：默认QMSTruckTrailerTypeNone |
| QMSTruckGoodsType goods_type | 货品类型：默认QMSTruckGoodsTypeRegular |
| QMSVehicleEnergyType energy_type | 能源类型：默认QMSVehicleEnergyTypeUnlimited |
| QMSVehicleGasEmisStandard gas_emisstand | 排放标准：默认QMSVehicleGasEmisStandardUnlimited |
| QMSVehiclePlateColor plate_color | 排放标准：默认QMSVehiclePlateColorBlue |
| QMSVehiclePassType pass_type | 排放标准：默认QMSVehiclePassTypeUnlimited |
| NSString *plate_number | 车牌号,当缺省时，算路不考虑政策性区域限行 |

#### 二、发起检索

##### 1、发起驾车距离矩阵检索

```objc
QMSDistanceMatrixSearchOption *dmOpt = [[QMSDistanceMatrixSearchOption alloc] init];
dmOpt.mode 	= @"driving";
dmOpt.from 	= @"39.829647,117.422462,-1,0,-1,0,1639108623|39.830553,116.422924,-1,0,-1,0,1639108628|39.931261,116.423289,-1,0,-1,0,1639108633";
dmOpt.to	= @"39.071510,117.190091;40.007632,116.389160;39.108951,117.279396";
[self.searcher searchWithDistanceMatrixSearchSearchOption:dmOpt];
```

##### 2、发起货车距离矩阵检索

```objc
QMSTruckDistanceMatrixSearchOption *tdmOpt = [[QMSTruckDistanceMatrixSearchOption alloc] init];
tdmOpt.from = @"47.398349,127.089844;39.920533,116.347961";
tdmOpt.to	= @"38.272689,113.994141;39.095963,112.939453";
tdmOpt.height = 2.2;
tdmOpt.width = 2.2;
tdmOpt.weight = 2.2;
tdmOpt.axle_weight = 2.2;
tdmOpt.axle_count = 2;
tdmOpt.length = 5;
tdmOpt.size = 1;
[self.searcher searchWithDistanceMatrixSearchSearchOption:tdmOpt];
```

#### 三、返回结果

当检索成功后，会调用到searchWithDistanceMatrixSearchOption: didReceiveResult:回调函数，通过解析 QMSDistanceMatrixSearchResult 获取路径数据：

```objc
- (void)searchWithDistanceMatrixSearchOption:(QMSDistanceMatrixSearchOption *)distanceMatrixSearchOption didRecevieResult:(QMSDistanceMatrixSearchResult *)distanceMatrixSearchResult
{
	NSLog(@"Distance Matrix result:%@", distanceMatrixSearchResult);
}
```

QMSDistanceMatrixSearchResult类属性说明：

| 属性 | 说明 |
| --- | --- |
| QMSResultCode status | 状态码, 0为成功 |
| NSString *message | 状态说明 |
| NSString *request_id | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| NSArray &lt;[QMSDistanceMatrixElement](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_m_s_distance_matrix_element.html) *> *rows | 多点到多点距离计算总结果，元素为QMSDistanceMatrixElementUnit<br>rows/elements结果数组结构说明请参考：[https://lbs.qq.com/service/webService/webServiceGuide/webServiceMatrix](https://lbs.qq.com/service/webService/webServiceGuide/webServiceMatrix) |

### 1.42 基础手势

最后更新时间:2025-03-26

---

腾讯地图SDK支持默认提供了几种常用手势功能，如单指拖动、双指捏合缩放、双指滑动倾斜、双指旋转等常用功能。同时好提供了一些组合手势，如双击放大地图、双指单击缩小地图、单指双击上下滑动缩放地图等。

以下将分四部分介绍手势的控制

1. 基础手势和控制属性
2. 组合手势

#### 一、基础手势和控制属性

腾讯地图SDK默认支持几种常用手势，手势默认开启，可以通过mapView的对应属性来控制开关并获取当前手势是否开启的状态，基本使用方法如下表所示：

| 手势名称 | 功能 | 属性 |
| --- | --- | --- |
| scroll：滚动手势 | 单指按住地图并拖动，移动地图视野 | BOOL scrollEnabled; |
| zoom：缩放手势 | 双指捏合缩放地图，调整地图缩放等级 | BOOL zoomEnabled; |
| rotate：旋转手势 | 双指按住屏幕并旋转，调整地图旋转角度 | BOOL rotateEnabled; |
| overlooking：倾斜手势 | 双指按住屏幕并上下拖动，调整地图倾斜角 | BOOL overlookingEnabled; |

#### 二、组合手势

腾讯地图SDK提供了几种组合手势方便用户使用地图，组合手势可以通过基础手势对应的开关来控制是否开启，基本介绍如下表所示：

| 手势名称 | 功能 |
| --- | --- |
| 双击手势 | 双击地图，放大地图缩放等级，zoomLevel + 1 |
| 双指单击手势 | 双指单击地图，缩小地图缩放等级， zoomLevel - 1 |
| 单指双击上下滑动 | 单指双击后并拖动地图，调整地图缩放等级 |

### 1.43 手势回调

最后更新时间:2025-03-26

---

腾讯地图SDK会在点击地图或地标时、拖动地图时回调方法，开发者可以通过这些回调时机，做特殊状态下的逻辑。

#### 一、点击回调

配置QMapView的delegate对象之后，并实现&lt;QMapViewDelegate>的以下方法，当点击地图和POI时会调用该方法：

| 方法 | 说明 |
| --- | --- |
| - (void)mapView:(QMapView *)mapView didTapAtCoordinate:(CLLocationCoordinate2D)coordinate; | 当点击地图上任意地点时调用，方法会传入点击的坐标点 |
| - (void)mapView:(QMapView *)mapView didTapPoi:([QPoiInfo](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_poi_info.html) *)poi; | 当点击地图上任意的POI时调用，方法会传入点击的POI信息，类型为QPoiInfo |
| - (void)mapView:(QMapView *)mapView didTapOverlay:(id)overlay | 点击地图上添加的overlay覆盖物会调用此接口；mapView 地图View，overlay overlay对象. 暂时只支持线(QPolyline及子类)的点击；不在推荐使用 |
| - (void)mapView:(QMapView *)mapView didTapOverlay:(id)overlay coordinate:(CLLocationCoordinate2D)coordinate | 点击到地图上的经纬度坐标。mapView 地图View；overlay overlay对象. 暂时只支持线(QPolyline及子类)的点击；coordinate 点击到地图上的经纬度坐标 |
| - (void)mapView:(QMapView *)mapView didTapMarkerOverlayCallout:([QMarker](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_marker.html) *)markerOverlay | 点击地图上的marker覆盖物的callout会调用此接口。markerOverlay 返回marker覆盖物对象 |
| - (void)mapView:(QMapView *)mapView didTapMyLocation:(CLLocationCoordinate2D)location | 点击地图上的定位标会调用此接口 |

注意：如果同时实现了`mapView: didTapAtCoordinate:`和`mapView: didTapPoi:`方法，在点击POI时只会调用`mapView: didTapPoi:`方法。

#### 二、拖动回调

当地图区域发生改变时，如果此次改变使用过手势触发时，会调用以下方法：

| 方法 | 说明 |
| --- | --- |
| - (void)mapView:(QMapView *)mapView regionWillChangeAnimated:(BOOL)animated gesture:(BOOL)bGesture | 地图区域即将改变时会调用此接口 |
| - (void)mapView:(QMapView *)mapView regionDidChangeAnimated:(BOOL)animated gesture:(BOOL)bGesture; | 地图区域改变完成后会调用此接口，如果是由手势触发，当触摸结束且地图region改变的动画结束后才会触发此回调 |
| - (void)mapView:(QMapView *)mapView markerOverlay:(QMarker *)markerOverlay didChangeDragState:(QMarkerViewDragState)newState fromOldState:(QMarkerViewDragState)oldState | 拖动QMarker时状态变化 |

上述方法可以通过判断gesture参数是否为YES来判断方法是否由手势触发的，控制代码的执行。

```objc
/**
 * @enum QMarkerViewDragState
 *  QMarkerView的拖拽状态
 */
typedef enum {
    QMarkerViewDragStateNone = 0,      ///< 静止状态.
    QMarkerViewDragStateStarting,      ///< 开始拖动
    QMarkerViewDragStateDragging,      ///< 拖动中
    QMarkerViewDragStateCanceling,     ///< 取消拖动
    QMarkerViewDragStateEnding         ///< 拖动结束
} QMarkerViewDragState;
```

#### 三、中心点移动回调

| 方法 | 说明 |
| --- | --- |
| - (void)mapView:(QMapView *)mapView willMoveAnimated:(BOOL)animated gesture:(BOOL)bGesture | 地图将要发生中心点移动时调用此回调 |
| - (void)mapView:(QMapView *)mapView didMoveAnimated:(BOOL)animated gesture:(BOOL)bGesture | 地图中心点移动结束后，调用此回调 |

#### 四、缩放回调

| 方法 | 说明 |
| --- | --- |
| - (void)mapView:(QMapView *)mapView willZoomAnimated:(BOOL)animated gesture:(BOOL)bGesture | 地图的zoomLevel级别将要发生变化时，调用此回调 |
| - (void)mapView:(QMapView *)mapView didZoomAnimated:(BOOL)animated gesture:(BOOL)bGesture | 地图zoomLevel级别变化结束后，调用此回调 |

#### 五、其他回调

| 方法 | 说明 |
| --- | --- |
| - (void)mapView:(QMapView *)mapView scaleViewChanged:(CGFloat)unitLength | 地图比例尺变化时调用此接口 |
| - (void)mapView:(QMapView *)mapView gestureDidTrigger:(QGestureType)gestureType | 地图内置手势触发时会触发此回调 |
| - (void)mapView:(QMapView *)mapView gestureDidEnd:(QGestureType)gestureType | 地图内置手势结束时会触发此回调，部分手势有此回调 |

QGestureType如下

```objc
/**
 *    @brief 手势类型
 */
typedef NS_ENUM(NSUInteger, QGestureType) {
    QGestureType_Move = 1,          /// 移动
    QGestureType_ZoomIn,            /// 放大
    QGestureType_ZoomOut,           /// 缩小
    QGestureType_Pinch,             /// 捏合缩放
    QGestureType_SingleFingerZoom,  /// 单指缩放
    QGestureType_Rotate,            /// 旋转
    QGestureType_Pitch,             /// 倒伏
    QGestureType_SingleTap,         /// 点击
    QGestureType_Butt               /// 边界，自身非手势
};
```

### 1.44 自定义手势

最后更新时间:2025-03-25

---

腾讯地图SDK除了提供的基本手势，也可以使用系统原生API来添加自定义手势，本小结通过实例来介绍如何实现通过长按手势在地图上添加Annotation。

#### 一、自定义长按手势

1. 创建长按手势，并将手势添加在mapView中：  
    <!--CODEINLINE-->  
    UILongPressGestureRecognizer *longPressGestureRecognizer = [[UILongPressGestureRecognizer alloc] initWithTarget:self action:@selector(handleLongPressAction:)];  
    [self.mapView addGestureRecognizer:longPressGestureRecognizer];  
    <!--/CODEINLINE-->
2. 在手势的监听方法中，获取点击的屏幕坐标，并将其转化为地图中的坐标，并创建Annotation：  
    <!--CODEINLINE-->  
    - (void)handleLongPressAction:(UIGestureRecognizer *)gestureRecognizer  
    {  
    if (gestureRecognizer.state == UIGestureRecognizerStateBegan)  
    {  
    CGPoint point = [gestureRecognizer locationInView:self.mapView];  
    CLLocationCoordinate2D coordinate = [self.mapView convertPoint:point toCoordinateFromView:self.mapView];  
    QPointAnnotation *annotation = [[QPointAnnotation alloc] init];  
    annotation.coordinate = coordinate;  
    [self.mapView addAnnotation:annotation];  
    }  
    }  
    <!--/CODEINLINE-->

#### 二、常见问题

1. 在地图中添加了单击手势，与地图的点击手势产生冲突怎么办？  
    为添加的手势设置代理，然后实现`<UIGestureRecognizerDelegate>`协议的`gestureRecognizer: shouldRecognizeSimultaneouslyWithGestureRecognizer:`方法，并返回YES，即可让地图同时处理多个手势。

### 1.45 地图组件接入指南

最后更新时间:2025-03-21

---

#### 接入指南

腾讯地图iOS SDK还提供了地图组件库TencentMapUtils，目前地图组件包含了点聚合组件、小车平滑移动组件。地图组件库必须配合腾讯地图SDK使用，所以必须在工程中集成[腾讯地图SDK](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)。除了使用腾讯地图需要申请的权限外，此组件库不需要再申请额外的权限和配置。

地图组件下载地址：[https://github.com/TencentLBS/TencentMapUtils_iOS](https://github.com/TencentLBS/TencentMapUtils_iOS)

地图组件章节包含如下内容：

- [点聚合](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/utilsCluster)
- [小车平移动画](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/utilsSmooth)

### 1.46 点聚合

最后更新时间:2025-03-25

---

当地图上需要展示的marker过多，可能会导致界面上marker出现压盖，展示不全，并导致整体性能变差，用户使用卡顿的显现。针对此类问题，推出点聚合能力，将大量Maker通过聚合的方式进行展示。

#### 一、点数据、聚合管理类介绍

##### 1、QMUAnnotation点数据类

QMUAnnotation 类是可被聚合的原始点数据，用户获取数据后可创建对应的 QMUAnnotation。一般情况下以数组形式把大量的聚合点数据存储起来。

属性说明：

| 属性 | 说明 |
| --- | --- |
| CLLocationCoordinate2D coordinate | 地理坐标 |
| NSString *title | 标题 |
| NSString *subtitle | 副标题 |
| QMUPoint point | 代表其位置，被用于参与聚合运算。默认为墨卡托坐标 |

接口说明：

```objC
// 设置坐标
- (void)setCoordinate:(CLLocationCoordinate2D)newCoordinate

// 当子类有新添加字段时，子类有可能需要重载来帮助判断是不是同一个点
- (NSUInteger)hash; 

// 当子类有新添加字段时，子类有可能需要重载来帮助判断是不是同一个点
(BOOL)isEqual:(id)object; 
```

初始化示例：

```objC
QMUAnnotation *anno = [[QMUAnnotation alloc] init];
anno.title = @"clusterAnno";
anno.coordinate = CLLocationCoordinate2DMake(latitude, longitude);
```

##### 2、QMUClusterManager构建点聚合管理类

当构建好所需的聚合点数据后，需要一个点聚合管理类 QMUClusterManager 将聚合点数据进行管理。

QMUClusterManager 为聚合点功能的入口，通过此类的实例来配置聚合功能，和管理数据。

属性说明：

| 属性 | 说明 |
| --- | --- |
| CGFloat distance | 聚合的范围，单位为屏幕坐标。 |
| id delegate | 代理类，实现其方法可用于自定义聚合的效果 |
| QMapView *map | map实例 |
| int thresholdZoomlevel | 当zoomLevel > thresholdZoomlevel时为只计算屏幕附近的聚合点；<br>当zoomLevel&lt;=thresholdZoomlevel时计算所有的聚合点. 可根据数据分布设置为适合的值。<br>如果设置为>18或&lt;4值时, 则只会采用一种策略。默认为7。 |

接口说明：

```objC
// 创建一个实例.
- (instancetype)initWithMap:(QMapView*)map;

// 添加原始被聚合点
- (void)addAnnotaion:(QMUAnnotation*)anno;

// 添加批量的原始被聚合点
- (void)addAnnotations:(NSArray*)annos;

// 移除原始被聚合点
- (void)removeAnnotaion:(QMUAnnotation*)anno;

// 移除批量的原始被聚合点
- (void)removeAnnotations:(NSArray*)annos;

// 移除所有的原始被聚合点
- (void)clearAnnotations;

/** @brief
 * 当你想强制重新聚合时调用。地图产生变化后需调用刷新聚合点状态
 * 如 mapView: regionDidChangeAnimated: gesture: 等地图区域状态回调接口
 * (当仅改配置如distance, threeholdZoomlevel时会需要)
 */
- (void)refreshCluster;
```

**注意**：如不在 `mapView: regionDidChangeAnimated: gesture:` 调用 refreshCluster, 当地图区域发生变化后，点聚合效果不会刷新，示例如下：

```objC
- (void)mapView:(QMapView *)mapView regionDidChangeAnimated:(BOOL)animated gesture:(BOOL)bGesture
{
    [self.manager refreshCluster];
}
```

初始化示例：

```objC
// 继承代理
@interface ClusterAnnoViewController () <QMUClusterProtocol>
@end  

// 聚合点数据数组
NSArray* datas = [self loadData];
// 基于当前的 mapView 进行初始化
self.manager = [[QMUClusterManager alloc] initWithMap:self.mapView];
// 设置代理
self.manager.delegate = self;

self.manager.distance = 56;
// 将聚合点数据传入
[self.manager addAnnotations:datas];
```

##### 3. QMUClusterProtocol协议

QMUClusterProtocol 用于配置自定义的聚合效果，用户通过`- (BOOL)clusterAnnotation: withAnnotation:`接口配置自定义的聚合效果。

```objC
// 决定特定的2个点是否需要被聚合,只有当返回YES且符合距离时才会被聚合，如果不实现则任意两原始点都被聚合
- (BOOL)clusterAnnotation:(QMUAnnotation* )anno1 withAnnotation:(QMUAnnotation*)anno2
{
   // TypedClustableAnnotation 为 QMUAnnotation 的子类
   TypedClustableAnnotation *l = (TypedClustableAnnotation*)anno1;
   TypedClustableAnnotation* r = (TypedClustableAnnotation*)anno2;

    // type 的值为4时，该点不会被聚合
    if (l.type == 4 || r.type == 4) {
       return NO;
    }
}
```

示例如下：左上角的一个点（ type 值为4）没有被聚合，其他的三个点被聚合在一起

![](https://p.qpic.cn/lbsconsole/0/9b207388b3b35273dcefa6887c34c057/0)

#### 二、构建点聚合View

通过 QMUClusterManager 将聚合点数据传入后，用户需要构建聚合点的 View 才能将数据显示在地图上。

##### 1、QMUClusterAnnotation点聚合数据类

在&lt;QMapViewDelegate>回调`mapView: viewForAnnotation:`中可通过判断 annotation 是否为 QMUClusterAnnotation 类进而构建 QMUClusterAnnotationView 类，将数据显示在地图上。

QMUClusterAnnotation 代表了经过聚合计算后的单个聚合点数据，包含了当前范围的所有原始点。有可能有多个原始点，也有可能只有一个。

属性说明：

| 属性 | 说明 |
| --- | --- |
| NSUInteger count | 该聚合点包含的原始点个数 |
| NSMutableSet *items | 该聚合点包含的所有原始点 |

##### 2、QMUClusterAnnotationView点聚合视图

QMUClusterAnnotationView 预定义的聚合点样式 view，一般与QMUClusterAnnotation配套使用。它包含View本身，一个背景图片，一个显示文字，可修改显示效果后直接使用。

属性说明：

| 属性 | 说明 |
| --- | --- |
| UIImageView *background | 景图片 |
| UILabel *displayText | 显示的文字 |

构建聚合点 View 的示例：

```objC
- (QAnnotationView *)mapView:(QMapView *)mapView viewForAnnotation:(id<QAnnotation>)annotation
{
		// 判断是否为聚合点类  
    if ([annotation isKindOfClass:[QMUClusterAnnotation class]])
    {
        QMUClusterAnnotation* ca = (QMUClusterAnnotation*)annotation;
      
      	// 根据聚合点包含的原始点个数设置样式 view
        if (ca.count > 1) {
            static NSString *clusterReuseIndetifier = @"cluster";
          
            QMUClusterAnnotationView *annotationView = (QMUClusterAnnotationView*)[mapView dequeueReusableAnnotationViewWithIdentifier:clusterReuseIndetifier];
            
          	// 样式的背景色
            annotationView.backgroundColor = [UIColor colorWithRed:0.5 green:0.6 blue:0.45 alpha:0.8];
          	// 显示的文字
            annotationView.displayText.text = [[NSNumber numberWithUnsignedInteger:ca.count] stringValue];
            
            if (ca.count >= 100) {
    					......
            }
            else if (ca.count >= 10) {
              ......
            }
            ......
            ......
            return annotationView;
     }
    
    return nil;
}
```

#### 三、效果示例图

![](https://p.qpic.cn/lbsconsole/0/da963776a812163c215b048e2b33fc58/0)

![](https://p.qpic.cn/lbsconsole/0/57278385f64cfb5648acc1ae8bdb1b3a/0)

更详细的设置请参考 [demo](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)

### 1.47 小车平滑移动组件

最后更新时间:2025-03-25

---

在使用LBS服务的应用中，越来越多的行业场景都需要地图SDK具备连续性的轨迹展示能力。例如出行、运动、物流、生活服务等类别的App中常常需要展示车辆或用户的行程轨迹、实时移动的位置数据。开发者展示轨迹的核心诉求是对真实场景的模拟，即实现轨迹的平滑展示以及关注目标在轨迹沿线的平滑移动、朝向改变。

#### 一、平滑移动类介绍

小车平滑移动功能主要依赖于地图组件中的 QMUAnnotationAnimator 类和 &lt;QMULocation> 协议。

##### 1、 &lt;QMULocation>协议

小车在折线段中移动时，需要提供构建该折线的坐标集合，每个集合都是一个实现了 &lt;QMULocation> 协议的数据模型类，自定义类示例如下：

```objc
@interface CarLocation : NSObject <QMULocation>

// 坐标信息
@property (nonatomic, assign) CLLocationCoordinate2D coordinate;

@end
```

##### 2、QMUAnnotationAnimator平滑移动动画类

该类提供了平移动画的控制方法，方法介绍如下：

```objc
/**
 * @brief 平移动画状态
 */
typedef enum _QMUAnnotationAnimationStatus
{
	/// 动画插值中
	QMUAnnotationAnimation_Interpolating = 0,
	
	/// 动画完整结束
	QMUAnnotationAnimation_Complete
}QMUAnnotationAnimationStatus;

/**
 * @brief 平移动画callback信息
 */
typedef struct
{
	/// 当前插值点的坐标
	CLLocationCoordinate2D coordinate;
	
	/// 当前点处于原始移动路线点串中的下标(便于开发者使用路线擦除接口)
	int index;
	
	/// 动画的状态
	QMUAnnotationAnimationStatus status;
	
}QMUAnnotationAnimationInfo;

/**
 * @brief  执行平滑移动动画. 该方法支仅持地图在2D正北状态下进行.
 * @param annotationView  平滑移动的对象
 * @param rotationView   旋转的对象
 * @param locations     平滑移动需要经过的经纬度坐标点串
 * @param duration        平滑移动时间
 * @param needRotate      平滑移动过程中annotationView是否需要沿移动方向执行旋转动画
 * @param distanceFilter  平滑移动回调频率接口，单位: 米
 * @param callBack		平滑移动回调
 */
+ (void)translateWithAnnotationView:(QAnnotationView *)annotationView
						rotationView:(UIView *)rotationView
						  locations:(NSArray<id <QMULocation> > *)locations
						   duration:(CFTimeInterval)duration
					  rotateEnabled:(BOOL)needRotate
					  distanceFilter:(CLLocationDistance)distanceFilter
					  translationCallback:(QMUAnnotationAnimationCallBack)callBack;
```

该方法接收的locations参数，为实现了 &lt;QMULocation> 协议的位置信息数据对象的集合，如果`needRotate = YES`, 当调用该方法时，annotationView 会沿着指定的坐标集合构建的折线移动，且平移过程中会在callback中返回插值点坐标和当前点处于原始移动路线点串中的下标，便于用户进行线擦除操作。

**注意：该方法支仅持地图在2D正北状态下进行，暂时不支持在地图旋转、倾斜的情况下进行。**

#### 二、使用说明

1. 平滑移动组件支持传入地图SDK的QAnnotationView或其子类，通过设置经纬度坐标点串和移动时间，使得该View可以按照点串路线进行平滑动画移动。
2. 若设置needRotate为YES，则在移动过程中，View自身的方向也会根据路线进行调整，使得View的上部与移动方向保持一致。

```objc
QAnnotationView *carView = (QAnnotationView *)[self.mapView viewForAnnotation:self.carAnno];
__weak typeof (self) ws = self;
[QMUAnnotationAnimator translateWithAnnotationView:carView rotationView:carView locations:self.translatePoints duration:10 rotateEnabled:YES distanceFilter:0 translationCallback:^(QMUAnnotationAnimationInfo info) {
	NSString *status = info.status == QMUAnnotationAnimation_Interpolating ? @"插值" : @"完成";
		
	NSLog(@"translate coord:%f,%f, index:%d, status:%@ self:%p", info.coordinate.latitude, info.coordinate.longitude, info.index, status, ws);
		
	// 进行线擦除
	QTexturePolylineView *tv = (QTexturePolylineView *)[ws.mapView viewForOverlay:ws.polyline];
		
	[tv eraseFromStartToCurrentPoint:info.coordinate searchFrom:info.index toColor:YES];
			
}];
```

3. 若需要在动画过程中停止动画，可调用View的layer进行操作。

```objc
QAnnotationViewLayer *annoViewLayer = (QAnnotationViewLayer *)annotationView.layer;
[annoViewLayer removeAnimationForKey:NSStringFromSelector(@selector(coordinate))];
[annoViewLayer removeAnimationForKey:@"transform.rotation.z"];
```

#### 三、示例展示

![](https://p.qpic.cn/lbsconsole/0/0bd302e00559f2ea78d24d027215f3e4/0)

### 1.48 定位

最后更新时间:2025-03-26

---

#### 基本定位功能

##### 一、使用准备

腾讯地图SDK（iOS）封装了系统定位，方便用户使用，在使用定位功能前，需要向info.plist文件中添加定位权限：(以下二选一，两个都添加默认使用NSLocationWhenInUseUsageDescription）：

NSLocationWhenInUseUsageDescription：允许在前台使用时获取GPS的描述

NSLocationAlwaysUsageDescription：允许永久使用GPS的描述

##### 二、开启定位

在创建mapView之后，可以通过`setShowsUserLocation:`方法来打开定位功能：

```objC
self.mapView.delegate = self;

// 开启定位
[self.mapView setShowsUserLocation:YES];
```

效果示例图如下：

![](https://p.qpic.cn/lbsconsole/0/672545012df57b94745d0d87f2e1880a/0)

##### 三、定位模式

定位一共有地图跟踪三种模式，可以通过mapView的`setUserTrackingMode:(QUserTrackingMode)mode`方法来设置，支持的模式如下：

| 模式 | 说明 |
| --- | --- |
| QUserTrackingModeNone | 不追踪用户的location更新 |
| QUserTrackingModeFollow | 追踪用户的location更新 |
| QUserTrackingModeFollowWithHeading | 追踪用户的location与heading更新 |

**注意：如果在QUserTrackingModeFollow和QUserTrackingModeFollowWithHeading模式下改变地图视野时，跟踪模式会转变为QUserTrackingModeNone，如果需要跟踪功能，则需要再次设置。**

##### 四、定位代理方法

开启定位功能之后，实现`<QMapViewDelegate>`协议中的方法来监听定位的回调，当定位成功时将获取到 QUserLocation 对象，该对象包含的属性如下表所示：

| 属性 | 说明 |
| --- | --- |
| CLLocation *location | 定位的位置信息 |
| CLHeading *heading | 指向信息 |

代理方法示例如下：

```objC
// <QMapViewDelegate>中的定位回调函数
- (void)mapViewWillStartLocatingUser:(QMapView *)mapView
{
    NSLog(@"%s", __FUNCTION__);
}

- (void)mapViewDidStopLocatingUser:(QMapView *)mapView
{
    NSLog(@"%s", __FUNCTION__);
}

/**
 * @brief 用户位置更新后，会调用此函数
 * @param mapView 地图View
 * @param userLocation 新的用户位置
 * @param fromHeading 是否为heading 变化触发，如果为location变化触发,则为NO
 */
- (void)mapView:(QMapView *)mapView didUpdateUserLocation:(QUserLocation *)userLocation fromHeading:(BOOL)fromHeading
{
    NSLog(@"%s fromHeading = %d, location = %@, heading = %@", __FUNCTION__, fromHeading, userLocation.location, userLocation.heading);
}

/**
 * @brief  定位失败后，会调用此函数
 * @param mapView 地图View
 * @param error 错误号，参考CLError.h中定义的错误号
 */
- (void)mapView:(QMapView *)mapView didFailToLocateUserWithError:(NSError *)error
{
    NSLog(@"%s error = %@", __FUNCTION__, error);
}

/**
 * @brief 定位时的userTrackingMode 改变时delegate调用此函数
 * @param mapView 地图View
 * @param mode QMUserTrackingMode
 * @param animated 是否有动画
 */
- (void)mapView:(QMapView *)mapView didChangeUserTrackingMode:(QUserTrackingMode)mode animated:(BOOL)animated
{
    NSLog(@"%s mode = %d, animated = %d", __FUNCTION__, mode, animated);
}
```

##### 五、自定义定位蓝点样式

iOS地图SDK的定位功能除了默认样式的定位蓝点图标外，还支持通过 QUserLocationPresentation 来自定义样式的定位图标和定位圈的填充颜色。

QUserLocationPresentation 属性说明：

| 属性 | 说明 |
| --- | --- |
| UIImage *icon | 定位图标 |
| UIColor *circleFillColor | 定位圈的填充色 |
| [QUserLocationCompassPresentation](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_user_location_compass_presentation.html) *compass | 定位圈罗盘 |
| [QNavigationGravityLine](https://mapapi.qq.com/sdk/map/iOS/doc/interface_q_navigation_gravity_line.html) *gravityLine | 定位圈红线 |

自定义蓝点样式示例代码如下：

```objC
// 创建定位样式对象
QUserLocationPresentation *presentation = [[QUserLocationPresentation alloc] init];
    
// 定位图标
presentation.icon = [UIImage imageNamed:@"test_location_1"];
// 精度圈颜色
presentation.circleFillColor = [[UIColor grayColor] colorWithAlphaComponent:0.3];
    
// 配置定位样式
[self.mapView configureUserLocationPresentation:presentation];
```

示例图如下：

![](https://p.qpic.cn/lbsconsole/0/af68b5b8330d1c643dfc66f65eb9fd29/0)

##### 六、定位图标回调

地图SDK在4.3.5版本增加了点击定位图标调用回调方法的功能，基本使用步骤如下：

1. 设置mapView的代理对象:  
    <!--CODEINLINE-->  
    self.mapView.delegate = self;  
    <!--/CODEINLINE-->
2. 实现点击定位图标的代理方法:  
    <!--CODEINLINE-->  
    - (void)mapView:(QMapView *)mapView didTapMyLocation:(CLLocationCoordinate2D)location {  
    NSLog(@"my location is: (%f, %f)", location.latitude, location.longitude);  
    }  
    <!--/CODEINLINE-->

当点击定位图标时，会调用上述方法，并将当前用户定位的坐标传入该方法中。

##### 七、iOS14适配

地图SDK在4.4.0版本适配了iOS14系统，加入了模糊定位和精确定位的设置。

###### 1、精确定位

i. 在Info.plist文件中添加NSLocationTemporaryUsageDescriptionDictionary，并配置键值对，如下图所示：

![](https://p.qpic.cn/lbsconsole/0/bea4ad5ff2d521956e52f8541a5c4968/0/)

ii. 通过代码申请精确定位权限，注意代码需要判断系统是否为iOS14版本：

```ObjC
// iOS 14适配
if (@available(iOS 14.0, *)) {
    if (self.mapView.accuracyAuthorization == CLAccuracyAuthorizationReducedAccuracy) {
        // 精细定位权限申请
        [self.mapView requestTempPrecisedLocation:self.mapView purposeKey:@"purposeKey" completion:^(NSError *error) {
            if (error) {
                NSLog(@"%@", error);
            }
        }];
    }
}
```

iii. 精确定位效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/0a78fbe8c19fb532c6b8e897d86eb9bc/0)

###### 2、模糊定位

如果用户没有授权精确定位的话，默认定位效果为模糊定位，效果如图所示：

![](https://p.qpic.cn/lbsconsole/0/21efbe998ef0e213799f88e59bcce749/0)

###### 3、定位权限更改回调

当定位权限、定位精度权限发生变化时，将调用如下代理方法：

```ObjC
/**
 * @brief 用户定位权限变更时会调用此接口
 * @param mapView 	地图View
 */
- (void)locationManagerDidChangeAuthorization:(QMapView *)mapView;
```

### 1.49 地图截屏

最后更新时间:2025-03-21

---

#### 截屏功能

iOS地图SDK在QMapView中提供了便捷的截屏功能，可以将当前的地图窗口截图为UIImage类型的图片数据，使用的接口如下：

```objC
/**
 *  @brief  异步截图 (默认超时时间为2.5秒)
 *
 *  @param rect 范围
 *  @param completion 异步block结果
 */
- (void)takeSnapshotInRect:(CGRect)rect completion:(void (^)(UIImage *resultImage))completion;

/**
 *  @brief  异步截图
 *
 *  @param rect 范围
 *  @param timeout 超时时间.
 *  @param completion 异步block结果
 */
- (void)takeSnapshotInRect:(CGRect)rect timeout:(CFTimeInterval)timeout completion:(void (^)(UIImage *resultImage))completion;
```

注意：截屏功能中rect参数，是以地图窗口的左上角为(0, 0)。

### 1.50 距离计算

最后更新时间:2025-03-21

---

iOS地图SDK中提供了 QGeometry 工具类，该类中包含了地图中如坐标、位置等数据定义和工具方法，有关距离计算的方法如下：

```objC
/**
 *  @brief 返回两个 QMapPoint 之间的距离, 单位:米
 *
 *  @param a 点 a
 *  @param b 点 b
 *
 *  @return 距离值
 */
extern CLLocationDistance QMetersBetweenMapPoints(QMapPoint a, QMapPoint b);
    
/**
 *  @brief 返回两个经纬度之间的距离, 单位:米
 *
 *  @param a 点 a
 *  @param b 点 b
 *
 *  @return 距离值
 */
extern CLLocationDistance QMetersBetweenCoordinates(CLLocationCoordinate2D a, CLLocationCoordinate2D b);
```

以西二旗地铁站和腾讯北京总部为例计算，示例代码如下：

```objC
// 西二旗地铁站
CLLocationCoordinate2D coord1 = CLLocationCoordinate2DMake(40.053034, 116.306295);
// 腾讯北京总部大楼
CLLocationCoordinate2D coord2 = CLLocationCoordinate2DMake(40.040219, 116.273348);
CLLocationDistance distance = QMetersBetweenCoordinates(coord1, coord2);
    
// 两地距离：3149.288199
NSLog(@"%f", distance);
```

### 1.51 坐标转换

最后更新时间:2025-03-21

---

iOS地图SDK中共支持两种坐标数据：

1. CLLocationCoordinate2D：经纬度坐标
2. QMapPoint：平面投影坐标

在 QGeometry 工具类中提供了这两种坐标相互转换的方法：

```objC
/**
 *  @brief 经纬度坐标转平面投影坐标
 *
 *  @param coordinate 要转化的经纬度坐标
 *
 *  @return 平面投影坐标
 */
extern QMapPoint QMapPointForCoordinate(CLLocationCoordinate2D coordinate);
    
/**
 *  @brief 平面投影坐标转经纬度坐标
 *
 *  @param mapPoint 要转化的平面投影坐标
 *
 *  @return 经纬度坐标
 */
extern CLLocationCoordinate2D QCoordinateForMapPoint(QMapPoint mapPoint);
```

### 1.52 多边形面积计算

最后更新时间:2025-03-21

---

iOS地图SDK中提供了 QGeometry 工具类，该类中包含了地图中如坐标、位置等数据定义和工具方法，有关多边形面积计算的方法如下：

```objC
/**
 * @brief 计算多边形面积，点与点之间按顺序尾部相连, 第一个点与最后一个点相连
 * @param coordinates 指定的经纬度坐标点数组，C数组，调用者负责内存管理
 * @param count 坐标点的个数
 * @return 多边形的面积
 */
extern double QAreaForPolygon(CLLocationCoordinate2D *coordinates, int count);
```

示例代码如下：

```objC
//多边形点数据
CLLocationCoordinate2D coordinates[4] = {
        CLLocationCoordinate2DMake(39.8, 116.3),
        CLLocationCoordinate2DMake(39.9, 116.3),
        CLLocationCoordinate2DMake(39.9, 116.4),
        CLLocationCoordinate2DMake(39.8, 116.4)
    };

double area = QAreaForPolygon(coordinates, 4);
	
NSLog(@"area is :%f", area);
```

### 1.53 点是否在overlay内

最后更新时间:2025-03-21

---

#### 判断点是否在overlay内

iOS地图SDK中提供了 QGeometry 工具类，该类中包含了地图中如坐标、位置等数据定义和工具方法，有关判断点是否在overlay内的方法如下：

```objC
    /**
     *  @brief 判断点是否在多边形内部
     *
     *  @param point   点
     *  @param polygon 多边形端点
     *  @param count   多边形端点个数
     *
     *  @return 是否在内
     */
    extern BOOL QPolygonContainsPoint(QMapPoint point, QMapPoint *polygon, NSUInteger count);
    
    /**
     *  @brief 判断点是否在多边形内
     *  @param coordinate 经纬度点
     *  @param polygon    多边形端点
     *  @param count      多边形端点个数
     *  @return 是否在内
     */
    extern BOOL QPolygonContainsCoordinate(CLLocationCoordinate2D coordinate, CLLocationCoordinate2D *polygon, NSUInteger count);

    /**
     * @brief 判断点是否在圆内
     * @param point  点
     * @param center 圆的中心点
     * @param radius 圆的半径，单位米
     * @return 判断结果
     */
    extern BOOL QCircleContainsPoint(QMapPoint point, QMapPoint center, double radius);

    /**
     * @brief 判断经纬度点是否在圆内
     * @param point  经纬度
     * @param center 圆的中心经纬度
     * @param radius 圆的半径，单位米
     * @return 判断结果
     */
    extern BOOL QCircleContainsCoordinate(CLLocationCoordinate2D point, CLLocationCoordinate2D center, double radius);
```

判断点是否在多边形内示例代码如下：

```objC
//经纬度多边形点数据
CLLocationCoordinate2D coordinates[4] = {
        CLLocationCoordinate2DMake(39.8, 116.3),
        CLLocationCoordinate2DMake(39.9, 116.3),
        CLLocationCoordinate2DMake(39.9, 116.4),
        CLLocationCoordinate2DMake(39.8, 116.4)
    };

CLLocationCoordinate2D coord = CLLocationCoordinate2DMake(39.8.5, 116.33);
BOOL isContain = QPolygonContainsCoordinate(coord, coordinates, 4);

//QMapPoint类型数据
QMapPoint pointForPolygon[4] = {
  QMapPointForCoordinate(CLLocationCoordinate2DMake(39.8, 116.3));
  QMapPointForCoordinate(CLLocationCoordinate2DMake(39.9, 116.3));
  QMapPointForCoordinate(CLLocationCoordinate2DMake(39.9, 116.4));
 QMapPointForCoordinate(CLLocationCoordinate2DMake(39.8, 116.4));
};

QMapPoint mapPoint = QMapPointForCoordinate(CLLocationCoordinate2DMake(39.8.5, 116.33));

BOOL isContainMapPoint = QPolygonContainsPoint(mapPoint, pointForPolygon, 4);
```

判断点是否在圆内示例代码如下：

```objC
QMapPoint mapPoint = QMapPointForCoordinate(CLLocationCoordinate2DMake(39.922804, 116.391735));
QMapPoint center = QMapPointForCoordinate(CLLocationCoordinate2DMake(39.913390, 116.40233));
BOOL isContain = QCircleContainsPoint(mapPoint, center, 10);
	
CLLocationCoordinate2D coord = CLLocationCoordinate2DMake(39.922804, 116.391735);
CLLocationCoordinate2D center2 = CLLocationCoordinate2DMake(39.913390, 116.40233);
BOOL coordInside = QCircleContainsCoordinate(coord, center2, 10);
```

### 1.54 判断线是否被点击

最后更新时间:2025-03-21

---

iOS地图SDK中提供了 QGeometry 工具类，该类中包含了地图中如坐标、位置等数据定义和工具方法，有关判断线覆盖物是否被点击命中的方法如下：

```objC
   /**
     * @brief 判断线是否被点击命中.
     * @param point  击中点.
     * @param polyline polyline 构成的点串. 若 为NULL，则直接返回 NO.
     * @param count polyline 点串个数，若 <= 1，则直接返回 NO.
     * @lineWidth polyline 的宽度，单位时 QMapPoint 长度。若 < 0 则按照0 来处理。
     *
     *      将屏幕CGPoint长度转换为 QMapPoint长度，代码示例：
     *       CGFloat screenLineWidth = 10;
     *       double mapPointLineWidth = screenLineWidth * self.mapView.metersPerPointAtCurrentZoomLevel * QMapPointsPerMeterAtLatitude(self.mapView.centerCoordinate.latitude);
     *
     * @return 是否点击命中
     */
    extern BOOL QPolylineHitTestPoint(QMapPoint point, QMapPoint *polyline, NSUInteger count, double lineWidth);

    /**
     * @brief 判断线是否被点击命中.
     * @param coordinate  击中点.
     * @param polyline polyline 构成的点串. 若 为NULL，则直接返回 NO.
     * @param count polyline 点串个数，若 <= 1，则直接返回 NO.
     * @lineWidth polyline 的宽度，单位时 QMapPoint 长度。若 < 0 则按照0 来处理。
     *
     *      将屏幕CGPoint长度转换为 QMapPoint长度，代码示例：
     *       CGFloat screenLineWidth = 10;
     *       double mapPointLineWidth = screenLineWidth * self.mapView.metersPerPointAtCurrentZoomLevel * QMapPointsPerMeterAtLatitude(self.mapView.centerCoordinate.latitude);
     *
     * @return 是否点击命中
     */
    extern BOOL QPolylineHitTestCoordinate(CLLocationCoordinate2D coordinate, CLLocationCoordinate2D *polyline, NSUInteger count, double lineWidth);
```

判断线覆盖物是否被点击命中示例代码如下：

```objC
//经纬度多边形点数据
CLLocationCoordinate2D coordinates[4] = {
        CLLocationCoordinate2DMake(39.9442, 116.324),
        CLLocationCoordinate2DMake(39.9042, 116.454),
        CLLocationCoordinate2DMake(39.9042, 116.334),
        CLLocationCoordinate2DMake(39.8442, 116.334)
    };

CLLocationCoordinate2D coord = CLLocationCoordinate2DMake(39.8.5, 116.33);
BOOL isHitCoord = QPolylineHitTestCoordinate(coord, coordinates, 4, 5);

//QMapPoint类型数据
QMapPoint pointForLine[4] = {
  QMapPointForCoordinate(CLLocationCoordinate2DMake(39.9442, 116.324));
  QMapPointForCoordinate(CLLocationCoordinate2DMake(39.9042, 116.454));
  QMapPointForCoordinate(CLLocationCoordinate2DMake(39.9042, 116.334));
 QMapPointForCoordinate(CLLocationCoordinate2DMake(39.8442, 116.334));
};

QMapPoint mapPoint = QMapPointForCoordinate(CLLocationCoordinate2DMake(39.8.5, 116.33));

BOOL isHitMapPoint = QPolylineHitTestPoint(mapPoint, pointForLine, 4, 5);
```

### 1.55 参考手册

| Head | Head |
| --- | --- |
| [![](http://p.qpic.cn/lbsconsole/0/d4de9b41dd03d081d9968edc07cef147/0)](https://mapapi.qq.com/sdk/map/iOS/doc/6_15_0/index.html) | [![](http://p.qpic.cn/lbsconsole/0/dc702c6470e6ea6cc1616c8758a9f75c/0)](https://lbs.qq.com/IOSDocs/html_2d/index.html) |
| [![](http://p.qpic.cn/lbsconsole/0/486284b9c6699edcf4f7a667470ce4c5/0) 3D 地图手册](https://mapapi.qq.com/sdk/map/iOS/doc/6_15_0/index.html) | [![](http://p.qpic.cn/lbsconsole/0/486284b9c6699edcf4f7a667470ce4c5/0) 2D 地图手册](https://lbs.qq.com/IOSDocs/html_2d/index.html) |

### 1.56 3D版地图SDK

#### 2026-10-12 TencentMapSDK_iOS_3D_v6.15.2

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.15.2](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.15.2.zip)

##### 审图号：GS（2026）1546号

##### 地图

【修复】：
1. 修复polygon的边框颜色设置可能异常的问题。
2. 移除CCCryptor相关接口引用，避免TestFlight检测审核异常。

#### 2026-10-08 TencentMapSDK_iOS_3D_v6.15.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.15.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.15.0.zip)

##### 审图号：GS（2026）1546号

##### 地图

【新增】：
1. 检索支持坐标加密请求。

```c++
/*
 *  @brief  是否开启加密请求（默认 NO）
 */
@property (nonatomic, assign) BOOL enableEncryptRequest;
```

2. 检索自行车/电动车路径规划、距离矩阵增加轮渡字段。
3. 室内图店铺支持高亮展示。

```c++
/// 设置室内店铺高亮. 形点包含该经纬度的region会被高亮.
- (void)setIndoorRegionHighlightAtCoordinate:(CLLocationCoordinate2D)coordinate color:(UIColor *)color;

/// 清除室内店铺高亮. 清除范围为当前已加载的所有室内图.
- (void)clearIndoorRegionHighlight;
```

4. 地图标记支持设置高度。

```c++
/**
 *  @brief 高度
 *  基准为地面之上的垂直高度，非海拔；负值按 0 处理
 */
@property (nonatomic, assign) CLLocationDistance altitude;
```

5. 设置碰撞检测后标记裁剪新增或隐藏时机新增代理回调响应。
6. 优化楼块高亮回调。

```c++
/**
* 新增：入参非法/楼块被遮挡/楼体整体不在屏幕内枚举
*/
typedef NS_ENUM(NSInteger, QBuildingLightStatus) {
    QBuildingLightStatusSuccess      = 0,    ///< 成功
    QBuildingLightStatusOutOfScreen  = 1,    ///< 锚点不在屏幕范围内
    QBuildingLightStatusNoBuilding   = 2,    ///< 范围内没有建筑或建筑未被点亮（检测未命中）
    QBuildingLightStatusOtherError   = 3,    ///< 其它错误
    QBuildingLightStatusInvalidParam = 4,    ///< 入参非法（如坐标非法等）
    QBuildingLightStatusOccluded     = 5,    ///< 楼块被遮挡
    QBuildingLightStatusOffScreen    = 6,    ///< 楼体整体不在屏幕内
};
```

7. 底图引擎升级。

【修复】：
1. 修复了6/7/8Plus机型上地图标记位置可能异常的问题。

#### 2026-07-31 TencentMapSDK_iOS_3D_v6.13.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.13.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.13.0_v3.zip)

##### 审图号：GS（2026）1546号

##### 地图

【新增】：
1. 支持不同地图实例单独设置APIKey。\
2. 增加电动车路径规划及距离矩阵服务。\
3. 增加摩托车路径规划。
【修复】：
1. 修复了个性化样式更新在主线程的耗时逻辑。
2. 修复了继承自QPointAnnotation添加标注失败的问题。

【其它】：
从6.13.0版本起，腾讯地图iOS SDK按功能模块支持.xcframework产物，见文档：[自动部署](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introAuto)

#### 2026-06-12 TencentMapSDK_iOS_3D_v6.12.1

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.12.1](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.12.1.zip)

##### 审图号：GS（2026）1546号

##### 地图

【新增】：
1. 优化地图SDK额度及报错体系，提升定位问题及运维效率。
#### 2026-05-07 TencentMapSDK_iOS_3D_v6.11.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.11.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.11.0.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
1. 新增 Marker 碰撞检测后最大显示数量控制能力。
#### 2026-03-13 TencentMapSDK_iOS_3D_v6.9.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.9.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.9.0.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
1. 楼块支持高亮效果。
【修复】：
1. 优化截图效果，保证底图资源加载完成。
#### 2026-01-19 TencentMapSDK_iOS_3D_v6.8.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.8.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.8.0.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
1. 自定义路况支持动态修改。\
2. 新增审图号获取方法。
【修复】：
1. 修复marker偶现闪烁的问题。
#### 2025-12-18 TencentMapSDK_iOS_3D_v6.7.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.7.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.7.0.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
1. 样式更新策略优化。\
2. 引擎功能升级。
【修复】：
1. 修复覆盖物的描边的压盖异常问题。\
2. 修复marker碰撞偶现崩溃的问题。\
3. 修复设置字体大小不生效问题。

#### 2025-11-25 TencentMapSDK_iOS_3D_v6.6.3

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.6.3](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.6.3.zip)

##### 审图号：GS（2024）4454号

##### 地图

【修复】：
1. 优化底图数据加载保护逻辑。\
2. 修复稳定性问题。
#### 2025-08-29 TencentMapSDK_iOS_3D_v6.6.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.6.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.6.0.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
1. 楼块动画支持关闭。

```c++
/**
 *  @brief 设置建筑动画开关，默认为YES
 */
@property (nonatomic, assign) BOOL enableBuildingAnimation;
```

2. 地图捏合双指缩放支持以手指为中心点缩放。

```c++
/*
 *  @brief 以地图中心为中心, 默认为NO
 */
@property (nonatomic, assign, getter = isKeepCenterDuringZoom) BOOL keepCenterDuringZoom;
```

3. 新增地图视野移动到限制区域边缘回调。

```c++
/**
* @brief 地图视野移动到限制区域边缘回调
* @param mapView 地图View
*/
- (void)mapViewDidMoveToCameraRestricted:(QMapView *)mapView;
```

4. 新增蒙层图层。

```c++
// 蒙层相关
@interface QMapView (QMaskingLayer)

/// 添加蒙层
- (void)addMaskingLayer:(QMaskingLayer *)layer;

/// 更新蒙层
- (void)updateMaskingLayer:(QMaskingLayer *)layer;

/// 移除蒙层
- (void)removeMaskingLayer:(QMaskingLayer *)layer;

/// 已添加的蒙层
@property (nonatomic, readonly) NSArray <QMaskingLayer *> *maskingLayers;
@end
```

5. 单指双击放大和双指单击缩小的地图缩放级别倍数支持设置。

```c++
/**
 * @brief 设置单指双击放大和双指单击缩小的地图缩放级别倍数。最小设置范围为0.1级别，最大可设置2级。
 * @param zoomInMultiplier 单指双击放大时的缩放倍数。
 * @param zoomOutMultiplier 双指单击缩小时的缩放倍数。
 */
- (void)setZoomLevelMultiplierForZoomIn:(CGFloat)zoomInMultiplier zoomOut:(CGFloat)zoomOutMultiplier;
```

#### 2025-08-07 TencentMapSDK_iOS_3D_v6.5.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.5.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.5.0.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
新增海外图城市和国家名控制逻辑

【修复】：
修复交通点事件可能表现异常的问题

#### 2025-06-27 TencentMapSDK_iOS_3D_v6.4.1

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.4.1](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.4.1.zip)

##### 审图号：GS（2024）4454号

##### 地图

【新增】：
新增地图渲染时机控制接口

```objc
/**
* @brief 是否允许 mapView 在未加入UIWindow时继续渲染 */
  - (void)setMapViewRenderWhenDetachedFromWindowEnabled:(BOOL)enabled;
/**
* @brief 是否允许 mapView 在AppstateInactive时继续渲染 */
  - (void)setMapViewRenderWhenAppInactiveEnabled:(BOOL)enabled;
```

【修复】：

1. 修复蚯蚓线在更新时与POI碰撞闪烁的问题。
2. 修复指定地图资源文件目录时样式可能不生效的问题。

#### 2025-03-13 TencentMapSDK_iOS_3D_v6.3.1

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.3.1](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.3.1.zip)

##### 审图号：GS（2024）4454号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘6.3.1’

##### 地图:

【新增】：
1. 优化了地图加载耗时。\
2. 新增地图首帧更新完回调，可用于坐标计算、视野改变等操作。\
3. 支持指定海外图显示效果。\
4. 支持楼块生长动画。\
5. QTileOverlay支持数据级别范围控制。\  
    【修复】：\
6. 修复手绘图21级以上不展示问题。\
7. 修复稳定性问题。
#### 2025-01-16 TencentMapSDK_iOS_3D_v6.2.0

##### 资源下载

- [TencentMapSDK_iOS_3D_v6.2.0](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v6.2.0.zip)

##### 审图号：GS（2024）4454号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘6.2.0’

##### 地图:

【新增】：
1.地图类型新增沉浸式3D地图
【修复】：
1.修复蜂窝热力图和矢量热力图显示异常问题
2.修复Polyline添加文字时的显示问题
#### 2025-01-16 TencentMapSDK_iOS_3D_v5.7.1

##### 资源下载

- [TencentMapSDK_iOS_3D_v5.7.1](https://mapapi.qq.com/sdk/map/iOS/TencentMapSDK_iOS_3D_v5.7.1.zip)  
    
##### 审图号：GS（2024）4454号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.7.1’

##### 地图:

【新增】：
1.支持底图缩放级别扩大到22级
2.QTileOverlay支持数据级别控制
【修复】：
1.修复Polygon点击事件回调异常问题
2.修复手绘图已知问题
3.修复稳定性问题
#### 2024-6-17 TencentMapSDK_iOS_3D_v5.7.0

##### 审图号：GS粤（2023）1171号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.7.0’

##### 地图:

【新增】：
1.覆盖物⽀持设置最最⼤最⼩展示级别
2.新增标注点覆盖物
3.新增点击callout回调
4.新增拖动QMarker时状态变化回调
5.新增显示数组中所有的QMarker覆盖物接⼝
6.定位标⽀持调整和地图覆盖物的压盖关系
#### 2024-4-30 TencentMapSDK_iOS_3D_v5.6.0

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.6.0’

##### 地图:

【新增】：
1.新增境内外判断功能，提升数据安全性
【修复】：
1.修复一系列已知问题
#### 2024-4-3 TencentMapSDK_iOS_3D_v5.5.4

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.5.4’

##### 地图:

【新增】：
1.QAnnotationView碰撞能力升级，具体参考 QAnnotationView+Collision.h
【修复】：
1.修复一系列已知问题
#### 2023-11-23 TencentMapSDK_iOS_3D_v5.3.2

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.3.2’

##### 地图:

【新增】：
1.支持调用腾讯位置服务LandMark地标的图面效果（需单独授权）
【修复】：
1.修复地图运行过程中的稳定性问题
#### 2023-10-27 TencentMapSDK_iOS_3D_v5.3.1

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.3.1’

##### 地图:

【新增】：
1. 增加地图加载完成回调接口：mapViewFirstRenderDidComplete:
【修复】：
1. 修复稳定性问题
2. 修复iOS 17 截图logo黑边问题.
【优化】：
1. 资源图片大小优化 
#### 2023-9-4 TencentMapSDK_iOS_3D_v5.2.3

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.2.3’

##### 地图:

【新增】：
1. 标注新增 手势点击回调, API：- (void)mapView: didAnnotationViewTapped:
2. QAnnotationView 新增 innerMarkerView
3. Overlay开放 与POI/道路名的碰撞开关, API:@property(nonatomic, assign) BOOL disableCollideLabel
【修复】：
1. 地图可视区域计算时，考虑进去地图中心点偏移的因素
2. 修复定位标旋转角度会自动指向北
3. 修复didTapMyLocation 定位标志点击回调不响应
4. 修复annotationView设置为QAnnotationViewCollisionWithLabel时，不碰撞底图poi问题
5. 修复稳定性问题
【优化】：
1. 大量Polygon 渲染性能优化

##### 检索：

【新增】：
1. 货车路线规划返回结果支持红绿灯总数量和限行信息
2. 检索QMSSuggestionPoiData补充district字段
3. 逆地址解析检索入参增加QMSAddressComponent的street_number结果控制项
4. 逆地址解析返回结果QMSReGeoCodeFormattedAddresses新增standard_address
5. 检索入参增加自定义字段，增加线上扩展性，API：@property (nonatomic, copy) NSDictionary &lt;NSString *, NSString *> *extraParam;
6. 货车路线规划：新增入参tag_mode=0/1 设置标签返回方式，0全返回，1返回全中文&lt;=4字标签（包含v2，不包含解释性标签）
【修复】：
1. 修复货车路线规划中的路况信息返回值解析缺失

【修改】
1. 适配Swift, 为可能为空属性增加nullable

##### QMapUtils v1.2.4:

【修复】修复稳定性问题

#### 2023-5-23 TencentMapSDK_iOS_3D_v5.1.0

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘5.1.0’

##### 新增:

QMapKit
1. 点击overlay返回overlay实例和点击经纬度：- (void)mapView:(QMapView *)mapView didTapOverlay:(id)overlay coordinate:(CLLocationCoordinate2D)coordinate;\
2. 圆覆盖物支持虚线，详情参考：QCircleView.h注释\
3. 增加线是否被点击命中工具函数: QPolylineHitTestPoint，QPolylineHitTestCoordinate\
4. 覆盖物支持透明度设置：@property (nonatomic, assign) CGFloat alpha\
5. QPointAnnotation 支持固定在屏幕制定位置\
6. mapView: didTapAtCoordinate: 回调支持点击到地图(未点击到 Annotation)就触发回调\
7. 比例尺支持修改原点位置和获取尺寸\
8. logo支持修改中心位置和获取尺寸\
9. 支持获取指定投影矩形范围内的标注：- (NSSet&lt;id > *)annotationsInMapRect:(QMapRect)mapRect;
检索能力:
1. 检索返回数据支持NSCoding和NSCopying协议
2. 检索入参支持额外字段：@property (nonatomic, copy) NSString *added_fields;
3. 货车路线规划入参新增字段，详情见：QMSTruckingRouteSearchOption
4. 检索支持批量距离计算和货车距离矩阵，详情见：QMSDistanceMatrixSearchOption.h和QMSDistanceMatrixSearchResult.h
5. POI检索返回结果支持category_code字段
6. POI检索子类支持简称，通过sub_title_format入参控制
7. QMSRoutePlan支持toll_distance和cities字段，通过added_fields入参控制
8. QMSRouteStep补充accessorial_desc末尾辅助动作字段

##### 修改：

1. 检索功能支持子线程调用
2. 接口废弃：- (void)mapView:(QMapView *)mapView didTapOverlay:(id)overlay

##### 优化：

1. 渲染引擎升级

#### 2023-3-13 TencentMapSDK_iOS_3D_v4.5.13

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘4.5.13’

##### 新增:

QMapKit
1.多边形面积计算工具函数: 
API 变动 QGeometry.h
extern double QAreaForPolygon(CLLocationCoordinate2D *coordinates, int count);

2.支持获取当前缩放级别下, 基于地图中心点, 1 screen point 对应的距离(单位是米) 
API 变动 QMapView.h
@property (nonatomic, readonly) double metersPerPointAtCurrentZoomLevel;

3.支持获取指定的缩放级别和指定纬度下, 1 screen point 对应的距离(单位是米)
API 变动 QMapView.h 
- (double)metersPerPointAtLatitude:(CLLocationDegrees)latitude zoomLevel:(CGFloat)zoomLevel;
检索能力:
1.支持取消检索所有未回调请求
API 变动 QMSSearcher.h
- (void)cancelAllRequests;
2.检索服务结果增加Request id
API 变动 QMSSearchResult.h
@property (nonatomic, copy) NSString *request_id;
3.逆地理编码结果POI数据新增ad_info
API 变动 QMSSearchResult.h中的QMSReGeoCodePoi类
@property (nonatomic) QMSReGeoCodePoiAdInfo *ad_info;
4.逆地理编码结果增加 business_area， ocean
API 变动 QMSSearchResult.h中的QMSReGeoCodeAddressReference类
@property (nonatomic, strong) QMSReGeoCodeFamousArea *business_area;
@property (nonatomic, strong) QMSReGeoCodeFamousArea *ocean;
5.逆地理编码返回数据结构新增 phone_area_code 电话区号字段
API 变动 QMSSearchResult.h中的QMSReGeoCodeAdInfo类
@property (nonatomic, copy) NSString *phone_area_code;
6.驾车路线规划增加 departure_time 出发时间 请求参数
API 变动 QMSSearchOption.h中的QMSDrivingRouteSearchOption类
@property (nonatomic, copy) NSDate *departure_time;
7.驾车路线 返回数据结构增加 waypoints 数据
API 变动 QMSSearchResult.h中的QMSRoutePlan类
@property (nonatomic, copy) NSArray&lt;QMSRouteWayPoint *> *waypoints;
8.丰富驾车路线规划的策略
API 变动 QMSSearchOption.h
新增QMSDrivingRoutePolicyTypeNew策略和QMSDrivingRoutePerference偏好
新增驾车策略和偏好设置接口
@property (nonatomic, assign) QMSDrivingRoutePolicyTypeNew policyType;
@property (nonatomic, assign) QMSDrivingRoutePerference perference;
9.支持货车路线规划
API 变动 QMSSearchOption.h 详细接口请参考QMSTruckingRouteSearchOption类
API 变动 QMSSearchResult.h 详细接口请参考QMSTruckingRouteSearchResult、QMSTruckingRoutePlan和QMSTruckingRouteStep类
##### 修改：

1. API 变动 QMSSearchOption.h  
    标记废弃 - (void)setPolicyWithType:(QMSDrivingRoutePolicyType)type  
    
#### 2022-12-26 TencentMapSDK_iOS_3D_v4.5.12

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘4.5.12’

##### 新增:

1.地图检索行政区划检索服务新增多边形轮廓数数组接口: @property (nonatomic, copy) NSArray &lt;NSArray&lt;NSValue *> *> *polygons;

2.QMapSDKUtils:

2.1平滑移动动画支持回调和设置回调频率:
+ (void)translateWithAnnotationView:(QAnnotationView *)annotationView 
rotationView:(UIView *)rotationView
locations:(NSArray&lt;id > *)locations
duration:(CFTimeInterval)duration
rotateEnabled:(BOOL)needRotate
distanceFilter:(CLLocationDistance)distanceFilter
translationCallback:(QMUAnnotationAnimationCallBack)callBack;
2.2平滑移动支持更改当前进行的位置:

+(void)setTranslation:(QAnnotationView *)annotationView withPoint:(int)index andRatio:(float)ratio;

2.3平滑移动支持更改当前进行的平移动画的动画时间:

+(void)setAnimation:(QAnnotationView *)annotationView withLeftTime:(CFTimeInterval)time;

2.4平滑移动支持更改当前进行的平移动画的动画时间和位置:

+(void)setTranslation:(QAnnotationView *)annotationView withPoint:(int)index andRatio:(float)ratio andLeftTime:(CGFloat)time;

##### 修复:

1.QMapKit修复部分已知问题

2.QMapVisualPlugin库修复三维模型显示效果问题

3.QMapFoundationKit修复稳定性问题

#### 2022-12-26 TencentMapSDK_iOS_3D_v4.5.11

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘4.5.11’

##### 新增:

1.地图支持MSAA能力: @property (nonatomic, assign) BOOL enableMSAA
2.支持带洞多边形能力: @property (nonatomic, copy) NSArray&lt;QPolygon *> *interiorPolygons
3.支持判定点是否在圆内: QCircleContainsPoint, QCircleContainsCoordinate
4.地图支持显示所有overlay: -(void)showOverlays:(NSArray&lt;id> *)overlays edgePadding:(UIEdgeInsets)insets animated:(BOOL)animated;
5.地图支持显示所有annotation: -(void)showAnnotations:(NSArray&lt;id> *)annotations edgePadding:(UIEdgeInsets)insets animated:(BOOL)animated; 
6. 地图支持移动中心点/缩放 回调能力:
中心点移动配对回调.
- (void)mapView:(QMapView *)mapView willMoveAnimated:(BOOL)animated gesture:(BOOL)bGesture;
- (void)mapView:(QMapView *)mapView didMoveAnimated:(BOOL)animated gesture:(BOOL)bGesture;
缩放配对回调.
- (void)mapView:(QMapView *)mapView willZoomAnimated:(BOOL)animated gesture:(BOOL)bGesture;
- (void)mapView:(QMapView *)mapView didZoomAnimated:(BOOL)animated gesture:(BOOL)bGesture;
7.QAOILayer支持隐藏子点: - (void)showSubPois:(BOOL)enable

##### 优化：

1.提升三模模型显示效果

##### 修复:

1.修复部分已知问题

#### 2022-10-16 TencentMapSDK_iOS_3D_v4.5.10

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘4.5.10-fix3’

##### 新增:

1. 蜂窝图支持设置基准点：@property CLLocationCoordinate2D geoReferencePoint;
2. QVisualLayer支持同一layerID实例化模型：- (instancetype)clone;
3. 模型图层支持KHR_materials_variants材质切换和颜色更改

##### 优化：

1. 优化点聚合移除聚合点性能
2. 模型图层骨骼动画节点上限扩展

##### 修复:

1. QMapVisualPlugin库修复已知问题
2. 修复模型颜色偏暗问题
3. 修复部分已知问题

#### 2022-09-05 TencentMapSDK_iOS_3D_v4.5.9

##### 审图号：GS（2022）2224号

自动部署pod地址：pod ‘Tencent-MapSDK’, ‘4.5.9’

##### 新增:

1. 新增比例尺级别变化回调：- (void)mapView:(QMapView *)mapView scaleViewChanged:(CGFloat)unitLength;

##### 修改：

1. 将蜂窝图、热力图从QVisualPlugin可视化库迁入到QMapKit地图库中

##### 修复:

1. 解决定位标黑块问题
2. 解决groudOverlay有透明度时显示效果不正确问题

#### 2022-08-03 TencentMapSDK_iOS_3D_v4.5.8

##### 审图号：GS（2022）2224号

##### 新增:

1. 地图俯最大仰角调整为75度: - (void)enableAutoMaxOverlooking:(BOOL)enable;
2. 增加三维模型点击回调: - (void)glOverlay:(QGLOverlay *)glOverlay didTap:(QOverlayObject *)overlayObject;
3. 三维模型gltf文件支持ASTC压缩, KHR_materials_pbrSpecularGlossiness, blend属性;
4. 模型图层支持按像素比例放置模型: QGLOverlayPixelRenderMode;
5. 模型图层支持gltf内置骨骼动画: - (void)playAnimationWithIndex:(int)index speed:(float)speed autoRepeat:(BOOL)autoRepeat;
6. 模型图层支持轨迹导航动画: - (void)startTranslateAnimation:(NSArray&lt;NSNumber *> *)positions duration:(CGFloat)duration initRotation:(CGFloat)rotateOffset autoRotate:(BOOL)enableRotate;
7. 模型图层增加平移动画完成回调: - (void)glOverlay:(QGLOverlay *)glOverlay translateAnimationDidComplete:(BOOL)finished;
8. 增加可视化图层加载回调: - (void)glOverlay:(QGLOverlay *)overlay loadStatus:(QGLOverlayLoadStatus)status withProgress:(CGFloat)progress;

##### 修复:

1. 修复已知问题，提高稳定性

#### 2022-05-31 TencentMapSDK_iOS_3D_v4.5.7

##### 审图号：GS（2022）2224号

##### 新增:

1. 新增gltf格式的三维模型可视化图层；
2. 新增按区域拍平建筑物功能，接口：- (void)setBuildingBlackList:(QMapRect *)noBuildingList count:(int)count；
3. iOS15系统的定位回调数据支持sourceInfomation属性。

#### 2022-05-6 TencentMapSDK_iOS_3D_v4.5.6

##### 审图号：GS（2022）2224号

##### 新增:

1. 增加隐私协议接口，需要同意方能使用地图功能：- (void)setPrivacyAgreement:(BOOL)isAgree；
2. PolygonView增加是否响应点击手势的属性：@property BOOL userInteractionEnabled；
3. 扩展了类QUserLocationPresentation，支持显示定位罗盘和导航红线；
4. 增加内置手势触发时的回调：- (void)mapView:(QMapView *)mapView gestureDidTrigger:(QGestureType)gestureType。

##### 修改：

1. 修改为依赖QMapFoundationKit库。

##### 修复:

1. 解决特定场景下的异常流量问题；
2. 修复ios9的崩溃问题；
3. 修复已知稳定性问题。

#### 2022-04-18 TencentMapSDK_iOS_3D_v4.5.5

##### 审图号：GS（2022）2224号

##### 新增：

1. 支持自定义室内面样式设置和清除，接口：- (void)setIndoorCell；- (void)resetIndoorCell;
2. 支持清理地图数据缓存，接口: + (void)clearMapCache;
3. 支持poi点击返回poiid和室内id;
4. 截屏功能支持afterScreenUpdates参数, 接口: - (void)takeSnapshotInRect: timeout: afterScreenUpdates: completion:；
5. 线覆盖物的symbolGap和eraseColor支持动态修改。

##### 优化:

1. 地图渲染能力升级，加载速度提升。

##### 修改：

1. 更新预置导航样式；
2. 蜂窝图接口变更：minIntensity和maxIntensity 变更为 - (void)setMinIntensity:(CGFloat)minIntensity maxIntensity:(CGFloat)maxIntensity。

##### 修复:

1. 修复蜂窝热力图坐标点不准确问题；
2. 修复annotation的zIndex属性偶现不准确问题；
3. 修复已知稳定性问题。

#### 2021-11-29 TencentMapSDK_iOS_3D_v4.4.7

##### 审图号：GS(2020)1720号

##### 新增：

1. 新增散点图和轨迹图功能，接口：QDotScatterOverlayView，QIconScatterOverlayView，QTrailOverlayView；
2. 支持polygon的点击事件，接口：- (void)mapView:(QMapView *)mapView didTapOverlay:(id)overlay；

##### 优化:

1. 不再获取idfv，开发者使用时请传入自定义标识。接口: QMapService.userId；
2. 可视化图层最小级别改为3级；

##### 修复:

1. 修复比例尺显示效果不正确问题；
2. 修复缓存文件被破坏时偶现的崩溃；

#### 2021-10-9 TencentMapSDK_iOS_3D_v4.4.6

##### 审图号：GS(2020)1720号

##### 新增：

1. 地图支持无障碍模式：通过无障碍手势进行视野缩放、拖动，POI切换等
2. 支持地图字体大小调节，接口：labelSize

##### 修复：

1. 修复限制区域范围不准确问题
2. 修复蜂窝图颜色展示误差
3. 修复groundOverlay透明度颜色不准确问题

#### 2021-9-13 TencentMapSDK_iOS_3D_v4.4.5.2

##### 审图号：GS(2020)1720号

##### 新增：

1. 地图图库增加modules文件
2. 检索能力新增:
  1. 驾车路线规划：
    1. QMSDrivingRouteSearchOption新增:
      1. 路况状态: 接口 get_speed
    2. 路线请求结果新增:
      1. 路况状态: 类型 QMSTrafficCondition
  2. POI检索:
    1. QMSPoiSearchOption新增:
      1. 子poi信息: get_subpois
    2. POI检索返回结果新增:
      1. 区划信息: 类型 QMSPoiAdInfo
      2. 子poi数据: 类型 QMSPoiSbuData

#### 2021-8-9 TencentMapSDK_iOS_3D_v4.4.5

##### 审图号：GS(2020)1720号

##### 新增：

1.支持透明背景的地图, 接口: mapView.opaque = NO。需要配合个性化样式使用。

##### 修复：

1. 解决polyline无描边时有黑边问题
2. 解决关闭定位时重置倒伏角问题

#### 2021-7-20 TencentMapSDK_iOS_3D_v4.4.3.1

##### 审图号：GS(2020)1720号

##### 修复：

1. 解决了在viewForOverlay回调中设置PolygonView的zIndex不生效的问题

#### 2021-7-7 TencentMapSDK_iOS_3D_v4.4.3

##### 审图号：GS(2020)1720号

##### 优化：

1. 当打开碰撞时，AnnoatationView的子view也参与碰撞的计算

##### 修复：

1. 解决了设置groudOverlay在建筑物下时不生效的问题
2. 修复已知的内存泄漏

#### 2021-5-21 TencentMapSDK_iOS_3D_v4.4.2

##### 审图号：GS(2020)1720号

##### 新增：

1. 新增可视化库QMapVisualPlugin.framework，支持蜂窝图，热力图和弧线图。
2. 腾讯地图SDK pod 4.4.2版本起新增子模块模式, 目前有QMapKit、QMapVisualPlugin和QMapSDKUtils模块

##### 优化：

1. 数据引擎升级，支持poi数据实时更新。

##### 修复：

1. 解决polyline的颜色有偏差的问题。
2. 解决弱网时可能卡的问题。
3. 其它已知问题解决。

#### 2021-4-19 TencentMapSDK_iOS_3D_v4.4.1.1

##### 审图号：GS(2018)2236号

##### 修复:

1. 修复AnnotationView更新时崩溃问题

#### 2021-3-22 TencentMapSDK_iOS_3D_v4.4.1

##### 审图号：GS(2018)2236号

##### 新增:

1. 线的颜色支持渐变效果，接口: @property (nonatomic, assign) BOOL useGradient;
2. 支持Annotation与地图POI碰撞，接口: @property (nonatomic, assign) QAnnotationViewCollisionType collisionType;
3. 检索能力新增:
  1. QMSUniveralPolygon: 检索通用多边形类;
  2. 驾车路线规划新增:
    1. 返回多方案选项, 接口: get_mp,
    2. 是否返回路线引导信息选项, 接口: no_step,
    3. 车辆类型选项, 接口: cartype,
    4. 路线避让区域, 接口: avoid_polygons;
  3. 驾车路线规划结果返回新增:
    1. 路费,接口: toll,
    2. 红绿灯数, 接口: traffic_light_count,
    3. 中文标签, 接口: tags;
  4. 公交路线规划结果返回新增: 路线运营状态, 接口: running_status;
  5. 步行规划新增: 终点POI ID, 起点POI ID 接口: to_poi, from_poi;
  6. 步行规划结果返回新增: 阶段路线的步行设施类型, 接口: type;
  7. 支持骑行路线规划, 接口: QMSBicyclingRouteSearchOption, QMSBicyclingRouteSearchResult;
  8. POI检索:
    1. QMSPoiData类新增距离, 接口: _distance;
    2. QMSSuggestionPoiData类新增距离, 接口: _distance;
  9. 逆地址解析: QMSReGeoCodeAdInfo类新增城市代码, 接口: city_code;

##### 修复:

1. 修复被移除的QOfflineItem其status不准确问题
2. 修复Annotation zIndex排序不准确问题
3. 修复稳定性问题

#### 2021-1-22 TencentMapSDK_iOS_3D_v4.4.0.1

##### 审图号：GS(2018)2236号

##### 修复:

1. 解决因同名方法导致appstore报私有api的问题

#### 2020-12-25 TencentMapSDK_iOS_3D_v4.4.0

##### 审图号：GS(2018)2236号

##### 新增:

1. 支持弧线，接口: QArc, QArcView
2. 支持地图最大渲染帧率限制，接口: @property (nonatomic) NSInteger preferredFramesPerSecond
3. 支持多边形覆盖物虚线描边样式
4. iOS 14定位功能适配
5. 检索能力新增:  
    1)QMSDistrictBaseSearchOption支持查询行政区轮廓，接口: get_polygon, max_offset  
    2)QMSSearchResult 中 QMSReGeoCodeAddressReference 新增 town  
    3)QMSDistrictData 新增 polygon（行政区域轮廓）  
    4)支持SecretKey签名校验，接口:@property (nonatomic, copy) NSString *secretKey;
6. 支持比例尺常驻，接口: setScaleViewFadeEnable:(BOOL)enable

##### 修复:

1. 修复稳定性问题

#### 2020-11-11 TencentMapSDK_iOS_3D_v4.3.9.3

##### 审图号：GS(2018)2236号

##### 修复:

1. 修复稳定性问题及Flutter环境兼容性问题

#### 2020-9-10 TencentMapSDK_iOS_3D_v4.3.9.2

##### 审图号：GS(2018)2236号

##### 修复:

1. 修复稳定性问题

#### 2020-9-3 TencentMapSDK_iOS_3D_v4.3.9.1

##### 审图号：GS(2018)2236号

##### 新增:

1. 支持自定义路况样式。接口: QTrafficStyle类；

##### 修复:

1. 修复内存泄漏问题

#### 2020-8-4 TencentMapSDK_iOS_3D_v4.3.9

##### 审图号：GS(2018)2236号

##### 新增:

1. 支持Overlay坐标点串更新。接口: - (void)updateOverlayPoints:(CLLocationCoordinate2D *)points pointCount:(int)count;

##### 修改:

1. 自动部署Cocoapods 更新为：Tencent-MapSDK  
    Cocoapods。
  - 链接：[https://github.com/CocoaPods/Specs/tree/adf290c1850a345b0adee5a736a74ac11674dd34/Specs/4/d/8/Tencent-MapSDK](https://github.com/CocoaPods/Specs/tree/adf290c1850a345b0adee5a736a74ac11674dd34/Specs/4/d/8/Tencent-MapSDK)
  - 部署 SDK: pod ‘Tencent-MapSDK’ （可指定版本进行部署）。

#### 2020-7-9 TencentMapSDK_iOS_3D_v4.3.8

##### 审图号：GS(2018)2236号

##### 新增:

1. 支持AOI面。接口: - (void)addAOILayer:(QAOILayer *)layer callback:(void(^)(BOOL success))callback
2. 暗色室内图

##### 修复：

1. 解决mapview大小变化后，poi 显示不全问题
2. 解决动态路名不刷新问题

#### 2020-6-22 TencentMapSDK_iOS_3D_v4.3.7

##### 审图号：GS(2018)2236号

##### 新增:

1. 新增：海外图服务支持自定义图源。接口：- (void)setOverseaSource:(QOverseaProvider*)provider

#### 2020-5-27 TencentMapSDK_iOS_3D_v4.3.5

##### 审图号：GS(2018)2236号

##### 新增:

1. 支持离线地图包功能。接口：@property　offlineMapEnable属性，QOfflineMap类
2. 支持groundOverlay覆盖物。接口：QGroundOverlay, QGroundOverlayView
3. 支持室内图的蒙层设置。接口：- (void)setIndoorMaskColor:(UIColor *)maskColor
4. 支持定位标点击的回调。接口：- (void)mapView:(QMapView *)mapView didTapMyLocation:(CLLocationCoordinate2D)location

#### 2020-4-21 TencentMapSDK_iOS_3D_v4.3.4

##### 审图号：GS(2018)2236号

##### 新增:

1. 支持自定义OpenGL内容绘制. - (void)mapViewDrawFrame:(QMapView *)mapView;
2. 支持蜂窝热力覆盖物. QVectorHeatOverlay及QVectorHeatOverlayView;
3. 增加基于锚点的缩放手势, 接口: @property BOOL keepCenterDuringZoom;

##### 优化:

1. 室内控件样式优化
2. logo显示优化

#### 2020-03-18 TencentMapSDK_iOS_3D_v4.3.3

##### 审图号：GS(2018)2236号

##### 新增

1. 支持开发者设置自定义的 userId, 方便线上问题跟踪: @property (nullable, nonatomic, copy) NSString *userId
2. 支持交通事件展示功能

##### 优化

1. 比例尺单位使用中文 (米和公里)

#### 2020-02-12 TencentMapSDK_iOS_3D_v4.3.2

##### 审图号：GS(2018)2236号

##### 新增

1. 个性化图层能力开放，使用前需要用户在地图 官网上传数据，审核通过后方可使用。
2. 新增地图首次加载完成的回调，接口: -(void)mapViewInitComplete:(QMapView *)mapView;
3. 新增默认callout点击回调，接口: -(void)mapView:(QMapView *)mapView annotationViewCalloutTapped:(QAnnotationView *)view;

#### 2019-12-18 TencentMapSDK_iOS_3D_v4.3.1

##### 审图号：GS(2018)2236号

##### 优化

1. 全面适配暗色模式：比例尺、指南针等地图控件适配暗色样式；海外图适配暗色样式； 路况、POI Icon 适配暗色样式

#### 2019-11-27 TencentMapSDK_iOS_3D_v4.3.0

##### 审图号：GS(2018)2236号

##### 新增

1. 新增暗色模式。接口QMapTypeDark

##### 修复

1. 解决个性化地图离线样式，在地图首屏显示时不生效的问题

#### 2019-11-13 TencentMapSDK_iOS_3D_v4.2.9

##### 新增

1. 新增地图工具包SDK：QMapSDKUtils.framework

##### 修复

1. 问题修复：修复路况的显示问题

#### 2019-10-16 TencentMapSDK_iOS_3D_v4.2.8

##### 新增

1. 支持 TexturePolylineView 的添加动画. 接口：QTexturePolylineView.emergeAnimation

#### 2019-09-04 TencentMapSDK_iOS_3D_v4.2.7

##### 新增

1. 支持沿 polyline 展示文字功能，新增 QText 类，此类用于显示文本信息，满足路线规划及导航场景下的动态路名需求 @property(nonatomic, strong) QText *text;
2. 支持Cocoapods，仅支持4.2.6.2 及以上版本
  - Cocoapods 链接：[https://github.com/CocoaPods/Specs/tree/935921ccce2f8a0f688157a04776f40fee37fa69/Specs/5/1/5/TencentMap-SDK](https://github.com/CocoaPods/Specs/tree/935921ccce2f8a0f688157a04776f40fee37fa69/Specs/5/1/5/TencentMap-SDK)
  - 部署 SDK: pod ‘TencentMap-SDK’ （可指定版本进行部署）

##### 修改

1. 包大小体积精简，内容包括资源文件和代码段，代码段精简约10%

#### 2019-08-14 TencentMapSDK_iOS_3D_v4.2.6.2

##### 新增

1. 基于webServiceAPI提供了检索能力. 入口: QMSSearchKit.h  
    地图数据检索能力封装了 [lbs.qq.com](http://lbs.qq.com) 提供的 webservice 接口, 上线使用时应先申请配额，避免因配额问题导致的 app 异常。目前地图 sdk 提供的检索功能包括：
  1. 地点搜索
  2. 关键词输入提示
  3. 逆地址解析（坐标位置描述）
  4. 地址解析（地址转坐标）
  5. 行政区划
  6. 路线规划服务
2. 支持限制地图区域范围 -(void)setLimitMapRect:(QMapRect)mapRect mode:(QMapLimitRectFitMode)mode

##### 修改

1. 预置的资源文件精简
2. 给QAnnoationView添加coordinate动画时不再需要手动修改annotationLayer.coordinate的值
3. 修复已知问题，提高稳定性

#### 2019-07-24 TencentMapSDK_iOS_3D_v4.2.5

##### 修改

1. 自定义瓦片接口标准化（与4.2.4及以前版本不再兼容）变动类: QTileOverlay, QTileOverlayView
2. 热力图能力及接口标准化（与4.2.4及以前版本不再兼容） 变动类: QHeatTileOverlay, QHeatTileOverlayView
3. 室内图展示效果升级，欢迎开发者合作接入，详情可查看室内位置服务解决方案
4. 比例尺样式升级

#### 2019-06-17 TencentMapSDK_iOS_3D_v4.2.4

##### 新增

1. overlay支持zIndex
2. 支持设置POI的自定义字体. @property (nonatomic, copy ) NSString *mapFont;
3. 指南针支持位置调整. - (void)setCompassOffset:(CGPoint)offset;

#### 2019-04-10 TencentMapSDK_iOS_3D_v4.2.3.1

##### 修改

1. 修复多段线颜色显示不符合预期的问题

#### 2019-03-25 TencentMapSDK_iOS_3D_v4.2.3

##### 新增

1. 步行路线规划功能，新增类：QMSSearchServices，QMSSeracher，QMSWalkingRouteSearchOption，QMSWalkingRouteSearchResult;

##### 修改

1. 修复已知问题，提高稳定性

#### 2019-01-28 TencentMapSDK_iOS_3D_v4.2.2

##### 新增

1. 纹理线：色值多段线也支持置灰和自定义置灰颜色. @property UIColor *eraseColor;

##### 修改

1. 修复已知问题，提高稳定性

#### 2018-12-24 TencentMapSDK_iOS_3D_v4.2.1

##### 修改

1. 升级渲染引擎
2. 支持路况功能 @property BOOL showsTraffic
3. QTexturePolylineView支持多段的色值线 @property NSArray *segmentColor;
4. poi的文字支持点击
5. 支持打开定位时隐藏定位图标 - (void)setUserLocationHidden:(BOOL)hidden;
6. 修复已知问题，提高稳定性  
    2018-11-12 TencentMapSDK_iOS_3D_v4.1.4.3

##### 修改

1. 修复已知问题，提高稳定性；

#### 2018-10-15 TencentMapSDK_iOS_3D_v4.1.4.2

##### 新增

1. 支持个性化地图配置

##### 修改

1. 修复已知问题，提高稳定性；
2. 支持iOS系统的无障碍。增加接口：QMapView+Accessibility.h
  1. @property (nonatomic, copy) NSString *userLocationAccessibilityLabel;
  2. @property (nonatomic, assign) BOOL annotationAccessibilityFrameClipToBounds;

#### 2018-09-13 TencentMapSDK_iOS_3D_v4.1.3

##### 新增

1. 支持个性化地图配置

##### 修改

1. 修复已知问题，提高稳定性；

#### 2018-08-06 TencentMapSDK_iOS_3D_v4.1.1

##### 新增

1. 支持卫星图；
2. 增加接口：QBoundingMapRectwithPointsAndCenter；

#### 2018-07-09 TencentMapSDK_iOS_3D_v4.1.0

##### 新增

1. 支持logo大小和位置的调整；
2. annotationView支持了zIndex的压盖关系；

##### 修改

1. 依赖的c++库变更为libc++；
2. 调整了3倍屏幕的polyline线宽；
3. 提高稳定性；

#### 2018-04-27 TencentMapSDK_iOS_3D_v4.0.9

##### 修改

1. 修复已知问题，提高稳定性；

#### 2018-01-16 TencentMapSDK_iOS_3D_v4.0.7

##### 新增

1. 使用用户传入的地图资源文件：  
    + (void)loadPrefferedResourceFilesFromDirectory:(NSString *)path;
2. 显示封路事件：  
    - (void)setRoadEventVisible:(BOOL)visible;

##### 修改

1. 提高稳定性；

#### 2017-10-27 TencentMapSDK_iOS_3D_v4.0.5

##### 新增

1. 修改 提供异步的截图接口：  
    - (void)takeSnapshotInRect:(CGRect)rect completion:(void (^)(UIImage *resultImage))completion;
2. 支持单手缩放手势;
3. 提供poi点击的信息回调（目前只支持返回名字）;

##### 修改

1. 修改 logo;
2. 提高稳定性；

#### 2017-10-12 TencentMapSDK_iOS_3D_v4.0.4

##### 修改

1. 修改 logo;

#### 2017-09-18 TencentMapSDK_iOS_3D_v4.0.3

##### 新增

1. QMapServices;
  1. -(NSString *)sdkVersion；
2. QMapView;
  1. @property (nonatomic) BOOL showsCompass;
  2. @property (nonatomic) BOOL showsBuildings;
  3. @property (nonatomic) BOOL showsScale;
  4. -(void)setLogoOffset:(CGPoint)offset;
  5. -(void)setScaleViewOffset:(CGPoint)offset;
  6. -(void)setCenterOffsetY:(float)offset;
  7. -(QMapRect)mapRectThatFits:(QMapRect)mapRect edgePadding:(UIEdgeInsets)insets;
  8. -(QMapRect)mapRectThatFits: (QMapRect)mapRect containsCalloutView:(BOOL)bContainsCalloutView annotations:(NSArray*)annotations edgePadding:(UIEdgeInsets)insets;

#### 2017-08-07 TencentMapSDK_iOS_3D_v4.0.2

##### 新增

1. QMapServices;
2. QAnnotationViewLayer;
3. QBasicMapViewLayer;
4. QUserLocationPresentation;
5. QMapView;
  1. @property(nonatomic, readonly) CGFloat minZoomLevel；
  2. @property(nonatomic, readonly) CGFloat maxZoomLevel；
  3. @property (nonatomic, assign, getter=isRotateEnabled) BOOL rotateEnabled；
  4. @property (nonatomic, assign, getter=isOverlookingEnabled) BOOL overlookingEnabled；
  5. - (void)configureUserLocationPresentation:(QUserLocationPresentation *)presentation；
  6. - (void)setStyleType:(QMapStyleType)styleType；
  7. @property (nonatomic, readonly) QBasicMapViewLayer *animationLayer；
  8. - (void)bringAnnotationToFront:(id )annotation；
  9. - (UIImage *)takeSnapshot；
  10. - (UIView )mapView:(QMapView )mapView customCalloutForAnnotationView:(QAnnotationView *)annotationView；
6. QTileOverlay
  1. 新增 - (instancetype)initWithPriority:(TileOverlay_priority_t)priority NS_DESIGNATED_INITIALIZER；
  2. @property (nonatomic, assign, readonly) TileOverlay_priority_t priority；
  3. - (NSURL *)URLForTilePath:(QTileOverlayPath)path；
  4. @property (nonatomic, assign, getter=isOverlookingEnabled) BOOL overlookingEnabled；
  5. - (UIImage *)loadTileImageAtPath:(QTileOverlayPath)path；
  6. - (void)saveTileData:(NSData *)tileData atPath:(QTileOverlayPath)path；
7. QUserLocation
  1. @property (readonly, nonatomic, strong) CLLocation *location；
  2. @property (readonly, nonatomic, strong) CLHeading *heading2；
8. QAnnotationView
  1. @property (nonatomic, strong) UIView *customCalloutView；
9. Qpolyline
  1. 新增 - (instancetype)initWithCoordinates:(CLLocationCoordinate2D *)coords count:(NSUInteger)count;
  2. 新增 - (instancetype)initWithPoints:(QMapPoint *)points count:(NSUInteger)count;
10. QPolylineView
  1. 新增 @property (nonatomic, assign) QOverlayLevel displayLevel;
  2. 新增 @property(nonatomic, assign) CGFloat borderWidth;
  3. 新增 @property(nonatomic, strong) UIColor *borderColor;
  4. 新增 @property (nonatomic, copy) NSArray *lineDashPattern;
11. QTexturePolylineView
12. QCircle
  1. 新增 - (id)initWithWithCenterCoordinate:(CLLocationCoordinate2D)coord radius:(double)radius;
13. QPolygon
  1. 新增 - (id)initWithWithCoordinates:(CLLocationCoordinate2D *)coords count:(NSUInteger)count;
  2. 新增 - (id)initWithPoints:(QMapPoint *)points count:(NSUInteger)count;

##### 修改

1. 移除 QAppKeyCheck，替换为 QMapServices
2. 移除 QCityData
3. 移除 QIconAnnotation，用户可通过 QAnnotation 及其派生类构建合适的 Annotation
4. 移除 QOffLineData，离线数据后续通过独立 sdk 开放
5. 移除 QPlacemark，用户可通过 QAnnotation 及其派生类构建合适的 Annotation
6. 移除 QPoiSearch，用户可使用独立的检索服务 sdk
7. 移除 QRoute，用户可使用独立的检索服务 sdk 查询路线
8. 移除 QRoutePassbySegment
9. 移除 QRouteResult
10. 移除 QRouteSearch
11. 移除 QSearch，用户可使用独立的检索服务 sdk 调用腾讯地图提供的地图数据检索服务
12. QMapView;
  1. 移除 @property(nonatomic, assign) QMapType mapType;
    - 暂不支持
  2. 移除 @property(nonatomic)BOOL showTraffic;
    - 暂不支持
  3. 移除 @property(nonatomic)BOOL show3D;
    - 暂不支持
  4. 移除 @property (nonatomic, assign, getter = isDisable3DBuildingEffect) BOOL disable3DBuildingEffect;
    - 暂不支持
  5. 移除 @property(nonatomic) BOOL showsCompass;
    - 暂不支持
  6. 移除 - (void)setLogoOffSet:(CGPoint)offset;
    - 暂不支持
  7. 移除 - (void)setScaleViewOffSet:(CGPoint)offset;
    - 暂不支持
  8. 移除 - (void)setLocationIconHidden:(BOOL)hide;
    - 通过 QMapView.showsUserLocation 控制定位图标是否展示
  9. 移除 - (void)setCenterCoordinate:(CLLocationCoordinate2D)coordinate zoomLevel:(int)zoomLevel animated:(BOOL)animated;
  10. 移除 - (void)viewWillAppear ;
    - 无需再调用
  11. 移除 - (void)viewDidDisappear;
    - 无需再调用
  12. 移除 - (QMapRect)mapRectThatFits:(QMapRect)mapRect;
    - 替换 - (void) setVisibleMapRect: (QMapRect) mapRect animated: (BOOL) animated
  13. 移除 - (QMapRect)mapRectThatFits:(QMapRect)mapRect edgePadding:(UIEdgeInsets)insets;
    - 替换 - (void) setVisibleMapRect: (QMapRect) mapRect edgePadding: (UIEdgeInsets) insets animated: (BOOL) animated
  14. 移除 @property(nonatomic, assign) BOOL hideAccuracyCircle;
    - 暂不支持
  15. 移除 -(BOOL)startNavigation;
    - 不支持
  16. 移除 @property(assign, nonatomic, readonly) BOOL isNavigation;
    - 不支持
  17. 移除 -(void)showSearchRoute:(QRouteResult*) routeResult routeColor:(QMRouteColor)routeColor;
    - 配合检索结果，绘制 QPolyline或QTexturePolylineView
  18. 移除 -(void)showSearchRoute:(QRouteResult*) routeResult lineArray:(NSArray*)lineArray;
    - 配合检索结果，绘制 QPolyline或QTexturePolylineView
  19. 移除 -(void)stopNavigation;
    - 不支持
  20. 移除 -(BOOL)removeRoute;
    - 移除对应 QPolyline
  21. 移除 - (void)continueNavigation;
    - 不支持
  22. 移除 - (void)setRouteDrawType:(QMRouteDrawType)routeDrawType routeIndex:(NSInteger)routeIndex;
    - 绘制 QTexturePolylineView
  23. 移除 - (void)setRouteDrawTexture:(NSString*)textureName routeIndex:(NSInteger)routeIndex routeDrawType:(QMRouteDrawType)routeDrawType;
    - 绘制 QTexturePolylineView
  24. 移除 - (void)insertOverlay:(id )overlay atIndex:(NSUInteger)index;
    - 不支持
  25. 移除 - (void)exchangeOverlayAtIndex:(NSUInteger)index1 withOverlayAtIndex:(NSUInteger)index2;
    - 不支持
  26. 移除 - (void)insertOverlay:(id )overlay aboveOverlay:(id )sibling;
    - 不支持
  27. 移除 - (void)insertOverlay:(id )overlay belowOverlay:(id )sibling;
    - 不支持
  28. 移除 - (void)addIconAnnotation:(QIconAnnotation*)anno
    - 替换 addAnnotation:(id )annotation
  29. 移除 - (void)removeIconAnnotation:(QIconAnnotation*)anno;
    - 替换 (void)removeAnnotation:(id )annotation
  30. 移除 - (void)mapView:(QMapView )mapView didAddOverlayView:(QOverlayView )overlayView ;
    - 不支持
  31. 移除 - (void)mapView:(QMapView )mapView onClickedMapPoi:(QMapPoi)mapPoi;
    - 不支持
13. QOverlayView;
  1. 移除 - (CGPoint)pointForMapPoint:(QMapPoint)mapPoint;
    - 坐标转换相关方法移至 QGeometry.h
  2. 移除 - (QMapPoint)mapPointForPoint:(CGPoint)point;
    - 坐标转换相关方法移至 QGeometry.h
  3. 移除 - (CGRect)rectForMapRect:(QMapRect)mapRect;
    - 替换方案QMapView中方法
  4. 移除 - (QMapRect)mapRectForRect:(CGRect)rect;
    - 替换方案QMapView中方法
  5. 移除 - (BOOL)canDrawMapRect:(QMapRect)mapRect zoomScale:(QZoomScale)zoomScale;
    - 不支持
  6. 移除 - (void)drawMapRect:(QMapRect)mapRect zoomScale:(QZoomScale)zoomScale inContext:(CGContextRef)context;
    - 不支持
14. QPolylineView;  
    替换方案：QTexturePolylineView
  1. 移除 @property (nonatomic, strong) UIColor* edgeColor;
    - 替换方案：QPolylineView
  2. 移除 @property (nonatomic, assign) CGFloat edgeLineWidth;
    - 替换方案：QPolylineView
  3. 移除 @property (nonatomic, assign) CGFloat symbolGap;
    - 替换方案：QTexturePolylineView
  4. 移除 - (void)setSymbolImage:(UIImage )symbolImage andIdentifier:(NSString)key;
    - 替换方案：QTexturePolylineView
  5. 移除 - (NSDictionary*)symbolImage;
15. QTileOverlay;
  1. 移除 @property (nonatomic, assign) NSInteger minimumZ;
  2. 移除 @property (nonatomic, assign) NSInteger maximumZ;
  3. 移除 @property (nonatomic, assign) QMapRect boundingMapRect;
  4. 移除 - (BOOL)tileAtPathIsExpired:(QTileOverlayPath)path;
  5. 移除 - (void)loadTileAtPath:(QTileOverlayPath)path result:(void (^)(UIImage *tileImage, NSError *error))result;
16. QUserLocation;
  1. 移除 @property(readonly, nonatomic, getter=isUpdating) BOOL updating;
  2. 移除 @property( nonatomic, readonly) CLLocationCoordinate2D location;
  3. 移除 @property (nonatomic, assign) QMapRect boundingMapRect;
  4. 移除 @property(nonatomic, readonly) NSString *title;
  5. 移除 @property(nonatomic, readonly) NSString *subtitle;
17. QUserLocation;
  1. 移除 @property (nonatomic, getter=isHighlighted) BOOL highlighted;

#### 2017-04-10 TencentMapSDK_iOS_3D_v3.0.6.2

##### 修复

1. 修复 polyline 点过多时出现的问题;

#### 2016-12-23 TencentMapSDK_iOS_3D_v3.0.6

##### 新增

1. 全面支持 https;
2. PolyLine 绘制可添加描边和 texture;

#### 2016-09-23 TencentMapSDK_iOS_3D_v3.0.5

##### 新增

1. 增加修改比例尺位置的接口

##### 修复

1. 定位 icon 可以隐藏，用户可以通过添加 annotation 定制自己的定位 icon;
2. 删除地址解析及逆地址解析接口，用户可以通过调用检索 SDK 满足相应功能;
3. 删除与 apple 私有 API 重名方法;
4. 修复其他已知问题;

#### 2016-07-08 TencentMapSDK_iOS_3D_v3.0.4

##### 新增

1. 全面支持IPv6

##### 修复

1. 修正热力图颜色偏暗问题

#### 2016-05-12 TencentMapSDK_iOS_3D_v3.0.3

##### 发布

1. 支持地图显示、视角旋转
2. 支持3D楼块显示
3. 支持添加marker
4. 支持图形绘制
5. 支持实时交通
6. 支持热力图展示

### 1.57 合规说明

#### 腾讯地图SDK合规说明

尊敬的开发者：

感谢您选择使用腾讯地图SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为“**未明示收集使用个人信息的目的、方式和范围**”，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯地图SDK开发、运营您的App时，应当在使用腾讯地图SDK产品/服务前向App的最终用户披露腾讯地图SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯地图SDK的相关服务，具体合规要求参见[《腾讯地图地图SDK个人信息保护守则》](https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40)。

###### 详细说明

为帮助使用iOS地图SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《iOS地图SDK接入使用说明文档》（以下简称“文档”），便于您使用iOS 地图SDK 过程中符合相应的合规要求。请您在接入、使用iOS地图SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D](https://lbs.qq.com/mobile/iOSMapSDK/mapDownload/download3D)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅iOS参考示例：

| <!--CODEINLINE-->
第三方SDK名称：iOS地图SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：提供地图服务，帮助构建LBS应用程序

处理的个人信息类型：设备型号，网络类型，手机屏幕密度、尺寸，操作系统及版本，位置信息，IP地址，IDFV

实现SDK产品功能所需的权限：位置权限

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/a10a8634f237464da9a95f4f07e73e40

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/summary

处理方式（可选披露）：信息加密后通过HTTPS方案传输。

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introKey)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数 [[QMapServices sharedServices] setPrivacyAgreement:YES]  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/location)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introKey)查看详细操作指引。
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
6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入iOS 地图 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入iOS 地图 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当iOS 地图 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的iOS 地图 SDK升级到最新版本。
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

1. 确保已使用最新版本的腾讯位置服务SDK。
2. 您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3. 您务必告知App用户您的App使用了腾讯地图SDK服务，如在使用APP前以文字的方式告知用户为了使用地图导航、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯地图SDK服务。

## 2. iOS定位SDK

> 原文：https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoOverview
> 收录页面：12 篇（按官网左侧文档树顺序）

### 2.1 概述

- **定位SDK场景示例中心上新！可访问：[https://mapapi.qq.com/web/lbsComponents/v/index-v2-standalone.html](https://mapapi.qq.com/web/lbsComponents/v/index-v2-standalone.html)**

腾讯地图定位 SDK 是为 iOS 应用提供的轻量级定位服务接口，不依赖地图显示，方便开发者在无地图界面的场景中集成定位功能。

支持单次定位、连续定位和逆地理编码（坐标转地址描述），并提供步骑行惯导能力。

SDK名称：腾讯地图定位 SDK

开发者：深圳市腾讯计算机系统有限公司

版本：4.3.3

主要功能：单次定位、连续定位、逆地理编码、步骑行惯导等

个人信息处理规则：[https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)

使用说明：[https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse)

参考手册：[https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)

合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide)

---

#### 产品优势

##### 性能稳定可靠

- **日请求次数**：1800 亿+
- **服务可靠性**：99.99%
- **定位成功率**：99.2%

##### 步骑行惯导

在 GPS 定位的基础上，融合加速度计、陀螺仪等传感器信号进行位置推导。

专为步行和骑行场景优化，提供更平滑、更连续的定位轨迹。

#### 主要功能

| 功能 | 说明 |
| --- | --- |
| **连续定位** | 持续获取位置更新，适用于轨迹记录、实时导航等场景 |
| **单次定位** | 快速获取一次当前位置后自动停止，适用于签到、搜索等轻量场景 |
| **逆地理编码** | 将经纬度坐标转换为详细地址描述，包含行政区划、POI 等信息 |
| **地理围栏** | 支持圆形、多边形和行政区划区域围栏，进出/停留事件自动通知 |
| **步骑行惯导** | 在 GPS 定位基础上融合传感器信号，提升步行和骑行场景的定位连续性与平滑度 |

#### 适用场景

- **出行打车**：精准定位上车点和目的地，优化司乘匹配效率
- **外卖配送**：实时追踪骑手位置，为用户提供配送进度展示
- **运动健身**：记录跑步、骑行轨迹，结合惯导能力提供平滑运动路线
- **社交应用**：实现"附近的人"、实时位置分享等 LBS 社交功能
- **物流追踪**：货物运输全程位置监控

#### 文档适用对象

本文档适合具有一定 iOS 开发经验并了解 Objective-C 的开发者。建议开发者对地图产品和 LBS 服务有基本了解。

#### 兼容性

支持 iOS 8.0 及以上版本。

#### 相关资源

- [工程配置](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/iosQSdk)
- [合规指南](https://lbs.qq.com/complianceGuides/guides/sdkGuides/positionSdkComplianceGuide)
- [个人信息处理规则](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)

### 2.2 工程配置

**1、定位权限申请**

（1） 需要在https://lbs.qq.com/dev/console/key/add上面申请一个apiKey，对应在TencentLBSLocationManager的apiKey属性上设置才可以使用。

（2） 需要在info.plist中追加 NSLocationWhenInUseUsageDescription 或NSLocationAlwaysUsageDescription 字段，以申请定位权限。

![](http://p.qpic.cn/lbsconsole/0/f48ee5aa94bd2cff16728f4c0da4d40e/0)

（3） allowsBackgroundLocationUpdates表示是否允许后台定位。默认为 NO。只在iOS 9.0 及以后起作用。设置为 YES 的时候必须保证 Background Modes 中的 Location updates 处于选中状态，否则会抛出异常。注意，如果不设置为YES，不需要申请该权限，否则会审核不通过!

![](http://p.qpic.cn/lbsconsole/0/5f80b8a6cca85035863b22e55c21b660/0)

**2、引入定位包**

将库文件 TencentLBS.framework 拷贝到您的APP的工程目录下,在Xcode的Target中选择 “Build Phases”->“Link Binary With Libraries”->“Add”->“Add Other…”-> 选择 TencentLBS.framework 目录并添加。

**3、引入系统库文件**

仿照上面的操作 ("Add"的时候直接在列表中查找选择 )添加系统库libz.1.2.5.tbd 在 Build Setting - Linking - Other Linker Flags 里 添加 -lstdc++.6.0.9, -lsqlite3(注意：在 Xcode9 以上，不再需要这两个库) 。

![](http://p.qpic.cn/lbsconsole/0/8e497617a7dc8160ae7c4f00515c33b6/0)

![](http://p.qpic.cn/lbsconsole/0/ecf59f4da5e38f275500c81435f32d17/0)

**4、添加 Access Wi-Fi Information 能力（可选）**

定位 SDK 内部会启用连接 WiFi 辅助定位：

在 iOS 12 及以后的系统中，开启 Access Wi-Fi Information 能力，则启用连接 WiFi 辅助定位； 关闭 Access Wi-Fi Information 能力， 则关闭连接 WiFi 辅助定位。

![](https://p.qpic.cn/lbsconsole/0/c193d443b12c1405841822ad451e4a57/0)

### 2.3 快速接入

本文档帮助您在完成工程配置后，用最少的代码快速跑通定位功能。

> 如果尚未完成 Key 申请、CocoaPods 依赖、权限配置等工程准备工作，请先参考 [工程配置](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse)。

---

#### 隐私合规（必须）

在调用 SDK 任何接口前，**必须**先完成隐私合规设置，否则初始化返回 `nil`：

```objectivec
[TencentLBSLocationManager setUserAgreePrivacy:YES];
```

详见 [隐私合规接口](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/agreePrivacy)。

#### 连续定位

```objectivec
// 1. 初始化定位管理器
self.locationManager = [[TencentLBSLocationManager alloc] init];
[self.locationManager setDelegate:self];
[self.locationManager setApiKey:@"您申请的Key"];
[self.locationManager setDeviceId:[[NSUUID UUID] UUIDString]];

// 2. 配置定位参数
[self.locationManager setPausesLocationUpdatesAutomatically:NO];
[self.locationManager setRequestLevel:TencentLBSRequestLevelName];

// 3. 请求定位权限
CLAuthorizationStatus status = [CLLocationManager authorizationStatus];
if (status == kCLAuthorizationStatusNotDetermined) {
    [self.locationManager requestWhenInUseAuthorization];
}

// 4. 启动连续定位
[self.locationManager startUpdatingLocation];

// 5. 停止连续定位（不再需要时务必调用）
[self.locationManager stopUpdatingLocation];
```

代理回调：

```objectivec
- (void)tencentLBSLocationManager:(TencentLBSLocationManager *)manager
                didUpdateLocation:(TencentLBSLocation *)location {
    NSLog(@"纬度: %f, 经度: %f",
          location.location.coordinate.latitude,
          location.location.coordinate.longitude);
    NSLog(@"名称: %@, 地址: %@", location.name, location.address);
}

- (void)tencentLBSLocationManager:(TencentLBSLocationManager *)manager
               didFailWithError:(NSError *)error {
    NSLog(@"定位失败: %@", error.localizedDescription);
}
```

#### 单次定位

```objectivec
[self.locationManager requestLocationWithCompletionBlock:
    ^(TencentLBSLocation *location, NSError *error) {
        if (error) {
            NSLog(@"定位失败: %@", error.localizedDescription);
            return;
        }
        NSLog(@"纬度: %f, 经度: %f",
              location.location.coordinate.latitude,
              location.location.coordinate.longitude);
        NSLog(@"名称: %@, 地址: %@", location.name, location.address);
    }];
// 单次定位完成后自动停止，无需手动调用停止方法
```

#### 请求级别说明

通过 `requestLevel` 属性设置逆地理信息的详细程度，级别越高返回信息越详细。

详见 [RequestLevel 说明](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoRequestLevel)。

#### 下一步

- [连续定位](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/continuous-location)
- [单次定位](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/single-location)
- [步骑行惯导](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/drSupport)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/iosQSdk)

### 2.4 隐私合规接口

自 iOS 定位 SDK **v3.23.1** 起，为加强终端用户个人信息保护，SDK 新增了隐私合规接口。

该版本与此前版本不兼容，开发者在升级后**必须**完成隐私合规接口的调用，否则 `TencentLBSLocationManager` 初始化返回 `nil`，定位功能将无法使用。

---

#### 接口说明

```objectivec
/**
 * 设置用户是否同意隐私协议政策
 *
 * @param isAgree 用户是否同意隐私政策，传入 YES 后方可正常使用定位功能
 */
+ (void)setUserAgreePrivacy:(BOOL)isAgree;
```

#### 调用要求

- **调用时机**：必须在构造 `TencentLBSLocationManager` 实例及调用任何定位接口**之前**完成设置。
- **前置条件**：应用需先向用户展示隐私政策，在用户明确同意后再调用该接口。
- **未调用的后果**：若未调用或传入 `NO`，`TencentLBSLocationManager` 初始化返回 `nil`，所有定位功能不可用。

#### 示例代码

```objectivec
// 用户同意隐私政策后调用
[TencentLBSLocationManager setUserAgreePrivacy:YES];

// 之后方可正常初始化和使用定位功能
self.locationManager = [[TencentLBSLocationManager alloc] init];
```

#### 相关资源

- [合规说明](https://lbs.qq.com/mobile/iosLocationSDK/iosLBSInfo)
- [个人信息处理规则](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)

### 2.5 连续定位

连续定位通过 `startUpdatingLocation` 启动，SDK 将持续回调定位结果，直到调用 `stopUpdatingLocation` 停止。

> 必须在初始化前调用 `[TencentLBSLocationManager setUserAgreePrivacy:YES]`，否则初始化返回 `nil`。

---

#### 开发步骤

##### 1. 初始化 TencentLBSLocationManager

```objectivec
self.locationManager = [[TencentLBSLocationManager alloc] init];
self.locationManager.delegate = self;
self.locationManager.apiKey = @"您申请的Key";
[self.locationManager setDeviceId:[[NSUUID UUID] UUIDString]];
```

##### 2. 配置定位参数

```objectivec
// 定位精度
self.locationManager.desiredAccuracy = kCLLocationAccuracyBest;

// 最小更新距离（米），设为 kCLDistanceFilterNone 则任何移动都回调
self.locationManager.distanceFilter = kCLDistanceFilterNone;

// 逆地理信息请求级别
self.locationManager.requestLevel = TencentLBSRequestLevelAdminName;

// 回调间隔（毫秒），0 表示有结果就回调
self.locationManager.locationCallbackInterval = 1000;

// POI 更新间隔（秒）
self.locationManager.poiUpdateInterval = 10;

// 是否允许系统自动暂停定位（省电，但可能中断定位）
self.locationManager.pausesLocationUpdatesAutomatically = NO;
```

##### 3. 请求定位权限

```objectivec
CLAuthorizationStatus status = [CLLocationManager authorizationStatus];
if (status == kCLAuthorizationStatusNotDetermined) {
    [self.locationManager requestWhenInUseAuthorization];
}
```

##### 4. 启动连续定位

```objectivec
[self.locationManager startUpdatingLocation];
```

##### 5. 实现代理回调

```objectivec
// 定位成功
- (void)tencentLBSLocationManager:(TencentLBSLocationManager *)manager
                didUpdateLocation:(TencentLBSLocation *)location {
    CLLocationCoordinate2D coordinate = location.location.coordinate;
    NSLog(@"纬度: %f, 经度: %f", coordinate.latitude, coordinate.longitude);
    NSLog(@"精度: %f 米", location.location.horizontalAccuracy);
    NSLog(@"名称: %@", location.name);
    NSLog(@"地址: %@", location.address);
    NSLog(@"城市: %@", location.city);
    NSLog(@"区县: %@", location.district);
}

// 定位失败
- (void)tencentLBSLocationManager:(TencentLBSLocationManager *)manager
               didFailWithError:(NSError *)error {
    NSLog(@"定位失败: %@", error.localizedDescription);
}
```

##### 6. 停止连续定位

```objectivec
[self.locationManager stopUpdatingLocation];
```

#### 配置参数说明

通过 `TencentLBSLocationManager` 的属性设置：

```objectivec
self.locationManager.desiredAccuracy = kCLLocationAccuracyBest;
self.locationManager.distanceFilter = 10;
self.locationManager.requestLevel = TencentLBSRequestLevelAdminName;
self.locationManager.locationCallbackInterval = 1000;
```

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| desiredAccuracy | CLLocationAccuracy | kCLLocationAccuracyBest | 定位精度 |
| distanceFilter | CLLocationDistance | kCLDistanceFilterNone | 最小更新距离（米） |
| requestLevel | TencentLBSRequestLevel | TencentLBSRequestLevelGeo | 逆地理信息请求级别 |
| locationCallbackInterval | uint64_t | 0 | 回调间隔（毫秒），0 表示有结果即回调 |
| poiUpdateInterval | NSInteger | 10 | POI 更新间隔（秒） |
| pausesLocationUpdatesAutomatically | BOOL | YES | 是否允许系统自动暂停定位 |
| coordinateType | TencentLBSLocationCoordinateType | GCJ02 | 坐标类型，一次定位过程中只允许设置一次 |

完整属性列表详见 [API 参考手册 — TencentLBSLocationManager](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/Classes/TencentLBSLocationManager.html)。

#### 请求级别说明

通过 `requestLevel` 属性设置，控制逆地理信息的详细程度：

```objectivec
self.locationManager.requestLevel = TencentLBSRequestLevelAdminName;
```

详见 [RequestLevel 说明](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoRequestLevel)。

#### 定位结果字段

通过代理回调中的 `TencentLBSLocation` 对象获取：

```objectivec
- (void)tencentLBSLocationManager:(TencentLBSLocationManager *)manager
                didUpdateLocation:(TencentLBSLocation *)location {
    double lat = location.location.coordinate.latitude;
    NSString *city = location.city;
    NSArray *pois = location.poiList;
}
```

| 属性 | 类型 | 说明 | 返回条件 |
| --- | --- | --- | --- |
| location | CLLocation | 经纬度、海拔、精度、速度、方向等 | 始终返回 |
| name | NSString | 位置名称 | Name 及以上级别 |
| address | NSString | 详细地址 | Name 及以上级别 |
| nation | NSString | 国家 | AdminName 及以上级别 |
| province | NSString | 省份 | AdminName 及以上级别 |
| city | NSString | 城市 | AdminName 及以上级别 |
| district | NSString | 区县 | AdminName 及以上级别 |
| town | NSString | 乡镇 | AdminName 及以上级别 |
| street | NSString | 街道 | AdminName 及以上级别 |
| street_no | NSString | 街道编码 | AdminName 及以上级别 |
| code | NSString | 城市编码 | AdminName 及以上级别 |
| poiList | NSArray | 周边 POI 列表 | Poi 级别 |

完整字段详见 [API 参考手册 — TencentLBSLocation](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/Classes/TencentLBSLocation.html)。

#### 定位来源

通过 `TencentLBSLocation` 的 `locationProvider` 属性获取：

```objectivec
TencentLBSLocationProvider provider = location.locationProvider;
```

| 常量 | 值 | 说明 |
| --- | --- | --- |
| TencentLBSLocationProviderUnkown | -1 | 未知来源 |
| TencentLBSLocationProviderGPS | 0 | 手机 GPS |
| TencentLBSLocationProviderNetWork | 1 | 手机网络定位 |
| TencentLBSLocationProviderSimulated | 2 | 模拟定位 |
| TencentLBSLocationProviderAccessoryGPS | 3 | 外设 GPS |
| TencentLBSLocationProviderAccessoryNetwork | 4 | 外设网络定位 |

#### 注意事项

- `coordinateType` 在一次定位过程中只允许设置一次，不可重复修改。
- 不再需要定位时务必调用 `stopUpdatingLocation`，避免持续耗电。
- 导航等高频场景建议将 `pausesLocationUpdatesAutomatically` 设为 `NO`，防止系统自动暂停。

#### 相关链接

- [单次定位](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/single-location)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/iosQSdk)

### 2.6 单次定位

单次定位通过 `requestLocationWithCompletionBlock:` 发起，获取一次定位结果后自动停止，无需手动调用停止方法。

> 必须在初始化前调用 `[TencentLBSLocationManager setUserAgreePrivacy:YES]`，否则初始化返回 `nil`。

---

#### 开发步骤

##### 1. 初始化 TencentLBSLocationManager

```objectivec
self.locationManager = [[TencentLBSLocationManager alloc] init];
self.locationManager.delegate = self;
self.locationManager.apiKey = @"您申请的Key";
[self.locationManager setDeviceId:[[NSUUID UUID] UUIDString]];
```

##### 2. 请求定位权限

```objectivec
CLAuthorizationStatus status = [CLLocationManager authorizationStatus];
if (status == kCLAuthorizationStatusNotDetermined) {
    [self.locationManager requestWhenInUseAuthorization];
}
```

##### 3. 发起单次定位

**方式一：使用默认配置（超时 10 秒）**

```objectivec
[self.locationManager requestLocationWithCompletionBlock:
    ^(TencentLBSLocation *location, NSError *error) {
        if (error) {
            NSLog(@"定位失败: %@", error.localizedDescription);
            return;
        }
        CLLocationCoordinate2D coord = location.location.coordinate;
        NSLog(@"纬度: %f, 经度: %f", coord.latitude, coord.longitude);
        NSLog(@"名称: %@", location.name);
        NSLog(@"地址: %@", location.address);
    }];
```

**方式二：自定义请求级别和超时时间**

```objectivec
[self.locationManager
    requestLocationWithRequestLevel:TencentLBSRequestLevelAdminName
    locationTimeout:5
    completionBlock:^(TencentLBSLocation *location, NSError *error) {
        if (error) {
            NSLog(@"定位失败: %@", error.localizedDescription);
            return;
        }
        NSLog(@"城市: %@", location.city);
        NSLog(@"区县: %@", location.district);
    }];
```

##### 4. 取消单次定位（可选）

如果在回调返回前需要取消请求：

```objectivec
[self.locationManager cancelRequestLocation];
```

#### 接口说明

| 方法 | 说明 |
| --- | --- |
| requestLocationWithCompletionBlock: | 单次定位，使用默认配置，超时 10 秒 |
| requestLocationWithRequestLevel:locationTimeout:completionBlock: | 单次定位，自定义请求级别和超时时间 |
| cancelRequestLocation | 取消当前单次定位请求 |

#### 请求级别说明

通过方式二的 `requestLevel` 参数设置：

```objectivec
[self.locationManager
    requestLocationWithRequestLevel:TencentLBSRequestLevelAdminName
    locationTimeout:5
    completionBlock:completionBlock];
```

详见 [RequestLevel 说明](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoRequestLevel)。

#### 注意事项

- 单次定位**不能连续调用**，必须等待上一次回调返回后才能发起下一次请求。
- 单次定位完成后自动停止，**无需手动调用停止方法**。
- `coordinateType` 在一次定位过程中只允许设置一次。

#### 相关链接

- [连续定位](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/continuous-location)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/iosQSdk)

### 2.7 地理围栏

地理围栏通过划定区域范围，当设备进入、离开或在区域内停留达到设定时长时，通过代理回调通知应用。支持**圆形区域**、**多边形区域**和**行政区划区域**三种围栏类型。

> 自定位 SDK **v4.3.1** 起支持地理围栏功能。

---

#### 开发步骤

##### 1. 创建地理围栏管理器

`TencentLBSGeofenceManager` 负责围栏的创建、监控和事件分发，建议作为属性持有，避免在方法内临时创建。

```objectivec
#import <TencentLBS/TencentLBS.h>

@interface MyViewController () <TencentLBSGeofenceManagerDelegate>
@property (nonatomic, strong) TencentLBSGeofenceManager *geofenceManager;
@end

self.geofenceManager = [[TencentLBSGeofenceManager alloc] init];
self.geofenceManager.delegate = self;

// 设置围栏坐标系，必须在添加围栏之前设置
self.geofenceManager.coordinateType = TencentLBSLocationCoordinateTypeGCJ02;
```

##### 2. 创建地理围栏

###### 圆形围栏

指定中心点坐标、半径和唯一标识符：

```objectivec
TencentLBSGeofenceCircleRegion *circleRegion =
    [[TencentLBSGeofenceCircleRegion alloc] initWithCenter:CLLocationCoordinate2DMake(39.984154, 116.307490)
                                                    radius:500
                                                identifier:@"office"];
circleRegion.activeAction = TencentLBSGeofenceActiveActionEnter
                          | TencentLBSGeofenceActiveActionExit;
[self.geofenceManager addGeofenceRegion:circleRegion];
```

###### 多边形围栏

由不少于 3 个顶点坐标定义，适用于不规则区域：

```objectivec
NSArray<NSValue *> *coords = @[
    [NSValue valueWithMKCoordinate:CLLocationCoordinate2DMake(39.990, 116.300)],
    [NSValue valueWithMKCoordinate:CLLocationCoordinate2DMake(39.990, 116.310)],
    [NSValue valueWithMKCoordinate:CLLocationCoordinate2DMake(39.980, 116.310)],
    [NSValue valueWithMKCoordinate:CLLocationCoordinate2DMake(39.980, 116.300)],
];

TencentLBSGeofencePolygonRegion *polygonRegion =
    [[TencentLBSGeofencePolygonRegion alloc] initWithCoordinates:coords
                                                      identifier:@"park"];
polygonRegion.activeAction = TencentLBSGeofenceActiveActionEnter
                           | TencentLBSGeofenceActiveActionExit;
[self.geofenceManager addGeofenceRegion:polygonRegion];
```

###### 行政区划围栏

通过 `addDistrictGeofenceWithKeyword:identifier:` 添加，`keyword` 支持行政区划名称或 adcode：

```objectivec
// 按 adcode 精确匹配
[self.geofenceManager addDistrictGeofenceWithKeyword:@"110108"
                                          identifier:@"haidian"];

// 按名称匹配（同名行政区划会全部添加）
[self.geofenceManager addDistrictGeofenceWithKeyword:@"朝阳区"
                                          identifier:@"chaoyang"];
```

> 行政区划围栏边界数据通过网络**异步获取**，创建结果需通过代理回调 `didCreateDistrictRegion:forKeyword:error:` 接收，详见下方"实现代理回调"步骤。围栏级别属性（如 `activeAction`、`stayedDuration`）需在创建成功后的回调中设置。

##### 3. 启动围栏监控

所有围栏添加完成后，调用 `startMonitoring` 开始监控：

```objectivec
[self.geofenceManager startMonitoring];
```

##### 4. 实现代理回调

通过 `TencentLBSGeofenceManagerDelegate` 接收围栏事件，回调均在**主线程**触发：

```objectivec
#pragma mark - TencentLBSGeofenceManagerDelegate

// 进入围栏
- (void)tencentLBSGeofenceManager:(TencentLBSGeofenceManager *)manager
                   didEnterRegion:(TencentLBSGeofenceRegion *)region {
    NSLog(@"进入围栏: %@", region.identifier);
}

// 离开围栏
- (void)tencentLBSGeofenceManager:(TencentLBSGeofenceManager *)manager
                    didExitRegion:(TencentLBSGeofenceRegion *)region {
    NSLog(@"离开围栏: %@", region.identifier);
}

// 停留触发（需要设置 activeAction 包含 Stayed）
- (void)tencentLBSGeofenceManager:(TencentLBSGeofenceManager *)manager
                  didStayInRegion:(TencentLBSGeofenceRegion *)region
                      forDuration:(NSTimeInterval)duration {
    NSLog(@"停留 %.0f 秒: %@", duration, region.identifier);
}

// 行政区划围栏创建结果
- (void)tencentLBSGeofenceManager:(TencentLBSGeofenceManager *)manager
          didCreateDistrictRegion:(nullable TencentLBSGeofenceDistrictRegion *)region
                       forKeyword:(NSString *)keyword
                            error:(nullable NSError *)error {
    if (error) {
        NSLog(@"行政区划围栏创建失败 (%@): %@", keyword, error.localizedDescription);
        return;
    }
    region.activeAction = TencentLBSGeofenceActiveActionEnter
                        | TencentLBSGeofenceActiveActionExit;
    NSLog(@"行政区划围栏创建成功: %@ (adcode: %@)", region.districtName, region.adcode);
}

// 错误回调
- (void)tencentLBSGeofenceManager:(TencentLBSGeofenceManager *)manager
                 didFailWithError:(NSError *)error
                        forRegion:(nullable TencentLBSGeofenceRegion *)region {
    NSLog(@"围栏错误: %@ (region: %@)", error.localizedDescription, region.identifier);
}
```

##### 5. 移除地理围栏

```objectivec
// 按 identifier 移除
[self.geofenceManager removeGeofenceWithIdentifier:@"office"];

// 按围栏对象移除
[self.geofenceManager removeGeofenceRegion:circleRegion];

// 移除全部围栏
[self.geofenceManager removeAllGeofences];
```

##### 6. 停止监控

不再使用围栏时调用 `stopMonitoring` 释放资源：

```objectivec
[self.geofenceManager stopMonitoring];
```

#### 触发事件类型

通过围栏的 `activeAction` 属性指定需要触发的事件，支持位掩码组合：

| 常量 | 值 | 说明 |
| --- | --- | --- |
| `TencentLBSGeofenceActiveActionNone` | 0 | 不触发 |
| `TencentLBSGeofenceActiveActionEnter` | 1 &lt;&lt; 0 | 进入围栏（默认） |
| `TencentLBSGeofenceActiveActionExit` | 1 &lt;&lt; 1 | 离开围栏 |
| `TencentLBSGeofenceActiveActionStayed` | 1 &lt;&lt; 2 | 在围栏内停留达到阈值 |

停留事件默认阈值为 600 秒，可通过围栏的 `stayedDuration` 属性修改（最小 60 秒）。每次进入围栏仅触发一次停留回调，离开后重新进入会重置。

#### 错误码

错误信息通过 `didFailWithError:forRegion:` 或行政区划创建回调返回，错误域为 `TencentLBSGeofenceErrorDomain`。

| 错误码 | 名称 | 说明 |
| --- | --- | --- |
| 0 | `Unknown` | 未知错误 |
| 1 | `InvalidParameter` | 参数无效（坐标不合法、半径 ≤ 0 等） |
| 2 | `LocationNotAvailable` | 定位不可用 |
| 3 | `Denied` | 定位权限被拒绝 |
| 4 | `Duplicate` | 围栏标识符重复 |
| 5 | `NetworkFailed` | 网络请求失败（行政区划围栏） |
| 6 | `DistrictNotFound` | 未找到匹配的行政区划 |
| 7 | `DistrictDataInvalid` | 行政区划边界数据无效 |

#### 后台监控

如需在 App 进入后台时继续监控围栏，需完成以下配置：

1. `Info.plist` 添加 `NSLocationAlwaysAndWhenInUseUsageDescription` 权限描述，并向用户申请 **Always** 定位授权。
2. Xcode 的 **Signing & Capabilities → Background Modes** 勾选 **Location updates**。
3. 开启管理器的后台定位开关：

```objectivec
self.geofenceManager.allowsBackgroundLocationUpdates = YES;
```

#### 注意事项

- 使用围栏前请确保已申请定位权限，并在 `Info.plist` 配置对应权限描述。
- 围栏的 `identifier` 必须唯一，重复添加会触发 `Duplicate` 错误。
- 坐标系 `coordinateType` 需在添加围栏前设置，传入坐标必须与其一致。
- 行政区划围栏需要网络请求，创建结果通过代理回调异步通知。
- 当按中文名称添加行政区划围栏且匹配到多个同名区划时（如"朝阳区"会匹配北京与长春），SDK 会为每个结果创建独立围栏，实际 `identifier` 会自动追加 `_序号` 后缀；使用原始 `identifier` 调用 `removeGeofenceWithIdentifier:` 可一次性移除全部派生围栏。
- 围栏数量建议不超过 1000 个，过多会增加 CPU 开销和功耗。
- 自适应距离过滤器默认开启（`adaptiveDistanceFilterEnabled`），会根据设备到最近围栏的距离自动调整定位频率以平衡精度与功耗，此时手动设置的 `distanceFilter` 不生效。

#### 相关链接

- [连续定位](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/continuous-location)
- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/iosQSdk)

### 2.8 步骑行惯导

步骑行惯导是在 GPS 定位的基础上融合传感器信号进行位置推导，专为步行和骑行场景优化。

该功能需要同时满足两个条件：**具备 GPS 信号**且**系统传感器模块可用**。

---

#### 开发步骤

##### 1. 获取 TencentLBSLocationManager 实例

该类未实现单例模式，建议创建一次后全局使用，避免反复创建。

```objectivec
_locationManager = [[TencentLBSLocationManager alloc] init];
```

##### 2. 开启惯导引擎

先通过 `isSupport` 判断设备是否支持，再启动对应模式（步行或骑行）：

```objectivec
if ([_locationManager isSupport]) {
    TencentLBSDRStartCode result = [_locationManager startDrEngine:TencentLBSDRStartMotionTypeWalk];
    if (result == TencentLBSDRStartCodeSuccess) {
        // 启动成功
    }
}
```

DR 类型常量：

| 常量 | 说明 |
| --- | --- |
| TencentLBSDRStartMotionTypeWalk | 步行惯导 |
| TencentLBSDRStartMotionTypeBike | 骑行惯导 |

##### 3. 获取惯导结果

与连续定位/单次定位的回调方式不同，惯导结果需要开发者**主动调用 API 获取**：

```objectivec
TencentLBSLocation *drLocation = [_locationManager getPosition];
if (drLocation) {
    double latitude = drLocation.location.coordinate.latitude;
    double longitude = drLocation.location.coordinate.longitude;
    float accuracy = drLocation.location.horizontalAccuracy;
}
```

> 建议按 1Hz（每秒一次）频率轮询调用 `getPosition` 获取最新位置。

##### 4. 停止惯导引擎

不再使用时及时停止，释放资源。

> 内部有极短延迟，停止后立即调用 `startDrEngine:` 可能导致启动失败。

```objectivec
[_locationManager terminateDrEngine];
```

#### 注意事项

- `isSupport` 可以判断当前设备是否支持惯导能力，并不代表启动惯导后获得的结果一定是由惯导而来。例如当前处于室内，大概率只能获取网络定位结果，这时虽然判断设备支持惯导能力，也能拿到惯导结果，但实际上等价于普通网络定位结果。
- DR 支持类型为步行**或**骑行，同一时刻只能开启一种模式，如果要切换，需要停止后再重新 `startDrEngine`。
- 步骑惯导要求高精定位权限，请确保当前定位权限为"使用期间"或"始终允许"。
- 步骑惯导的结果需要开发者主动通过 API 获取，获取频率由开发者来定，建议 1 赫兹。
- 步骑惯导和连续定位可同时开启，满足外部获取地址等信息。
- 具体使用实践可以参考官网 [Demo](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoDownload)。

#### 相关链接

- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)

### 2.9 辅助功能

辅助功能提供了开发者常用的实用方法，通过 `TencentLBSLocationUtils` 工具类对外暴露。

---

#### 方法列表

##### 计算两点之间距离

支持三种方式：传入 `CLLocationCoordinate2D`、`CLLocation` 或 `TencentLBSLocation` 对象。

```objectivec
// 方式一：两个坐标点
+ (double)distanceBetweenTwoCoordinate2D:(const CLLocationCoordinate2D *)coordinate
                           coordinateTwo:(const CLLocationCoordinate2D *)coordinate2;

// 方式二：两个 CLLocation
+ (double)distanceBetweenTwoCLLocations:(const CLLocation *)location
                            locationTwo:(const CLLocation *)location2;

// 方式三：两个 TencentLBSLocation
+ (double)distanceBetweenTwoTencentLBSLocations:(const TencentLBSLocation *)location
                                    locationTwo:(const TencentLBSLocation *)location2;
```

返回值为两点之间的距离，单位为**米**。

##### WGS84 转 GCJ02 坐标

```objectivec
+ (CLLocationCoordinate2D)WGS84TOGCJ02:(CLLocationCoordinate2D)coordinate;
```

将 WGS84（GPS 原始坐标）转换为 GCJ02（火星坐标），与腾讯地图坐标系一致。

#### 使用示例

```objectivec
#import <TencentLBS/TencentLBSLocationUtils.h>

// 距离计算方式一：两个 CLLocationCoordinate2D
CLLocationCoordinate2D coordA = CLLocationCoordinate2DMake(39.984154, 116.307490);
CLLocationCoordinate2D coordB = CLLocationCoordinate2DMake(39.990000, 116.310000);
double dist1 = [TencentLBSLocationUtils distanceBetweenTwoCoordinate2D:&coordA
                                                         coordinateTwo:&coordB];

// 距离计算方式二：两个 CLLocation
double dist2 = [TencentLBSLocationUtils distanceBetweenTwoCLLocations:locationA.location
                                                          locationTwo:locationB.location];

// 距离计算方式三：两个 TencentLBSLocation
double dist3 = [TencentLBSLocationUtils distanceBetweenTwoTencentLBSLocations:locationA
                                                                  locationTwo:locationB];

// 坐标转换
CLLocationCoordinate2D wgs84 = CLLocationCoordinate2DMake(39.984154, 116.307490);
CLLocationCoordinate2D gcj02 = [TencentLBSLocationUtils WGS84TOGCJ02:wgs84];
NSLog(@"GCJ02: %f, %f", gcj02.latitude, gcj02.longitude);
```

#### 相关链接

- [API 参考手册](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/index.html)
- [常见问题](https://lbs.qq.com/faq/positionSdkFaq/iosQSdk)

### 2.10 适配文档

---

#### iOS 模糊定位适配

定位的权限和定位精确度权限对该单一应用所有的 `LocationManager` 实例都适用。即只要有一个实例获得了权限，其他实例都获得。

#### 被动监听权限变化

权限的变更会通过代理回调进行通知：

```objectivec
- (void)tencentLBSDidChangeAuthorization:(TencentLBSLocationManager *)manager
```

通过 manager 的属性来确定当前应用的定位权限和精度权限：

```objectivec
CLAuthorizationStatus authorizationstatus = manager.authorizationStatus;
TencentLBSAccuracyAuthorization accAuthor = manager.accuracyAuthorization;
```

#### 主动检查精确度权限

使用类方法直接判断当前应用的定位精度权限，业务方可根据相应的值做出不同的操作：

```objectivec
TencentLBSAccuracyAuthorization accAuthor = [TencentLBSLocationManager accuracyAuthorization];
```

#### 申请暂时精确定位权限

`TencentLBSLocationManager` 提供了两个申请暂时完全定位精度的权限接口。

**接口一（带 Completion 回调）：**

```objectivec
/**
 * 当前属于模糊定位状态时，通过该接口请求暂时的完全定位精度的权限
 * @param purposeKey 需要在 info.plist 中配置 NSLocationTemporaryUsageDescriptionDictionary
 *        key 值和对应的申请该权限的描述理由
 * @param completion 用户选择后的反馈，如果用户授予该权限，block 中的参数为 nil，
 *        如果未授予，参数将为 PurposeKey 对应的 key 的描述
 */
- (void)requestTemporaryFullAccuracyAuthorizationWithPurposeKey:(NSString *)purposeKey
                                                     completion:(void (^)(NSError *))completion;
```

**接口二（无 Completion 回调）：**

```objectivec
/**
 * 当前属于模糊定位状态时，通过该接口请求暂时的完全定位精度的权限
 * @param purposeKey 需要在 info.plist 中配置 NSLocationTemporaryUsageDescriptionDictionary
 *        的 key 值和对应的申请该权限的描述理由
 */
- (void)requestTemporaryFullAccuracyAuthorizationWithPurposeKey:(NSString *)purposeKey;
```

> 用户同意后，精准定位权限持续时间为 App 存活期间。App 被挂起或进程被杀死后，需要重新申请。

> 若用户未同意精准定位权限，仍保持模糊定位时，系统定位精度和回调频率受限，蓝牙扫描回调停止，回调频率大概 1 小时 4 次，精度比基站定位更大。

#### 配置默认模糊定位权限

如果应用默认不使用精确定位，可在 `Info.plist` 中配置：

- **字段**：`NSLocationDefaultAccuracyReduced`
- **类型**：Boolean，设为 `true`

配置后，申请定位权限的小地图左上角没有精确开关，默认关闭。

但如果 `Info.plist` 中配置了 `NSLocationTemporaryUsageDescriptionDictionary`，仍可通过上述接口申请临时的精确定位权限。

### 2.11 下载

#### 资源下载

- [TencentLBS_4.3.3.zip](https://mapapi.qq.com/sdk/locationSDK/iOS/TencentLBS_4.3.3.zip)

#### 2026-11-19

**v4.3.3版本发布。**

**新增:**

1. startDrEngine: 新增返回码 -7：iOS 27.2 及以上运动数据被系统限制时返回，需要 App 处理或引导。
2. authorizationStatus、accuracyAuthorization 逻辑优化。
3. pod 集成方式由原来使用 framework 改为使用 xcframework。

#### 2026-09-10

**v4.3.2版本发布。**

**新增:**

1. 修复已知问题。

#### 2026-04-17

**v4.3.1版本发布。**

**新增:**

1. 修复已知问题。
2. 新增地理围栏功能。

#### 2025-11-11

**v4.3.0版本发布。**

**新增:**

1. 修复已知问题。

#### 2025-08-05

**v4.2.9版本发布。**

**新增:**

1. 修复已知问题。

#### 2025-06-24

**v4.2.8版本发布。**

**新增:**

1. 修复已知问题。

#### 2025-05-06

**v4.2.7版本发布。**

**新增:**

1. 修复已知问题。

#### 2025-04-03

**v4.2.6版本发布。**

**新增:**

1. 修复已知问题。

#### 2025-03-13

**v4.2.5版本发布。**

**新增:**

1. 修复已知问题。

#### 2025-02-24

**v4.2.4版本发布。**

**新增:**

1. 修复已知问题。
2. 添加 XCFramework 支持, 新增对 Apple silicon Mac 中模拟器的支持。

#### 2024-11-06

**v4.2.3版本发布。**

**新增：**

1. 修复已知问题。

#### 2023-11-03

**v4.2.0版本发布。**

**新增：**

1. 连续定位时增加定时回调定位点的功能
2. TencentLBSLocation新增定位来源的区分

#### 2022-12-01

**v4.1.1版本发布。**

**新增：**

1. 增加定位反作弊识别功能
2. 隐私合规问题修复
3. TencentLBSLocationManager增加setDeviceId接口，允许外部传入自己业务的id给定位SDK

#### 2022-10-19

**v4.0.3版本发布。**

**新增：**

1. 修复在定位初始化时内部申请定位权限，导致在初始化时就弹框问题
2. 优化单次定位的精度，在室内场景下定位更准确

#### 2022-05-18

**v4.0.2版本发布。**

**新增：**

1. 修复在定位初始化时获取系统精确度权限时偶现卡死问题
2. 优化在某些场景下的网络定位

#### 2022-05-10

**v4.0.1版本发布。**

**新增：**

1. 增加步骑行惯导的功能，具体使用方式见步骑行惯导页的说明。

#### 2022-04-08

**v3.23.1版本发布。**

**新增：**

1. 新增定位SDK隐私政策确认接口，使用定位功能前，需要先设置同意定位SDK的隐私政策，否则所有定位SDK相关功能不可用。具体使用说明见隐私合规接口。

#### 2022-01-24

**v3.22版本发布。**

**新增：**

1. iOS模糊定位适配。
2. 在TencentLBSLocationManager类中新增两个申请暂时的精确定位权限接口。

#### 2022-01-12

**v3.21版本发布。**

**修改：**

1. 根据隐私合规要求，去除idfa收集。

**新增：**

1. 在TencentLBSLocation中增加cityPhoneCode属性。

#### 2018-11-26

**v3.18版本发布。**

**修改：**

1. 优化国外定位。
2. 修复已知问题，提高稳定性。

#### 2018-02-01

**v3.12版本发布。**

**修改：**

1. 优化室内定位。

#### 2018-01-25

**v3.11版本发布。**

**修改：**

1. 优化主线程阻塞问题。
2. 优化若干处细节。

#### 2017-12-04

**v3.9版本发布。**

**修改：**

1. 优化蓝牙室内定位逻辑，使得定位更精准。
2. 修复已知的线程安全问题。
3. 优化单次定位请求逻辑。

#### 2017-10-19

**v3.1版本发布。**

**新增：**

1. 增加蓝牙室内定位。
2. 增加室内定位的楼宇ID和楼层返回。

**修改：**

1. 优化若干处逻辑和修复bug。

#### 2017-8-10

**v2.22版本发布。**

**优化：**

1. 修复单次定位可能存在的问题。
2. 拆分单次定位和连续定位的逻辑，调用cancelRequestLocation停止单次定位，调用stopUpdatingLocation时停止连续定位，两个逻辑不再耦合。

#### 2017-7-27

**v2.20版本发布。**

**优化：**

1. 移除HalleyAliveSDK，使得包体积变得更小。
2. 修复一些已知的Bug。

#### 2017-3-13

**v2.12版本发布。**

**修复：**

1. 修复台湾地区获取poi存在的问题。

#### 2017-1-6

**v2.8版本发布。**

**修复：**

1. 修复由于编码问题导致序列化的bug。

**新增：**

1. 增加取消单次定位的接口cancelRequestLocation。

**优化：**

1. 优化若干性能问题。

#### 2016-12-5

**v1.12版本发布。**

**优化：**

1. 优化定位轨迹。
2. 优化网络连接，修复一些已知的bug。

#### 2016-9-16

**v1.8版本发布。**

**新增：**

1. 新增发作弊逻辑的判断。

**优化：**

1. 优化网络模块，优化POI获取逻辑，单次定位兼容iOS7.0及以上。

#### 2016-8-18

**v1.5版本发布。**

**优化：**

1. 优化定位融合和滤波算法，使得定位更精准。

#### 2016-7-2

**v1.3版本发布。**

**修复：**

1. 修复一些已知的bug。

**新增：**

1. 注册码验证功能，便于更好地管理服务、发现问题，以便进一步提升服务质量。

**优化：**

1. 优化网络模块，在信号较差的地方提高可使用率。

#### 2016-6-1

**v1.0版本发布。主要提供以下功能**

1. 支持定位；
2. 支持当前位置查询；
3. 支持附近POI查询；

### 2.12 合规说明

#### 合规声明

尊敬的开发者：

感谢您选择使用腾讯定位SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为“未明示收集使用个人信息的目的、方式和范围”，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯定位SDK开发、运营您的App时，应当在使用腾讯定位SDK产品/服务前向App的最终用户披露腾讯定位SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯定位SDK的相关服务，具体合规要求参见[《腾讯地图定位 SDK个人信息保护规则》](https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0)。

##### 详细说明

为帮助使用iOS定位SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《iOS定位SDK接入使用说明文档》（以下简称“文档”），便于您使用iOS定位SDK 过程中符合相应的合规要求。请您在接入、使用iOS定位SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/iosLocationSDK/iosGeoDownload](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoDownload)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅iOS参考示例：

| <!--CODEINLINE-->
第三方SDK名称：iOS定位SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：当用户使用定位功能时，在移动终端设备向用户提供定位信息

处理的个人信息类型：IDFV、设备型号、操作系统及版本、WIFI信息（WiFi状态、WIFI参数、连接的WIFI）、传感器信息（重力传感器、陀螺仪传感器 、加速度传感器 、磁场传感器 、旋转矢量传感器 ） 、蓝牙信息、精确位置信息（GPS信息）

实现SDK产品功能所需的权限：位置权限（必选）、网络权限（必选）、蓝牙扫描权限（可选）、连接wifi状态权限（可选）、前台service权限（可选）、后台定位权限（可选）

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/dbd484ce652c486cb6d7e43ef12cefb0

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoOverview

处理方式（可选披露）：信息加密后通过HTTPS方案传输。

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/agreePrivacy)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数 [[TencentLBSLocationManager alloc] init]  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse)查看详细操作指引。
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
6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入iOS定位SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入iOS定位SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当iOS定位SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的iOS定位SDK升级到最新版本。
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
3. 您务必告知App用户您的App使用了腾讯定位SDK服务，如在使用APP前以文字的方式告知用户为了地图、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。”
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯定位SDK服务。
5. 定位SDK本身存在多种定位途径，由于授权提醒和开关打开提醒涉及用户交互，交互的一致性对APP非常重要，所以SDK内部不会监听手机位置服务开关状态和APP权限。
6. 可能在部分机型和场景下，虽然没有权限或者开关关闭仍然能拿到位置的情况，请开发者自行监听开关状态和位置权限来合理调用定位组件，如果由此引发的用户隐私争议，腾讯不承担任何法律责任。
7. 当开发者在其应用或产品中集成了腾讯定位产品时，我们将获取Wi-Fi状态信息、定位信息、终端设备唯一标识符，以便给开发者返回终端用户的位置信息并向终端用户提供定位服务。

## 3. iOS导航SDK

> 原文：https://lbs.qq.com/mobile/ios_nav_sdk/guide/summary
> 收录页面：27 篇（按官网左侧文档树顺序）

### 3.1 概述

最后更新时间:2026-06-11

---

[点击进入旧版本导航页面](https://lbs.qq.com/mobile/iOSNaviSDK/naviGuide/summary)

重要：从iOS导航SDK v5.3.9起，请开发者务必确保调用SDK任何接口前先调用隐私合规接口,否则可能会无法正常使用相关功能。

```Objc
// 地图SDK隐私合规接口，同意隐私合规
[[QMapServices sharedServices] setPrivacyAgreement:YES];
// 导航SDK隐私合规接口，同意隐私合规
[[TNKNavServices sharedServices] setPrivacyAgreement:YES];
```

腾讯导航SDK是一款对移动端开发者开放地图导航能力的产品，功能包括路径规划、路况更新、导航信息回调、导航相关事件回调、自定义UI等，开发者可以集成腾讯导航SDK轻松实现精准导航能力+获取实时导航数据。

应用场景包括网约车业务、物流业务等。

您需申请Key才能使用导航SDK，请在控制台创建key并申请相关的地图、导航权限。

任何非营利性产品请直接使用，有商业目的产品或者定制化需求请联系商务合作 ([mapbd@tencent.com](mailto:mapbd@tencent.com))，我们会提供现场支持、导航小助手、大客户企业微信群等支持。

[开发指南](https://lbs.qq.com/mobile/ios_nav_sdk/guide/quick_integration) [参考手册](https://lbs.qq.com/mobile/ios_nav_sdk/docs/docs) [SDK下载](https://lbs.qq.com/mobile/ios_nav_sdk/download/naviSDK) [DEMO示例](https://mapapi.qq.com/sdk/navi/iOS/lbs-nav-ios-demo.zip)

##### SDK名称：腾讯地图导航SDK

##### 开发者：深圳市腾讯计算机系统有限公司

##### 版本：7.10.0

---

#### 导航能力介绍

##### 1、驾车导航

- 支持置多种路线偏好设，如躲避拥堵、不走高速、少收费等
- 支持模拟导航功能
- 支持配置个性化地图
- 支持设置车牌号规避限行区域，提供限行信息
- 支持设置最多16个途经点，支持途经点预计剩余时间、剩余里程计算
- 支持语音播报，如有定制需求也支持开发者使用其他第三方语音播报库
- 支持设置最多32个自定义的避让区域，路径规划会智能避让
- 支持导航过程备选路线的开启、关闭、挑选等逻辑
- 支持离线地图、CPU 截图、偏航重算驳回回调、放大图展示策略和扩展超速展示类型

##### 2、货车导航

- 支持根据设置的车型并结合货车限行政策规划合理路线
- 同时继承驾车导航能力
- 自定义路线导航功能：\  
    适用于需要按照业务特定要求行驶或根据业务经验路线行驶的场景。\  
    （本功能为高级付费功能，您可[提交商务合作工单](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)试用及购买。）\  
    ![](https://p.qpic.cn/lbsconsole/0/194dabf59b133256799e27f057ecc9c4/0)

##### 3、步行导航

- 支持步行路径规划、默认步行导航 UI、导航面板数据和事件回调
- 支持模拟导航功能
- 支持步行途经点和导航中修改目的地、修改途经点重新算路
- 支持路线红绿灯倒计时展示控制
- 支持语音播报、自定义语音播报和定位/GPS 状态回调
- 支持配置个性化地图

##### 4、骑行导航

- 支持骑行路径规划、默认骑行导航 UI、导航面板数据和事件回调
- 支持自行车、电动自行车类型设置，提供更贴合骑行工具的导航体验
- 支持骑行途经点和导航中修改目的地、修改途经点重新算路
- 支持路线红绿灯倒计时展示控制
- 支持骑行简要投屏信息，适用于两轮车仪表盘、外接屏和简化导航卡片
- 支持模拟导航功能
- 支持语音播报、自定义语音播报和定位/GPS 状态回调
- 支持配置个性化地图

##### 5、相关链接

###### 个人信息处理规则：[https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7](https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7)

###### 使用说明：[https://lbs.qq.com/mobile/ios_nav_sdk/guide/get_auth](https://lbs.qq.com/mobile/ios_nav_sdk/guide/get_auth)

###### 参考手册：[https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/index.html](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/index.html)

###### 合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/naviSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/naviSdkComplianceGuide)

### 3.2 获取Key及相关权限

最后更新时间:2025-03-26

---

使用SDK前，首先需要获开发者Key和相关的地图、导航权限。

1、获取Key和地图权限请参考 [https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introKey](https://lbs.qq.com/mobile/iOSMapSDK/mapGuide/introKey)

2、在地图权限旁边勾选导航SDK权限

![](https://p.qpic.cn/lbsconsole/0/3c353f51de452bdecc7c970c4722ae62/0)

### 3.3 快速集成

最后更新时间:2026-06-11

---

![](https://p.qpic.cn/lbsconsole/0/aa39824b195317250453cfc8411e2382/0)

#### 一、 SDK集成

提供两种集成方式供iOS开发者选择：

- 通过CocoaPods集成
- 手动集成

##### 1、通过CocoaPods集成

在工程的 `Podfile` 里面添加以下代码

```sh
# CocoaPods宣布将于2026年12月改变为只读模式，届时将无法再发布新的Pod版本。若下载新版本，请在podfile上新增源：

source 'https://github.com/TencentLBS/Specs.git'   

pod 'TencentNavKit', '7.9.0' 
pod 'libwebp'
```

7.9.0版本之后，提供.xcframework产物

```
pod 'TencentNavKit-XC', '7.9.0' 
```

TencentNavKit最新版本请参考:[https://lbs.qq.com/mobile/ios_nav_sdk/download/naviSDK](https://lbs.qq.com/mobile/ios_nav_sdk/download/naviSDK)

##### 2、手动集成

i. 将如下Framework以及资源Bundle加入Xcode工程中

ii. 在工程->Targets->Build Phases->Link Binary With Libraries中添加如下系统库
* CoreMotion.framework
* libc++.tbd
* libsqlite3.0.tbd

![](https://p.qpic.cn/lbsconsole/0/ec7d493dae06d7bf2df411ce4d4f4fa0/0)

iii. 在Targets->Building Settings -> Other Linker Flags中添加 -ObjC
![](https://p.qpic.cn/lbsconsole/0/19a3968f27f2ab6842a341bb079f39f8/0)

iv. 导航SDK依赖libwebp，请引入libwebp

#### 二、工程配置

1. 添加相关系统权限。在工程->Targets->Info中添加如下定位权限，

- Privacy - Location Always Usage Description
- Privacy - Location Always and When In Use Usage Description
- Privacy - Location When In Use Usage Description  
    ![](https://p.qpic.cn/lbsconsole/0/8f79db3ce4832c21a011116396aad0cf/0)

2. 如果需要后台定位，需在IOS 9.0及以上版本并设`allowBackgroundLocationUpdates`为`YES`，此时必须保证TARGETS->Capabilities->Background Modes->Location updates处于选中状态

#### 三、初始化

在工程的“AppDelegate.m”中引入`QMapKit.h`和`TencentNavKit.h`，并配置开发者Key，此步骤为必须。

从 iOS 导航 SDK v5.3.9 起，调用导航 SDK 任意能力前必须先调用隐私合规接口。导航 SDK 和地图 SDK 的隐私合规接口都需要调用；如果未同意，路径规划会失败并返回 `TNKDriveRouteSearchErrorCode_Privacy_Failed`。

```Objc
// 引入QMapKit.h和TencentNavKit.h
#import <QMapKit/QMapKit.h>  
#import<TencentNavKit/TencentNavKit.h>

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{

    // 地图SDK隐私合规接口，同意隐私合规
    [[QMapServices sharedServices] setPrivacyAgreement:YES];
    // 导航SDK隐私合规接口，同意隐私合规
    [[TNKNavServices sharedServices] setPrivacyAgreement:YES];

    //地图SDK的key配置
    [QMapServices sharedServices].APIKey = @"您的key";
    //导航SDK的key配置
    [TNKNavServices sharedServices].key = @"您的key";
	
    // 记录设备标识，反馈导航问题时请提供该设备标识以及发生问题的时间
    NSString *deviceID = [TNKNavServices sharedServices].identifier;

    return YES;
}
```

### 3.4 快速开始

最后更新时间:2026-06-11

---

实现导航功能的最基本的步骤包括：初始化、路径规划、开启导航以及结束导航。

![](https://p.qpic.cn/lbsconsole/0/b1cf0604d18e1f6a067435fadcc4ae89/0)

#### 一、初始化

```objc
// 调用任何导航能力前，需先完成地图SDK和导航SDK隐私合规设置，并配置Key
[[QMapServices sharedServices] setPrivacyAgreement:YES];
[[TNKNavServices sharedServices] setPrivacyAgreement:YES];
[QMapServices sharedServices].APIKey = @"您的key";
[TNKNavServices sharedServices].key = @"您的key";

// 初始化导航控制类
self.navManager = [TNKDriveNavManager sharedInstance];
// 开启语音播报模块
self.navManager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
// 注册delegate/datasource，用以接收导航信息、导航事件的回调
[self.navManager registerNavDelegate:self];
self.navManager.navDataSource = self;

//导航UI类初始化，用于显示默认导航UI,包括导航面板,路线,车标,起终点等
self.navView = [[TNKDriveNavView alloc] initWithFrame:self.view.bounds];
[self.view addSubview:self.navView];
// 展示导航默认UI元素
self.navView.showUIElements = YES;
// TNKDriveNavView的回调,用于接收导航模式、日夜状态等变化
self.navView.delegate = self;

// 调用该方法注册对象，用于接收导航数据更新
[self.navManager registerNavDelegate:self.navView];
```

#### 二、路径规划

```objc
/// 起点
TNKSearchNavPoint *origin = [[TNKSearchNavPoint alloc] init];
// 通常取当前最新的定位点
origin.coordinate = CLLocationCoordinate2DMake(39.926296,116.309901);

/// 终点
TNKSearchNavPoint *destination = [[TNKSearchNavPoint alloc] init];
destination.coordinate = CLLocationCoordinate2DMake(39.917834,116.397271);
// poi id和名称可以通过webservice api检索功能获取，
// 详见https://lbs.qq.com/service/webService/webServiceGuide/webServiceSuggestion
destination.poiID = @"8314157447236438749";
destination.title = @"天安门广场";

/// 算路参数
TNKDriveRouteSearchOption *option = [[TNKDriveRouteSearchOption alloc] init];
// 接驾为1，送驾为2
option.navScene = 2;
// 设置前序点，提升起点准确性
// option.preLocations = preLocations;
// 设置返回多路线，默认为YES
option.searchMultiRoutes = YES;

TNKDriveRouteRequest *request = [[TNKDriveRouteRequest alloc] init];
request.origin = origin;
request.destination = destination;
request.searchOption = option;

/// 发起驾车导航路线规划
[self.navManager searchRoutesWithRequest:request completion:^(TNKDriveRouteSearchResult * _Nullable searchResult, NSError * _Nullable error) {
      // 可在该block中判断是否算路成功。
      if (error) {
          // error.domain 为 TNKDriveRouteSearchErrorDomain
          // error.code 参考 TNKDriveRouteSearchErrorCode
          return;
      }
      // 若算路成功，可通过result获得路线数据，通过地图SDK绘制路线
}];
```

#### 三、开启导航

算路成功后才可开启导航。开启真实导航，

```objc
// 使用算路获取的第一条路线导航
[self.navManager startNavWithIndex:0];

// 另一个api，使用算路得到的路线id开启导航
[self.navManager startNavWithRouteID:@"xxxxxxx"];
```

开启模拟导航，测试时使用，

```objc
// 开启定位模拟器
self.navManager.locationSimulator.enabled = YES;
// 开启导航
[self.navManager startNavWithIndex:0];
```

#### 四、结束导航

```objc
[self.navManager stopNav];
```

### 3.5 驾车路径规划

最后更新时间:2026-06-11

---

路径规划可根据起点、终点、途径点的经纬度以及POI ID，给用户提供出行路线。路径规划成功后得到1～3条路线信息，根据路线信息可以在地图上进行位置标注、绘制路线等操作。 发起路径规划方法如下，

```objc
//发起驾车导航路线规划
[self.navManager searchRoutesWithRequest:request completion:^(TNKDriveRouteSearchResult * _Nullable searchResult, NSError * _Nullable error) {
    // 可在该block中判断是否算路成功。
    if (error) {
        // 算路失败需查看具体的error.code类型
		return;
    }
    // 若算路成功，可通过result获得路线数据，通过地图SDK绘制路线
}];
```

#### 一、算路参数

路径规划参数TNKDriveRouteRequest参数入下面表格所示：

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| destination |  | [TNKSearchNavPoint](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_search_nav_point.html) | 是 | 路径规划终点，一般使用检索接口获取 |
|  | coordinate | CLLocationCoordinate2D | 是 | 经纬度坐标 |
|  | poiID | NSString | 否 | 终点POI ID(可通过腾讯位置服务地点搜索服务得到)，当目的地为较大园区、小区时，会以引导点作为终点（如出入口等），体验更优。<br>该参数优先级高于coordinate（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用coordinate(坐标) 作为终点 |
|  | adsorbType | [TNKSearchNavPointAdsorbType](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/_t_n_k_common_obj_8h.html#acfe35d35906436adf113fbc73c438e40) | 是 | 起终点吸附逻辑 |
|  | searchUID | NSString | 是 | 做为途经点的唯一标识使用。开发者算路时可生成一个唯一标识给该字段赋值 |
|  | title | NSString | 否 | 终点的名称 |
| origin |  | [TNKSearchNavPoint](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_search_nav_point.html) | 是 | 路径规划起点，一般使用当前定位点赋值 |
|  | coordinate | CLLocationCoordinate2D | 是 | 经纬度坐标 |
|  | poiID | NSString | 否 | 该地点的唯一标识，即POI ID。解释同下方终点的poiID |
|  | adsorbType | [TNKSearchNavPointAdsorbType](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/_t_n_k_common_obj_8h.html#acfe35d35906436adf113fbc73c438e40) | 是 | 起终点吸附逻辑 |
|  | searchUID | NSString | 是 | 做为途经点的唯一标识使用。开发者算路时可生成一个唯一标识给该字段赋值 |
|  | title | NSString | 否 | 起点的名称 |
| waypoints |  | NSArray&lt;[TNKSearchNavPoint](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_search_nav_point.html) *> | 否 | 途经点数组，最多设置32个。<br>路线规划按照数组的顺序进行，不会按路径最短原则进行调整途经点到达顺序。 |
| searchOption |  | [TNKDriveRouteSearchOption](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_route_search_option.html) | 是 | 路线规划策略 |
|  | avoidToll | Bool | 否 | 是否避开收费站，默认为NO |
|  | avoidHighway | Bool | 否 | 是否避开高速公路，默认为NO |
|  | avoidTrafficJam | Bool | 否 | 是否避开拥堵，默认为NO |
|  | highway | Bool | 否 | 是否优先高速，默认为NO |
|  | shortTime | Bool | 否 | 是否优先时间短路线，默认为NO |
|  | isShortDistance | Bool | 否 | 是否优先距离短路线，默认为NO |
|  | bigRoad | Bool | 否 | 是否优先大路，默认为NO， since 5.3.3 |
|  | startRoadType | TNKRoadType | 否 | 起点路段类型：设置详细的起点路段类型, 如在桥下、在辅路等. 设置该字段可以提升路线规划起点位置的准确程度. 默认为无详细起点路段类型 |
|  | carNumber | NSString | 否 | 车牌号。路径规划会根据车牌号进行限行区域避让 |
|  | greenCar | Bool | 否 | 是否为新能源车 |
|  | carEnergyType | TNKEnergyType | 否 | 驾车能源类型，可设置未知、柴油、油电混动、纯电、汽油 |
|  | searchMultiRoutes | Bool | 否 | 路径规划返回多方案。默认为YES |
|  | preLocations | NSArray&lt;[TencentLBSLocation](https://mapapi.qq.com/sdk/locationSDK/iOS/doc/appledoc/html/Classes/TencentLBSLocation.html#//api/name/location) *> | 否 | 前序点。最好传入路线规划之前最新的50个定位点，以提高起点的准确性。<br>定位信息有一定的误差，所以通过历史定位点去判断起点位置会更加准确 |
|  | routePointsLocations | NSArray&lt;TencentLBSLocation *> | 否 | 导航点串还原导航路线，since 6.13.0 |
|  | routePointsIsSearch | BOOL | 否 | 导航点串还原导航路线行前算路设置，默认为NO |
|  | routePointsIsReRouteSearch | BOOL | 否 | 导航点串还原导航路线行中重算设置，默认为YES |
|  | avoidLimit | BOOL | 否 | 是否规避限行。默认为YES，6.2.0 |
|  | sliceType | TNKSliceType | 否 | 分包分片策略，默认值TNKSliceTypeNone，6.9.0 |
|  | truckSearchOption | [TNKTruckSearchOption](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_truck_search_option.html) | 否 | 货车算路属性. since 5.2.1 |
|  | motoSearchOption | TNKMotoSearchOption | 否 | 摩托车算路属性. since 7.3.0 |
|  | navScene | int | 否 | 驾车路线规划参数: 导航场景. 1表示去接乘客, 2表示去送乘客. 默认值为0 |
|  | userID | NSString | 否 | 客户端的用户id |
|  | initialRouteID | NSString | 否 | 行前乘客选路的路线id，可在webservice api的路径规划接口中获得. since 5.3.3 |
|  | initialRequestID | NSString | 否 | 行前乘客选路的request_id，可在webservice api的路径规划接口中获得. since 5.3.3 |
|  | orderSource | int | 否 | 订单来源渠道。0默认无具体来源、1腾讯出行、2滴滴出行、3高德打车 |
|  | orderId | NSString | 否 | 订单ID. since 7.4.0 |

TNKSliceType,TNKRoadType类型详情

```objc
typedef enum _TNKSliceType
{
    TNKSliceTypeNone    = 0,        ///< 不分片
    TNKSliceTypeTwo     = 1,        ///< 两段
    TNKSliceTypeThree   = 2,        ///< 三段
    TNKSliceTypeAuto    = 9,        ///< 自动
} TNKSliceType;         ///< 分包分片的详细类型

typedef enum _TNKRoadType
{
    TNKRoadType_None                   = 0,        ///< 无详细类型
    TNKRoadType_Elevated               = 1,        ///< 在桥上
    TNKRoadType_Downstairs             = 2,        ///< 在桥下
    TNKRoadType_MainRoad               = 3,        ///< 在主路
    TNKRoadType_ServingRoad            = 4,        ///< 在辅路
    TNKRoadType_DirectionRoad          = 5,        ///< 在对面，初始算路无效
    TNKRoadType_DownstairsMainRoad     = 6,        ///< 在桥下主路
    TNKRoadType_DownstairsServingRoad  = 7,        ///< 在桥下辅路
} TNKRoadType;         ///< 路段的详细类型
```

#### 二、算路返回结果

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| error |  | NSError | 否 | 算路失败原因，需查看TNKDriveRouteSearchErrorCode对应的失败原因 |
| result |  | TNKDriveRouteSearchResult | 否 | 算路结果 |
|  | routes | NSArray&lt;[TNKDriveRoute](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_route.html) *> | 是 | 算路的路线数据，包含1～3条路线 |
|  | isSearchByRouteIDWorking | BOOL | 否 | 路线还原是否成功。如果成功，routes的第一个路线为还原路线 |
|  | hitEndAdsorbExtStrategy | BOOL | 否 | 是否命中终点延伸策略. @since 5.3.9 |
|  | naviSessionID | NSString | 否 | 导航的会话id，since 5.4.1 |
|  | customRouteReason | TNKCustomRouteReason | 否 | 个性化路线的解释信息 |

错误信息类列表如下：

```objc
typedef enum _TNKDriveRouteSearchErrorCode
{
    TNKDriveRouteSearchErrorCode_NetworkError                 = 1001,     ///< 网络错误
    TNKDriveRouteSearchErrorCode_NoNetwork                    = 1002,     ///< 手机无网络
    TNKDriveRouteSearchErrorCode_RequestTimeOut               = 1003,     ///< 请求超时
    TNKDriveRouteSearchErrorCode_DataInvalid                  = 2001,     ///< 返回数据无效
    TNKDriveRouteSearchErrorCode_StartDestPointError          = 2002,     ///< 起终点参数错误
    TNKDriveRouteSearchErrorCode_WayPointError                = 2003,     ///< 途经点参数错误
    TNKDriveRouteSearchErrorCode_AdsorptionFailed             = 2004,     ///< 吸附失败
    TNKDriveRouteSearchErrorCode_CalculateFailed              = 2005,     ///< 算路失败
    TNKDriveRouteSearchErrorCode_InvalidKeyError              = 2006,     ///< 鉴权失败
    TNKDriveRouteSearchErrorCode_NavigationParaInvalid        = 2007,     ///< 点串导航时参数不合法
    TNKDriveRouteSearchErrorCode_ChangeRouteByRouteIDFailed   = 2008,     ///< 乘客选路失败
    TNKDriveRouteSearchErrorCode_Privacy_Failed               = 2009,     ///< 尚未同意隐私协议
    TNKDriveRouteSearchErrorCode_ServerError                  = 2999      ///< 服务器内部错误
} TNKDriveRouteSearchErrorCode;                           ///< 路线规划的错误码 
```

### 3.6 实时导航数据和事件回调

最后更新时间:2026-06-11

---

#### 获取导航数据和事件的方法

通过注册TNKDriveNavDelegate回调获取实时导航信息的数据

```objc
[self.navManger registerNavDelegate:self];
```

```objc
/**
 * @brief  导航开始.
 * @param manager manager
 * TNKDriveNavManager详细文档:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_nav_manager.html
 */
- (void)driveNavManagerDidStart:(TNKDriveNavManager *)manager;

/**
 * @brief  导航结束.
 * @param manager manager
 */
- (void)driveNavManagerDidStop:(TNKDriveNavManager *)manager;

/**
 * @brief  获取到达终点附近的回调. 尚未结束导航时, 这个回调可能执行多次.
 * @param manager manager
 */
- (void)driveNavManagerWillArriveDestination:(TNKDriveNavManager *)manager;

/**
 * @brief 获取导航面板信息
 * @param manager manager
 * @param navigationData 导航面板信息
 * TNKDriveNavigationData文档:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_navigation_data.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager updateNavigationData:(TNKDriveNavigationData *)navigationData;

/**
 * @brief 获取导航定位更新回调.
 * @param manager manager
 * @param location 定位信息
 * TNKLocation详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_location.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
      didUpdateLocation:(TNKLocation *)location;

/**
 * @brief  获取定位失败的回调
 * @param manager manager
 * @param error 错误信息
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager updateLocationFailedWithError:(NSError *)error;

/**
 * @brief  获取GPS信号状态变化的回调.
 * @param manager manager
 * @param gpsStatus gps信号状态
 * TNKGpsStatus详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_gps_status.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager gpsStatusDidChange:(TNKGpsStatus *)gpsStatus;

/**
 * @brief  获取重新算路请求开始回调.
 * @param manager manager
 * @param rerouteReason 重新算路类型
 * TNKRerouteReason详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/_t_n_k_reroute_common_8h.html#a9a66779a4d2c7869270aa44ef0d02db6
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didStartRerouting:(TNKRerouteReason)rerouteReason;

/**
 * @brief 偏航请求开始回调。
 * @param manager manager
 * @param rerouteReason 重新算路类型
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didOnOffRoute:(TNKRerouteReason)rerouteReason;

/**
 * @brief  获取重新算路请求成功回调.
 * @param manager manager
 * @param rerouteresult 重新算路成功结果
 * TNKDriveRerouteResult详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_reroute_result.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
      rerouteDidSuccess:(TNKDriveRerouteResult *)rerouteresult;

/**
 * @brief  获取重新算路请求失败回调.
 * @param manager manager
 * @param rerouteresult 重新算路成功结果
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
         rerouteDidFail:(TNKDriveRerouteResult *)rerouteresult;

/**
 * @brief 获取重新算路请求的起点命中无路网回调。如果新的起点命中无路网的位置，则暂时不下发新路线。
 * @param manager manager
 * @param rerouteReason 偏航的原因
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
      rerouteDidInFence:(TNKRerouteReason)rerouteReason;

/**
 * @brief 偏航重算被服务端驳回的回调。收到此回调时，SDK 会沿用当前路线继续导航。
 * @param manager manager
 * @param rerouteReason 偏航的原因
 * @param rejectType 拒绝类型（围栏/偏航驳回/起点更新驳回）
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
        rerouteRejected:(TNKRerouteReason)rerouteReason
             rejectType:(TNKRerouteRejectType)rejectType;

/**
 * @brief  更新路线路况数据回调. 具体信息可通过TNKDriveNavManager的curNavRoute方法取得最新的路况数据
 * @param manager manager
 */
- (void)driveNavManagerDidUpdateRotueTraffic:(TNKDriveNavManager *)manager;

/**
 * @brief  获取切换平行路状态更新回调.
 * @since 5.2.8
 * @param manager manager
 * @param parallelRoadStatus 切换平行路状态
 * TNKParallelRoadStatus详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_parallel_road_status.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager updateParallelRoadStatus:(TNKParallelRoadStatus *)parallelRoadStatus;

/**
 * @brief 显示车道信息回调.
 * @since 5.3.3
 * @param manager manager
 * @param laneInfo 车道信息回调.
 * TNKLaneInfo详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_lane_info.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager showGuidedLaneInfo:(TNKLaneInfo *)laneInfo;

/**
 * @brief  隐藏车道线回调.
 * @param manager manager
 */
- (void)driveNavManagerHideGuidedLaneInfo:(TNKDriveNavManager *)manager;

/**
 * @brief  开启多路线功能时，删除备选路线的回调.
 * @since 5.2.6
 * @param manager manager
 * @param deletedRouteIDs 删除掉的路线ID数组
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
  didDeleteBackupRoutes:(NSArray<NSString *> *)deletedRouteIDs;

/**
 * @brief  开启多路线功能时，补充了备选路线的回调.
 * @since 5.2.6
 * @param manager manager
 * @param backupRoutes 补充的备选路线数组
 * TNKDriveRoute详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_route.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
     didAddBackupRoutes:(NSArray<TNKDriveRoute *> *)backupRoutes;

/**
 * @brief  路线切换回调.
 * @since 5.4.0
 * @param manager manager
 * @param navRoute 路线数据
 * @param msg 换路理由等信息
 * TNKChangeRouteMsg详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_change_route_msg.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
         routeDidChange:(TNKDriveNavRoute *)navRoute
         changeRouteMsg:(TNKChangeRouteMsg *)msg;

/**
 * @brief  进入空闲区间的回调.
 * @since 5.4.1
 * @param manager manager
 * @param idleSectionInfo 空闲区间信息
 * TNKIdleSectionInfo详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_idle_section_info.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didEnterIdleSection:(TNKIdleSectionInfo *)idleSectionInfo;

/**
 * @brief  推荐新路线的回调. 开发者可以根据该回调做弹框提示.
 * @since 5.4.0
 * @param manager manager
 * @param recommendRouteInfo 推荐新路线的信息
 * TNKRecommendRouteInfo详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_recommend_route_info.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager showRecommendedRouteInfo:(TNKRecommendRouteInfo *)recommendRouteInfo;

/**
 * @brief  获取经过途经点回调.
 * @param manager manager
 * @param waypointInfo 该途经点信息
 * TNKNavToWayPointInfo详情:https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_nav_to_way_point_info.html
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
  didArriveWaypointInfo:(TNKNavToWayPointInfo *)waypointInfo;

/**
 * @brief 收费站信息更新回调。通常在驶出收费站时回调。
 * @param manager manager
 * @param tollStationInfo 所有走过的收费站信息
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didUpdateTollStationInfo:(TNKTollStationInfo *)tollStationInfo;

/**
 * @brief 前方拥堵区域信息的更新回调。为 nil 时代表拥堵消失。
 * @param manager manager
 * @param trafficJamInfo 前方拥堵区域信息
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didUpdateTrafficJamInfo:(TNKTrafficJamInfo * _Nullable)trafficJamInfo;

/**
 * @brief 前方电子眼信息，会给出一定距离内的电子眼信息。数组为空时表示前方一定距离内没有电子眼。
 * @param manager manager
 * @param navCameras 电子眼信息数组
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didUpdateCameraInfo:(NSArray<TNKNavCameraInfo *> *)navCameras;
```

### 3.7 导航语音播报

最后更新时间:2025-03-25

---

导航SDK默认语音播报模块，通过如下方法开启，

```objc
// 开启内置导航语音播报功能
self.navManager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
```

如果需要使用自己的语音播报模块，首先请将audioPlayer设置为nil，然后获取导航中播报内容回调，该回调在TNKDriveNavDataSource协议中定义

```objc
/**
 * @brief 告知语音播报结果。注意: 该回调发生在导航线程中，这里不可以做耗时操作
 * @param manager manager
 * @param naviTTS tts信息
 * @return 是否播报该文案.0未播报,1已播报.
 */
- (int)driveNavManager:(TNKDriveNavManager *)manager
               naviTTS:(TNKNaviTTS *)naviTTS {
    // 如果当前还在播报，则返回0。这样导航SDK会择机再次回调播报内容
	// 如果当前没有进行播报，则返回1.这样导航SDK知道本次播报已播出。
}
```

TNKNaviTTS类型详情如下

```objc
/**
 * @brief TTS播报内容
 */
@interface TNKNavTTS : NSObject

/**
 * @brief 播报的字符串内容.
 */
@property (nonatomic, copy, nonnull) NSString *ttsString;

/**
 * @brief 声音类型.
 */
@property (nonatomic, assign) TNKNavTTSVoiceType voiceType;

/**
 * @brief 类型.
 */
@property (nonatomic, assign) int type;

@end
```

TNKNavTTSVoiceType 类型详情如下

```objc
/**
 * @brief 声音类型.
 */
typedef enum _TNKNavTTSVoiceType {
    TNKNavTTSVoiceTypeNone    = 0,
    TNKNavTTSVoiceTypeBeep    = 1,
} TNKNavTTSVoiceType;
```

### 3.8 导航中重新算路

最后更新时间:2026-06-11

---

在导航过程中可主动触发重新算路，包括：平行路切换，刷新路线，修改目的地，修改途经点，修改途经点以及目的地，修改算路策略。

#### 一、平行路切换相关回调

当导航过程所在的位置，具有两条相邻的平行路时，导航SDK会告知开发者可切换到的平行路类型，以解决由于系统GPS定位误差带来的道路识别不准的问题。 类型包括：主路、辅路、桥上、桥下、在对面。

需要注意的是，回调会通知开发者不展示任何切换按钮、展示1个切换按钮和展示2个切换按钮。 如果开发者需要自己定UI的话请处理该回调，以及用户点击按钮时需要开发者调用导航SDK相应的切换路线的方法。

![](https://p.qpic.cn/lbsconsole/0/cedf494ecbbea949472de08122de80ba/0)

##### 导航SDK给开发者的回调

在TNKDriveNavDelegate中定义了切换平行路状态更新回调

```objc
/**
 * @brief 获取切换平行路状态更新回调.
 * @since 5.2.8
 * @param manager manager
 * @param parallelRoadStatus 切换平行路状态
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager updateParallelRoadStatus:(TNKParallelRoadStatus *)parallelRoadStatus;
```

TNKParallelRoadStatus类型定义如下：

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, assign) [TNKRoadType](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/_t_n_k_drive_common_obj_8h.html#a2fbc70c1fdadff96066cc893c3dbd1a6) currentRoadType | 当前道路类型 |
| @property (nonatomic, assign) TNKRoadType firstHintRoadType | 第一个可切换的平行路。为TNKRoadType_None时表示没有可切换的平行路 |
| @property (nonatomic, assign) TNKRoadType secondHintRoadType | 第二个可切换的平行路。为TNKRoadType_None时表示没有第二个可切换的平行路 |

相关类型详见参考手册：[TNKDriveNavManager](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_drive_nav_manager.html)

#### 二、导航SDK重新算路的方法

在TNKDriveNavManager中相关定义如下：

```objc
/**
 *  @brief 重新算路方法
 *  @param rerouteParam 重新算路参数
 */
- (void)rerouteWithParam:(TNKRerouteParam *)rerouteParam;
```

入参如下所示，

```objc
/// 重新算路参数基类
@interface TNKRerouteParam : NSObject

@end

/// 刷新路线
@interface TNKRefreshRerouteParam: TNKRerouteParam
@end

/// 修改目的地
@interface TNKDestinationRerouteParam : TNKRerouteParam

/// 新的目的地
@property (nonatomic, strong) TNKSearchNavPoint *destination;

@end

/// 平行路切换参数。只在驾车导航下生效
@interface TNKParallelRoadRerouteParam : TNKRerouteParam

/// 切换到的平行路类型。
@property (nonatomic, assign) TNKRoadType roadType;

@end

/// 修改途经点。只在驾车导航下生效
@interface TNKWaypointRerouteParam : TNKRerouteParam

/// 新的途经点列表
@property (nonatomic ,copy) NSArray<TNKSearchNavPoint *> *waypoints;

@end

/// 修改途经点与目的地。只在驾车导航下生效
@interface TNKDestAndWaypointRerouteParam : TNKRerouteParam

/// 新的目的地
@property (nonatomic, strong) TNKSearchNavPoint *destination;

/// 新的途经点列表
@property (nonatomic ,copy) NSArray<TNKSearchNavPoint *> *waypoints;

@end

/// 修改选路策略必要参数。只在驾车导航下生效
@interface TNKSearchPreferenceRerouteParam : TNKRerouteParam

/**
 * @brief 驾车路线规划参数: 是否避开收费道路, 默认NO, 即不避开收费道路.
 */
@property (nonatomic, assign) BOOL avoidToll;

/**
 * @brief 驾车路线规划参数: 是否避开高速道路, 默认为NO, 即不避开高速道路.
 */
@property (nonatomic, assign) BOOL avoidHighway;

/**
 * @brief 驾车路线规划参数: 是否结合路况, 默认值NO, 即不结合路况.
 */
@property (nonatomic, assign) BOOL avoidTrafficJam;

/**
 * @brief 驾车路线规划参数: 是否优先高速, 默认NO. since 5.3.3
 */
@property (nonatomic, assign) BOOL highway;

/**
 * @brief 驾车路线规划参数: 是否优先出时间短的路线, 默认为NO. since 5.3.3
 */
@property (nonatomic, assign) BOOL shortTime;

/**
 * @brief 驾车路线规划参数: 是否优先出距离短的路线, 默认为NO. since 6.11.0
 */
@property (nonatomic, assign) BOOL isShortDistance;

/**
 * @brief 驾车路线规划参数: 是否优先大路, 默认值NO. since 5.3.3
 */
@property (nonatomic, assign) BOOL bigRoad;

@end

/// 路线还原必要参数。只在驾车导航下生效
@interface TNKRestoreRouteRerouteParam : TNKRerouteParam

/// 路线id，来自webservice api算路结果
@property (nonatomic ,copy) NSString *routeID;

/// 请求id，来自webservice api算路结果
@property (nonatomic, copy) NSString *requestID;

/// 新的目的地。如果目的地未变更，可不传
@property (nonatomic, strong, nullable) TNKSearchNavPoint *destination;

@end

/// TNKOffRouteWithParamUpdate 偏航后可重新传入新点串或不传点串进行规划导航的参数
@interface TNKOffRouteWithParamUpdate : TNKRerouteParam

@property (nonatomic, strong, nullable) NSMutableArray<TencentLBSLocation *> *routePoints;

@end
```

如果业务希望自行处理偏航，可在开启导航前设置：

```objc
// 默认为YES。设置为NO后，收到偏航回调时需要业务自行调用rerouteWithParam:
[TNKDriveNavManager sharedInstance].autoHandleOffrouteEnabled = NO;
```

偏航相关回调如下：

```objc
/**
 * @brief 偏航请求开始回调。
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didOnOffRoute:(TNKRerouteReason)rerouteReason;

/**
 * @brief 偏航重算被服务端驳回的回调。收到此回调时，SDK 会沿用当前路线继续导航。
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
        rerouteRejected:(TNKRerouteReason)rerouteReason
             rejectType:(TNKRerouteRejectType)rejectType;
```

TNKSearchNavPoint 类型详情如下

```objc
/// 导航算路起点、终点、途经点所使用的类
@interface TNKSearchNavPoint : TNKCoordinatePoint<NSCopying>

/// poi id
@property (nonatomic, copy, nullable) NSString *poiID;
/// 名称
@property (nonatomic, copy, nullable) NSString *title;
/// 起终点吸附逻辑
@property (nonatomic, assign) TNKSearchNavPointAdsorbType adsorbType;

/**
 * @brief 做为途经点的唯一标识使用。开发者算路时可生成一个唯一标识给该字段赋值
 */
@property (nonatomic, copy) NSString *searchUID;

@end
```

其他类型详见参考手册：
[TNKCoordinatePoint](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/interface_t_n_k_coordinate_point.html)
[TNKSearchNavPointAdsorbType](https://mapapi.qq.com/sdk/navi/iOS/docs/7_7_0/_t_n_k_common_obj_8h.html#acfe35d35906436adf113fbc73c438e40)

### 3.9 定位管理

最后更新时间:2026-06-11

---

iOS 导航 SDK 通过 `TNKLocationAdapter` 提供定位监听能力。导航过程中也可以通过 `TNKDriveNavDelegate` 获取导航定位、定位失败和 GPS 状态变化。

#### 一、添加定位监听

```objc
#import <TencentNavKit/TencentNavKit.h>
#import <TencentLBS/TencentLBS.h>

// 普通定位监听
[[TNKLocationAdapter sharedInstance] addLocationListener:self];

// 巡航定位监听
TNKLocationListenerConfig *config = [[TNKLocationListenerConfig alloc] init];
config.type = TNKLocationListenerConfigTypeCruise;
[[TNKLocationAdapter sharedInstance] addLocationListener:self lisenerConfig:config];
```

监听对象需要实现 `TencentLBSLocationManagerDelegate`。不再接收定位时应及时移除监听。

```objc
[[TNKLocationAdapter sharedInstance] removeLocationListener:self];
```

#### 二、定位配置

```objc
// 打开定位调试日志
[[TNKLocationAdapter sharedInstance] setDebugLog:YES];

// 开启定位作弊检测。需要在开启定位前设置，默认NO。
[TNKLocationAdapter sharedInstance].enableAntiMock = YES;
```

`TNKLocationListenerConfig.type` 支持如下取值：

```objc
typedef enum : NSInteger {
    TNKLocationListenerConfigTypeNormal = 0,    ///< 普通定位
    TNKLocationListenerConfigTypeCruise = 1,    ///< 巡航定位
} TNKLocationListenerConfigType;
```

#### 三、导航过程定位回调

注册 `TNKDriveNavDelegate` 后，可在导航过程中获取定位相关回调：

```objc
[[TNKDriveNavManager sharedInstance] registerNavDelegate:self];

/**
 * @brief 获取导航定位更新回调。
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
      didUpdateLocation:(TNKLocation *)location;

/**
 * @brief 获取定位失败的回调。
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager updateLocationFailedWithError:(NSError *)error;

/**
 * @brief 获取GPS信号状态变化的回调。
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager gpsStatusDidChange:(TNKGpsStatus *)gpsStatus;
```

如需后台导航或后台定位，需要在工程能力中开启 `Background Modes -> Location updates`，并按 iOS 系统要求配置定位权限文案。

### 3.10 导航视图UI组件自定义

最后更新时间:2025-03-26

---

导航默认UI组件如下图所示:

![](https://p.qpic.cn/lbsconsole/0/b345367dbfcfe49bc2080eeabbfabce3/0)

拖动地图后的默认UI组件如下图所示，

![](https://p.qpic.cn/lbsconsole/0/5eb7119532707fe868b7279364b79fd1/0)

#### 1、导航面板

如果开发者需要自定义面板，那么需要移除SDK默认面板，接口在TNKDriveNavView中:

```objc
/**
 *  @brief 是否展示顶部导航面板, 默认为YES
 */
@property (nonatomic, assign) BOOL navigationPanelEnabled;
```

示例

```objc
// 创建驾车导航地图
self.navView = [[TNKDriveNavView alloc] initWithFrame:self.view.bounds];
// 顶部导航面板展示开关，默认打开
self.navView.navigationPanelEnabled = YES;
```

#### 2、其他面板相关元素

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, assign) NSUInteger panelTopGap | 导航面板顶部空隙距离（默认全屏避开状态栏，取值范围 [0,100]） |
| @property (nonatomic, assign) BOOL navigationPanelEnabled | 是否展示顶部导航面板（默认 YES） |
| @property (nonatomic, assign) BOOL guidedLaneEnabled | 3D 车头朝上/2D 地图朝北模式下显示路口车道线（默认 YES；全览模式强制隐藏） |
| @property (nonatomic, assign) BOOL showUIElements | 是否显示界面元素（默认 NO，不包含导航面板） |
| @property (nonatomic, assign) BOOL showOverviewButton | 是否显示全览/退出全览切换按钮（默认 NO） |
| @property (nonatomic, assign) BOOL showBottomToolbar | 是否显示底部工具栏（包含退出、剩余距离时间等信息，默认 NO） |
| @property (nonatomic, assign) BOOL showZoomLevelControl | 是否显示缩放控件（默认 NO） |
| @property (nonatomic, assign) BOOL showToast | 是否显示提示（GPS 状态、路线切换等，默认 NO） |
| @property (nonatomic, assign) BOOL showCurrentSpeedView | 是否显示当前车速（默认 NO） |
| @property (nonatomic, assign) BOOL showRouteRefreshButton | 是否显示路线刷新按钮（默认 NO，since 5.2.5） |
| @property (nonatomic, assign) BOOL showTrafficBar | 是否显示路况光柱图（默认 NO） |
| @property (nonatomic, readonly, nullable) [TNKNaviTrafficBarWidget](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_navi_traffic_bar_widget.html) *trafficBar | 光柱图实例（showTrafficBar 为 YES 时有效） |
| @property (nonatomic, assign) BOOL showRoadTypeButton | 是否显示主辅路切换按钮（默认 NO） |
| @property (nonatomic, assign) BOOL showLimitSpeedAndCurrentRoadNameView | 是否显示限速和当前路名（默认 NO） |
| @property (nonatomic, assign) BOOL showSmartLocView | 是否显示智能定位（默认 NO，since 5.2.2） |
| @property (nonatomic, assign) BOOL showMapTrafficButton | 是否显示实时路况切换按钮（默认 NO） |
| @property (nonatomic, assign) BOOL showServiceAreaInfo | 是否显示高速休息区信息（默认 NO） |

#### 3、自定义UI的数据来源

可通过TNKDriveNavDelegate去获取导航信息数据回调，TNKDriveNavigationData包含自定义导航面板所需要的全部信息

```objc
/**
 * @brief 获取导航面板信息
 * @param manager manager
 * @param navigationData 导航面板信息
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager updateNavigationData:(TNKDriveNavigationData *)navigationData;
```

TNKDriveNavigationData：导航面板数据类，包含路名，距离，时间等数据

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, readonly, nullable) NSString *nextRoadName | 下一段路名 |
| @property (nonatomic, readonly) NSString *currentRoadName | 当前路名 |
| @property (nonatomic, readonly, nullable) NSString *exitName | 高速出口名称 |
| @property (nonatomic, readonly, nullable) NSString *entranceName | 高速入口名称 (since 5.4.3) |
| @property (nonatomic, readonly) int nextDistanceLeft | 到下一个转向点的距离（单位：米） |
| @property (nonatomic, readonly) int totalDistanceLeft | 剩余总距离（单位：米） |
| @property (nonatomic, readonly) int totalTimeLeft | 剩余总时间（单位：分钟） |
| @property (nonatomic, readonly) NSArray&lt;[TNKNavToWayPointInfo](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_nav_to_way_point_info.html) *> *waypoints | 剩余途径点信息 |
| @property (nonatomic, readonly) int limitSpeed | 限速值（单位：公里/小时） |
| @property (nonatomic, readonly) BOOL isOverSpeed | UI是否需要做超速警告 (since 5.3.5) |
| @property (nonatomic, readonly) int currentSpeed | 当前速度值（单位：公里/小时），负值无效 |
| @property (nonatomic, readonly) UIImage *intersectionImage | 当前路口转向箭头图片 |
| @property (nonatomic, readonly) int intersectionType | 当前路口转向类型 (since 5.4.1) |
| @property (nonatomic, readonly, nullable) UIImage *nextIntersectionImage | 下一个路口箭头图片（两个转弯动作很近时有效） |
| @property (nonatomic, readonly, nullable) NSString *nextNextRoadName | 下下一个道路名（两个转弯动作很近时有效） |
| @property (nonatomic, readonly, nullable) [TNKSpeedMonitorStatus](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_speed_monitor_status.html) *speedMonitorStatus | 区间测速更新状态 (since 5.2.5) |
| @property (nonatomic, readonly, nullable) TNKElectronicEyeInfo *electronicEyeInfo | 摄像头信息 |
| @property (nonatomic, readonly) int remainTrafficLightCount | 实时剩余红绿灯个数 (since 5.2.8) |
| @property (nonatomic, readonly, nullable) [TNKHighwayFacilityInfo](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_highway_facility_info.html) *highwayFacilityInfo | 前方高速休息区/收费站信息 (since 6.0.0) |
| @property (nonatomic, readonly) BOOL isShowingTipsMap | 当前是否有Tips放大图 (since 5.3.7) |
| @property (nonatomic, readonly, nullable) NSString *tipsText | Tips放大图信息（用于顶部进度条） (since 5.3.7) |
| @property (nonatomic, readonly) int tipsRemainingDistance | Tips放大图剩余距离（单位：米） (since 5.3.7) |
| @property (nonatomic, readonly) int passedTime | 本次导航已行驶时间（单位：秒） |
| @property (nonatomic, readonly) int passedDistance | 本次导航已行驶里程（单位：米） |
| @property (nonatomic, readonly) [TNKNavRestrictionInfo](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_nav_restriction_info.html) *navRestrictionInfo | 前方违反交规的信息 |

### 3.11 驾车导航控制

最后更新时间:2026-06-11

---

驾车导航控制主要由 `TNKDriveNavManager` 提供，通用导航启停和重算路能力继承自 `TNKBaseNavManager`。使用前需要先完成隐私合规设置、Key 配置和路径规划。

#### 一、接口总览

```objc
@interface TNKDriveNavManager : TNKBaseNavManager

+ (instancetype)sharedInstance;

/// 是否开启导航过程中的备选路线，默认NO
@property (nonatomic, assign, getter=isMultiRoutesEnabled) BOOL multiRoutesEnabled;

/// 是否自动处理偏航，默认YES
@property (nonatomic, assign) BOOL autoHandleOffrouteEnabled;

/// 开启导航时是否展示初始算路的备选路线，默认NO
@property (nonatomic, assign) BOOL showMultiRoutesWhenStartNav;

/// 导航播报模式，默认标准模式
@property (nonatomic, assign) TNKNavTTSMode ttsMode;

/// 路径规划缓存数 [1, 8]，默认1
@property (nonatomic, assign) int routePlanCacheSize;

/// 当前正在导航时的主路线数据。非导航时为nil
@property (nonatomic, readonly, nullable) TNKDriveNavRoute *curNavRoute;

/// 当前正在导航时的伴随路线数据。非导航时为空
@property (nonatomic, readonly, nullable) NSArray<TNKDriveNavRoute *> *backupNavRoutes;

/// 途经点移除策略，需要在开启导航前设置
@property (nonatomic, assign) TNKWaypointRemovedStrategy waypointRemovedStrategy;

/// 导航事件DataSource
@property (nonatomic, weak, nullable) id<TNKDriveNavDataSource> navDataSource;

- (void)registerNavDelegate:(id<TNKDriveNavDelegate>)navDelegate;
- (void)unregisterNavDelegate:(id<TNKDriveNavDelegate>)navDelegate;
- (void)unregisterAllNavDelegates;

- (TNKSearchTask * _Nullable)searchRoutesWithRequest:(TNKDriveRouteRequest *)request
                                          completion:(void (^)(TNKDriveRouteSearchResult * _Nullable searchResult,
                                                               NSError * _Nullable error))completion;

- (int)changeToBackupRoute:(NSString *)routeID;
- (int)deleteBackupRoute:(NSString *)routeID;
- (void)deleteAllBackupRoutes;

- (void)requestTts;
- (void)setDestArriveOffRouteRadius:(int)destArriveRadius destOffRouteRadius:(int)destOffRouteRadius;

@end
```

通用导航控制接口：

```objc
@interface TNKBaseNavManager : NSObject

@property (nonatomic, readonly, getter=isRunning) BOOL running;
@property (nonatomic, strong, nullable) id<TNKAudioPlayerProtocol> audioPlayer;
@property (nonatomic, readonly) id<TNKLocationSimulator> locationSimulator;

- (BOOL)startNavWithIndex:(NSUInteger)index;
- (BOOL)startNavWithRouteID:(NSString *)routeID;
- (BOOL)setNaveRoutePlanCacheSize:(int)routePlanCacheSize;
- (void)stopNav;
- (void)rerouteWithParam:(TNKRerouteParam *)rerouteParam;

@end
```

#### 二、基本使用

```objc
TNKDriveNavManager *manager = [TNKDriveNavManager sharedInstance];
manager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
manager.ttsMode = TNKNavTTSModeDefault;
manager.multiRoutesEnabled = YES;
manager.autoHandleOffrouteEnabled = YES;
manager.routePlanCacheSize = 3;

[manager registerNavDelegate:self];

[manager searchRoutesWithRequest:request completion:^(TNKDriveRouteSearchResult * _Nullable result, NSError * _Nullable error) {
    if (error) {
        return;
    }

    [manager startNavWithIndex:0];
}];
```

也可以使用路线 ID 开启导航：

```objc
[manager startNavWithRouteID:@"route_id"];
```

#### 三、模拟导航

```objc
manager.locationSimulator.enabled = YES;
[manager startNavWithIndex:0];
```

#### 四、结束导航

```objc
[manager stopNav];
```

#### 五、备选路线控制

```objc
// 切换到指定备选路线
int changeCode = [manager changeToBackupRoute:@"route_id"];

// 删除指定备选路线
int deleteCode = [manager deleteBackupRoute:@"route_id"];

// 删除全部备选路线
[manager deleteAllBackupRoutes];
```

返回码含义：`0` 成功，`1` 目标路线已经是导航主路线，`2` 未找到对应路线，`3` 当前非导航状态。

#### 六、终点判达和偏航控制

终点偏航半径需要在导航前设置，参数有效条件为 `destArriveRadius >= 30 && destArriveRadius <= destOffRouteRadius`。

```objc
[manager setDestArriveOffRouteRadius:50 destOffRouteRadius:100];
```

如果关闭自动偏航处理，需要在 `driveNavManager:didOnOffRoute:` 回调中自行发起重算路。

```objc
manager.autoHandleOffrouteEnabled = NO;

- (void)driveNavManager:(TNKDriveNavManager *)manager didOnOffRoute:(TNKRerouteReason)rerouteReason {
    TNKOffCourseRerouteParam *param = [[TNKOffCourseRerouteParam alloc] init];
    [manager rerouteWithParam:param];
}
```

### 3.12 导航地图控制项

最后更新时间:2025-03-25

---

开发者在TNKDriveNavView中可以控制导航地图的模式如下：

#### 1、自动比例尺开关

```objc
/**
 * @brief 设置导航地图是否开启自动缩放比例尺功能，默认开启。
 *        开启之后，3D车头朝上、2D地图朝北模式会在路口处自动调整地图zoomlevel和overlooking，以提供最佳视野通过路口。
 * @since 5.2.5
 */
@property (nonatomic, getter=isAutoScaleEnabled) BOOL autoScaleEnabled;

/**
 * @brief 自动缩放比例尺功能中，可设置最小zoomlevel，默认15， 取值范围[14, 17] 。
 * @since 5.2.9.6
 */
@property (nonatomic, assign) CGFloat autoScaleMinZoomLevel;
```

#### 2、地图上的路况开关

```objc
/**
 * @brief 设置导航地图是否显示实时路况,不影响showMapTrafficButton的逻辑
 */
@property (nonatomic, assign) BOOL showTraffic;
```

#### 3、地图日夜间模式切换

![](https://p.qpic.cn/lbsconsole/0/ec75a32b85df71b757ae5bdf8e2a3e49/0)![](https://p.qpic.cn/lbsconsole/0/fdb3a028749e24ef1c16e75bfe4d4dc5/0)

```objc
/**
 *  @brief 地图日夜间模式切换策略. 包括自动切换、始终白天、始终黑夜3种模式. 默认为日夜状态自动切换.
 */
@property (nonatomic, assign) TNKNavDayNightMode dayNightMode;
```

TNKNavDayNightMode详情如下：

```objc
typedef enum _TNKNavDayNightMode
{
    TNKNavDayNightModeAuto        = 0,      ///< 自动切换
    TNKNavDayNightModeAlwaysDay   = 1,      ///< 始终白天
    TNKNavDayNightModeAlwaysNight = 2       ///< 始终黑夜
} TNKNavDayNightMode;                       ///< 导航地图的日夜间模式
```

在TNKDriveNavViewDelegate中，

```objc
/**
 * @brief 获取日夜状态改变回调.
 * @param navView 驾车地图
 * @param status 日夜状态
 */
- (void)navView:(TNKBaseNavView *)navView didChangeDayNightStatus:(TNKNavDayNightStatus)status;
```

#### 4、导航视角模式

![](https://p.qpic.cn/lbsconsole/0/e2bc70dbe09fc63daa6bc99848c3ef35/0)![](https://p.qpic.cn/lbsconsole/0/e72b14c5c4ad6d5812f1740efdd926b4/0)![](https://p.qpic.cn/lbsconsole/0/e482071733ad2a716973ebadcc948efb/0)

```objc
/**
 *  @brief 导航视角模式. 导航模式包括3D车头朝上、2D地图朝北、全览和剩余全览4种模式. 默认为3D车头朝上模式.
 *         导航状态下使用手势操作地图时触发非锁车模式，地图不跟随自车点移动 ；在手势操作结束后一段时间切换回之前的导航模式.
 *         该时间可由followDelay设定,默认回弹时间为5秒。
 */
@property (nonatomic, assign) TNKNavUIMode navUIMode;
```

TNKNavUIMode详情如下：

```objc
typedef enum _TNKNavUIMode
{
    TNKNavUIMode3DTowardsUp       = 0,      ///< 3D 车头朝上
    TNKNavUIMode2DMapTowardsNorth = 1,      ///< 2D 地图朝北
    TNKNavUIModeOverview          = 2,      ///< 全览模式
    TNKNavUIModeRemainingOverview = 3       ///< 剩余全览模式
} TNKNavUIMode;                             ///< 导航地图的导航模式
```

在TNKDriveNavViewDelegate中，

```objc
/**
 * @brief 获取导航模式改变回调.
 * @param navView 驾车地图
 * @param mode 导航模式
 */
- (void)navView:(TNKBaseNavView *)navView didChangeUIMode:(TNKNavUIMode)mode followed:(BOOL)followed;
```

#### 5、路线上的电子眼

![](https://p.qpic.cn/lbsconsole/0/2a294e56b00b43d49ae4e2af0be687dd/0)

```objc
/**
 *  @brief 设置是否展示路线上的电子眼.默认值为YES。
 *         电子眼标识在3D车头朝上和2D地图朝北模式下会默认显示, 在全览模式和剩余全览模式下会隐藏.
 */
@property (nonatomic, assign) BOOL cameraMarkerEnabled;

/**
 * @brief 电子眼上是否展示剩余距离。默认为NO
 * @since 6.0.0
 */
@property (nonatomic, assign) BOOL showDistanceOnCamera;
```

#### 6、路线上的红绿灯

![](https://p.qpic.cn/lbsconsole/0/c139caa529afa3fb01539cc68994de75/0)

```objc
/**
 * @brief 是否隐藏路线上的红绿灯，默认为NO。
 * @since 5.4.0.6
 */
@property (nonatomic, assign) BOOL routeTrafficLightHidden;
```

#### 7、路线上的拥堵气泡

![](https://p.qpic.cn/lbsconsole/0/e73e6ae5020a9010afbd8d281433af2f/0)

```objc
/**
 *  @brief 设置显示/隐藏路况气泡.该方法用于导航状态下控制显示/隐藏导航路线上的路况气泡. 默认为YES
 *         路况气泡在3D车头朝上和2D地图朝北模式下会显示, 在全览模式和剩余全览模式下会隐藏.
 *  @since 5.2.5
 */
@property (nonatomic, assign) BOOL trafficBubbleEnabled;
```

### 3.13 导航地图个性化

最后更新时间:2025-03-25

---

开发者可以自定义下图中标出的导航样式

![](https://p.qpic.cn/lbsconsole/0/b07fe65cce1a3a217cb9dd214346f87b/0)

![](https://p.qpic.cn/lbsconsole/0/ee54ed9d119d98139abfe0fc6b10ab9d/0)

在TNKDriveNavView类中定义如下：

#### 1、自定义自车点以及自车点罗盘

```objc
/**
 *  @brief 更新自车点样式。 置为nil则重新使用默认资源
 *  @param userLocationPresentation 自车点样式
 */
- (void)updateUserLocationPresentation:(TNKUserLocationPresentation * _Nullable)userLocationPresentation;
```

`TNKUserLocationPresentation`详情如下：

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, strong, nullable)[TNKUserLocationConfig](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_user_location_config.html) *dayUserLocationConfig | 日间自车点配置。为null则使用默认 |
| @property (nonatomic, strong, nullable)[TNKUserLocationConfig](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_user_location_config.html) *nightUserLocationConfig | 夜间自车点配置。为null则使用默认 |

#### 2、自定义起终点、途径点样式

```objc
/**
 *  @brief 更新起点样式。 置为nil则重新使用默认资源
 *  @param originMarkerPresentation 起点样式
 */
- (void)updateOriginMarkerPresentation:(TNKODMarkerPresentation * _Nullable)originMarkerPresentation;

/**
 *  @brief 更新起点样式。 置为nil则重新使用默认资源
 *  @param destinationMarkerPresentation 起点样式
 */
- (void)updateDestinationMarkerPresentation:(TNKODMarkerPresentation * _Nullable)destinationMarkerPresentation;

/**
 *  @brief 配置途径点UI属性. 该方法用于配置导航时途径点UI属性, 非导航时进行配置会在导航发起后生效。
 *         key为路径规划时设置的途经点的唯一标识，即TNKSearchNaviPoi的searchUID。
 *         入参设置为nil时，使用默认的途经点资源图片
 *  @since 6.0.0
 *  @param waypointMarkerPresentationDictionary 途经点样式
 */
- (void)updateWaypointMarkerPresentation:(NSDictionary<NSString *, TNKWaypointMarkerPresentation *> * _Nullable)waypointMarkerPresentationDictionary;
```

`TNKODMarkerPresentation`详情如下

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, strong, nullable) UIImage *bubbleImage | 设置起终点气泡图标. 设置为nil则隐藏默认资源 |
| @property (nonatomic, strong, nullable) UIImage *circleImage | 设置起终点圆盘图标. 设置为nil则隐藏默认资源 |

`TNKWaypointMarkerPresentation`详情如下

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, strong, nullable) UIImage *bubbleImage | 设置起气泡图标. 设置为nil则隐藏默认资源 |

#### 3、自定义导航路线、伴随路线的路况颜色、宽度、路线箭头间距

```objc
/**
 *  @brief 更新路线样式配置
 *  @param routeConfig 路线样式配置
 */
- (void)updateRouteConfig:(TNKRouteConfig *)routeConfig;
```

`TNKRouteConfig`详情如下

| 属性 | 说明 |
| --- | --- |
| @property(nonatomic, strong, readonly) [TNKRouteLineConfig](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_route_line_config.html) *mainRouteColorConfig | 导航主路线样式配置 |
| @property(nonatomic, strong, readonly) [TNKRouteLineConfig](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_route_line_config.html) *accompanyRouteColorConfig | 导航伴随路线样式配置 |
| @property (nonatomic, assign) CGFloat flowArrowGap | 导航过程中路况线上的箭头密度.需在导航开始前设置. 默认值是100（since 5.2.3.1） |

### 3.14 路口放大图以及车道线

最后更新时间:2025-03-25

---

开发者可以设置放大图出现的位置、大小，与此同时需要调整车道线的位置

#### 一、路口放大图

路口放大图相关属性和方法在`TNKDriveNavView`中

| 属性 | 说明 |
| --- | --- |
| @property (nonatomic, assign) BOOL enlargedMapEnabled | 3D车头朝上/2D地图朝北模式下显示路口放大图（默认YES；全览模式强制隐藏） |
| @property (nonatomic, assign) CGRect enlargedMapRect | 路口放大图位置（仅origin.x/origin.y/width生效，高度由enlargedMapAspect决定，修改后下次生效） |
| @property (nonatomic, assign) CGFloat enlargedMapAspect | 路口放大图宽高比（范围[1.0, 2.0]，默认值 kTNKEnlargedIntersectionAspect） |
| @property (nonatomic, assign) BOOL showEnlargedMapProgressView | 路口放大图顶部进度条是否展示（默认YES） |
| - (void)removeCurrentEnlargedMap | 移除当前展示的路口放大图（since 6.0.0） |

`kTNKEnlargedIntersectionAspect`详情如下

```objc
// 路口放大图宽高比
const float kTNKEnlargedIntersectionAspect = (355.0 / 282.0);
```

`TNKDriveNavViewDelegate`中路口放大图相关方法

```objc
/**
 * @brief 展示路口放大图的回调
 * @since 5.2.7
 * @param  navView 驾车地图
 */
- (void)navViewDidShowEnlargedMap:(TNKDriveNavView *)navView;

/**
 * @brief 隐藏路口放大图的回调
 * @since 5.2.7
 * @param  navView 驾车地图
 */
- (void)navViewDidHideEnlargedMap:(TNKDriveNavView *)navView;
```

#### 二、车道线

`TNKDriveNavView`中车道线相关方法

```objc
/**
 *  @brief 设置在3D车头朝上和2D地图朝北模式下 显示/隐藏路口车道线. 默认为YES
 *         注意不管此参数如何设置，在全览模式和剩余全览模式下都会隐藏.
 */
@property (nonatomic, assign) BOOL guidedLaneEnabled;
```

自定义车道线样式可以使用`TNKDriveNavDelegate`中的回调:

```objc
/**
 * @brief 显示车道信息回调.
 * @since 5.3.3
 * @param manager manager
 * @param laneInfo 车道信息回调.
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager showGuidedLaneInfo:(TNKLaneInfo *)laneInfo;

/**
 * @brief 隐藏车道线回调.
 * @param manager manager
 */
- (void)driveNavManagerHideGuidedLaneInfo:(TNKDriveNavManager *)manager;
```

相关属性详情见：[TNKLaneInfo](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_lane_info.html),[TNKDriveNavManager](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_drive_nav_manager.html)

### 3.15 伴随路线

最后更新时间:2025-03-25

---

#### 一、开启伴随路线

TNKDriveNavManager中导航过程中备选路线开关

```objc
/**
 *  @brief 是否开启导航过程中的备选路线. 默认关闭.
 */
@property (nonatomic, assign, getter=isMultiRoutesEnabled) BOOL multiRoutesEnabled;
```

#### 二、监听TNKDriveNavDelegate中关于伴随路线的回调

```objc
/**
 * @brief 开启多路线功能时，删除备选路线的回调.
 * @since 5.2.6
 * @param manager manager
 * @param deletedRouteIDs 删除掉的路线ID数组
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
  didDeleteBackupRoutes:(NSArray<NSString *> *)deletedRouteIDs;

/**
 * @brief 开启多路线功能时，补充了备选路线的回调.
 * @since 5.2.6
 * @param manager manager
 * @param backupRoutes 补充的备选路线数组
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager
     didAddBackupRoutes:(NSArray<TNKDriveRoute *> *)backupRoutes;
	 
/**
 * @brief 更新路线路况数据回调. 具体信息可通过manager.curNavRoute.curTrafficItems取得最新的路况数据；通过manager.backupNavRoutes获取伴随路线的路况信息
 *
 * @param manager manager
 */
- (void)driveNavManagerDidUpdateRotueTraffic:(TNKDriveNavManager *)manager;
```

相关类型详情见：[TNKDriveNavManager](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_drive_nav_manager.html),[TNKDriveRoute](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_drive_route.html)

#### 三、切换至伴随路线

```objc
/**
 * @brief 导航过程中切换至备选路线.
 * @since 5.2.6
 * @param routeID 要切换到的路线id
 * @return 状态码。 0:成功； 1: 此路线已经是导航主路线；2:没找到对应的路线；3: 当前非导航状态，无法切换
 */
- (int)changeToBackupRoute:(NSString *)routeID;
```

#### 四、删除伴随路线

TNKDriveNavManager中定义

```objc
/**
 * @brief 导航过程中删除某备选路线.
 * @since 5.2.6
 * @param routeID 路线id
 * @return 状态码。 0:成功； 1: 此路线已经是导航主路线；2:没找到对应的路线；3: 当前非导航状态，无法删除
 */
- (int)deleteBackupRoute:(NSString *)routeID;

/**
 * @brief 导航过程中删除所有备选路线
 * @since 6.0.0
 */
- (void)deleteAllBackupRoutes;
```

#### 五、展示、隐藏伴随路线

在TNKDriveNavView类中定义如下：

```objc
/**
 * @brief 设置是否隐藏备选路线，默认为NO。
 *        当backupRouteIDs传入数值，则展示隐藏操作作用于具体的路线；当backupRouteIDs为空时，则展示隐藏操作作用于当前以及以后的伴随路线
 * @param hidden 是否隐藏备选路线
 * @param backupRouteIDs 需要操作的备选路线id数组
 */
- (void)setBackupRoutesHidden:(BOOL)hidden backupRouteIDs:(NSArray<NSString *> * _Nullable)backupRouteIDs 
```

### 3.16 摩托车导航路径规划

最后更新时间:2026-06-11

---

#### 摩托车路径规划

摩托车导航的路径规划相比普通驾车路径规划，需要设置摩托车参数。

##### 一、算路参数

TNKDriveRouteRequest->TNKDriveRouteSearchOption中摩托车导航如下为必填项：

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| carNumber |  | NSString | 否 | 车牌号 |
| motoSearchOption |  | [TNKMotoSearchOption](https://mapapi.qq.com/sdk/navi/iOS/docs/7_3_0/interface_t_n_k_moto_search_option.html) | 是 | 摩托车参数 |
|  | energyType | [TNKEnergyType](https://mapapi.qq.com/sdk/navi/iOS/docs/7_3_0/_t_n_k_drive_common_obj_8h.html#a9ee7b00a4993294d2d66f4004ac03928) | 是 | 摩托车能源类型 |
|  | engineDisplacement | int | 是 | 摩托车排量，单位：cc |

##### 二、示例

```Objc
- (void)searchRoutes{
    // 起点
    TNKSearchNavPoint *start = [[TNKSearchNavPoint alloc] init];
    // 终点
    TNKSearchNavPoint *end = [[TNKSearchNavPoint alloc] init];
    
    start.coordinate = self.startAnnotation.coordinate; 
    end.coordinate = self.endAnnotation.coordinate; 
    
    // 路线规划策略
    TNKDriveRouteSearchOption *option = [[TNKDriveRouteSearchOption alloc] init];
    // 摩托车参数
    TNKMotoSearchOption *motoOption = [[TNKMotoSearchOption alloc] init];
    motoOption.energyType = TNKEnergyTypeGasoline; // 能源类型
    motoOption.engineDisplacement = 100;           // 排量，单位cc
    option.motoSearchOption = motoOption;

    // 算路参数
    TNKDriveRouteRequest *request = [[TNKDriveRouteRequest alloc] init];
    request.origin = start;
    request.destination = end;
    request.searchOption = option;
    
    // 发起导航路线规划
    [self.navManager searchRoutesWithRequest:request completion:^(TNKDriveRouteSearchResult *result, NSError *error){
        NSLog(@"返回路线总条数：%ld",result.routes.count);
        if (error) {
            NSLog(@"error = %@",error.description);
        }
        else{
            for(int i=0;i<result.routes.count;i++){
                NSLog(@"返回路线id：%@",result.routes[i].routeID);
            }
            TNKDriveRouteSearchResult *oneresult = result;
            [self.allresults addObject:oneresult];
        }
    }];
}
```

### 3.17 货车路径规划

最后更新时间:2025-03-25

---

货车导航的路径规划相比普通驾车路径规划，需要设置货车参数。

#### 一、算路参数

TNKDriveRouteRequest->TNKDriveRouteSearchOption中货车导航如下为必填项：

| 参数 |  | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- | --- |
| carNumber |  | NSString | 是 | 车牌号 |
| truckSearchOption |  | [TNKTruckSearchOption](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/interface_t_n_k_truck_search_option.html) | 是 | 货车参数 |
|  | truckType | [TNKTruckType](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a35224b90bf6f50f5a3dee5f6dd8a7314) | 是 | 货车类型 |
|  | length | float | 是 | 长度，单位：m |
|  | width | float | 是 | 长度，单位：m |
|  | height | float | 是 | 长度，单位：m |
|  | weight | float | 是 | 总重量，单位：吨 |
|  | load | float | 是 | 核定载重，单位：吨 |
|  | axisCount | int | 是 | 轴数 |
|  | axisLoad | int | 是 | 轴重,单位：吨 |
|  | trailerType | [TNKTruckTrailerType](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a35224b90bf6f50f5a3dee5f6dd8a7314) | 是 | 拖车类型 |
|  | plateColor | [TNKTruckPlateColor](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a74afdcfe143ba1b5643de3cd70dae074) | 是 | 车牌颜色。1.蓝牌；2.黄牌；3.黑牌; 4.白牌; 5.绿牌(新能源、农用车)；6.黄绿 |
|  | energyType | [TNKEnergyType](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a9ee7b00a4993294d2d66f4004ac03928) | 是 | 能源类型 |
|  | functionType | [TNKTruckFunctionType](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a266f1ad5ea66e7158d05c6f04e5abf7e) | 是 | 功能类型 |
|  | emissionStandard | [TNKEmissionStandard](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a5b8e8a116de536a25293c5ff1039c817) | 是 | 尾气排放标准 |
|  | passType | [TNKTruckPassType](https://mapapi.qq.com/sdk/navi/iOS/docs/6_8_3/_t_n_k_drive_common_obj_8h.html#a380c2009616c48d2ec5841944a4b7b10) | 是 | 通行证类型 |

#### 二、示例

```Objc
- (void)searchRoutes{
    // 起点
    TNKSearchNavPoint *start = [[TNKSearchNavPoint alloc] init];
    // 终点
    TNKSearchNavPoint *end = [[TNKSearchNavPoint alloc] init];
    
    start.coordinate = self.startAnnotation.coordinate; //
    end.coordinate = self.endAnnotation.coordinate; //
    
    // 路线规划策略
    TNKDriveRouteSearchOption *option = [[TNKDriveRouteSearchOption alloc] init];
    // 算路参数
    TNKDriveRouteRequest *request = [[TNKDriveRouteRequest alloc] init];
    request.origin = start;
    request.destination = end;
    request.searchOption = option;
    
    // 发起驾车导航路线规划
    [self.navManager searchRoutesWithRequest:request completion:^(TNKDriveRouteSearchResult *result, NSError *error){
        NSLog(@"返回路线总条数：%ld",result.routes.count);
        if (error) {
            NSLog(@"error = %@",error.description);
        }
        else{
            for(int i=0;i<result.routes.count;i++){
                NSLog(@"返回路线id：%@",result.routes[i].routeID);
            }
            TNKDriveRouteSearchResult *oneresult = result;
            [self.allresults addObject:oneresult];
        }
    }];
}
```

### 3.18 快速开始

最后更新时间:2026-06-11

---

#### 步行导航快速开始

步行导航的基础流程包括：初始化、路径规划、开启导航、结束导航。步行导航使用 `TNKWalkNavManager` 控制导航流程，使用 `TNKWalkNavView` 展示默认导航 UI。

##### 一、初始化

调用任何导航能力前，需要先完成地图 SDK 和导航 SDK 的隐私合规设置，并配置 Key。

```objc
#import <QMapKit/QMapKit.h>
#import <TencentNavKit/TencentNavKit.h>

[[QMapServices sharedServices] setPrivacyAgreement:YES];
[[TNKNavServices sharedServices] setPrivacyAgreement:YES];
[QMapServices sharedServices].APIKey = @"您的key";
[TNKNavServices sharedServices].key = @"您的key";
```

初始化步行导航管理类和导航视图：

```objc
self.walkManager = [TNKWalkNavManager sharedInstance];
self.walkManager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
self.walkManager.ttsMode = TNKNavTTSModeDefault;
self.walkManager.navDataSource = self;
[self.walkManager registerNavDelegate:self];

self.walkNavView = [[TNKWalkNavView alloc] initWithFrame:self.view.bounds];
self.walkNavView.showUIElements = YES;
self.walkNavView.showBottomToolbar = YES;
self.walkNavView.showOverviewButton = YES;
self.walkNavView.showToast = YES;
self.walkNavView.delegate = self;
[self.view addSubview:self.walkNavView];

[self.walkManager registerNavDelegate:self.walkNavView];
```

##### 二、路径规划

步行导航使用通用 `TNKRouteRequest`。起点、终点使用 `TNKSearchNavPoint`，可按需设置途经点。

```objc
TNKSearchNavPoint *origin = [[TNKSearchNavPoint alloc] init];
origin.coordinate = CLLocationCoordinate2DMake(39.926296, 116.309901);
origin.title = @"起点";

TNKSearchNavPoint *destination = [[TNKSearchNavPoint alloc] init];
destination.coordinate = CLLocationCoordinate2DMake(39.917834, 116.397271);
destination.poiID = @"8314157447236438749";
destination.title = @"天安门广场";

TNKRouteRequest *request = [[TNKRouteRequest alloc] init];
request.origin = origin;
request.destination = destination;
// 7.6.0 起步行导航支持途经点
// request.waypoints = @[waypoint];

[self.walkManager searchRoutesWithRequest:request completion:^(TNKWalkRouteSearchResult * _Nullable result, NSError * _Nullable error) {
    if (error) {
        return;
    }

    // result.routes 最多返回三条路线
    [self.walkManager startNavWithIndex:0];
}];
```

##### 三、开启模拟导航

测试阶段可使用定位模拟器。

```objc
self.walkManager.locationSimulator.enabled = YES;
[self.walkManager startNavWithIndex:0];
```

##### 四、结束导航

```objc
[self.walkManager stopNav];
```

### 3.19 步行路径规划

最后更新时间:2026-06-11

---

步行路径规划根据起点、终点和途经点生成步行路线。接口由 `TNKWalkNavManager` 提供，入参为通用 `TNKRouteRequest`。

```objc
- (TNKSearchTask * _Nullable)searchRoutesWithRequest:(TNKRouteRequest *)request
                                          completion:(void (^)(TNKWalkRouteSearchResult * _Nullable searchResult,
                                                               NSError * _Nullable error))completion;
```

#### 一、算路参数

| 参数 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| origin | TNKSearchNavPoint | 是 | 起点，一般使用当前定位点 |
| destination | TNKSearchNavPoint | 是 | 终点，可设置坐标、POI ID 和名称 |
| waypoints | NSArray&lt;TNKSearchNavPoint *> | 否 | 途经点数组。7.6.0 起步行导航支持途经点 |

`TNKSearchNavPoint` 参数：

| 参数 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| coordinate | CLLocationCoordinate2D | 是 | 经纬度坐标 |
| poiID | NSString | 否 | POI ID。当目的地有引导点数据时，可获得更优终点引导 |
| title | NSString | 否 | 点位名称 |
| adsorbType | TNKSearchNavPointAdsorbType | 否 | 起终点吸附逻辑 |
| searchUID | NSString | 否 | 途经点唯一标识，设置途经点样式或识别途经点时建议传入 |

#### 二、算路结果

`TNKWalkRouteSearchResult` 返回路线数组：

```objc
@interface TNKWalkRouteSearchResult : NSObject

@property (nonatomic, readonly) NSArray<TNKWalkRoute *> *routes;

@end
```

`TNKWalkRoute` 主要字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| recommendReason | NSString | 路线标签，比如时间短、距离短 |
| routePoints | NSArray&lt;TNKCoordinatePoint *> | 路线点串 |
| routeID | NSString | 路线 ID，可用于 `startNavWithRouteID:` |
| totalDistance | int | 总距离，单位米 |
| totalTime | int | 总预计时间，单位分钟 |
| trafficLightCount | int | 路线红绿灯个数 |
| origin | TNKSearchNavPoint | 导航起点 |
| destination | TNKSearchNavPoint | 导航终点 |
| segmentItems | NSArray&lt;TNKSegmentItem *> | 路线分段路况数据 |
| milestones | NSArray&lt;TNKRouteMilestone *> | 里程碑 |
| waypoints | NSArray&lt;TNKNavToWayPointInfo *> | 途经点信息 |

#### 三、示例

```objc
TNKRouteRequest *request = [[TNKRouteRequest alloc] init];
request.origin = origin;
request.destination = destination;

[self.walkManager searchRoutesWithRequest:request completion:^(TNKWalkRouteSearchResult * _Nullable result, NSError * _Nullable error) {
    if (error) {
        return;
    }

    TNKWalkRoute *route = result.routes.firstObject;
    NSLog(@"routeID=%@ distance=%d time=%d", route.routeID, route.totalDistance, route.totalTime);
}];
```

### 3.20 导航控制与事件回调

最后更新时间:2026-06-11

---

#### 步行导航控制与事件回调

步行导航由 `TNKWalkNavManager` 控制，通用启停、模拟导航、重算路能力继承自 `TNKBaseNavManager`。

##### 一、导航控制

```objc
TNKWalkNavManager *manager = [TNKWalkNavManager sharedInstance];
manager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
manager.ttsMode = TNKNavTTSModeDefault;
manager.navDataSource = self;

[manager registerNavDelegate:self];

// 算路成功后按路线序号开启导航
[manager startNavWithIndex:0];

// 或按路线 ID 开启导航
[manager startNavWithRouteID:@"route_id"];

// 结束导航
[manager stopNav];
```

导航中可通过 `rerouteWithParam:` 主动重算路。步行导航支持修改途经点、修改目的地、修改途经点与目的地等通用重算路参数。

```objc
TNKDestinationRerouteParam *param = [[TNKDestinationRerouteParam alloc] init];
param.destination = newDestination;
[manager rerouteWithParam:param];
```

##### 二、默认 UI 控制

`TNKWalkNavView` 可展示默认导航 UI，并支持基础组件显隐控制。

```objc
self.walkNavView.showUIElements = YES;
self.walkNavView.showOverviewButton = YES;
self.walkNavView.showBottomToolbar = YES;
self.walkNavView.showToast = YES;
self.walkNavView.showRouteRefreshButton = YES;
self.walkNavView.showSettingButton = YES;
self.walkNavView.showExitButton = YES;

// 7.6.0 起支持路线红绿灯倒计时隐藏开关，默认NO，即展示
self.walkNavView.lightCountDownTimerHidden = NO;
```

也可以通过 `TNKUIComponentConfig` 批量配置 UI 组件。

```objc
TNKUIComponentConfig *config = [self.walkNavView getUIComponentConfig];
// 按业务需要修改config后写回
[self.walkNavView setUIComponentConfig:config];
```

##### 三、事件回调

注册 `TNKWalkNavDelegate` 后可接收导航事件。

```objc
[manager registerNavDelegate:self];
```

常用回调如下：

```objc
- (void)walkNavManagerDidStart:(TNKWalkNavManager *)manager;

- (void)walkNavManagerDidStop:(TNKWalkNavManager *)manager;

- (void)walkNavManagerWillArriveDestination:(TNKWalkNavManager *)manager;

- (void)walkNavManager:(TNKWalkNavManager *)manager updateNavigationData:(TNKWalkNavigationData *)navigationData;

- (void)walkNavManager:(TNKWalkNavManager *)manager didUpdateLocation:(TNKLocation *)location;

- (void)walkNavManager:(TNKWalkNavManager *)manager updateLocationFailedWithError:(NSError *)error;

- (void)walkNavManager:(TNKWalkNavManager *)manager gpsStatusDidChange:(TNKGpsStatus *)gpsStatus;

- (void)walkNavManager:(TNKWalkNavManager *)manager didStartRerouting:(TNKRerouteReason)rerouteReason;

- (void)walkNavManager:(TNKWalkNavManager *)manager rerouteDidSuccess:(TNKWalkRerouteResult *)rerouteresult;

- (void)walkNavManager:(TNKWalkNavManager *)manager rerouteDidFail:(TNKWalkRerouteResult *)rerouteresult;
```

##### 四、导航数据字段

`TNKWalkNavigationData` 可用于自定义 UI。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| nextRoadName | NSString | 下一段路名 |
| currentRoadName | NSString | 当前路名 |
| nextDistanceLeft | int | 到下一段的距离，单位米 |
| totalDistanceLeft | int | 剩余总距离，单位米 |
| totalTimeLeft | int | 剩余时间，单位分钟 |
| currentSpeed | int | 当前速度，单位公里/小时，负值表示无效 |
| intersectionImage | UIImage | 当前路口转向箭头图片 |
| intersectionType | int | 当前路口转向类型 |

##### 五、自定义语音播报

通过 `TNKWalkNavDataSource` 可以接收 TTS 文案并决定是否自行播报。注意该回调发生在导航线程中，不要执行耗时操作。

```objc
- (int)walkNavManager:(TNKWalkNavManager *)manager naviTTS:(TNKNavTTS *)naviTTS {
    // 返回1表示业务已播报该文案，返回0表示未播报
    return 0;
}
```

### 3.21 快速开始

最后更新时间:2026-06-11

---

#### 骑行导航快速开始

骑行导航的基础流程包括：初始化、路径规划、开启导航、结束导航。骑行导航使用 `TNKRideNavManager` 控制导航流程，使用 `TNKRideNavView` 展示默认导航 UI。

##### 一、初始化

调用任何导航能力前，需要先完成地图 SDK 和导航 SDK 的隐私合规设置，并配置 Key。

```objc
#import <QMapKit/QMapKit.h>
#import <TencentNavKit/TencentNavKit.h>

[[QMapServices sharedServices] setPrivacyAgreement:YES];
[[TNKNavServices sharedServices] setPrivacyAgreement:YES];
[QMapServices sharedServices].APIKey = @"您的key";
[TNKNavServices sharedServices].key = @"您的key";
```

初始化骑行导航管理类和导航视图：

```objc
self.rideManager = [TNKRideNavManager sharedInstance];
self.rideManager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
self.rideManager.ttsMode = TNKNavTTSModeDefault;
self.rideManager.vehicleType = TNKRideVehicleTypeBike;
self.rideManager.navDataSource = self;
[self.rideManager registerNavDelegate:self];

self.rideNavView = [[TNKRideNavView alloc] initWithFrame:self.view.bounds];
self.rideNavView.showUIElements = YES;
self.rideNavView.showBottomToolbar = YES;
self.rideNavView.showOverviewButton = YES;
self.rideNavView.showToast = YES;
self.rideNavView.delegate = self;
[self.view addSubview:self.rideNavView];

[self.rideManager registerNavDelegate:self.rideNavView];
```

##### 二、路径规划

骑行导航使用通用 `TNKRouteRequest`。起点、终点使用 `TNKSearchNavPoint`，可按需设置途经点。

```objc
TNKSearchNavPoint *origin = [[TNKSearchNavPoint alloc] init];
origin.coordinate = CLLocationCoordinate2DMake(39.926296, 116.309901);
origin.title = @"起点";

TNKSearchNavPoint *destination = [[TNKSearchNavPoint alloc] init];
destination.coordinate = CLLocationCoordinate2DMake(39.917834, 116.397271);
destination.poiID = @"8314157447236438749";
destination.title = @"天安门广场";

TNKRouteRequest *request = [[TNKRouteRequest alloc] init];
request.origin = origin;
request.destination = destination;
// 7.6.0 起骑行导航支持途经点
// request.waypoints = @[waypoint];

[self.rideManager searchRoutesWithRequest:request completion:^(TNKRideRouteSearchResult * _Nullable result, NSError * _Nullable error) {
    if (error) {
        return;
    }

    // result.routes 最多返回三条路线
    [self.rideManager startNavWithIndex:0];
}];
```

##### 三、骑行工具类型

骑行导航支持设置骑行工具类型，错误值无效，默认自行车。

```objc
typedef enum _TNKRideVehicleType
{
    TNKRideVehicleTypeBike  = 1,    ///< 自行车
    TNKRideVehicleTypeEBike = 2,    ///< 电动自行车
} TNKRideVehicleType;

self.rideManager.vehicleType = TNKRideVehicleTypeEBike;
```

##### 四、开启模拟导航

```objc
self.rideManager.locationSimulator.enabled = YES;
[self.rideManager startNavWithIndex:0];
```

##### 五、结束导航

```objc
[self.rideManager stopNav];
```

### 3.22 骑行路径规划

最后更新时间:2026-06-11

---

骑行路径规划根据起点、终点和途经点生成骑行路线。接口由 `TNKRideNavManager` 提供，入参为通用 `TNKRouteRequest`。

```objc
- (TNKSearchTask * _Nullable)searchRoutesWithRequest:(TNKRouteRequest *)request
                                          completion:(void (^)(TNKRideRouteSearchResult * _Nullable searchResult,
                                                               NSError * _Nullable error))completion;
```

#### 一、算路参数

| 参数 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| origin | TNKSearchNavPoint | 是 | 起点，一般使用当前定位点 |
| destination | TNKSearchNavPoint | 是 | 终点，可设置坐标、POI ID 和名称 |
| waypoints | NSArray&lt;TNKSearchNavPoint *> | 否 | 途经点数组。7.6.0 起骑行导航支持途经点 |

`TNKSearchNavPoint` 参数：

| 参数 | 类型 | 是否必填 | 说明 |
| --- | --- | --- | --- |
| coordinate | CLLocationCoordinate2D | 是 | 经纬度坐标 |
| poiID | NSString | 否 | POI ID。当目的地有引导点数据时，可获得更优终点引导 |
| title | NSString | 否 | 点位名称 |
| adsorbType | TNKSearchNavPointAdsorbType | 否 | 起终点吸附逻辑 |
| searchUID | NSString | 否 | 途经点唯一标识，设置途经点样式或识别途经点时建议传入 |

骑行工具类型通过 `TNKRideNavManager.vehicleType` 设置，不在 `TNKRouteRequest` 中设置。

```objc
[TNKRideNavManager sharedInstance].vehicleType = TNKRideVehicleTypeBike;
```

#### 二、算路结果

`TNKRideRouteSearchResult` 返回路线数组：

```objc
@interface TNKRideRouteSearchResult : NSObject

@property (nonatomic, readonly) NSArray<TNKRideRoute *> *routes;

@end
```

`TNKRideRoute` 主要字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| recommendReason | NSString | 路线标签，比如时间短、距离短 |
| routePoints | NSArray&lt;TNKCoordinatePoint *> | 路线点串 |
| routeID | NSString | 路线 ID，可用于 `startNavWithRouteID:` |
| totalDistance | int | 总距离，单位米 |
| totalTime | int | 总预计时间，单位分钟 |
| trafficLightCount | int | 路线红绿灯个数 |
| origin | TNKSearchNavPoint | 导航起点 |
| destination | TNKSearchNavPoint | 导航终点 |
| segmentItems | NSArray&lt;TNKSegmentItem *> | 路线分段路况数据 |
| milestones | NSArray&lt;TNKRouteMilestone *> | 里程碑 |
| waypoints | NSArray&lt;TNKNavToWayPointInfo *> | 途经点信息 |

#### 三、示例

```objc
TNKRouteRequest *request = [[TNKRouteRequest alloc] init];
request.origin = origin;
request.destination = destination;

TNKRideNavManager *manager = [TNKRideNavManager sharedInstance];
manager.vehicleType = TNKRideVehicleTypeEBike;

[manager searchRoutesWithRequest:request completion:^(TNKRideRouteSearchResult * _Nullable result, NSError * _Nullable error) {
    if (error) {
        return;
    }

    TNKRideRoute *route = result.routes.firstObject;
    NSLog(@"routeID=%@ distance=%d time=%d", route.routeID, route.totalDistance, route.totalTime);
}];
```

### 3.23 导航控制与事件回调

最后更新时间:2026-06-11

---

#### 骑行导航控制与事件回调

骑行导航由 `TNKRideNavManager` 控制，通用启停、模拟导航、重算路能力继承自 `TNKBaseNavManager`。

##### 一、导航控制

```objc
TNKRideNavManager *manager = [TNKRideNavManager sharedInstance];
manager.audioPlayer = [TNKAudioPlayer sharedAudioPlayer];
manager.ttsMode = TNKNavTTSModeDefault;
manager.vehicleType = TNKRideVehicleTypeBike;
manager.navDataSource = self;

[manager registerNavDelegate:self];

// 算路成功后按路线序号开启导航
[manager startNavWithIndex:0];

// 或按路线 ID 开启导航
[manager startNavWithRouteID:@"route_id"];

// 结束导航
[manager stopNav];
```

导航中可通过 `rerouteWithParam:` 主动重算路。骑行导航支持修改途经点、修改目的地、修改途经点与目的地等通用重算路参数。

```objc
TNKWaypointRerouteParam *param = [[TNKWaypointRerouteParam alloc] init];
param.waypoints = newWaypoints;
[manager rerouteWithParam:param];
```

##### 二、默认 UI 控制

`TNKRideNavView` 可展示默认导航 UI，并支持基础组件显隐控制。

```objc
self.rideNavView.showUIElements = YES;
self.rideNavView.showOverviewButton = YES;
self.rideNavView.showBottomToolbar = YES;
self.rideNavView.showToast = YES;
self.rideNavView.showRouteRefreshButton = YES;
self.rideNavView.showCurrentSpeedView = YES;
self.rideNavView.showSettingButton = YES;
self.rideNavView.showExitButton = YES;

// 7.6.0 起支持路线红绿灯倒计时隐藏开关，默认NO，即展示
self.rideNavView.lightCountDownTimerHidden = NO;
```

也可以通过 `TNKUIComponentConfig` 批量配置 UI 组件。

```objc
TNKUIComponentConfig *config = [self.rideNavView getUIComponentConfig];
// 按业务需要修改config后写回
[self.rideNavView setUIComponentConfig:config];
```

##### 三、事件回调

注册 `TNKRideNavDelegate` 后可接收导航事件。

```objc
[manager registerNavDelegate:self];
```

常用回调如下：

```objc
- (void)rideNavManagerDidStart:(TNKRideNavManager *)manager;

- (void)rideNavManagerDidStop:(TNKRideNavManager *)manager;

- (void)rideNavManagerWillArriveDestination:(TNKRideNavManager *)manager;

- (void)rideNavManager:(TNKRideNavManager *)manager updateNavigationData:(TNKRideNavigationData *)navigationData;

- (void)rideNavManager:(TNKRideNavManager *)manager updateBriefInfoData:(TNKRideNavigationBriefInfoData *)briefInfoData;

- (void)rideNavManager:(TNKRideNavManager *)manager didUpdateLocation:(TNKLocation *)location;

- (void)rideNavManager:(TNKRideNavManager *)manager updateLocationFailedWithError:(NSError *)error;

- (void)rideNavManager:(TNKRideNavManager *)manager gpsStatusDidChange:(TNKGpsStatus *)gpsStatus;

- (void)rideNavManager:(TNKRideNavManager *)manager didStartRerouting:(TNKRerouteReason)rerouteReason;

- (void)rideNavManager:(TNKRideNavManager *)manager rerouteDidSuccess:(TNKRideRerouteResult *)rerouteresult;

- (void)rideNavManager:(TNKRideNavManager *)manager rerouteDidFail:(TNKRideRerouteResult *)rerouteresult;
```

##### 四、导航数据字段

`TNKRideNavigationData` 可用于自定义 UI。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| nextRoadName | NSString | 下一段路名 |
| currentRoadName | NSString | 当前路名 |
| nextDistanceLeft | int | 到下一段的距离，单位米 |
| totalDistanceLeft | int | 剩余总距离，单位米 |
| totalTimeLeft | int | 剩余时间，单位分钟 |
| currentSpeed | int | 当前速度，单位公里/小时，负值表示无效 |
| intersectionImage | UIImage | 当前路口转向箭头图片 |
| intersectionType | int | 当前路口转向类型 |

##### 五、骑行投屏信息

骑行导航提供简要投屏信息回调，适合两轮车仪表盘、外接屏、简化导航卡片等场景。

```objc
- (void)rideNavManager:(TNKRideNavManager *)manager updateBriefInfoData:(TNKRideNavigationBriefInfoData *)briefInfoData;
```

`TNKRideNavigationBriefInfoData` 主要字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| location | CLLocationCoordinate2D | 当前定位 |
| navigation | TNKRideNavigationBriefInfo | 道路与转向数据 |
| voiceText | NSString | 语音提示文本 |
| version | int | 本次数据版本号 |
| errorMessage | NSString | 提示内容 |

`TNKRideNavigationBriefInfo` 主要字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| nextTurn | NSString | 转向类型文字 |
| roadName | NSString | 当前道路名称 |
| distanceToTurn | int | 距离转向点，单位米 |
| totalDistance | int | 剩余总距离，单位米 |
| estimatedTime | int | 剩余预计时间，单位秒 |

##### 六、自定义语音播报

通过 `TNKRideNavDataSource` 可以接收 TTS 文案并决定是否自行播报。注意该回调发生在导航线程中，不要执行耗时操作。

```objc
- (int)rideNavManager:(TNKRideNavManager *)manager naviTTS:(TNKNavTTS *)naviTTS {
    // 返回1表示业务已播报该文案，返回0表示未播报
    return 0;
}
```

### 3.24 隐私合规接口

最后更新时间:2026-06-11

---

从 iOS 导航 SDK v5.3.9 起，调用导航 SDK 任意能力前必须先设置同意隐私协议；默认为未同意。未同意时无法使用导航能力，驾车路径规划会返回 `TNKDriveRouteSearchErrorCode_Privacy_Failed`。

导航 SDK 和地图 SDK 都有独立的隐私合规接口，使用导航前需要同时调用。

```objc
#import <QMapKit/QMapKit.h>
#import <TencentNavKit/TencentNavKit.h>

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
    // 地图SDK隐私合规接口
    [[QMapServices sharedServices] setPrivacyAgreement:YES];
    // 导航SDK隐私合规接口
    [[TNKNavServices sharedServices] setPrivacyAgreement:YES];

    [QMapServices sharedServices].APIKey = @"您的key";
    [TNKNavServices sharedServices].key = @"您的key";

    return YES;
}
```

如业务需要在用户拒绝隐私协议后停止使用导航能力，可设置为 `NO`：

```objc
[[TNKNavServices sharedServices] setPrivacyAgreement:NO];
```

排查导航问题时建议记录 `TNKNavServices` 的设备标识。默认标识取自 IDFV，卸载重装后可能变化；如业务需要稳定排查链路，可在初始化阶段传入自定义标识。

```objc
TNKNavServices *services = [TNKNavServices sharedServices];
services.identifier = @"your_custom_device_id";
NSString *deviceID = services.identifier;
```

相关隐私政策地址：[https://lbs.qq.com/userAgreements/agreements/privacy](https://lbs.qq.com/userAgreements/agreements/privacy)

### 3.25 参考手册

| Head | Head |
| --- | --- |
| [![](http://p.qpic.cn/lbsconsole/0/d4de9b41dd03d081d9968edc07cef147/0)](https://mapapi.qq.com/sdk/navi/iOS/docs/7_9_1/index.html) |  |
| [![](http://p.qpic.cn/lbsconsole/0/486284b9c6699edcf4f7a667470ce4c5/0) 导航SDK接口文档](https://mapapi.qq.com/sdk/navi/iOS/docs/7_9_1/index.html) |  |

### 3.26 导航SDK

#### 资源下载

[TencentNaviDemo_iOS](https://mapapi.qq.com/sdk/navi/iOS/lbs-nav-ios-demo.zip)

#### 导航SDK v7.10.0（2026-11-05）

- [安装包: TencentNavKit_7.10.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.10.0.zip)
- [XC安装包: TencentNavKit_XC_7.10.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_XC_7.10.0.zip)
- [文档: TencentNavKitDocument_7.10.0.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.10.0.zip)

##### 导航功能变更

1. 定位新增车辆位置预测能力，支持获取指定时长（1~20 秒）后的预测位置。
2. 步行/骑行算路新增前序点入参，提升路线规划准确性。
3. 驾车终点判达后偏航抑制距离支持云控下发。
4. 支持地图域名替换。

##### 导航接口变更

| 类/协议 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- |
| `TNKLocationAdapter` | ***新增/方法*** | `openPositionPrediction`<br>`closePositionPrediction`<br>`predictPositionAfterSeconds:` | 开启/关闭位置预测，获取预测结果 |
| `TNKPositionPredictionResult` | ***新增/类*** | — | 位置预测结果（坐标、速度、航向、场景、有效性等） |
| `TNKPositionPredictionScene` | ***新增/枚举*** | — | 位置预测场景类型 |
| `TNKWalkRouteSearchOption` / `TNKRideRouteSearchOption` | ***新增/类*** | `preLocations` | 算路前序点，为空时回退 SDK 定位缓存 |
| `TNKWalkRouteRequest` / `TNKRideRouteRequest` | ***新增/类*** | `searchOption` | 步行/骑行算路请求，兼容 `TNKRouteRequest` |

##### 问题修复

1. 修复部分稳定性问题。

#### 导航SDK v7.9.1（2026-09-20）

- [安装包: TencentNavKit_7.9.1.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.9.1.zip)
- [XC安装包: TencentNavKit_XC_7.9.1.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_XC_7.9.1.zip)
- [文档: TencentNavKitDocument_7.9.1.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.9.1.zip)

##### 导航功能变更

无新增、删除或修改的导航 SDK 公开接口

##### 问题修复

1. 修复定位引擎在部分场景下的航稳定性问题。
2. 修复基础库灯塔组件的稳定性问题。

#### 导航SDK v7.9.0（2026-08-24）

- [安装包: TencentNavKit_7.9.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.9.0.zip)
- [XC安装包: TencentNavKit_XC_7.9.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_XC_7.9.0.zip)
- [文档: TencentNavKitDocument_7.9.0.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.9.0.zip)

##### 更新日志

##### 导航功能变更

1. 货车新增避让区域功能
2. 驾车增加偏航阈功能
3. 定位吸附新增透出信息
4. 导航路线图面资源支持设置缩放比例
5. 对诱导面板、ETA信息、光柱图、迈速表等UI组件进行了重绘优化，减少了性能开销
6. 定位模块对导航偏航场景、导航算路起点准确度进行了优化

##### 问题修复

1. 修复定位隧道场景下误抑制问题

#### 导航SDK v7.8.5（2026-11-13）

- [安装包：TencentNavKit_7.8.5.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.8.5.zip)
- [文档：TencentNavKitDocument_7.8.5.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.8.5.zip)

##### 依赖

libwebp

##### 导航功能变更

1. 升级红绿灯倒计时服务，提升红绿灯倒计时体验。
2. 步行 / 骑行行中诱导卡片信息优化。

##### 导航接口变更

| 类/协议 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/枚举*** | `TNKNonMotorGuidanceActionKind` | 诱导动作类型 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/枚举*** | `TNKNonMotorFacilityType` | 下一段设施类型 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/属性*** | `actionKind` | 诱导动作类型 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/属性*** | `action` | 转弯动作文案 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/属性*** | `auxiliaryScene` | 复杂路口辅助场景 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/属性*** | `specialPOI` | 特殊 POI 标志 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/属性*** | `nextFacilityType` | 下一段设施类型 |
| `TNKRideNavigationData` / `TNKWalkNavigationData` | ***新增/属性*** | `nextRoadNameOrigin` | 引擎原始下一路名 |

##### 问题修复

1. 修复稳定性问题。

#### 导航SDK v7.7.0（2026-05-08）

- [安装包：TencentNavKit_7.7.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.7.0.zip)
- [文档：TencentNavKitDocument_7.7.0.zip](http://lbsweb-70100.njc.vod.tencent-cloud.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.7.0.zip)

##### 依赖

libwebp

##### 导航功能变更

1. 新增离线地图能力，支持离线地图开关、城市列表加载、下载、取消下载、删除和缓存清理。
2. 新增 CPU 渲染与 CPU 截图能力，支持在息屏、后台等场景下生成截图，并支持配置截图背景色。
3. 新增偏航重算请求被驳回的回调，业务可感知驳回原因；收到该回调时，SDK 会沿用当前路线继续导航。
4. 新增放大图展示策略字段，支持根据导航数据控制放大图展示。
5. 扩展超速类型，支持速度显示为 `--` 或隐藏车速展示。
6. 导航 SDK 双端支持地理围栏能力。
7. 提升部分 GPS 丢失场景下的导航准确性。

##### 导航接口变更

| 类/协议 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- |
| `TNKBaseNavView` | ***新增/分类*** | `OfflineMap` | 离线地图能力 |
| `TNKBaseNavView` | ***新增/属性*** | `offlineMapEnable` | 离线地图开关，默认关闭 |
| `TNKBaseNavView` | ***新增/方法*** | `reloadOfflineMapItems:`<br>`offlineMapItems`<br>`downloadingOfflineMapItems`<br>`offlineMapItemNeedsUpdate:`<br>`downloadOfflineMapItem:progress:`<br>`cancelDownloadOfflineMapItem:`<br>`deleteOfflineMapItem:`<br>`clearOfflineMapCacheForItem:` | 离线地图加载、查询、下载、取消、删除和缓存清理 |
| `TNKBaseNavView` | ***新增/方法*** | `setCpuRenderEnable:`<br>`takeSnapshotWithCpuMap:defaultColor:` | CPU 渲染与 CPU 截图 |
| `TNKSnapShotConfig` | ***新增/属性*** | `backgroundColor` | CPU 截图背景色 |
| `TNKRerouteCommon` | ***新增/枚举*** | `TNKRerouteRejectType` | 偏航驳回拒绝类型 |
| `TNKDriveNavDelegate` | ***新增/回调*** | `driveNavManager:rerouteRejected:rejectType:` | 偏航重算请求被驳回回调 |
| `TNKNavigationData` / `TNKDriveNavigationData` | ***新增/属性*** | `logoDisplayType` | 放大图展示策略 |
| `TNKNavigationData` / `TNKDriveNavigationData` / `TNKTravelNavigationData` | ***枚举值扩展*** | `overSpeedType` | 新增 4：速度显示为 `--`，5：不显示车速 |

##### 升级注意事项

1. `offlineMapEnable` 默认为 `NO`，使用离线地图前需要先开启并调用 `reloadOfflineMapItems:` 初始化离线地图数据。
2. 使用离线地图能力前，请确认已集成支持离线地图的地图 SDK 版本。
3. `setCpuRenderEnable:` 会影响 CPU 渲染状态，建议仅在截图、后台或息屏等需要的场景下开启。
4. `TNKSnapShotConfig.backgroundColor` 仅用于息屏、后台等 CPU 截图场景，未设置时使用默认背景色。
5. 如业务自定义速度面板或依赖 `overSpeedType` 判断展示状态，需要兼容新增的 4 和 5。

#### 导航SDK v7.6.0（2026-03-23）

- [安装包：TencentNavKit_7.6.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.6.0_203.zip)
- [文档：TencentNavKitDocument_7.6.0.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.6.0_203.zip)

##### 依赖

libwebp

##### 导航功能变更

1. 新增定位守护信息功能，支持在导航面板展示当前定位状态信息，可通过 `showGuardianInfoView` 属性控制显隐（默认开启）；
2. 新增驾车导航起点增强提示功能，支持在起点附近提供更精准的导航引导信息；
3. 骑行和步行导航新增途经点功能，支持算路时设置途经点，导航中支持修改途经点重新算路；
4. 骑行和步行导航新增红绿灯倒计时功能，支持在路线上展示红绿灯倒计时气泡；
5. 骑行和步行导航新增 UI 组件配置支持；
6. 新增 TencentLBSLocation 导航扩展，支持定位数据附加导航属性；
7. 优化日志回流能力，支持按业务类型区分日志；
8. 优化驾车、网约车、步行、骑行 UI 组件开关逻辑，`showUIElements` 支持在导航开始前设置并在导航启动时自动生效。

##### 问题修复

1. 修复一些定位问题。
2. 修复多线程造成的音频问题。

##### 导航接口变更

| 类/协议 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- |
| `TNKDriveNavView` | ***新增/属性*** | `@property (nonatomic, assign) BOOL showGuardianInfoView;` | 定位守护信息视图开关，默认开启 |
| `TNKTravelNavView` | ***新增/属性*** | `@property (nonatomic, assign) BOOL showGuardianInfoView;` | 定位守护信息视图开关，默认开启 |
| `TNKUIComponentConfig` | ***新增/属性*** | `@property (nonatomic, assign) BOOL showGuardianInfoView;` | 定位守护信息视图开关 |
| `TNKDriveNavigationData` | ***新增/属性*** | `@property (nonatomic, readonly, nullable) TNKNavSpEnhanceInfo *navSpEnhanceInfo;` | 起点导航增强提示信息 |
| `TNKRideNavView` | ***新增/属性*** | `@property (nonatomic, assign) BOOL lightCountDownTimerHidden;` | 路线上红绿灯倒计时隐藏开关，默认不隐藏 |
| `TNKRideNavView` | ***新增/方法*** | `- (TNKUIComponentConfig *)getUIComponentConfig;` | 获取 UI 组件配置 |
| `TNKWalkNavView` | ***新增/属性*** | `@property (nonatomic, assign) BOOL lightCountDownTimerHidden;` | 路线上红绿灯倒计时隐藏开关，默认不隐藏 |
| `TNKWalkNavView` | ***新增/方法*** | `- (void)setUIComponentConfig:(TNKUIComponentConfig *)uiComponentConfig;`<br>`- (TNKUIComponentConfig *)getUIComponentConfig;` | 设置和获取 UI 组件配置 |
| `TNKRideCommonObj` | ***新增/属性*** | `@property (nonatomic, readonly, nullable) NSArray<TNKNavToWayPointInfo *> *waypoints;` | 途经点信息 |
| `TNKWalkCommonObj` | ***新增/属性*** | `@property (nonatomic, readonly, nullable) NSArray<TNKNavToWayPointInfo *> *waypoints;` | 途经点信息 |
| `TNKRouteRequest` | ***新增/属性*** | `@property (nonatomic, copy, nullable) NSArray<TNKSearchNavPoint *> *waypoints;` | 途经点数组，最多支持 15 个 |
| `TNKWaypointRerouteParam` | ***变更/适用范围*** | - | 扩展支持骑行和步行导航，原仅驾车支持 |
| `TNKDestAndWaypointRerouteParam` | ***变更/适用范围*** | - | 扩展支持骑行和步行导航，原仅驾车支持 |
| `TencentLBSLocation (TNKNavigation)` | ***新增/分类属性*** | `@property (nonatomic, assign) int triggerBackFlag;` | 前序点触发回退标记 |

##### 升级注意事项

1. `showUIElements` 支持在导航开始前设置，并会在导航启动时自动生效；
2. `showUIElements` 作为总开关，设置时会同步更新对应导航视图下的 UI 子开关配置；如需单独控制子开关，建议先设置 `showUIElements`，再设置具体子开关；
3. `TNKWaypointRerouteParam` 和 `TNKDestAndWaypointRerouteParam` 已扩展为同时支持驾车、骑行、步行导航；
4. `showGuardianInfoView` 默认值为 `YES`，升级后导航面板会自动展示定位守护信息；
5. 骑行和步行导航的 `lightCountDownTimerHidden` 默认为 `NO`，即默认展示红绿灯倒计时。

#### 导航SDK v7.5.0（2026-01-31）

- [安装包：TencentNavKit_7.5.0.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.5.0.zip)
- [文档：TencentNavKitDocument_7.5.0.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.5.0.zip)

##### 依赖

libwebp

##### 导航功能变更

1. 驾车导航新增途径点ETA轮播展示功能；
2. 路况自定义样式支持动态修改；
3. 新增驾车步行接驳信息；
4. 偏航时支持点串还原；

##### 问题修复

修复特殊场景定位吸附异常的问题。

##### 导航接口变更

| 类/协议 | 类型 | 方法/属性 | 说明 |
| --- | --- | --- | --- |
| `TNKNavToWayPointInfo` | ***新增/属性*** | `@property (nonatomic, assign) int trafficLightNum;` | 途径点红绿灯数量 |
| `TNKDriveRoute` | ***新增/属性*** | `@property (nonatomic, readonly, nullable) TNKDestinationWalkSceneTips *walkSceneTips;` | 目的地步行场景提示信息 |
| `TNKDestinationWalkSceneTips` | ***新增/类*** | `@property (nonatomic, readonly) TNKWalkSceneType sceneType;`<br>`@property (nonatomic, readonly) int distance;`<br>`@property (nonatomic, readonly, nullable) NSString *popupTitle;`<br>`@property (nonatomic, readonly, nullable) NSString *popupContent;`<br>`@property (nonatomic, readonly, nullable) NSString *bubbleTitle;`<br>`@property (nonatomic, readonly, nullable) NSString *bubbleContent;` | 获取步行场景类型 0（无步行），1（室内步行），2（室外步行）<br>获取距离（米）<br>获取弹窗标题<br>获取弹窗内容<br>获取气泡标题<br>获取气泡内容 |
| `TNKWalkSceneType` | ***新增/枚举*** | `TNKWalkSceneTypeNone = 0`<br>`TNKWalkSceneTypeIndoor = 1`<br>`TNKWalkSceneTypeOutdoor = 2` | 步行场景类型枚举：无步行、室内步行、室外步行 |
| `TNKDriveNavManager` | ***新增/属性*** | `@property (nonatomic, assign) BOOL autoHandleOffrouteEnabled;` | 是否自动处理偏航，默认开启。如果设置为NO，需要在偏航回调时手动调用reroute方法 |
| `TNKDriveNavDelegate` | ***新增/方法*** | `- (void)driveNavManager:(TNKDriveNavManager *)manager didOnOffRoute:(TNKRerouteReason)rerouteReason;` | 偏航回调 |
| `TNKRerouteReason` | ***新增/枚举值*** | `TNKRerouteReasonOffRouteParamUpdate = 9` | 偏航更新参数重算（自定义点串） |
| `TNKOffRouteWithParamUpdate` | ***新增/类*** | `@property (nonatomic, strong, nullable) NSMutableArray<TencentLBSLocation *> *routePoints;` | 偏航后可重新传入新点串或不传点串进行规划导航的参数 |
| `QMapView` | ***新增/方法*** | `- (void)setTrafficStyle:(QTrafficStyle *)trafficStyle;` | 设置路况样式 |

#### 导航SDK v7.4.5（2026-02-06）

- [安装包：TencentNavKit_7.4.5.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.4.5.zip)
- [文档：TencentNavKitDocument_7.4.5.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.4.5.zip)

##### 问题修复

修复TTS语音过程的线程访问安全问题.

##### 依赖

libwebp

##### 更新说明

兼容性:本版本为 7.4.4 的完全兼容升级，无 API 变更
推荐升级:建议所有应用升级到本版本以获得更好的音频播放稳定性

#### 导航SDK v7.4.4（2026-01-19）

- [安装包：TencentNavKit_7.4.4.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_7.4.4.zip)
- [文档：TencentNavKitDocument_7.4.4.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_7.4.4.zip)

##### 依赖

libwebp

##### 更新日志

1. 修复网约车场景视图下到达计时不准确的问题。
2. 修复网约车场景视图下特定场景路名信息显示压盖的问题。
3. 修复司乘场景下导航视图稳定性问题。
4. 修复定位偶现模块崩溃的问题。

#### 导航SDK v7.4.2（2025-12-30）

- [安装包：TencentNavKit_7.4.2.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_7.4.2.zip)
- [文档：TencentNavKitDocument_7.4.2.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_7.4.2.zip)

##### 依赖

libwebp

##### 更新日志

1. 音频焦点策略优化：修复用户不设置音频焦点策略时本地音频被打断的问题。
2. GPS 信号视图布局优化：修复 GPS 信号弱提示视图与区间测速视图重叠的问题。
3. UI 元素关闭状态处理：修复当 UI 元素被关闭时，GPS 信号视图仍然显示的问题。

#### 导航SDK v7.4.0（2025-12-19）

- [安装包：TencentNavKit_7.4.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_7.4.0.zip)
- [文档：TencentNavKitDocument_7.4.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_7.4.0.zip)

##### 依赖

libwebp

##### 更新日志

1. 音频焦点策略支持，可控制导航语音与其他应用音频的交互行为。
2. 截图功能增强，支持图片质量、格式、输出类型等配置。
3. 截图功能泛化，所有导航视图（驾车、网约车、步行、骑行）均支持截图。
4. 路线规划支持订单ID参数。

#### 导航SDK v7.3.3（2025-11-26）

- [安装包：TencentNavKit_7.3.3.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_7.3.3.zip)
- [文档：TencentNavKitDocument_7.3.3.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_7.3.3.zip)

##### 依赖

libwebp

##### 更新日志

修复模拟导航定位卡顿问题。

#### 导航SDK v7.2.1（2025-09-19）

- [安装包：TencentNavKit_7.2.1.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_7.2.1.zip)
- [文档：TencentNavKitDocument_7.2.1.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_7.2.1.zip)

##### 依赖

libwebp

##### 更新日志

新增设置和退出按钮控制:为导航视图类型(驾车、骑行、步行、网约车)添加 showSettingButton , showExitButton 属性

#### 导航SDK v7.2.0（2025-09-05）

- [安装包：TencentNavKit_7.2.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_7.2.0.zip)
- [文档：TencentNavKitDocument_7.2.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_7.2.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 支持网约车场景驾车特定UI。
2. 步骑行UI升级。
3. 支持小车路径规划设置新能源类型。
4. 支持开发者设置导航日志模块上报。
5. 支持开发者设置红绿灯倒计时气泡是否展示。
6. 支持开发者配置自动退出全览。
7. 支持开发者传入点串还原导航。

#### 导航SDK v7.1.1（2025-06-06）

- [安装包：TencentNavKit_7.1.1.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_7.1.1.zip)
- [文档：TencentNavKitDocument_7.1.1.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_7.1.1.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 导航引擎全面升级，地图渲染效果、定位效果、导航效果全新优化。
2. 驾车导航默认UI全面改版，优化导航效果。
3. 修复已知稳定性问题。

#### 导航SDK v6.13.3（2026-09-16）

- [安装包：TencentNavKit_6.13.3.zip](https://mapapi.qq.com/sdk/navi/iOS/sdk/TencentNavKit_6.13.3.zip)
- [文档：TencentNavKitDocument_6.13.3.zip](https://mapapi.qq.com/sdk/navi/iOS/docs/TencentNavKitDocument_6.13.3.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 定位优化。
2. 稳定性优化。

#### 导航SDK v6.13.0（2025-07-04）

- [安装包: TencentNavKit_6.13.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_6.13.0.zip)
- [文档: TencentNavKitDocument_6.13.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_docs/TencentNavKitDocument_6.13.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 红绿灯展示效果优化。

```c++
/**
 * @brief 是否隐藏路线上的红绿灯倒计时，默认为NO。
 */
@property (nonatomic, assign) BOOL lightCountDownTimerHidden;
```

2. 导航全览策略优化。

```c++
/**
 * @brief 是否会自动从全览状态进入导航态,默认为NO
 */
@property (nonatomic, assign) BOOL exitOverviewEnabled;

/**
 *  @brief 设置从全览到退出全览模式进入导航态的延迟时间,单位为秒,默认为10秒,区间(0,+∞).
 */
@property (nonatomic, assign) NSTimeInterval exitOverviewDelay;
```

3. 增加定位日志透出接口。
4. 新增点串还原路线功能。

```c++
@interface TNKDriveRouteSearchOption : NSObject<NSCopying>
...
/**
 * @brief 导航点串还原导航路线 since 6.13.0
 */
@property (nonatomic, copy, nullable) NSArray<TencentLBSLocation *> *routePointsLocations;

/**
 * @brief 导航点串还原导航路线，行前算路设置。默认为NO
 */
@property (nonatomic, assign) BOOL routePointsIsSearch;

/**
 * @brief 导航点串还原导航路线，行中重算。默认为YES
 */
@property (nonatomic, assign) BOOL routePointsIsReRouteSearch;
...
@end
```

5.推荐换路弹窗允许关闭。

```c++
/**
 *  @brief 是否展示推荐换路弹窗, 默认为YES
 */
@property (nonatomic, assign) BOOL showRecommendRoute;
```

#### 导航SDK v6.12.1（2025-04-09）

- [TencentNavKit_6.12.1.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_6.12.1.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 定位优化，解决了版本缓存问题。
2. 稳定性优化。

#### 导航SDK v6.12.0（2024-12-04）

- [TencentNavKit_6.12.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_6.12.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 导航路况刷新支持获取秒级ETA信息。
2. 导航路况刷新时机优化。
3. 导航地图支持marker碰撞。
4. 定位优化。
5. 稳定性优化。

#### 导航SDK v6.11.0（2024-08-02）

- [TencentNavKit_6.11.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_6.11.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 初始化导航接口拆分。现在需要调用init初始化导航，再调用start开启导航之后，才可以使用 后续接口。
2. 放大图支持域名配置。
3. 初始路径规划参数支持距离最短。

```
  TTNKDriveRouteSearchOption *searchOption = [[TNKDriveRouteSearchOption alloc] init];
  searchOption.navScene = 1;
  searchOption.isShortDistance = YES;
  request.searchOption = searchOption;
  [self.navManager searchRoutesWithRequest:request
                                    completion:^(TNKDriveRouteSearchResult * _Nullable searc
}];
```

4. 路径规划异常日志上报。
5. 已知问题修复。

#### 导航SDK v6.10.0（2024-07-05）

- [TencentNavKit_6.10.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_6.10.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 导航ETA刷新策略优化。
2. 丰富路线解释性类型。
3. 路线解释性透出限行区域ID。 4. 导航地图支持设置3D建筑物。 5. 定位功能优化。
4. 已知问题修复。

```
/**
* @brief 透出限行区域规则ID功能. since 6.10.0 */
@property (nonatomic, readonly) NSArray<NSString *> *detail_ids;

诱导支持开发者按照诱导类型屏蔽诱导信息: 
/**
* @brief 类型.
*/
@property (nonatomic, assign) int type;

导航SDK支持显示3D楼块效果
 /**
* @brief 是否显示建筑物样式为3D效果，默认为NO。
*/
@property (nonatomic, assign) BOOL shows3DBuildings;
```

#### 导航SDK v6.9.0（2024-05-15）

- [TencentNavKit_6.9.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav/TencentNavKit_6.9.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 导航路径规划长距离支持分片。

```
驾车路径规划算路策略新增参数sliceType，可指定分包分片的详细类型;
 @property (nonatomic, assign) TNKSliceType sliceType;
  typedef enum _TNKSliceType
{
TNKSliceTypeNone
TNKSliceTypeTwo
TNKSliceTypeThree
TNKSliceTypeAuto
= 0,
= 1,
= 2,
= 9,
///< 分包分片的详细类型
///< 不分片 ///< 两段 ///< 三段 ///< 自动
} TNKSliceType;
TNKDriveNavDelegate新增回调方法 /**
* @brief slice状态下导航开启的回调，根据success自行处理后续的逻辑，如失败重新算路等;如三段s * @param nav_session_id session id
* @param success 成功或者失败
*/
- (void)driveNavManagerOnNavigationDataReady:(TNKDriveNavManager *)manager
                          nav_session_id:(NSString *)nav_session_id
                                 success:(BOOL)success;
```

2. TTS播报可以控制语音播报速度。

```
TNKAudioPlayer新增播放速度控制参数及方法: /**
* @brief 控制语音播报速度，请在开始播报之前设置完成设置范围[20, 100],默认是50是正常速度(不设置该属性 * @since 6.9.0
*/
  @property (nonatomic, assign) int rate;
/**
* @brief 播放速度设置。传入其他无效类型不生效 since 6.9.0 * @param type 播报速度类型
*/
  - (void)playWithRate:(TNKAudioPlayRateType)type;
使用示例
  [TNKAudioPlayer sharedAudioPlayer].rate = 60;
  [[TNKAudioPlayer sharedAudioPlayer] playWithRate:TNKAudioPlayRateSlow];
```

3. 包体积优化。
4. 鉴权错误上报和导航状态上报优化。
5. 已知问题修复。

#### 导航SDK v6.7.6（2024-3-01）

- [TencentNavKitDemo_6.7.6.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.7.6.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 优化定位流量消耗。
2. 优化低概率多次偏航的问题。
3. 修复稳定性问题。

#### 导航SDK v6.7.4（2024-1-11）

- [TencentNavKitDemo_6.7.4.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.7.4.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 提升稳定性

#### 导航SDK v6.7.0（2023-11-14）

- [TencentNavKitDemo_6.7.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.7.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 优化定位，降低导航卡顿率
2. 优化播报标点符号
3. 新增终点偏航参数设置。TNKDriveNavManager新增如下方法，

```
/**
 * @brief 设置终点偏航参数。注意:需要导航前设置才能生效。参数有效条件:(destArriveRadius >= 30 && destArriveRadius <= destOffRouteRadius)
 * @since 6.7.0
 * @param destArriveRadius 进入半径，单位,米
 * @param destOffRouteRadius 驶离半径，单位,米
 */
- (void)setDestArriveOffRouteRadius:(int)destArriveRadius destOffRouteRadius:(int)destOffRouteRadius;
```

#### 导航SDK v6.5.2（2023-09-22）

- [TencentNavKitDemo_6.5.2.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.5.2.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 解决已知问题

#### 导航SDK v6.5.0（2023-09-13）

- [TencentNavKitDemo_6.5.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.5.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. TNKDriveRoute新增字段,

```
/**
 * @brief 限行信息。 通过(limitStatus  & TNKDriveLimitStatusLimitAtStart)、(limitStatus  & TNKDriveLimitStatusLimitEnd)去判断限行状态
 * @since 6.5.0
 */
@property (nonatomic, readonly) TNKDriveLimitStatus limitStatus;
```

```
/// 驾车限行类型
typedef NS_OPTIONS(NSUInteger, TNKDriveLimitStatus) {
    TNKDriveLimitStatusNone             = 0,            ///< 没有经过限行区域
    TNKDriveLimitStatusAvoided          = 1 << 0,       ///< 避开限行区域
    TNKDriveLimitStatusLimitAtStart     = 1 << 1,       ///< 起点在限行区域
    TNKDriveLimitStatusLimitAtEnd       = 1 << 2,       ///< 终点在限行区域
    TNKDriveLimitStatusThrough          = 1 << 3,       ///< 经过限行路段
    TNKDriveLimitStatusCanAvoid         = 1 << 4,       ///< 可以绕过限行区域（在未开启避开限行选项时设置）
};
```

2. 新增独立算路类TNKDriveRoutePlanService，算路接口如下,

```
/**
 * @brief 发起驾车导航路线规划，不能应用于开启导航. 通过路线规划请求配置起点、终点、途经点(可选)、规划参数(可选)发起路线规划.
 * @param request 路线规划请求
 * @param completion 路线规划完成回调
 *
 * @return 路线规划任务
 *
 * 错误信息参考TNKDriveRouteSearchErrorCode, TNKDriveRouteSearchErrorDomain
 */
- (TNKSearchTask * _Nullable)searchRoutesWithRequest:(TNKDriveRouteRequest *)request
                                          completion:(void (^)(TNKDriveRouteSearchResult * _Nullable searchResult,
                                                               NSError * _Nullable error))completion;
```

3. TNKAudioPlayerDelegate新增如下回调,

```
/**
 * @brief 播报完成回调.
 * @param player 语音播报器.
 * @param text 播报的文案
 * @param flag 是否成功
 */
- (void)audioPlayerDidFinishPlaying:(id<TNKAudioPlayerProtocol>)player text:(NSString *)text successfully:(BOOL)flag;
```

4. 新增模拟选项，

```
typedef NS_ENUM(NSInteger, TNKSimulateLocationsType) {
    TNKSimulateLocationsTypeAlongCurrentRoute   = 0,    ///< 根据当前路线模拟定位
    TNKSimulateLocationsTypeAlongInitialRoute   = 1,    ///< 根据初始规划的路线模拟定位，中途更改路线不影响模拟的定位
    TNKSimulateLocationsTypeReplay              = 2,    ///< 轨迹回放
};  ///< 模拟定位模式
```

5. 增强iOS10系统保护，防止crash

#### 导航SDK v6.4.2（2023-08-29）

- [TencentNavKitDemo_6.4.2.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.4.2.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 进一步减小手动杀死APP产生的crash问题
2. 修复偶现开启导航时没有导航回调的问题
3. 修复偶现连续触发两次偏航的问题
4. 到达目的地后继续更新吸附坐标

#### 导航SDK v6.3.7（2023-08-28）

- [TencentNavKitDemo_6.3.7.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.3.7.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 进一步减小手动杀死APP产生的crash问题
2. 修复偶现开启导航时没有导航回调的问题
3. 修复偶现连续触发两次偏航的问题
4. 到达目的地后继续更新吸附坐标

#### 导航SDK v6.3.6（2023-08-17）

- [TencentNavKitDemo_6.3.6.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.3.6.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 修复偶现的crash问题。

#### 导航SDK v6.4.0（2023-08-07）

- [TencentNavKitDemo_6.4.0.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.4.0.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 新增个性化路线的解释信息。TNKDriveRouteSearchResult新增customRouteReason属性。
2. 新增个性化路线客户标签。TNKDriveRoute新增customTags属性。

#### 导航SDK v6.3.5（2023-08-07）

- [TencentNavKitDemo_6.3.5.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.3.5.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 修复杀死APP时偶现crash的问题

#### 导航SDK v6.3.4（2023-07-31）

- [TencentNavKitDemo_6.3.4.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.3.4.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 修复已知的crash，提升稳定性

#### 导航SDK v6.3.3-alpha01（2023-07-20）

- [TencentNavKitDemo_6.3.3-alpha01.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.3.3-alpha01.zip)

##### 依赖

1. libwebp

##### 更新日志

1. 修复红绿灯倒计时模块引起的偶现crash
2. framework中的assets.car放入TencentNavKit.bundle中

#### 导航SDK v6.3.2-alpha02（2023-07-13）

- [TencentNavKitDemo_6.3.2-alpha02.zip](https://framework-70105.njc.vod.tencent-cloud.com/nav_demo/TencentNavKitDemo_6.3.2-alpha02.zip)

##### 依赖

1. libwebp

##### 更新日志

1. TNKCoordnatePoint重写isEqual与hash方法
2. 适配横屏。可参考Demo中的示例进行APP开发
3. TNKDriveRoute新增参数,  
    <!--CODEINLINE-->  
    /**  
    * @brief 路线预计收费路段的里程，单位:米  
    * @since 6.3.0  
    */  
    @property (nonatomic, readonly) int tollDistance;  
    <!--/CODEINLINE-->
4. 新增路线上违反交规的信息

- TNKDriveRoute新增参数,  
    <!--CODEINLINE-->  
    /**  
    * @brief 违反交规信息类列表  
    * @since 6.3.0  
    */  
    @property (nonatomic, readonly) NSArray<TNKTurnRestrictionItem *> *turnRestrictionItems;  
    /**  
    * @brief 违反货车限制交规信息列表  
    * @since 6.3.0  
    */  
    @property (nonatomic, readonly) NSArray<TNKTruckRestrictionItem *> *truckRestrictionItems;  
    <!--/CODEINLINE-->  
    <!--CODEINLINE-->  
    /**  
    * @brief 前方违反货车限制交规实时信息  
    * @since 6.3.0  
    */  
    @property (nonatomic, readonly) TNKNavRestrictionInfo *navRestrictionInfo;  
    <!--/CODEINLINE-->
  - TNKNavigationData新增属性,

5. TNKDriveNavView重新设计修改放大图配置方法,  
    <!--CODEINLINE-->  
    /**  
    * @brief 放大图相关配置  
    * @since 6.2.0  
    */  
    @property (nonatomic, readonly) TNKEnlargedMapConfig *enlargedMapConfig;  
    /**  
    * @brief 更新放大图配置  
    * @param enlargedMapConfig 放大图配置，不可为nil  
    * @since 6.2.0  
    */  
    - (void)updateEnlargedMapConfig:(TNKEnlargedMapConfig *)enlargedMapConfig;  
    <!--/CODEINLINE-->  
    <!--CODEINLINE-->  
    /**  
    * @brief 放大图配置类  
    */  
    @interface TNKEnlargedMapConfig : NSObject <NSCopying>  
    /**  
    * @brief 设置在3D车头朝上和2D地图朝北模式下 显示/隐藏路口放大图. 默认为YES  
    * 注意不管此参数如何设置，在全览模式和剩余全览模式下都会隐藏.  
    */  
    @property (nonatomic, assign) BOOL enlargedMapEnabled;  
    /**  
    * @brief 路口放大图摆放位置。rect.orgin.x, rect.origin.y, rect.size.width生效, 高由enlargedIntersectionAspect决定  
    * 当前正在展示路口放大图时，修改不会立即生效，下次展示路口放大图时生效  
    */  
    @property (nonatomic, assign) CGRect enlargedMapRect;  
    /**  
    * @brief 路口放大图宽高比，取值范围[1.0 , 2.0], 默认值为kTNKEnlargedIntersectionAspect。  
    */  
    @property (nonatomic, assign) CGFloat enlargedMapAspect;  
    /**  
    * @brief 路口放大图中顶部的进度条是否展示，默认为YES  
    */  
    @property (nonatomic, assign) BOOL showEnlargedMapProgressView;  
    /**  
    * @brief 路口放大图左下圆角，默认为20  
    */  
    @property (nonatomic, assign) float bottomLeftCornerRadius;  
    /**  
    * @brief 路口放大图右下圆角，默认为20  
    */  
    @property (nonatomic, assign) float bottomRightCornerRadius;  
    /**  
    * @brief 路口放大图左下圆角，默认为0  
    */  
    @property (nonatomic, assign) float topLeftCornerRadius;  
    /**  
    * @brief 路口放大图右下圆角，默认为0  
    */  
    @property (nonatomic, assign) float topRightCornerRadius;  
    @end  
    <!--/CODEINLINE-->
6. 新增智能定位功能，在无法获得GPS信号时进行智能导航。

#### 导航SDK v6.2.0（2023-04-28）

- TNKDriveNavigationData新增字段如下，

```
/**
 * @brief 本次导航已行驶时间，单位：秒
 */
@property (nonatomic, readonly) int passedTime;

/**
 * @brief 本次导航已行驶里程，单位：米
 */
@property (nonatomic, readonly) int passedDistance;
```

- TNKSegmentItem下的TNKSegmentRoadName新增如下字段，

```
/**
 * @brief 道路行政等级
 */
@property (nonatomic, readonly) TNKRoadGrade grade;

/**
 * @brief 道路属性
 */
@property (nonatomic, readonly) TNKRoadKind roadKind;

/**
 * @brief 长度.单位，米
 */
@property (nonatomic, readonly) int length;
```

- TNKDriveNavView新增trafficBar,

```
/**
 *  @brief 是否显示路况光柱图，默认NO
 */
@property (nonatomic, assign) BOOL showTrafficBar;

/**
 *  @brief 光柱图实例，当showTrafficBar为YES时才不为空
 */
@property (nonatomic, readonly, nullable) TNKNaviTrafficBarWidget *trafficBar;
```

- TNKSegmentItem新增adcode字段
- TNKDriveRouteSearchOption新增字段，

```
/**
 * @brief 是否规避限行。默认为YES
 * @since 6.2.0
 */
@property (nonatomic, assign) BOOL avoidLimit;
```

- TNKTruckSearchOption新增字段，

```
/**
 * @brief 算路时是否忽略重量。默认为NO
 */
@property (nonatomic, assign) BOOL willIgnoreWeight;
```

- 路线变更回调的TNKChangeRouteMsg新增reason，为TNKChangeRouteMsgReasonReroute，定义如下

```
/// 主路线变化的原因
typedef enum _TNKChangeRouteMsgReason
{
    TNKChangeRouteMsgReasonUnkown           = 0,    ///< 未知
    TNKChangeRouteMsgReasonClicking         = 1,    ///< 司机点击备选路线
    TNKChangeRouteMsgReasonDrivingIn        = 2,    ///< 司机驶入备选路线
    TNKChangeRouteMsgReasonByAPI            = 3,    ///< 开发者调用API切换路线
    TNKChangeRouteMsgReasonRoadClosed       = 4,    ///< 封路导致切换路线
    TNKChangeRouteMsgReasonLimitChanged     = 5,    ///< 交限变化导致切换路线
    TNKChangeRouteMsgReasonReroute          = 6,    ///< 重新算路导致的路线变化
} TNKChangeRouteMsgReason;
```

- TNKDriveNavDelegate新增回调，

```
/**
 * @brief 前方电子眼信息，会给出一定距离内的电子眼信息。size为0时表示前方一定距离内没有电子眼
 * @param manager manager
 * @param navCameras 电子眼信息数组
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didUpdateCameraInfo:(NSArray<TNKNavCameraInfo *> *)navCameras;
```

#### 导航SDK v6.1.0（2023-03-24）

##### 更新日志

- 货导算路参数TNKTruckSearchOption升级，

```
/**
 * @brief 货车导航算路参数.
 * @since 5.2.1
 */
@interface TNKTruckSearchOption : NSObject<NSCopying>

/**
 * @brief 货车类型， 默认为轻型车
 */
@property (nonatomic, assign) TNKTruckType truckType;

/**
 * @brief 长度，单位：m
 */
@property (nonatomic, assign) float length;

/**
 * @brief 宽度，单位：m
 */
@property (nonatomic, assign) float width;

/**
 * @brief 高度，单位：m
 */
@property (nonatomic, assign) float height;

/**
 * @brief 总重量，单位：吨
 */
@property (nonatomic, assign) float weight;

/**
 * @brief 核定载重,单位：吨
 */
@property (nonatomic, assign) float load;

/**
 * @brief 轴数
 */
@property (nonatomic, assign) int axisCount;

/**
 * @brief 轴重,单位：吨
 */
@property (nonatomic, assign) float axisLoad;

/**
 * @brief 拖车类型
 */
@property (nonatomic, assign) TNKTruckTrailerType trailerType;

/**
 * @brief 车牌颜色。
 */
@property (nonatomic, assign) TNKTruckPlateColor plateColor;

/**
 * @brief 能源类型
 */
@property (nonatomic, assign) TNKEnergyType energyType;

/**
 * @brief 功能类型
 */
@property (nonatomic, assign) TNKTruckFunctionType functionType;

/**
 * @brief 尾气排放标准
 */
@property (nonatomic, assign) TNKEmissionStandard emissionStandard;

/**
 * @brief 通行证类型
 */
@property (nonatomic, assign) TNKTruckPassType passType;

@end
```

- TNKDriveNaView新增turnArrowConfig属性，可修改转向箭头样式，

```
/**
 *  @brief 设置是转向箭头的样式，不可为nil
 */
@property (nonatomic, strong) TNKTurnArrowConfig *turnArrowConfig;
```

```
/// 是否隐藏路线上的转向箭头，默认为NO
@property (nonatomic, assign) BOOL hidden;
/// 箭头颜色
@property (nonatomic, strong) UIColor *arrowColor;
/// 描边颜色
@property (nonatomic, strong) UIColor *borderColor;
/// 阴影颜色
@property (nonatomic, strong) UIColor *shadowColor;
// 是否为3D箭头，默认为YES
@property (nonatomic, assign) BOOL is3D;
// 箭头宽度与路线宽度的比值，默认为1
@property (nonatomic, assign) CGFloat widthScale;

@end
```

- TNKDriveNavDelegate新增前方拥堵信息回调,

```
/**
 * @brief 前方拥堵区域信息的更新回调。
 * @param manager manager
 * @param trafficJamInfo 前方拥堵区域信息。为nil时代表拥堵消失
 */
- (void)driveNavManager:(TNKDriveNavManager *)manager didUpdateTrafficJamInfo:(TNKTrafficJamInfo * _Nullable)trafficJamInfo;
```

### 3.27 合规说明

#### 腾讯导航SDK合规说明

尊敬的开发者：

感谢您选择使用腾讯导航SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为 **“未明示收集使用个人信息的目的、方式和范围”** ，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯导航SDK开发、运营您的App时，应当在使用腾讯导航SDK产品/服务前向App的最终用户披露腾讯导航SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯导航SDK的相关服务，具体合规要求参见[《腾讯地图导航SDK个人信息保护规则》](https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7)。

###### 详细说明

为帮助使用iOS 导航 SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《iOS 导航 SDK接入使用说明文档》（以下简称“文档”），便于您使用iOS 导航 SDK 过程中符合相应的合规要求。请您在接入、使用iOS 导航 SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：[https://lbs.qq.com/mobile/iOSNaviSDK/download/naviSDK](https://lbs.qq.com/mobile/iOSNaviSDK/download/naviSDK)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅iOS参考示例：

| <!--CODEINLINE-->
第三方SDK名称：iOS导航 SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：提供导航服务，帮助构建LBS应用程序

处理的个人信息类型：IDFV、操作系统及版本、设备型号、WIFI信息（WiFi状态、WIFI参数、附近的WIFI列表、连接的WIFI）、传感器信息（重力传感器、线性加速度传感器 、陀螺仪传感器 、加速度传感器 、磁场传感器 、光线传感器 、旋转矢量传感器、压力传感器 、方向传感器 、线性加速度传感器 ）、蓝牙信息、精确位置信息（GPS信息）、网络类型、手机屏幕密度、尺寸、IP地址、设备运动数据

实现SDK产品功能所需的权限：提供定位服务，显示位置信息所必须的权限、用于显示设备当前所在的精确位置、允许应用在后台获取定位的权限

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/ba5687d1f4054fed8e108645255320f7

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/iOSNaviSDK/naviGuide/summary

处理方式（可选披露）：信息加密后通过HTTPS方案传输。

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/iOSNaviSDK/naviGuide/summary)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数TNKCarNaviManager  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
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

6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入iOS 导航 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入iOS 导航 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当iOS 导航 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的iOS 导航 SDK升级到最新版本。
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

## 4. iOS轨迹SDK

> 原文：https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosSummary
> 收录页面：8 篇（按官网左侧文档树顺序）

### 4.1 概述

最后更新时间:2025-03-25

---

#### iOS 轨迹SDK

轨迹云是一套轨迹管理服务，可应用于车辆管理、外业人员管理、设备管理追踪、位置/行程分享等场景中，可帮助开发者快速实现业务需求。

iOS 轨迹SDK是一款封装轨迹云服务用于iOS端开发产品，支持轨迹上报、轨迹查询等服务。

SDK名称：腾讯地图轨迹SDK

开发者：深圳市腾讯计算机系统有限公司

版本：1.2.0

主要功能：轨迹上报、轨迹查询等

个人信息处理规则：[https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a](https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a)

使用说明：[https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosGeoUse](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosGeoUse)

参考手册：[https://mapapi.qq.com/sdk/track/ios/index.html](https://mapapi.qq.com/sdk/track/ios/index.html)

合规指南：[https://lbs.qq.com/complianceGuides/guides/sdkGuides/traceSdkComplianceGuide](https://lbs.qq.com/complianceGuides/guides/sdkGuides/traceSdkComplianceGuide)

### 4.2 使用限制

最后更新时间:2025-03-26

---

#### 一、使用说明

轨迹SDK不支持服务创建，与轨迹云服务一样，需要在控制台-轨迹云-[我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)中创建。

#### 二、配额限制

在接入轨迹SDK后，需要在官网控制台-配额管理-[账户额度](https://lbs.qq.com/dev/console/quota/account)中找到 **轨迹上传（轨迹SDK）** 进行额度配置。

|  | 个人开发者 |  | 企业开发者 |  | 商业授权开发者 |  |
| --- | --- | --- | --- | --- | --- | --- |
| 接口 | 调用量上限（次/日） | 并发量上限（次/秒） | 调用量上限（次/日） | 并发量上限（次/秒） | 调用量上限（次/日） | 并发量上限（次/秒） |
| 轨迹上传（轨迹SDK） | 10,000 | 5 | 10,000 | 5 | 500,000 | 50 |

### 4.3 创建工程

最后更新时间:2025-03-26

---

#### 一、获取KEY

1、登录腾讯位置服务官网，如果没有注册过账号，请注册新账号成为腾讯位置服务开发这。

2、进入[控制台](https://lbs.qq.com/dev/console/home)，选择应用管理-我的应用-创建应用-添加Key创建您的Key。

在添加面板中勾选地图SDK功能，下方输入框中输入授权包名。

![](https://p.qpic.cn/lbsconsole/0/aeb1af0f288c5b5132b4afff2ce2f0ed/0)

#### 二、手动配置

依赖项：

- 腾讯地图SDK
- QMapFoundationKit >= 3.3.0
- Protobuf 版本3.22.1
- libz.1.2.5.tbd

1、将上述Framework以及资源Bundle加如Xcode工程中。
2、在工程->Targets->Build Phases->Link Binary With Libraries中添加如下系统库
![](https://p.qpic.cn/lbsconsole/0/d9f49d7516537c1b3b2dad24daab2a15/0)

#### 三、自动部署

1、通过CocoaPods集成
在工程的Podfile 里面添加以下代码：

```
pod 'Tencent-MapTrackSDK', '1.1.2'
```

然后在工程中引入腾讯定位SDK，如果已引入带有腾讯定位SDK的库，则不需要手动引入。

#### 四、配置KEY

在工程的“AppDelegate.m”中引入
`#import <TencentMapTrackKit/TencentMapTrackService.h>`并配置开发者Key，此步骤为必须。

```Objc
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
     // 轨迹SDK隐私合规接口
    [[TencentMapTrackService service] setPrivacyAgreement:YES];
    [[TencentMapTrackService service] setApiKey:@"AIPKey"];
    // ......
}
```

### 4.4 隐私合规接口

最后更新时间:2025-03-25

---

在调用相关服务前需要保证用户同意隐私政策后调用setPrivacyAgreement接口，设置同意轨迹SDK的隐私政策后才能正常使用轨迹SDK功能。

```Objc
[[TencentMapTrackService service] setPrivacyAgreement: YES];
```

### 4.5 轨迹上报

最后更新时间:2025-03-25

---

本章介绍轨迹上报的实现方式，以及相关的上报配置。

#### 一、初始化信息

**注意：** secretKey 是必须填入的，轨迹上报的KEY要在控制台-应用管理-[我的应用](https://lbs.qq.com/dev/console/application/mine)开启签名校验，将系统生成的SecretKey进行设置。

```Objc
// 请求key
[TencentMapTrackService service].apiKey = @"您的APIKey";
// 设备id
[TencentMapTrackService service].deviceID = @"deviceID";
// secrectKey，在官网控制台-应用管理-我的应用中给KEY开启签名校验，系统分配的 SecretKey
[TencentMapTrackService service].secretKey = @"webservice的secrectKey";
```

#### 二、初始化采集配置

轨迹sdk不提供 服务service_id 创建，需要在官网控制台-[我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)中进行创建。

```Objc
// 初始化采集配置
TencenMapTrackTracerConfig *config = [[TencenMapTrackTracerConfig alloc] init];
config.entityID = @"entityID"; // 终端id
config.entityName = @"entityName"; // 终端名称
config.serviceID = @"serviceID"; // 服务id
config.entity_desc = @"终端描述"; //终端描述
config.entityFields = @{@"name":@"张三",@"age":@18}; //终端自定义字段
```

**注意**：终端自定义字段要提前通过 [创建终端自定义字段](https://lbs.qq.com/service/tracks/tracksInterface/entity_field#2) 服务进行创建。

#### 三、创建轨迹采集实例

```objc
// 声明轨迹采集实例
@property (nonatomic, strong) TencentMapTrackTracer *tracer;
```

```Objc
self.tracer = [self.tracker createTracerWithConfig:config];
//设置代理
self.tracer.delegate = self;
// 设置缓存点数最⼤数量，3000个
self.tracer.maxCacheCount = 3000;
//设置上报间隔，5s
self.tracer.refluxInterval = 5; 
```

#### 四、配置定位源

```Objc
// 初始化默认定位源（基于腾讯定位SDK）
TencentMapTraceDefaultPointSource *source = [[TencentMapTraceDefaultPointSource alloc] initWithApiKey:@"xxx"];;

// 设置定位源
self.tracer.tracePointSource = source;
// 设置采集间隔
self.tracer.tracePointSource.traceInterval = 2;

// 申请定位权限
[self.tracer.tracePointSource requestWhenInUseAuthorization];
// 申请后台定位
[self.tracer.tracePointSource setAllowsBackgroundLocationUpdates:YES];
```

TencentMapTraceDefaultPointSource详见：[参考手册](https://mapapi.qq.com/sdk/track/ios_documentation/v1/interface_tencent_map_trace_default_point_source.html)

#### 五、轨迹采集回调

```Objc
/**
 * @brief 采集到轨迹点写进缓存前回调
 * @param tracer 轨迹采集对象
 * @param point 采集到的轨迹点
 * @return 是否写⼊到缓存
 */
- (BOOL)tracer:(TencentMapTrackTracer *)tracer onTracePointBeforeCache:
(TencentMapTrackTracePoint *)point;

/**
 * @brief 轨迹采集状态反馈
 * @param tracer 轨迹采集对象
 * @param code 状态码
 * @param result 终端检验结果
 */
- (void)tracer:(TencentMapTrackTracer *)tracer onTraceFeebback:
(TencentMapTrackStatusCode)code entityVerified:
(TencenMapTrackTracerEntityResult * _Nullable)result;

/**
 * @brief 轨迹采集开始回调
 * @param tracer 轨迹采集对象
 */
 - (void)didStartTrace:(TencentMapTrackTracer *)tracer;

/**
 * @brief 轨迹采集停⽌回调
 * @param tracer 轨迹采集对象
 */
 - (void)didEndTrace:(TencentMapTrackTracer *)tracer;

/**
 * @brief 轨迹点上报回流
 * @param tracer 轨迹采集对象
 * @param info 回流信息
 */
- (void)tracer:(TencentMapTrackTracer *)tracer onTracePointRefluxed:
(TencentMapTrackTraceRefluxInfo *)info;

/**
 * @brief 轨迹点被淘汰回调
 * @param tracer 轨迹采集对象
 * @param info 轨迹点被淘汰信息
 */
- (void)tracer:(TencentMapTrackTracer *)tracer onTracePointEvicted:
(TencentMapTrackTracePointEvictedInfo *)info;
```

#### 六、轨迹点自定义字段

轨迹点自定义字段需要提前通过 [轨迹自定义字段管理](https://lbs.qq.com/service/tracks/tracksInterface/trace_field)创建。
在轨迹采集监听的 onTracePointBeforeCache 回调中通过 TencentMapTrackTracePoint 设置轨迹点自定义字段。

```Objc
- (BOOL)tracer:(TencentMapTrackTracer *)tracer onTracePointBeforeCache:(TencentMapTrackTracePoint *)point
{
	NSDictionary *dict = @{@"id":@1,@"text":@"测试点"};
	point.extraParam = dict;
}
```

#### 七、开始采集

```Objc
[self.tracer startTrace];
```

#### 八、停止采集

```Objc
-(void)endTraceWithOption:(TencentMapTrackTracerEndTraceOption)option;
```

### 4.6 轨迹查询

最后更新时间:2025-03-25

---

本章介绍轨迹查询的实现方式。

#### 一、初始化配置

```Objc
// 初始化轨迹查询配置项
TencentMapTrackQuerierBaseOption *opt = [[TencentMapTrackQuerierBaseOption alloc] init];

opt.service_id = @"service_id"; // 服务id
opt.entity_id = @"entity_id"; // 终端id
opt.start_time = 1691685446; // 开始时间戳
opt.end_time  = 1691739446; // 结束时间戳

// 额外请求字段
opt.extraQueryParams = @{@"test":@"tset"};

// 获取查询实例
self.querier = [self.tracker createQuerier];
// 设置代理
self.querier.delegate = self;
// 进⾏查询
NSURLSessionDataTask *task = [self.querier queryTrackWithOption:opt];
```

#### 二、轨迹查询回调

```Objc
/**
 * @brief 轨迹查询回调
 */
@protocol TencentMapTrackQuerierDelegate <NSObject>

@optional
/**
 * @brief 查询轨迹回调
 * @param querier 轨迹查询对象
 * @param option 轨迹查询参数类
 * @param response 轨迹查询结果
 */
- (void)trackQuerier:(TencentMapTrackQuerier *)querier onTrackQuery:
(TencentMapTrackQuerierBaseOption *)option response:
(TencentMapTrackQuerierBaseResponse *)response;

/**
 * @brief 查询轨迹失败回调
 * @param querier 轨迹查询对象
 * @param option 轨迹查询参数类
 * @param error 轨迹查询错误
 */
- (void)trackQuerier:(TencentMapTrackQuerier *)querier onTrackQuery:
(TencentMapTrackQuerierBaseOption *)option failWithError:(NSError *)error;
```

### 4.7 相关下载

#### 示例下载

[TencentMapTrackDemo](https://mapapi.qq.com/sdk/trackSDK/demo/ios/TencentMapTrackKitDemo.zip)

#### 资源下载

#### TencentMapSDK_Trackx_v1.2.0

2023-11-02

- [iOS_TencentMapSDK_Trackx_v1.2.0](https://mapapi.qq.com/sdk/trackSDK/ios/iOS_TencentMap_TrackSDK_v1.2.0.zip)

### 4.8 合规说明

#### iOS轨迹SDK合规说明

尊敬的开发者：

感谢您选择使用腾讯地图轨迹SDK产品及服务。

根据国家网信办等四部委2019年11月28日发布的《App违法违规收集使用个人信息行为认定方法》（国信办秘字〔2019〕191号），未逐一列出App(包括委托的第三方或嵌入的第三方代码、插件)收集使用个人信息的目的、方式、范围等，可被认定为“**未明示收集使用个人信息的目的、方式和范围**”，从而可能违反《网络安全法》。

为充分落实法律与监管部门的要求，在使用腾讯地图轨迹SDK开发、运营您的App时，应当在使用地图腾讯轨迹SDK产品/服务前向App的最终用户披露腾讯地图轨迹SDK收集及使用个人信息的情形，确保用户在充分知情并明示的情况下使用腾讯地图SDK的相关服务，具体合规要求参见[《腾讯地图轨迹SDK个人信息保护守则》](https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a)。

###### 详细说明

为帮助使用iOS轨迹SDK的开发运营者（以下简称“您”）在符合个人信息保护相关法律法规、政策及标准的规定下合规接入、使用第三方SDK， 深圳市腾讯计算机系统有限公司
（以下简称"我们"）特制定《iOS轨迹 SDK接入使用说明文档》（以下简称“文档”），便于您使用iOS轨迹 SDK 过程中符合相应的合规要求。请您在接入、使用iOS轨迹 SDK前，充分阅读和了解本文档内容。

1. 接入/升级至满足监管新规的最新SDK版本
  - 我们高度重视SDK的功能优化、个人信息安全和保护，将适时升级迭代SDK版本以提升产品的安全性和稳定性，确保符合相关法律法规及、监管及标准的最新合规要求。强烈建议您升级使用最新版本SDK，以便保障您正常使用SDK最新功能、避免因您更新不及时产生的不利影响（例如APP被通报或下架等）。
  - SDK更新后，我们会及时通过官网公告通知或其他适当的方式提醒您更新的内容，以便您及时了解SDK最新版本信息。同时，您可以访问SDK最新版本下载链接：  
      [https://lbs.qq.com/mobile/iosTrackSDK/iosGeoDownload](https://lbs.qq.com/mobile/iosTrackSDK/iosGeoDownload)
2. APP隐私政策中应披露第三方SDK相关情况
  - 请您确保您开发或运营的APP配备了符合监管要求的《隐私政策》文本。请您务必明确告知终端用户您的App集成了第三方SDK服务。您应在《隐私政策》中添加关于本SDK收集使用个人信息的目的、方式和范围等，并显示本SDK的开发运营者名称及隐私政策链接。
  - 我们提供以下告知文案示例供您参考，您可以通过文字或表格方式向用户告知。请您理解SDK不同版本提供的功能服务及所需的字段信息可能会因开发者的选择或配置不同而存在差异，因此请您参考SDK隐私政策及您实际接入使用的SDK运行情况向用户进行充分告知并获得用户的同意。
  - 仅iOS参考示例：

| <!--CODEINLINE-->
第三方SDK名称：iOS轨迹 SDK

第三方SDK提供方的公司名称：深圳市腾讯计算机系统有限公司

使用目的及功能场景：提供地图服务，帮助构建LBS应用程序

处理的个人信息类型：网络类型、设备型号、操作系统及版本、IDFV等信息、应用ID、网络状态、应用本地数据等

第三方SDK隐私政策链接：https://privacy.qq.com/document/preview/a5b9d8dd2788457197dad50cc407234a

第三方SDK官网链接（可选披露）：https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosSummary

处理方式（可选披露）：1、采用SSL协议加密及HTTPS传输加密技术保障安全；2、采取加密、去标识化等安全措施脱敏处理

<!--/CODEINLINE--> |
| --- |

3. 获得用户同意后再初始化SDK  
    为满足法律法规及监管要求，您应确保在获得用户的同意后再初始化SDK，并在用户触发SDK具体功能服务后通过配置SDK的相关参数完成发送请求的调用，此时SDK才会按照您设置的配置方式采集功能所需的个人信息或申请功能所需的权限。为了避免您在获取用户同意前，提前启动SDK收集使用用户个人信息，SDK提供了延迟SDK初始化调用的API接口、合规初始化技术配置方案，点击[此处](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/agreePrivacy)查看详细操作指引。
  - 第一步：确保在用户阅读APP隐私政策并取得用户授权之后，按APP功能需要在合适时机调用正式初始化函数 [[TencentMapTrackService service] setPrivacyAgreement: YES]  
      初始化SDK。反之，如果用户不同意《隐私政策》授权，则不能调用正式初始化函数。
  - 第二步：按照您APP功能场景调用SDK功能配置参数，在用户触发具体功能场景时完成SDK功能的调用。
4. 可选信息配置开关  
    SDK向您提供了可选个人信息及权限的控制开关，您可以根据APP所需的SDK功能服务自行配置打开或关闭隐私信息请求开关。
  - 配置可选权限  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用  
      请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/uploadTrack)查看详细操作指引。
  - 配置可选参数  
      请您注意，SDK不强制获取可选参数，即使没有获取可选参数，SDK提供的基本功能也能正常运行。您可以配置可选参数，以便使用SDK提供的其他可选功能。建议调用请求前在合适的时机调用SDK提供的方法，在用户授权的情况下获取声明中的参数信息。点击[此处](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosGeoUse)查看详细操作指引。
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
6. 联系方式  
    我们设立了专门的个人信息保护团队和个人信息保护负责人, 如果您和/或终端用户对本规则或个人信息保护相关事宜有任何疑问或投诉、建议时, 可以通过以下方式与我们联系:  
    1.通过 腾讯客服（[https://kf.qq.com/](https://kf.qq.com/) ）或 [填写工单](https://lbs.qq.com/dev/console/ticket/categories)与我们联系  
    2.邮寄信件至: 中国广东省深圳市南山区海天二路33号腾讯滨海大厦 数据隐私保护部(收)邮编: 518054  
    我们将尽快审核所涉问题, 并在15个工作日或法律法规规定的期限内予以反馈。
7. 注意事项  
    1.您接入iOS轨迹 SDK前的合规自查  
    为确保您就本SDK的使用获得终端用户的授权，且遵守个人信息保护要求和合规流程，我们建议您在接入iOS轨迹 SDK前进行合规自查。  
    2.以下合规文件供开发者参考
  - 请仔细阅读并按本说明文档提示对您APP的《隐私政策》进行合规自查。
  - 请务必做延迟初始化配置，确保获得用户同意后再初始化SDK。
  - 当iOS轨迹 SDK基于最新的法律法规或监管要求进行更新后，请您在收到版本更新通知时及时将您APP集成的iOS轨迹 SDK升级到最新版本。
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

1. 确保已使用最新版本的腾讯位置服务SDK。
2. 您应确保您所开发或运营的App有《隐私政策》，并且在App用户首次启动App时弹出《隐私政策》让用户确认。
3. 您务必告知App用户您的App使用了腾讯地图SDK服务，如在使用APP前以文字的方式告知用户为了使用地图导航、定位等目的，我们的产品中会嵌入合作方的SDK，例如腾讯定位SDK需要您打开设备位置权限并收集设备所在位置相关信息、设备识别号、联网相关信息。
4. 您务必确保App用户点击同意《隐私政策》之后，再调用腾讯地图SDK服务。
