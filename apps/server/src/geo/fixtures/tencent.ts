/** Constructed from Tencent's public WebService response examples; no recorded keys or requests. */
export const suggestionResponse = {
  status: 0,
  count: 1,
  data: [
    {
      id: "poi-kuanzhai",
      title: "宽窄巷子",
      address: "四川省成都市青羊区",
      category: "风景名胜",
      location: { lat: 30.6635194, lng: 104.0536284 },
      adcode: 510105,
      province: "四川省",
      city: "成都市",
      district: "青羊区",
    },
  ],
}

export const reverseResponse = {
  status: 0,
  result: {
    address: "四川省成都市青羊区宽巷子",
    formatted_addresses: { recommend: "宽窄巷子附近", rough: "宽窄巷子" },
    pois: [
      {
        id: "poi-kuanzhai",
        title: "宽窄巷子",
        location: { lat: 30.6635194, lng: 104.0536284 },
      },
    ],
  },
}

export const matrixResponse = {
  status: 0,
  result: {
    rows: [
      {
        elements: [
          { distance: 0, duration: 0 },
          { distance: 3200, duration: 480 },
        ],
      },
      {
        elements: [
          { distance: 3600, duration: 540 },
          { distance: 0, duration: 0 },
        ],
      },
    ],
  },
}

export const districtResponse = {
  status: 0,
  result: [
    [
      {
        id: "510100",
        name: "成都",
        fullname: "成都市",
        level: 2,
        location: { lat: 30.657, lng: 104.066 },
      },
      {
        id: "310000",
        name: "上海",
        fullname: "上海市",
        level: 1,
        location: { lat: "31.2304", lng: "121.4737" },
      },
      {
        id: "510000",
        name: "四川",
        fullname: "四川省",
        level: 1,
        location: { lat: 30.659, lng: 104.075 },
      },
      {
        id: "510105",
        name: "青羊",
        fullname: "青羊区",
        level: 3,
        location: { lat: 30.673, lng: 104.062 },
      },
      {
        id: "419001",
        name: "济源",
        fullname: "济源市",
        level: 3,
        location: { lat: 35.067, lng: 112.602 },
      },
    ],
  ],
}
