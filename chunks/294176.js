n.d(t, { H: () => h, r: () => g });
var i,
    r =
        (((i = {}).PHONE = "phone"),
        (i.TABLET = "tablet"),
        (i.LAPTOP = "laptop"),
        (i.DESKTOP = "desktop"),
        (i.COMPUTER = "computer"),
        (i.VR_HEADSET = "vr_headset"),
        i);
let a = new Set(Object.values(r));
var s = n(855986),
    l = n(723702);
let o = new Set([
    "system product name",
    "system manufacturer",
    "to be filled by oem",
    "default string",
    "not applicable",
    "none",
    "unknown",
    "oem",
]);
function d(e) {
    let t = e?.trim();
    if (null == t || "" === t) return null;
    let n = t.toLowerCase().replace(/\./g, "").replace(/\s+/g, " ");
    return o.has(n) ? null : t;
}
var c = n(528767),
    u = n(191601),
    _ = n(148052),
    E = n(146587);
let A = /^(DESKTOP|LAPTOP)-[A-Z0-9]{7}$/i,
    f = { ios: "ios", android: "android", macos: "mac", windows: "windows", linux: "linux" };
async function h() {
    let e;
    if (!(0, l.xl)()) return { platform: "web", formFactor: "browser", name: null };
    let t = await (null != (e = window.DiscordNative)
            ? (async function (e) {
                  var t;
                  let n = null;
                  try {
                      n = (await e.hardware?.getDeviceInfo?.()) ?? null;
                  } catch {}
                  return {
                      name: n?.computerName ?? null,
                      model: d(n?.model),
                      os: (0, l.R0)() ?? null,
                      type: ((t = n?.type), (a.has(t) ? t : null) ?? r.COMPUTER),
                  };
              })(e)
            : (async function () {
                  let { userAgent: e } = window.navigator,
                      t = window.navigator.userAgentData,
                      n = null;
                  try {
                      n = (await t?.getHighEntropyValues?.(["model"]))?.model ?? null;
                  } catch {}
                  let i = (0, l.R0)() ?? null,
                      a = null;
                  return (
                      (0, l.q4)()
                          ? (a = r.VR_HEADSET)
                          : "ios" === i
                            ? (a = /iPhone|iPod/.test(e) ? r.PHONE : r.TABLET)
                            : "android" === i
                              ? (a = t?.mobile === !0 || /Mobile/.test(e) ? r.PHONE : r.TABLET)
                              : ("windows" === i || "macos" === i || "linux" === i) && (a = r.COMPUTER),
                      { name: null, model: d(n), os: i, type: a }
                  );
              })()),
        n = (null != t.os ? f[t.os] : null) ?? "other",
        i = "windows" === n && null != t.name && A.test(t.name),
        s = i && t.name?.toUpperCase().startsWith("LAPTOP-") === !0;
    return {
        platform: n,
        formFactor: (function (e, t, n) {
            switch (e) {
                case r.TABLET:
                    return "tablet";
                case r.LAPTOP:
                    return "laptop";
                case r.DESKTOP:
                    return "desktop";
                case r.COMPUTER:
                case null:
                    if ("ios" === t || "android" === t) return "phone";
                    return n ? "laptop" : "desktop";
                default:
                    return "phone";
            }
        })(t.type, n, s),
        name: i ? null : t.name,
    };
}
function I(e) {
    if (e?.client === "web") return "web";
    let t = e?.os.toLowerCase() ?? "";
    return "ios" === t
        ? "ios"
        : "android" === t
          ? "android"
          : t.includes("win")
            ? "windows"
            : t.includes("mac") || t.includes("osx") || t.includes("darwin")
              ? "mac"
              : t.includes("linux")
                ? "linux"
                : "other";
}
let p = {
        iphone: _.default.IOfV3x,
        ipad: _.default.iDW5G5,
        android_phone: _.default.zKgXUd,
        android_tablet: _.default.SdgFJP,
        mac: _.default.PLgAGy,
        macbook: _.default.bhO39t,
        windows_desktop: _.default.lkFZEk,
        windows_laptop: _.default.BqYryl,
        linux_desktop: _.default.RwbjOr,
        linux_laptop: _.default["Vg/Uvb"],
        laptop: _.default.Wm4OMS,
        desktop: _.default.oRVh5u,
        browser: _.default["s4p+ge"],
    },
    m = [c.A, u.A];
function g(e) {
    let {
        name: t,
        kind: n,
        glyph: i,
    } = (0, s.cf)(m, () => {
        var t;
        let n = (function (e) {
            let t,
                n = null != e ? u.A.getDeviceInfo(e) : void 0;
            if (null != n) return n;
            let i = null != e ? c.A.getSessionById(e)?.clientInfo : null;
            return {
                platform: I(i),
                formFactor:
                    "web" === (t = I(i))
                        ? "browser"
                        : i?.client === "mobile" || "ios" === t || "android" === t
                          ? "phone"
                          : "desktop",
                name: null,
            };
        })(e);
        return {
            name: n.name,
            kind: (function (e) {
                let { platform: t, formFactor: n } = e,
                    i = "laptop" === n;
                switch (t) {
                    case "ios":
                        return "tablet" === n ? "ipad" : "iphone";
                    case "android":
                        return "tablet" === n ? "android_tablet" : "android_phone";
                    case "mac":
                        return i ? "macbook" : "mac";
                    case "windows":
                        return i ? "windows_laptop" : "windows_desktop";
                    case "linux":
                        return i ? "linux_laptop" : "linux_desktop";
                    case "web":
                        return "browser";
                    case "other":
                        return i ? "laptop" : "desktop";
                }
            })(n),
            glyph: "tablet" === (t = n.formFactor) || "phone" === t ? "phone" : "desktop" === t ? "computer" : t,
        };
    }, [e]);
    return { name: t ?? E.intl.string(p[n]), glyph: i };
}
