# 腾讯位置服务 · 地图服务API

> 来源：https://lbs.qq.com/docs-square ｜ 分类产品数：33 ｜ 抓取时间：2026-12-06

## 目录

- [1. 地点检索](#1-地点检索)
  - [1.1 概述](#11-概述)
  - [1.2 周边搜索](#12-周边搜索)
  - [1.3 城市/区域搜索](#13-城市区域搜索)
  - [1.4 矩形范围(屏幕视野内)搜索](#14-矩形范围屏幕视野内搜索)
  - [1.5 AOI范围搜索](#15-aoi范围搜索)
  - [1.6 多边形范围搜索](#16-多边形范围搜索)
  - [1.7 周边推荐（explore）](#17-周边推荐explore)
  - [1.8 周边推荐（here）](#18-周边推荐here)
  - [1.9 POI详情](#19-poi详情)
- [2. 多边形检索](#2-多边形检索)
  - [2.1 多边形范围搜索](#21-多边形范围搜索)
- [3. 周边推荐（explore）](#3-周边推荐explore)
  - [3.1 周边推荐（explore）](#31-周边推荐explore)
- [4. 周边推荐（here）](#4-周边推荐here)
  - [4.1 周边推荐（here）](#41-周边推荐here)
- [5. POI详情](#5-poi详情)
  - [5.1 POI详情](#51-poi详情)
- [6. 关键词输入提示](#6-关键词输入提示)
  - [6.1 概述](#61-概述)
  - [6.2 请求URL](#62-请求url)
  - [6.3 请求参数](#63-请求参数)
  - [6.4 响应结果](#64-响应结果)
  - [6.5 调用示例](#65-调用示例)
- [7. 行政区划查询](#7-行政区划查询)
  - [7.1 概述](#71-概述)
  - [7.2 获取省市区列表](#72-获取省市区列表)
  - [7.3 获取下级行政区划](#73-获取下级行政区划)
  - [7.4 行政区划搜索](#74-行政区划搜索)
  - [7.5 响应结果](#75-响应结果)
  - [7.6 行政区划代码（adcode）规则说明](#76-行政区划代码adcode规则说明)
  - [7.7 调用示例](#77-调用示例)
  - [7.8 行政区划编码表下载](#78-行政区划编码表下载)
- [8. 沿途搜索](#8-沿途搜索)
  - [8.1 概述](#81-概述)
  - [8.2 请求URL](#82-请求url)
  - [8.3 请求参数](#83-请求参数)
  - [8.4 响应结果](#84-响应结果)
  - [8.5 调用示例](#85-调用示例)
- [9. AOI边界查询](#9-aoi边界查询)
  - [9.1 概述](#91-概述)
  - [9.2 请求URL](#92-请求url)
  - [9.3 请求参数](#93-请求参数)
  - [9.4 响应结果](#94-响应结果)
  - [9.5 调用示例](#95-调用示例)
- [10. 危险地点查询](#10-危险地点查询)
  - [10.1 概述](#101-概述)
  - [10.2 请求URL](#102-请求url)
  - [10.3 请求参数](#103-请求参数)
  - [10.4 响应结果](#104-响应结果)
  - [10.5 调用示例](#105-调用示例)
- [11. POI关联](#11-poi关联)
  - [11.1 概述](#111-概述)
  - [11.2 请求URL](#112-请求url)
  - [11.3 请求参数](#113-请求参数)
  - [11.4 响应结果](#114-响应结果)
  - [11.5 调用示例](#115-调用示例)
- [12. 逆地址解析](#12-逆地址解析)
  - [12.1 概述](#121-概述)
  - [12.2 请求URL](#122-请求url)
  - [12.3 请求参数](#123-请求参数)
  - [12.4 响应结果](#124-响应结果)
  - [12.5 调用示例](#125-调用示例)
- [13. 地址解析](#13-地址解析)
  - [13.1 概述](#131-概述)
  - [13.2 请求URL](#132-请求url)
  - [13.3 请求参数](#133-请求参数)
  - [13.4 响应结果](#134-响应结果)
  - [13.5 调用示例](#135-调用示例)
- [14. 智能地址解析](#14-智能地址解析)
  - [14.1 概述](#141-概述)
  - [14.2 使用指南](#142-使用指南)
  - [14.3 请求URL](#143-请求url)
  - [14.4 请求参数](#144-请求参数)
  - [14.5 响应结果](#145-响应结果)
  - [14.6 调用示例](#146-调用示例)
- [15. 地址真实性分析](#15-地址真实性分析)
  - [15.1 地址真实性分析（地址验真）API接口文档](#151-地址真实性分析地址验真api接口文档)
- [16. 地址纠正补全](#16-地址纠正补全)
  - [16.1 地址纠正补全API 文档](#161-地址纠正补全api-文档)
- [17. 地址异常错误分析](#17-地址异常错误分析)
  - [17.1 地址异常错误分析API 文档](#171-地址异常错误分析api-文档)
- [18. 名称与地址匹配真实性校验](#18-名称与地址匹配真实性校验)
  - [18.1 地点名称与地址匹配真实性校验API](#181-地点名称与地址匹配真实性校验api)
- [19. 地址地点分析](#19-地址地点分析)
  - [19.1 地址地点分析API 文档](#191-地址地点分析api-文档)
- [20. 路线规划](#20-路线规划)
  - [20.1 概述](#201-概述)
  - [20.2 1）驾车（driving）路线规划](#202-1驾车driving路线规划)
  - [20.3 2）步行（walking）路线规划](#203-2步行walking路线规划)
  - [20.4 3）骑行（bicycling）路线规划](#204-3骑行bicycling路线规划)
  - [20.5 4）电动车（ebicycling）路线规划](#205-4电动车ebicycling路线规划)
  - [20.6 5）公交（transit）路线规划](#206-5公交transit路线规划)
  - [20.7 6）新能源汽车（edriving）路线规划](#207-6新能源汽车edriving路线规划)
  - [20.8 polyline 坐标解压](#208-polyline-坐标解压)
  - [20.9 polyline_idx说明](#209-polylineidx说明)
  - [20.10 注意事项](#2010-注意事项)
- [21. 未来驾车ETA](#21-未来驾车eta)
  - [21.1 概述](#211-概述)
  - [21.2 请求URL](#212-请求url)
  - [21.3 请求参数](#213-请求参数)
  - [21.4 响应结果](#214-响应结果)
  - [21.5 调用示例](#215-调用示例)
- [22. 批量距离计算](#22-批量距离计算)
  - [22.1 概述](#221-概述)
  - [22.2 请求URL（GET请求）](#222-请求urlget请求)
  - [22.3 请求参数（GET请求）](#223-请求参数get请求)
  - [22.4 请求URL（POST请求）](#224-请求urlpost请求)
  - [22.5 请求参数（POST请求）](#225-请求参数post请求)
  - [22.6 响应结果](#226-响应结果)
  - [22.7 调用示例 （GET请求）](#227-调用示例-get请求)
  - [22.8 调用示例 （POST请求）](#228-调用示例-post请求)
  - [22.9 响应示例](#229-响应示例)
  - [22.10 应用场景与方案解析](#2210-应用场景与方案解析)
  - [22.11 1.网约出租车派单计算](#2211-1网约出租车派单计算)
  - [22.12 2.网约出租车顺风车派单计算](#2212-2网约出租车顺风车派单计算)
  - [22.13 3.大件物流-装车/送货顺序计算](#2213-3大件物流-装车送货顺序计算)
  - [22.14 4.物流配送-配送员最优取派件顺序](#2214-4物流配送-配送员最优取派件顺序)
  - [22.15 5.外卖业务配送](#2215-5外卖业务配送)
- [23. 货车路线规划](#23-货车路线规划)
  - [23.1 2、货车路线规划](#231-2货车路线规划)
- [24. 距离矩阵](#24-距离矩阵)
  - [24.1 3、货车距离矩阵](#241-3货车距离矩阵)
- [25. 等时等距可达圈](#25-等时等距可达圈)
  - [25.1 概述](#251-概述)
  - [25.2 请求URL](#252-请求url)
  - [25.3 请求参数](#253-请求参数)
  - [25.4 响应结果](#254-响应结果)
  - [25.5 调用示例](#255-调用示例)
  - [25.6 响应示例](#256-响应示例)
- [26. IP定位](#26-ip定位)
  - [26.1 概述](#261-概述)
  - [26.2 请求URL](#262-请求url)
  - [26.3 请求参数](#263-请求参数)
  - [26.4 响应结果](#264-响应结果)
  - [26.5 调用示例](#265-调用示例)
- [27. 智能硬件定位](#27-智能硬件定位)
  - [27.1 概述](#271-概述)
  - [27.2 请求URL](#272-请求url)
  - [27.3 请求参数](#273-请求参数)
  - [27.4 响应结果](#274-响应结果)
  - [27.5 请求示例](#275-请求示例)
  - [27.6 响应示例](#276-响应示例)
- [28. 坐标转换](#28-坐标转换)
  - [28.1 概述](#281-概述)
  - [28.2 请求URL](#282-请求url)
  - [28.3 请求参数](#283-请求参数)
  - [28.4 响应结果](#284-响应结果)
  - [28.5 调用示例](#285-调用示例)
- [29. WMTS 栅格瓦片服务](#29-wmts-栅格瓦片服务)
  - [29.1 概述](#291-概述)
  - [29.2 GetCapabilities(获取服务的元信息)](#292-getcapabilities获取服务的元信息)
  - [29.3 GetTile(获取切片)](#293-gettile获取切片)
- [30. 动态交通（新：交通路况）](#30-动态交通新交通路况)
  - [30.1 概述](#301-概述)
  - [30.2 城市路况查询](#302-城市路况查询)
  - [30.3 交通事件查询](#303-交通事件查询)
  - [30.4 实时堵点查询](#304-实时堵点查询)
  - [30.5 道路开通封闭信息](#305-道路开通封闭信息)
- [31. 地点云](#31-地点云)
  - [31.1 概述](#311-概述)
  - [31.2 基础定义](#312-基础定义)
  - [31.3 使用三步走](#313-使用三步走)
  - [31.4 云存储API](#314-云存储api)
  - [31.5 云搜索API](#315-云搜索api)
  - [31.6 Key权限与数据安全](#316-key权限与数据安全)
  - [31.7 更新日志](#317-更新日志)
- [32. 轨迹云](#32-轨迹云)
  - [32.1 概述](#321-概述)
  - [32.2 使用限制](#322-使用限制)
  - [32.3 基础定义](#323-基础定义)
  - [32.4 使用三步走](#324-使用三步走)
  - [32.5 开发实践教程](#325-开发实践教程)
  - [32.6 终端自定义字段管理](#326-终端自定义字段管理)
  - [32.7 终端管理](#327-终端管理)
  - [32.8 终端搜索](#328-终端搜索)
  - [32.9 轨迹自定义字段管理](#329-轨迹自定义字段管理)
  - [32.10 轨迹上传](#3210-轨迹上传)
  - [32.11 轨迹查询/优化](#3211-轨迹查询优化)
  - [32.12 实时轨迹优化](#3212-实时轨迹优化)
  - [32.13 轨迹重合分析](#3213-轨迹重合分析)
  - [32.14 更新日志](#3214-更新日志)
- [33. 静态图](#33-静态图)
  - [33.1 入门及使用限制](#331-入门及使用限制)
  - [33.2 接口文档](#332-接口文档)
  - [33.3 更新日志](#333-更新日志)

## 1. 地点检索

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceSearch
> 分组：搜索服务

### 1.1 概述

提供多种搜索接口、多种搜索功能，适用于不同场景，包括：
1. 地点搜索（既：地点关键词搜索，place/v1/search）包含以下三种搜索方式

- 指定城市/区域搜索（关键参数：boundary=region）：如在北京搜索景点。新增高级参数：支持获取车站、机场、园区等较大范围地点的子点和出入口热度，辅助用户选择准确目的地。\
- 周边搜索（关键参数：boundary=nearby）：如，搜索颐和园附近半径500米内的酒店（一个圆形范围）；
- 矩形范围搜索（关键参数：boundary=rectangle）：在地图应用中，往往用于视野内搜索，因为显示地图的区域是个矩形。

2. 多边形范围搜索（/ws/place/v1/search_by_polygon）：自定义多边形范围进行地点搜索，由此您可以更好地控制搜索范围的准确性。\
3. 周边推荐（/ws/place/v1/explore）：只需提供中心点及半径（无须关键词），即可搜索获取周边高热度地点，一般用于发送位置、地点签到等场景，自动为用户提供备选地点列表\
4. POI详情（/ws/place/v1/detail）：通过POI ID查询POI信息

### 1.2 周边搜索

![](http://p.qpic.cn/lbsconsole/0/f557043163e95729352bbcde221d65c3/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/search](https://apis.map.qq.com/ws/place/v1/search)\
> Method: GET

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceSearch#2)

#### 请求参数

请求方式（Method）： GET

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| keyword | 是 | 搜索关键字，长度最大96个字节，**注**：keyword仅支持检索一个。<br>（API采用UTF-8字符编码，1个英文字符占用1个字节，1个中文字符占3个字节，具体请参阅相关技术资料） | keyword=酒店，注意键值要进行URL编码（推荐encodeURI），如<br>keyword=%e9%85%92%e5%ba%97 |
| boundary | 是 | 格式：<br>boundary=nearby(lat,lng,radius[, auto_extend])<br>子参数：<br>lat,lng：搜索中心点的经纬度，格式顺序为纬度在前，经度在后<br>radius：搜索半径，单位：米，取值范围：10到1000<br>auto_extend：[可选] 是否自动扩大范围，取值：<br>0 不扩大<br>1 [默认] 自动扩大范围（依次按照按1公里、2公里、5公里，<br>最大到全城市范围搜索） | boundary=nearby(28.681114,115.918377,1000,1) |
| get_subpois | 否 | 是否返回子地点，如大厦停车场、出入口等取值：<br>0 [默认]不返回<br>1 返回 | get_subpois=1 |
| filter | 否 | 筛选条件<br>1. 指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>2. 排除指定分类，语句格式为：<br>category&lt;>分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>3. 筛选有电话的地点：tel&lt;>null | **搜索指定分类**<br>分类名：filter=category=公交车站 <br>分类编码：filter=category=271013 <br>**搜索多个分类**<br>分类名：filter=category=大学,中学 <br>分类编码：filter=category= 241000,241100 <br>**排除指定分类**<br>分类名：filter=category&lt;>商务楼宇 <br>分类编码：filter=category&lt;>281200 <br>（注意参数值要进行url编码） |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>category_code - poi分类编码 | added_fields=category_code |
| orderby | 否 | 排序，支持按距离由近到远排序，取值：_distance<br>说明：<br>1. 周边搜索默认排序会综合考虑距离、权重等多方面因素<br>2. 设置按距离排序后则**仅考虑距离远近**，一些低权重的地点可能因距离近排在前面，导致体验下降 | orderby=_distance |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 第x页，默认第1页 | page_index=2 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）页码超过总页数之后返回最后的page_size条结果。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | category_code |  |  |  | number | 否 | POI（地点）分类编码，设置added_fields=category_code时返回 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 直线距离，单位： 米，在周边搜索、城市范围搜索传入定位点时返回 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |
| sub_pois |  |  |  |  | array | 否 | 子地点列表，仅在输入参数get_subpois=1时返回 |
|  | parent_id |  |  |  | string | 是 | 主地点ID，对应data中的地点ID |
|  | id |  |  |  | string | 是 | 地点唯一标识 |
|  | title |  |  |  | string | 是 | 地点名称 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | address |  |  |  | string | 是 | 地址 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat | number |  |  | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> //周边搜索（圆形范围）：boundary=nearby(lat,lng&lt;中心坐标>,radius&lt;半径/米>)\
> [https://apis.map.qq.com/ws/place/v1/search?boundary=nearby(40.040589,116.273543,1000)&keyword=公园&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/search?boundary=nearby(40.040589,116.273543,1000)&keyword=%E5%85%AC%E5%9B%AD&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/search?boundary=nearby(40.040589,116.273543,1000)&keyword=公园&page_size=10&page_index=1&key=请在此输入您的key)

### 1.3 城市/区域搜索

![](http://p.qpic.cn/lbsconsole/0/e9b025d3abeccef5775b1286cbbf4725/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/search](https://apis.map.qq.com/ws/place/v1/search) \
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| keyword | 是 | 搜索关键字，长度最大96个字节，**注**：keyword仅支持检索一个。<br>（API采用UTF-8字符编码，1个英文字符占用1个字节，<br>1个中文字符占3个字节，具体请参阅相关技术资料） | keyword=酒店，注意键值要进行URL编码（推荐encodeURI），如<br>keyword=%e9%85%92%e5%ba%97 |
| boundary | 是 | 城市区域搜索，格式：<br>boundary=region(city_name [,auto_extend][,lat,lng])<br>子参数：<br>city_name：检索城市名称， 如北京市，同时支持adcode（行政区划代码，可精确到区县级），如130681<br>auto_extend：[可选]当前范围无结果时，是否自动扩大范围，取值<br>0 仅在当前城市搜索；<br>1 [默认] 若当前城市搜索无结果，则自动扩大范围；<br>2 限制在当前区/县范围搜索，无结果时不自动扩大范围（仅在传入city_name为区级或区级行政区划代码时有效）。<br>lat,lng：[可选] 当keyword使用酒店、超市等泛分类关键词时，这类场景大多倾向于搜索附近，传入此经纬度，搜索结果会优先就近地点，体验更优。格式顺序为纬度在前，经度在后 | boundary=region(北京,1,40.040493,116.273545) |
|  |  | POI区域搜索，格式：<br>boundary=region(poi:poiid)<br>子参数：<br>poiid：检索POI区域 id， 如：16242010185520789715 <br>**注意**：只有POI存在AOI轮廓时支持搜索，比如园区、商场等。 | boundary=region(poi:16242010185520789715) |
| get_subpois | 否 | 是否返回子地点，如大厦停车场、出入口等取值：<br>0 [默认]不返回<br>1 返回 | get_subpois=1 |
| 返回子点热度 | 否 | 支持获取车站、机场、园区等较大范围地点的子点和出入口热度，辅助用户选择准确目的地。<br>本参数属于高级付费参数，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通试用。<br>![](http://p.qpic.cn/lbsconsole/0/b7afbb50721ba713f4b3936d3a6b98de/0) |  |
| filter | 否 | 筛选条件<br>1. 指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>2. 排除指定分类，语句格式为：<br>category&lt;>分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>3. 筛选有电话的地点：tel&lt;>null | **搜索指定分类**<br>分类名：filter=category=公交车站 <br>分类编码：filter=category=271013 <br>**搜索多个分类**<br>分类名：filter=category=大学,中学 <br>分类编码：filter=category= 241000,241100 <br>**排除指定分类**<br>分类名：filter=category&lt;>商务楼宇 <br>分类编码：filter=category&lt;>281200 <br>（注意参数值要进行url编码） |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>category_code - poi分类编码 | added_fields=category_code |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 第x页，默认第1页 | page_index=2 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果 - 正常搜索结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）页码超过总页数之后返回最后的page_size条结果。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | category_code |  |  |  | number | 否 | POI（地点）分类编码，设置added_fields=category_code时返回 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 距离，单位： 米，在周边搜索、城市范围搜索传入定位点时返回 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |
| sub_pois |  |  |  |  | array | 否 | 子地点列表，仅在输入参数get_subpois=1时返回 |
|  | parent_id |  |  |  | string | 是 | 主地点ID，对应data中的地点ID |
|  | id |  |  |  | string | 是 | 地点唯一标识 |
|  | title |  |  |  | string | 是 | 地点名称 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | address |  |  |  | string | 是 | 地址 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat | number |  |  | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |
| lines |  |  |  |  | array | 否 | 搜索公交线路数组，每项为一个公交路线对象 |
|  | id |  |  |  | string | 否 | 公交线路唯一标识 |
|  | title |  |  |  | string | 否 | 公交线路名称 |
|  | origin |  |  |  | object | 否 | 当前公交线路的始发站 |
|  |  | title |  |  | string | 否 | 始发站站点名称 |
|  | destination |  |  |  | object | 否 | 当前公交线路的终点站 |
|  |  | title |  |  | string | 否 | 终点站站点名称 |
| region |  |  |  |  | object | 是 | POI数据所属地区 |
|  | title |  |  |  | string | 是 | 所属地区名称 |

#### 响应结果 - 按城市统计结果

当搜索范围过大，如 boundary=region(全国) 时，而且keyword的搜索结果在各城市无明显权重特别高的时，将返回各城市搜索结果数量的统计数，您可以将此统计结果展示给用户，供用户缩小城市范围，再次发起搜索使用。
![](http://p.qpic.cn/lbsconsole/0/3dceca30ed4d82cea2785a270daa9e47/0)

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
| cluster |  |  |  |  | array | 是 | 统计结果数组 |
|  | title |  |  |  | string | 是 | 城市名称 |
|  | count |  |  |  | number | 是 | 根据搜索条件，在该城市搜到的结果数 |

#### 调用示例：正常搜索结果

> //GET请求示例，注意参数值要进行URL编码\
> //指定地区名称，不自动扩大范围：boundary=region(北京,0)\
> [https://apis.map.qq.com/ws/place/v1/search?boundary=region(北京,0)&keyword=颐和园&page_size=20&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/search?boundary=region(%E5%8C%97%E4%BA%AC,0)&keyword=%E9%A2%90%E5%92%8C%E5%9B%AD&page_size=20&page_index=1&key=OB4BZ-D4W3U-*****)

前往示例中心 在线体验 ➤

#### 调用示例：按城市统计结果

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/place/v1/search?boundary=region(全国)&keyword=博物馆&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/search?boundary=region(%E5%85%A8%E5%9B%BD)&keyword=%E5%8D%9A%E7%89%A9%E9%A6%86&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/search?boundary=region(全国)&keyword=博物馆&key=请在此输入您的key)

### 1.4 矩形范围(屏幕视野内)搜索

![](http://p.qpic.cn/lbsconsole/0/ea53f0260612417c90ce26b81cf0804c/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/search](https://apis.map.qq.com/ws/place/v1/search) \
> Method: GET

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceSearch#3)

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| keyword | 是 | 搜索关键字，长度最大96个字节，**注**：keyword仅支持检索一个。<br>（API采用UTF-8字符编码，1个英文字符占用1个字节，<br>1个中文字符占3个字节，具体请参阅相关技术资料） | keyword=酒店，注意键值要进行URL编码（推荐encodeURI），如<br>keyword=%e9%85%92%e5%ba%97 |
| boundary | 是 | 格式：<br>boundary=rectangle(lat,lng,lat,lng)<br>子参数：<br>由矩形左下角（西南）和右上角（东北）两对经纬度组成，格式顺序为纬度在前，经度在后 | boundary=rectangle(40.037961,116.267921,40.051036,116.284873) |
| filter | 否 | 筛选条件<br>1. 指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>2. 排除指定分类，语句格式为：<br>category&lt;>分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>3. 筛选有电话的地点：tel&lt;>null | **搜索指定分类**<br>分类名：filter=category=公交车站 <br>分类编码：filter=category=271013 <br>**搜索多个分类**<br>分类名：filter=category=大学,中学 <br>分类编码：filter=category= 241000,241100 <br>**排除指定分类**<br>分类名：filter=category&lt;>商务楼宇 <br>分类编码：filter=category&lt;>281200 <br>（注意参数值要进行url编码） |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>category_code - poi分类编码 | added_fields=category_code |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 第x页，默认第1页 | page_index=2 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）页码超过总页数之后返回最后的page_size条结果。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | category_code |  |  |  | number | 否 | POI（地点）分类编码，设置added_fields=category_code时返回 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> //矩形区域范围：boundary=rectangle(lat,lng&lt;左下/西南>, lat,lng&lt;右上/东北>)\
> [https://apis.map.qq.com/ws/place/v1/search?boundary=rectangle(39.907293,116.368935,39.914996,116.379321)&keyword=美食&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/search?boundary=rectangle(39.907293,116.368935,39.914996,116.379321)&keyword=%E7%BE%8E%E9%A3%9F&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/search?boundary=rectangle(39.907293,116.368935,39.914996,116.379321)&keyword=美食&page_size=10&page_index=1&key=请在此输入您的key)

### 1.5 AOI范围搜索

本接头提供基于地点AOI范围内的地点搜索能力，如园区、商场内的地点搜索。

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/search](https://apis.map.qq.com/ws/place/v1/search)
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=您的KEY |
| keyword | 是 | 搜索关键字，长度最大96个字节，**注**：keyword仅支持检索一个。<br>（API采用UTF-8字符编码，1个英文字符占用1个字节，<br>1个中文字符占3个字节，具体请参阅相关技术资料） | keyword=酒店，注意键值要进行URL编码（推荐encodeURI），如<br>keyword=%e9%85%92%e5%ba%97 |
| boundary | 是 | 格式：<br>boundary=rectangle(lat,lng,lat,lng)<br>子参数：<br>由矩形左下角（西南）和右上角（东北）两对经纬度组成，格式顺序为纬度在前，经度在后 | boundary=rectangle(40.037961,116.267921,40.051036,116.284873) |
| filter | 否 | 筛选条件<br>1. 指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>2. 排除指定分类，语句格式为：<br>category&lt;>分类名1,分类名2 <br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)）<br>3. 筛选有电话的地点：tel&lt;>null | **搜索指定分类**<br>分类名：filter=category=公交车站 <br>分类编码：filter=category=271013 <br>**搜索多个分类**<br>分类名：filter=category=大学,中学 <br>分类编码：filter=category= 241000,241100 <br>**排除指定分类**<br>分类名：filter=category&lt;>商务楼宇 <br>分类编码：filter=category&lt;>281200 <br>（注意参数值要进行url编码） |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>category_code - poi分类编码 | added_fields=category_code |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 第x页，默认第1页 | page_index=2 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 1.6 多边形范围搜索

本接口提供基于多边形范围的地点搜索能力。

![](http://p.qpic.cn/lbsconsole/0/a09923ad3f6382ccdd0b2b41870a747f/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/search_by_polygon](https://apis.map.qq.com/ws/place/v1/search_by_polygon)\
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key：您可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能 | key=OB4BZ-D4W3U-*** |
| polygon | 是 | 多边形区域：<br>1. 格式为lat,lng;lat,lng…<br>2. 支持凸多边形及凹多边形，多边形不可自相交<br>4. 面积&lt;30平方公里<br>5. 目前多边形不支持支持跨城市 | polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201 |
| keyword | 是 | 搜索关键字，长度最大96个字节，注：keyword仅支持检索一个。<br>API采用UTF-8字符编码，1个英文字符占用1个字节，1个中文字符占3个字节，具体请参阅相关技术资料） | keyword=美食 |
| filter | 否 | 筛选条件<br>1. 指定分类筛选，语句格式为：category=分类名1,分类名2<br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：POI分类表）<br>2. 排除指定分类，语句格式为：category&lt;>分类名1,分类名2分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：POI分类表） | 搜索指定分类filter=category=公交站<br>搜索多个分类filter=category=大学,中学 <br>排除指定分类 filter=category&lt;>商务楼宇<br>注意参数值要进行url编码） |
| get_subpois | 否 | 是否返回子地点，如大厦停车场、出入口等取值：<br>0 [默认]不返回<br>1 返回 | get_subpois=1 |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 页码，默认第1页 | page_index=1 |
| output | 否 | 返回值类型：json、jsonp | output=jsonp |
| callback | 否 | 回调函数 | callback=cb |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）页码超过总页数之后返回最后的page_size条结果。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 距离，单位： 米，在周边搜索、城市范围搜索传入定位点时返回 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |
| sub_pois |  |  |  |  | array | 否 | 子地点列表，仅在输入参数get_subpois=1时返回 |
|  | parent_id |  |  |  | string | 是 | 主地点ID，对应data中的地点ID |
|  | id |  |  |  | string | 是 | 地点唯一标识 |
|  | title |  |  |  | string | 是 | 地点名称 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | address |  |  |  | string | 是 | 地址 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat | number |  |  | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/place/v1/search_by_polygon?polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201&keyword=公园&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/search_by_polygon?polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201&keyword=%E5%85%AC%E5%9B%AD&key=OB4BZ-D4W3U-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/search_by_polygon?polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201&keyword=公园&key=请在此输入您的key)

### 1.7 周边推荐（explore）

只需提供搜索中心点及半径（无须关键词），即可搜索获取周边高热度地点，\
一般用于发送位置、门店签到等场景，自动为用户提供备选地点列表
![](http://p.qpic.cn/lbsconsole/0/2e516313fcb229c0d1366f42abdefeed/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/explore](https://apis.map.qq.com/ws/place/v1/explore)\
> Method: GET

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceSearch#6)

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| boundary | 是 | 格式：<br>boundary=nearby(lat,lng,radius[, auto_extend])<br>子参数：<br>lat,lng：搜索中心点的经纬度，纬度在前，经度在后<br>radius：搜索半径，单位：米，取值范围：200到1000<br>auto_extend：[可选] 当前范围无结果时，是否自动扩大范围，取值：<br>0 不扩大<br>1 [默认] 自动扩大范围（依次按照按1公里、2公里、5公里，最大到全城市范围搜索） | boundary=nearby(28.681114,115.918377,1000,1) |
| policy | 否 | 搜索策略，可选值： <br>1 [默认]地点签到场景，针对用户签到的热门 地点进行优先排序。 <br>2 位置共享场景，用于发送位置、位置分享等场景的热门地点优先排序，支持公交站点、公共卫生间等小点召回。 | policy=1 |
| filter | 否 | 筛选条件，支持指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)） | **搜索指定分类**<br>filter=category=公交车站 <br>分类编码：filter=category=271013<br>**搜索多个分类**<br>filter=category=大学,中学<br>分类编码：filter=category= 241000,241100<br>（注意参数值要进行url编码） |
| orderby | 否 | 排序，支持按距离由近到远排序，取值：_distance<br>说明：周边搜索默认排序会综合考虑距离、权重等多方面因素，而设置按距离排序后则仅考虑距离远近，一些低权重的地点可能因距离近排在前面 | orderby=_distance |
| location_mode | 否 | 返回的POI坐标模式，当搜索中心点坐标在结果中的某个POI（AOI）范围内： <br>0 [默认]返回搜索中心点坐标 <br>1 返回POI（AOI）标注位置坐标 | location_mode=1 |
| address_format | 否 | 地址格式，可选值：short，返回不包含省市区的短地址 <br>（缺省则为包含省市区的标准地址） | address_format=short |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 第x页，默认第1页 | page_index=2 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）超过搜索结果总数 或 最大200条限制时，将返回最后一页数据。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 与boundary传入的经纬度的直线距离，单位： 米 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求\
> //周边推荐：boundary=nearby(lat,lng&lt;中心坐标>,radius&lt;半径/米>)\
> [https://apis.map.qq.com/ws/place/v1/explore?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/explore?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/explore?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=请在此输入您的key)

### 1.8 周边推荐（here）

与explore相似，只需提供搜索中心点及半径（无须关键词），即可搜索获取周边高热度地点，
但本接口侧重于以地标+主要的路+近距离POI为主，着力描述当前位置，同时提供到家场景（如创建收货地址）、出行场景的地点推荐。

![](http://p.qpic.cn/lbsconsole/0/09903b0319326512a589540202554e35/0)
#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/here](https://apis.map.qq.com/ws/place/v1/here)\
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| boundary | 是 | 格式：<br>boundary=nearby(lat,lng,radius[, auto_extend])<br>子参数：<br>lat,lng：搜索中心点的经纬度，纬度在前，经度在后<br>radius：搜索半径，单位：米，取值范围：10到1000 | boundary=nearby(28.681114,115.918377,1000) |
| policy | 否 | 搜索策略： <br>policy=1[默认] 以地标+主要的路+近距离POI为主，着力描述当前位置； <br>policy=2 到家场景：筛选合适收货的POI，并会细化收货地址，精确到楼栋； <br>policy=3 出行场景：过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化。 | policy=1 |
| filter | 否 | 筛选条件，支持指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)） | **搜索指定分类**<br>filter=category=公交站<br>**搜索多个分类**<br>filter=category=美食,购物 |
| address_format | 否 | 地址格式，可选值：short，返回不包含省市区的短地址 <br>（缺省则为包含省市区的标准地址） | address_format=short |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回10条数据(data) |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 与boundary传入的经纬度的直线距离，单位： 米 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求\
> //周边推荐：boundary=nearby(lat,lng&lt;中心坐标>,radius&lt;半径/米>)\
> [https://apis.map.qq.com/ws/place/v1/here?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/here?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/here?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=请在此输入您的key)

### 1.9 POI详情

提供通过POI ID查询其基础详情信息的能力。

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/detail](https://apis.map.qq.com/ws/place/v1/detail)\
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-***** |
| id | 是 | 腾讯地图POI（地点）唯一标识（即：POI ID），支持多poiid检索，最大支持10个，用英文逗号分隔 | id=6621879543162709731 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区/县，当type（POI类型）为3（公交线路）时，district由city补全 |

#### 调用示例

> //GET请求\
> //查询ID为6621879543162709731的地点信息\
> [https://apis.map.qq.com/ws/place/v1/detail?id=6621879543162709731&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/detail?id=6621879543162709731&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/detail?id=6621879543162709731&key=请在此输入您的key)

## 2. 多边形检索

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceSearch#5
> 分组：搜索服务
> 说明：该产品在官网以「1. 地点检索」页面的章节形式提供，此处仅收录对应章节；同页完整内容见本文件「1. 地点检索」。

### 2.1 多边形范围搜索

本接口提供基于多边形范围的地点搜索能力。

![](http://p.qpic.cn/lbsconsole/0/a09923ad3f6382ccdd0b2b41870a747f/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/search_by_polygon](https://apis.map.qq.com/ws/place/v1/search_by_polygon)\
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key：您可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能 | key=OB4BZ-D4W3U-*** |
| polygon | 是 | 多边形区域：<br>1. 格式为lat,lng;lat,lng…<br>2. 支持凸多边形及凹多边形，多边形不可自相交<br>4. 面积&lt;30平方公里<br>5. 目前多边形不支持支持跨城市 | polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201 |
| keyword | 是 | 搜索关键字，长度最大96个字节，注：keyword仅支持检索一个。<br>API采用UTF-8字符编码，1个英文字符占用1个字节，1个中文字符占3个字节，具体请参阅相关技术资料） | keyword=美食 |
| filter | 否 | 筛选条件<br>1. 指定分类筛选，语句格式为：category=分类名1,分类名2<br>分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：POI分类表）<br>2. 排除指定分类，语句格式为：category&lt;>分类名1,分类名2分类词数量建议不超过5个，支持设置分类编码（支持的分类请参考：POI分类表） | 搜索指定分类filter=category=公交站<br>搜索多个分类filter=category=大学,中学 <br>排除指定分类 filter=category&lt;>商务楼宇<br>注意参数值要进行url编码） |
| get_subpois | 否 | 是否返回子地点，如大厦停车场、出入口等取值：<br>0 [默认]不返回<br>1 返回 | get_subpois=1 |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 页码，默认第1页 | page_index=1 |
| output | 否 | 返回值类型：json、jsonp | output=jsonp |
| callback | 否 | 回调函数 | callback=cb |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）页码超过总页数之后返回最后的page_size条结果。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 距离，单位： 米，在周边搜索、城市范围搜索传入定位点时返回 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |
| sub_pois |  |  |  |  | array | 否 | 子地点列表，仅在输入参数get_subpois=1时返回 |
|  | parent_id |  |  |  | string | 是 | 主地点ID，对应data中的地点ID |
|  | id |  |  |  | string | 是 | 地点唯一标识 |
|  | title |  |  |  | string | 是 | 地点名称 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | address |  |  |  | string | 是 | 地址 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat | number |  |  | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/place/v1/search_by_polygon?polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201&keyword=公园&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/search_by_polygon?polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201&keyword=%E5%85%AC%E5%9B%AD&key=OB4BZ-D4W3U-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/search_by_polygon?polygon=39.932512,116.355515;39.933697,116.434650;39.913291,116.435509;39.913555,116.356201&keyword=公园&key=请在此输入您的key)

## 3. 周边推荐（explore）

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceSearch#6
> 分组：搜索服务
> 说明：该产品在官网以「1. 地点检索」页面的章节形式提供，此处仅收录对应章节；同页完整内容见本文件「1. 地点检索」。

### 3.1 周边推荐（explore）

只需提供搜索中心点及半径（无须关键词），即可搜索获取周边高热度地点，\
一般用于发送位置、门店签到等场景，自动为用户提供备选地点列表
![](http://p.qpic.cn/lbsconsole/0/2e516313fcb229c0d1366f42abdefeed/0)

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/explore](https://apis.map.qq.com/ws/place/v1/explore)\
> Method: GET

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceSearch#6)

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| boundary | 是 | 格式：<br>boundary=nearby(lat,lng,radius[, auto_extend])<br>子参数：<br>lat,lng：搜索中心点的经纬度，纬度在前，经度在后<br>radius：搜索半径，单位：米，取值范围：200到1000<br>auto_extend：[可选] 当前范围无结果时，是否自动扩大范围，取值：<br>0 不扩大<br>1 [默认] 自动扩大范围（依次按照按1公里、2公里、5公里，最大到全城市范围搜索） | boundary=nearby(28.681114,115.918377,1000,1) |
| policy | 否 | 搜索策略，可选值： <br>1 [默认]地点签到场景，针对用户签到的热门 地点进行优先排序。 <br>2 位置共享场景，用于发送位置、位置分享等场景的热门地点优先排序，支持公交站点、公共卫生间等小点召回。 | policy=1 |
| filter | 否 | 筛选条件，支持指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)） | **搜索指定分类**<br>filter=category=公交车站 <br>分类编码：filter=category=271013<br>**搜索多个分类**<br>filter=category=大学,中学<br>分类编码：filter=category= 241000,241100<br>（注意参数值要进行url编码） |
| orderby | 否 | 排序，支持按距离由近到远排序，取值：_distance<br>说明：周边搜索默认排序会综合考虑距离、权重等多方面因素，而设置按距离排序后则仅考虑距离远近，一些低权重的地点可能因距离近排在前面 | orderby=_distance |
| location_mode | 否 | 返回的POI坐标模式，当搜索中心点坐标在结果中的某个POI（AOI）范围内： <br>0 [默认]返回搜索中心点坐标 <br>1 返回POI（AOI）标注位置坐标 | location_mode=1 |
| address_format | 否 | 地址格式，可选值：short，返回不包含省市区的短地址 <br>（缺省则为包含省市区的标准地址） | address_format=short |
| page_size | 否 | 每页条目数，最大限制为20条，默认为10条 | page_size=10 |
| page_index | 否 | 第x页，默认第1页 | page_index=2 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回200条数据(data)，<br>翻页（page_index）超过搜索结果总数 或 最大200条限制时，将返回最后一页数据。 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 与boundary传入的经纬度的直线距离，单位： 米 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求\
> //周边推荐：boundary=nearby(lat,lng&lt;中心坐标>,radius&lt;半径/米>)\
> [https://apis.map.qq.com/ws/place/v1/explore?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/explore?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/explore?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=请在此输入您的key)

## 4. 周边推荐（here）

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceSearch#6_1
> 分组：搜索服务
> 说明：该产品在官网以「1. 地点检索」页面的章节形式提供，此处仅收录对应章节；同页完整内容见本文件「1. 地点检索」。

### 4.1 周边推荐（here）

与explore相似，只需提供搜索中心点及半径（无须关键词），即可搜索获取周边高热度地点，
但本接口侧重于以地标+主要的路+近距离POI为主，着力描述当前位置，同时提供到家场景（如创建收货地址）、出行场景的地点推荐。

![](http://p.qpic.cn/lbsconsole/0/09903b0319326512a589540202554e35/0)
#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/here](https://apis.map.qq.com/ws/place/v1/here)\
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-*** |
| boundary | 是 | 格式：<br>boundary=nearby(lat,lng,radius[, auto_extend])<br>子参数：<br>lat,lng：搜索中心点的经纬度，纬度在前，经度在后<br>radius：搜索半径，单位：米，取值范围：10到1000 | boundary=nearby(28.681114,115.918377,1000) |
| policy | 否 | 搜索策略： <br>policy=1[默认] 以地标+主要的路+近距离POI为主，着力描述当前位置； <br>policy=2 到家场景：筛选合适收货的POI，并会细化收货地址，精确到楼栋； <br>policy=3 出行场景：过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化。 | policy=1 |
| filter | 否 | 筛选条件，支持指定分类筛选，语句格式为： <br>category=分类名1,分类名2 <br>分类词数量建议不超过5个（支持的分类请参考：[POI分类表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix)） | **搜索指定分类**<br>filter=category=公交站<br>**搜索多个分类**<br>filter=category=美食,购物 |
| address_format | 否 | 地址格式，可选值：short，返回不包含省市区的短地址 <br>（缺省则为包含省市区的标准地址） | address_format=short |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数，另外本服务限制最多返回10条数据(data) |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | _distance |  |  |  | number | 是 | 与boundary传入的经纬度的直线距离，单位： 米 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区 |

#### 调用示例

> //GET请求\
> //周边推荐：boundary=nearby(lat,lng&lt;中心坐标>,radius&lt;半径/米>)\
> [https://apis.map.qq.com/ws/place/v1/here?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/here?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/here?boundary=nearby(40.040394,116.273523,1000)&policy=1&page_size=10&page_index=1&key=请在此输入您的key)

## 5. POI详情

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceSearch#7
> 分组：搜索服务
> 说明：该产品在官网以「1. 地点检索」页面的章节形式提供，此处仅收录对应章节；同页完整内容见本文件「1. 地点检索」。

### 5.1 POI详情

提供通过POI ID查询其基础详情信息的能力。

#### 请求URL

> URL: [https://apis.map.qq.com/ws/place/v1/detail](https://apis.map.qq.com/ws/place/v1/detail)\
> Method: GET

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-***** |
| id | 是 | 腾讯地图POI（地点）唯一标识（即：POI ID），支持多poiid检索，最大支持10个，用英文逗号分隔 | id=6621879543162709731 |
| output | 否 | 返回格式：<br>支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| count |  |  |  |  | number | 是 | 本次搜索结果总数 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| data |  |  |  |  | array | 是 | 搜索结果POI（地点）数组，每项为一个POI（地点）对象 |
|  | id |  |  |  | string | 是 | POI（地点）唯一标识（即：POI ID） |
|  | title |  |  |  | string | 是 | POI（地点）名称 |
|  | address |  |  |  | string | 是 | 地址 |
|  | tel |  |  |  | string | 是 | 电话 |
|  | category |  |  |  | string | 是 | POI（地点）分类 |
|  | type |  |  |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | location |  |  |  | object | 是 | 坐标 |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | number | 是 | 行政区划代码，详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，此字段会返回为空，由district字段返回。<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 是 | 区/县，当type（POI类型）为3（公交线路）时，district由city补全 |

#### 调用示例

> //GET请求\
> //查询ID为6621879543162709731的地点信息\
> [https://apis.map.qq.com/ws/place/v1/detail?id=6621879543162709731&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/detail?id=6621879543162709731&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/detail?id=6621879543162709731&key=请在此输入您的key)

## 6. 关键词输入提示

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceSuggestion
> 分组：搜索服务

### 6.1 概述

用于获取输入关键字的补完与提示，帮助用户快速输入。本接口为纯HTTP数据接口，需配合前端程序实现Autocomplete（自动完成）的效果。
| Head |
| --- |
| ![](http://p.qpic.cn/lbsconsole/0/4ff8195916235d5b46344d99fea274ff/0) |

### 6.2 请求URL

该请求为GET请求

> https://apis.map.qq.com/ws/place/v1/suggestion

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceSuggestion)

### 6.3 请求参数

| 名称 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| keyword | 是 | 搜索关键词，最多支持96个字符（每个英文字符占1个，中文占2个） | keyword=南方 |
| 范围限制条件 |  |  |  |
| region | 否 | 限制区划范围，支持名称与区划代码(adcode)两种传值方式，可精确到“区级”：<br>名称：支持城市名（如广州市） 或 城市名+区（如广州市白云区）；<br>区划代码： 如440100为广州市，如440111为广州市白云区<br>缺省时则进行全国范围搜索。 | region=广州市<br>region=广州市天河区<br>region=440111 |
| region_fix | 否 | 0：[默认] 不限制当前区划，会根据keyword智能扩大范围或切换其它城市<br>1：严格限制在当前区域搜索 | region_fix=1 |
| location | 否 | 定位坐标，传入后，若用户搜索关键词为类别词（如酒店、餐馆时），与此坐标距离近的地点将靠前显示，格式： location=lat,lng | location=39.11457,116.55332 |
| get_subpois | 否 | 是否返回子地点，如大厦停车场、出入口等取值：<br>0 [默认]不返回<br>1 返回 | get_subpois=1 |
| get_ad | 否 | 是否返回区划结果 <br>0 [默认]不返回<br>1 返回 | get_ad=1 |
| policy | 否 | 检索策略，目前支持：<br>policy=0：默认，常规策略<br>policy=1：本策略主要用于收货地址、上门服务地址的填写，<br>提高了小区类、商务楼宇、大学等分类的排序，过滤行政区、<br>道路等分类（如海淀大街、朝阳区等），排序策略引入真实用户对输入提示的点击热度，<br>使之更为符合此类应用场景，体验更为舒适<br>policy=10：出行场景（网约车） – 起点查询<br>policy=11：出行场景（网约车） – 终点查询 | policy=1 |
| filter | 否 | 筛选条件：<br>基本语法：columnName&lt;筛选列>=value&lt;列值>；<br>目前支持按POI分类筛选（例：category=分类词），若指定多个分类用英文逗号分隔，最多支持五个分类,支持的分类词可参考：[附录：腾讯地图POI分类关键词](https://lbs.qq.com/service/webService/webServiceGuide/webServiceAppendix) | **搜索指定分类**<br>filter=category=公交站<br>**搜索多个分类**<br>filter=category=大学,中学<br>（注意参数值要进行url编码） |
| added_fields | 否 | 返回指定标准附加字段，取值支持： <br>category_code - poi分类编码 | added_fields=category_code |
| address_format | 否 | 可选值：short<br>返回“不带行政区划的”短地址 | address_format=short |
| page_index | 否 | 页码，从1开始，最大页码需通过count进行计算，必须与page_size同时使用 | page_index=1 |
| page_size | 否 | 每页条数，取值范围1-20，必须与page_index 同时使用 | page_size=10 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 6.4 响应结果

| 名称 |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | string | 是 | 状态说明 |
| request_id |  |  | string | 是 | 本次请求的唯一标识，用于问题排查 |
| count |  |  | number | 是 | 结果总数（注：本服务一个查询条件最多返回100条结果） |
| data |  |  | array | 是 | 提示词数组，每项为一个POI对象 |
|  | id |  | string | 否 | POI唯一标识（type为4时不返回） |
|  | title |  | string | 是 | 提示文字（地点名称） |
|  | address |  | string | 否 | 地址（type为4时不返回） |
|  | category |  | string | 否 | POI（地点）分类（type为4时不返回） |
|  | category_code |  | number | 否 | POI（地点）分类编码，设置added_fields=category_code时返回 |
|  | type |  | number | 是 | POI类型，值说明：0:普通POI / 1:公交车站 / 2:地铁站 / 3:公交线路 / 4:行政区划 |
|  | _distance |  | number | 否 | 传入location（定位坐标）参数时，返回定位坐标到各POI的直线距离，单位：米 |
|  | location |  | object | 是 | 提示所述位置坐标 |
|  |  | lat | number | 是 | 纬度 |
|  |  | lng | number | 是 | 经度 |
|  | adcode |  | number | 是 | 行政区划代码 |
|  | province |  | string | 否 | 省（type为4时不返回） |
|  | city |  | string | 否 | 市（type为4时不返回） |
|  | district |  | string | 否 | 区/县（type为4时不返回），当type（POI类型）为3（公交线路）时，district由city补全 |
| sub_pois |  |  | array | 否 | 子地点列表，仅在输入参数get_subpois=1时返回 |
|  | parent_id |  | string | 是 | 主地点ID，对应data中的地点ID |
|  | id |  | string | 是 | 地点唯一标识 |
|  | title |  | string | 是 | 地点名称 |
|  | address |  | string | 是 | 地址 |
|  | category |  | string | 是 | POI（地点）分类 |
|  | location |  | object | 是 | 坐标 |
|  |  | lat | number | 是 | 纬度 |
|  |  | lng | number | 是 | 经度 |
|  | adcode |  | number | 是 | 行政区划代码 |
|  | city |  | string | 是 | 地点所在城市名称 |

### 6.5 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/place/v1/suggestion/?region=北京&keyword=美食&key=[你的key]](https://apis.map.qq.com/ws/place/v1/suggestion/?region=%E5%8C%97%E4%BA%AC&keyword=%E7%BE%8E%E9%A3%9F&key=%5B%E4%BD%A0%E7%9A%84key%5D)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/suggestion?region=北京&keyword=美食&key=请在此输入您的key)

## 7. 行政区划查询

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/webServiceDistrict
> 分组：搜索服务

### 7.1 概述

本服务提供中国标准行政区划数据查询功能，支持：
1 . 全国省、市、区/县、乡镇/街道 四级行政区划数据；
2 . 支持三级区划（省/市 - 区/县）轮廓数据；
3 . 支持区划查询、省市区列表、查询子级区划等功能。
4. 支持获取乡镇/街道级（4级区划）轮廓边界（高级）
![](http://p.qpic.cn/lbsconsole/0/262a549ca9be963ed88cdbaf0e6371c4/0)

### 7.2 获取省市区列表

本接口用于获取全部省市区三级行政区划列表。
注：获取四级乡镇/街道数据，需要通过获取子级区划接口，传入指定三级区划，获取相应四级数据。

**请求地址：**

> [https://apis.map.qq.com/ws/district/v1/list](https://apis.map.qq.com/ws/district/v1/list) // get请求

**请求参数：**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-* |
| struct_type | 否 | 区划列表新结构，取值: <br>1 新结构，是以省市区实际归属进行嵌套的结构返回，具体可参考如下新版响应结果 | struct_type=1 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**响应结果：** 见下文

### 7.3 获取下级行政区划

获取指定行政区划的子级行政区划
本接口支持获取 指定区县（三级）其下乡镇/街道（四级）列表

**请求地址：**

> [https://apis.map.qq.com/ws/district/v1/getchildren](https://apis.map.qq.com/ws/district/v1/getchildren) // get请求

**请求参数：**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-* |
| id | 否 | 父级行政区划ID（adcode），<br>缺省时返回一级行政区划，也就是省级 | id=110000 |
| get_polygon | 否 | 返回行政区划轮廓点串（经纬度点串），取值：<br>0 默认，不返回轮廓<br>1 固定3公里抽稀粒度的区划轮廓<br>2 支持多种抽稀粒度的区划轮廓，可通过max_offset设置返回轮廓的抽稀级别<br>3 获取乡镇/街道（四级）轮廓边界（高级功能请提 [工单](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C) 联系开通） | get_polygon=2 |
| max_offset | 否 | 轮廓点串的抽稀精度（仅对get_polygon=2时支持），<br>单位米，可选值：<br>100 ：100米（当缺省id返回省级区划时，将按500米返回，其它级别正常生效）<br>500 ：500米<br>1000：1000米<br>3000：3000米 | max_offset=1000 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**响应结果：** 见下文

### 7.4 行政区划搜索

根据关键词或行政区划代码搜索

**请求地址：**

> [https://apis.map.qq.com/ws/district/v1/search](https://apis.map.qq.com/ws/district/v1/search) // get请求

**请求参数：**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-* |
| keyword | 是 | 搜索关键词：<br>1.支持输入一个文本关键词<br>2.支持多个行政区划代码(adcode)，英文逗号分隔 | keyword=北京<br>keyword=130681 |
| get_polygon | 否 | 返回行政区划轮廓点串（经纬度点串），取值：<br>0 默认，不返回轮廓<br>1 固定3公里抽稀粒度的区划轮廓<br>2 支持多种抽稀粒度的区划轮廓，可通过max_offset设置返回轮廓的抽稀级别<br>注：本参数仅在keyword为adcode，且仅检索一个行政区划时生效； | get_polygon=2 |
| max_offset | 否 | 轮廓点串的抽稀精度（仅对get_polygon=2时支持），<br>单位米，可选值：<br>100 ：100米<br>500 ：500米<br>1000：1000米<br>3000：3000米 | max_offset=1000 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 7.5 响应结果

| 名称 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 状态说明 |
| data_version |  |  |  | number | 是 | 行政区划数据版本，便于您判断更新 |
| result[] |  |  |  | array | 是 | 结果数组 |
|  | 其下数组项 |  |  | array | 否 | 第0项，代表一级行政区划，第1项代表二级行政区划，以此类推；使用getChildren接口时，仅为指定父级行政区划的子级区划 |
|  |  | id |  | string | 是 | 行政区划唯一标识（adcode） |
|  |  | name |  | string | 否 | 简称，如“内蒙古” |
|  |  | fullname |  | string | 是 | 全称，如“内蒙古自治区” |
|  |  | location |  | object | 是 | 经纬度 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  |  | pinyin |  | array | 否 | 行政区划拼音，每一下标为一个字的全拼，如：<br>[“nei”,“meng”,“gu”] |
|  |  | level |  | number | 否 | 行政区划级别，仅行政区划搜索接口返回此字段 |
|  |  | cidx |  | array | 否 | 子级行政区划在下级数组中的下标位置 |
|  |  | polygon |  | array | 否 | 该行政区划的轮廓经纬度点串（当使用get_polygon=1或2时返回），数组每一项为一个多边形，一个行政区划可以由多块多边形组成 <br>注意：部分城市存在飞地，当两个polygon重叠时，重叠区域隶属其他城市，不重叠时代表此城市的飞地 |
|  |  |  | 其下数组项 | array | 否 | 每个数组为一个轮廓多边形点串（经纬度），格式为：<br>[坐标1经度,坐标1纬度,坐标2经度,坐标2纬度…] |
|  |  | address |  | string | 否 | 完整区划信息，仅行政区划搜索接口返回此字段 |

#### 新版区划列表响应结果

| 名称 |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | string | 是 | 状态说明 |
| request_id |  |  | string | 是 | 请求唯一标识 |
| data_version |  |  | number | 是 | 行政区划数据版本，便于您判断更新 |
| result |  |  | array of object | 是 | 区划列表结果，结构是以区划归属进行嵌套 |
|  | id |  | string | 是 | 行政区划唯一标识（adcode） |
|  | name |  | string | 否 | 简称，如“内蒙古” |
|  | level |  | number | 否 | 行政区划级别 |
|  | fullname |  | string | 是 | 全称，如“内蒙古自治区” |
|  | pinyin |  | array | 否 | 行政区划拼音，每一下标为一个字的全拼，如：<br>[“nei”,“meng”,“gu”] |
|  | location |  | object | 是 | 经纬度 |
|  |  | lat | number | 是 | 纬度 |
|  |  | lng | number | 是 | 经度 |
|  | districts |  | array | 否 | 当前区划的下级区划信息，结构与当前区划一致，如果没有下级区划则不返回此字段 |

### 7.6 行政区划代码（adcode）规则说明

代码共6位，前两位代表省（一级）、中间两位为市/地区（二级），最后两位为区县（三级）
1）省级：前两位有值，后4位置0，如，河北省：130000
2）市/地区：前4四位有值，包含省代码与市代码，最后两位置0，如河北省保定市：130600
3）区县：6位全有值，包含前4位省市代码及区县代码，河北省保定市涿州市：130681
4）直辖市、香港、澳门：
同省级，在行政区划接口（ws/district/v1/list）中，其下直接为区级（没有二级结构填充）
例：北京,东城区 （而非：“北京,北京,东城区”）
5）直辖县：第3、4位为90的，为省直辖县
6）中国范围内，省市区行政区划以外的区域值为999999（如中国东海）
7）东莞市、中山市、儋州市、嘉峪关市 因其下无区县级，因此增加了末位为99代码的同名子级，用于补齐到三级区划的结构
8）柴旦镇、锡铁山镇 因是海西蒙古族藏族自治州直辖，无区/县级，因此增加了末位为99代码的同名子级，用于补齐到三级区划的结构。
如何获取城市编码（city_code）： 
1）编码前4位不为0，第5、6位为0的，为常规城市，可直接取用 
2）北京、上海、重庆、天津、香港、澳门，编码和省一致，需要单独提出 
3）第3、4位为90的为省直辖县，一般当做城市来应用，也需要单独提出

### 7.7 调用示例

> // GET请求，注意参数值要进行URL编码\
> // list接口：获取全部行政区划数据\
> [https://apis.map.qq.com/ws/district/v1/list?key=[你的key]](https://apis.map.qq.com/ws/district/v1/list?key=%5B%E4%BD%A0%E7%9A%84key%5D)\
> \
> // getchildren接口：获取北京市的子级行政区划\
> [https://apis.map.qq.com/ws/district/v1/getchildren?id=110000&key=[你的key]](https://apis.map.qq.com/ws/district/v1/getchildren?id=110000&key=%5B%E4%BD%A0%E7%9A%84key%5D)\
> \
> // search接口：搜索关键词为香格里拉的行政区划\
> [https://apis.map.qq.com/ws/district/v1/search?&keyword=香格里拉&key=[你的key]](https://apis.map.qq.com/ws/district/v1/search?&keyword=%E9%A6%99%E6%A0%BC%E9%87%8C%E6%8B%89&key=%5B%E4%BD%A0%E7%9A%84key%5D)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/district/v1/list?key=请在此输入您的key)

### 7.8 行政区划编码表下载

**当前区划信息**

点击下载[行政区划编码表](https://mapapi.qq.com/web/district-code/district-code_20260911.zip)（更新于2026年09月17日）

**历史更新信息**

- 2026年04月27日  
    [行政区划编码表20260427](https://mapapi.qq.com/web/district-code/district-code_20260427.zip)
- 2025年11月19日  
    [行政区划编码表20251127](https://mapapi.qq.com/web/district-code/district-code_20251127.zip)
- 2025年3月28日  
    [行政区划编码表20250328](https://mapapi.qq.com/web/district-code/district-code_20250328_1.zip)
- 2024年8月21日  
    [行政区划编码表20240821](https://mapapi.qq.com/web/district-code/district-code_20240821.zip)
- 2024年3月19日  
    [行政区划编码表20240319](https://mapapi.qq.com/web/district-code/district-code_20240319.zip)
- 2023年9月1日  
    [行政区划编码表20230901](https://mapapi.qq.com/web/district-code/district-code_20230901.zip)
- 2023年7月3日  
    [行政区划编码表20230703](https://mapapi.qq.com/web/district-code/district-code_20230703.zip)
- 2023年2月27日  
    [行政区划编码表20230227](https://mapapi.qq.com/web/district-code/district-code_20230227.zip)

## 8. 沿途搜索

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/alongby
> 分组：搜索服务

### 8.1 概述

通过本服务检索某段道路附近的POI信息，可配合路线规划，为用户提供沿途服务区、加油站等搜索功能。
![](https://p.qpic.cn/lbsconsole/0/988c773d48f431ec6415ee3c39c63586/0)

**注**：
1、本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。
2、本接口有大小限制，接口长度不能超过8kb。

### 8.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/place/v1/alongby](https://apis.map.qq.com/ws/place/v1/alongby) \
> Method：GET

### 8.3 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-***** |
| keyword | 是 | 搜索关键词 <br>支持分类：充电站、厕所、停车场、购物、加油站、银行ATM、加气站、便利店、服务区、汽车维修、中石油、中石化 | keyword=加油站 |
| polyline | 是 | 路线坐标串，沿途搜将在路线两侧500米范围进行搜索 <br>格式：lat&lt;纬度>,lng经度,lat&lt;纬度>,lng经度…<br>注意：经纬度建议保留6位小数。坐标个数受HTTP/GET方法长度限制，一般可支持350个左右，如果过多需要做抽稀处理 | polyline= 39.884354953696814, 116.46138998314004, 39.88697994710748,116.46141998687052 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 8.4 响应结果

| 名称 |  |  | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| request_id |  |  | string | 是 | 本次请求唯一ID，可用于问题排查 |
| count |  |  | nubmer | 是 | POI数量 |
| result |  |  | object | 是 | 检索结果 |
|  | id |  | string | 是 | POI（地点）唯一标识 |
|  | title |  | string | 是 | POI（地点）名称 |
|  | address |  | string | 是 | 地址 |
|  | tel |  | string | 是 | 电话 |
|  | category |  | string | 是 | POI（地点）分类 |
|  | type |  | number | 是 | POI类型 |
|  | location |  | object | 是 | 坐标 |
|  |  | lat | number | 是 | 纬度 |
|  |  | lng | number | 是 | 经度 |
|  | ad_info |  | object | 是 | 定位行政区划信息 |
|  |  | adcode | number | 是 | 行政区划代码 |
|  |  | province | string | 是 | 省 |
|  |  | city | string | 否 | 市 |
|  |  | district | string | 否 | 区 |

### 8.5 调用示例

> // GET请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/place/v1/alongby?keyword=便利店&polyline=39.884354953696814,116.46138998314004,39.88697994710748,116.46141998687052,39.88697994710748,116.46141998687052&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/alongby?keyword=%E4%BE%BF%E5%88%A9%E5%BA%97&polyline=39.884354953696814,116.46138998314004,39.88697994710748,116.46141998687052,39.88697994710748,116.46141998687052&key=OB4BZ-D4W3U-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/alongby?keyword=便利店&polyline=39.884354953696814,116.46138998314004,39.88697994710748,116.46141998687052,39.88697994710748,116.46141998687052&key=请在此输入您的key)

## 9. AOI边界查询

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/aoi
> 分组：搜索服务

### 9.1 概述

查询AOI的轮廓点串，例如某公园、某大厦的轮廓数据。
![](http://p.qpic.cn/lbsconsole/0/da304c9bb8ce61bac7e531dcd4bb32bf/0) 
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。\

### 9.2 请求URL

该请求为GET请求

> https://apis.map.qq.com/ws/place/v1/aoi

### 9.3 请求参数

| 名称 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-***** |
| id | 是 | 要查询边界的POI ID，POI ID可以通过检索POI的方式获得 | id=454577250844860432 |
| page_index | 否 | 页码，从1开始，最大页码需通过count进行计算，必须与page_size同时使用 | page_index=1 |
| page_size | 否 | 每页条数，取值范围1-20，必须与page_index 同时使用 | page_size=10 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 9.4 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识 |
| result |  |  |  |  | object | 是 | 检索结果 |
|  | count |  |  |  | number | 是 | 数量 |
|  | data |  |  |  | object | 否 | 结果数组 |
|  |  | id |  |  | string | 否 | POI ID |
|  |  | title |  |  | string | 否 | POI名称 |
|  |  | address |  |  | string | 否 | POI地址 |
|  |  | tel |  |  | string | 否 | 电话 |
|  |  | category |  |  | string | 否 | POI分类 |
|  |  | type |  |  | string | 否 | 类型 |
|  |  | location |  |  | object | 是 | 经纬度坐标 |
|  |  |  | lat |  | number | 是 | 纬度 |
|  |  |  | lng |  | number | 是 | 经度 |
|  |  | ad_info |  |  | object | 否 | 行政区划信息 |
|  |  |  | adcode |  | string | 是 | 行政区划代码，规则详见：行政区划代码说明 |
|  |  |  | province |  | string | 否 | 省 / 直辖市 |
|  |  |  | city |  | object | 否 | 市 / 地级区 及同级行政区划，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为419001 |
|  |  |  | district |  | string | 否 | 区 / 县级市 及同级行政区划 |
|  |  | polygon |  |  | array | 否 | 经纬度点串结果 |
|  |  |  | type |  | string | 是 | 类型 |
|  |  |  | coordinates |  | string | 否 | 点串 |

### 9.5 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/place/v1/aoi?id=454577250844860432&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/place/v1/aoi?id=454577250844860432&key=OB4BZ-D4W3U-*****)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/place/v1/aoi?id=12609347545913930473&key=请在此输入您的key)

## 10. 危险地点查询

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/dangerous_place
> 分组：搜索服务

### 10.1 概述

本接口提供搜索指定位置周边存在的潜在危险地点及区域（包括水系、加油站、加汽站），以及其所在行政区划信息的功能。
![](https://p.qpic.cn/lbsconsole/0/428f9bf4c83c9e863370c6956c32701d/0)

**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。

### 10.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/dangerous_place/v1](https://apis.map.qq.com/ws/dangerous_place/v1) \
> Method：GET

### 10.3 请求参数

| 参数 | 入参必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发秘钥 | key=OB4BZ-D4W3U-***** |
| location | 是 | 搜索中心点经纬度（GCJ02坐标系），格式：location=lat&lt;纬度>,lng&lt;经度> | location=39.984154,116.307490 |
| radius | 否 | 搜索半径，默认为100米，取值范围1-3000 | radius=500 |

### 10.4 响应结果

| 参数 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为成功，其它为异常，请关注message<br>注：查询海外区域将返回347（查无结果） |
| message | string | 是 | 状态描述 |
| result | object | 否 | 请求结果 |
| -count | number | 否 | 搜索结果条数，最多返回10条（无结果时为0）<br>注：是否有查询结果请通过本值判断 |
| -data | object | array | 否搜索结果列表（当无搜索结果时，将不返回data） |
| - - id | string | 是 | 唯一标识 |
| - - title | string | 是 | 名称（注：没有名子的水系将为空字串） |
| - - address | string | 是 | 地址（注：水系没有地址，为空字串） |
| - - category | string | 是 | 分类名称，目前支持:<br>261312 地名地址:自然地名:河流 <br>261314 地名地址:自然地名:湖泊 <br>191010 汽车:加油站:中石化 <br>191011 汽车:加油站:中石油 <br>191012 汽车:加油站:加油加气站 <br>191013 汽车:加油站:加气站 <br>191014 汽车:加油站:充电站 <br>191099 汽车:加油站:其它加油站 |
| - - category_code | number | 否 | 分类编码，与分类名称对应关系见category |
| - - location | object | 否 | 地点位置坐标，注：水系不会返回 |
| - - - lat | number | 否 | 纬度 |
| - - - lng | number | 否 | 经度 |
| - - _distance | number | 是 | 距离 |
| - region | object | 否 | 搜索中心点所在区域（行政区划） |
| - - adcode | number | 是 | 行政区划代码。 |
| - - province | string | 是 | 省 |
| - - city | string | 是 | 市 |
| - - district | string | 是 | 区 |

### 10.5 调用示例

> // GET请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/dangerous_place/v1?location=39.992773,116.369276&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/dangerous_place/v1?location=39.992773,116.369276&key=OB4BZ-D4W3U-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/dangerous_place/v1?location=39.992773,116.369276&key=请在此输入您的key)

## 11. POI关联

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/search/poi_association
> 分组：搜索服务

### 11.1 概述

通过本服务，可将第三方POI数据，通过名称、地址、经纬度等信息，关联到腾讯位置服务的POI，获取腾讯位置服务POI ID。
![](https://p.qpic.cn/lbsconsole/0/9dfe6b38e1fce1ec6588fd24b5734640/0)
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。

### 11.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/poi_association/v1](https://apis.map.qq.com/ws/poi_association/v1) \
> Method：GET

### 11.3 请求参数

| 属性 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| key | string | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能 | key=OB4BZ-D4W3U-***** |
| title | string | 是 | 名称 | &title=黄河壶口瀑布 |
| address | string | 否 | 地址（address和location至少存在一个） | &address=陕西省延安市宜川县壶口乡 |
| location | string | 否 | 经纬度坐标，格式：<br>纬度在前，经度在后，英文逗号分隔 （address和location至少存在一个） | location=36.147412,110.443325 |
| region | string | 否 | 城市名 | region=延安市 |
| category | string | 否 | 地图POI分类编名（注：暂不支持公交地铁站点）<br>（2022-07-22新增） | category_code=美食:其它美食 |
| category_code | string | 否 | 地图POI分类编码（注：暂不支持公交地铁站点）<br>（2022-07-22新增） | category_code=801010 |

### 11.4 响应结果

| 属性 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为正常, 其它为异常（可关注message信息） |
| message | string | 是 | 状态说明 |
| result | object | 是 | 响应结果对象 |
| - data | array | 是 | 关联结果，目前仅支持返回1个数组对象，无结果时返回空数组[] |
| - - poi_id | string | 否 | 关联成功的POI ID |
| - - title | string | 是 | 关联到的POI名称 |
| - - address | string | 是 | 地址 |
| - - category | string | 是 | 分类，标准参见：《腾讯地图POI分类关键词》如：“教育学校:大学” |
| - - location | object | 是 | 经纬度坐标，坐标系为：GCJ-02 |
| - - - lat | number | 是 | 纬度 |
| - - - lng | number | 是 | 经度 |
| - - invalid_status | number | 是 | 关联到的腾讯地图POI是否失效：<br>0：有效，该POI在腾讯地图中为上线状态，可被展示与搜索。 <br>-1：失效：包括运营确认已经关闭（如关店不再经营），以及通过各类数据来源判断其不足以达到有效的标准，腾讯地图中不会被展示与搜索到。 |
| - - reliability | number | 否 | 关联结果可信度，取值：0-1 <br>大于0.8即为可信度高，结果可采纳，小于0.8 建议自行判断。 |

### 11.5 调用示例

> // GET请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/poi_association/v1?&location=39.99287,116.31025&title=北京大学&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/poi_association/v1?&location=39.99287,116.31025&title=%E5%8C%97%E4%BA%AC%E5%A4%A7%E5%AD%A6&key=OB4BZ-D4W3U-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/poi_association/v1?&location=39.99287,116.31025&title=北京大学&key=请在此输入您的key)

## 12. 逆地址解析

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/Gcoder
> 分组：地址服务

### 12.1 概述

本接口提供由经纬度到文字地址及相关位置信息的转换能力，广泛应用于物流、出行、O2O、社交等场景。服务响应速度快、稳定，支撑亿级调用。

支持根据输入经纬度，获取：
1 . 经纬度所在省、市、区、乡镇、门牌号、行政区划代码，及周边参考位置信息，如道路及交叉口、河流、湖泊、桥等
2 . 通过知名地点、地标组合形成的易于理解的地址，如：北京市海淀区中钢国际广场(欧美汇购物中心北)。
3 . 商圈、附近知名的一级地标、代表当前位置的二级地标等。
4 . 周边POI（AOI）列表。
![](http://p.qpic.cn/lbsconsole/0/2aa47be25ddd631169e77496477cec81/0)
[如需批量操作，可使用高效解析工具 ➤](https://lbs.qq.com/dev/console/demo-center/batch-reverse-address-tool)

### 12.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/geocoder/v1/?location=](https://apis.map.qq.com/ws/geocoder/v1/?location=)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/Gcoder)

### 12.3 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| location | 是 | 经纬度，格式：<br>location=lat&lt;纬度>,lng&lt;经度> <br>注意：如果是三方获取的经纬度，需要注意坐标系（内地、港澳地区GCJ02坐标系，台湾省WGS84坐标系），避免位置偏移 | location= 39.984154,116.307490 |
| radius | 否 | 解析行政区划的吸附半径，如入参经纬度在近海海域（未在任何行政区划内），可设置此参数解析返回在该半么范围内最近的行政区划信息。<br>单位米，默认0，最大设置5000 | radius=1000 |
| get_poi | 否 | 是否返回周边地点（POI）列表，可选值：<br>0 不返回(默认)<br>1 返回 | get_poi=1 |
| poi_options | 否 | 周边POI（AOI）列表控制参数：<br>1.返回短地址，缺省时返回长地址<br>poi_options=address_format=short<br>2. 半径，取值范围 1-5000（米）<br>poi_options=radius=5000<br>3. 控制返回场景，<br>poi_options=policy=1/2/3/4/5<br>policy=1[默认] 以地标+主要的路+近距离POI为主，着力描述当前位置；<br>policy=2 到家场景：筛选合适收货的POI，并会细化收货地址，精确到楼栋；<br>policy=3 出行场景：过滤掉车辆不易到达的POI(如一些景区内POI)，增加道路出入口、交叉口、大区域出入口类POI，排序会根据真实API大用户的用户点击自动优化。<br>policy=4 社交签到场景，针对用户签到的热门 地点进行优先排序。<br>policy=5 位置共享场景，用户经常用于发送位置、位置分享等场景的热门地点优先排序<br>注：policy=1/2/3最多返回10条周边POI，policy=4/5最多返回20条，<br>4. 按距离排序<br>poi_options=orderby=_distance，开启POI距离排序<br>注：仅在policy=1/2/3时生效<br>5. 返回POI附加字段：<br>added_fields=字段1,字段2,…<br>可同时指定多个字段，逗号分隔，支持：<br>is_aoi 是否为aoi：1是（即该POI包含轮廓边界），0否<br>category_code 分类代码（仅policy=1/2/3时、及无poi分类筛选时支持）<br>area 控制aoi返回面积，单位：平方米，非aoi返回-1 | 【单个参数写法示例】：<br>poi_options=address_format=short<br>【多个参数英文分号间隔，写法示例】：<br>poi_options=address_format=short;radius=5000;policy=2;orderby=_distance |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 12.4 响应结果

| 名称 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识 |
| result |  |  |  |  | object | 是 | 逆地址解析结果 |
|  | address |  |  |  | string | 是 | 以行政区划+道路+门牌号等信息组成的标准格式化地址 |
|  | formatted_addresses |  |  |  | object | 否 | 结合知名地点形成的描述性地址，更具人性化特点 |
|  |  | recommend |  |  | string | 否 | 推荐使用的地址描述，描述精确性较高 |
|  |  | rough |  |  | string | 否 | 粗略位置描述 |
|  |  | standard_address |  |  | string | 否 | 基于附近关键地点（POI）的精确地址 |
|  | address_component |  |  |  | object | 是 | 地址部件，address不满足需求时可自行拼接 |
|  |  | nation |  |  | string | 是 | 国家 |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 否 | 区，可能为空字串 |
|  |  | street |  |  | string | 否 | 道路，可能为空字串 |
|  |  | street_number |  |  | string | 否 | 门牌，可能为空字串 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | nation_code |  |  | string | 是 | 国家代码（ISO3166标准3位数字码） |
|  |  | adcode |  |  | string | 是 | 行政区划代码，规则详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  |  | city_code |  |  | string | 是 | 城市代码，由国家码+行政区划代码（提出城市级别）组合而来，总共为9位 |
|  |  | phone_area_code |  |  | string | 否 | 城市电话区号 |
|  |  | name |  |  | string | 是 | 行政区划名称 |
|  |  | location |  |  | object | 是 | 行政区划中心点坐标 |
|  |  |  | lat |  | number | 是 | 纬度 |
|  |  |  | lng |  | number | 是 | 经度 |
|  |  | nation |  |  | string | 是 | 国家 |
|  |  | province |  |  | string | 是 | 省 / 直辖市 |
|  |  | city |  |  | string | 是 | 市 / 地级区 及同级行政区划，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district |  |  | string | 否 | 区 / 县级市 及同级行政区划 |
|  | address_reference |  |  |  | object | 否 | 坐标相对位置参考 |
|  |  | famous_area |  |  | object | 否 | 知名区域，如商圈或人们普遍认为有较高知名度的区域 |
|  |  |  | id |  | string | 是 | 地点唯一标识 |
|  |  |  | title |  | string | 否 | 名称/标题 |
|  |  |  | location |  | object | 否 | 坐标 |
|  |  |  |  | lat | number | 否 | 纬度 |
|  |  |  |  | lng | number | 否 | 经度 |
|  |  |  | _distance |  | number | 否 | 此参考位置到输入坐标的直线距离 |
|  |  |  | _dir_desc |  | string | 否 | 此参考位置到输入坐标的方位关系，如：北、南、内 |
|  |  | business_area |  |  | object | 否 | 商圈，目前与famous_area一致 |
|  |  | town |  |  | object | 否 | 乡镇/街道（四级行政区划） |
|  |  |  | id |  | string | 是 | 乡镇/街道唯一标识（行政区划代码adcode） |
|  |  |  | title |  | string | 否 | 名称/标题 |
|  |  |  | location |  | object | 否 | 坐标 |
|  |  |  |  | lat | number | 否 | 纬度 |
|  |  |  |  | lng | number | 否 | 经度 |
|  |  |  | _distance |  | number | 否 | 此参考位置到输入坐标的直线距离 |
|  |  |  | _dir_desc |  | string | 否 | 此参考位置到输入坐标的方位关系，如：北、南、内 |
|  |  | landmark_l1 |  |  | object | 否 | 一级地标，可识别性较强、规模较大的地点、小区等<br>【注】对象结构同 famous_area |
|  |  | landmark_l2 |  |  | object | 否 | 二级地标，较一级地标更为精确，规模更小<br>【注】：对象结构同 famous_area |
|  |  | street |  |  | object | 否 | 道路【注】：对象结构同 famous_area |
|  |  | street_number |  |  | object | 否 | 门牌 【注】：对象结构同 famous_area |
|  |  | crossroad |  |  | object | 否 | 交叉路口 【注】：对象结构同 famous_area |
|  |  | water |  |  | object | 否 | 水系 【注】：对象结构同 famous_area |
|  |  | ocean |  |  | object | 否 | 海洋信息 |
|  |  |  | id |  | string | 否 | 海洋唯一标识 |
|  |  |  | title |  | string | 否 | 海洋名称 |
|  | poi_count |  |  |  | number |  | 查询的周边poi的总数，仅在传入参数get_poi=1时返回 |
|  | pois |  |  |  | array | 否 | 周边地点（POI/AOI）列表，数组中每个子项为一个POI/AOI对象<br>说明：POI即地点，如一个便利店，往往因其面积较小，其位置一般仅会标为为一个点，而学校、小区等往往面积较大，通常会有一定的地理范围，即所谓AOI，如果所请求的经纬度在AOI内，其距离会为0，且方位描述为“内”，如果是一个面积较小的地点，或不在AOI内，距离会>0，方位描述会为具体方位词，如“东” |
|  |  | id |  |  | string | 否 | 地点（POI）唯一标识 |
|  |  | title |  |  | string | 否 | 名称 |
|  |  | address |  |  | string | 否 | 地址 |
|  |  | category |  |  | string | 否 | 地点分类信息 |
|  |  | location |  |  | object | 否 | 提示所述位置坐标 |
|  |  |  | lat |  | number | 否 | 纬度 |
|  |  |  | lng |  | number | 否 | 经度 |
|  |  | ad_info |  |  | object | 否 | 行政区划信息 |
|  |  |  | adcode |  | number | 是 | 行政区划代码 |
|  |  |  | province |  | string | 否 | 省 |
|  |  |  | city |  | string | 否 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  |  | district |  | string | 否 | 区 |
|  |  | _distance |  |  | number | 否 | 该POI/AOI到逆地址解析传入的坐标的直线距离 |
|  |  | _dir_desc |  |  | string | 否 | 该POI/AOI在逆地址解析传入的坐标的相对方位描述，包括：东、东南、南、西南、西、西北、北、东北、内（输入经纬度在AOI范围内） |

### 12.5 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/geocoder/v1/?location=39.984154,116.307490&key=[你的key]&get_poi=1](https://apis.map.qq.com/ws/geocoder/v1/?location=39.984154,116.307490&key=%5B%E4%BD%A0%E7%9A%84key%5D&get_poi=1)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/geocoder/v1?location=39.984154,116.307490&key=请在此输入您的key&get_poi=1)

## 13. 地址解析

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/Geocoder
> 分组：地址服务

### 13.1 概述

本接口提供由文字地址到经纬度的转换能力，并同时提供结构化的省市区地址信息。

| ![](http://p.qpic.cn/lbsconsole/0/b29e3315a3a85da8a30e32ce04f04d57/0)

[如需批量操作，可使用高效解析工具 ➤](https://lbs.qq.com/dev/console/demo-center/batch-address-tool)

### 13.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/geocoder/v1/?address=](https://apis.map.qq.com/ws/geocoder/v1/?address=)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/Geocoder)

### 13.3 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| address | 是 | 要解析获取坐标及相关信息的 **输入地址**，参数要求：<br>1. 为提升解析准确率，地址中请至少包含城市名称，否则将视为参数错误，同时地址请尽量完整、具体（包括省市区乡镇/街道门牌及详细地点信息）<br>2. 需要对地址进行URL编码，否则若包含"#"等一些功能字符将引起错误 | address=北京市海淀区彩和坊路海淀西大街74号 <br>注意：URL编码仅对传入的**地址信息**（北京市海淀区彩和坊路海淀西大街74号）进行编码 |
| policy | 否 | 解析策略：<br>0 [默认] 标准，为保证准确，地址中须包含城市 <br>1 宽松，允许地址中缺失城市，因各城市同名地点较多，准确性会受一定影响 | policy=1 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 13.4 响应结果

| 名称 |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | string | 是 | 状态说明 |
| request_id |  |  | string | 是 | 本次请求的唯一标识，用于问题排查 |
| result |  |  | object | 是 | 地址解析结果 |
|  | title |  | string | 是 | [废弃]最终用于坐标解析的地址或地点名称（仅供参考，不建议实际使用）<br>（如果需要获得结构化及标准化地址请参阅 [智能地址解析](https://lbs.qq.com/service/webService/webServiceGuide/SmartGeocoder)） |
|  | location |  | object | 是 | 解析到的坐标（GCJ02坐标系） |
|  |  | lat | number | 是 | 纬度 |
|  |  | lng | number | 是 | 经度 |
|  | address_components |  | object | 是 | 解析后的地址部件 |
|  |  | province | string | 是 | 省 |
|  |  | city | string | 是 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | district | string | 是 | 区，可能为空字串 |
|  |  | street | string | 是 | 街道/道路，可能为空字串<br>（要获取行政区划的街道级别请参阅 [智能地址解析](https://lbs.qq.com/service/webService/webServiceGuide/SmartGeocoder)） |
|  |  | street_number | string | 是 | 门牌，可能为空字串 |
|  | ad_info |  | object | 是 | 行政区划信息 |
|  |  | adcode | string | 是 | 行政区划代码，规则详见：[行政区划代码说明](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict#6) |
|  | similarity |  | number | 是 | 废弃，由reliability代替 |
|  | deviation |  | number | 是 | 废弃，由level代替 |
|  | reliability |  | number | 是 | 可信度参考：值范围 1 &lt;低可信> - 10 &lt;高可信><br>我们根据用户输入地址的准确程度，在解析过程中，将解析结果的可信度(质量)，由低到高，分为1 - 10级，该值>=7时，解析结果较为准确，&lt;7时，会存各类不可靠因素，开发者可根据自己的实际使用场景，对于解析质量的实际要求，进行参考。 |
|  | level |  | number | 否 | 解析精度级别，分为11个级别，一般>=9即可采用（定位到点，精度较高） 也可根据实际业务需求自行调整，完整取值表见下文。 |

**level（解析级别）取值表：**

| 值 | 解析级别 |
| --- | --- |
| 0 | 无法判别，结果不可信 |
| 1 | 城市 |
| 2 | 区、县 |
| 3 | 乡镇、街道 |
| 4 | 村、社区 |
| 5 | 开发区 |
| 6 | 热点区域、商圈 |
| 7 | 道路 |
| 8 | 道路附属点：交叉口、收费站、出入口等 |
| 9 | 门址 |
| 10 | 小区、大厦 |
| 11 | POI点 |
| 21及以上 | 等同于POI点 |

### 13.5 调用示例

> //GET请求示例，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/geocoder/v1/?address=北京市海淀区彩和坊路海淀西大街74号&key=[你的key]](https://apis.map.qq.com/ws/geocoder/v1/?address=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E5%BD%A9%E5%92%8C%E5%9D%8A%E8%B7%AF%E6%B5%B7%E6%B7%80%E8%A5%BF%E5%A4%A7%E8%A1%9774%E5%8F%B7&key=%5B%E4%BD%A0%E7%9A%84key%5D)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/geocoder/v1?address=北京市海淀区彩和坊路海淀西大街74号&key=请在此输入您的key)

## 14. 智能地址解析

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/SmartGeocoder
> 分组：地址服务

### 14.1 概述

地址解析（又称地理编码），提供由文字地址到经纬度的转换能力，并同时提供结构化的省市区地址信息。

智能地址解析作为高级版服务，还可支持地址标准化整理、补全、地址切分及要素识别、提取姓名与手机号的功能。

![](http://p.qpic.cn/lbsconsole/0/1e1ebb35bf9630b5a225fc3f823c30b5/0)

### 14.2 使用指南

1. 如需试用或购买，请先进行 [企业认证](https://lbs.qq.com/dev/console/user/info)，并通过 [提交工单](https://lbs.qq.com/dev/console/ticket/create?name=WebService%20API) 咨询（工单中请写明申请接口及URL、key、应用场景详细描述）。
2. 本接口为WebServiceAPI的形态，是基于HTTPS/HTTP协议的数据接口，开发者可以使用任何客户端、服务器和开发语言，按照接口文档构建HTTPS请求，调用并获取计算结果（支持JSON结构），详细请参考 [WebServiceAPI入门指南](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)

### 14.3 请求URL

> **请求方式：GET**\
> 请求URL：[https://apis.map.qq.com/ws/geocoder/v1/?smart_address=](https://apis.map.qq.com/ws/geocoder/v1/?smart_address=)&lt;address>&…

### 14.4 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能。 | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| smart_address | 是 | 地址（地址中请包含城市名称，否则会影响解析结果） | smart_address=北京市海淀区彩和坊路海淀西大街74号 |
| region | 否 | 地址所在城市（若地址中包含城市名称侧可不传） | region=北京 |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>（各返回值含义请查看：响应结果说明，指定多个字段用逗号分隔）<br>split_address 旧版地址切分结果<br>split_address_v2 新版地址切词结果 <br>town 返回乡镇/街道名称<br>town_code 返回乡镇/街道代码 | added_fields=town,town_code |
| policy | 否 | 解析策略：<br>0 [默认] 标准，为保证准确，地址中须包含城市 <br>1 宽松，允许地址中缺失城市，因各城市同名地点较多，准确性会受一定影响 | policy=1 |
| text_recognize | 否 | 是否开启增强地址文本识别，取值：<br>0 [默认]不开启，仅解析地址中的结构化元素，如行政区划、道路、门牌、地点名称，以及人名、电话等。 <br>1 开启，升级地址识别能力，**增强人名（人名、网名等）、电话（普通号码、分机号）以及除结构化地址外的地理空间辅助描述文本识别，适用于物流地址关键信息识别场景**。<br>**注意：** 开启地址识别后，经纬度将基于识别返回的地址进行解析，部分字段将直接返回识别结果，具体参考如下响应结果。 | text_recognize=1 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 14.5 响应结果

| 名称 |  |  |  |  | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识 |
| result |  |  |  |  | object | 是 | 地址解析结果 |
|  | title |  |  |  | string | 是 | 最终用于坐标解析的地址或地点名称（结构化及标准化地址见下面几个参数，不要使用本参数） |
|  | location |  |  |  | string | 是 | 解析到的坐标（GCJ02坐标系） |
|  |  | lat |  |  | number | 是 | 纬度 |
|  |  | lng |  |  | number | 是 | 经度 |
|  | ad_info |  |  |  | object | 是 | 行政区划信息 |
|  |  | adcode |  |  | string | 是 | 行政区划代码 |
|  | address_components |  |  |  | object | 是 | 解析后的地址部件（根据输入参数中的地址识别生成） |
|  |  | province |  |  | string | 是 | 省 |
|  |  | city |  |  | string | 是 | 市 |
|  |  | district |  |  | string | 是 | 区，可能为空字串 |
|  |  | street |  |  | string | 是 | 街道/道路，可能为空字串（行政区划的街道级别请使用town） |
|  |  | street_number |  |  | string | 是 | 门牌，可能为空字串 |
|  | similarity |  |  |  | number | 是 | 废弃，由reliability代替 |
|  | deviation |  |  |  | number | 是 | 废弃，由level代替 |
|  | reliability |  |  |  | number | 是 | 可信度参考：值范围 1 &lt;低可信> - 10 &lt;高可信><br>我们根据用户输入地址的准确程度，在解析过程中，将解析结果的可信度(质量)，由低到高，分为1 - 10级，该值>=7时，解析结果较为准确，&lt;7时，会存各类不可靠因素，开发者可根据自己的实际使用场景，对于解析质量的实际要求，进行参考。 |
|  | level |  |  |  | number | 是 | 解析精度级别，分为11个级别，一般>=9即可采用（定位到点，精度较高） 也可根据实际业务需求自行调整，完整取值表见下文。 |
|  | short_address |  |  |  | string | 是 | 短地址，即formatted_address去掉区划信息（省、市、区/县、乡/镇）的详细地址部分 <br>**注意**：text_recognize=1时，返回地址文本识别出来的短地址。 |
|  | analysis_address |  |  |  | string | 是 | 基于空间计算能力，对地址中的省市区等信息进行补全 |
|  | formatted_address |  |  |  | string | 否 | 基于输入地址进行整理及格式化后的地址。 <br>**注意**：text_recognize=1时，返回地址文本识别出来的格式化地址。 |
|  | person_name |  |  |  | string | 是 | 提取地址中的人名信息 <br>**注意**：text_recognize=1时，返回地址文本识别出来的人名。 |
|  | tel |  |  |  | string | 是 | 提取地址中的电话信息 <br>**注意**：text_recognize=1时，返回地址文本识别出来的电话信息。 |
|  | town |  |  |  | string | 否 | 返回乡镇/街道名称（通过added_fields参数指定后才可返回） <br>**注意**：text_recognize=1时，返回地址文本识别出来的乡镇信息。 |
|  | town_code |  |  |  | string | 否 | 乡镇/街道代码（通过added_fields参数指定后才可返回） <br>**注意**：text_recognize=1时，返回地址文本识别出来的乡镇代码。 |
|  | split_address |  |  |  | string | 是 | 旧版地址切分结果，格式说明：<br>切分后的各词之间，通过英文叹号分隔：“!”每个词与角色代码间，用竖线分隔：“\|” 同一词有多种角色时，角色代码间由英文逗号分隔：“,”（通过added_fields参数指定后才可返回，切词角色说明：见下表） |
|  | split_address_v2 |  |  |  | string | 是 | 新版地址切分结果，格式说明：<br>切分后的各词之间，通过空格分隔，每个词与角色代码间，用斜杠分隔：“/” （通过added_fields参数指定后才可返回，切词角色说明：见下表） |

**解析级别（level）取值表**

| **值** | **解析级别** |
| --- | --- |
| 0 | 无法判别，结果不可信 |
| 1 | 城市 |
| 2 | 区、县 |
| 3 | 乡镇、街道 |
| 4 | 村、社区 |
| 5 | 开发区 |
| 6 | 热点区域、商圈 |
| 7 | 道路 |
| 8 | 道路附属点：交叉口、收费站、出入口等 |
| 9 | 门址 |
| 10 | 小区、大厦 |
| 11 | POI点 |
| 21及以上 | 等同于POI点 |

**新/旧版切词角色代码表（split_address_v2/split_address）**

| **数字代码（旧版）** | **英文代码（新版）** | **含义** | **样例** |
| --- | --- | --- | --- |
| 0 | NAT | 国家 | 中国 |
| 2 | DIR | 方位词 | 向南、对面 |
| 3 | AND | 连词 | 和、与 |
| 4 | DEL | 标点符号 | ，、,.() |
| 8 | CRS | 道路交叉口 | 交叉口、交口 |
| 9 | DES | 描述性区域 | 城区、四环到五环之间 |
| 14 | ROD | 道、路、街 | 花地大道中、青年路 |
| 14 | NONG | 巷、弄、胡同 | 驴马胡同、北新巷 |
| 14 | BRG | 桥梁 | 希望桥 |
| 15 | POI | POI | 腾讯北京总部大楼 |
| 25 | RODS | 道路分段 | 东段、东路 |
| 26 | BCH | 分店名 | 锦华店、戚墅堰分校 |
| 29(30) | OBS | 废词 | 门卫收、K |
| 1301 | LADM | 类行政区域 | 经济开发区 |
| 1303 | BUD | 商圈 | 国贸 |
| 1305 | STR | 乡镇街道 | 上地街道、东升镇 |
| 1307 | COM | 村庄社区 | 白各庄、希望村 |
| 1601 | DNUM | 门牌号 | 6号、四号之二 |
| 1602 | PER | 期、区 | 2期、c1区 |
| 1603 | BUL | 建筑物 | 1号楼、39号、理化楼 |
| 1604 | UNT | 单元（门） | 一单元、3门、3单 |
| 1605 | FLO | 楼层 | f1、3层、B3 |
| 1606 | ROM | 房间 | 715、23号、91-1-4 |
| 1607 | DIST | 距离 | 100米 |
| 1608 | DOR | 入口和门 | 西南门 |
| 10(17) | PRO | 省、自治区 | 安徽省 |
| 11(18) | CIT | 城市 | 北京市、西安市 |
| 12(19) | DIS | 区县 | 海淀区、长兴县 |
| 28(1609) | INN | 内部机构 | 住院部、办公室 |
| - | NAME | 姓名 | 人名 |
| - | PHONE | 电话 | 手机号码、电话号码 |
| - | GEO | 地理名词 |  |

### 14.6 调用示例

**请求示例**

> [https://apis.map.qq.com/ws/geocoder/v1/?smart_address=北京市海淀区彩和坊路海淀西大街74号张三丰13666665254&region=北京&key=[你的key]](https://apis.map.qq.com/ws/geocoder/v1/?smart_address=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E5%BD%A9%E5%92%8C%E5%9D%8A%E8%B7%AF%E6%B5%B7%E6%B7%80%E8%A5%BF%E5%A4%A7%E8%A1%9774%E5%8F%B7%E5%BC%A0%E4%B8%89%E4%B8%B013666665254&region=%E5%8C%97%E4%BA%AC&key=%5B%E4%BD%A0%E7%9A%84key%5D)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/geocoder/v1?smart_address=北京市海淀区彩和坊路海淀西大街74号张三丰13666665254&region=北京&key=请在此输入您的key)

## 15. 地址真实性分析

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/truth_analy
> 分组：地址服务

### 15.1 地址真实性分析（地址验真）API接口文档

#### 概要

地址验真服务对地址中书写的地理要素以及地理位置的组合进行评分，帮助用户判断地址的真实性。
**注**：本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。

#### 使用指南

1. 如需试用或购买，请先进行 [企业认证](https://lbs.qq.com/dev/console/user/info)，并通过 [提交工单](https://lbs.qq.com/dev/console/ticket/create?name=WebService%20API) 咨询（工单中请写明申请接口及URL、key、应用场景详细描述）。
2. 本接口为WebServiceAPI的形态，是基于HTTPS/HTTP协议的数据接口，开发者可以使用任何客户端、服务器和开发语言，按照接口文档构建HTTPS请求，调用并获取计算结果（支持JSON结构），详细请参考 [WebServiceAPI入门指南](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)
#### 请求参数

##### 请求URL

> **请求方式：GET**
> 请求URL：[https://apis.map.qq.com/ws/smart_address/truth_analy](https://apis.map.qq.com/ws/smart_address/truth_analy)

##### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| address | 是 | 地址（地址中需要包含城市，否则会解析失败） | address=广东佛山市高明区杨和镇广东省佛山市高明区杨和镇杨梅村桃花街2号科顺建筑材料有限公司 |
| key | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能。 | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-* |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message | string | 是 | 状态说明 |
| request_id | string | 是 | 本次请求的唯一标识，用于问题排查 |
| result | object | 是 | 验证结果 |
| - **pcd** | object | 否 | 省市区验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **towns** | object | 否 | 乡镇街道验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **villages** | object | 否 | 村验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **roads** | object | 否 | 道路验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **street_nums** | object | 否 | 门牌号验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **pois** | object | 否 | POI验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **buildings** | object | 否 | 楼栋验证 |
| - - ele_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **town_poi** | object | 否 | 乡镇结合POI验证 |
| - - ele_com_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - atta_name | string | 否 | 附属名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **road_poi** | object | 否 | 道路结合POI验证 |
| - - ele_com_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - atta_name | string | 否 | 附属名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **street_num_poi** | object | 否 | 门牌结合POI验证 |
| - - ele_com_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - atta_name | string | 否 | 附属名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **town_village** | object | 否 | 乡镇/街道结合村验证 |
| - - ele_com_name | string | 否 | 元素名称 |
| - - match_name | string | 否 | 匹配元素名称 |
| - - atta_name | string | 否 | 附属名称 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，且数值越大越可信 |
| - **overall** | object | 否 | 整体得分 |
| - - score | number | 否 | 验真得分，取值范围 <br>-1 未知，无法判断地址真伪<br>0~1 有验真结果，0.5以上较为可信，且数值越大越可信，0.5以下为存疑 |
| - other_words | array of string | 否 | 无关词信息 |

#### 调用示例

**请求示例**

> [https://apis.map.qq.com/ws/smart_address/truth_analy?address=广东佛山市高明区杨和镇广东省佛山市高明区杨和镇杨梅村桃花街2号科顺建筑材料有限公司&key=OB4BZ-D4W3U-B7VVO-*****](https://apis.map.qq.com/ws/smart_address/truth_analy?address=%E5%B9%BF%E4%B8%9C%E4%BD%9B%E5%B1%B1%E5%B8%82%E9%AB%98%E6%98%8E%E5%8C%BA%E6%9D%A8%E5%92%8C%E9%95%87%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%BD%9B%E5%B1%B1%E5%B8%82%E9%AB%98%E6%98%8E%E5%8C%BA%E6%9D%A8%E5%92%8C%E9%95%87%E6%9D%A8%E6%A2%85%E6%9D%91%E6%A1%83%E8%8A%B1%E8%A1%972%E5%8F%B7%E7%A7%91%E9%A1%BA%E5%BB%BA%E7%AD%91%E6%9D%90%E6%96%99%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8&key=OB4BZ-D4W3U-B7VVO-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/smart_address/truth_analy?address=广东佛山市高明区杨和镇广东省佛山市高明区杨和镇杨梅村桃花街2号科顺建筑材料有限公司&key=请在此输入您的key)

#### 常见问题

1、原始地址很多废词/无关词，综合评分也非常高
  综合评分会过滤地址中的无关词，仅对有效地址部分进行最终评分，接口会返回无关词信息（other_words），开发者可根据需求自行判断。

## 16. 地址纠正补全

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/address_complete
> 分组：地址服务

### 16.1 地址纠正补全API 文档

#### 概要

地址纠正补全服务对输入地址的行政区划、路名、路号进行纠正或补全，使得地址更标准完整。

#### 使用指南

1. 如需试用或购买，请先进行 [企业认证](https://lbs.qq.com/dev/console/user/info)，并通过 [提交工单](https://lbs.qq.com/dev/console/ticket/create?name=WebService%20API) 咨询（工单中请写明申请接口及URL、key、应用场景详细描述）。
2. 本接口为WebServiceAPI的形态，是基于HTTPS/HTTP协议的数据接口，开发者可以使用任何客户端、服务器和开发语言，按照接口文档构建HTTPS请求，调用并获取计算结果（支持JSON结构），详细请参考 [WebServiceAPI入门指南](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)

#### 请求参数

##### 请求URL

> **请求方式：GET**
> 请求URL：[https://apis.map.qq.com/ws/smart_address/address_complete](https://apis.map.qq.com/ws/smart_address/address_complete)

##### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| address | 是 | 要进行补全的地址 | address=北京市朝阳区平房镇青年路 1 号北京市朝阳区平房乡姚家园村民委 |
| key | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能。 | key=OB4BZ-D4W3U-B7VVO-4PJWW-***** |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message | string | 是 | 状态说明 |
| request_id | string | 是 | 本次请求的唯一标识，用于问题排查 |
| result | object | 是 | 地址解析结果 |
| - **ad_code** | string | 否 | 行政区划代码 |
| - **province** | string | 否 | 省份-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - **city** | string | 否 | 城市-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - **district** | string | 否 | 区县-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - **town** | string | 否 | 乡镇/街道-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - **village** | string | 否 | 村庄-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - **road** | string | 否 | 道路-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - **street_number** | string | 否 | 门牌-纠正补全信息 |
| - - name | string | 否 | 纠正/补全名称 |
| - - status | string | 否 | 状态，取值为： <br>ORIGINAL 原始地址结果 <br>FIXRESULT 纠正后结果 <br>SUPRESULT 补全后结果 <br>UNK 未知 |
| - completed_address | string | 否 | 经过纠正补全处理后的地址 |

#### 调用示例

**请求示例**

> [https://apis.map.qq.com/ws/smart_address/address_complete?address=北京市朝阳区平房镇青年路1号北京市朝阳区平房乡姚家园村民委&key=OB4BZ-D4W3U-B7VVO-*****](https://apis.map.qq.com/ws/smart_address/address_complete?address=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%9C%9D%E9%98%B3%E5%8C%BA%E5%B9%B3%E6%88%BF%E9%95%87%E9%9D%92%E5%B9%B4%E8%B7%AF1%E5%8F%B7%E5%8C%97%E4%BA%AC%E5%B8%82%E6%9C%9D%E9%98%B3%E5%8C%BA%E5%B9%B3%E6%88%BF%E4%B9%A1%E5%A7%9A%E5%AE%B6%E5%9B%AD%E6%9D%91%E6%B0%91%E5%A7%94&key=OB4BZ-D4W3U-B7VVO-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/smart_address/address_complete?address=北京市朝阳区平房镇青年路1号北京市朝阳区平房乡姚家园村民委&key=请在此输入您的key)

## 17. 地址异常错误分析

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/abnormal_analy
> 分组：地址服务

### 17.1 地址异常错误分析API 文档

#### 概要

本接口用于判断地址书写是否存在异常错误，并在地址异常情况下给出异常原因。
同时此服务还会识别地址精细度、地址完整度。

#### 使用指南

1. 如需试用或购买，请先进行 [企业认证](https://lbs.qq.com/dev/console/user/info)，并通过 [提交工单](https://lbs.qq.com/dev/console/ticket/create?name=WebService%20API) 咨询（工单中请写明申请接口及URL、key、应用场景详细描述）。
2. 本接口为WebServiceAPI的形态，是基于HTTPS/HTTP协议的数据接口，开发者可以使用任何客户端、服务器和开发语言，按照接口文档构建HTTPS请求，调用并获取计算结果（支持JSON结构），详细请参考 [WebServiceAPI入门指南](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)

#### 请求参数

##### 请求URL

> **请求方式：GET**
> 请求URL：[https://apis.map.qq.com/ws/smart_address/abnormal_analy](https://apis.map.qq.com/ws/smart_address/abnormal_analy)

##### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| address | 是 | 地址 | address=北京市海淀区西北旺腾讯总部大厦 |
| key | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能。 | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-* |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message | string | 是 | 状态说明 |
| request_id | string | 是 | 本次请求的唯一标识，用于问题排查 |
| result | object | 是 | 处理结果 |
| - detail_level | number | 否 | 地址精细度，详见下文说明 |
| - complete_level | number | 否 | 地址完整度，对整条地址要素信息的完整情况进行打分 |
| - abnormal | number | 否 | 是否存在异常， 0 正常 1 存在异常 |
| - issues | string array | 否 | 地址异常原因，若有多项异常，则数组会有多个返回值，取值范围如下： <br>“ADMIN_REPEAT” 区划冗余 <br>“ADMIN_PCD_LACK” 省市区有缺失 <br>“ADMIN_TOWN_LACK” 乡镇有缺失 <br>“ADMIN_CONFLICT” 区划冲突，指区划上下级错配或不匹配 <br>“STRUCT_LACK_ROAD_LEVEL” 缺少道路 <br>“STRUCT_LACK_POI_LEVEL” 缺少 POI 或门牌 <br>“STRUCT_LACK_ROOM_LEVEL” 地址不能精细到户 |
| - details | object | 否 | 【2022-08-29新增】<br>地址异常的详细信息<br>（当前仅有省、市、区） |
| - - ADMIN_REPEAT | string | 否 | 【2022-08-29新增】 地址异常详细原因，issues中的结果一一对应，本版仅支持：<br>ADMIN_REPEAT、ADMIN_PCD_LACK、ADMIN_CONFLICT |
| - - ADMIN_PCD_LACK | string | 否 | 【2022-08-29新增】 地址异常详细原因，issues中的结果一一对应，本版仅支持：<br>ADMIN_REPEAT、ADMIN_PCD_LACK、ADMIN_CONFLICT |
| - - ADMIN_CONFLICT | string | 否 | 【2022-08-29新增】 地址异常详细原因，issues中的结果一一对应，本版仅支持：<br>ADMIN_REPEAT、ADMIN_PCD_LACK、ADMIN_CONFLICT |

##### 地址精细度说明：

| 代码 | 名称 |
| --- | --- |
| 11 | 省 |
| 12 | 市 |
| 13 | 区（县） |
| 14 | 乡镇（街道） |
| 15 | 社区、居(村)委 |
| 19 | 类行政区域（开发区、经济区…） |
| 31 | 路、街、道 |
| 32 | 巷、弄、胡同 |
| 41 | 门牌号 |
| 42 | 房产小区、大厦、园区、院区 |
| 49 | 期（区） |
| 51 | 内部机构 |
| 52 | 楼栋、有名建筑物 |
| 61 | 单元（门） |
| 62 | 楼层 |
| 63 | 室（房间号） |

#### 调用示例

**请求示例**

> [https://apis.map.qq.com/ws/smart_address/abnormal_analy?address=北京市海淀区西北旺腾讯总部大厦&key=OB4BZ-D4W3U-B7VVO-*****](https://apis.map.qq.com/ws/smart_address/abnormal_analy?address=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E8%A5%BF%E5%8C%97%E6%97%BA%E8%85%BE%E8%AE%AF%E6%80%BB%E9%83%A8%E5%A4%A7%E5%8E%A6&key=OB4BZ-D4W3U-B7VVO-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/smart_address/abnormal_analy?address=北京市海淀区西北旺腾讯总部大厦&key=请在此输入您的key)

## 18. 名称与地址匹配真实性校验

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/name_address_analy
> 分组：地址服务

### 18.1 地点名称与地址匹配真实性校验API

#### 概要

本服务提供根据输入地点 **名称** 与 **地址** 进行匹配真实性验证的能力。
如：
中国技术交易大厦
与地址：北京市海淀区北四环西路66号，为真实匹配。
海龙大厦
与地址：北京市海淀区北四环西路66号，为非真实匹配。
#### 使用指南

1. 如需试用或购买，请先进行 [企业认证](https://lbs.qq.com/dev/console/user/info)，并通过 [提交工单](https://lbs.qq.com/dev/console/ticket/create?name=WebService%20API) 咨询（工单中请写明申请接口及URL、key、应用场景详细描述）。
2. 本接口为WebServiceAPI的形态，是基于HTTPS/HTTP协议的数据接口，开发者可以使用任何客户端、服务器和开发语言，按照接口文档构建HTTPS请求，调用并获取计算结果（支持JSON结构），详细请参考 [WebServiceAPI入门指南](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)

#### 请求参数

##### 请求URL

> **请求方式：GET**
> 请求URL：[https://apis.map.qq.com/ws/smart_address/name_address_analy](https://apis.map.qq.com/ws/smart_address/name_address_analy)

##### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| name | 是 | 地点名称 | name=海龙大厦 |
| address | 是 | 地址 | address=北京市海淀区北四环西路66号 |
| key | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理<br>界面自行创建，且需要开启WebServiceAPI功能。 | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-* |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message | string | 是 | 状态说明 |
| request_id | string | 是 | 本次请求的唯一标识，用于问题排查 |
| result | object | 是 | 处理结果 |
| - score | number | 否 | 匹配真实性得分，取值范围： <br>-1 未知，无法判断地址真伪 <br>0~1 有验真结果，且数值越 大越可信 |

#### 调用示例

**请求示例**

> [https://apis.map.qq.com/ws/smart_address/name_address_analy?name=海龙大厦&address=北京市海淀区北四环西路66号&key=OB4BZ-D4W3U-B7VVO-4PJWW-*](https://apis.map.qq.com/ws/smart_address/name_address_analy?name=%E6%B5%B7%E9%BE%99%E5%A4%A7%E5%8E%A6&address=%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E5%8C%97%E5%9B%9B%E7%8E%AF%E8%A5%BF%E8%B7%AF66%E5%8F%B7&key=OB4BZ-D4W3U-B7VVO-4PJWW-*)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/smart_address/name_address_analy?name=海龙大厦&address=北京市海淀区北四环西路66号&key=请在此输入您的key)

## 19. 地址地点分析

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/address/place_analy
> 分组：地址服务

### 19.1 地址地点分析API 文档

#### 概述

本服务提供对输入的地址（或经纬度）分析其 所在区域的主体名或者标示地物，获取其名称、地址、分类（如：小区、医院、大厦、公司）行政区划等信息及其子点信息。

#### 使用指南

1. 如需试用或购买，请先进行 [企业认证](https://lbs.qq.com/dev/console/user/info)，并通过 [提交工单](https://lbs.qq.com/dev/console/ticket/create?name=WebService%20API) 咨询（工单中请写明申请接口及URL、key、应用场景详细描述）。
2. 本接口为WebServiceAPI的形态，是基于HTTPS/HTTP协议的数据接口，开发者可以使用任何客户端、服务器和开发语言，按照接口文档构建HTTPS请求，调用并获取计算结果（支持JSON结构），详细请参考 [WebServiceAPI入门指南](https://lbs.qq.com/service/webService/webServiceGuide/webServiceOverview)

#### 请求参数

##### 请求URL

> **请求方式：GET**
> 请求URL：[https://apis.map.qq.com/ws/smart_address/place_analy/](https://apis.map.qq.com/ws/smart_address/place_analy/)

##### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发者调用服务的身份标识 ，可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能。 | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-* |
| address | 是 | 地址<br>注：与location二选一 | address=北京市海淀区西北旺腾讯总部大厦 |
| location | 是 | 经纬度，格式：lat,lng<br>注：与address二选一 | location=31.104084,121.042893 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

#### 响应结果

| 名称 | 类型 | 必有 | 说明 |
| --- | --- | --- | --- |
| status | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message | string | 是 | 状态说明 |
| request_id | string | 是 | 请求唯一标识，用于问题排查 |
| result | object | 是 | 返回结果 |
| - pois | array | 是 | poi数组 |
| - - ad_info | object | 是 | 行政区划信息 |
| - - - adcode | string | 是 | 城市编码 |
| - - - city | string | 是 | 城市 |
| - - - district | string | 是 | 区/县 |
| - - - province | string | 否 | 省份 |
| - - address | string | 是 | 地址 |
| - - category | string | 是 | poi类型 |
| - - category_code | string | 是 | poi类型编码 |
| - - id | string | 是 | poiid |
| - - location | object | 是 | poi经纬度 |
| - - - lat | number | 是 | 纬度 |
| - - - lng | number | 是 | 经度 |
| - - title | string | 是 | poi名称 |
| - sub_pois | array | 否 | 子poi列表 |
| - - ad_info | object | 是 | 行政区划信息 |
| - - - adcode | string | 是 | 城市编码 |
| - - - city | string | 是 | 城市 |
| - - - district | string | 是 | 区/县 |
| - - - province | string | 否 | 省份 |
| - - address | string | 是 | 地址 |
| - - category | string | 是 | poi类型 |
| - - category_code | string | 是 | poi类型编码 |
| - - id | string | 是 | poiid |
| - - location | object | 是 | poi经纬度 |
| - - - lat | number | 是 | 纬度 |
| - - - lng | number | 是 | 经度 |
| - - title | string | 是 | poi名称 |
| - region | object | 是 | poi数据所属地区 |
| - - adcode | string | 是 | 城市编码 |
| - - city | string | 是 | 城市 |
| - - district | string | 是 | 区/县 |
| - - province | string | 否 | 省份 |

#### 调用示例

**请求示例**

> [https://apis.map.qq.com/ws/smart_address/place_analy?address=青浦区朱家角镇沙家埭路88号&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-*](https://apis.map.qq.com/ws/smart_address/place_analy?address=%E9%9D%92%E6%B5%A6%E5%8C%BA%E6%9C%B1%E5%AE%B6%E8%A7%92%E9%95%87%E6%B2%99%E5%AE%B6%E5%9F%AD%E8%B7%AF88%E5%8F%B7&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-*)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/smart_address/place_analy?address=青浦区朱家角镇沙家埭路88号&key=请在此输入您的key)

## 20. 路线规划

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/route/webServiceRoute
> 分组：路线服务

### 20.1 概述

腾讯地图Direction API，提供多种交通方式的路线计算能力，包括：
1. 驾车（driving）：支持结合实时路况、少收费、不走高速等多种偏好，精准预估到达时间（ETA），新增高级参数路线解释性内容、沿途交通事件、未来路线规划；
2. 步行（walking）：基于步行路线规划。
3. 骑行（bicycling）：基于自行车的骑行路线；
4. 电动车（ebicycling）：基于电动自行车的骑行路线；
5. 公交（transit）：支持公共汽车、地铁等多种公共交通工具的换乘方案计算；
6. 新能源汽车（edriving）：电动汽车/新能源汽车接续算路，支持根据车辆的能耗模型，计算路线时可根据电量情况自动计算途中充电站，确保可达。本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。
本服务基于Http/Https协议，通过请求URL参数设置路线查询条件，返回JSON结构化信息，在地图中显示路线需要结合地图API或SDK实现相应功能。

### 20.2 1）驾车（driving）路线规划

![](http://p.qpic.cn/lbsconsole/0/1146a8ea3dd77a38ef500fcd0bc814cc/0)

该请求为GET请求

> [https://apis.map.qq.com/ws/direction/v1/driving/?from=39.915285,116.403857&to=39.915285,116.803857&waypoints=39.111,116.112;39.112,116.113&output=json&callback=cb&key=[你的key]](https://apis.map.qq.com/ws/direction/v1/driving/?from=39.915285,116.403857&to=39.915285,116.803857&waypoints=39.111,116.112;39.112,116.113&output=json&callback=cb&key=%5B%E4%BD%A0%E7%9A%84key%5D)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceRoute#2)

**参数说明**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key | key=OB4BZ-D4W3U-**** |
| from | 是 | 起点位置坐标<br>格式：纬度在前，经度在后，半角逗号分隔。<br>注：系统将吸附就近道路作为起点，最大20公里内若无道路，会算路失败 | from=40.034852,116.319820 |
| from_poi | 否 | 起点POI ID，传入后，优先级高于from（坐标） | from_poi=4077524088693206111 |
| to | 是 | 终点位置坐标，格式：lat,lng | to=39.771075,116.351395 |
| to_poi | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 | to_poi=5371594408805356897 |
| to_poiname | 否 | 终点POI名称，当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优<br>该参数优先级低于to（POI ID）、高于to（坐标），可以在无法获取POI ID时使用，但是当目的地无引导点数据或无法根据名称匹配POI或POI失效时，仍会使用to（坐标）作为终点<br>该参数仅在入参包含 policy=TRIP 时生效 | to_poiname=清华大学附中 |
| heading | 否 | [from辅助参数]在起点位置时的车头方向，数值型，取值范围0至360（0度代表正北，顺时针一周360度）<br>传入车头方向，对于车辆所在道路的判断非常重要，直接影响路线计算的效果 | heading=175 |
| speed | 否 | [from辅助参数]速度，单位：米/秒，默认3。 当速度低于1.39米/秒时，heading将被忽略 | speed=5 |
| accuracy | 否 | [from辅助参数]定位精度，单位：米，取>0数值，默认5。 当定位精度>30米时heading参数将被忽略 | accuracy=30 |
| road_type | 否 | [from辅助参数] 起点道路类型，可选值：<br>0 [默认]不考虑起点道路类型<br>1 在桥上；2 在桥下；3 在主路；4 在辅路；5 在对面；6 桥下主路；7 桥下辅路 | 车在辅路：<br>road_type=4 |
| from_track | 否 | **起点轨迹：**<br>在真实的场景中，易受各种环境及设备精度影响，导致定位点产生误差，起点前段轨迹起到辅助参考作用，在车辆行驶中发起算路时，可对起点有修正作用。<br>**轨迹中的每个定位点包含以下信息：**<br>1.纬度<br>2.经度<br>3.速度：GPS速度，单位 米/秒，取不到传-1<br>4.精度：GPS精度, 单位毫米，取不到传-1<br>5.运动方向： gps方向，正北为0, 顺时针夹角，[0-360)，获取不到时传-1<br>6.设备方向：正北为0, 顺时针夹角，[0-360)，取不到传-1<br>7.时间：定位获取该点的时间，Unix时间戳，取不到传0<br>**参数格式：**<br>1.轨迹中最多支持传入50个点。<br>2.每个点之间英文分号分隔，时间顺序由旧到新（第一个点最早获取，最后一个点最新得到）<br>3.每个点中的信息用英文逗号分隔，并按以下顺序传入：<br>纬度,经度,速度,精度,运动方向,设备方向,时间;第2个点;第3个点…… | from_track=40.037029,116.316633,16,500,160,-1,1529491290;<br>40.036634,116.317170,16,500,161,-1,1529491300;40.035977,<br>116.317663,16,500,159,-1,1529491310;40.035706,116.318328,<br>16,500,160,-1,1529491320;40.035090,116.319058,16,500,160,-1,1529491330;40.034852,116.319820,16,500,160,-1,1529491340 |
| waypoints | 否 | 途经点，格式：lat1,lng1;lat2,lng2;… 最大支持30个，超过30个之后的将被忽略 | waypoints=39.951004,116.571980 |
| waypoint_order | 否 | 途经点智能排序，可选值：<br>0 [默认]不排序（按入参途经点顺序）<br>1 智能排序：对途经点以最顺路方式排序并规划路线，排序途经点最多16个，本参数属于高级付费参数，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通试用。 | waypoint_order=1 |
| with_dest | 否 | 途经点智能排序是否考虑终点：<br>1 [默认]考虑终点，以最优排序最终到达指定终点（to参数）<br>0 不考虑终点（to参数），仅对途经点排序并规划路线，终点参数将忽略（排序后的最后一个途经点将作为终点） | with_dest=1 |
| departure_time | 否 | 设置未来出发时间，参数传入后会使用指定时间的预测路况计算预计到达时间 及 路况信息（speed）,参数值格式为Unix时间戳，取值范围从当时时间到未来7天内的任意时间<br>本参数属于高级付费参数，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通试用。\ | departure_time=1579477696 |
| plate_number | 否 | 车牌号，填入后，路线引擎会根据车牌对限行区域进行避让，不填则不不考虑限行问题 | plate_number=京X309KX |
| cartype | 否 | 车辆类型（影响限行规则），取值：<br>0：[默认]普通汽车<br>1：新能源 | cartype=1 |
| policy | 否 | 一、策略参数（以下四选一）<br>LEAST_TIME：[默认]参考实时路况，时间最短<br>PICKUP：网约车场景 – 接乘客（可单独使用，接驾场景综合最优）<br>TRIP：网约车场景 – 送乘客（可单独使用，送驾场景综合最优）<br>SHORT_DISTANCE：不参考路况，距离短（此策略会忽略所有单项偏好参数、车牌和车型，仅返回一条路线） <br>二、单项偏好参数<br>（可与策略参数并用，可多选，逗号分隔）<br>REAL_TRAFFIC：强制规避拥堵路线 <br>LEAST_FEE：少收费<br>HIGHWAY_FIRST：高速优先<br>AVOID_HIGHWAY：不走高速<br>HIGHROAD_FIRST：大路优先<br>NAV_POINT_FIRST： 该策略会通过终点坐标查找所在地点（如小区/大厦等），并使用地点出入口做为目的地，使路径更为合理 <br>PICKUP_ADSORB: 打车接驾起终点吸附（支持与SHORT_DISTANCE共用） <br>TRIP_ADSORB: 打车送驾起终点吸附（支持与SHORT_DISTANCE共用） | policy=LEAST_TIME<br>policy=LEAST_TIME,AVOID_HIGHWAY |
| avoid_polygons | 否 | 避让区域：支持32个避让区域，每个区域最多可有16个顶点（如果是四边形则有4个坐标点，如果是五边形则有5个坐标点）<br>**参数格式：**<br>纬度在前，经度在后，用半角逗号 “,” 分隔，小数点后不超过6位，各经纬度之间用半角分号 “;” 分隔。各区域多边形间，用竖线符号分隔 “\|” | 格式示例：<br>坐标1纬度,坐标1经度;坐标2纬度,坐标2经度,…<br><br>参数示例： <br>&avoid_polygons=39.914845,116.301098;39.916030,116.324272;39.932749,116.320667;39.937619,116.305046 |
| get_mp | 否 | 是否返回多方案，取值：<br>0 [默认]仅返回一条路线方案<br>1 返回多方案（最多可返回三条方案供用户备选） | get_mp=1 |
| get_speed | 否 | 是否返回路况（道路速度），取值：<br>0 [默认]不返回路况<br>1 返回路况 | get_speed=1 |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>cities 路线途经行政区划信息(按路线途经顺序排序)<br>网约车场景参数： <br>route_id 路线ID，乘客选中路线时，后续作为唯一路线标识传给导航SDK发起导航<br>nav_session_id 导航算路会话ID<br>custom_route_info乘客熟路(个性化路线)信息 | added_fields=cities;route_id,nav_session_id |
| is_cache | 否 | [网约车场景]控制是否缓存算路结果，取值：<br>0 不存<br>1 缓存（地图服务端缓存算路结果，用于后续乘客选路后，从服务端缓存取出所选路线，进行路线保护） | is_cache=0 |
| passenger | 否 | [网约车场景]乘客/用户唯一标识<br>1.乘客个性化上车点<br>2.个性化路线（熟路） | passenger=685479652147 |
| no_step | 否 | 不返回路线引导信息，可使回包数据量更小，取值： <br>0[默认]返回路线引导信息<br>1不返回 | no_step=1 |
| service_level | 否 | 服务性能设置，可选值：<br>0 标准算路（默认）<br>1 轻量算路，性能较优 | service_level=1 |
| 路线解释性内容 | 否 | 解释当前路线的类型，例如避堵、避开封路等<br>本参数属于高级付费参数，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通试用。<br>![](https://p.qpic.cn/lbsconsole/0/997324e12400953a26d8b53fe834d493/0) |  |
| 沿途交通事件 | 否 | 返回途中的一些交通事件，例如交通事故、交通管制、道路施工等。<br>本参数属于高级付费参数，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通试用。<br>![](https://p.qpic.cn/lbsconsole/0/11fbeca5f5a88173ba023fe27ef6ccb7/0) |  |
| output | 否 | 返回值类型：json、jsonp | output=json |
| callback | 否 | 回调函数 | callback=cb |

**返回值说明**

| 参数 |  |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| result |  |  |  |  | object | 是 | 搜索结果 |
|  | routes |  |  |  | array | 是 | 路线方案（设置get_mp=1时可返回最多3条） |
|  |  | mode |  |  | string | 是 | 方案交通方式，固定值：“DRIVING” |
|  |  | tags |  |  | array | 否 | 方案标签，表明方案特色，详细说明见下文<br>示例：tags:[“LEAST_LIGHT”] |
|  |  | distance |  |  | number | 是 | 方案总距离，单位：米 |
|  |  | duration |  |  | number | 是 | 方案估算时间（结合路况），单位：分钟 |
|  |  | traffic_light_count |  |  | number | 是 | 方案途经红绿灯个数 |
|  |  | toll |  |  | number | 是 | 高速过路费，单位：元 |
|  |  | restriction |  |  | object | 否 | 限行信息 |
|  |  |  | status |  | number | 是 | 限行状态码：<br>0 途经没有限行城市，或路线方案未涉及限行区域<br>1 途经包含有限行的城市<br>3 [设置车牌] 已避让限行<br>4 [设置车牌] 无法避开限行区域（本方案包含限行路段） |
|  |  | polyline |  |  | array | 是 | 方案路线坐标点串（该点串经过压缩，解压请参考：[polyline 坐标解压](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute#8)） |
|  |  | waypoints |  |  | array | 否 | 途经点，（输入waypoints时才会有此结点返回）<br>当waypoint_order=0时，此列表与入参的waypoints顺序一致<br>当waypoint_order=1时，会以最优（路线最短）路线对入参的waypoints进行排序，再进行算路 |
|  |  |  | title |  | string | 否 | 途经点路名 |
|  |  |  | location |  | object | 否 | 途经点坐标 |
|  |  |  |  | lat | number | 否 | 纬度 |
|  |  |  |  | lng | number | 否 | 经度 |
|  |  |  | polyline_idx |  | number | 否 | 该途经点在polyline中的索引位置（数组下标位置） |
|  |  |  | duration |  | number | 否 | 预估到达耗时，单位：分钟 |
|  |  |  | distance |  | number | 否 | 起点到该途经点的距离，单位：米 |
|  |  |  | input_order_idx |  | number | 否 | 当waypoint_order=1返回，该值对应途经点输入时的第几个途径点，0则表示该途经点为输入途经点参数时的第1个途经点，以此类推 |
|  |  | taxi_fare |  |  | object | 否 | 预估打车费 |
|  |  |  | fare |  | number | 否 | 预估打车费用，单位：元 |
|  |  | cities |  |  | array | 否 | 路线途经行政区划（按途经顺序排序），数组中每个对象为一个区划 |
|  |  |  | adcode |  | number | 否 | 途经行政区划的代码，代码对应的省市 区可参考[行政区划接口](https://lbs.qq.com/service/webService/webServiceGuide/webServiceDistrict) |
|  |  | steps |  |  | array | 是 | 路线步骤 |
|  |  |  | instruction |  | string | 是 | 阶段路线描述 |
|  |  |  | polyline_idx |  | array | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name |  | string | 否 | 阶段路线路名 |
|  |  |  | dir_desc |  | string | 否 | 阶段路线方向 |
|  |  |  | distance |  | number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc |  | string | 否 | 阶段路线末尾动作：如：左转调头 |
|  |  |  | accessorial_desc |  | string | 否 | 末尾辅助动作：如：到达终点 |
|  |  | speed |  |  | array | 否 | 路况信息，只有设置get_speed=1才会返回 |
|  |  |  | polyline_idx |  | array | 否 | 阶段路线坐标点串，在路线坐标点串的位置 |
|  |  |  | distance |  | number | 否 | 路段距离，单位：米 |
|  |  |  | speed |  | number | 否 | 路段预估行驶速度，单位：千米/时 |
|  |  |  | level |  | number | 否 | 路况类型：<br>0:畅通 1:缓行 2:拥堵 3:无路况(大概率畅通) 4:严重拥堵 |

**阶段路线末尾动作（act_desc）列表**

- 左转
- 右转
- 偏左转
- 偏右转
- 左后转
- 右后转
- 左转掉头
- 直行
- 靠左
- 靠右
- 进入环岛
- 空

**阶段路线方向（dir_desc）列表**

- 东
- 东北
- 北
- 西北
- 西
- 西南
- 南
- 东南
- “” 空（为空时，代表导航段有转弯且方向发生变化）

**末尾辅助动作（accessorial_desc）列表**

|  |  |  |  |
| --- | --- | --- | --- |
| 进入主路 <br>进入辅路<br>出主路<br>进高速<br>进入匝道<br>进入隧道<br>进入中间岔道<br>进入右岔路<br>进入左岔路<br>进入右转专用道<br>进入左转专用道<br>进入服务区<br>进入调头车道<br>不要进入收费站<br>进入内部路<br>不要进入内部路<br>不要进入隧道<br>不要进入匝道<br>驶出高速<br>驶出当前高速\ | 到达出口<br>到达收费站<br>到达途经地<br>到达目的地<br>到达目的地(在道路左侧) <br>到达目的地(在道路右侧) <br>到达入口<br>复杂路口右1<br>复杂路口右2<br>复杂路口右3<br>复杂路口右4<br>复杂路口右5<br>复杂路口左1<br>复杂路口左2<br>复杂路口左3<br>复杂路口左4<br>复杂路口左5<br><br><br>\ | 走第1个出口<br>走第2个出口<br>走第3个出口<br>走第4个出口<br>走第5个出口<br>走第6个出口<br>走第7个出口<br>到达途经点，走第1出口 <br>到达途经点，走第2出口<br>到达途经点，走第3出口 <br>到达途经点，走第4出口<br>到达途经点，走第5出口<br>到达途经点，走第6出口<br>到达途经点，走第7出口<br>到达途经点或目的地<br>注意不是右转<br>注意不是右后转<br>注意不是左转<br>注意不是左后转<br>\ | 上高架<br>不要上高架<br>下高架<br>不要下高架<br>上坡<br>下坡<br>不要上坡<br>不要下坡<br>上桥<br>下桥<br>不要上桥<br>不要下桥<br>走桥下<br>走小路<br>走河边<br>过天桥<br>过高架<br>不要走桥下<br>不要逆行<br>\ |

**路线标签说明（result.routes[].tags[]）：**

v1版本签：

- “EXPERIENCE” 经验路线
- “RECOMMEND” 推荐路线
- “LEAST_LIGHT” 红绿灯少
- “LEAST_TIME” 时间最短
- “LEAST_DISTANCE” 距离最短

V2版标签（v2.0.4a新增）：
采用中文标签的方式，类型更为丰富，另外增了多方案横向对比得出的相对化标签（如距离长），列表如下：

- “大众常走”
- “避堵路线”
- “经验路线”
- “经验避堵”
- “全程畅通”
- “时间短”，“时间长”
- “距离短”，“距离长”
- “红绿灯少”，“红绿灯多”
- “拥堵少”，“拥堵多”
- “免费”，“收费”
- “收费少”，“收费多”
- “大路多”，“小路多”
- “无高速”，“走高速”
- “高速多”，“高速少”
- “拐弯少”，“拐弯多”

其它路线解释性标签：

- “FERRY” 路线中包含轮渡
- “NARROW” 包含小路

**示例：**

```javascript
{
    "status":0,                                             //状态码
    "message":"query ok",                                   //状态说明
    "result":{                                              //搜索结果
        "routes":[{                                                        //路线方案
            "mode":"DRIVING",                               //出行方式
            "distance":263178,                              //总距离（单位：米）
            "duration":277,                                 //估算时间（含路况，单位：分钟）
            "restriction":{"status":0},     //限行信息（本例为：路线方案未涉及限行区域）
            "polyline":[39.91522,116.403857,-20,-697,0,0,-40,170,0,0,-6162,305,... ...],
            //途经点，顺序与输入waypoints一致，输入此参数时，才会有此结点返回
           "waypoints":[
               {
            "id": "",
            "title": "",
            "location": {
              "lat": 39.942513,
              "lng": 116.351813
            },
            "polyline_idx": 382,
            "distance": 9395,
            "duration": 40,
            "input_order_idx": 0 //，当waypoint_order=1时返回该字段，0则表示该途经点为输入途经点参数时的第1个途经点
          },
          {
            "id": "",
            "title": "",
            "location": {
              "lat": 39.906198,
              "lng": 116.355882
            },
            "polyline_idx": 588,
            "distance": 16519,
            "duration": 63,
            "input_order_idx": 2//当waypoint_order=1时返回该字段，2则表示该途经点为输入途经点参数时的第3个途经点
          }
            ],
            //具体方案
            "steps":[{                                            //第一阶段路线
                "instruction":"沿东华门大街向西行驶74米,左转注意不是左后转",      //路线描述
                "polyline_idx":[0,7],                             //该阶段路线在【路线坐标点串】数组中的下标0-7
                "road_name":"东华门大街",                          //路线路名
                "dir_desc":"西",                                  //路线方向
                "distance":74,                                    //路线距离（米）
                "duration":1,                                     //方案估算时间（含路况）
                "act_desc":"左转",                                //路线末尾动作（非必有）
                "accessorial_desc":"注意不是左后转"
            },
            {   //第二阶段路线
                "instruction":"沿南池子大街向南行驶809米,右转",
                "polyline_idx":[8,15],
                "road_name":"南池子大街",
                "dir_desc":"南",
                "distance":809,
                "duration":1,
                "act_desc":"右转",
                "accessorial_desc":""
            },
 
            ... ...
 
            {   //最终阶段路线
                "instruction":"行驶425米,",
                "polyline_idx":[2020,2027],
                "road_name":"",
                "dir_desc":"",
                "distance":425,
                "act_desc":"",
                "accessorial_desc":""
            }],
            "tags":[
                 "RECOMMEND"
            ],
            "taxi_fare":{
                 "fare":898
            }
        }]
    }
}
```

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/direction/v1/driving?from=39.915285,116.403857&to=39.915285,116.803857&waypoints=39.111,116.112;39.112,116.113&output=json&callback=cb&key=请在此输入您的key)

### 20.3 2）步行（walking）路线规划

![](http://p.qpic.cn/lbsconsole/0/192cc82c453137a7c7f71e7b20bf76ba/0)

请求URL示例：

> [https://apis.map.qq.com/ws/direction/v1/walking/?from=39.984042,116.307535&to=39.976249,116.316569&key=[你的key]](https://apis.map.qq.com/ws/direction/v1/walking/?from=39.984042,116.307535&to=39.976249,116.316569&key=%5B%E4%BD%A0%E7%9A%84key%5D)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceRoute#3)

**参数说明：**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| from | 是 | 起点位置坐标<br>格式：纬度在前，经度在后，半角逗号分隔。<br>注：系统将吸附就近道路作为起点，最大20公里内若无道路，则会算路失败 | from=39.915285,116.403857 |
| from_poi | 否 | 起点POI ID，传入后会用poi引导点进行算路，优先级高于from（坐标） | from_poi=4077524088693206111 |
| to | 是 | 终点位置坐标，格式：lat,lng <br>注：直线距离过长或过短会算路失败，最短距离不小于10米，最长距离不超过300公里 | to=39.915285,116.803857 |
| to_poi | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 | to_poi=5371594408805356897 |
| callback | 否 | 回调函数 | callback=cb |
| output | 否 | 返回值类型：json、jsonp | output=json |

**响应结果**

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 状态说明 |
| result |  |  |  | object | 是 | 搜索结果 |
|  | routes |  |  | array | 是 | 路线方案 |
|  |  | mode |  | string | 是 | 方案交通方式，固定值：“WALKING” |
|  |  | distance |  | number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | number | 是 | 方案估算时间，单位：分钟 |
|  |  | direction |  | string | 是 | 方案整体方向 |
|  |  | polyline |  | array | 是 | 方案路线坐标点串（该点串经过压缩，解压请参考：[polyline 坐标解压](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute#8)） |
|  |  | steps |  | array | 是 | 路线步骤 |
|  |  |  | instruction | string | 是 | 阶段路线描述 |
|  |  |  | polyline_idx | array | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name | string | 否 | 阶段路线路名 |
|  |  |  | dir_desc | string | 否 | 阶段路线方向 |
|  |  |  | distance | number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc | string | 否 | 阶段路线末尾动作 |
|  |  |  | type | number | 是 | 阶段路线的步行设施类型（type），包含：<br>0普通道路，1过街天桥，2地下通道，3人行横道 |
|  |  |  | road_class | number | 否 | 道路类型，详见道路类型列表 |

**阶段路线末尾动作（act_desc）列表**

- 左转
- 右转
- 偏左转
- 偏右转
- 左后转
- 右后转
- 左转掉头
- 直行
- 空

**阶段路线方向（dir_desc）列表**

- 东
- 东北
- 北
- 西北
- 西
- 西南
- 南
- 东南
- “” 空（为空时，代表导航段有转弯且方向发生变化）

**道路类型（road_class）列表**

- 0 高速
- 1 城市快速路
- 2 国道
- 3 省道
- 4 县道
- 6 乡镇村道
- 8 其他道路
- 10 轮渡
- 21 人行横道
- 22 过街天桥
- 23 地下通道
- 24 步行立体连接路
- 25 地铁通道线
- 27 穿过建筑物通道线
- 28 空中通道
- 29 扶梯
- 30 直梯
- 31 索道
- 32 观光车路线
- 33 游船路线
- 34 滑道
- 100 其他

**响应结果示例**

```javascript
{
    "status":0,                                                     //状态码
    "message":"query ok",                                           //状态说明
    "result":{                                                      //搜索结果
                "routes":[{                                         //路线方案，目前只提供一种
                    "mode":"WALKING",                               //出行方式
                    "distance":38385,                               //方案总距离（单位：米）
                    "duration":581,                                 //方案估算时间（含路况，单位：分钟）
                    "direction":"东",                               //方案整体方向
                    "polyline":[39.915219, 116.403857,0,12,40,1180,40,1520,0,80,... ...],//路线坐标点串
                    "steps":[
                        {                                           //第一阶段路线,起始位置，该阶段路线描述
                            "instruction":"从起点朝东,沿东华门大街步行239米,直行进入东安门大街",
                            "polyline_idx":[0,9],                   //路线在【路线坐标点串】数组中的下标0-9
                            "road_name":"东华门大街",               //道路名称(非必有)
                            "dir_desc":"东",                        //路线方向
                            "distance":239,                         //路线距离（单位：米）
                            "act_desc":"直行"                       //路线末尾动作（非必有）
                        },
 
                        ... ...
 
                        {                                           //最终阶段路线
                            "instruction":"步行255米,到达终点",
                            "polyline_idx":[1556,1567],
                            "road_name":"",
                            "dir_desc":"东",
                            "distance":255,
                            "act_desc":""
                        }]
                    }]
            }
}
```

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/direction/v1/walking?from=39.984042,116.307535&to=39.976249,116.316569&key=请在此输入您的key)

### 20.4 3）骑行（bicycling）路线规划

![](http://p.qpic.cn/lbsconsole/0/cfaf62103385dba23744eca67d7cec42/0)

请求URL示例：

> [https://apis.map.qq.com/ws/direction/v1/bicycling/?from=39.984042,116.307535&to=39.980869,116.325238&key=[你的key]](https://apis.map.qq.com/ws/direction/v1/bicycling/?from=39.984042,116.307535&to=39.980869,116.325238&key=%5B%E4%BD%A0%E7%9A%84key%5D)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceRoute#4)

**参数说明：**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| from | 是 | 起点位置坐标<br>格式：纬度在前，经度在后，半角逗号分隔。<br>注：系统将吸附就近道路作为起点，最大20公里内若无道路，则会算路失败 | from=39.915285,116.403857 |
| from_poi | 否 | 起点POI ID，传入后会用poi引导点进行算路，优先级高于from（坐标） | from_poi=4077524088693206111 |
| to | 是 | 终点位置坐标，格式：lat,lng <br>注：直线距离过长或过短会算路失败，最短距离不小于10米，最长距离不超过500公里 | to=39.915285,116.803857 |
| to_poi | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 | to_poi=5371594408805356897 |
| added_fields | 否 | 返回指定可选字段，支持：<br>ferry_count 路线中包乘坐含轮渡的次数 | added_fields=ferry_count |
| callback | 否 | 回调函数 | callback=cb |
| output | 否 | 返回值类型：json、jsonp | output=json |

**响应结果**

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 状态说明 |
| result |  |  |  | object | 是 | 搜索结果 |
|  | routes |  |  | array | 是 | 路线方案 |
|  |  | mode |  | string | 是 | 方案交通方式，固定值：“BICYCLING” |
|  |  | distance |  | number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | number | 是 | 方案估算时间，单位：分钟 |
|  |  | direction |  | string | 是 | 方案整体方向 |
|  |  | polyline |  | array | 是 | 方案路线坐标点串（该点串经过压缩，解压请参考：[polyline 坐标解压](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute#8)） |
|  |  | steps |  | array | 是 | 路线步骤 |
|  |  |  | instruction | string | 是 | 阶段路线描述 |
|  |  |  | polyline_idx | array | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name | string | 否 | 阶段路线路名 |
|  |  |  | dir_desc | string | 否 | 阶段路线方向 |
|  |  |  | distance | number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc | string | 否 | 阶段路线末尾动作 |
|  |  |  | road_class | number | 否 | 道路类型，详见道路类型列表 |
|  |  | ferry_count |  | number | 否 | 路线途经乘坐轮渡的次数（>=1时代表路线中包含轮渡）<br>注：本参数通过added_fields=ferry_count控制返回 |

**阶段路线末尾动作（act_desc）列表**

- 左转
- 右转
- 偏左转
- 偏右转
- 左后转
- 右后转
- 左转掉头
- 直行
- 空

**阶段路线方向（dir_desc）列表**

- 东
- 东北
- 北
- 西北
- 西
- 西南
- 南
- 东南
- “” 空（为空时，代表导航段有转弯且方向发生变化）

**道路类型（road_class）列表**

- 0 高速
- 1 城市快速路
- 2 国道
- 3 省道
- 4 县道
- 6 乡镇村道
- 8 其他道路
- 10 轮渡
- 21 人行横道
- 22 过街天桥
- 23 地下通道
- 24 步行立体连接路
- 25 地铁通道线
- 27 穿过建筑物通道线
- 28 空中通道
- 29 扶梯
- 30 直梯
- 31 索道
- 32 观光车路线
- 33 游船路线
- 34 滑道
- 100 其他

**响应结果示例**

```javascript
{
    "status":0,                                                     //状态码
    "message":"query ok",                                           //状态说明
    "result":{                                                      //搜索结果
                "routes":[{                                         //路线方案，目前只提供一种
                    "mode":"BICYCLING",                               //出行方式
                    "distance":1861,                               //方案总距离（单位：米）
                    "duration":9,                                 //方案估算时间（含路况，单位：分钟）
                    "direction":"西",                               //方案整体方向
                    "polyline":[39.98409,116.30804,0,60,0,0,-540,-10.....],//路线坐标点串
                    "steps":[
                        {                                           //第一阶段路线,起始位置，该阶段路线描述
                            "instruction":"从起点朝北,行进7米,右后转进入彩和坊路",
                            "polyline_idx":[0,3],                   //路线在【路线坐标点串】数组中的下标0-9
                            "road_name":"",               //道路名称(非必有)
                            "dir_desc":"北",                        //路线方向
                            "distance":7,                         //路线距离（单位：米）
                            "act_desc":"右后转"                       //路线末尾动作（非必有）
                        },
 
                        ... ...
 
                        {                                           //最终阶段路线
                            "instruction":"沿中关村南路行进29米,到达终点",
                            "polyline_idx":[248,251],
                            "road_name":"中关村南路",
                            "dir_desc":"东",
                            "distance":29,
                            "act_desc":""
                        }]
                    }]
            }
}
```

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/direction/v1/bicycling?from=39.984042,116.307535&to=39.980869,116.325238&key=请在此输入您的key)

### 20.5 4）电动车（ebicycling）路线规划

本功提供针对电动自行车的路线规划能力，服务充分考虑电动自行可通行的设施、道路，确保路线的合理性。
#### 请求URL

> [https://apis.map.qq.com/ws/direction/v1/ebicycling/?from=23.020685,113.489096&to=23.019998,113.489190&key=[你的key]](https://apis.map.qq.com/ws/direction/v1/ebicycling/?from=23.020685,113.489096&to=23.019998,113.489190&key=%5B%E4%BD%A0%E7%9A%84key%5D)

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| from | 是 | 起点位置坐标<br>格式：纬度在前，经度在后，半角逗号分隔。<br>注：系统将吸附就近道路作为起点，最大20公里内若无道路，则会算路失败 | from=39.915285,116.403857 |
| from_poi | 否 | 起点POI ID，传入后会用poi引导点进行算路，优先级高于from（坐标） | from_poi=4077524088693206111 |
| to | 是 | 终点位置坐标，格式：lat,lng | to=39.915285,116.803857 |
| to_poi | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 | to_poi=5371594408805356897 |
| added_fields | 否 | 返回指定可选字段，支持：<br>ferry_count 路线中包乘坐含轮渡的次数 | added_fields=ferry_count |
| callback | 否 | 回调函数 | callback=cb |
| output | 否 | 返回值类型：json、jsonp | output=json |

#### 响应结果

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 状态说明 |
| result |  |  |  | object | 是 | 搜索结果 |
|  | routes |  |  | array | 是 | 路线方案 |
|  |  | mode |  | string | 是 | 方案交通方式，固定值：“EBICYCLING” |
|  |  | distance |  | number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | number | 是 | 方案估算时间，单位：分钟 |
|  |  | direction |  | string | 是 | 方案整体方向 |
|  |  | polyline |  | array | 是 | 方案路线坐标点串（该点串经过压缩，解压请参考：[polyline 坐标解压](https://lbs.qq.com/service/webService/webServiceGuide/webServiceRoute#8)） |
|  |  | steps |  | array | 是 | 路线步骤 |
|  |  |  | instruction | string | 是 | 阶段路线描述 |
|  |  |  | polyline_idx | array | 是 | 阶段路线坐标点串在方案路线坐标点串的位置 |
|  |  |  | road_name | string | 否 | 阶段路线路名 |
|  |  |  | dir_desc | string | 否 | 阶段路线方向 |
|  |  |  | distance | number | 是 | 阶段路线距离，单位：米 |
|  |  |  | act_desc | string | 否 | 阶段路线末尾动作 |
|  |  |  | road_class | number | 否 | 道路类型，详见道路类型列表 |
|  |  | ferry_count |  | number | 否 | 路线途经乘坐轮渡的次数（>=1时代表路线中包含轮渡）<br>注：本参数通过added_fields=ferry_count控制返回 |

**阶段路线末尾动作（act_desc）列表**

- 左转
- 右转
- 偏左转
- 偏右转
- 左后转
- 右后转
- 左转掉头
- 直行
- 空

**阶段路线方向（dir_desc）列表**

- 东
- 东北
- 北
- 西北
- 西
- 西南
- 南
- 东南
- “” 空（为空时，代表导航段有转弯且方向发生变化）

**道路类型（road_class）列表**

- 0 高速
- 1 城市快速路
- 2 国道
- 3 省道
- 4 县道
- 6 乡镇村道
- 8 其他道路
- 10 轮渡
- 21 人行横道
- 22 过街天桥
- 23 地下通道
- 24 步行立体连接路
- 25 地铁通道线
- 27 穿过建筑物通道线
- 28 空中通道
- 29 扶梯
- 30 直梯
- 31 索道
- 32 观光车路线
- 33 游船路线
- 34 滑道
- 100 其他

#### 响应结果示例

```json
{
    "status": 0,
    "message": "query ok",
    "result": {
        "routes": [
            {
                "mode": "EBICYCLING",
                "distance": 26,
                "duration": 0,
                "direction": "南",
                "polyline": [
                    23.020059,
                    113.489437,
                    -101,
                    -219,
                    0,
                    0,
                    -4,
                    -11
                ],
                "steps": [
                    {
                        "instruction": "从起点朝西南,行进26米,到达终点",
                        "polyline_idx": [
                            0,
                            7
                        ],
                        "road_name": "",
                        "dir_desc": "西南",
                        "distance": 26,
                        "act_desc": ""
                    }
                ]
            }
        ]
    }
}
```

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/direction/v1/ebicycling?from=23.020685,113.489096&to=23.019998,113.489190&key=请在此输入您的key)

### 20.6 5）公交（transit）路线规划

![](http://p.qpic.cn/lbsconsole/0/31f4eb04f2e44fa4e1899989d8e95cf2/0)

基于公共汽车、地铁、火车等公共交通工具，计算起到终点的路线换乘方案，同时提供少换乘、少步行等偏好设置，支持一次返回多条方案以供用户选择。
#### 请求URL

> [https://apis.map.qq.com/ws/direction/v1/transit/?from=39.915285,116.403857&to=39.915285,116.603857&key=[你的key]](https://apis.map.qq.com/ws/direction/v1/transit/?from=39.915285,116.403857&to=39.915285,116.603857&key=%5B%E4%BD%A0%E7%9A%84key%5D)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/webServiceRoute#5)

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| from | 是 | 起点位置坐标，格式为纬度在前，经度在后，用半角逗号分隔 | from=39.915285,116.403857 |
| from_poi | 否 | 起点POI ID，该参数优先级高于from（坐标） | from_poi=4077524088693206111 |
| to | 是 | 终点位置坐标，格式为纬度在前，经度在后，用半角逗号分隔 | to=39.915285,116.803857 |
| to_poi | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 | to_poi=5371594408805356897 |
| departure_time | 否 | 出发时间，用于过滤掉非运营时段的线路，<br>格式为Unix时间戳，默认使用当前时间 | departure_time=1509357129 |
| policy | 否 | 路线计算偏好 | 1) 排序策略，以下四选一：<br>policy=LEAST_TIME：时间短（默认）<br>policy=LEAST_TRANSFER：少换乘<br>policy=LEAST_WALKING：少步行<br>policy=RECOMMEND：推荐策略，结合步行、换乘、耗时等多方面综合排序结果（与腾讯地图APP默认策略一致）<br>2) 额外限制条件<br>NO_SUBWAY：不坐地铁<br>ONLY_SUBWAY：只坐地铁<br>SUBWAY_FIRST：地铁优先<br>3) 排序策略与额外条件可同时使用，如：<br>policy=LEAST_TRANSFER,NO_SUBWAY |
| added_fields | 否 | 附加字段：<br>line_color，地铁路线颜色 | added_fields=line_color |
| price_unit | 否 | 控制方案价格返回单位，取值： <br>0 [默认] 跨城场景下，价格单位会受火车（RAIL）方案影响而不统一，详见响应结果 <br>1 所有价格单位统一为“分” | price_unit=1 |
| driving_estimate | 否 | 控制长距离步行方案是否返回驾车预估时间和距离，取值：<br>0[默认] 不返回 <br>1 返回 <br>注：开启后，步行方案会新增字段：is_driving_estimate，表示当前方案结果是否为驾车结果 | driving_estimate=1 |
| callback | 否 | 回调函数 | callback=cb |
| output | 否 | 返回值类型：json、jsonp | output=json |

#### 响应结果

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 状态说明 |
| result |  |  |  | object | 是 | 计算结果 |
|  | routes |  |  | array | 是 | 路线方案 |
|  |  | distance |  | number | 是 | 方案整体距离，单位：米 |
|  |  | duration |  | number | 是 | 方案估算时间，单位：分钟 |
|  |  | price |  | number | 是 | 方案总价格 <br>注意：如果当前方案中存在火车（RAIL）方案，价格单位为“元”，如果无火车方案，价格单位为“分” <br>可设置入参price_unit=1，统一价格单位为“分” |
|  |  | bounds |  | number | 是 | 整体路线的外接矩形范围，可在地图显示时使用，<br>通过矩形西南+东北两个端点坐标定义而面，示例：<br>“39.901405,116.334023,39.940289,116.451720” |
|  |  | steps |  | array | 是 | 一条完整公交路线可能会包含多种公共交通工具，各交通工具的换乘由步行路线串联起来，形成这样的结构（即 steps数组的结构）：<br>[步行 , 公交 , 步行 , 公交 , 步行(到终点)] |
|  |  |  | mode | string | 是 | 本段交通方式，取值：<br>WALKING：步行<br>TRANSIT：公共交通工具<br>不同的方式，返回不同的数据结构，须根据该参数值来判断以哪种结构进行解析，各类具体定义见下文 |
|  |  |  | 其它字段 | - - | 是 | 随mode不同有不同字段返回，见下文 |

##### 响应结果 - 交通方式 - 步行

本段为步行方式的对象结构，对应result.steps[]数组下的子对象（“mode”:“WALKING”）

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| mode |  |  |  | string | 是 | 交通方式，固定值：“WALKING”，通过本参数判断数据结构类型 |
| distance |  |  |  | number | 是 | 本段step距离，单位：米 |
| duration |  |  |  | number | 是 | 估算时间，单位：分钟 |
| direction |  |  |  | string | 是 | 方案整体方向描述，如：“南” |
| polyline |  |  |  | array | 是 | 路线坐标点串，可用于在地图中绘制路线<br>（坐标串经过压缩，解压与使用，请参考下文） |
| steps |  |  |  | array | 否 | 分路段诱导信息 |
|  | routes |  |  | array | 是 | 路线方案 |
|  | instruction |  |  | string | 是 | 诱导描述，如 “沿东华门大街向西行驶74米” |
|  | polyline_idx |  |  | array | 是 | 本路段点串在polyline中的数组下标位置，格式：<br>“polyline_idx”:[起始下标位置，结束下标位置] <br>详细使用见下文《polyline_idx说明》 |
|  | road_name |  |  | string | 否 | 本段路名 |
|  | dir_desc |  |  | string | 否 | 本段主要方向描述 |
|  | distance |  |  | number | 是 | 本段路线距离，单位：米 |
|  | act_desc |  |  | string | 否 | 本段末尾动作：如：左转调头 |
| is_driving_estimate |  |  |  | number | 否 | 当前方案的估算时间和距离是否为驾车算路结果，取值：<br>0 非驾车结果 <br>1 驾车算路结果 <br>注意：仅设置driving_estimate=1时，才返回此字段 |

##### 响应结果 - 交通方式 - 公共交通（TRANSIT）

本段为公共交通方式的对象结构，对应result.steps[]数组下的子对象（“mode”:“TRANSIT”）
##### 1. 交通工具 - 公共汽车（“vehicle”：“BUS”）：

本段为公共交通的子对象，vehicle属性值为"BUS"

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| mode |  |  |  | string | 是 | 交通方式，固定值：“TRANSIT”，通过本参数判断数据结构类型 |
| lines |  |  |  | array | 否 | lines线路信息，因为起点到终点，可能存在多条线路可选，所以lines为数组，<br>而多条线路经过站点相同，所以数组第一会给出较完整信息，其它项则只返回路线名称等简要信息。 |
|  | vehicle |  |  | string | 是 | 交通工具：公交车（BUS） |
|  | id |  |  | string | 是 | 线路唯一标识 |
|  | title |  |  | string | 是 | 线路名称 |
|  | station_count |  |  | number | 是 | 经停站数 |
|  | running_status |  |  | number | 是 | 线路运营状态，取值范围：<br>300：正常<br>301：可能错过末班车<br>302：首班车还未发出<br>303：停运 |
|  | price |  |  | number | 否 | 预估费用，单位：分，返回-1时为缺少票价信息 |
|  | distance |  |  | number | 是 | 路线距离，单位：米 |
|  | duration |  |  | number | 是 | 路线估算时间，单位：分钟 |
|  | polyline |  |  | array | 是 | 线路坐标点串，可用于在地图中绘制路线<br>（坐标串经过压缩，解压与使用，请参考下文） |
|  | destination |  |  | object | 是 | 线路终点站，用于指示乘坐方向（环线则为下一站） |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 终点站名 |
|  | start_time |  |  | string | 否 | 首班车时间 |
|  | end_time |  |  | string | 否 | 末班车时间 |
|  | geton |  |  | object | 是 | 上车站 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  | getoff |  |  | object | 是 | 下车站 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  | stations |  |  | object array | 是 | 经停站列表 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |

##### 2. 交通工具 - 地铁（“vehicle”：“SUBWAY”）：

本段为公共交通的子对象，vehicle属性值为"SUBWAY"

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| mode |  |  |  | string | 是 | 交通方式，固定值：“TRANSIT”，通过本参数判断数据结构类型 |
| lines |  |  |  | array | 否 | lines线路信息，因为起点到终点，可能存在多条线路可选，所以lines为数组，<br>而多条线路经过站点相同，所以数组第一会给出较完整信息，其它项则只返回路线名称等简要信息。 |
|  | vehicle |  |  | string | 是 | 交通工具：公交车（BUS） |
|  | id |  |  | string | 是 | 线路唯一标识 |
|  | title |  |  | string | 是 | 线路名称 |
|  | station_count |  |  | number | 是 | 经停站数 |
|  | running_status |  |  | number | 是 | 线路运营状态，取值范围：<br>300：正常<br>301：可能错过末班车<br>302：首班车还未发出<br>303：停运 |
|  | price |  |  | number | 否 | 预估费用，单位：分，返回-1时为缺少票价信息 |
|  | distance |  |  | number | 是 | 路线距离，单位：米 |
|  | duration |  |  | number | 是 | 路线估算时间，单位：分钟 |
|  | polyline |  |  | array | 是 | 线路坐标点串，可用于在地图中绘制路线<br>（坐标串经过压缩，解压与使用，请参考下文） |
|  | destination |  |  | object | 是 | 终点站，用于表明乘坐方向，环线线路为下一站 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 终点站名 |
|  | start_time |  |  | string | 否 | 首班车时间 |
|  | end_time |  |  | string | 否 | 末班车时间 |
|  | geton |  |  | object | 是 | 上车站 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  |  | exit |  | object | 否 | 出入口 |
|  |  |  | id | string | 否 | 唯一标识 |
|  |  |  | title | string | 否 | 出入口名称 |
|  | getoff |  |  | object | 是 | 下车站 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  |  | exit |  | object | 否 | 出入口 |
|  |  |  | id | string | 否 | 唯一标识 |
|  |  |  | title | string | 否 | 出入口名称 |
|  | stations |  |  | object array | 是 | 途经站列表 |
|  |  | id |  | string | 是 | 站点唯一标识 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  | line_color |  |  | string | 否 | 地铁路线颜色，设置added_fields=line_color时返回，如："#0060A4" |

##### 3. 交通工具 - 火车（“vehicle”：“RAIL”）：

本段为公共交通的子对象，vehicle属性值为"RAIL"

| 参数 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| mode |  |  |  | string | 是 | 交通方式，固定值：“TRANSIT”，通过本参数判断数据结构类型 |
| lines |  |  |  | array | 否 | lines线路信息，因为起点到终点，可能存在多条线路可选，所以lines为数组，<br>而多条线路经过站点相同，所以数组第一会给出较完整信息，其它项则只返回路线名称等简要信息。 |
|  | vehicle |  |  | string | 是 | 交通工具：铁路（RAIL） |
|  | title |  |  | string | 是 | 车次名称 |
|  | station_count |  |  | number | 是 | 经停站数 |
|  | running_status |  |  | number | 是 | 线路运营状态，取值范围：<br>300：正常<br>301：可能错过末班车<br>302：首班车还未发出<br>303：停运 |
|  | price |  |  | number | 否 | 票价，单价：元，返回-1时代表无票价信息 <br>注意：设置price_unit=1时，单价为“分” |
|  | distance |  |  | number | 是 | 距离，单位：米 |
|  | duration |  |  | number | 是 | 估算时间，单位：分钟 |
|  | departure_time |  |  | string | 否 | 发车时间 |
|  | arrival_time |  |  | string | 否 | 到达时间 |
|  | days_count |  |  | number | 否 | 耗时天数，1为当天到达，2为隔天到达，以此类推 |
|  | polyline |  |  | array | 是 | 线路坐标点串，可用于在地图中绘制路线<br>注：火车路线仅返回途经车站的坐标，并非完整铁路线坐标<br>（坐标串经过压缩，解压与使用，请参考下文） |
|  | destination |  |  | object | 是 | 目的地站点 |
|  |  | id |  | string | 是 | 站点唯一标识，目前火车站点始终为"0" |
|  |  | title |  | string | 是 | 站名 |
|  | geton |  |  | object | 是 | 上车站 |
|  |  | id |  | string | 是 | 站点唯一标识，目前火车站点始终为"0" |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  | getoff |  |  | object | 是 | 下车站 |
|  |  | id |  | string | 是 | 站点唯一标识，目前火车站点始终为"0" |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |
|  | stations |  |  | object array | 是 | 途经站列表 |
|  |  | title |  | string | 是 | 站点名称 |
|  |  | location |  | object | 是 | 站点经纬度坐标 |
|  |  |  | lat | number | 是 | 纬度 |
|  |  |  | lng | number | 是 | 经度 |

前往示例中心 在线体验 ➤

### 20.7 6）新能源汽车（edriving）路线规划

电动汽车/新能源汽车接续算路，支持根据车辆的能耗模型，计算路线时可根据电量情况自动计算途中充电站，确保可达。
![](https://p.qpic.cn/lbsconsole/0/d4e11801abd8a1086dee24d46ee75898/0)
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。\

### 20.8 polyline 坐标解压

polyline为数值型一维数组，格式为： 
[坐标1纬度 , 坐标1经度 , 坐标2纬度 , 坐标2经度 , 坐标3纬度 , 坐标3经度…]， 
第一个坐标为原始未被压缩过的，之后的使用前向差分进行压缩，解压方法如下：
```
var coors=[50.243916,127.496637,-345,-1828,19867,-26154];
for (var i = 2; i < coors.length ; i++)
{coors[i] = coors[i-2] + coors[i]/1000000}
```

### 20.9 polyline_idx说明

下图为polyline的数组结构，路线全程的坐标点串都在polyline中， "polyline_idx"表达的是路段点串在polyline中的数组下标位置（而非坐标个数位置）的开始到结束序号，举个例子，假设某路段(steps)在polyline中是第4到第6个坐标，则polyline_idx为 “polyline_idx”:[6,11]

![](http://p.qpic.cn/lbsconsole/0/f0595563c7fc14b40f7e3cf2c5d6dfcf/0)

### 20.10 注意事项

起点、终点、途经点若不在道路上，会自动吸附到附近的道路上：

![](http://p.qpic.cn/lbsconsole/0/b22267086a40518c79190686f4519264/0)|

## 21. 未来驾车ETA

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/route/future_eta
> 分组：路线服务

### 21.1 概述

批量计算未来驾车用时，各个时间点路线的用时。
注：本接搭配[驾车路线规划](https://lbs.qq.com/service/webService/webServiceGuide/route/webServiceRoute#2)使用，需要先计算驾车路线，再通过本接口，计算该路线不同时段的预估到达时间
![](https://p.qpic.cn/lbsconsole/0/8eea4cfde8c01eb850a7d88277a616b6/0)
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。\

### 21.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/traffic_status/future_eta](https://apis.map.qq.com/ws/traffic_status/future_eta) \
> Method：GET

### 21.3 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| route_id | 是 | 指定要计算未来ETA的route_id（路线ID）<br>该值需要先调用[驾车路线规划](https://lbs.qq.com/service/webService/webServiceGuide/route/webServiceRoute#2)算API计算路线并获取route_id，需要在请求驾车路线规划时增加参数：&added_fields=route_id&is_cache=1获取route_id字段值，及缓存算路结果 |  |
| departure_times | 是 | 未来时间点<br>支持一次最多计算12个未来时间点的预计到达时间及路况信息，Unix时间戳，多个时间点之间用英文(半角)逗号分隔，建议各时间点间隔>=10分钟（间隔时间过短可能路况变化较小，达不到应用效果） | departure_times=1684910980,1684910996… |
| key | 是 | 开发key | key=OB4BZ-D4W3U-***** |
| callback | 否 | 回调函数 | callback=cb |
| output | 否 | 返回值类型：json、jsonp | output=json |

### 21.4 响应结果

| 名称 |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | string | 是 | 对status的描述 |
| result |  |  | object | 是 | 计算结果 |
|  | future_eta |  | array | 是 | 每一个数组元素 为 一个未来时间的路线预估耗时及路况信息（与输入顺序一致 |
|  |  | departure_time | number | 是 | 出发时间，时间戳，与输入对应 |
|  |  | duration | number | 是 | 预估到达时间 |

### 21.5 调用示例

> // GET请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/traffic_status/future_eta?route_id=5438924291813040682&departure_times=1684910980,1684910996&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/traffic_status/future_eta?route_id=5438924291813040682&departure_times=1684910980,1684910996&key=OB4BZ-D4W3U-*****)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/traffic_status/future_eta?route_id=5438924291813040682&departure_times=1684910980,1684910996&key=请在此输入您的key)

## 22. 批量距离计算

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/route/webServiceMatrix
> 分组：路线服务

### 22.1 概述

距离矩阵（DistanceMatrix），用于批量计算一组起终点的路面距离（或称导航距离），可应用于网约车派单、多目的地最优路径智能计算等场景中，支持驾车、步行、骑行多种交通方式以及直线距离计算，满足不同应用需要。

**本服务主要特点：**
1. 支持大批量和多种计算方式
a) 多起点*多目的地矩阵式计算，最高支持25x25矩阵（一次请求计算路面距离625对）
b) 一对多计算：支持1个起点到最多200个终点的批量计算
![](http://p.qpic.cn/lbsconsole/0/642b581e2e7e6456d630037608c6d214/0)

2. 支持驾车、骑行、步行多种交通方式
3. 支持返回实时ETA（驾车，结合路况的预估到达时间）
4. 支持跨城远距离计算
5. 耗时低，性能出色
**计量方式：**
本接口按距离的计算次数计量（非接口请求次数），分为：
1. 计算次数：接口每计算一对起终点距离，计为1次
2. 并发计算量：以秒为单位，一秒内计算1对起终点结果，并发计算量计1次
例如：一次接口请求计算10个起点到10个终点，计算次数为100次，假设相同调用参数同一秒内请求5次，并发计算量为100次*5次请求=500次/秒
**提示**：在控制台的“配额管理”和“调用统计”中，涉及本接口的调用量及并发量，均指 **计算次数** 和 **并发计算量**

**配额：** 申请企业认证后，您的账户配额会默认提升，您可以在控制台->配额管理->账户额度中进行额度分配

### 22.2 请求URL（GET请求）

请求URL

> URL：[https://apis.map.qq.com/ws/distance/v1/matrix](https://apis.map.qq.com/ws/distance/v1/matrix) \
> Method：GET
> \

### 22.3 请求参数（GET请求）

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| from | 是 | 起点坐标<br>**格式：** lat,lng,[header],[roadtype],[speed],[accuracy],[timestamp]｜lat,lng,[header],[roadtype],[speed],[accuracy],[timestamp]…<br>（经度与纬度用英文逗号分隔，坐标间用英文分号分隔）<br>[必填]lat 为纬度，lng 为经度<br>[选填] header 为车头方向（正北为0度，顺时针一周为360度）<br>**如下参数为前序点传参，仅在驾车(driving)模式下生效**<br>[选填] roadtype 为道路类型，取值：0 不考虑道路类型、1 在桥上、2 在桥下、3 在主路、4 在辅路、5 在对面、6 桥下主路、7 桥下辅路<br>[选填] speed 为速度，单位：千米/小时，无具体值时可传-1<br>[选填] accuracy 为GPS精度，单位：毫米，无具体值时可传0<br>[选填] timestamp 为时间戳，精确到秒，请传真实时间戳，否则前序点会不生效<br>**注意：**<br>1、 前序点之间使用“｜”分隔，前序点最多支持设置5个（包含起点），最后一个点会作为此次计算的起点<br>2、起点经纬度附近5公里内没有道路，会计算失败，返回“存在无法吸附的坐标点” <br>**个数限制：** 多对一计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个 | 例1：<br>from=39.071510,117.190091<br>例2：<br>from=39.071510,117.190091,270;39.108951,117.279396,180<br>例3:<br>from=39.829647,116.422462,-1,0,-1,0,1639108623\|39.830553,116.422924,-1,0,-1,0,1639108628\|39.831261,116.423289,-1,0,-1,0,1639108633 |
| to | 是 | 目的地，参数格式：lat,lng[,poi_id:POIID值];lat,lng[,poi_id:POIID值];…<br>各目的地之间用英文分号分隔，每个目的地的经纬度和poi_id用英文逗号分隔，poi_id可选<br>个数限制： 一对多计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个<br>注意： 终点经纬度附近5公里内没有道路，会计算失败，返回“存在无法吸附的坐标点” | 多个终点经纬度：<br>to=39.071510,117.190091;40.007632,116.389160<br>目的地包含poi id：<br>to=39.071510,117.190091;31.608471,120.736540,poi_id:9475739547571125600 |
| mode | 是 | 计算方式，取值：<br>driving：驾车<br>walking：步行<br>bicycling：自行车骑行<br>ebicycling：电动车骑行<br>straight：直线距离 | mode=driving |
| policy | 否 | 路线偏好，取值：<br>PICKUP：网约车接驾（仅驾车模式生效）<br>TRIP：网约车送驾（仅驾车模式生效） | policy=PICKUP |
| get_toll | 否 | 是否返回预估通行费（含高速费），可选值：<br>0 不返回（默认）： <br>1 返回 <br>注意：仅驾车/货车模式下生效 | get_toll=0 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 22.4 请求URL（POST请求）

请求URL

> URL：[https://apis.map.qq.com/ws/distance/v1/matrix?mode=计算方式](https://apis.map.qq.com/ws/distance/v1/matrix?mode=%E8%AE%A1%E7%AE%97%E6%96%B9%E5%BC%8F) \
> Method：POST \
> Header：Content-Type:application/json

计算方式目前支持driving、walking、bicycling、ebicycling 、straight

### 22.5 请求参数（POST请求）

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | key |
| from | string | 是 | 起点坐标<br>**格式：** lat,lng,[header],[roadtype],[speed],[accuracy],[timestamp]｜lat,lng,[header],[roadtype],[speed],[accuracy],[timestamp]…<br>（经度与纬度用英文逗号分隔，坐标间用英文分号分隔）<br>[必填]lat 为纬度，lng 为经度<br>[选填] header 为车头方向（正北为0度，顺时针一周为360度）<br>**如下参数为前序点传参，仅在驾车(driving)模式下生效**<br>[选填] roadtype 为道路类型，取值：0 不考虑道路类型、1 在桥上、2 在桥下、3 在主路、4 在辅路、5 在对面、6 桥下主路、7 桥下辅路<br>[选填] speed 为速度，无具体值时可传-1<br>[选填] accuracy 为GPS精度，单位：毫米，无具体值时可传0<br>[选填] timestamp 为时间戳，精确到秒，请传真实时间戳，否则前序点会不生效<br>**注意：**<br>1、 前序点之间使用“｜”分隔，前序点最多支持设置5个（包含起点），最后一个点会作为此次计算的起点<br>2、起点经纬度附近5公里内没有道路，会计算失败，返回“存在无法吸附的坐标点” <br>**个数限制：** 多对一计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个 |
| to | string | 是 | 终点坐标<br>**格式：** lat,lng;lat,lng…<br>（经度与纬度用英文逗号分隔，坐标间用英文分号分隔）<br>**个数限制：** 一对多计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个 <br>**注意：** 终点经纬度附近5公里内没有道路，会计算失败，返回“存在无法吸附的坐标点” |
| get_toll | string | 否 | 是否返回预估通行费（含高速费），可选值：<br>0 不返回（默认）： <br>1 返回 |

### 22.6 响应结果

| 名称 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 对status的描述 |
| result |  |  |  | object | 否 | 计算结果 |
|  | rows |  |  | array | 是 | 多点到多点距离计算，结果为二维数组，rows为行，elements为列 结果数组（行） |
|  |  | elements |  | array | 是 | 结果数组（列） |
|  |  |  | distance | number | 是 | 起点到终点的距离，单位：米 |
|  |  |  | duration | number | 否 | 表示从起点到终点的结合路况的时间，单位：秒 |
|  |  |  | toll | number | 否 | 起点到终点的高速过路费，设置 get_toll=1 时返回，单位：元 <br>注：仅驾车/货车距离矩阵支持。 |
|  |  |  | status | number | 否 | 本对起终点计算的状态码，取值：<br>4 代表附近没有路，距离计算失败，此时distance为**直线**距离，预估耗时（duraction）将不返回。<br>计算结果正常返回时，不返回status |

**rows/elements结果数组结构说明：**
例：计算3个起点到3个终点距离矩阵
from=A,B,C&to=1,2,3
计算结果的二维数组为，以下表格为数组结构示意，行为rows，列为elements：
|  |  |  |
| --- | --- | --- |
| [0,0]：A to 1 | [0,1]：A to 2 | [0,2]：A to 3 |
| [1,0]：B to 1 | [1,1]：B to 2 | [1,2]：B to 3 |
| [2,0]：C to 1 | [2,1]：C to 2 | [2,2]：C to 3 |

### 22.7 调用示例 （GET请求）

> // GET请求 \
> [https://apis.map.qq.com/ws/distance/v1/matrix/?mode=driving&from=39.829647,116.422462,-1,0,-1,0,1639108623|39.830553,116.422924,-1,0,-1,0,1639108628|39.831261,116.423289,-1,0,-1,0,1639108633;22.902664,113.824282&to=43.889352,87.460222&key=[你的key]](https://apis.map.qq.com/ws/distance/v1/matrix/?mode=driving&from=39.829647,116.422462,-1,0,-1,0,1639108623%7C39.830553,116.422924,-1,0,-1,0,1639108628%7C39.831261,116.423289,-1,0,-1,0,1639108633;22.902664,113.824282&to=43.889352,87.460222&key=%5B%E4%BD%A0%E7%9A%84key%5D)
[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/distance/v1/matrix?mode=driving&from=39.829647,116.422462,-1,0,-1,0,1639108623|39.830553,116.422924,-1,0,-1,0,1639108628|39.831261,116.423289,-1,0,-1,0,1639108633;22.902664,113.824282&to=43.889352,87.460222&key=请在此输入您的key)

### 22.8 调用示例 （POST请求）

> // POST请求 \
> URL: [https://apis.map.qq.com/ws/distance/v1/matrix?mode=driving](https://apis.map.qq.com/ws/distance/v1/matrix?mode=driving) \
> Method：POST \
> Header：Content-Type:application/json

body体

```json
{
    "key":"你的key",
    "from":"39.829647,116.422462,-1,0,-1,0,1639108623|39.830553,116.422924,-1,0,-1,0,1639108628|39.831261,116.423289,-1,0,-1,0,1639108633;22.902664,113.824282",
    "to":"43.889352,87.460222"
}
```

### 22.9 响应示例

```json
{
    "status": 0,
    "message": "Success",
    "request_id": "907308272400812070",
    "result": {
        "rows": [
            {
                "elements": [
                    {
                        "distance": 2801011,
                        "duration": 127341
                    }
                ]
            },
            {
                "elements": [
                    {
                        "distance": 4240259,
                        "duration": 203147
                    }
                ]
            }
        ]
    }
}
```

### 22.10 应用场景与方案解析

---

以下提供一些常见应用场景的解决思路供开发者参考，具体算法、策略需要您根据自业务需要进行设计和实现。

### 22.11 1.网约出租车派单计算

网约车业务中，合理分派订单，减少乘客等待是用户体验的关键环节，用户发起叫车请求后，服务端根据用户上车点查找周边车辆，计算接驾距离（距离近的车辆会得到优先分派），除距离外也再结合业务需要得出派单优先顺序，实现订单分派。

**解决方案要点：**

a. 使用多起点（周边车辆）到同一终点（乘客）的距离计算方式

b. 一般先查找乘客周边直线1公里范围内车辆，再计算接驾距离，以降低计算量

c. 设置车头方向可以辅助确定车辆所在道路，提高计算准确度。车头方向通过车辆GPS获取，调用本服务时做为输入参数传入

d. 实时订单，除距离以外，建议结合实时路况的预计到达时间（ETA）做为派单优先级条件之一

![](http://p.qpic.cn/lbsconsole/0/9e01f6fe80f1e8eb565e6afd45c18eab/0)

### 22.12 2.网约出租车顺风车派单计算

顺风车式是高效利用出行资源，降低出行成本的一种出行方式。 判断为可拼车的基本逻辑是，A乘客发起拼车，确定初始起/终点，增加B乘客后，距离增加在可接受范围内，即为可拼车

**解决方案要点：**

a. 首先初筛存在拼车可能性的订单，根据发起拼车的起终点，查找周边起点相近、方向相同的订单，作为备选拼车订单，当然这个策略可以根据业务实际情况进行设计

b. 使用多对多矩阵式计算，计算备选订单中的各乘客、各目的地相互间距离

c. 通过计算得到的互相间距离，并结合实际业务需要，计算得到拼车订单

![](http://p.qpic.cn/lbsconsole/0/63c53fb32bfc7b3f59bd10071ed07dcc/0)

### 22.13 3.大件物流-装车/送货顺序计算

城市大件货物配送，一般一趟车负责多件货物、途经多个收货地点，完成配送。在出发前，司机需要根据运单自行规划配送路线，安排装车顺序（先送后装，便于卸车），这对司机的路线能力要求非常高，规划过程也会占用较多时间成本，因此实现配送顺序智能规划，是有效解决这一问题的关键。

**解决方案要点：**

a. 使用多对多矩阵式距离计算，计算得到起点、及各收货点两两间距离，再结合您的业务需要，经排序得到最优遍历顺序。

b. 如果您的业务目前仅需考虑距离因素，我们为您提供了基于驾车方式的最优配送顺序的服务，输入起点及若干终点，自动为您计算最优的遍历顺序。

![](http://p.qpic.cn/lbsconsole/0/e2bc6cbd5a10262374f257d870ff1ce2/0)

### 22.14 4.物流配送-配送员最优取派件顺序

电商、快递物流类业务，为赢取用户口碑，保持自身竞争力，不断在各各环节进行提速，从当日达到半日达，再到小时达，这背后离不开强大的信息系统与GIS能力的结合。 配送与揽收环节，以往多由配送员自行规划路线，对人依赖较重。而限时达业务的插入，常会打断原有计划，配送员要不断根据订单变化进行调整，稍有不甚订单将无法按时履约。

**解决方案要点：**

a) 采多对多矩阵式计算，使用骑行方式，计算各订单间距离，并排序得到最优顺序

b) 与顺风车计算方式接近，不同的是，配送站或配送员有即定的工作范围，备选订单即为工作范围内所有订单，筛选过程相对简单

c) 往往同一小区、写字楼每天会接收多件包裹，可对同目的地的运单预先进行合并，也可离线预计算各主要收货小区、楼栋两两间距离，减少重复计算，提升系统速度。

![](http://p.qpic.cn/lbsconsole/0/005b19f46e82a8e996522b8e90d883b7/0)

### 22.15 5.外卖业务配送

与物流配送情况相近，但即时性要求更高，随时有新订单产生，随时有任务插入。

**解决方案要点：**

a. 同样使用骑行距离矩阵，计算得到取派地点间距离，从而计算顺路、计算取派顺序。

b. 可对订单进行一定累积之后（订单越多，拼成顺路的概率越大），再进行顺路关系计算，使订单分派更为合理，充分使用运力。

c. 往往同一小区、写字楼会有多个订单，可对同目的地的运单预先进行合并，也可离线预计算各主要收货小区、楼栋两两间距离，减少重复计算，提升系统速度。

![](http://p.qpic.cn/lbsconsole/0/5d0b58cd70937d1d39a9cea19a4280ef/0)

## 23. 货车路线规划

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/route/directionTrucking#2
> 分组：路线服务

### 23.1 2、货车路线规划

![](http://p.qpic.cn/lbsconsole/0/e0f0dd7ec42dcfc800523dfe0f5cbce7/0)

**本服务主要特点：**

1. 支持根据车辆规格（宽、高、重、车型等）避开不可通行道路
2. 支持避开政策限行区域（如北京市每天6时至23时，五环路(不含)以内道路禁止载货汽车通行）
3. 支持实时路况、不走高速、少收费、躲避拥堵等策略偏好

#### 2.1 请求URL

> [https://apis.map.qq.com/ws/direction/v1/trucking](https://apis.map.qq.com/ws/direction/v1/trucking)

#### 2.2 请求参数

**参数说明**

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发key | key=YourKey |
| from | 是 | 起点坐标<br>格式：lat,lng， 其中lat为纬度，lng为经度，半角逗号分隔 | from=39.780574,116.362381 |
| from_poi | 否 | 起点POI ID，传入后，优先级高于from | from_poi= 4077524088693206111 |
| to | 是 | 终点坐标<br>格式：lat,lng | to=39.833603,116.414974 |
| to_poi | 否 | 终点POI ID（可通过腾讯位置服务地点搜索服务得到），当目的地为较大园区、小区时，会以引导点做为终点（如出入口等），体验更优。<br>该参数优先级高于to（坐标），但是当目的地无引导点数据或POI ID失效时，仍会使用to（坐标）作为终点 | to_poi= 5371594408805356897 |
| heading | 否 | [from辅助参数]在起点位置时的车头方向，数值型，取值范围0至360（0度代表正北，顺时针一周360度）<br>传入车头方向，对于车辆所在道路的判断非常重要，直接影响路线计算的效果 | heading=175 |
| speed | 否 | [from辅助参数]速度，单位：米/秒，默认3。 当速度低于1.39米/秒时，heading将被忽略 | speed=5 |
| accuracy | 否 | [from辅助参数]定位精度，单位：米，取>0数值，默认5。 当定位精度>30米时heading参数将被忽略 | accuracy=30 |
| road_type | 否 | [from辅助参数] 起点道路类型，可选值：<br>0 [默认]不考虑起点道路类型<br>1 在桥上；2 在桥下；3 在主路；4 在辅路；5 在对面；6 桥下主路；7 桥下辅路 | 车在辅路：<br>road_type=4 |
| from_track | 否 | **起点轨迹：**<br>在真实的场景中，易受各种环境及设备精度影响，导致定位点产生误差，起点前段轨迹起到辅助参考作用，在车辆行驶中发起算路时，可对起点有修正作用。<br>**轨迹中的每个定位点包含以下信息：**<br>1.纬度<br>2.经度<br>3.速度：GPS速度，单位 米/秒，取不到传-1<br>4.精度：GPS精度, 单位毫米，取不到传-1<br>5.运动方向： gps方向，正北为0, 顺时针夹角，[0-360)，获取不到时传-1<br>6.设备方向：正北为0, 顺时针夹角，[0-360)，取不到传-1<br>7.时间：定位获取该点的时间，Unix时间戳，取不到传0<br>**参数格式：**<br>1.轨迹中最多支持传入50个点。<br>2.每个点之间英文分号分隔，时间顺序由旧到新（第一个点最早获取，最后一个点最新得到）<br>3.每个点中的信息用英文逗号分隔，并按以下顺序传入：<br>纬度,经度,速度,精度,运动方向,设备方向,时间;第2个点;第3个点…… | from_track=40.037029,116.316633,16,500,160,-1,1529491290;<br>40.036634,116.317170,16,500,161,-1,1529491300;40.035977,<br>116.317663,16,500,159,-1,1529491310;40.035706,116.318328,<br>16,500,160,-1,1529491320;40.035090,116.319058,16,500,160,-1,1529491330;40.034852,116.319820,16,500,160,-1,1529491340 |
| waypoints | 否 | 途经点，格式：lat1,lng1;lat2,lng2;… 最大支持30个，超过30个之后的将被忽略 | waypoints=39.951004,116.571980 |
| waypoint_order | 否 | 途经点智能排序，可选值：<br>0 [默认]不排序（按入参途经点顺序）<br>1 智能排序：对途经点以最顺路方式排序并规划路线，排序途经点最多16个，本参数属于高级付费参数，如需试用请提交商务合作开通试用。 | waypoint_order=1 |
| with_dest | 否 | 途经点智能排序是否考虑终点：<br>1 [默认]考虑终点，以最优排序最终到达指定终点（to参数）<br>0 不考虑终点（to参数），仅对途经点排序并规划路线，终点参数将忽略（排序后的最后一个途经点将作为终点） | with_dest=1 |
| size | 否 | 车型，依据国标分类<br>1: 微型车<br>2: 轻型车（默认）<br>3: 中型车<br>4: 重型车 | size=2 |
| length | 否 | 车辆长度，单位：米，默认 4.2 | length=5.9 |
| height | 否 | 车辆高度，单位：米，默认 1.8 | height=3.1 |
| width | 否 | 车辆宽度，单位：米，默认 1.9 | width=2.1 |
| weight | 否 | 车辆总重，单位：吨 ，默认 2.5 | weight=5.4 |
| load | 否 | 核定载重，单位：吨 ，默认 2 | load=2.5 |
| axle_weight | 否 | 轴重，单位：吨，默认 2 | axle_weight=2.7 |
| axle_count | 否 | 轴数，默认 2 | axle_count=2 |
| is_trailer | 否 | 是否挂车<br>0：否(默认)<br>1：是 | is_trailer=0 |
| trailer_type | 否 | 拖挂类型<br>0：无（默认）<br>1：平板<br>2：箱货<br>3：半挂<br>4：全挂 | trailer_type=1 |
| goods_type | 否 | 货品类型<br>0：常规货品（默认）<br>1：危险品（高级参数，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通试用） | goods_type=1 |
| energy_type | 否 | 能源类型<br>0：不限<br>1：柴油<br>2：油电混动<br>3：纯电<br>4：汽油 | energy_type=1 |
| gas_emisstand | 否 | 尾气排放标准<br>0：不限（默认）<br>1：国I<br>2：国II<br>3：国III<br>4：国IV<br>5：国V<br>6：国VI | gas_emisstand=2 |
| plate_number | 否 | 车牌号<br>当缺省时，算路不考虑政策性区域限行 | plate_number=京A56984 |
| plate_color | 否 | 车牌颜色，取值<br>1：蓝色（默认）<br>2：黄色<br>3：黑色<br>4：白色<br>5：绿色<br>6：黄绿 | plate_color=1 |
| pass_type | 否 | 有无通行证<br>0：[默认]不考虑通行证（同：无通行证）<br>1：有通行证<br>2：无通行证<br>3：预约通行证 | pass_type=1 |
| policy | 否 | 策略偏好，取值为<br>1: [默认] 参考实时路况，尽量躲避拥堵<br>2: 参考实时路况，不走高速<br>3: 参考实时路况，少收费<br>4: 参考实时路况，尽量躲避拥堵，并且不走高速<br>5: 参考实时路况，尽量不走高速，并且少收费<br>6: 参考实时路况，尽量躲避拥堵，并且少收费<br>7: 参考实时路况，尽量躲避拥堵，尽量不走高速，并且少收费<br>8: 参考实时路况，高速优先<br>9: 参考实时路况，高速优先，尽量躲避拥堵<br>10：不参考实时路况，距离尽量短 | policy=1 |
| get_speed | 否 | 是否返回路线实时路况（蚯蚓线）信息，取值<br>1: 返回<br>0: 不返回（默认） | get_speed=1 |
| get_mp | 否 | 是否返回多条路线方案（目前支持同时返回3条），取值<br>0：返回一条推荐路线（默认）<br>1：返回1到3条路线 | get_mp=1 |
| no_step | 否 | 是否返回路线步骤，取值<br>0：返回（默认）<br>1：不返回 | no_step=1 |
| no_polyline | 否 | 是否返回路线坐标点串，取值<br>0：返回（默认）<br>1：不返回 | no_polyline=1 |
| tag_mode | 否 | 路线标签形式<br>0：全部标签（默认），v1英文标签+v2中文标签混合返回<br>1：中文标签，仅返回v2中文标签 | tag_mode=1 |
| added_fields | 否 | 返回指定标准附加字段，取值支持：<br>cities 路线途经行政区划信息(按路线途经顺序排序) | added_fields=cities |
| output | 否 | 输出格式：可选：<br>json（默认）<br>jsonp | output=jsonp |
| callback | 否 | output=jsonp的回调函数名 （适用于浏览器端调用） | callback=cb |

#### 2.3 响应结果

| 名称 |  |  |  | 类型 | 必有 | 说明 |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  | string | 是 | 状态说明 |
| request_id |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统自动生成，用于追查结果有异常时使用 |
| result |  |  |  |  | object | 是 | 计算结果 |
|  | routes |  |  |  | array | 是 | 路线方案，默认返回一条，当输入参数get_mp=1时可返回最多三条方案供用户备选 |
|  |  | mode |  |  | string | 是 | 路线方案（TRUCKING） |
|  |  | tags |  |  | array | 是 | 方案标签，表明方案特色，详细说明见下文，无标签时为空数组 |
|  |  | distance |  |  | number | 是 | 方案总距离，单位：米 |
|  |  | duration |  |  | number | 是 | 方案估算时间（含路况），单位：分钟 |
|  |  | traffic_light_count |  |  | number | 是 | 方案途经红绿灯个数 |
|  |  | toll |  |  | number | 是 | 高速过路费，单位：元 |
|  |  | polyline |  |  | array | 否 | 路线坐标点串<br>（该点串经过压缩，解压请参考：[polyline 坐标解压](https://lbs.qq.com/service/webService/webServiceGuide/route/directionTrucking#7))<br>当no_polyline=0时才返回 |
|  |  | restriction |  |  | object | 否 | 限行信息 |
|  |  |  | status |  | number | 否 | 限行状态码： <br>0 途经没有限行城市，或路线方案未涉及限行区域 (废弃，仅供参考) <br>1 途经包含有限行的城市 (废弃，仅供参考) <br>3 [设置车牌] 已避让限行 <br>4 [设置车牌] 无法避开限行区域（本方案包含限行路段） |
|  |  | waypoints |  |  | array | 否 | 途经点，（输入waypoints时才会有此结点返回）<br>当waypoint_order=0时，此列表与入参的waypoints顺序一致<br>当waypoint_order=1时，会以最优（路线最短）路线对入参的waypoints进行排序，再进行算路 |
|  |  |  | name |  | string | 是 | 途径点吸附的位置所在道路名称 |
|  |  |  | location |  | object | 是 | 途径点吸附的所在经纬度信息 |
|  |  |  |  | lat | number | 是 | 途径点吸附的纬度 |
|  |  |  |  | lng | number | 是 | 途径点吸附的经度 |
|  |  |  | polyline_idx |  | number | 是 | 该途经点在polyline中的索引位置（数组下标位置） |
|  |  |  | duration |  | number | 是 | 预估到达耗时，单位：分钟 |
|  |  |  | distance |  | number | 是 | 起点到该途经点的距离，单位：米 |
|  |  |  | input_order_idx |  | number | 是 | 当waypoint_order=1返回，该值对应途经点输入时的第几个途径点，0则表示该途经点为输入途经点参数时的第1个途经点，以此类推 |
|  |  | steps |  |  | array | 是 | 路线步骤 ，当no_step=1时值为空 |
|  |  |  | instruction |  | string | 否 | 阶段路线描述 |
|  |  |  | polyline_idx |  | array | 否 | 阶段路线坐标点串，在路线坐标点串的位置，此索引号为polyline中的数组下标位置 |
|  |  |  | road_name |  | string | 否 | 阶段路线路名 |
|  |  |  | dir_desc |  | string | 否 | 阶段路线方向 |
|  |  |  | distance |  | number | 否 | 阶段路线距离，单位：米 |
|  |  |  | act_desc |  | string | 否 | 阶段路线末尾动作，如：左转调头 |
|  |  |  | accessorial_desc |  | string | 否 | 末尾辅助动作，如：到达终点 |
|  |  | speed |  |  | array | 否 | 路况信息，只有设置了get_speed=1才返回 |
|  |  |  | speed |  | number | 否 | 路况速度，单位：千米/小时 |
|  |  |  | polyline_idx |  | array | 否 | 阶段路线坐标点串，在路线坐标点串的位置 |
|  |  |  | distance |  | number | 否 | 距离，单位：米 |
|  |  |  | level |  | number | 否 | 路况类型，取值 <br>0：畅通<br>1：缓行 <br>2：拥堵<br>3：无路况(大概率畅通)<br>4：严重拥堵 |

**阶段路线末尾动作（act_desc）列表**

- 左转
- 右转
- 偏左转
- 偏右转
- 左后转
- 右后转
- 左转掉头
- 直行
- 靠左
- 靠右
- 进入环岛
- 空

**阶段路线方向（dir_desc）列表**

- 东
- 东北
- 北
- 西北
- 西
- 西南
- 南
- 东南
- “” 空（为空时，代表导航段有转弯且方向发生变化）

**末尾辅助动作（accessorial_desc）列表**

|  |  |  |  |
| --- | --- | --- | --- |
| 进入主路 <br>进入辅路<br>出主路<br>进高速<br>进入匝道<br>进入隧道<br>进入中间岔道<br>进入右岔路<br>进入左岔路<br>进入右转专用道<br>进入左转专用道<br>进入服务区<br>进入调头车道<br>不要进入收费站<br>进入内部路<br>不要进入内部路<br>不要进入隧道<br>不要进入匝道<br>驶出高速<br>驶出当前高速\ | 到达出口<br>到达收费站<br>到达途经地<br>到达目的地<br>到达目的地(在道路左侧) <br>到达目的地(在道路右侧) <br>到达入口<br>复杂路口右1<br>复杂路口右2<br>复杂路口右3<br>复杂路口右4<br>复杂路口右5<br>复杂路口左1<br>复杂路口左2<br>复杂路口左3<br>复杂路口左4<br>复杂路口左5<br><br><br>\ | 走第1个出口<br>走第2个出口<br>走第3个出口<br>走第4个出口<br>走第5个出口<br>走第6个出口<br>走第7个出口<br>到达途经点，走第1出口 <br>到达途经点，走第2出口<br>到达途经点，走第3出口 <br>到达途经点，走第4出口<br>到达途经点，走第5出口<br>到达途经点，走第6出口<br>到达途经点，走第7出口<br>到达途经点或目的地<br>注意不是右转<br>注意不是右后转<br>注意不是左转<br>注意不是左后转<br>\ | 上高架<br>不要上高架<br>下高架<br>不要下高架<br>上坡<br>下坡<br>不要上坡<br>不要下坡<br>上桥<br>下桥<br>不要上桥<br>不要下桥<br>走桥下<br>走小路<br>走河边<br>过天桥<br>过高架<br>不要走桥下<br>不要逆行<br>\ |

**路线标签说明（result.routes[].tags[]）：**

v1版本签：

- “EXPERIENCE” 经验路线
- “RECOMMEND” 推荐路线
- “LEAST_LIGHT” 红绿灯少
- “LEAST_TIME” 时间最短
- “LEAST_DISTANCE” 距离最短

V2版标签（v2.0.4a新增）：
采用中文标签的方式，类型更为丰富，另外增了多方案横向对比得出的相对化标签（如距离长），列表如下：

- “经验路线”
- “时间短”，“时间长”
- “距离短”，“距离长”
- “红绿灯少”，“红绿灯多”
- “拥堵少”，“拥堵多”
- “免费”，“收费”
- “收费少”，“收费多”
- “大路多”，“小路多”
- “无高速”，“走高速”
- “高速多”，“高速少”
- “拐弯少”，“拐弯多”

其它路线解释性标签：

- “FERRY” 路线中包含轮渡 （注意：规划结果最多返回3条路线方案，如不期望规划轮渡路线，可以通过方案中的此标签做过滤，如果只有一条路线且存在此标签，表示轮渡路线无法避开。）
- “NARROW” 包含小路

#### 2.4 调用示例

> //get请求\
> [https://apis.map.qq.com/ws/direction/v1/trucking?from=40.023408,116.318436&to=39.767381,116.337662&height=2&width=2.1&weight=2.3&axle_weight=1&axle_count=2&is_trailer=0&length=4&plate_color=1&plate_number=京P309K8&key=YourKey&size=2&get_speed=1](https://apis.map.qq.com/ws/direction/v1/trucking?from=40.023408,116.318436&to=39.767381,116.337662&height=2&width=2.1&weight=2.3&axle_weight=1&axle_count=2&is_trailer=0&length=4&plate_color=1&plate_number=%E4%BA%ACP309K8&key=YourKey&size=2&get_speed=1)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/direction/v1/trucking?from=40.023408,116.318436&to=39.767381,116.337662&height=2&width=2.1&weight=2.3&axle_weight=1&axle_count=2&is_trailer=0&length=4&plate_color=1&plate_number=京P309K8&key=请在此输入您的key&size=2&get_speed=1)

#### 2.5 polyline坐标解压

polyline为数值型一维数组，格式为： 
[坐标1纬度 , 坐标1经度 , 坐标2纬度 , 坐标2经度 , 坐标3纬度 , 坐标3经度…]， 
第一个坐标为原始未被压缩过的，之后的使用前向差分进行压缩，解压方法如下：
```
var coors=[127.496637,50.243916,-345,-1828,19867,-26154];
for (var i = 2; i < coors.length ; i++){
  coors[i] = coors[i-2] + coors[i]/1000000
}
```

#### 2.6 polyline_idx说明

下图为polyline的数组结构，路线全程的坐标点串都在polyline中， "polyline_idx"表达的是路段点串在polyline中的数组下标位置（而非坐标个数位置）的开始到结束序号，举个例子，假设某路段(steps)在polyline中是第4到第6个坐标，polyline_idx则为 “polyline_idx”: [6,11]

![](http://p.qpic.cn/lbsconsole/0/f0595563c7fc14b40f7e3cf2c5d6dfcf/0)

#### 2.7 注意事项

起点、终点、途经点若不在道路上，会自动吸附到附近的道路上：

![](http://p.qpic.cn/lbsconsole/0/b22267086a40518c79190686f4519264/0)

## 24. 距离矩阵

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/route/directionTrucking#10
> 分组：路线服务

### 24.1 3、货车距离矩阵

> **公告** \
> 货车距离矩阵(mode=trucking 即"普通版”)引擎已全面升级，现与高性能货车矩阵(mode=trucking_hp)完全一致，后续将以该接口为开发者提供此项能力，同时高性能版后续不再接入新用户。

**本服务主要特点**：

1. 支持大批量和多种计算方式  
    a) 多起点*多目的地矩阵式计算，最高支持25x25矩阵（一次请求计算路面距离625对）  
    b) 一对多计算：支持1个起点到最多200个终点的批量计算\  
    ![](http://p.qpic.cn/lbsconsole/0/642b581e2e7e6456d630037608c6d214/0)
2. 支持根据车辆规格（宽、高、重、车型等）避开不可通行道路进行路线规划
3. 支持避开政策限行区域
4. 支持全国同城/跨城货车批量算路，一次请求支持计算**625条路线**的实际行驶距离和耗时
5. 支持返回实时ETA（结合路况的预估到达时间）
6. 支持依据实时路况计算路线距离和耗时
7. 耗时低，性能出色

**计量方式**：
本接口按距离的计算次数计量（非接口请求次数），分为：

1. 计算次数：接口每计算一对起终点距离，计为1次
2. 并发计算量：以秒为单位，一秒内计算1对起终点结果，并发计算量计1次  
    例如：一次接口请求计算10个起点到10个终点，计算次数为100次，假设相同调用参数同一秒内请求5次，并发计算量为100次*5次请求=500次/秒

**提示**：在控制台的“配额管理”和“调用统计”中，涉及本接口的调用量及并发量，均指 **计算次数** 和 **并发计算量**

#### 3.1 请求URL

> //get请求\
> [https://apis.map.qq.com/ws/distance/v1/matrix?mode=trucking](https://apis.map.qq.com/ws/distance/v1/matrix?mode=trucking)

#### 3.2 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| from | 是 | 起点坐标<br>**个数限制**： 多对一计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个<br>**格式**： lat,lng[,heading];lat,lng[,heading]… 经度与纬度用英文逗号分隔，坐标间用英文分号分隔<br>[必填]lat为纬度，lng为经度 <br>[选填]heading为车头方向（正北为0度，顺时针一周为360度） | 例1： from=39.071510,117.190091 <br>例2： from=39.071510,117.190091,270;39.108951,117.279396,180 |
| to | 是 | 终点坐标 <br>**个数限制**： 一对多计算&lt;=200个，多对多计算from和to坐标数乘积&lt;=625且单侧&lt;=50个 <br>**格式**： lat,lng;lat,lng… 经度与纬度用英文逗号分隔，坐标间用英文分号分隔 | to=39.071510,117.190091;40.007632,116.389160 |
| get_duration | 否 | 是否返回预估到达时间（duration），可选值：<br>0 不返回：不使用时建议设置0，性能更优 <br>1 返回（默认） | get_duration=0 |
| get_toll | 否 | 是否返回预估通行费（含高速费），可选值：<br>0 不返回（默认）： <br>1 返回 | get_toll=0 |
| size | 是 | 车型，依据国标分类<br>1: 微型车 <br>2: 轻型车 <br>3: 中型车<br>4: 重型车 | size=2 |
| height | 是 | 车辆高度，单位：米 | height=3.1 |
| width | 是 | 车辆宽度，单位：米 | width=2.1 |
| length | 否 | 车辆长度，单位：米 | length=5.9 |
| weight | 是 | 车辆总重，单位：吨 | weight=5.4 |
| axle_weight | 是 | 轴重，单位：吨 | axle_count=2.7 |
| axle_count | 是 | 轴数 | axle_count=2 |
| output | 否 | 输出格式：可选：<br>json（默认）<br>jsonp | output=jsonp |
| callback | 否 | output=jsonp的回调函数名 （适用于浏览器端调用） | callback=cb |
| key | 是 | 开发key | key=YourKey |

#### 3.3 响应结果

| 名称 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 对status的描述 |
| result |  |  |  | object | 是 | 计算结果 |
|  | rows |  |  | array | 是 | 多点到多点距离计算，结果为二维数组，rows为行，elements为列 <br>结果数组（行） |
|  |  | elements |  | array | 是 | 结果数组（列） |
|  |  |  | distance | number | 是 | 起点到终点的距离，单位：米 |
|  |  |  | duration | number | 否 | 表示从起点到终点的结合路况的时间，单位：秒 <br>注：步行/骑行方式（不计算耗时）以及起终点附近没有道路造成无法计算时，不返回本此节点 |
|  |  |  | status | number | 否 | 本对起终点计算的状态码，取值<br>4：代表附近没有路，距离计算失败，此时distance为直线距离，预估耗时（duraction）会返回 0 <br>计算结果正常返回时，不返回status |

**rows/elements结果数组结构说明：**

例：计算3个起点到3个终点距离矩阵

from=A,B,C&to=1,2,3

计算结果的二维数组为，以下表格为数组结构示意，行为rows，列为elements：

|  |  |  |
| --- | --- | --- |
| [0,0]：A to 1 | [0,1]：A to 2 | [0,2]：A to 3 |
| [1,0]：B to 1 | [1,1]：B to 2 | [1,2]：B to 3 |
| [2,0]：C to 1 | [2,1]：C to 2 | [2,2]：C to 3 |

#### 3.4 调用示例

> // GET请求:\
> [https://apis.map.qq.com/ws/distance/v1/matrix?mode=trucking&from=47.398349,127.089844;39.920533,116.347961&to=38.272689,113.994141;39.095963,112.939453&key=YourKey&height=2.2&width=2.2&weight=2.2&axle_weight=2.2&axle_count=2&length=5&size=1](https://apis.map.qq.com/ws/distance/v1/matrix?mode=trucking&from=47.398349,127.089844;39.920533,116.347961&to=38.272689,113.994141;39.095963,112.939453&key=YourKey&height=2.2&width=2.2&weight=2.2&axle_weight=2.2&axle_count=2&length=5&size=1)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/distance/v1/matrix?mode=trucking&from=47.398349,127.089844;39.920533,116.347961&to=38.272689,113.994141;39.095963,112.939453&key=请在此输入您的key&height=2.2&width=2.2&weight=2.2&axle_weight=2.2&axle_count=2&length=5&size=1)

## 25. 等时等距可达圈

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/route/travel_range
> 分组：路线服务

### 25.1 概述

等时等距可达圈服务，是通过起点坐标，根据指定路面距离或时间，结合街区面生成可达范围的服务，服务具备以下特点： 
1.支持驾车、电动自行车（即将开放）、自行车、公交车、步行多种交通方式。
2.支持指定时间计算可达范围
3.支持指定距离计算可达范围
4.驾车方式支持针对节假日与工作日的路况特点分别计算到可达范围
![](https://p.qpic.cn/lbsconsole/0/5eb1be102d19e5870d472d92068235ce/0)

**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。

### 25.2 请求URL

> URL: [https://apis.map.qq.com/ws/travel_range/v2/](https://apis.map.qq.com/ws/travel_range/v2/) \
> Method: POST \
> Header: Content-Type:application/json
> \

### 25.3 请求参数

| 参数 |  | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| key |  | string | 是 | 开发秘钥 |
| mode |  | string | 是 | 出行方式：driving 驾车 walking 步行 bicycling 骑行 transit 公交 |
| location |  | object | 是 | 中心点坐标（等时等距出发点） |
|  | lat | number | 是 | 纬度 |
|  | lng | number | 是 | 经度 |
| day_type |  | number | 否 | 工作日或节假日<br>0 [默认]工作日 <br>1 节假日（只对汽车、公交有效） |
| distance |  | number | 是 | 路面距离，按此距离生成可达范围 <br>单位：米，取值范围：50 - 30000（与duration二选一） |
| duration |  | number | 是 | 耗时，按此时间生成可达范围<br>单位：分钟，取值范围：10 - 60 （与distance二选一） |

### 25.4 响应结果

| 名称 |  |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  | string | 是 | 对status的描述 |
| result |  |  |  | object | 是 | 计算结果 |
|  | geometry |  |  | array | 是 | 可达圈范围 |
|  |  | type |  | string | 是 | 数据类型，取值：Polygon、MultiPolygon <br>不同的类型对应的coordinates字段返回结构不一样,详见coordinates字段说明 |
|  |  | coordinates |  | array | 是 | 经纬度坐标信息，不同类型的type返回的结构有差异 <br>Polygon：[[[lng,lat],[lng,lat],…]] <br>MultiPolygon：[[[[lng,lat],[lng,lat],…]],[[[lng,lat],[lng,lat],…]],…] |

### 25.5 调用示例

```json
{
    "key": "您的KEY",
    "mode": "walking",
    "location": {
        "lat": 39.984059,
        "lng": 116.307492
    },
    "distance": 2000
}
```

### 25.6 响应示例

```json
{
    "status": 0,
    "message": "query ok",
    "request_id": "2b29292a8b592d5a22deb5f2b1670e",
    "result": {
        "geometry": { //可达圈计算结果，为GEOJSON格式
            "type": "Polygon",
            "coordinates": [
                [
                    [
                        116.281056,
                        39.990347
                    ],
                    [
                        116.292157,
                        39.990159
                    ],
                    [
                        116.292778,
                        39.990812
                    ]
                ]
            ]
        }
    }
}
```

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center)

## 26. IP定位

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/position/webServiceIp
> 分组：定位服务

### 26.1 概述

通过终端设备IP地址获取其当前所在地理位置，常用于显示当地城市天气预报、初始化用户城市等非精确定位场景。

**注**：
1、IP定位支持IPv4/IPv6地址定位。 
2、IP定位精度范围不是固定的，最高精确到区/县，最低精确到国家。
3、IP定位目前无法覆盖所有IP，会存在定位失败的情况。

### 26.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/location/v1/ip](https://apis.map.qq.com/ws/location/v1/ip)

### 26.3 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| ip | 否 | IP地址，缺省时会使用请求端的IP | ip=111.206.145.41 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 26.4 响应结果

| 名称 |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | string | 是 | 对status的描述 |
| result |  |  | object | 是 | IP定位结果 |
|  | ip |  | string | 是 | 用于定位的IP地址 |
|  | location |  | object | 是 | 定位坐标。**注：**IP定位服务精确到市级，该位置为IP地址所属的行政区划政府坐标。 |
|  |  | lat | number | 是 | 纬度 |
|  |  | lng | number | 是 | 经度 |
|  | ad_info |  | object | 是 | 定位行政区划信息 |
|  |  | nation | string | 是 | 国家 |
|  |  | nation_code | number | 是 | 国家代码（ISO3166标准3位数字码） |
|  |  | province | string | 是 | 省 |
|  |  | city | string | 否 | 市 |
|  |  | district | string | 否 | 区 |
|  |  | adcode | number | 是 | 行政区划代码 |

### 26.5 调用示例

> // GET请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/location/v1/ip?ip=111.206.145.41&key=[你的key]](https://apis.map.qq.com/ws/location/v1/ip?ip=111.206.145.41&key=%5B%E4%BD%A0%E7%9A%84key%5D)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/location/v1/ip?ip=111.206.145.41&key=请在此输入您的key)

## 27. 智能硬件定位

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/position/location
> 分组：定位服务

### 27.1 概述

本接口提供了根据wifi/基站/蓝牙等信息进行位置定位的能力，也常被称为**网络定位** 或 **后台定位服务**。\
可用于智能硬件、终端，在无法使用腾讯定位SDK的情况下，可由终端系统自行获取定位所需必要信息，调用本服务进行位置定位。

**注**：
申请接口前，请在控制台-[应用管理](https://lbs.qq.com/dev/console/application/mine)中申请KEY。

### 27.2 请求URL

该请求为POST请求

> URL：[https://apis.map.qq.com/ws/location/v1/network](https://apis.map.qq.com/ws/location/v1/network)\
> Method：POST \
> Header：Content-Type:application/json
> \

### 27.3 请求参数

注意：如下定位方式（gps、wifi、基站以及蓝牙）至少需要传入一项定位信息

| 参数 |  | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| key |  | string | 是 | 开发密钥（Key） |
| device_id |  | string | 是 | 设备唯一标识 |
| get_poi |  | number | 否 | 支持返回周边地点（POI），0不返回(默认)，1返回 |
| added_fields |  | string | 否 | 控制返回附加字段，可选值：<br>street 定位点所在道路信息，例：“added_fields”:“street” |
| get_indoor_info |  | number | 否 | 返回室内定位信息，可选值：<br>0[默认] 不返回<br>1返回室内定位信息（高级参数，请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)咨询开通，该功能需要结合腾讯室内地图使用） |
| prefercell |  | number | 否 | 是否基站优先返回，当基站与Wi-Fi定位结果差异较大时，优先采用基站结果，取值：<br>0[默认] 不开启 <br>1 开启 |
| gpsinfo |  | object | 否 | 终端GPS定位信息 |
|  | latitude | number | 否 | GPS 纬度，WGS84 格式，以度为单位，精确到小数点后 6 位 |
|  | longitude | number | 否 | GPS 经度，WGS84 格式，以度为单位，精确到小数点后 6 位 |
|  | altitude | number | 否 | GPS 海拔，单位米 <br>注意：需要传入整型 |
|  | accuracy | number | 否 | GPS 精度，单位米 <br>注意：需要传入整型 |
|  | speed | number | 否 | GPS 速度，单位米，精确到小数点后 1 位 |
|  | bearing | number | 否 | GPS 角度，单位度，正北为 0，顺时针累加，精确到小数点后1 位 |
|  | viewstar | number | 否 | GPS 定位时视野内卫星个数 |
|  | usedstar | number | 否 | GPS 定位时使用的卫星个数 |
| cellinfo |  | object/array | 否 | 基站信息，本参数为对象数组，数组第一项主基站，后续为邻居基站（如果可以获取多个的话），每个基站作为数组中的一个对象<br>**注意：基站信息入参数据类型为number，传入string类型会定位失败** |
|  | mcc | number | 否 | 基站国际码，各制式均传 |
|  | mnc | number | 否 | 基站网络码（本参数在不同制式下代表不同含义）<br>CDMA制式传：sid <br>其它制式均传 ：mnc |
|  | lac | number | 否 | 基站小区号（本参数在不同制式下代表不同含义） <br>GSM制式传：lac <br>CDMA制式传：nid <br>LTE传：tac <br>5G传：tac |
|  | cellid | number | 否 | 基站 ID （本参数在不同制式下代表不同含义） <br>CDMA制式传： bid <br>5G传：nci <br>其它制式均传：cellid |
|  | rss | number | 否 | 基站信号强度，单位 dbm（信噪比） |
| wifiinfo |  | object/array | 否 | wifi信息，参数为对象数组，如果扫描到多个 Wi-Fi 则将所有 Wi-Fi 信息均上报；如果 Wi-FI 只有一个，并且没有 GPS和基站信息时，无法定位。每个wifi作为数据中的一个对象 |
|  | mac | string | 否 | Wi-Fi mac 地址，可用:或-或空，连接每两位 |
|  | rssi | number | 否 | Wi-Fi 信号强度，单位 dbm（信噪比） |
| beaconinfo |  | object/array | 否 | 蓝牙信息，本参数为对象数组，设备周边可获取到多个蓝牙信息，每个作为数组中的一个对象 |
|  | mac | string | 否 | 蓝牙的 mac 地址 |
|  | major | number | 否 | 蓝牙 major |
|  | minor | number | 否 | 蓝牙 minor |
|  | rssi | number | 否 | 蓝牙信号强度 |
|  | time | number | 否 | 蓝牙扫描时间戳，毫秒级 UNIX 时间戳（1970-1-1 至今的毫秒数） |

### 27.4 响应结果

| 名称 |  |  | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  | string | 是 | 对status的描述 |
| request_id |  |  | string | 是 | 本次请求的唯一标识 |
| result |  |  | object | 是 | 请求结果 |
|  | address |  | string | 否 | 定位坐标的所在地址 |
|  | location |  | object | 否 | 定位结果 |
|  |  | latitude | number | 否 | 纬度，以度为单位，精确到小数点后 6 位 |
|  |  | longitude | number | 否 | 经度，以度为单位，精确到小数点后 6 位 |
|  |  | altitude | number | 否 | 海拔，单位米，精确到小数点后 1 位 |
|  |  | accuracy | number | 否 | 精度，单位米，精确到小数点后 1 位 |
|  | ad_info |  | object | 否 | 定位位置的行政区划信息 |
|  |  | adcode | number | 否 | 行政区划代码 |
|  |  | nation | string | 否 | 国家、地区名称 |
|  |  | province | string | 否 | 省名称 |
|  |  | city | string | 否 | 市名称 |
|  |  | district | string | 否 | 区/县名称 |
|  | street |  | object | 否 | 定位位置所在道路信息（通过"added_fields":"street"参数控制返回） |
|  |  | id | string | 否 | 道路ID |
|  |  | title | string | 否 | 道路名 |
|  |  | location | object | 否 | 道路段中心点坐标 |
|  |  | - lat | number | 否 | 纬度 |
|  |  | - lng | number | 否 | 经度 |
|  | pois |  | array | 否 | 通过入参get_poi=1控制返回一条周边地点（POI）信息<br>说明：POI即地点，如一个便利店，往往因其面积较小，其位置一般仅会标为为一个点，而学校、小区等往往面积较大，通常会有一定的地理范围，即所谓AOI，如果所请求的经纬度在AOI内，其距离会为0，且方位描述为“内”，如果是一个面积较小的地点，或不在AOI内，距离会>0，方位描述会为具体方位词，如“东” |
|  |  | id | string | 否 | 地点（POI）唯一标识 |
|  |  | title | string | 否 | 名称 |
|  |  | address | string | 否 | 地址 |
|  |  | category | string | 否 | 地点分类信息 |
|  |  | location | object | 否 | 提示所述位置坐标 |
|  |  | - -lat | number | 否 | 纬度 |
|  |  | - -lng | number | 否 | 经度 |
|  |  | ad_info | object | 否 | 行政区划信息 |
|  |  | - - adcode | number | 是 | 行政区划代码 |
|  |  | - -province | string | 否 | 省 <br>如果当前城市为直辖市，则返回空 \ |
|  |  | - -city | string | 否 | 市，如果当前城市为省直辖县级区划，city与district字段均会返回此城市<br>注：省直辖县级区划adcode第3和第4位分别为9、0，如济源市adcode为41**90**01 |
|  |  | - -district | string | 否 | 区 |
|  |  | _distance | number | 否 | 该POI/AOI到智能硬件定位返回坐标的直线距离 |
|  |  | _dir_desc | string | 否 | 该POI/AOI在智能硬件定位返回坐标的相对方位描述，包括：东、东南、南、西南、西、西北、北、东北、内（输入经纬度在AOI范围内） |
|  | indoor_info |  | object | 否 | 室内定位信息，受输入参数get_indoor_info参数控制返回（高级功能） |
|  |  | bid | string | 否 | 楼宇ID |
|  |  | floor | string | 否 | 楼层，返回"1000" 为表示楼层不可用 |

### 27.5 请求示例

```json
//URL：https://apis.map.qq.com/ws/location/v1/network
//Method：POST
//请求头：content-type:application/json
{
	"key": "<开发者KEY>",
	"device_id": "869896021034807",
	"gpsinfo": {
		"latitude": 39.922049,
		"longitude": 116.513457,
		"altitude": 100,
		"accuracy": 150,
		"bearing": 90,
		"speed": 5.5,
		"viewstar": 9,
		"usedstar": 6
	},
	"cellinfo": [{
			"mcc": 460,
			"mnc": 13824,
			"lac": 3,
			"cellid": 28273,
			"rss": -82
		},
		{
			"mcc": 460,
			"mnc": 13824,
			"lac": 3,
			"cellid": 28274,
			"rss": -91
		}
	],
	"wifiinfo": [{
			"mac": "78a106a5b166",
			"rssi": -81
		},
		{
			"mac": "608f5c66b3f7",
			"rssi": -82
		}
	],
	"beaconinfo": [{
			"mac": "19:18:FC:01:DB:F4",
			"major": 10078,
			"minor": 30859,
			"rssi": -98,
			"time": 1532068218123
		},
		{
			"mac": "19:18:FC:01:DC:24",
			"major": 10078,
			"minor": 30907,
			"rssi": -92,
			"time": 1532068221123
		}
	]
}
```

### 27.6 响应示例

```json
{
    "status": 0,
    "message": "Success",
    "request_id": "b107dee8-e4ac-4353-b21d-03e3709dd0ce",
    "result": {
        "address": "北京市朝阳区朝阳北路101号青年路口",
        "location": {
            "latitude": 39.923306,
            "longitude": 116.518592,
            "altitude": 0,
            "accuracy": 3000
        },
        "ad_info": {
            "adcode": "110105",
            "nation": "中国",
            "province": "北京市",
            "city": "北京市",
            "district": "朝阳区"
        },
        "indoor_info": { //室内定位信息，由输入参数get_indoor_info控制返回
            "bid": "330200216057",
            "floor": "F3"
        }
    }
}
```

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center)

## 28. 坐标转换

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/webServiceTranslate
> 分组：其他服务

### 28.1 概述

实现从其它地图供应商坐标系或标准GPS坐标系，批量转换到腾讯地图坐标系。

### 28.2 请求URL

该请求为GET请求

> [https://apis.map.qq.com/ws/coord/v1/translate](https://apis.map.qq.com/ws/coord/v1/translate)

### 28.3 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-***** |
| locations | 是 | 预转换的坐标，支持批量转换，<br>格式：纬度前，经度后，纬度和经度之间用",“分隔，每组坐标之间使用”;"分隔；<br>locations参数字符符总长度不可超过2048个，经度和纬度小数点后不可超过16位 | locations=39.12,116.83;30.21,115.43 |
| type | 是 | 输入的locations的坐标类型，可选值：<br>1 GPS坐标<br>3 baidu经纬度<br>4 mapbar经纬度\ | type=3 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

### 28.4 响应结果

| 名称 |  | 类型 | 说明 |
| --- | --- | --- | --- |
| status |  | number | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  | string | 对status的描述 |
| locations |  | json array | 坐标转换结果，转换后的坐标顺序与输入顺序一致 |
|  | lat | number | 纬度 |
|  | lng | number | 经度 |

### 28.5 调用示例

> // GET请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/ws/coord/v1/translate?locations=39.12,116.83;30.21,115.43&type=3&key=[你的key]](https://apis.map.qq.com/ws/coord/v1/translate?locations=39.12,116.83;30.21,115.43&type=3&key=%5B%E4%BD%A0%E7%9A%84key%5D)

[前往示例中心 在线体验 ➤](https://lbs.qq.com/dev/console/demo-center?request_url=https://apis.map.qq.com/ws/coord/v1/translate?locations=39.12,116.83;30.21,115.43&type=3&key=请在此输入您的key)

## 29. WMTS 栅格瓦片服务

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/WMTS
> 分组：其他服务

### 29.1 概述

#### 概述

提供以OGC标准的WMTS栅格瓦片服务。
WMTS是OGC组织（开放地理空间信息联盟 Open Geospatial Consortium）制定的一套Web地图瓦片服务（Web Map Tile Service）协议，使得开发者可以在自己的系统中方便的加载来自第三方、符合该协议标准的栅格地图。

![](https://p.qpic.cn/lbsconsole/0/02aadc8bd33e3c102371d645eb5384a8/0)
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。\

### 29.2 GetCapabilities(获取服务的元信息)

#### 请求地址

**基础底图**

```
https://apis.map.qq.com/maptile/base/wmts?
```

**请求示例**

```
https://apis.map.qq.com/maptile/base/wmts?
request=GetCapabilities&
service=WMTS&
key=DXHBZ-B2OAF-*****
```

#### 请求参数

| 参数 | 必选 | 说明 | 示例 |
| --- | --- | --- | --- |
| SERVICE | 是 | 栅格地图固定填写：WMTS（注意为大写） | service=WMTS |
| REQUEST | 是 | 获取元数据信息，固定填写：GetCapabilities | request=GetCapabilities |
| KEY | 是 | 开发者调用服务的身份标识 ，<br>可在控制台[Key管理界面](https://lbs.qq.com/console/mykey.html?console=mykey)自行创建，<br>且需要开启WebServiceAPI功能，并具备该接口权限即可使用 | KEY=DXHBZ-B2OAF-***** |

#### 响应结果

返回标准OGC定义的Capabilities信息（XML格式）

### 29.3 GetTile(获取切片)

#### 请求地址

**基础底图**

```
https://apis.map.qq.com/maptile/base/wmts?
```

**请求示例**

```
https://apis.map.qq.com/maptile/base/wmts?
SERVICE=WMTS&
REQUEST=GetTile&
VERSION=1.0.0&
LAYER=default&
STYLE=default&
FORMAT=image/png&
TILEMATRIXSET=EPSG:3857&
TILEMATRIX=11&
TILEROW=431&
TILECOL=2107&
key=DXHBZ-B2OAF-*****
```

#### 请求参数

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| SERVICE | 是 | 栅格地图固定填写：WMTS（注意为大写） | SERVICE=WMTS |
| REQUEST | 是 | 取图固定填写：GetTile | REQUEST=GetTile |
| VERSION | 否 | 版本号，当前：1.0.0 | VERSION=1.0.0 |
| LAYER | 是 | 图层，目前支持：<br>default：默认 | LAYER=default |
| STYLE | 是 | 样式，目前支持：<br>default：默认 | STYLE=default |
| FORMAT | 是 | 返回格式，目前支持：<br>1. 基础地图、道路与文字标注：image/png\ | FORMAT=image/png |
| TILEMATRIXSET | 是 | 瓦片矩形设置，支持：<br>EPSG:3857 | EPSG:3857 |
| TILEMATRIX | 是 | 缩放级别 | 11 |
| TILEROW | 是 | 行 | 431 |
| TILECOL | 是 | 列 | 2107 |
| KEY | 是 | 开发者调用服务的身份标识 ，<br>可在控制台[Key管理界面](https://lbs.qq.com/console/mykey.html?console=mykey)自行创建，<br>且需要开启WebServiceAPI功能 | key=OB4BZ-D4W3U-***** |

## 30. 动态交通（新：交通路况）

> 原文：https://lbs.qq.com/service/webService/webServiceGuide/dynamic%20traffic
> 分组：其他服务

### 30.1 概述

动态交通服务包含城市路况查询、交通事件查询、实时堵点查询、道路开通封闭信息。\

### 30.2 城市路况查询

查询指定的行政区划内的实时路况信息。支持的行政区划级别最小颗粒度为城市。
该接口适用于政府、车企等行业，并且已经购买或准备购买地图基础数据的用户。对于具备此条件的客户，请点击[服务申请](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)进行商务对接。
注意：本接口不会返回实际道路经纬度点串。
![](https://p.qpic.cn/lbsconsole/0/16283eb053b8330ff4b28861f383320d/0)
#### 服务能力

通过传入指定的行政区划，返回该区域内的实时路况信息，返回的结果支持protobuf二近制格式和json文本格式。
路况状态分为畅通、缓行、拥堵、极度拥堵四个级别。\

### 30.3 交通事件查询

根据行政区划编码查询某一城市区域范围内的交通事件信息。例如交通事故、交通管制、道路施工等。
![](https://p.qpic.cn/lbsconsole/0/5353675ac3325c1faaff8e80190402f5/0)
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。\

### 30.4 实时堵点查询

查询指定城市的实时堵点信息，数据分钟级更新。
![](https://p.qpic.cn/lbsconsole/0/5427851e866a4645a611312a4db8c8cb/0)
**注**：
本服务属于高级付费服务，如需试用请[提交商务合作](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)开通服务试用。\

### 30.5 道路开通封闭信息

提供查询腾讯位置服务指定地区的全量道路开通封闭信息数据的能力。
请求本接口，将返回数据的下载地址（链接1小时有效），开发者下载数据包，对其进行解析获取详细道路开通封闭信息。
该接口适用于政府、车企等行业，并且已经购买或准备购买地图基础数据的用户。对于具备此条件的客户，请点击[服务申请](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)进行商务对接。

注意：本接口不会返回实际道路经纬度点串。
![](https://p.qpic.cn/lbsconsole/0/8465089ecd8a7e9aa60d34c8d52f4722/0)\

## 31. 地点云

> 原文：https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudOverview
> 分组：其他服务
> 收录页面：7 篇（按官网左侧文档树顺序）

### 31.1 概述

地点云，开放了腾讯位置服务地点类的服务端能力，为开发者提供千万级地点(POI)数据存储、搜索、展现与应用的一体化平台。
开发者可通过地点云，结合自有数据，高效、低成本打造出开发者专有的地图应用。

| Head | Head | Head | Head |
| --- | --- | --- | --- |
| ![](http://p.qpic.cn/lbsconsole/0/bd062059cc87c1875d5b39c1528d35f1/0) | ![](http://p.qpic.cn/lbsconsole/0/ea4a8dff5bc2ca984e12ccefa77f5265/0) | ![](http://p.qpic.cn/lbsconsole/0/a4d5a8bb2bb5a5827aafe609685b8560/0) | ![](http://p.qpic.cn/lbsconsole/0/3f67045535e44e09bba9ce69f05444c9/0) |
|  |  |  |  |
| **连锁网点：**<br>如门店地图、售货机地图、门店到<br>店签到、办事网点等。 | **设备、设施分布：**<br>如摄像头、路灯路牌、充电桩位置等。 | **电子围栏应用：\** 多边形围栏施画，搜索/判断坐标所在围栏。 | **社交附近的人：**<br>附近高段位玩家、附近动态等。 |

#### 功能介绍

**存储（表与数据管理）：**

支持千万级数据存储，支持多自定义字段，可视化在线操作，数据批量导入。

![](http://p.qpic.cn/lbsconsole/0/8583a64ea6042008c90d1bc56e5ad81e/0)

**搜索：**

支持周边、区域、矩形范围等多种地理位置搜索条件，支持关键词文本搜索，支持自定义字段条件筛选及自定义排序，支持以上条件组合使用，可实现多样的搜索需求。

| Head | Head | Head | Head |
| --- | --- | --- | --- |
| ![Data](http://p.qpic.cn/lbsconsole/0/a3f0137f399d8ff65269a3419b16a310/0) | ![](http://p.qpic.cn/lbsconsole/0/ad209ddd583fa42bc32c0e3540f4c11e/0) | ![](http://p.qpic.cn/lbsconsole/0/94c700cafdf669dd3ec09848858fd7c9/0) | ![](http://p.qpic.cn/lbsconsole/0/564421c9fe10dfbfdcd591c585c6a1a7/0) |

**一键生成地图：**

提供了组件化的、无须编写代码生成地图的功能，可快捷的嵌入到您的应用中，或者转发给朋友

![](http://p.qpic.cn/lbsconsole/0/ebd3f8d20236f6449d40e3f2bbf94a80/0)

#### 使用限制

目前地点云提供配额如下：

|  | 个人/企业开发者 | 商业授权用户可申请 |
| --- | --- | --- |
| 数据总量 | 10,000条 | 100,000条 |
| 表个数 | 10个 | 30个 |

**日配额与并发限制**
付费获得商业授权后，您的账户配额会默认提升，您可以在控制台->配额管理->账户额度中进行额度分配

| 接口 |  |  | 个人/企业开发者 |  | 商业授权开发者 |  |
| --- | --- | --- | --- | --- | --- | --- |
| - |  |  | **pv（次/天）** | **qps（次/秒）** | **pv（次/天）** | **qps（次/秒）** |
| 数据存储API | 表（结构）查询接口 | /place_cloud/table/list | 10,000 | 5 | 100,000 | 30 |
|  | 创建数据（create）接口 | /place_cloud/data/create | 10,000 | 5 | 100,000 | 30 |
|  | 修改数据（update）接口 | /place_cloud/data/update | 10,000 | 5 | 100,000 | 30 |
|  | 删除（delete）接口 | /place_cloud/data/delete | 10,000 | 5 | 100,000 | 30 |
|  | 数据列表（list）接口 | /place_cloud/data/list | 10,000 | 5 | 100,000 | 30 |
| 云检索API | 城市/区域搜索 | /place_cloud/search/region | 10,000 | 5 | 100,000 | 50 |
|  | 矩形范围搜索 | /place_cloud/search/rectangle | 10,000 | 5 | 100,000 | 50 |
|  | 围栏搜索/匹配 | /place_cloud/search/contain | 10,000 | 5 | 100,000 | 50 |
|  | 周边搜索（圆形范围） | /place_cloud/search/nearby | 10,000 | 5 | 100,000 | 50 |

**注:** 地点云的存储、搜索API包含多个接口，各接口配额相互独立。

### 31.2 基础定义

使用前，需要您对地点云的存储结构、基础定义有所了解，以便您能更快上手。

#### 基础 - 地点云存储结构

地点云就像一套关系型数据库系统，以表（table）为基本存储单元，开发者可创建多张表，以满足不同类型的数据存储、搜索需要。

![](http://p.qpic.cn/lbsconsole/0/1d6943172b40cd67b080e25112f305f9/0)

**表结构（structure）** 由 表名、表ID（table_id，用于调用API使用）以及表字段组成

**字段分为：** 系统字段 和 自定义字段（x field）两类

**a)** 系统字段为地点云预设，不可更改，包含位置数据必须的名称、坐标信息，及功能性字段，如create_time

**b)** 自定义字段（x field）：用户可根据自己业务需要，创建自字义字段，用于存储自定义数据、以及用于个性化搜索条件。自定义字段需要先设置后使用，通过地点云数据管理台进行设置

**地点数据（data）** 以JSON结构体现，每条数据为一个对象，对象中的一级属性为系统字段数据，一级对象x下的子对象为自定义字段数据。

数据示例：

```javascript
{
    "id":"5d378ff96ce89813ed5055de",
    "ud_id":"b3992",
    "title":"河北石家庄正定网点",
    "adress":"河北省石家庄正定市",
    "location":{
        "lat":38.146999,
        "lng":114.5868
    },
    "polygon":"30.638780,114.130858;30.638780,114.131931....",
    "tel":"",
    "create_time":1532153424,
    "update_time":1532153424,
    "x":{   //自定义字段
        "price":2.66,
        "branch_code":"130123"
    }
}
```

#### 数据（字段）定义

如前文所述，每用户可创建多张地点云数据表，而每张表的具体字段结构定义如下。

表中“对应云搜索功能”列出了每个字段可支持的云搜索功能，方便对应，具体见[云搜索API文档](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSearch)。

| 字段 |  | 类型 | 长度 | 必填 | 说明 | 对应云搜索功能 |
| --- | --- | --- | --- | --- | --- | --- |
| id |  | number | 32 | 只读 | 主键/标识，数据创建时自动生成，全库不重复 | 默认可filter，例：<br>filter=id=5d36b87a6ce89813ed439db5 |
| ud_id |  | string | 64 | – | 即自定义ID（user defined id) ，若您已有库表数据ID或编号，可填入此字段，以便关联管理。<br>**唯一性约束：**<br>1.可在建表时设置是否启用ud_id的唯一性约束（表创建后不可更改）<br>2.启用唯一性约束后，ud_id值将不可重复，同时将支持通过ud_id进行数据的更新、删除，否则仅可用于搜索筛选 | 默认可filter，但仅支持等于，例：<br>filter=ud_id=100225 |
| title |  | string | 128 | 必填 | 地点名称 | 默认可keyword文本搜索，例：<br>keyword=中关村 |
| address |  | string | 256 | – | 地址 | 默认可keyword文本搜索，例：<br>keyword=北四环 |
| location |  | object |  | 必填 | 坐标 | 用于周边搜索、矩形范围搜索,<br>例：<br>/search/nearby?location=39,116&radius=5000 |
|  | lat | number |  | 必填 | 纬度 |  |
|  | lng | number |  | 必填 | 经度 |  |
| polygon |  | string |  | – | 多边形轮廓坐标串，格式：<br>**lat,lng;lat,lng;……**<br>限制外接矩形面积小于30万平方公里 （约比广西省稍大） | 可用于围栏搜索匹配（通过坐标查找所在区域），例：<br>/search/contain?location=39,116 |
| tel |  | string | 64 | – | 联系电话，多个电话用半角英文分号;分隔 | 支持全字符筛选，如：<br>filter=tel=“63258661” |
| create_time |  | number |  | 只读 | 创建时间 | 默认可筛选排序，如：<br>filter=create_time>1563870479 |
| update_time |  | number |  | 只读 | 修改时间 | filter=update_time&lt;1563870479 |
| province |  | string |  | 只读 | 省，系统自动生成 | 区域搜索<br>/search/region?region=北京市海淀区 |
| city |  | string |  | 只读 | 市，系统自动生成 |  |
| district |  | string |  | 只读 | 区，系统自动生成 |  |
| adcode |  | number |  | 只读 | 行政区划代码 |  |
| _distance |  | number |  | 只读 | 距离，单位：米，使用distance函数时会返回该字段 |  |
| x |  | object |  | – | 自定义字段：<br>1.须先定义后使用，在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)进行设置，也请参阅[自定义字段](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudOverview#4)说明<br>2.数据为json结构，仅支持一级，不可嵌套子对象<br>3.最多支持30个自定义字段，其中：<br>a.数值(number)型字段，可设支持筛选排序的支持10个<br>b.字符串(string)型字段，可设支持文本搜索的支持5个 | 文本型关键词搜索示例：<br>keyword=中关村<br>数值型筛选示例：<br>filter=x.price&lt;100 |

地点云数据以JSON数据格式体现，其中一级属性为系统字段，x对象下的子级属性为自定义字段，

地点云数据的完整JSON示例：

```javascript
{
    "id":"5d378ff96ce89813ed5055de",
    "ud_id":"1155",
    "title":"北京肯德基西单商场店",
    "address":"北京市西城区西市场景一层",
    "location":{
        "lat":66.1541212,
        "lng":116.126456
    },
    "polygon":"30.638780,114.130858;30.638780,114.131931....",
    "tel":"010-44452248",
    "create_time":1563922425,
    "update_time":1563922425,
    "_distance":324,
    "x":{   //自定义字段
        "price":35,
        "dianping":250,
        "zhuda":"开心乐园餐",
        "url":"https://lbs.qq.com/"
    }
}
```

#### 表结构

数据表结构通过JSON方式描述，包括表名称、表注释以及自定义字段结构，其中系统字段如id,title,location等为系统预置，不会在表结构中出现 。
（通过[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)可管理表结构, 同时为地点云存储API也提供了[表（结构）查询接口](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudDataManage#1)供您使用。）

示例&说明：

```javascript
//以下示例表，有两个自定义字段
{
    "table_id":"5d3581dc6ce89813ed******",   
    //表ID，表的唯一标识，通过API访问数据表时需要使用，表创建后由系统自动生成
    "table_name":"连锁店表",  
    //表名，主要起到备忘、注释的作用，最多支持32个英文字符（16个汉字）
    "unique_ud_id":1
    /*启用ud_id字段唯一性约束，该功能在建表时设置，不可更改，取值：
    0不启用[默认]：ud_id值可为空，可重复，数据更新、删除不可使用用ud_id筛选（云搜索不受影响）
    1启用，启用后，ud_id字段必值不可为空，且值必须唯一，数据更新、删除可使用ud_id做为筛选条件*/
    "data_count":4,            //表中数据条数
    "create_time":1563787740,   //表创建时间
    "update_time":1563789253,  //表修改时间
    //自定义字段的结构，详细参见下文《自定义字段说明》
    "x" : { 
        "price":{                //字段名即对象名
            "type":"number",    //字段类型
            "default":0,         //默认值
            "comment":"价格",  //字段注释，用于备忘
            "is_index":1,        //是否为索引字段
        },
        "description":{
            "type":"string",
            "default":"", 
            "is_index":0
        }
    }
}
```

#### 自定义字段说明

表结构JSON中的x对象下即为自定义字段的设置，x下每个子对象即为一个自定义字段，其参数属性如下：

限制说明：每张表最多可创建30个自字义字段，其中可设置5个文本字段允许关键词搜索，10个数值字段允许筛选排序（is_index）。

| 字段属性 |  |  | 类型 | 说明 |
| --- | --- | --- | --- | --- |
| x |  |  | object | 自定义字段定义，数据型，每个子对象是一个自定义字段 |
|  | x_field_name |  | object | 对象名即字段名，如 price，格式要求： a) 必须为英文、数字或下划线（第1个字段不能为数字）<br>b) 最多64个字符（中文32个）<br>c) 仅支持英文小写<br>d) 同一张表中的自定义字段不可重名 |
|  |  | type | string | 字段类型，可选值：<br>number：数值(double)型<br>string：字符串型，最大可存储4096个字节数据<br>注：字段创建后类型不可修改 |
|  |  | default | string / number | 字段默认值，缺省时：string型为：””，number型为：0<br>注：若修改默认值，之前已有数据的默认值不会被更新 |
|  |  | is_index | number | 数值(number)型字段，该字段是否允许 filter 筛选与排序，取值：<br>1：允许<br>0：[默认]不允许<br>字符(string)型字段，该字段是否允许 keyword(关键词) 搜索，取值：<br>1：允许<br>0：[默认]不允许<br>注：字段创建后本参数不可修改 |
|  |  | comment | string | 字段注释，便于记忆与识别，最多256个字符（128个中文字符） |
|  |  | create_time | number | 字段创建时间，创建后系统自动生成 |
|  |  | update_time | number | 字段修改时间（指结构，不是数据） |

### 31.3 使用三步走

地点云的使用可分为三步：

(**1**)创建数据表 -> (**2**)存入数据 -> (**3**)使用云搜索与地图生成

#### 第1步：创建数据表

**创建数据表：** 请登录[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)，点击创建数据表，弹出如下界面：

![](https://mapapi.qq.com/web/placeCloud-icon/creat_table.png)

**ud_id唯一性约束：**

复选框（启用自定义ID列）用来设置对应表的ud_id，ud_id即自定义ID（user defined id) ，是地点云数据表的系统字段，若您已有库表数据ID或编号，可在插入数据时填入此字段，以便关联管理。

注意：
1、当您启用唯一约束后，该字段值将不可重复，且不可为空。
2、目前该功能需要在创建表时设置，且创建后将不可更改。

**设置自定义字段**

数据表创建好后会显示在我的数据中，设置自定义字段可以在[官网控制台](https://lbs.qq.com/dev/console/home) -> 数据管理 -> 我的数据 中，点击操作按钮，选择[管理数据]进入地点云表。

![](https://p.qpic.cn/lbsconsole/0/41a8d5b8c73ef9c93cdad4eb813a8813/0)
在地点云表中，点击 **[自定义字段设置]** 按钮打开界面，然后根据您的业务需要进行设置。

![](https://mapapi.qq.com/web/placeCloud-icon/custom_key.png)
其中“可搜索”是针对云搜索功能，代表该字段可进行关键词搜索（字符型字段）或者可进行筛选与排序（数值型字段），详细可参见[云搜索API文档](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSearch)

![](http://p.qpic.cn/lbsconsole/0/5d7b14ad948bc80f148c2b1be4853f22/0)

#### 第2步：存入地点数据

可通过三种方式存将数据存入云数据表中：

**1.** 您可在数据管理界面，可视化创建地点数据、标记地点位置、施画多边形围栏范围，以及设置各字段值。

![](http://p.qpic.cn/lbsconsole/0/20e61b203fab6b5755fb32df13af5e48/0)

**2.** 也可通过批量导入功能，将您的本地数据表（excel/csv）文件，一次上传到地点云表中。

![](http://p.qpic.cn/lbsconsole/0/4c6db10a370090238bdb07d61f1ae168/0)

**3.** 利用云存储API，通过接口的方式对数据进行增、删除、改操作，可详见[云存储API文档](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudDataManage)

```javascript
// 接口URL：
https://apis.map.qq.com/place_cloud/data/create
```

存入地点数据后，地点云会自动生成空间索引，您即可使用云搜索功能了。

（注：索引生成会有一定耗时，并非立即可搜索到）

#### 第3步：云搜索与结果展现

**云搜索API + 地图JsAPI/SDK打造个性化应用**

![](http://p.qpic.cn/lbsconsole/0/d9c484f92da9b0d32ecf925786a08226/0)

云搜索API（[详细可参见文档](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSearch)）：

a. 支持周边搜索、区域搜索、矩形范围搜索多种地理位置条件；

b. 支持地理围栏搜索/匹配，支持关键词文本搜索；

c. 支持自定义自段条件筛选及自定义排序；

d. 支持多条件组件使用，可实现丰富的搜索需求。

云搜索API以WebService接口的形式提供给您，通过 HTTP/HTTPS GET 方法传入搜索条件，返回结构化搜索结果（JSON），可结合Web平台的地图[JavascriptAPI GL](https://lbs.qq.com/webApi/javascriptGL/glGuide/glOverview) 或 移动端[Android SDK](https://lbs.qq.com/android_v1/index.html) / [iOS SDK](https://lbs.qq.com/ios_v1/index.html)实现的搜索结果呈现。

**地图一键生成**

在数据管理台中，我们提供了组件化的、无须编写代码生成地图的功能，可快捷的嵌入到您的应用中，或者转发给朋友。

![](http://p.qpic.cn/lbsconsole/0/279bd1360c151e9b25ac742771952307/0)

**关于Key：**

无论是调用云搜索API 还是生成地图时，都需要一个key，它是访问您云数据的一把钥匙，访问权限分为读取和写入两种，可针对各表独立设置，权限被赋予到key之上，生成地图使用的key必须是只具备读取权限的key

1.如果您还没有key，可进入：[key管理](https://lbs.qq.com/dev/console/key/manage)进行创建，并勾选开启WebServiceAPI功能；

2.key访问权限设置

方法一：在官网控制台进行设置，进入[官网控制台](https://lbs.qq.com/dev/console/home) -> 数据管理 -> 我的数据 中，点击操作按钮，选择[API权限]进行设置。

![](https://p.qpic.cn/lbsconsole/0/c4574e445c5fd7550f4eba42e772c1f6/0)
方法二：在对应的地点云表中进行设置，进入[官网控制台](https://lbs.qq.com/dev/console/home) -> 数据管理 -> 我的数据 中，点击操作按钮，选择[管理数据]进入地点云表。

![](https://p.qpic.cn/lbsconsole/0/41a8d5b8c73ef9c93cdad4eb813a8813/0)
在地点云表中选择[API权限]进行设置。
![](https://mapapi.qq.com/web/placeCloud-icon/cloud_data_2.png)

点击[API权限]后弹出如下界面，可以给对应的key配置权限（**注**：每个表最多支持绑定5个key）。
![](http://p.qpic.cn/lbsconsole/0/0e543bb38e60b7ca7b5ecb1315d04938/0)

### 31.4 云存储API

#### 表（结构）查询接口

请求url

> [https://apis.map.qq.com/place_cloud/table/list](https://apis.map.qq.com/place_cloud/table/list) // GET请求

**请求参数(Get请求)**

| 参数 | 必填 | 备注 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发者key：<br>您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 | key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-****** |
| table_id | 否 | 表ID，表的唯一标识，缺省则返回所有有权访问的表信息<br>（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） | table_id=5d3581dc6ce89813e****** |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

响应结果（json格式）

```javascript
// GET请求地址
https://apis.map.qq.com/place_cloud/table/list?key=开发者Key&table_id=5d3581dc6ce89813ed****** 
 
 
//响应示例：
{
    "status": 0,        //状态码，0为成功，非0为请求失败
    "message": "成功",  //对请求结果的描述信息
    "result": {
        "tables": [     //查询到的有权访问的表及其结构
            {
                "create_time": 1563787740,  //表创建时间
                "data_count": 4,            //表中数据量
                "table_id": "5d3581dc6ce89813e******",  //表ID（table_id）
                "table_name": "营业网点",   //表名
                "unique_ud_id": 1,          //启用ud_id唯一性约束
                "update_time": 1563789253,  //表修改时间
                "x": {           //自定义字段
                    "price": {    //字段price的定义
                        "comment": "人均消费",      //字段注释（用于备忘）
                        "create_time": 1563789253,  //字段创建时间
                        "default": 0,      //默认值
                        "is_index": 0,     //是否为云搜索筛选排序字段（数值型）
                        "type": string,    //字段类型为数值
                        "update_time": 1563789253   //字段更新时间
                    }
                }
            }
        ]
    }
}
```

#### 创建数据（create）接口

通过本接口，可向地点云指定数据表存入一条或多条数据

**请求URL**

> [https://apis.map.qq.com/place_cloud/data/create](https://apis.map.qq.com/place_cloud/data/create) // POST请求\
> // 请求头：content-type:application/json

**请求参数(Post请求)**

| 参数名 | 类型 | 必填 | 备注 |
| --- | --- | --- | --- |
| key | string | 必 | 开发者key：<br>您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 |
| table_id | string | 必 | 表id，即表的唯一标识<br>（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） |
| data | array | 必 | 每个数组项为一条数据(最多可一次请求创建20条)，<br>参见 [数据（字段）定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2) |

缺失坐标时通过地址（address）自动计算：

地点云数据中location（坐标）为必填字段，但当您的数据只有地址(address)而无location(坐标)时，服务会调用地址解析服务通过address计算坐标，为保证坐标尽可能准确，结果会取可信度与精度较高的结果（reliabylity>=7且level>=8，可参考：[地址解析服务文档](https://lbs.qq.com/service/webService/webServiceGuide/webServiceGeocoder)），未达到这一标准的结果将无法创建成功。

**请求示例**

```javascript
// POST请求地址
https://apis.map.qq.com/place_cloud/data/create    
// 请求头：content-type:application/json
 
//Post方法提交数据
{
    "key":"开发者Key",
    "table_id":"5d3581dc6ce89813e******",
    "data":[
        {//第1条数据
            "ud_id":"156985",
            "title":"海淀区苏州街营业部",
            "location":{
                "lat":39.983988,
                "lng":116.307709
            },
            "polygon":"",//格式：lat1,lng1;lat2,lng2;lat3,lng3...  至少传入3个点，最后一个点后不要设置“;”
            "x":{
                "price":-1  //自定义字段值
            }
        },
        {//第2条数据
            "ud_id":"156966",
            "title":"海淀区黄庄营业部",
            "address":"北京市海淀区海淀南路24号院",
            //数据中无坐标信息，系统将根据address自动解析坐标
            "x":{
                "price":15.6
            }
        }
        //最多可一次创建20条数据，以下省略...
    ]
}
```

**响应结果（json格式）**

```javascript
{
    "status": 0,  //状态码，0为请求成功，非0为错误（可关注message具体内容）
    "message": "成功",  //请求结果信息
    "result": {
        "count": 1,  //创建成功的数据条数
        "failure": [  //创建失败的数据信息（您可根据其错误信息进行更正）
            {
                "message": "自定义字段不存在或类型不匹配: price",  //创建该条数据时产生的错误信息
                "row_idx": 2,   //该条数据在data数组中的下标位置（从0开始）
                "status": 306,   //错误码
                "ud_id": "156966"  //自定义id
            }
        ],
        "success": [ //创建成功的数据
            {
                "id": "5d3770b96ce89813ed5055be", //数据创建成功，返回系统生成的唯一标识（id）
                "row_idx": 0,   //该条数据在data数组中的下标位置（从0开始）
                "ud_id": "156985"  //自定义id
            }
        ]
    }
}
```

#### 修改数据（update）接口

通过本接口，可对指定单条数据进行修改，也可对一组id或ud_id的数据统一修改指定字段值。

**请求URL**

> [https://apis.map.qq.com/place_cloud/data/update](https://apis.map.qq.com/place_cloud/data/update) // POST请求\
> // 请求头：content-type:application/json

**请求参数(Post请求)**

| 参数名 | 类型 | 必填 | 备注 |
| --- | --- | --- | --- |
| key | string | 必 | 开发者key：<br>您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 |
| table_id | string | 必 | 表id，即表的唯一标识<br>（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） |
| data | object | 必(object与array二选一 ) | 要改成的新值，data为对象，一次可修改多个字段<br>结构可参见 [数据（字段）定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2) |
|  | array |  | 要改成的新值，data为数组，一次可修改多个对象的多个字段<br>根据每条数据的id或ud_id（ud_id要启用唯一性约束），对数据进行更新，最多支持修改20条<br>结构可参见 [数据（字段）定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2) |
| filter | string | 必（data为object时） | 修改条件，目前最多一次修改20条，**仅data为object时生效**。<br>1.目前仅只支持filter=id in(“id_string1”,“id_string2”,“id_string3”) 条件表达式<br>2.当表[ud_id启用唯一性约束后](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSteps#1)，可使用filter=ud_id in(“aaa”,“bbb”) 条件更新数据<br>（id与ud_id为字符型字段，注意加""） |
| upsert | number | 选 | 是否采用upsert方式更新数据，**仅data为arrary时生效**，取值：<br>0：否(默认)，通过id或ud_id作为唯一标识，对已存在数据进行更新，不存在的则忽略<br>1：是，通过id或ud_id作为唯一标识，对已存在数据进行更新，对不存在的进行创建 |

**请求示例（data为object）**

```javascript
// POST请求地址
https://apis.map.qq.com/place_cloud/data/update    
 
// 请求头：content-type:application/json
 
//Post body
{
    "key":"开发Key",
    "table_id":"5d3581dc6ce89813ed******",
    "data": {  
        "tel" :"010-63258661",  //修改系统字段tel（电话）值
        "location":{
            "lat":39.328485,    //修改经纬度
            "lng":116.587498 
        },
        "x":{
            "price":15.6  //修改自定义字段值
        }
    },
    "filter": "ud_id in(\"100225\",\"100665\",\"P643F\")" //指定修改条件
}
```

**响应结果（json格式）**

```javascript
{
    "status": 0,   //状态码，0代表成功，非0为失败
    "message": "成功",   //对status值的描述
    "result": {
        "count": 2   //本次请求被修改的数据条数
    }
}
```

**请求示例（data为array）**

```javascript
// POST请求地址
https://apis.map.qq.com/place_cloud/data/update    
 
// 请求头：content-type:application/json
 
//Post body
{
    "key":"开发Key",
    "table_id":"5d3581dc6ce89813ed******",
    "upsert":0,
    "data": [
        {
            "tel" :"010-63258661",  //修改系统字段tel（电话）值
            "location":{
                "lat":39.328485,    //修改经纬度
                "lng":116.587498
            },
            "x":{
                "price":15.6  //修改自定义
            }
        },
        {
            "tel" :"010-63258662",  //修改系统字段tel（电话）值
            "location":{
                "lat":39.367677,    //修改经纬度
                "lng":116.508919
            },
            "x":{
                "price":15  //修改自定义
            }
        }，
        ...
        //省略，最多支持20条
    ]
}
```

**响应结果（json格式）**

```javascript
{
    "status": 0,  //状态码，0为请求成功，非0为错误（可关注message具体内容）
    "message": "成功",  //请求结果信息
    "result": {
        "count": 1,  //操作成功的数据条数
        "failure": [  //操作失败的数据信息（您可根据其错误信息进行更正）
            {
                "id": "bdca7e4283f81edb4b11dbc3a8ff1e"  //id
                "ud_id": "156966"  //自定义id
                "message": "自定义字段不存在或类型不匹配: price",  //该条数据时产生的错误信息
                "row_idx": 2,   //该条数据在data数组中的下标位置（从0开始）
                "status": 306,   //错误码

            }
        ],
        "success": [ //操作成功的数据
            {
                "id": "5d3770b96ce89813ed5055be", //数据创建成功，返回系统生成的唯一标识（id）
                "ud_id": "156985"  //自定义id
                "row_idx": 0,   //该条数据在data数组中的下标位置（从0开始）
                "action_type":0     //操作类型：0更新，1创建
            },
            {
                "id": "5d3770b9612345678912356", //数据列新成功，该id由用户指定
                "ud_id": "156985"  //自定义id
                "row_idx": 2,   //该条数据在data数组中的下标位置（从0开始）
                "action_type":1     //操作类型：0更新，1创建
            }
        ]
    }
}
```

#### 删除（delete）接口

通过本接口，可一次删除多条(一组id或ud_id的)数据，使用时请谨慎。

**请求URL**

> [https://apis.map.qq.com/place_cloud/data/delete](https://apis.map.qq.com/place_cloud/data/delete) // POST请求\
> // 请求头：content-type:application/json

**请求参数(Post请求)**

| 参数名 | 类型 | 必填 | 备注 |
| --- | --- | --- | --- |
| key | string | 必 | 开发者key：<br>您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 |
| table_id | string | 必 | 表id，即表的唯一标识<br>（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） |
| filter | string | 必 | 删除条件，目前最多一次删除20条<br>1.目前仅只支持filter=id in(“id_string1”,“id_string2”,“id_string3”) 条件表达式<br>2.当表[ud_id启用唯一性约束后](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSteps#1)，可使用filter=ud_id in(“aaa”,“bbb”) 条件更新数据<br>（id与ud_id为字符型字段，注意加""） |

**请求示例**

```javascript
// POST请求地址
https://apis.map.qq.com/place_cloud/data/delete    
 
// 请求头：content-type:application/json
 
//Postbody
{
    "table_id": "5d3581dc6ce89813ed******",
    "key": "开发者key",
    "filter": "id=\"5d7241bcbbad30656344ff03\""
}
```

**响应结果（json格式）**

```javascript
{
    "status": 0,   //状态码，0代表成功，非0为失败
    "message": "成功",   //对status值的描述
    "result": {
        "count": 1   //本次请求被修改的数据条数
    }
}
```

#### 数据列表（list）接口

本接口访问地点云存储中的数据，通过翻页可遍历全表数据，可用于显示数据列表 或 数据导出。

注：与地点云搜索不同，地点云搜索因生成索引需要一定耗时，刚刚存入的数据一般不会马上可搜索到，而本接口直接访问云存储内容，存入数据即时可见，但本接口不提供搜索与筛选条件。

**请求URL**

> [https://apis.map.qq.com/place_cloud/data/list](https://apis.map.qq.com/place_cloud/data/list) // GET请求

**请求参数(GET请求)**

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发者key：<br>您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 | key=EITBZ-OPYAV-*** |
| table_id | 是 | 表id，即表的唯一标识<br>（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） | table_id=5d3581dc6ce89813****** |
| fields | 否 | 指定返回字段：返回文本数据大小对性能影响较大，建议只获取需要的字段 | fields=title,address,location,x.abc |
| orderby | 否 | 设置排序规则，支持按id排序(近似于创建时间)：<br>升序：orderby=id<br>降序：orderby=id desc（最新创建靠前） | orderby=id desc |
| page_size | 否 | 每页条目数，最大值&lt;=200,默认返回10条 | page_size=10 |
| page_next | 否 | 下页页码（推荐此方法获取全表数据）<br>在请求第1页时不传page_index，返回结果中会有一个"page_next"的值，在请求第2页时，将其作为入参page_next的值，获取第2页数据，同理直到获取全表数据<br>注：本参数优先级高于page_index | page_next=5db7b09cc600fb7f12528fed |
| page_index | 否 | 第x页，默认第1页（优先级低于page_next），<br>注：在表数据量较大时可能耗时过高带来超时，建议使用page_next | page_index=2 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**响应结果（json格式）**

| 参数名 |  | 类型 | 说明 |
| --- | --- | --- | --- |
| status |  | number | 状态码，0代表成功，非0为请求失败 |
| message |  | string | 对status的描述。 |
| result |  | object |  |
|  | count | number | 查询结果总条数，可用于计算分页数 |
|  | data | array | 结果数据 |

**调用示例：**

> // 请求示例（GET方法）\
> [https://apis.map.qq.com/place_cloud/data/list?table_id=5d3581dc6ce89813ed0b2cbd&orderby=id&page_index=1&page_size=20&key=开发Key](https://apis.map.qq.com/place_cloud/data/list?table_id=5d3581dc6ce89813ed0b2cbd&orderby=id&page_index=1&page_size=20&key=%E5%BC%80%E5%8F%91Key)

```json
// 响应示例
{
    "status": 0,
    "message": "成功",
    "result": {
        "count": 3,  //查询结果总条数，可用于计算分页数
        "data": [
            {
                "adcode": 110108,
                "address": "北京市海淀区北四环西路66号",
                "city": "北京市",
                "create_time": 1563914425,
                "district": "海淀区",
                "id": "5d3770b96ce89813ed5055be",
                "location": {
                    "lat": 39.983988,
                    "lng": 116.307709
                },
                "polygon": "",
                "province": "北京市",
                "tel": "",
                "title": "海淀区苏州街营业部",
                "ud_id": "156985",
                "update_time": 1563914425,
                "x": {
                    "price": "no price"
                }
            },
            //其它内容省略...
        ],
        "page_next": "5e8194bf644c8a2d5d70e51c" /* 下页页码：
            在请求第1页时不传page_index时返回（详细请参阅输入参数说明），page_next将为空""时代表翻到了最后一页 */
    }
}
```

### 31.5 云搜索API

#### 周边搜索（圆形范围）

![](http://p.qpic.cn/lbsconsole/0/02e74f0e941d025a03082583fc75ebab/0)

**请求url**

> [https://apis.map.qq.com/place_cloud/search/nearby](https://apis.map.qq.com/place_cloud/search/nearby) // GET请求

**请求参数(Get请求)**

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | **是** | 开发者key：<br>1. 您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>2. Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 | key=EITBZ-OPYAV-*** |
| table_id | **是** | 表id，即表的唯一标识（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） | table_id=5d3581dc6ce89813ed***** |
| location | **是** | 搜索中心点坐标 | location=39.976194,116.317987 |
| radius | **是** | 半径，单位：米，默认5,000米，取值范围最小1米，最大支持20,000米，<br>参数值超过20,000米时，只返回20,000米内的数据 | radius=3000 |
| spatial_rel | 否 | 空间搜索方式，取值：<br>0 [默认]搜索指定范围内的POI点(location，图1)<br>1 搜索指定范围内的POI面(polygon，图2)，包括：相交、包含<br>![](http://p.qpic.cn/lbsconsole/0/369d429082bfc01fcaf07f40645f35af/0) | spatial_rel=1 |
| auto_extend | 否 | 当前范围无结果时，是否自动扩大搜索，取值：<br>0 [默认]不自动扩大范围<br>1 自动扩大范围：当radius设置小于5,000米且搜索无结果 时，会扩大到 5,000米，再无结果时会自动扩展到10,000米 | auto_extend=1 |
| keyword | 否 | 搜索关键字：<br>对基础字段 title,address 和 x(自定义字段)下用户指定的最多5个string型字段进行文本搜索 | keyword=男装 |
| keyword_fields | 否 | 指定keyword搜索字段：<br>传入指定字段名，keyword只对指定字段内容进行检索，指定字段必须为基础可检索字段和文本可检索自定义字段（多字段之间使用逗号分隔）<br>缺省此参数时，默认对基础可检索字段和文本可检索自定义字段进行检索 | keyword_fields=title,address,x.keyword |
| filter | 否 | 按字段值筛选，支持设置为可搜索的自定义number型字段及预设可搜索的系统字段（[详见数据定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2)）<br>1. 支持多条件and<br>2. 支持 number 型 可搜索字段：<br>a) 基本条件表达式：<br>&lt;>,=,>=,&lt;=,>,&lt;<br>b) in枚举表达式<br>例：filter=id in(111,222,333) <br>3. 支持 string 型 可检索字段 = 和 in 条件，例：<br>x.source=“tencent” 及 x.source in(“tencent”) <br>4. 系统字段id及ud_id筛选：<br>id in(“11”,“22”,“33”) 及 ud_id in(“aa”,“bb”,“cc”)<br>注：id及ud_id为字符型字段，筛选值要加引号""<br>5. 系统字段create_time和update_time筛选，如：<br>create_time>1630479360 | 例1：<br>filter=x.price>100 and x.price&lt;300 and x.star=5<br>例2：<br>filter=x.floor=5 and x.type in(1,2,3,4) and x.star>=4 |
| orderby | 否 | 排序方式：<br>1. 指定自定义字段排序<br>要求必须为数值型is_index字段，格式：<br>x.fields asc或desc： (默认)asc升序，desc为倒序<br>2. 系统字段create_time和update_time排序<br>3. 距离函数排序<br>orderby=distance(lat,lng) //按与此坐标近到远排序<br>注意：指定不存在的字段或非数值字段系统将动忽略（不生效） | orderby=distance(39.908491,116.374328),x.xingji desc,x.price |
| fields | 否 | 指定返回字段：返回文本数据大小对性能影响较大，建议只获取需要的字段 | fields=title,address,location,x.abc |
| page_size | 否 | 每页条数：默认10条，最大支持200条 | page_size=10 |
| page_index | 否 | 页码，默认第1页 | page_index=2 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**调用示例：**

> // 请求示例（GET方法）\
> [https://apis.map.qq.com/place_cloud/search/nearby?keyword=营业部西城区&location=39.940567,116.343687&radius=1000&auto_extend=1&filter=x.price>18 and x.price&lt;=20 and x.star>=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=开发者key](https://apis.map.qq.com/place_cloud/search/nearby?keyword=营业部西城区&location=39.940567,116.343687&radius=1000&auto_extend=1&filter=x.price>18 and x.price<=20 and x.star>=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

```javascript
//响应示例：
{
    "status": 0,
    "message": "成功",
    "result": {
        "count": 2,   //搜索结果总条数，可用于计算分页数
        "data": [    //搜索结果
            {
                "adcode": 110102,
                "address": "中国北京市北京市西城区白云观街9号",
                "city": "北京市",
                "create_time": 1563922425,
                "district": "西城区",
                "id": "5d378ff96ce89813ed5055de",
                "location": {
                    "lat": 39.901309,
                    "lng": 116.343307
                },
                "polygon": "",
                "province": "北京市",
                "tel": "",
                "title": "白云观营业部",
                "ud_id": "9999",
                "update_time": 1563924423,
                "x": {
                    "price": 15,
                    "star": 2,
                    "type": "abc"
                },
                "_distance": 800
            },
            //其它结果省略...
        ]
    }
}
```

#### 区域搜索

![](http://p.qpic.cn/lbsconsole/0/6751cc691aa6a97c8bea9beb9afa6967/0)

**请求url**

> [https://apis.map.qq.com/place_cloud/search/region](https://apis.map.qq.com/place_cloud/search/region) // GET请求

**请求参数(Get请求)**

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | **是** | 开发者key：<br>1. 您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>2. Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 | key=EITBZ-OPYAV-*** |
| table_id | **是** | 表id，即表的唯一标识（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） | table_id=5d3581dc6ce89813ed******* |
| region | **是** | 搜索区域名称，格式要求：省,市,区（逗号分割）<br>支持行政区划代码（adcode） | region=北京市,海淀区<br>region=130681 |
| keyword | 否 | 搜索关键字：<br>对基础字段 title,address 和 x(自定义字段)下用户指定的最多5个string型字段进行文本搜索 | keyword=北四环 |
| keyword_fields | 否 | 指定keyword搜索字段：<br>传入指定字段名，keyword只对指定字段内容进行检索，指定字段必须为基础可检索字段和文本可检索自定义字段（多字段之间使用逗号分隔）<br>缺省此参数时，默认对基础可检索字段和文本可检索自定义字段进行检索 | keyword_fields=title,address,x.keyword |
| filter | 否 | 按字段值筛选，支持设置为可搜索的自定义number型字段及预设可搜索的系统字段（[详见数据定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2)）<br>1. 支持多条件and<br>2. 支持 number 型 可搜索字段：<br>a) 基本条件表达式：<br>&lt;>,=,>=,&lt;=,>,&lt;<br>b) in枚举表达式<br>例：filter=id in(111,222,333) <br>3. 支持 string 型 可检索字段 = 和 in 条件，例：<br>x.source=“tencent” 及 x.source in(“tencent”) <br>4. 系统字段id及ud_id筛选：<br>id in(“11”,“22”,“33”) 及 ud_id in(“aa”,“bb”,“cc”)<br>注：id及ud_id为字符型字段，筛选值要加引号""<br>5. 系统字段create_time和update_time筛选，如：<br>create_time>1630479360 | 例1：<br>filter=x.price>100 and x.price&lt;300 and x.star=5<br>例2：<br>filter=x.floor=5 and x.type in(1,2,3,4) and x.star>=4 |
| orderby | 否 | 排序方式：<br>1. 指定自定义字段排序<br>要求必须为数值型is_index字段，格式：<br>x.fields asc或desc： (默认)asc升序，desc为倒序<br>2. 系统字段create_time和update_time排序<br>3. 距离函数排序<br>orderby=distance(lat,lng) //按与此坐标近到远排序<br>注意：指定不存在的字段或非数值字段系统将动忽略（不生效） | orderby=distance(39.908491,116.374328),x.xingji desc,x.price |
| fields | 否 | 指定返回字段：返回文本数据大小对性能影响较大，建议只获取需要的字段 | fields=title,address,location,x.abc |
| page_size | 否 | 每页条数：默认10条，最大支持200条 | page_size=10 |
| page_index | 否 | 页码，默认第1页 | page_index=2 |
| output | 否 | 返回格式：支持json(默认)及jsonp<br>使用jsonp时，必须设置callback | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**调用示例：**

> // 请求示例（GET方法）\
> [https://apis.map.qq.com/place_cloud/search/region?region=北京海淀&keyword=北四环&filter=x.price>15 and x.star=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=开发者key](https://apis.map.qq.com/place_cloud/search/region?region=北京海淀&keyword=北四环&filter=x.price>15 and x.star=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

```javascript
//响应示例：
{
    "status": 0,
    "message": "成功",
    "result": {
        "count": 2,   //搜索结果总条数，可用于计算分页数
        "data": [
            {
                "adcode": 110108,
                "address": "北京市海淀区北四环西路66号",
                "city": "北京市",
                "create_time": 1563914425,
                "district": "海淀区",
                "id": "5d3770b96ce89813ed5055be",
                "location": {
                    "lat": 39.983988,
                    "lng": 116.307709
                },
                "polygon": "",
                "province": "北京市",
                "tel": "",
                "title": "海淀区苏州街营业部",
                "ud_id": "156985",
                "update_time": 1563924044,
                "x": {
                    "price": 18,
                    "star": 3,
                    "type": "快件平信"
                }
            },
            //其它结果省略...
        ]
    }
}
```

#### 矩形范围搜索

![](http://p.qpic.cn/lbsconsole/0/0e5aa19722aa37f8734dd872d3c8a257/0)

**请求url**

> [https://apis.map.qq.com/place_cloud/search/rectangle](https://apis.map.qq.com/place_cloud/search/rectangle) // GET请求

**请求参数(Get请求)**

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | **是** | 开发者key：<br>1. 您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>2. Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 | key=EITBZ-OPYAV-*** |
| table_id | **是** | 表id，即表的唯一标识（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） | table_id=5d3581dc6ce89813e****** |
| rectangle | **是** | 矩形范围由左下（西南）和右上（东北）两个坐标表达，格式：<br>lat,lng&lt;左下/西南>;lat,lng&lt;右上/东北>，<br>限制：参数字符长度&lt;=64个（建议经纬度坐标保留8位以下） | rectangle=39.905444,116.319157;39.921244,116.337696 |
| spatial_rel | 否 | 空间搜索方式，取值：<br>0 [默认]搜索指定范围内的POI点(location，图1)<br>1 搜索指定范围内的POI面(polygon，图2)，包括：相交、包含<br>![](http://p.qpic.cn/lbsconsole/0/aa2ce5190912b95a4e492f92844bb26d/0) | spatial_rel=1 |
| keyword | 否 | 搜索关键字：<br>对基础字段 title,address 和 x(自定义字段)下用户指定的最多5个string型字段进行文本搜索 | keyword=北四环 |
| keyword_fields | 否 | 指定keyword搜索字段：<br>传入指定字段名，keyword只对指定字段内容进行检索，指定字段必须为基础可检索字段和文本可检索自定义字段（多字段之间使用逗号分隔）<br>缺省此参数时，默认对基础可检索字段和文本可检索自定义字段进行检索 | keyword_fields=title,address,x.keyword |
| filter | 否 | 按字段值筛选，支持设置为可搜索的自定义number型字段及预设可搜索的系统字段（[详见数据定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2)）<br>1. 支持多条件and<br>2. 支持 number 型 可搜索字段：<br>a) 基本条件表达式：<br>&lt;>,=,>=,&lt;=,>,&lt;<br>b) in枚举表达式<br>例：filter=id in(111,222,333) <br>3. 支持 string 型 可检索字段 = 和 in 条件，例：<br>x.source=“tencent” 及 x.source in(“tencent”) <br>4. 系统字段id及ud_id筛选：<br>id in(“11”,“22”,“33”) 及 ud_id in(“aa”,“bb”,“cc”)<br>注：id及ud_id为字符型字段，筛选值要加引号""<br>5. 系统字段create_time和update_time筛选，如：<br>create_time>1630479360 | 例1：<br>filter=x.price>100 and x.price&lt;300 and x.star=5<br>例2：<br>filter=x.floor=5 and x.type in(1,2,3,4) and x.star>=4 |
| orderby | 否 | 排序方式：<br>1. 指定自定义字段排序<br>要求必须为数值型is_index字段，格式：<br>x.fields asc或desc： (默认)asc升序，desc为倒序<br>2. 系统字段create_time和update_time排序<br>3. 距离函数排序<br>orderby=distance(lat,lng) //按与此坐标近到远排序<br>注意：指定不存在的字段或非数值字段系统将动忽略（不生效） | orderby=distance(39.908491,116.374328),x.xingji desc,x.price |
| fields | 否 | 指定返回字段：返回文本数据大小对性能影响较大，建议只获取需要的字段 | fields=title,address,location,x.abc |
| page_size | 否 | 每页条数：默认10条，最大支持200条 | page_size=10 |
| page_index | 否 | 页码，默认第1页 | page_index=2 |
| output | 否 | 返回格式：支持json(默认)及jsonp<br>使用jsonp时，必须设置callback | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**调用示例：**

> // 请求示例（GET方法）\
> [https://apis.map.qq.com/place_cloud/search/rectangle?keyword=酒店&rectangle=39.907293,116.368935;39.914996,116.379321&filter=x.price>100 and x.xingji>=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=开发者key](https://apis.map.qq.com/place_cloud/search/rectangle?keyword=酒店&rectangle=39.907293,116.368935;39.914996,116.379321&filter=x.price>100 and x.xingji>=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

```javascript
//响应示例：
{
    "status": 0,
    "message": "成功",
    "result": {
        "count": 2,   //搜索结果总条数，可用于计算分页数
        "data": [       //搜索结果数组
            {
                "adcode": 110102,
                "address": "中国北京市北京市西城区三里河路52号",
                "city": "北京市",
                "create_time": 1563870479,
                "district": "西城区",
                "id": "5d36c50f6ce89813ed43c5ea",
                "location": {
                    "lat": 39.911613,
                    "lng": 116.33581400000001
                },
                "polygon": "",
                "province": "北京市",
                "tel": "010-63258661",
                "title": "三里河营业部",
                "ud_id": "100665",
                "update_time": 1563924416,
                "x": {
                    "price": 20,
                    "star": 4,
                    "type": "速递"
                }
            },
            //其它内容省略
        ]
    }
}
```

#### 围栏搜索

围栏搜索作用于地点云数据中的Polygon（轮廓范围）字段，通过一个坐标点，搜索其所在地点的面状范围。

可用于场景诸如：精准查找附近支持上门服务覆盖的门店，可用于判断某坐标是否在园区内，也可用于终端、运动状态的设备判断触发电子围栏事件等场景。

![](http://p.qpic.cn/lbsconsole/0/d889fab9ac5ae490651b5d7db1f502f3/0)

**请求url**

> [https://apis.map.qq.com/place_cloud/search/contain](https://apis.map.qq.com/place_cloud/search/contain) // GET请求

**请求参数(Get请求)**

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | **是** | 开发者key：<br>1. 您可在[控制台Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建，且需要开启WebServiceAPI功能<br>2. Key须具备对目标表的数据读取权限，权限在地点云[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)中进行设置 | key=EITBZ-OPYAV-*** |
| table_id | **是** | 表id，即表的唯一标识（table_id在表创建后由系统自动生成，可在[地点云数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage)查询得到） | table_id=5d3581dc6ce89813ed****** |
| location | **是** | 查询坐标，格式：lat,lng<br>包含该坐标的polygon的地点会被搜索到 | location=39.907293,116.368935 |
| keyword | 否 | 搜索关键字：<br>对基础字段 title,address 和 x(自定义字段)下用户指定的最多5个string型字段进行文本搜索 | keyword=北四环 |
| keyword_fields | 否 | 指定keyword搜索字段：<br>传入指定字段名，keyword只对指定字段内容进行检索，指定字段必须为基础可检索字段和文本可检索自定义字段（多字段之间使用逗号分隔）<br>缺省此参数时，默认对基础可检索字段和文本可检索自定义字段进行检索 | keyword_fields=title,address,x.keyword |
| filter | 否 | 按字段值筛选，支持设置为可搜索的自定义number型字段及预设可搜索的系统字段（[详见数据定义](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudBasic#2)）<br>1. 支持多条件and<br>2. 支持 number 型 可搜索字段：<br>a) 基本条件表达式：<br>&lt;>,=,>=,&lt;=,>,&lt;<br>b) in枚举表达式<br>例：filter=id in(111,222,333) <br>3. 支持 string 型 可检索字段 = 和 in 条件，例：<br>x.source=“tencent” 及 x.source in(“tencent”) <br>4. 系统字段id及ud_id筛选：<br>id in(“11”,“22”,“33”) 及 ud_id in(“aa”,“bb”,“cc”)<br>注：id及ud_id为字符型字段，筛选值要加引号""<br>5. 系统字段create_time和update_time筛选，如：<br>create_time>1630479360 | 例1：<br>filter=x.price>100 and x.price&lt;300 and x.star=5<br>例2：<br>filter=x.floor=5 and x.type in(1,2,3,4) and x.star>=4 |
| orderby | 否 | 排序方式：<br>1. 指定自定义字段排序<br>要求必须为数值型is_index字段，格式：<br>x.fields asc或desc： (默认)asc升序，desc为倒序<br>2. 系统字段create_time和update_time排序<br>3. 距离函数排序<br>orderby=distance(lat,lng) //按与此坐标近到远排序<br>注意：指定不存在的字段或非数值字段系统将动忽略（不生效） | orderby=distance(39.908491,116.374328),x.xingji desc,x.price |
| fields | 否 | 指定返回字段：返回文本数据大小对性能影响较大，建议只获取需要的字段 | fields=title,address,location,x.abc |
| page_size | 否 | 每页条数：默认10条，最大支持200条 | page_size=10 |
| page_index | 否 | 页码，默认第1页 | page_index=2 |
| output | 否 | 返回格式：支持json(默认)及jsonp<br>使用jsonp时，必须设置callback | output=json |
| callback | 否 | JSONP方式回调函数 | callback=function1 |

**调用示例：**

> // 请求示例（GET方法）\
> [https://apis.map.qq.com/place_cloud/search/contain?location=39.907293,116.368935&filter=x.price>10 and x.star>=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=开发者key](https://apis.map.qq.com/place_cloud/search/contain?location=39.907293,116.368935&filter=x.price>10 and x.star>=3&orderby=x.price desc&table_id=5d3581dc6ce89813ed0b2cbd&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77)

```javascript
//GET方法调用
//响应示例：
{
    "status": 0,
    "message": "成功",
    "result": {
        "count": 2,   //搜索结果总条数，可用于计算分页数
        "data": [
            {
                "adcode": 110108,
                "address": "中国北京市北京市海淀区玉渊潭南路10-2号",
                "city": "北京市",
                "create_time": 1563870479,
                "district": "海淀区",
                "id": "5d36c50f6ce89813ed43c5ea",
                "location": {
                    "lat": 39.911613,
                    "lng": 116.33581400000001
                },
                "polygon": "39.915332,116.309166;39.922968,116.311226;
                            39.922968,116.327019;39.918360,116.329765;
                            39.910724,116.327019;39.908749,116.311741;39.910065,116.310368",
                "province": "北京市",
                "tel": "010-63258661",
                "title": "玉渊潭营业部",
                "ud_id": "665588",
                "update_time": 1563924416,
                "x": {
                    "price": 20,
                    "star": 4,
                    "type": "速递"
                }
            },
           //其它内容省略
        ]
    }
}
```

### 31.6 Key权限与数据安全

#### 访问权限控制逻辑

![](http://p.qpic.cn/lbsconsole/0/e48367d11c0212b7336885652e8b568b/0)

如图（左侧部分），每个用户可创建多张数据表，通过云存储/云搜索API可实现对数据的增、删、改以及搜索操作； 在使用API接口时，必须传入key，它是访问云数据的一把钥匙（您可通过控制台的[Key管理界面](https://lbs.qq.com/dev/console/key/manage)自行创建）

每张数据表的API访问权限权限被赋予到key之上，权限分为：

1.读取：包含云搜索、数据列表、查询有访问权限的表结构信息；

2.写入：包含数据新增、修改、删除。

（表的API权限设置操作见下文）

#### 安全配置方法

**数据安全** = 表读/写权限独立设置 +　Key安全策略

为了便于理解，上图（右侧部分）演示了一个key安全配置的实例。实例中对云数据的使用分为两部分：

一个提供给最终用户APP用于搜索使用的，此场景没有对云数据进行修改的需求，为了安全，仅开放key1读取Table1的权限。

另一个是开发者自已的服务端的数据，通过Key2访问云存储API（包括增、删、改操作）实现与Table2同步，开放了写入权限，这时会存在Key2泄漏的安全隐患，拿到key2的人也可通过API修改Table2数据。

对此，我们提供了设置授权IP与签名校验两种方式，以限制调用来源的合法性，保障数据安全，见[Key安全设置](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSafe#4)。

#### 表API权限设置

key访问权限设置可在[数据管理台](https://lbs.qq.com/dev/console/cloud/placeCloud/tablemanage) -> 管理数据界面中，点击 [API权限] 按钮进行设置，**注**：每个表最多支持绑定5个key。

![](http://p.qpic.cn/lbsconsole/0/9f90594d8738b5115410708fc7d2a0e6/0)

![](http://p.qpic.cn/lbsconsole/0/b46b5efa5ce08bb95850732882d8d4e9/0)

#### Key安全设置

我们提供了三种Key安全设置，用于不同调用场景的安全需要（您可进入[Key管理界面](https://lbs.qq.com/dev/console/key/manage)，找到相应Key并点击 设置）：

1.**授权域名：**

适用于浏览器端（H5或PCWeb）JSONP方式访问地点云API接口，安全性较低，使用时一定不要开启表写入权限。

2.**IP白名单：**

适用于服务端访问地点云API，用于限制此key的调用来源IP，优点：配置简单，无需开发，但IP地址有变化时，必须同时修改配置。

3.**签名校验：**

适用于服务端访问地点云API，与授权IP方式比较，使用签名校验稍有开发量，但不必担心服务器换IP的问题。

签名校验计算方法：[GET请求](https://lbs.qq.com/FAQ/server_faq.html#3)，[POST请求](https://lbs.qq.com/FAQ/server_faq.html#4)

### 31.7 更新日志

#### 2022-01-07

1 . 搜索接口：新增keyword_fields参数，支持指定字段检索
[查看详情](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSearch)
#### 2021-11-05

1 . 数据存储 - 数据列表接口：支持page_next翻页参数，用于整表数据导出
[查看详情](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudDataManage#5)
2 . 搜索：修复系统字段update_time和create_time排序不生效的问题
[查看详情](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSearch)

#### 2019-10-10

**搜索功能升级**
地点云周边搜索、矩形范围搜索，新增可按POI面或POI点两种空间搜索方式 
参数spatial_rel，取值：\
0 [默认]搜索指定范围内的POI点(location，图1)\
1 搜索指定范围内的POI面(polygon，图2)，包括：相交、包含
![](http://p.qpic.cn/lbsconsole/0/e73c49965182f950917646648f9787f1/0)
[详情查看](https://lbs.qq.com/service/placeCloud/placeCloudGuide/cloudSearch)

#### 2019-07-31 v1.0 beta

**v1.0 beta版本发布**
- 数据存储：支持千万级数据存储，支持自定义字段的扩展，支持API方式管理数据。\
- 数据搜索：支持周边搜索、区域搜索、矩形范围搜索多种地理位置条件，支持地理围栏搜索/匹配，支持关键词文本搜索，支持自定义自段条件筛选及自定义排序，支持以上条件组合使用，可实现多样的搜索需求。\
- 权限系统：各表读、写权限可独立设置，配合Key安全选项，实现可靠的数据安全策略。\
- 控制台功能：在线创建数据表，设置表结构，批量导入数据，可视化添加/修改/删除/查找数据，在线施画地点多边形范围，设置Key访问权限\
- 地图生成：支持生成手机H5版的地图应用\

## 32. 轨迹云

> 原文：https://lbs.qq.com/service/tracks/tracksGuide/tracksOverview
> 分组：其他服务
> 收录页面：14 篇（按官网左侧文档树顺序）

### 32.1 概述

![](https://p.qpic.cn/lbsconsole/0/a405cd4dd2a1b851707d54bc68ac0557/0)

轨迹云是一套轨迹管理服务，可应用于车辆管理、外业人员管理、设备管理追踪、位置/行程分享等场景中，可帮助开发者快速实现业务需求。
开发者可在应用/终端进行定位，将轨迹上传到轨迹云，从而实现查询指定终端位置、搜索指定范围内的终端分布、搜索指定终端的移动轨迹、计算轨迹里程 及 轨迹分析等功能。

**针对移动端开发场景，现已提供移动端轨迹SDK，详情可跳转[Android轨迹 SDK](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidSummary)、[iOS轨迹 SDK](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosSummary)进行了解。**

#### 功能介绍

##### 1. 支持创建多个轨迹服务

可对不同类型轨迹分别创建独立的轨迹服务，设置不同的业务字段，满足不同需求。

##### 2. 自定义字段

a.终端自定义字段：如车辆管理业务，可增加车辆相关属性字段，如座位数、车型、拉货种类，以便在终端搜索时作为条件使用。
b.轨迹自定义字段：如车辆管理业务，可增加油量、电量或者车辆实时产生的业务数据等，以实现在轨迹查询及分析时的业务需要。

##### 3. 终端管理

轨迹云支持对大量终端的轨迹管理，可通过终端管理功能进行相应创建、修改、删除等操作。

##### 4. 终端最新位置查询

查询指定终端，如车辆、设备最新活跃位置。

##### 5. 终端搜索

支持按城市范围、指定位置周边范围、矩形范围，并结合自定义字段筛选功能，搜索符合条件的终端。
如网约车业务：搜索某叫车乘客附近3公里有哪些空载的车辆
如共享单车业务：搜索某范围内未被使用的单车，以便进行调度。
![](https://p.qpic.cn/lbsconsole/0/66dab527fc2e6354c435f71371ddad7f/0)

##### 6. 轨迹查询、轨迹纠偏（优化）、里程计算

查询指定终端在某时段内的移动轨迹；
由于终端定位常常存在定位不准、定位失败、定位精度不高等情况，轨迹云提供了包含轨迹去噪、抽稀、绑路、补偿等一系列优化策略，尽可能还原真实轨迹。
**轨迹补偿** 
如经过隧道，GPS信号弱，应用退到后台等情况导致一段轨迹丢失，轨迹云可通过路线计算对其进行补偿。 
![](https://p.qpic.cn/lbsconsole/0/41ee64f449e5fba4b705caabdb1c173d/0)
**去噪、绑路** 
对轨迹中的低精度定位点、漂移点进行准确判断进行过滤，将去噪后的轨迹与道路进行绑定，使得轨迹在地图中显示时更加清晰。 
![](https://p.qpic.cn/lbsconsole/0/6a8f679312300ce4205afdc68541ddd4/0)
**停留点聚合** 
车辆或智能设备，在静止不动时容易出现定位点跳动，致轨迹失真，轨迹云可对其进行分析并聚合到一起，使其更加连贯。 
![](https://p.qpic.cn/lbsconsole/0/d94d642cfd040855643f487b853897b3/0)
**里程计算** 
提供对纠偏优化后的轨迹进行精准里程计算的功能，可以用于里程计费等场景。 
![](https://p.qpic.cn/lbsconsole/0/145163c5df5954f7203a04eedd988323/0)

##### 7. key安全

轨迹云的操作通过API实现，其权限分为读和写两种，
如轨迹上传、创建终端均为“写”操作，终端查询、轨迹查询为“读”操作，
轨迹云可实现读写权限赋予到不同key上，实现安全分离。

### 32.2 使用限制

1. 同一账号下最多支持创建5个服务service_id。
2. 一个服务service下最多支持创建 1000 个 终端entity，企业开发者支持申请提升总数至10w个，可以在工单系统[提交工单](https://lbs.qq.com/dev/console/ticket/create?name=%E8%B4%A6%E5%8F%B7%E4%B8%8E%E9%85%8D%E9%A2%9D)进行申请，详见[轨迹云FAQ](https://lbs.qq.com/faq/tracks_FAQ)。

#### 配额限制

1. 企业开发者和个人开发者初始额度均为：日调用量10,000次，并发限制5次/秒；付费获得商业授权后，即可享受授权级免费额度。
2. 付费获得商业授权后，您的账户配额会默认提升，您可以在控制台->配额管理->账户额度中进行额度分配

|  |  | 个人/企业开发者 |  | 商业授权开发者 |  |
| --- | --- | --- | --- | --- | --- |
| 分类 | 路径 | 调用量（次/日） | 并发量（QPS） | 日调用量（次/日） | 并发量（QPS） |
| **终端管理** |  |  |  |  |  |
| - 创建终端 | /tracks/entity/create | 10,000 | 5 | 300,000 | 50 |
| - 删除终端 | /tracks/entity/delete | 10,000 | 5 | 300,000 | 50 |
| - 修改终端 | /tracks/entity/update | 10,000 | 5 | 300,000 | 50 |
| - 查询终端 | /tracks/entity/list | 10,000 | 5 | 300,000 | 50 |
| **终端自定义字段** |  |  |  |  |  |
| - 创建终端自定义字段 | /tracks/entity_field/create | 10,000 | 5 | 300,000 | 50 |
| - 删除终端自定义字段 | /tracks/entity_field/delete | 10,000 | 5 | 300,000 | 50 |
| - 修改终端自定义字段 | /tracks/entity_field/update | 10,000 | 5 | 300,000 | 50 |
| - 查询终端自定义字段 | /tracks/entity_field/list | 10,000 | 5 | 300,000 | 50 |
| **终端搜索** |  |  |  |  |  |
| - 终端搜索 | /tracks/entity/search | 10,000 | 5 | 300,000 | 50 |
| - 终端最新位置查询 | /tracks/entity/get_last_location | 10,000 | 5 | 300,000 | 50 |
| **轨迹自定义字段** |  |  |  |  |  |
| - 创建轨迹自定义字段 | /tracks/trace_field/create | 10,000 | 5 | 300,000 | 50 |
| - 修改轨迹自定义字段 | /tracks/trace_field/update | 10,000 | 5 | 300,000 | 50 |
| - 删除轨迹自定义字段 | /tracks/trace_field/delete | 10,000 | 5 | 300,000 | 50 |
| - 查询轨迹自定义字段 | /tracks/trace_field/list | 10,000 | 5 | 300,000 | 50 |
| **轨迹上传** |  |  |  |  |  |
| - 轨迹上传 | /tracks/trace/upload | 10,000 | 5 | 1,000,000 | 50 |
| **轨迹查询** |  |  |  |  |  |
| - 轨迹查询及优化 | /tracks/trace/search | 10,000 | 5 | 300,000 | 50 |

### 32.3 基础定义

使用前，需要您对轨迹云的基础定位有所了解，以便您能更快上手。

#### 轨迹云结构

![](https://p.qpic.cn/lbsconsole/0/9f284f0242d45d6c1b71ccac89e7cbff/0)

#### 名词解释

##### service

轨迹云服务，一个service对应一个轨迹管理系统，service_id作为service的唯一标识。

##### entity

终端，一个终端对应一辆车或者是一个人，一个service管理多个entity，entity_id作为entity的唯一标识。

##### entity_field

终端自定义字段，用于自定义终端标识，如标识一辆车的车牌号或一个员工的工号等，开发者可以通过自定义字段为entity定义一个或多个标识，内容由开发者自定义，支持字符和数值数据类型。

##### trace_field

轨迹自定义字段，用于自定义轨迹点标识，如出行场景中标识这段轨迹所属订单等，开发者可以通过自定义字段为entity定义一个或多个标识，内容由开发者自定义，支持字符和数值数据类型。

#### 字段定义

轨迹云提供系统字段以及自定义字段。

##### 系统字段

如系统生成的service_id，需要在[轨迹云->我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)中创建服务，由系统生成，不支持人工修改，entity_id、entity_name 等通过接口创建，支持自定义内容。

##### 自定义字段

自定义字段可以由开发者自定义键值（key - value）

### 32.4 使用三步走

轨迹云的使用可分为3步

(1)创建服务 -> (2)存入轨迹 -> (3)查询使用

#### 第一步：创建服务

创建服务service_id：登陆[我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)，点击**创建轨迹服务**，弹出如下界面：
![](https://p.qpic.cn/lbsconsole/0/1115d3d810d4a193898d248b572e620c/0)

创建成功后，系统会自动生成**服务ID**，用于后续的接口调用
![](https://p.qpic.cn/lbsconsole/0/550c1676950cb0f968daadeb628c949a/0)

#### 第二步：存入轨迹

轨迹需要存储在终端entity中，您需要在对应的服务service下创建终端

利用终端管理API，可对终端entity进行增加、删除
修改以及查询操作，详见[终端管理](https://lbs.qq.com/service/tracks/tracksGuide/entity)

> [http://apis.map.qq.com/tracks/entity/create](http://apis.map.qq.com/tracks/entity/create)

终端创建成功后，就可以通过轨迹上传接口上传轨迹，详见[轨迹上传](https://lbs.qq.com/service/tracks/tracksGuide/track_upload)

> [http://apis.map.qq.com/tracks/trace/upload](http://apis.map.qq.com/tracks/trace/upload)

#### 第三步：查询使用

轨迹云服务提供了终端位置查询以及轨迹查询

##### 轨迹查询

通过轨迹查询API，对上报的轨迹进行查询，详见[轨迹查询/优化](https://lbs.qq.com/service/tracks/tracksGuide/trace_search)
![](https://p.qpic.cn/lbsconsole/0/3bb27768ff9d319f311e72863a05418e/0)

##### 终端位置查询

根据终端中上报的轨迹点查询终端的位置，详见[终端搜索](https://lbs.qq.com/service/tracks/tracksGuide/entitySearch)

#### 关于key

搜索接口请求都需要通过您的key来进行调用，轨迹云服务权限分为读取和写入两种，权限赋予在key之上。

1、如果您还没有key，可以进入[我的应用](https://lbs.qq.com/dev/console/application/mine)创建。

2、key权限设置

在进入[我的轨迹服务](https://lbs.qq.com/dev/console/track/mine)创建新的服务后，点击[权限配置] 
在权限配置界面选择您需要访问轨迹云的key，点击添加
![](https://p.qpic.cn/lbsconsole/0/243ba654b1e5368f46026f994b5d4ddd/0)

然后再为您选择的key配置对应的权限即可，点击保存完成权限配置
![](https://p.qpic.cn/lbsconsole/0/4a4ae79f8404905bea4ed133b2747477/0)

### 32.5 开发实践教程

#### 介绍

本文将为您针对轨迹云服务整体流程，从轨迹采集、上报以及查询等环节结合腾讯位置服务产品为您进行讲解。

> **针对移动端开发场景，我们提供移动端轨迹SDK，您可以集成轨迹SDK进行轨迹上报和轨迹查询等，详情可跳转 [Android轨迹 SDK](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidSummary)、[iOS轨迹 SDK](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosSummary) 进行了解。**

#### 准备阶段

使用轨迹云服务，您需要在官网控制台[创建key](https://lbs.qq.com/dev/console/application/mine)以及[申请serviceid](https://lbs.qq.com/dev/console/track/mine)，具体可以参考[轨迹云 - 使用三步走](https://lbs.qq.com/service/tracks/tracksGuide/trackSteps)。

#### 轨迹采集

请根据实际场景选择轨迹采集方式，可参考如下方式

**(一) 移动端轨迹SDK（推荐）**
移动端APP开发场景推荐您使用我们的轨迹SDK，支持轨迹采集、轨迹上报以及轨迹查询，详情可跳转 [Android轨迹 SDK](https://lbs.qq.com/mobile/androidTrackSDK/androidTraceGuide/androidSummary)、[iOS轨迹 SDK](https://lbs.qq.com/mobile/iosTrackSDK/iosTraceGuide/iosSummary) 进行了解。

**(二) 定位SDK** 
移动端轨迹采集也可以使用移动端定位SDK，但定位SDK仅提供定位能力，轨迹点上报需通过轨迹云-轨迹上报接口实现，定位SDK接入方法可以参考定位SDK文档（[Android 定位SDK](https://lbs.qq.com/mobile/androidLocationSDK/androidGeoGuide/androidGeoCreat)、[iOS 定位SDK](https://lbs.qq.com/mobile/iosLocationSDK/iosGeoGuide/iosGeoUse)）

##### 定位SDK示例代码

Android 端

```java
TencentLocationManager.setUserAgreePrivacy(true);
TencentLocationManager mLocationManager = TencentLocationManager.getInstance(this);
mLocationManager.setMockEnable(true);
TencentLocationRequest request = TencentLocationRequest
        .create() // 创建定位请求
        .setInterval(5000) // 设置定位周期
        .setAllowGPS(true) // 设置是否允许使用GPS进行定位
        .setAllowDirection(true); //设置是否允许使用设备传感器获取方向
mLocationManager.requestLocationUpdates(request, MainActivity.this, getMainLooper());

TencentLocationListener listener = new TencentLocationListener(){
    @Override
    public void onLocationChanged(TencentLocation tencentLocation, int i, String s) {
        double latitude = tencentLocation.getLatitude(); //纬度
        double longitude = tencentLocation.getLongitude(); //经度
        long time = tencentLocation.getTime(); //时间
        float speed = tencentLocation.getSpeed(); //速度
        double direction = tencentLocation.getBearing(); //方向，返回当前位置方向，非getDirection传感器方向
        double altitude = tencentLocation.getAltitude(); //高度
        float accuracy = tencentLocation.getAccuracy(); //定位精度
    }

    @Override
    public void onStatusUpdate(String s, int i, String s1) {

    }
};
```

iOS端

```Swift
- (void)configLocationManager {     
    self.locationManager = [[TencentLBSLocationManager alloc] init];       
    [self.locationManager setDelegate:self];       
    [self.locationManager setApiKey:@"对应于申请的apiKey "];       
    [self.locationManager setPausesLocationUpdatesAutomatically:NO];     
    // 需要后台定位的话，可以设置此属性为YES。     
    [self.locationManager setAllowsBackgroundLocationUpdates:YES];       
    // 如果需要POI信息的话，根据所需要的级别来设定，定位结果将会根据设定的POI级别来返回，如：     
    [self.locationManager setRequestLevel:TencentLBSRequestLevelName];       
    // 申请的定位权限，得和在info.list申请的权限对应才有效  
    CLAuthorizationStatus authorizationStatus = [CLLocationManager authorizationStatus];     
    if (authorizationStatus == kCLAuthorizationStatusNotDetermined) { 
       [self.locationManager requestWhenInUseAuthorization];     
    }
}
// 连续定位 
- (void)startSerialLocation {    
    //开始定位     
    [self.locationManager startUpdatingLocation]; 
}

- (void)tencentLBSLocationManager:(TencentLBSLocationManager *)manager                 
        didUpdateLocation:(TencentLBSLocation *)location {     
        //定位结果     
        NSLog(@"location:%@", location.location); 
        
} 
```

**(三) 导航SDK** 
如果需要记录导航过程中的轨迹点信息，建议使用定位吸附点进行上报
1、注册NavigatorDriveObserver监听； 
2、在onNavLocationInfoUpdate回调中获取定位点。 
参考如下示例代码，详情参考[导航SDK](https://lbs.qq.com/mobile/AndroidNavigationX/guide/summary)文档。

##### 导航SDK示例代码

Android 端

```java
// 创建NavigatorDrive对象后
navigatorDrive.registerObserver(new SimpleNavigatorDriveObserver() {
    @Override
    public void onNavLocationInfoUpdate(NavLocationInfo navLocationInfo) {
        super.onNavLocationInfoUpdate(navLocationInfo);
        if (navLocationInfo != null 
            && navLocationInfo.getMainRouteLocation() != null) {
            NavRouteLocation mainRouteLocation = 
                navLocationInfo.getMainRouteLocation();
            
            // 定位点处理：建议每秒都上报，提高轨迹点密度
            
            // 吸附定位点
            // mainRouteLocation.adsorbLocation 
            
            // 原始轨迹点
            // mainRouteLocation.origLocation
        }
    }
});
```

**(四) 第三方定位** 
如您使用的是第三方定位采集，需要确保采集轨迹的连续性、真实性，以及经纬度坐标系（坐标系需要为gcj-02，否则作用在腾讯地图上会有偏差）。

#### 轨迹上报

定位获取到的定位信息，需要通过轨迹上传接口上报至服务端，具体可以参考[轨迹云-轨迹上传](https://lbs.qq.com/service/tracks/tracksGuide/track_upload)文档。

\## 轨迹查询/绘制 {#5} 轨迹上报成功后，可以通过轨迹查询接口查询某时段内的轨迹记录，具体可以参[考轨迹云-轨迹查询/优化](https://lbs.qq.com/service/tracks/tracksGuide/trace_search)文档，获取对应时段的轨迹经纬度信息实现绘制展示。

如下提供JS API轨迹绘制方式

路线绘制参考[MultiPolyline](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector#1)

小车移动参考[MultiMarker](https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker#1)

\### 展示效果

![](https://p.qpic.cn/lbsconsole/0/2a8f9863913f4e55fb6d3243ebd03abd/0 =700x)

\### 示例代码

```javascript
var map;
function initMap() {
    //初始化地图
    map = new TMap.Map('mapContainer', {
        center: new TMap.LatLng(39.980619,116.321277),
        zoom:15 //缩放级别
    });
    var url="https://apis.map.qq.com/tracks/trace/search"; // 路径名 
    url+="?key=您的KEY"; // 开发KEY，请在官网控制台-应用管理中申请
    url+="&service_id=您的服务ID"; // 服务id，请在官网控制台-轨迹云中申请
    url+="&entity_id=您的终端ID"; // 终端id，终端id，终端创建接口创建
    url+="&start_time=1653408000"; // 开始时间
    url+="&end_time=1653494340"; // 结束时间
    url+="&mode=driving"; // 轨迹模式
    url+="&get_fields=1"; //返回全部字段
    url+="&optimize=1"; // 优化轨迹
    url+="&denoising=1"; // 去噪
    url+="&snaptoroads=1"; // 绑路
    url+="&supplement=1"; // 补偿轨迹
    url+="&output=jsonp&callback=cb"; 
    
    //发起JSONP请求，获取路线规划结果
    jsonp_request(url);  
}
function jsonp_request(url){
    var script=document.createElement('script');
    script.src=url;
    document.body.appendChild(script);
}

//定义请求回调函数
function cb(ret){
    //从结果中取出路线坐标串
    var track = ret.result.track;
  	var polylines = [];
  	for(var i=0;i<track.length;i++){
    	var lat = track[i].lat;
      	console.log(lat)
      	var lng = track[i].lng;
      	polylines.push(new TMap.LatLng(lat, lng))
    }
  
    display_polyline(polylines)//显示路线，平滑移动
}

function display_polyline(pl){
    map.setCenter(pl[0]) // 设置轨迹的第一个点为地图中心点
    //创建 MultiPolyline显示折线
    var polylineLayer = new TMap.MultiPolyline({
        id: 'polyline-layer', //图层唯一标识
        map: map,//绘制到目标地图
        //折线样式定义
        styles: {
            'style_blue': new TMap.PolylineStyle({
                'color': '#f00', //线填充色
                'width': 8, //折线宽度
                'lineCap': 'round', //线端头方式
              	 'showArrow':true //显示箭头
            })
        },
        //折线数据定义
        geometries: [
            {
                'id': 'erasePath',//折线唯一标识，删除时使用
                'styleId': 'style_blue',//绑定样式名
                'paths': pl
            }
        ]
    });
    var marker = new TMap.MultiMarker({
        map,
        styles: {
          'car-down': new TMap.MarkerStyle({
            width: 40,
            height: 40,
            anchor: {
              x: 20,
              y: 20,
            },
            faceTo: 'map',
            rotate: 180,
            src: 'https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/car.png',
          })
        },
        geometries: [
          {
            id: 'car',
            styleId: 'car-down',
            position: pl[0],
          }
        ],
      });
      // 使用marker 移动接口， https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocMarker
      marker.moveAlong(
        {
          car: {
            path:pl,
            speed: 500,
          },
        },
        {
          autoRotation: true,
        }
    );
    marker.on('moving', (e) => {
        var passedLatLngs = e.car && e.car.passedLatLngs;
        if (passedLatLngs) {
          // 使用路线擦除接口 eraseTo, https://lbs.qq.com/webApi/javascriptGL/glDoc/glDocVector
          polylineLayer.eraseTo(
            'erasePath',
            passedLatLngs.length - 1,
            passedLatLngs[passedLatLngs.length - 1]
          );
        }
    });
}
```

### 32.6 终端自定义字段管理

#### 概述

终端自定义字段管理提供终端自定义字段的创建、删除、修改以及查询功能，开发者可以通过相关接口管理entity的自定义字段。
**注意**
终端自定义字段最多支持创建5个。

#### 创建终端自定义字段

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity_field/create](https://apis.map.qq.com/tracks/entity_field/create) \
> Method：POST\
> Header：Content-Type:application/json

##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| entity_field | string | 必 | 自定义字段名称 <br>同一个service下不可重复，不可为空，支持中文、英文大小字母、数字 <br>特殊字符仅支持英文下划线""、英文横线"-",且不能以""开头，长度不得超过128个字节 |
| type | string | 必 | 自定义字段类型，可选：<br>“number” 数值型<br>"string" 字符型（可支持64字节字符） |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/entity_field/create
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"entity_field":"type", 
	"type":"string"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "9bc0b976-38fa-43c5-901a-6cc887512947-17cc3234bdac1a4a"
}
```

#### 修改终端自定义字段名称

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity_field/update](https://apis.map.qq.com/tracks/entity_field/update) \
> Method：POST\
> Header：Content-Type:application/json
##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| entity_field | string | 必 | 当前要修改的自定义字段名称 |
| rename | string | 必 | 新字段名 |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/entity_field/update
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"entity_field":"type", 
	"rename":"category"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "944aa8c3-9ebc-4d34-b542-4d6dcd5546f8-05f99ef291f7ec5b"
}
```

#### 删除终端自定义字段

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity_field/delete](https://apis.map.qq.com/tracks/entity_field/delete) \
> Method：POST\
> Header：Content-Type:application/json

##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| entity_field | string | 必 | 要删除的自定义字段名称 |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/entity_field/delete
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"entity_field":"category"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "55bbf44f-bf34-44b9-822c-a4e34cda831e-257b8c29875c0969"
}
```

#### 查询终端自定义字段

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity_field/list](https://apis.map.qq.com/tracks/entity_field/list) \
> Method：GET

##### 请求参数

| 参数名 | 说明 | 必填 | 示例 |
| --- | --- | --- | --- |
| key | 开发密钥（Key） | 必 | key=OB4B… |
| service_id | 服务的唯一编号 | 必 | service_id=6268b733bd8a428832b3e818 |
| output | 返回格式：支持JSON/JSONP，默认JSON | 选 | output=jsonp |
| callback | JSONP方式回调函数 | 选 | callback=function1 |
| sig | 签名校验 | 选 | sig=xxxx |

##### 响应结果

| 名称 |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  | string | 必 | 对status值的描述 |
| result |  |  | object | 必 | 返回结果 |
|  | data |  | array | 必 | 自定义字段数组 |
|  |  | entity_field | array | 必 | 自定义字段名称 |
|  |  | type | array | 必 | 自定义字段类型 |

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "7cf7fbcf-5d27-4477-82ba-2c7f515a66fa-21447f36155fc1b3",
    "result": {
        "data": [
            {
                "entity_field": "qeqw",
                "type": "string"
            },
           //其他省略
        ]
    }
}
```

### 32.7 终端管理

#### 概述

提供服务终端管理功能，支持终端创建、删除、修改、列表的能力。

#### 创建终端

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity/create](https://apis.map.qq.com/tracks/entity/create) \
> Method：POST \
> Header：Content-Type:application/json
##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| entity_id | string | 选 | 终端唯一标识，同一个service下不可重复，缺省时系统将自动生成以"sys_"为前缀的随机字符串，字符长度限制&lt;=64个字节 |
| entity_name | string | 必 | 终端名称，不可为空 <br>支持中文、英文大小字母、数字 <br>特殊字符仅支持英文下划线"_"、英文横线"-",且不能以""开头， <br>长度不得超过128个字符。 |
| entity_desc | string | 选 | 终端描述，可为空 <br>支持中文、英文大小字母、数字 <br>特殊字符仅支持英文下划线"_"、英文横线"-" <br>长度不得超过128个字符。 |
| entity_fields | object | 选 | 自定义字段，需为该轨迹服务下创建的终端自定义字段 ，自定义内容长度不能超过64字节<br>Json样例： <br>entity_fields:{<br>“city”:“北京”, <br>“count”:1285 <br>} |

##### 响应结果

| 名称 |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- |
| status |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  | string | 必 | 请求ID，用于问题排查 |
| request_id |  | string | 必 | 对status值的描述 |
| result |  | object | 必 | 返回结果 |
|  | service_id | string | 必 | 服务ID |
|  | entity_id | string | 必 | 终端ID |
|  | entity_name | string | 必 | 终端名称 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/entity/create
//Method：POST
//请求头：content-type:application/json
{
    "key":"您的KEY",
    "service_id":"6268b733bd8a428832b3e818",
    "entity_id":"entity-002",
    "entity_name":"test-002",
    "entity_desc":"测试",
    "entity_fields":{
        "city":"北京市"
    }
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "7877b605-e582-497a-b830-5b56d0976c5e-13f96c457221da18",
    "result": {
        "service_id": "6268b733bd8a428832b3e818",
        "entity_id": "entity-002",
        "entity_name": "test-002"
    }
}
```

#### 修改终端

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity/update](https://apis.map.qq.com/tracks/entity/update) \
> Method：POST \
> Header：Content-Type:application/json
##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| entity_id | string | 必 | 要修改的终端唯一标识 |
| entity_name | string | 必 | 终端名称，不可为空 <br>支持中文、英文大小字母、数字 <br>特殊字符仅支持英文下划线"_"、英文横线"-",且不能以""开头， <br>长度不得超过128个字符。 |
| entity_desc | string | 选 | 终端描述，可为空 <br>支持中文、英文大小字母、数字 <br>特殊字符仅支持英文下划线"_"、英文横线"-" <br>长度不得超过128个字符。 |
| entity_fields | object | 选 | 自定义字段，需为该轨迹服务下创建的终端自定义字段 <br>Json样例： <br>entity_fields:{<br>“city”:“北京”, <br>“count”:1285 <br>} |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/entity/update
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"entity_id":"entityid001",
	"entity_name":"终端名称",
	"entity_desc":"描述内容",
	"entity_fields":{
		"city":"北京市"
	}
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "e642da34-3325-4cc7-bb69-6a2122b19e44-5c0d3ce185d17cd2"
}
```

#### 删除终端

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity/delete](https://apis.map.qq.com/tracks/entity/delete) \
> Method：POST \
> Header：Content-Type:application/json
##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| entity_id | string | 必 | 要删除的终端id |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/entity_field/delete
//Method：POST
//请求头：content-type:application/json
{
    "key":"您的KEY",
    "service_id":"6268b733bd8a428832b3e818",
    "entity_id":"entityid_001"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "6841cbc5-21c4-43db-896b-2378da12aea5-61d5d815f880bdf8"
}
```

#### 终端列表

通过本接口翻页可遍历全表数据，可用于显示数据列表 或 数据导出。

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity/list](https://apis.map.qq.com/tracks/entity/list) \
> Method：GET

##### 请求参数

| 参数名 | 说明 | 必填 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=您的KEY |
| service_id | 是 | 轨迹服务ID | service_id=6268b733bd8a428832b3e818 |
| page_index | 否 | 页码，从1开始，超过最大页数将返回空数组。 | page_index=2 |
| page_size | 否 | 每页条数，默认10条，取值范围1-200 | page_size=20 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=JSONP |
| callback | 否 | JSONP方式回调函数 | callback=function1 |
| sig | 否 | 签名校验 | sig=xxx |

##### 响应结果

| 名称 |  |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | 必 | string | 状态码，0代表成功，其他为失败 |
| message |  |  |  | 必 | string | 对status值的描述 |
| request_id |  |  |  | 必 | string | 请求ID，用于问题排查 |
| result |  |  |  | 必 | object | 返回结果 |
|  | count |  |  | 必 | number | 终端数量 |
|  | data |  |  | 必 | array | 终端数组 |
|  |  | entity_name |  | 必 | string | 终端名称 |
|  |  | entity_id |  | 必 | string | 终端唯一标识 |
|  |  | entity_desc |  | 必 | string | 终端描述 |
|  |  | create_time |  | 必 | number | 创建时间戳，单位：秒 |
|  |  | last_loctime |  | 必 | number | 最新一次位置的更新时间 |
|  |  | entity_fields |  | 必 | object | 终端自定义字段 |
|  |  |  | entity_field | 必 | string/number | 终端自定义字段信息，以实际为准 |

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "ef4944b5-9381-4681-b44b-b145bbfafc26-3974ebb4f83a2d6f",
    "result": {
        "count": 2,
        "data": [
            {
                "entity_id": "entity-001",
                "entity_name": "test-002",
                "entity_desc": "测试",
                "create_time": 1652079505,
                "last_loctime": 0,
                "entity_fields": {}
            },
            {
                "entity_id": "entity-002",
                "entity_name": "test-002",
                "entity_desc": "测试",
                "create_time": 1652079860,
                "last_loctime": 0,
                "entity_fields": {
                    "city": "北京市"
                }
            }
        ]
    }
}
```

### 32.8 终端搜索

#### 概述

提供终端位置搜索能力。
支持按城市范围、指定位置周边范围、矩形范围，并结合自定义字段筛选功能，搜索符合条件的终端。
如网约车业务：搜索某叫车乘客附近3公里有哪些空载的车辆

#### 终端搜索

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity/search](https://apis.map.qq.com/tracks/entity/search) \
> Method：GET

##### 请求参数

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=… |
| service_id | 是 | 轨迹服务ID | service_id=123456 |
| rectangle | 是 <br>三选一 | **矩形范围搜索**，<br>矩形范围由左下（西南）和右上（东北）两个坐标表达，格式：<br>lat,lng&lt;左下/西南>;lat,lng&lt;右上/东北><br>参数长度不能超过64个字符 | rectangle=39.905444,116.319157;39.921244,116.337696 |
| region |  | **区域搜索**，可指定区域名称，格式：<br>省,市,区（逗号分割），也可只传省市名<br>也支持支持行政区划代码（adcode） | region=北京<br>region=130681 |
| location |  | **周边搜索**，指定搜索中心点经纬度 | location=39.976194,116.317987 |
| radius | 否 | location的配套参数，指定搜索的半径，单位：米，默认3000米，取值50-10000 | radius=1000 |
| keyword | 否 | 搜索关键词，检索全部数据支持 entityname 、 entitydesc 、自定义字段的联合模糊检索 | keyword=第三 |
| filter | 否 | 筛选条件，详见下文 | ------ |
| orderby | 否 | 排序方式，详见下文 | ------ |
| page_index | 否 | 页码，从1开始，搜索结果最大返回1000条数据，超过将返回最后一页数据。 | page_index=2 |
| page_size | 否 | 每页条数，默认10条，取值范围1-200 | page_size=20 |
| output | 否 | 返回格式：支持JSON/JSONP，默认JSON | output=jsonp |
| callback | 否 | JSONP方式回调函数 | callback=function1 |
| sig | 否 | 签名校验 | sig=xxxx |

##### filter（按条件筛选）

按字段值筛选

1. 支持多条件且关系，多个条件用 and 连接（注：and前后有空格）
2. 支持 number 型自定义字段 和 last_loctime 按值筛选：  
    a) 基本条件表达式：  
    不等于&lt;> ，等于= ，大于等于 >= ，小于等于&lt;= ，大于> ，小于 &lt;  
    b) in枚举表达式  
    例：filter=entity_fields.ccid in(111,222,333)
3. 支持 string 型 自定义字段 和entity_name,entity_id 用 = 和 in 条件筛选，例：  
    entity_fields.source=“tencent” 及 entity_fields.source in(“tencent”)

##### orderby（排序方式）

排序方式：

1. 默认按last_loctime倒序（最新的排在最前面）
2. 参数格式：\  
    orderby=排序字段 排序方式  
    （排序字段与排序方式之间用空格分隔）  
    排序方式支持：asc升序 desc降序  
    多个排序条件用英文逗号分隔
3. 排序字段支持：\  
    a. last_loctime：终端位置最后更新时间\  
    b. _distance(lat,lng)：按距离（仅周边搜索支持，按搜索中心点到到的终端位置的距离由近到远升序排序，注：不支持desc降序）\  
    c. 自定义number型字段
4. 示例： \  
    orderby=last_loctime desc \  
    orderby=_distance(39.976194,116.317987)\  
    orderby=last_loctime,_distance(39.976194,116.317987) \  
    注意：指定不存在的字段系统将自动忽略（不生效）

##### 响应结果

| 名称 |  |  |  |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  |  |  |  | string | 必 | 对status值的描述 |
| request_id |  |  |  |  |  | string | 必 | 请求ID，用于问题排查 |
| result |  |  |  |  |  | object | 必 | 返回结果 |
|  | count |  |  |  |  | number | 必 | 终端数量 |
|  | data |  |  |  |  | array | 必 | 终端数组 |
|  |  | entity_name |  |  |  | string | 必 | 终端名称 |
|  |  | entity_id |  |  |  | string | 必 | 终端唯一标识 |
|  |  | entity_desc |  |  |  | string | 必 | 终端描述 |
|  |  | create_time |  |  |  | number | 必 | 创建时间戳，单位：秒 |
|  |  | entity_fields |  |  |  | object | 必 | 终端自定义字段 |
|  |  |  | entity_field |  |  | string/numeber | 必 | 终端自定义字段信息，以实际为准 |
|  |  | last_location |  |  |  | object | 必 | 终端最后定位信息 |
|  |  |  | lat |  |  | double | 必 | 纬度 |
|  |  |  | lng |  |  | double | 必 | 经度 |
|  |  |  | loctime |  |  | number | 必 | 定位时间戳，单位：秒 |
|  |  |  | speed |  |  | nubmer | 必 | 速度，单位：千米/小时 |
|  |  |  | direction |  |  | nubmer | 必 | 方向 |
|  |  |  | altitude |  |  | nubmer | 必 | 高度 |
|  |  |  | accuracy |  |  | nubmer | 必 | 定位精度，单位：米 |
|  |  |  | trace_fields |  |  | object | 必 | 轨迹自定义字段 |
|  |  |  |  | trace_field |  | string/number | 必 | 轨迹自定义字段信息，以实际为准 |

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "64f213e8-ce72-4bd0-840e-e7c0458c6c53-046ffc6285b663c8",
    "result": {
        "count": 1,
        "data": [
            {
                "entity_name": "test-001",
                "entity_id": "entity_001",
                "entity_desc": "测试",
                "create_time": 1652261719,
                "entity_fields": {},
                "last_location": {
                    "lat": 39.120373,
                    "lng": 116.193401,
                    "loctime": 1652263075,
                    "speed": 14,
                    "direction": 0,
                    "altitude": 10,
                    "accuracy": 10,
                    "trace_fields": {}
                }
            }
        ]
    }
}
```

#### 终端最新位置查询

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/entity/get_last_location](https://apis.map.qq.com/tracks/entity/get_last_location) \
> Method：GET

##### 请求参数

| 参数名 | 说明 | 必填 | 示例 |
| --- | --- | --- | --- |
| key | string | 开发密钥（Key） | 必 |
| service_id | string | 服务的唯一编号，需验证轨迹服务是否存在 | 必 |
| entity_id | string | 终端唯一id | 必 |

##### 响应结果

| 名称 |  |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  |  | string | 必 | 对status值的描述 |
| request_id |  |  |  | string | 必 | 请求ID，用于问题排查 |
| result |  |  |  | object | 必 | 返回结果 |
|  | last_location |  |  | object | 必 | 返回结果 |
|  |  | lat |  | double | 必 | 纬度 |
|  |  | lng |  | double | 必 | 经度 |
|  |  | loctime |  | number | 必 | 定位时间戳，单位：秒 |
|  |  | speed |  | nubmer | 必 | 速度，单位：千米/小时 |
|  |  | direction |  | nubmer | 必 | 方向 |
|  |  | altitude |  | nubmer | 必 | 高度 |
|  |  | accuracy |  | nubmer | 必 | 定位精度，单位：米 |
|  |  | trace_fields |  | object | 必 | 轨迹自定义字段 |
|  |  |  | trace_field | string/number | 必 | 轨迹自定义字段信息，以实际为准 |

##### 响应示例

```json
{
	"status":0,
	"message":"ok",
        "request_id": "5e5ace5e-8873-4afa-a8e4-c539c81ee113-47fb656b130f8eba",
	"result":{
		"last_location":{
			"lat":39.929495,  
			"lng":116.393945, 
			"loctime":1649229527, 
			"speed":15,
			"direction":99,
			"altitude":22, 
			"accuracy":20, 
			"trace_fields":{
				"sheng_yu_you_liang":10.8,  
			}
		}
	}
}
```

### 32.9 轨迹自定义字段管理

#### 概述

提供轨迹自定义字段的增、删、改、查能力。
**注意**
轨迹自定义字段最多支持创建5个。

#### 创建轨迹自定义字段

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/trace_field/create](https://apis.map.qq.com/tracks/trace_field/create) \
> Method：POST\
> Header：Content-Type:application/json

##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| trace_field | string | 必 | 自定义字段名称 <br>同一个service下不可重复，不可为空，支持中文、英文大小字母、数字 <br>特殊字符仅支持英文下划线""、英文横线"-",且不能以""开头，长度不得超过128个字节 |
| type | string | 必 | 自定义字段类型，可选：<br>“number” 数值型<br>"string" 字符型（可支持64字节字符） |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/trace_field/create
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"trace_field":"number", 
	"type":"number"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "9bc0b976-38fa-43c5-901a-6cc887512947-17cc3234bdac1a4a"
}
```

#### 修改轨迹自定义字段名称

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/trace_field/update](https://apis.map.qq.com/tracks/trace_field/update) \
> Method：POST \
> Header：Content-Type:application/json

##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| trace_field | string | 必 | 当前要修改的自定义字段名称 |
| rename | string | 必 | 新字段名 |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/trace_field/update
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"trace_field":"number",
	"rename":"num"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "74d143e1-0618-48ce-b6c1-416fabbed3ff-3305b0300a2a7e51"
}
```

#### 删除轨迹自定义字段

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/trace_field/delete](https://apis.map.qq.com/tracks/trace_field/delete) \
> Method：POST\
> Header：Content-Type:application/json

##### 请求参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 必 | 开发密钥（Key） |
| service_id | string | 必 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 |
| trace_field | string | 必 | 当前要修改的自定义字段名称 |

##### 响应结果

| 名称 | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- |
| status | string | 必 | 状态码，0代表成功，其他为失败 |
| message | string | 必 | 对status值的描述 |
| request_id | string | 必 | 请求ID，用于问题排查 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/trace_field/delete
//Method：POST
//请求头：content-type:application/json
{
	"key":"您的KEY",
	"service_id":"6268b733bd8a428832b3e818",
	"trace_field":"type"
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "5bac00e9-404c-455c-8396-ede397e65321-6b762aad31d4f81e"
}
```

#### 查询轨迹自定义字段

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/trace_field/list](https://apis.map.qq.com/tracks/trace_field/list) \
> Method：GET

##### 请求参数

| 参数名 | 说明 | 必填 | 示例 |
| --- | --- | --- | --- |
| key | 开发密钥（Key） | 必 | key=OB4B… |
| service_id | 服务的唯一编号 | 必 | service_id=6268b733bd8a428832b3e818 |
| output | 返回格式：支持JSON/JSONP，默认JSON | 选 | output=jsonp |
| callback | JSONP方式回调函数 | 选 | callback=function1 |
| sig | 签名校验 | 选 | sig=xxxx |

##### 响应结果

| 名称 |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  | string | 必 | 对status值的描述 |
| result |  |  | object | 必 | 返回结果 |
|  | data |  | array | 必 | 自定义字段数组 |
|  |  | trace_field | array | 必 | 自定义字段名称 |
|  |  | type | array | 必 | 自定义字段类型 |

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "1c866c85-1ca5-42ce-86d5-fe18942e4068-4962ad2b93569642",
    "result": {
        "data": [
            {
                "trace_field": "num",
                "type": "number"
            }
        ]
    }
}
```

### 32.10 轨迹上传

#### 概述

提供终端位置上传到轨迹云的能力，一次可上传指定终端多个定位点（形成的轨迹）。

#### 轨迹上传

##### 请求URL

> URL： [http://apis.map.qq.com/tracks/trace/upload](http://apis.map.qq.com/tracks/trace/upload) \
> Method：POST\
> Header：Content-Type:application/json

##### 请求参数

| 参数名 |  |  | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
| key |  |  | string | 必 | 开发密钥（Key） |
| service_id |  |  | string | 必 | 服务的唯一编号，需验证轨迹服务是否存在 |
| entity_id |  |  | string | 必 | 终端唯一id |
| coord_type |  |  | number | 必 | 坐标系，1:GPS坐标（WGS84），5:火星坐标星（GCJ02坐标 - 默认） |
| data |  |  | array | 必 | 轨迹数组，单次支持最多上传100个轨迹点 |
|  | lat |  | double | 必 | 纬度，小数点后最多保留8位 |
|  | lng |  | double | 必 | 经度，小数点后最多保留8位 |
|  | loctime |  | number | 必 | 定位时间戳，单位：秒，范围（365天内到未来10分钟） |
|  | speed |  | nubmer | 必 | 速度，单位：米/秒，范围 >=0 |
|  | direction |  | nubmer | 必 | 方向角，正北0度，东90度，一周360 |
|  | altitude |  | nubmer | 必 | 高度 |
|  | accuracy |  | nubmer | 必 | 定位精度，单位：米 |
|  | trace_fields |  | object | 选 | 轨迹自定义字段 |
|  |  | trace_field | string/number | 选 | 轨迹自定义字段信息，以实际为准，自定义内容长度不能超过64字节 |

##### 响应结果

| 名称 |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  | string | 必 | 对status值的描述 |
| request_id |  |  | string | 必 | 请求ID，用于问题排查 |
| result |  |  | object | 必 | 返回结果 |
|  | count |  | nubmer | 必 | 上传成功的轨迹点数量 |
|  | failure |  | array | 否 | 上传失败的轨迹点数组 |
|  |  | idx | nubmer | 否 | 上传失败轨迹点索引 |
|  |  | message | string | 否 | 上传失败的原因说明 |

##### 请求示例

```json
//URL：https://apis.map.qq.com/tracks/trace/upload
//Method：POST请求
//请求头：content-type:application/json
{
    "key":"您的KEY",
    "service_id":"627b82b7fec5dc8ae4e242d0",
    "entity_id":"entity_001",
    "coord_type":5,
    "data":[
        {"lat":40.048468, "lng":116.281433,"loctime":1652338342,"speed":0.0,"direction":0.0,"altitude":10.0,"accuracy":40.0},
        {"lat":40.048468, "lng":116.281433,"loctime":1652338344,"speed":0.0,"direction":0.0,"altitude":10.0,"accuracy":40.0},
        {"lat":40.048468, "lng":116.281433,"loctime":1652338349,"speed":0.0,"direction":0.0,"altitude":0.0,"accuracy":40.0},
        {"lat":40.048468, "lng":116.281433,"loctime":1652338354,"speed":0.0,"direction":0.0,"altitude":20.0,"accuracy":40.0},
        {"lat":40.048468, "lng":116.281433,"loctime":1652338359,"speed":0.0,"direction":0.0,"altitude":12.0,"accuracy":40.0}
    ]
}
```

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "a4ea512e-9372-402a-9560-a71fe1b4f597-3eb41a95b6928cbe",
    "result": {
        "count": 4,  //成功上传到轨迹云的定位点个数
        "failure": [   //上传失败的定位点
            {
                "idx": 2,   //上传失败的点在请求参数中的数组下标位置（便于您调试修正问题）
                "message": "illegal 'altitude'. value of altitude must be greater than 0"
            }
        ]
    }
}
```

### 32.11 轨迹查询/优化

#### 概述

查询指定终端在某时段内的移动轨迹；
由于终端定位常常存在定位不准、定位失败、定位精度不高等情况，轨迹云提供了包含轨迹去噪、抽稀、绑路、补偿等一系列优化策略，尽可能还原真实轨迹。
在轨迹优化查询基础上，计算整段轨迹里程。

#### 轨迹查询/优化

##### 请求URL

> URL：[https://apis.map.qq.com/tracks/trace/search](https://apis.map.qq.com/tracks/trace/search)\
> Method：GET

##### 请求参数

| 参数名 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| key | 是 | 开发密钥（Key） | key=xxx |
| service_id | 是 | 服务id，要添加终端的轨迹服务id，需验证轨迹服务是否存在 | service_id=xxx |
| entity_id | 是 | 终端id | entity_id=xxx |
| start_time | 是 | 开始时间戳，单位：秒 | start_time=946656000 |
| end_time | 是 | 结束时间戳，单位：秒 ，距离开始时间不能超过24小时 | end_time=946742399 |
| get_fields | 否 | 是否返回全部字段<br>1[默认]返回全部字段（包括距离、耗时和轨迹）<br>2只返回距离和耗时(不返回轨迹) | get_fields=1 |
| optimize | 否 | 是否返回优化轨迹：<br>0 返回原始轨迹（相关优化参数将忽略）<br>1 [默认]返回优化轨迹 | optimize=0 |
| mode | 否 | 优化方式，目前支持：<br>driving [默认]驾车方式 | mode=driving |
| denoising | 否 | 去噪（去掉原始轨迹中的异常跳动的定位点） <br>0 不去噪<br>1 [默认]去噪（optimize=1时自动开启，不可关闭） | denoising=0 |
| accuracy | 否 | 精度过滤，单位：米，精度大于此值的定位点将被过滤 ，默认不过滤<br>注：查询优化轨迹时建议设置50 | accuracy=50 |
| snaptoroads | 否 | 是否绑路（将原始轨迹点吸附到路上）<br>0 不绑路<br>1 [默认]绑路（optimize=1时自动开启，不可关闭） |  |
| compression | 否 | 抽稀（对冗余定位点进行删除），0-5档：<br>0 [默认]为不抽稀<br>1到5档 数值越大，抽稀粒度越大（optimize=1时自动抽稀，可不设置） | compression=3 |
| supplement | 否 | 是否补偿（当轨迹有中断的情况时，通过路线规划进行补充）：<br>0 [默认]不补偿<br>1 补偿 | supplement=0 |
| page_next | 否 | 下页页码，在请求第1页时不传page_index，返回结果中会有一个"page_next"的值，<br>在请求第2页时，将其作为入参page_next的值，获取第2页数据，同理直到获取整条轨迹数据<br>注：每页1000个轨迹点 | page_next=xxx |

##### 响应结果

| 名称 |  |  |  |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  |  |  |  | string | 必 | 对status值的描述 |
| request_id |  |  |  |  |  | string | 必 | 请求ID，用于问题排查 |
| result |  |  |  |  |  | object | 必 | 返回结果 |
|  | count |  |  |  |  | number | 必 | 本次查询到的轨迹点总个数，<br>本服务每页最多返回1000个轨迹点，超过此数量需要分页获取 |
|  | distance |  |  |  |  | double | 必 | 轨迹距离，单位：米 |
|  | duration |  |  |  |  | number | 必 | 轨迹耗时，单位：秒 |
|  | page_next |  |  |  |  | string | 必 | 下页页码，page_next将为空""时代表翻到了最后一页 |
|  | track |  |  |  |  | array | 必 | 轨迹数组。注：每页最多1000个轨迹点 |
|  |  | - |  |  |  | object | 必 | 轨迹对象 |
|  |  |  | lat |  |  | double | 必 | 纬度 |
|  |  |  | lng |  |  | double | 必 | 经度 |
|  |  |  | loctime |  |  | number | 必 | 定位时间戳，单位：秒 |
|  |  |  | speed |  |  | nubmer | 必 | 速度，单位：米/秒 |
|  |  |  | direction |  |  | nubmer | 必 | 方向 |
|  |  |  | altitude |  |  | nubmer | 必 | 高度 |
|  |  |  | accuracy |  |  | nubmer | 必 | 定位精度，单位：米 |
|  |  |  | type |  |  | nubmer | 必 | 轨迹点类型：0原始点，1优化点，2补偿点 |
|  |  |  | trace_fields |  |  | object | 必 | 轨迹自定义字段 |
|  |  |  |  | trace_field |  | string/number | 必 | 轨迹自定义字段信息，以实际为准 |

##### 响应示例

```json
{
    "status": 0,
    "message": "OK",
    "request_id": "35c6340f-1eb4-4743-b670-91951f3e5f2d-11ef7fc0bd71238a",
    "result": {
        "count": 1,
        "distance": 0,
        "duration": 0,
        "page_next": "",
        "track": [
            {
                "lat": 40.048468,
                "lng": 116.281433,
                "loctime": 1652338342,
                "accuracy": 40,
                "direction": 0,
                "speed": 0,
                "altitude": 10,
                "trace_fields": {
                    "number": 3
                },
                "type": 1
            }
        ]
    }
}
```

### 32.12 实时轨迹优化

#### **概述**

提供对定位轨迹进行优化的能力：该接口不依赖轨迹云服务上传的数据，可直接传入定位轨迹实时返回优化结果。
由于终端定位常常因为信号干扰、反射、GPS遮挡等情况，带来定位不准、定位精度不高等情况，从而产生的定位轨迹存在偏移，本接口提供了包含轨迹去噪、抽稀、绑路、补偿等一系列优化策略，尽可能还原真实轨迹。

**注**：
1、本服务属于高级服务，如需接入请在官网工单系统[提交工单](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)申请开通调用权限。
#### **请求URL**

> URL：[https://apis.map.qq.com/tracks/trace/optimize](https://apis.map.qq.com/tracks/trace/optimize)\
> Method：POST \
> Header：Content-Type:application/json
#### **请求参数**

| **参数** | **类型** | **必填** | **说明** |
| --- | --- | --- | --- |
| key | string | 必填 | 开发key：您可在控制台Key管理界面自行创建 |
| mode | string | 选填 | 优化方式，目前支持<br>driving (默认)驾车<br>bicycling 骑行 <br>walking 步行 |
| denoising | number | 选填 | 去噪（去掉原始轨迹中的异常跳动的定位点）0 不去噪（废弃）1 [默认]去噪（目前自动开启，不可关闭） |
| accuracy | number | 选填 | 精度过滤，单位：米，精度大于此值的定位点将被过滤 ，默认不过滤<br>注：一般情况下设置50米即可 |
| snaptoroads | number | 选填 | 是否绑路（将原始轨迹点吸附到路上）0不绑（废弃）1 [默认]绑路（目前自动开启，不可关闭） |
| compression | number | 选填 | 抽稀（对冗余定位点进行删除），0-5档：<br>0 [默认]为不抽稀（废弃） <br>1-5 分档数值越大，抽稀粒度越大（目前自动抽稀，无需设置） |
| supplement | number | 选填 | 是否补偿（当轨迹有中断的情况时，通过路线规划进行补充）：<br>0 不补偿<br>1 补偿<br>注：当轨迹中有过多段缺失时，可能会有补偿失败的部分 |
| track | array | 必填 | 轨迹数组，单次支持最多 1500 个轨迹点 |
| - lat | double | 必填 | 纬度，小数点后最多保留8位 |
| - lng | double | 必填 | 经度，小数点后最多保留8位 |
| - loctime | number | 选填 | 定位时间戳，单位：秒1. 缺省时轨迹中的所有点都不要传loctime，反之要传loctime时请保证轨迹中所有点都未缺省2. 请确保时间戳顺序递增，不同定位点时间戳不能重复，否则为参数错误3. 缺省时将以当前时间作为轨迹第一个坐标点的定位时间，后续点按speed推算后续时间戳，若speed为空或为0，则按16.6米/秒（约60公里/小时）对后续轨迹点进行推算 |
| - speed | nubmer | 选填 | 速度，单位：米/秒，范围 >=0缺省时，优先按loctime结合两点间距离计算速度，loctime同时缺省时，默认为16.6米每秒 |
| - direction | nubmer | 选填 | 方向角，正北0度，东90度，一周360缺省时，将计算当前点到下个定位点之间的方向角 |
| - altitude | nubmer | 选填 | 高度，默认为43.5米（北京地区平均海拔） |
| - accuracy | nubmer | 选填 | 定位精度，单位：米，默认5米 |

#### **响应结果**

| 名称 |  |  | 类型 | 必有 | 说明 |
| --- | --- | --- | --- | --- | --- |
| status |  |  | string | 必 | 状态码，0代表成功，其他为失败 |
| message |  |  | string | 必 | 对status值的描述 |
| request_id |  |  | string | 必 | 请求ID，用于问题排查 |
| result |  |  | object | 必 | 返回结果 |
|  | distance |  | double | 必 | 轨迹距离，单位：米 |
|  | duration |  | number | 必 | 轨迹耗时，单位：秒 |
|  | track |  | array | 必 | 优化后的轨迹数组 |
|  |  | lat | double | 必 | 纬度 |
|  |  | lng | double | 必 | 经度 |
|  |  | loctime | number | 必 | 定位时间戳，单位：秒 |
|  |  | speed | nubmer | 必 | 速度，单位：千米/小时 |
|  |  | direction | nubmer | 必 | 方向 |
|  |  | altitude | nubmer | 必 | 高度 |
|  |  | accuracy | nubmer | 必 | 定位精度，单位：米 |
|  |  | type | nubmer | 必 | 轨迹点类型：0原始点，1优化点，2补偿点 |

#### **调用示例**

##### **请求示例**

```json
{
	"key":"YourKey",	//开发key
	"mode":"driving",   //优化方式，支持 driving、bicycling、walking
	"denoising":1,    //去噪：0不去噪，1去噪
	"accuracy":0,	  //精度过滤，单位米，精度大于此值时将被过滤
	"snaptoroads":1,	//是否绑路，0不绑，1绑（默认）
	"compression":1,	//抽稀，0-5档，0为不抽稀，1到5档数值越大，抽稀粒度越大
	"supplement":1,	//是否补偿
	"track": [
		{
			"lat": 40.048468,
			"lng": 116.281433,
			"loctime": 1652338342,
			"speed": 0,
			"direction": 0,
			"altitude": 10,
			"accuracy": 40
		}
		//其它点省略...
	]
}
```

##### **响应示例**

```javascript
{
    "status": 0,	//状态码，0代表成功，其他为失败
    "message": "OK",	//对status值的描述
    "request_id": "35c6340f-1eb4-4743-b670",	//请求ID，用于问题排查
    "result": {	//返回结果
        "distance": 0,	//轨迹距离，单位：米
        "duration": 0,	//轨迹耗时，单位：秒
        "track": [	//优化后的轨迹点
            {
                "lat": 40.048468,
                "lng": 116.281433,
                "loctime": 1652338342,
                "accuracy": 40,
                "direction": 0,
                "speed": 0,
                "altitude": 10,
                "type": 1
            }
			//其它点省略....
        ]
    }
}
```

### 32.13 轨迹重合分析

#### 概述

本接口提供对两条轨迹进行重合度分析的能力，
同时支持返回重合度、重合里程、未重合里程及绑路后的优化轨迹。
![](https://p.qpic.cn/lbsconsole/0/af7794807ef66af771a291c3fc7749c6/0)

**注**：
1、本服务属于高级服务，如需接入请在官网工单系统[提交工单](https://lbs.qq.com/dev/console/ticket/create?name=%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C)申请开通调用权限。
#### 请求URL

> [https://apis.map.qq.com/tracks/trace/compare/](https://apis.map.qq.com/tracks/trace/compare/) \
> Method：POST

#### 请求参数

| 参数 | 必填 | 类型 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| key | 是 | string | 开发key：您可在控制台Key管理界面自行创建，且需要开启WebServiceAPI功能" | key":“fcebc*****” |
| added_fields | 否 | string | 控制是否返回baseline(绑路优化后的基线轨迹),默认不返回 | “added_fields”:“baseline”\ |
| baseline | 是 | object | 重合度分析的基线轨迹 |  |
| - track[] | 是 | array | 轨迹点数组，数组中每一项代表一个定位坐标，多个坐标构成轨迹 | "track:[{定位点},{…}] |
| - - lat |  | number | 纬度 | “lat”:40.048468 |
| - - lng |  | number | 经度 | “lng”:116.281433 |
| - - loctime |  | number | 定位时间戳，单位：秒 | “loctime”:1652338342 |
| - - accuracy |  | number | 定位精度，单位：米 | “accuracy”:15 |
| - - direction |  | number | 方向角度，0-360度，0为正北，顺时针一周为360度 | “direction”:22 |
| - - speed |  | number | 速度，单位：千米/小时 | “speed”:33.4 |
| target | 是 | object | 要对比分析轨迹 |  |
| - track[] | 是 | array | 轨迹点数组，数组中每一项代表一个定位坐标，多个坐标构成轨迹 | "track:[{定位点},{…}] |
| - - lat |  | number | 纬度 | “lat”:40.048468 |
| - - lng |  | number | 经度 | “lng”:116.281433 |
| - - loctime |  | number | 定位时间戳，单位：秒 | “loctime”:1652338342 |
| - - accuracy |  | number | 定位精度，单位：米 | “accuracy”:15 |
| - - direction |  | number | 方向角度，0-360度，0为正北，顺时针一周为360度 | “direction”:22 |
| - - speed |  | number | 速度，单位：千米/小时 | “speed”:33.4 |

#### 响应结果

| 名称 |  |  |  |  |  | 类型 | 是否必须 | 说明 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| status |  |  |  |  |  | number | 是 | 状态码，0为正常，其它为异常，详细请参阅[状态码说明](https://lbs.qq.com/service/webService/webServiceGuide/status) |
| message |  |  |  |  |  | string | 是 | 状态说明 |
| request_id |  |  |  |  |  | string | 是 | 本次请求的唯一标识，由系统生成，用于追查结果有异常时使用 |
| result |  |  |  |  |  | object | 是 | 服务返回结果 \ |
|  | match_ratio |  |  |  |  | number | 否 | 轨迹重合度取值[0,1] |
|  | match_distance |  |  |  |  | number | 否 | 重合的轨迹里程，单位：米 |
|  | mismatch_distance |  |  |  |  | number | 否 | 偏离的轨迹里程（单位：米）：基准轨迹里程 - 重合的轨迹里程 |
|  | baseline |  |  |  |  | object | 否 | 绑路优化后的基线轨迹 当传入"added_fields":"baseline"时返回 |
|  |  | distance |  |  |  | number | 否 | 优化后距离 |
|  |  | track |  |  |  | array | 否 | 优化纠偏后的轨迹点串，数组中每一项代表一个定位坐标，多个坐标构成轨迹 \ |
|  |  |  | lat |  |  | number | 否 | 纬度 |
|  |  |  | lng |  |  | number | 否 | 经度 |
|  |  |  | octime |  |  | number | 否 | 定位时间戳，单位：秒 |
|  |  |  | accuracy |  |  | number | 否 | 定位精度，单位：米 |
|  |  |  | direction |  |  | number | 否 | 方向角度，0-360度，0为正北，顺时针一周为360度 |
|  |  |  | speed |  |  | number | 否 | 速度，单位：千米/小时 |

#### 调用示例

> // POST请求，注意参数值要进行URL编码\
> [https://apis.map.qq.com/tracks/trace/compare/](https://apis.map.qq.com/tracks/trace/compare/)\
> Content-Type:application/json

```javascript
//请求body：
{
    "key": "******",
    "baseline": {
        "track": [
            {
                "lat": 36.771432,
                "lng": 119.177476,
                "loctime": 1677556306
            },
           //其它定位点省略
]
    },
    "target": {
        "track": [
            {
                "lat": 36.769809,
                "lng": 119.178988,
                "loctime": 1677556306
            },
           //其它定位点省略
        ]
    }
}
```

```javascript
{
    "status": 0,
    "message": "Success",
    "request_id": "92d23b0af3ba4dd9bc1bc90625491ea93c8e3c583a03c70fd59cf2886386b58a",
    "result": {
        "match_ratio": 0,
        "match_distance": 1657,
        "mismatch_distance": 93,
    }
}
```

### 32.14 更新日志

#### 2022.05.20

轨迹云服务上线，产品支持如下

1. 终端管理（创建、修改、删除、查询）
2. 终端/轨迹自定义字段管理（创建、修改、删除、查询）
3. 终端轨迹上报
4. 终端位置删除
5. 轨迹查询

## 33. 静态图

> 原文：https://lbs.qq.com/service/staticV2/staticGuide/staticOverview
> 分组：其他服务
> 收录页面：3 篇（按官网左侧文档树顺序）

### 33.1 入门及使用限制

#### 关于 静态图 API

腾讯位置服务 - 静态图API，只需要构造并请求一个HTTPS协议的URL，即可获取一张地图图片，用于嵌入一些无需交互的简单地图展示场景中。可通过接口参数设定地图位置、缩放、叠加标注和路线等，满足多种地图显示需求。

静态图API通过WebserviceAPI调用方式实现，使用前，请[申请开发密钥](https://lbs.qq.com/dev/console/key/add)，务必在调用服务时传送密钥。

#### 调用次数

具体额度请查看[配额说明](https://lbs.qq.com/dev/console/quotaImprove)。

超过日调用量和并发数的网站，可以通过以下途径解决：

超过日调用量和并发数的开发者，可通过以下途径解决：

1.对于多频次的相同请求，可通过缓存结果，并定时访问更新的方式，减少对在线服务调用的依赖；

2.申请企业认证后，您的账户配额会默认提升，您可以在控制台->配额管理->账户额度中进行额度分配

#### 图片大小限制

静态图支持返回的图片尺寸：宽度介于50到1680像素之间，高度介于50到1200像素之间。超过该尺寸范围将不返回图片。

#### 调用示例：

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=10&size=600*300&maptype=roadmap&markers=size:large|color:0xFFCCFF|label:k|39.8802147,116.415794&key=OB4BZ-D4W3U-*****](https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=10&size=600*300&maptype=roadmap&markers=size:large%7Ccolor:0xFFCCFF%7Clabel:k%7C39.8802147,116.415794&key=OB4BZ-D4W3U-*****)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/staticDoc)

#### 示例调用结果：

![](https://p.qpic.cn/lbsconsole/0/457e07dea06522262cca2a418aeb5cdb/0)

### 33.2 接口文档

#### 请求URL

静态图API，是通过构造一个HTTP协议的URL调用，获取一张地图的静态图片，可以通过参数指定地图位置、缩放级别、底图类型、叠加的覆盖物等。静态图API的调用形式如下：

> [https://apis.map.qq.com/ws/staticmap/v2/](https://apis.map.qq.com/ws/staticmap/v2/)

**如有海外需求**
[点此查看海外版 →](https://lbs.qq.com/service/webService/webServiceGuide/Overseas/staticDoc)

#### 参数说明

| 参数 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- |
| size | 是 | 地图静态图片大小，宽*高，单位像素。 | size=138*187 |
| key | 是 | 开发者密钥，[申请密钥](https://lbs.qq.com/dev/console/key/add) | key=您的key |
| center | 有条件必填 | 地图视图中心点，为经纬度坐标。<br>注意：有条件必填是指用户指定了markers、labels、path中至少一项，则此项可不填。 | center=39.12,116.54 |
| zoom |  | 地图视图的级别设置，取值范围4≤zoom≤18，18级仅在maptype=roadmap时支持 | zoom=10 |
| bounds | 有条件必填 | 通过设置一个矩形范围来显示地图<br>1. 系统会自动计算合适的缩放级别，以便设置的范围完整显示在图中<br>2. 本参数优先级高于center+zoom的组合参数<br>3. 参数格式：<br>bounds=lat,lng;lat,lng<br>矩形范围西南角坐标 和 东北角坐标，两坐标英文分号 " ; " 分隔， 纬度在前，经度在后，英文逗号" , " 分隔。 | bounds=39.933828,116.472588;39.960675,116.497993 |
| format | 否 | 支持png(默认),png8,gif,jpg | format=png |
| scale | 否 | 是否高清，取值2为高清（需要4≤zoom≤17），取值1为普清 | scale=2 |
| maptype | 否 | 底图类型,支持3种底图展示效果：<br>普通路网，roadmap<br>卫星，satellite<br>卫星叠加路网，hybrid | maptype=roadmap |
| markers | 否 | 用于标注图标，详见[图标(Markers)](https://lbs.qq.com/service/staticV2/staticGuide/staticDoc#8) | markers=color:blue |
| labels | 否 | 用于标注文本，详见[文本(labels)](https://lbs.qq.com/service/staticV2/staticGuide/staticDoc#9) | labels=border:1Isize:32Icolor:0x990099Ibgcolor:0xff00I<br>bold:1I北京市I39.114,116.58I天津市I39.25,116.87 |
| path | 否 | 用于标记一条路径，详见[路径(path)](https://lbs.qq.com/service/staticV2/staticGuide/staticDoc#9) | path=fillcolor:0xAA000033Icolor:0xFFFFFF00Iroutetype=1I<br>39.114,116.58I39.25,116.87I38.11,116.54 |

#### 权限验证

参数Key，必填。

通过QQ账户登录[开发密钥页面](https://lbs.qq.com/dev/console/key/add)即可免费申请。每个Key每天有调用次数限制，请见[使用限制](https://lbs.qq.com/service/staticV2/staticGuide/staticOverview)一节的调用次数说明。

Key是由类似以下这样一个字母、数字、连接线组成的字符串：

> OB4BZ-D4W3U-*****

Key使用示例：

> [https://apis.map.qq.com/ws/staticmap/v2/?key=您的key&size=500x400&center=39.12,116.54&zoom=12](https://apis.map.qq.com/ws/staticmap/v2/?key=%E6%82%A8%E7%9A%84key&size=500x400&center=39.12,116.54&zoom=12)

#### 地图位置

静态图API通过两种方式确定地图位置：

一种通过中心点和缩放级别定位地图位置，即：

**中心点参数center**

取值为一个经纬度，格式{纬度},{经度}，例如：center=39.12,116.54。

中心点的经纬度取值范围：纬度 3.5≤lat≤53, 经度 73.5≤lng≤135

**缩放级别参数zoom**

取值为一个整数数字，例如：zoom=12，取值范围 4≤zoom≤18。注意，只有[地图类型](https://lbs.qq.com/service/staticV2/staticGuide/staticDoc#7)为roadmap时，支持18级，其它类型只支持到17级。

另一种是[使用标记隐式定位地图](https://lbs.qq.com/service/staticV2/staticGuide/staticDoc#11)，即：

#### 地图图片规格

**图片大小**

size参数，必填。用于定义返回地图图片的矩形大小，是由字符 * 连接的两个数字组成的字符串，格式：{宽度}*{高度}。宽度取值范围50≤width≤1680，高度取值范围50≤height≤1200，单位像素，取整数值。

注意：

1、size的最大取值1680*1200是经过测试的建议值，超过该值并不保证能取得截图。

2、当设置scale=2参数时，size最大建议取值为900*900，因为最终图片大小是由size的宽高与scale乘积决定的。

size使用示例：

> [https://apis.map.qq.com/ws/staticmap/v2/?size=500*400&key=您的key&center=39.12,116.54&zoom=12](https://apis.map.qq.com/ws/staticmap/v2/?size=500*400&key=%E6%82%A8%E7%9A%84key&center=39.12,116.54&zoom=12)

**图片格式**

format，选填参数。

支持返回多种图片格式，包括png（png8）、gif、jpg。如不指定，默认返回png格式图片。

#### 是否高清

scale参数，选填。

scale取值为1时，按size指定的宽度、高度像素值大小返回地图图片。

scale取值为2时（注：4≤zoom≤17时支持），按size指定的宽度、高度像素值分别乘以2，返回地图图片，和scale等于1时相比，会使用大字体图源。这样只要在应用中显示图片时仍然按照size指定的宽和高显示，则在高分辨率屏幕上会有更清晰的显示效果。

注意：

- scale不同时，只是返回图片像素大小有区别，如字号是原来的2倍，显示的地图范围及地图上内容都没有区别。
- 当设置了scale=2时，最终返回的地图图片大小由size和scale的乘积决定，如size=200*200，scale=2时，实际返回的图片像素大小为400*400。

**普清底图（scale=1）示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=12&size=200*200&maptype=roadmap&key=您的key](https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=12&size=200*200&maptype=roadmap&key=%E6%82%A8%E7%9A%84key)

该示例将得到一张宽高为200px的图片

![](http://p.qpic.cn/lbsconsole/0/b7f7b9e85bd69e80cc90fa1908fc143d/0)

size=200*200

**高清底图（scale=2）示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=12&size=200*200&scale=2&maptype=roadmap&key=您的key](https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=12&size=200*200&scale=2&maptype=roadmap&key=%E6%82%A8%E7%9A%84key)

**该示例将得到一张宽高为400px的图片**

![](http://p.qpic.cn/lbsconsole/0/fad1d1bd06f531442a532838128b6961/0)

size=200*200&scale=2

#### 地图类型

参数maptype，选填。

取值范围包括：

- 普通路网，参数：maptype=roadmap
- 卫星，参数：maptype=satellite
- 卫星叠加路网，参数：maptype=hybrid

若不指定该参数，则默认使用普通路网，即roadmap

**卫星叠加路网示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=15&size=400x400&maptype=hybrid&key=您的key](https://apis.map.qq.com/ws/staticmap/v2/?center=39.8802147,116.415794&zoom=15&size=400x400&maptype=hybrid&key=%E6%82%A8%E7%9A%84key)

![](http://p.qpic.cn/lbsconsole/0/dce24bd4d036bd5f015d9964d19cc070/0)

maptype=hybrid

#### 图标（markers）

图标对应markers参数，选填。markers可以出现多次，每个markers参数定义一种样式的若干个标注，要定义多种样式，需要多个markers参数，所有markers参数定义的标注总和不超过50个。

markers参数的格式：{markerStyle|markerStyle|…}|location|location|… 。它有两个组成部分， 这两部分之间用竖线字符“|”连接，第一部分是markers样式集，第二部分是markers坐标集。第一部分样式集并不是必须设置的，都有缺省值，如果样式集不设置，只提供坐标集也可以。

**一、markers样式集**

markers参数的第一部分，格式：markerStyle|markerStyle|…，是由若干个以竖线字符“|”连接的markStyle组成的样式定义。每个markerStyle定义一个样式属性，格式为通过字符冒号“:”连接的一个键值对。

支持四种markerStyle属性：size（图标大小）、color（图标颜色）、label（图标编号）、icon（自定义图标url），其中前三种是针对系统预定义图标的，icon是用户自定义图标时用的。样式集所有属性说明参见**markers样式集属性表**。

**markers样式集属性表**

| 属性 | 说明 |
| --- | --- |
| size | 使用系统预定义图标时，指定大小,4种取值，分别为{large, mid, small,tiny}，代表的尺寸依次减小。<br>注：mid为默认值。 |
| color | 使用系统预定义图标时，指定颜色，从 {black, brown, green, purple, yellow, blue, gray, orange, red, white} 组中选一种颜色值，且只能支持这10种，默认blue。 |
| label | 使用系统预定义图标时，指定图标上标识的字符，可取值[0-9],[A-Z],[单个中文字]。默认无。label只在使用默认图标时有效，使用自定义图标时忽略该参数。 |
| icon | 用户自定义的图标，是一个url,如https://mapapi.qq.com/web/lbs/javascriptGL/demo/img/markerDefault.png，在使用时，用户需要进行网址编码。注意：icon属性最多只能出现8次，即最多8个自定义图标。 |

**二、markers坐标集**

markers参数的第二部分，格式location|location|…，是由若干个以竖线字符“|”连接的location组成的坐标集合。每个location指定了一个地理坐标，系统将在每个location定义的坐标处添加一个图标，每个location添加的图标样式均相同，且由markers参数第一部分的样式集定义。

location取值为坐标，坐标格式： lat，lng，lat是纬度，lng是经度。

**使用系统预定义图标示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.908823,116.397496&zoom=10&markers=color:blue|label:A|39.908823,116.397496&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.908823,116.397496&zoom=10&markers=color:blue%7Clabel:A%7C39.908823,116.397496&key=%E6%82%A8%E7%9A%84key&size=300*200)

该示例将在指定坐标处添加一个蓝色的预设图标，且图标编号为A

使用系统预定义图标

**使用系统预定义多图标示例**

![](http://p.qpic.cn/lbsconsole/0/722cf9aa296bbe24fe00aebd3e7f1974/0)

使用系统预定义图标

**使用系统预定义多图标示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=23.731180,114.722285&zoom=15&size=517*398&maptype=roadmap&markers=size:large|color:red|23.731180,114.722285&markers=size:large|color:blue|label:A|23.731141,114.714861&markers=size:large|color:blue|label:B|23.735619,114.722071&markers=size:large|color:blue|label:C|23.724697,114.718080&key=您的key](https://apis.map.qq.com/ws/staticmap/v2/?center=23.731180,114.722285&zoom=15&size=517*398&maptype=roadmap&markers=size:large%7Ccolor:red%7C23.731180,114.722285&markers=size:large%7Ccolor:blue%7Clabel:A%7C23.731141,114.714861&markers=size:large%7Ccolor:blue%7Clabel:B%7C23.735619,114.722071&markers=size:large%7Ccolor:blue%7Clabel:C%7C23.724697,114.718080&key=%E6%82%A8%E7%9A%84key)

该示例将在指定坐标处添加了3个蓝色的预设图标和1个红色的预设图标

![](http://p.qpic.cn/lbsconsole/0/d329db08c396d0665b2991140514a097/0)

使用系统预定义图标

**使用用户自定义图标示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.908823,116.397496&zoom=10&markers=icon:https://lbs.qq.com|39.908823,116.397496|39.86499,116.37901&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.908823,116.397496&zoom=10&markers=icon:https://lbs.qq.com%7C39.908823,116.397496%7C39.86499,116.37901&key=%E6%82%A8%E7%9A%84key&size=300*200)

该示例在指定坐标（39.908823,116.397496）和（39.86499,116.37901）处，分别添加用户指定URL的图标。

![](http://p.qpic.cn/lbsconsole/0/d79f2c88010c54abea1438c982a36721/0)

使用用户自定义图标

#### 文本（labels）

文字覆盖物对应labels参数，选填。一个labels参数定义一种样式的若干个文字串，要定义多种样式的文字，需要提供多个labels参数。

labels参数格式：{labelStyle|labelStyle|…}|content|location|… 。它有两个组成部分，这两部分之间用竖线字符“|”连接，第一部分是label样式集，第二部分是labels标签文本集，样式集并不是必须设置，都有缺省样式值，如果不设置，只提供标签文本集也可以。

**一、labels样式集**

labels参数的第一部分，格式：labelStyle|labelStyle|…，是由若干个以竖线字符“|”连接的labelStyle组成的样式定义。每个labelStyle定义一个样式属性，格式为通过字符冒号“:”连接的一个键值对。

样式集共支持六种labelStyle属性：size（字体大小）、color（字体颜色）、bgcolor（文本块背景颜色）、border（是否有边框）、anchor（文本块锚点位置）、offset（相对锚点位置的偏移量），其中前4种是用于定义文本块风格的，后2种是用于定义文本块与坐标的对齐方式的。样式集所有属性说明参见**labels样式集属性表**。

**labels样式集属性表**

| 属性 | 说明 |
| --- | --- |
| size | 字体大小，取值范围在(6,96)，默认12px |
| color | 字体颜色，十六进制表示，如0x000000 |
| bgcolor | 背景颜色，十六进制表示，如0xFF0000 |
| border | 是否有边框，0表示没有，1表示有。默认为1。边框颜色为0x999999，不可修改 |
| anchor | 文本块对齐锚点，即文本块对准坐标点的位置。<br>anchor取值为0-7的整数，默认0，各取值说明：<br>0 文本块左上角<br>1 文本块左边框中部<br>2 文本块左下角<br>3 文本块下边框中部<br>4 文本块右下角<br>5 文本块右边框中部<br>6 文本块右上角<br>7 文本块上边框中部 |
| offset | 文本块对齐锚点相对于坐标点的偏移量，格式为：x_y。 x和y都为整数，用下划线（_）连接。<br>x表示基于坐标点向左右的偏移量，向右为正，向左为负；<br>y表示基于坐标点向上下的偏移量，向下为正，向上为负。 |

**anchor和offset参数**

这两个参数用于精确设置文本块相对坐标点的位置。以下将通过两个示例说明两个参数的作用。

**通过anchor对齐的示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.981823,116.306419&zoom=16&labels=border:1|size:12|color:0x000000|bgcolor:0x2fe40000|anchor:3|腾讯地图|39.981823,116.306419&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.981823,116.306419&zoom=16&labels=border:1%7Csize:12%7Ccolor:0x000000%7Cbgcolor:0x2fe40000%7Canchor:3%7C%E8%85%BE%E8%AE%AF%E5%9C%B0%E5%9B%BE%7C39.981823,116.306419&key=%E6%82%A8%E7%9A%84key&size=300*200)

该示例将在坐标（39.981823,116.306419）（对应“银科大厦”坐标）处添加文本块“腾讯地图”，anchor设置为3，表示文本块的下边框中部对准坐标点。效果如图：

![](http://p.qpic.cn/lbsconsole/0/86c4bfc912581379b6b80b3075bf34d9/0)

anchor:3

**通过anchor和offset对齐的示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.981823,116.306419&zoom=16&labels=border:1|size:12|color:0x000000|bgcolor:0x2fe40000|anchor:3|offset:0_-5|腾讯地图|39.981823,116.306419&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.981823,116.306419&zoom=16&labels=border:1%7Csize:12%7Ccolor:0x000000%7Cbgcolor:0x2fe40000%7Canchor:3%7Coffset:0_-5%7C%E8%85%BE%E8%AE%AF%E5%9C%B0%E5%9B%BE%7C39.981823,116.306419&key=%E6%82%A8%E7%9A%84key&size=300*200)

该示例在示例1的基础上，将文本块的相对坐标点的位置向上平移5像素，即offset设置为0,-5，x为0，y为-5。效果如图：

![](http://p.qpic.cn/lbsconsole/0/86c4bfc912581379b6b80b3075bf34d9/0)

anchor:3|offset:(0,-5)

**二、labels文本集**

labels的第二部分，格式：content|location|…，由若干个“content|location”组合通过字符竖线“|”构成，content和location分别表示要添加的文本串和位置坐标，这两个属性需要成对出现。

最多支持添加30个标签，即content|location 组合最多出现30次，其中centent最多支持13个中文字符，或者25个英文字符。

labels文本集格式举例：北京市海淀区海淀大街38号|39.981899,116.306365|第三技术交易大厦|39.98412,116.3075

**多个文本示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.982823,116.307419&zoom=16&labels=border:1|size:10|color:0x000000|bgcolor:0x2fe40000|北京市海淀区海淀大街38号|39.981899,116.306365|中国技术交易大厦|39.98412,116.3075&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.982823,116.307419&zoom=16&labels=border:1%7Csize:10%7Ccolor:0x000000%7Cbgcolor:0x2fe40000%7C%E5%8C%97%E4%BA%AC%E5%B8%82%E6%B5%B7%E6%B7%80%E5%8C%BA%E6%B5%B7%E6%B7%80%E5%A4%A7%E8%A1%9738%E5%8F%B7%7C39.981899,116.306365%7C%E4%B8%AD%E5%9B%BD%E6%8A%80%E6%9C%AF%E4%BA%A4%E6%98%93%E5%A4%A7%E5%8E%A6%7C39.98412,116.3075&key=%E6%82%A8%E7%9A%84key&size=300*200)

该示例将在两个坐标位置分别添加文本块，效果如图：

![](http://p.qpic.cn/lbsconsole/0/e0a425f69640887556887a964c532f58/0)

北京市海淀区海淀大街38号|39.981899,116.306365|中国技术交易大厦|39.98412,116.3075

#### 路径（path）

路径覆盖物对应path，选填。path参数可以出现多次，每个path参数定义一条路径（即多折线），最多支持256条路径。

path参数的格式：{pathStyle|pathStyle|…}|location|location|… 。 它有两个组成部分，这两部分之间用竖线字符“|”连接，第一部分是path样式集，第二部分是path坐标集，样式集并不是必须设置，都有缺省值，如果样式集不设置，只提供path坐标集也可以，此时path的第一个元素是坐标或地点。

**一、path样式集**

path参数的第一部分，格式：pathStyle|pathStyle|…，是由若干个以竖线字符“|”连接的pathStyle组成的样式定义。每个pathStyle定义一个样式属性，格式为通过字符冒号“:”连接的一个键值对。目前支持两种pathStyle属性：color（线条颜色）、weight（线条宽度）。所有属性说明参见**path样式集属性表**。

**path样式集属性表**

| 属性 | 说明 |
| --- | --- |
| color | 字体颜色，十六进制表示，如0x000000，默认值0x1583F4。透明度，默认不透明。 注意，支持24位或32位十六进制颜色值。32位颜色值中，最后两个十六进制字符指定alpha透明度。透明度取值为00(完全不透明)到FF（完全透明）。 |
| weight | 用于指定路径宽度（以像素为单位），默认宽度5像素 |

color和weight组合使用，可以得到不同类型的线型。例如以下组合：

- 蓝色，半透明：color:0x0000ff|weight:5
- 红色实线：color:0xff0000|weight:3
- 红色粗实线：color:0xff0000|weight:10

**二、path坐标集**

path参数的第二部分，格式location|location|…，是由若干个以竖线字符“|”连接的location组成的坐标集合。最多支持800个location，最少2个。

location取值为坐标，坐标格式： {纬度},{经度}。注意：系统最终将把每个location对应的坐标连接成一条折线，折线的样式由第一部分样式集定义。

压缩path坐标集长度：为使http/get方法在有限长度下能传递更多的坐标点数，满足较长path可以绘制到地图上，我们提供了坐标点串的压缩方法，
在点串前增加参数：cmp:1 代表传入的location为压缩坐标串，path坐标集压缩方法见如下代码：

```javascript
//原始未压缩的点串
var coors=[22.547803,114.049466,22.547980,114.051226,22.548237,114.054228,22.548323,114.055105,...];
for (var i = coors.length-1; i >1 ; i--){
    coors[i] = coors[i]*1000000 - coors[i-2]*1000000
}
/*
coors[]数据压缩后为：[22.547803,114.049466,177,1760,257,3002,86,877,...]
在转为字符串后其长度会大幅缩短
*/
```

**红色实线路径示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.982823,116.307419&zoom=16&path=color:0xff000000|weight:3|39.981899,116.306365|39.98406,116.30752&key=您的keysize=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.982823,116.307419&zoom=16&path=color:0xff000000%7Cweight:3%7C39.981899,116.306365%7C39.98406,116.30752&key=%E6%82%A8%E7%9A%84keysize=300*200)

该示例将绘制一条连接 "39.981899,116.306365|39.98406,116.30752"两个位置的路径，颜色为红色，完全不透明，宽度为3px，效果如图：

![](http://p.qpic.cn/lbsconsole/0/625631761b4fc4561d4ba3bd16aa0593/0)

color:0xff000000|weight:3|39.981899,116.306365|39.98406,116.30752

**使用缺省样式的路径示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.982823,116.307419&zoom=16&path=39.981899,116.306365|39.98406,116.30752|39.982823,116.307419&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.982823,116.307419&zoom=16&path=39.981899,116.306365%7C39.98406,116.30752%7C39.982823,116.307419&key=%E6%82%A8%E7%9A%84key&size=300*200)

该例子将绘制一条依次连接 坐标（39.981899,116.306365），坐标（39.98406,116.30752），坐标（39.982823,116.307419）三个位置的路径，使用缺省的蓝色半透明线样式。效果如图：

![](http://p.qpic.cn/lbsconsole/0/0f08889a9f3f2d4aa76c17970a8a6be6/0)

39.981899,116.306365|39.98406,116.30752|39.982823,116.307419

**使用压缩path集绘制橙色路线示例**

> [https://apis.map.qq.com/ws/staticmap/v2?size=500x500&path=color:0xff660000|cmp:1|39.831561,116.605579|-20,2106|0,0|4723,99|6054,39|3888,72&key=您的key](https://apis.map.qq.com/ws/staticmap/v2?size=500x500&path=color:0xff660000%7Ccmp:1%7C39.831561,116.605579%7C-20,2106%7C0,0%7C4723,99%7C6054,39%7C3888,72&key=%E6%82%A8%E7%9A%84key)

效果如图：

![](http://p.qpic.cn/lbsconsole/0/0efc06d69b88669c20617d44b6b51b68/0)

color:0xff660000|cmp:1|39.831561,116.605579|-20,2106|0,0|4723,99|6054,39|3888,72

#### 多边形（polygons）

多边形覆盖物对应polygons，选填。polygons参数可以出现多次，每个polygons参数定义一个多边形，最多支持50个多边形

polyogns参数的格式：{border-color|border-width|fillcolor}|{lat,lng|lat,lng|…}。 它有两个组成部分，这两部分之间用竖线字符“|”连接，第一部分是polygons样式集，第二部分是polygons坐标集，样式集并不是必须设置，都有缺省值，如果样式集不设置，只提供polygons坐标集也可以，此时polygons的第一个元素是坐标或地点。

**一、path样式集**

polygon参数的第一部分，格式：{border-color|border-width|fillcolor}，是由若干个以竖线字符“|”连接的Style组成的样式定义。每个Style定义一个样式属性，格式为通过字符冒号“:”连接的一个键值对。目前支持两种pathStyle属性：border-color（边框颜色）、border-width（边框宽度）、fillcolor（填充颜色）。所有属性说明参见**polygons样式集属性表**。

**polygons样式集属性表**

| 属性 | 说明 |
| --- | --- |
| border-color | 边框颜色，十六进制表示，如0x000000。 注意，支持24位或32位十六进制颜色值。32位颜色值中，最后两个十六进制字符指定alpha透明度。透明度取值为00(完全不透明)到FF（完全透明）。 |
| border-width | 边框宽度 |
| fillcolor | 填充颜色，十六进制表示，如0x000000。 注意，支持24位或32位十六进制颜色值。32位颜色值中，最后两个十六进制字符指定alpha透明度。透明度取值为00(完全不透明)到FF（完全透明）。 |

**二、polygons坐标集**

polygons参数的第二部分，格式{lat,lng|lat,lng|…}，是由若干个以竖线字符“|”连接的location组成的坐标集合。最多支持256个location，最少3个。

**默认polygons示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.917998,116.397014&zoom=13&polygons=39.922750,116.391620|39.922871,116.401715|39.912995,116.402850|39.913394,116.392514&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.917998,116.397014&zoom=13&polygons=39.922750,116.391620%7C39.922871,116.401715%7C39.912995,116.402850%7C39.913394,116.392514&key=%E6%82%A8%E7%9A%84key&size=300*200)

该示例将绘制一个连接 "39.922750,116.391620|39.922871,116.401715|39.912995,116.402850|39.913394,116.392514"的四边形轮廓，效果如图：

![](https://p.qpic.cn/lbsconsole/0/421aa8d6f9d1fd5f385ed98e07cbe4c5/0)

**橙色边框polygons**

> [https://apis.map.qq.com/ws/staticmap/v2/?center=39.917998,116.397014&zoom=13&polygons=border-color:0xff6600ff|border-width:5|fillcolor:0xff663300|39.922750,116.391620|39.922871,116.401715|39.912995,116.402850|39.913394,116.392514&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?center=39.917998,116.397014&zoom=13&polygons=border-color:0xff6600ff%7Cborder-width:5%7Cfillcolor:0xff663300%7C39.922750,116.391620%7C39.922871,116.401715%7C39.912995,116.402850%7C39.913394,116.392514&key=%E6%82%A8%E7%9A%84key&size=300*200)

该例子将绘制一个依次连接 坐标（39.922750,116.391620），坐标（39.922871,116.401715），坐标（39.912995,116.402850），坐标（39.913394,116.392514）的四边形轮廓，边框颜色为不透明橙色，填充颜色为纯透明橙色。效果如图：

![](https://p.qpic.cn/lbsconsole/0/d3da9205421a924a3caed77cb06e5bc5/0)

border-color:0xff6600ff|border-width:5|fillcolor:0xff663300|39.922750,116.391620|39.922871,116.401715|39.912995,116.402850|39.913394,116.392514

#### 使用标记隐式定位地图

一般需要提供center和zoom参数，才能确认地图的中心点和缩放级别。不过如果提供了markers、labels或path参数，静态图API也可以根据这些标记的坐标集合，隐式计算出地图位置，给出估算的中心点、缩放级别，这样估算出的位置，可使所有标记尽量出现在可视范围内。

提供一个以上标记，就可以进行隐式定位，使得所有标记都显示在地图静态图范围内。以下示例将得到包含银科大厦、中国技术交易大厦、（39.982823,116.307419）三个位置的标记的地图。

**隐式定位地图示例**

> [https://apis.map.qq.com/ws/staticmap/v2/?markers=size:small|北京市银科大厦|北京市中国技术交易大厦|39.982823,116.307419&key=您的key&size=300*200](https://apis.map.qq.com/ws/staticmap/v2/?markers=size:small%7C%E5%8C%97%E4%BA%AC%E5%B8%82%E9%93%B6%E7%A7%91%E5%A4%A7%E5%8E%A6%7C%E5%8C%97%E4%BA%AC%E5%B8%82%E4%B8%AD%E5%9B%BD%E6%8A%80%E6%9C%AF%E4%BA%A4%E6%98%93%E5%A4%A7%E5%8E%A6%7C39.982823,116.307419&key=%E6%82%A8%E7%9A%84key&size=300*200)

![](http://p.qpic.cn/lbsconsole/0/bdef9aefacba4d2b26636e36ca7b7187/0)

### 33.3 更新日志

#### 2021-06-29

- 路径绘制支持传入压缩坐标串，可传入更多坐标点，绘制更长的路径\  
    [查看详情](https://lbs.qq.com/service/staticV2/staticGuide/staticDoc#10)

#### 2018-6-27

新增：

- 支持传入一个矩形坐标范围（bounds）来显示地图，系统自动计算合适的缩放级别，以便设置的范围完整显示在图中，较center+zoom参数组合更为易用

#### 2014-7-18

新增：

- 高清底图、卫星图、地形图；
- labes覆盖物；
- 标记隐式定位地图。
