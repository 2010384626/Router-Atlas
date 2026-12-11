import { describe, expect, it } from "vitest"
import { buildNavLinks, type NavApp, type NavLinks, TRAVEL_MODES, type TravelMode } from "./index"

const APPS: NavApp[] = ["amap", "baidu", "tencent"]
const DEST = Object.freeze({ name: "宽窄巷子", lat: 30.663519, lng: 104.053628 })
const OPTS = Object.freeze({ tencentReferer: "test-browser-key" })

function parameter(link: string, key: string): string {
  const encoded = link
    .split("?")[1]
    ?.split("&")
    .find((part) => part.startsWith(`${key}=`))
    ?.slice(key.length + 1)
  expect(encoded).toBeDefined()
  return decodeURIComponent(encoded ?? "")
}

function embeddedNames(app: NavApp, links: NavLinks): string[] {
  if (app === "amap") return [parameter(links.web, "to").split(",")[2]]
  const urls = links.scheme ? [links.web, links.scheme] : [links.web]
  return urls.flatMap((url) =>
    app === "baidu" ? [parameter(url, "title"), parameter(url, "content")] : [parameter(url, "to")],
  )
}

describe("navigation URI contracts (PLAN §9.1; official docs checked 2026-12-07)", () => {
  it.each<{ app: NavApp; mode: TravelMode; expected: NavLinks }>([
    {
      app: "amap",
      mode: "driving",
      expected: {
        web: "https://uri.amap.com/navigation?to=104.053628,30.663519,%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&mode=car&src=routeatlas&callnative=1",
      },
    },
    {
      app: "amap",
      mode: "walking",
      expected: {
        web: "https://uri.amap.com/navigation?to=104.053628,30.663519,%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&mode=walk&src=routeatlas&callnative=1",
      },
    },
    {
      app: "amap",
      mode: "bicycling",
      expected: {
        web: "https://uri.amap.com/navigation?to=104.053628,30.663519,%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&mode=ride&src=routeatlas&callnative=1",
      },
    },
    {
      app: "baidu",
      mode: "driving",
      expected: {
        scheme:
          "baidumap://map/marker?location=30.663519,104.053628&title=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&content=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&coord_type=gcj02&src=webapp.routeatlas.web",
        web: "https://api.map.baidu.com/marker?location=30.663519,104.053628&title=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&content=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&output=html&coord_type=gcj02&src=webapp.routeatlas.web",
      },
    },
    {
      app: "baidu",
      mode: "walking",
      expected: {
        scheme:
          "baidumap://map/marker?location=30.663519,104.053628&title=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&content=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&coord_type=gcj02&src=webapp.routeatlas.web",
        web: "https://api.map.baidu.com/marker?location=30.663519,104.053628&title=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&content=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&output=html&coord_type=gcj02&src=webapp.routeatlas.web",
      },
    },
    {
      app: "baidu",
      mode: "bicycling",
      expected: {
        scheme:
          "baidumap://map/marker?location=30.663519,104.053628&title=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&content=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&coord_type=gcj02&src=webapp.routeatlas.web",
        web: "https://api.map.baidu.com/marker?location=30.663519,104.053628&title=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&content=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&output=html&coord_type=gcj02&src=webapp.routeatlas.web",
      },
    },
    {
      app: "tencent",
      mode: "driving",
      expected: {
        scheme:
          "qqmap://map/routeplan?type=drive&fromcoord=CurrentLocation&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
        web: "https://apis.map.qq.com/uri/v1/routeplan?type=drive&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
      },
    },
    {
      app: "tencent",
      mode: "walking",
      expected: {
        scheme:
          "qqmap://map/routeplan?type=walk&fromcoord=CurrentLocation&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
        web: "https://apis.map.qq.com/uri/v1/routeplan?type=walk&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
      },
    },
    {
      app: "tencent",
      mode: "bicycling",
      expected: {
        scheme:
          "qqmap://map/routeplan?type=bike&fromcoord=CurrentLocation&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
        web: "https://apis.map.qq.com/uri/v1/routeplan?type=walk&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
      },
    },
  ])("builds exact $app / $mode links", ({ app, mode, expected }) => {
    expect(buildNavLinks(app, DEST, mode, OPTS)).toStrictEqual(expected)
  })

  it("requests bus/transit in all three native handoffs, without inventing an origin coordinate", () => {
    const amap = buildNavLinks("amap", DEST, "transit", OPTS)
    expect(amap.web).toBe(
      "https://uri.amap.com/navigation?to=104.053628,30.663519,%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&mode=bus&src=routeatlas&callnative=1",
    )
    const baidu = buildNavLinks("baidu", DEST, "transit", OPTS)
    expect(baidu.scheme).toBe(
      "baidumap://map/direction?origin=%E6%88%91%E7%9A%84%E4%BD%8D%E7%BD%AE&destination=30.663519,104.053628&mode=transit&coord_type=gcj02&src=webapp.routeatlas.web",
    )
    expect(baidu.web).toBe(buildNavLinks("baidu", DEST, "driving", OPTS).web)
    const tencent = buildNavLinks("tencent", DEST, "transit", OPTS)
    expect(tencent.scheme).toBe(
      "qqmap://map/routeplan?type=bus&fromcoord=CurrentLocation&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
    )
    expect(tencent.web).toBe(
      "https://apis.map.qq.com/uri/v1/routeplan?type=bus&to=%E5%AE%BD%E7%AA%84%E5%B7%B7%E5%AD%90&tocoord=30.663519,104.053628&referer=test-browser-key",
    )
  })

  it("keeps six-decimal GCJ-02 values unchanged and confines coordinate order to each provider", () => {
    const dest = Object.freeze({ name: "Gate", lat: 30.654321, lng: 104.123456 })
    const amap = buildNavLinks("amap", dest, "driving", OPTS)
    const baidu = buildNavLinks("baidu", dest, "driving", OPTS)
    const tencent = buildNavLinks("tencent", dest, "driving", OPTS)
    expect(parameter(amap.web, "to")).toBe("104.123456,30.654321,Gate")
    for (const link of [baidu.web, baidu.scheme ?? ""]) {
      expect(parameter(link, "location")).toBe("30.654321,104.123456")
      expect(parameter(link, "coord_type")).toBe("gcj02")
    }
    for (const link of [tencent.web, tencent.scheme ?? ""]) {
      expect(parameter(link, "tocoord")).toBe("30.654321,104.123456")
      // Tencent's default coord_type=2 already represents GCJ-02.
      expect(link).not.toContain("coord_type=1")
    }
    expect(dest).toStrictEqual({ name: "Gate", lat: 30.654321, lng: 104.123456 })
  })

  it.each(APPS)("omits concrete origins and waypoints for %s", (app) => {
    for (const mode of TRAVEL_MODES) {
      const links = buildNavLinks(app, DEST, mode, OPTS)
      for (const url of [links.web, ...(links.scheme ? [links.scheme] : [])]) {
        expect(url).not.toMatch(/[?&](?:from|via|viaPoints|passes)=/)
        if (url.startsWith("baidumap://map/direction?")) {
          expect(parameter(url, "origin")).toBe("我的位置")
        } else {
          expect(url).not.toMatch(/[?&]origin=/)
        }
        if (url.startsWith("qqmap:")) {
          expect(parameter(url, "fromcoord")).toBe("CurrentLocation")
        } else {
          expect(url).not.toMatch(/[?&]fromcoord=/)
        }
      }
    }
  })

  it("uses Amap's callnative rather than a second scheme link", () => {
    const links = buildNavLinks("amap", DEST, "walking", OPTS)
    expect(links).not.toHaveProperty("scheme")
    expect(parameter(links.web, "callnative")).toBe("1")
    expect(parameter(links.web, "src")).toBe("routeatlas")
  })

  it("keeps Baidu's web pin fallback in every mode and existing native pins outside transit", () => {
    for (const mode of TRAVEL_MODES) {
      const links = buildNavLinks("baidu", DEST, mode, OPTS)
      expect(links.web).toMatch(/^https:\/\/api\.map\.baidu\.com\/marker\?/)
      expect(parameter(links.web, "output")).toBe("html")
      const pins = mode === "transit" ? [links.web] : [links.web, links.scheme ?? ""]
      if (mode !== "transit") expect(links.scheme).toMatch(/^baidumap:\/\/map\/marker\?/)
      for (const url of pins) {
        expect(url).not.toContain("direction")
        expect(url).not.toMatch(/[?&]mode=/)
        expect(parameter(url, "coord_type")).toBe("gcj02")
      }
    }
  })

  it("falls back to walking only for Tencent's unsupported web bike mode", () => {
    const links = buildNavLinks("tencent", DEST, "bicycling", OPTS)
    expect(parameter(links.web, "type")).toBe("walk")
    expect(parameter(links.scheme ?? "", "type")).toBe("bike")
  })
})

describe("navigation names", () => {
  it.each(APPS)(
    "removes URI subfield delimiters and every newline before encoding for %s",
    (app) => {
      const name = `A|B;C,D&E=F\r\nG${String.fromCodePoint(0x85)}H${String.fromCodePoint(0x2028)}I${String.fromCodePoint(0x2029)}J`
      const links = buildNavLinks(app, { ...DEST, name }, "driving", OPTS)
      for (const actual of embeddedNames(app, links)) expect(actual).toBe("ABCDEFGHIJ")
    },
  )

  it.each(APPS)("cleans before truncating to 30 Unicode code points for %s", (app) => {
    const name = `${"|;,&=\r\n".repeat(20)}${"🚲".repeat(31)}`
    const links = buildNavLinks(app, { ...DEST, name }, "walking", OPTS)
    for (const actual of embeddedNames(app, links)) {
      expect(actual).toBe("🚲".repeat(30))
      expect(Array.from(actual)).toHaveLength(30)
    }
  })

  it.each(APPS)("never splits a surrogate pair at the 30-code-point boundary for %s", (app) => {
    const name = `${"门".repeat(29)}🚲after`
    const links = buildNavLinks(app, { ...DEST, name }, "bicycling", OPTS)
    for (const actual of embeddedNames(app, links)) expect(actual).toBe(`${"门".repeat(29)}🚲`)
  })

  it.each(APPS)(
    "encodes names once, preserving spaces, non-ASCII and reserved characters for %s",
    (app) => {
      const name = "🚲 Café #1?/50%+门"
      const links = buildNavLinks(app, { ...DEST, name }, "driving", OPTS)
      for (const actual of embeddedNames(app, links)) expect(actual).toBe(name)
      for (const url of [links.web, ...(links.scheme ? [links.scheme] : [])]) {
        expect(url).toContain("%F0%9F%9A%B2%20Caf%C3%A9%20%231%3F%2F50%25%2B%E9%97%A8")
        expect(url).not.toContain("#")
        expect(url).not.toContain(" ")
      }
    },
  )

  it.each(APPS)("does not interpret percent-encoded input as URI syntax for %s", (app) => {
    const name = "%26mode%3Dwalk"
    const links = buildNavLinks(app, { ...DEST, name }, "driving", OPTS)
    for (const actual of embeddedNames(app, links)) expect(actual).toBe(name)
    expect(links.web).toContain("%2526mode%253Dwalk")
  })

  it.each(APPS)("replaces malformed UTF-16 without throwing for %s", (app) => {
    const name = `A${String.fromCharCode(0xd800)}B${String.fromCharCode(0xdc00)}C`
    const links = buildNavLinks(app, { ...DEST, name }, "driving", OPTS)
    for (const actual of embeddedNames(app, links)) expect(actual).toBe("A�B�C")
  })
})

describe("Tencent referer", () => {
  it.each(["", "  ", "\r\n\t"])("uses routeatlas when the browser key is empty (%j)", (value) => {
    const links = buildNavLinks("tencent", DEST, "driving", { tencentReferer: value })
    expect(links.web).toMatch(/&referer=routeatlas$/)
    expect(links.scheme).toMatch(/&referer=routeatlas$/)
  })

  it("trims and encodes the provided browser key as one query value on both links", () => {
    const links = buildNavLinks("tencent", DEST, "driving", {
      tencentReferer: " route atlas/演示?x=1&y=2#z+% ",
    })
    for (const url of [links.web, links.scheme ?? ""]) {
      expect(url).toMatch(/&referer=route%20atlas%2F%E6%BC%94%E7%A4%BA%3Fx%3D1%26y%3D2%23z%2B%25$/)
      expect(parameter(url, "referer")).toBe("route atlas/演示?x=1&y=2#z+%")
      expect(url).not.toContain("&y=")
      expect(url).not.toContain("#")
    }
  })

  it.each(["amap", "baidu"] as const)("does not include the Tencent referer in %s links", (app) => {
    const links = buildNavLinks(app, DEST, "driving", OPTS)
    expect(links.web).not.toContain(OPTS.tencentReferer)
    expect(links.web).not.toContain("referer=")
    if (links.scheme) expect(links.scheme).not.toContain(OPTS.tencentReferer)
  })
})
