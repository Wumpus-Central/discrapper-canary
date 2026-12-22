(n(321073), n(323874), n(14289), n(35956));
var i = n(214657),
    r = n(807880);
let a = new Set(["script", "link", "css", "fetch", "xmlhttprequest", "font", "other"]),
    s = [".js", ".mjs", ".wasm"],
    l = [".woff2", ".woff", ".ttf", ".otf"],
    o = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg", ".ico"];
function d(e, t) {
    let { deliveryType: n } = e,
        a = (0, r.O)({ transferSize: e.transferSize, responseStart: e.responseStart, deliveryType: n }),
        s = (function (e) {
            if (!Array.isArray(e)) return null;
            let t = [];
            for (let n of e) {
                if (!h(n)) continue;
                let { name: e, duration: i, description: r } = n;
                if ("string" != typeof e || "number" != typeof i || "string" != typeof r) continue;
                let a = e.endsWith(".start") ? 240 : 120;
                t.push({ name: I(e), duration: p(i), description: I(r, a) });
            }
            return t.length <= 200
                ? t
                : (function (e) {
                      let t = new Set([i.I8.START, i.I8.TOTAL, i.Bi.START, i.Bi.TOTAL]),
                          n = [],
                          r = [],
                          a = [],
                          s = [],
                          l = [];
                      for (let o of e) {
                          let { name: e } = o;
                          t.delete(e)
                              ? n.push(o)
                              : e.startsWith("router.")
                                ? r.push(o)
                                : e.startsWith("conjure.") || e.startsWith("cf.") || e.startsWith("discord_api.")
                                  ? a.push(o)
                                  : e === i.MQ.START || e === i.MQ.TOTAL || e.startsWith("app.binding.")
                                    ? s.push(o)
                                    : l.push(o);
                      }
                      let o = new Set([...n, ...r, ...a, ...s, ...l].slice(0, 200));
                      return e.filter((e) => o.has(e));
                  })(t);
        })(e.serverTiming);
    return (
        a && null != s && (s = []),
        {
            url: _(e.name, t),
            initiatorType: A(e.initiatorType),
            nextHopProtocol: A(e.nextHopProtocol),
            startTime: p(e.startTime),
            duration: p(e.duration),
            fetchStart: p(e.fetchStart),
            domainLookupStart: E(e.domainLookupStart),
            domainLookupEnd: E(e.domainLookupEnd),
            connectStart: E(e.connectStart),
            secureConnectionStart: E(e.secureConnectionStart),
            connectEnd: E(e.connectEnd),
            requestStart: p(e.requestStart),
            responseStart: p(e.responseStart),
            responseEnd: p(e.responseEnd),
            transferSize: p(e.transferSize),
            fromBrowserCache: a,
            encodedBodySize: E(e.encodedBodySize),
            decodedBodySize: E(e.decodedBodySize),
            responseStatus: E(e.responseStatus),
            serverTiming: s,
        }
    );
}
function u(e) {
    return { name: I(e.name), startTime: p(e.startTime) };
}
function c(e) {
    return { startTime: p(e.startTime), size: p(e.size) };
}
function _(e, t) {
    return null != t && e.startsWith(`${t}/`) ? I(e.slice(t.length)) : I(e);
}
function E(e) {
    return "number" != typeof e ? null : p(e);
}
function f(e, t) {
    return "string" != typeof e ? null : _(e, t);
}
function A(e) {
    return "string" != typeof e ? null : I(e);
}
function h(e) {
    return "object" == typeof e && null != e;
}
function I(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 120;
    return e.slice(0, t);
}
function p(e) {
    return Math.round(10 * e) / 10;
}
n.d(
    t,
    {},
    {
        DA: function (e) {
            let t = e.navigation?.domContentLoadedEventStart;
            return null == t || t <= 0 ? null : p(e.offsetMs + t);
        },
        PO: function (e) {
            let t = e.navigation?.loadEventEnd;
            return null == t || t <= 0 ? null : p(e.offsetMs + t);
        },
        YK: function (e) {
            let t = e.navigation?.responseEnd;
            return null == t || t <= 0 ? null : p(e.offsetMs + t);
        },
        gw: function (e) {
            let t = e.paints.find((e) => "first-contentful-paint" === e.name);
            return null == t ? null : p(e.offsetMs + t.startTime);
        },
        wz: function (e, t, n) {
            var i;
            let r = e.timeOrigin - performance.timeOrigin,
                _ = p(r - t),
                I = e.navigation[0],
                m = null,
                g = null;
            null != I &&
                ((m = (function (e) {
                    try {
                        return new URL(e).origin;
                    } catch {
                        return null;
                    }
                })(I.name)),
                (g = {
                    ...d((i = I), m),
                    type: A(i.type),
                    domInteractive: E(i.domInteractive),
                    domContentLoadedEventStart: E(i.domContentLoadedEventStart),
                    domContentLoadedEventEnd: E(i.domContentLoadedEventEnd),
                    loadEventStart: E(i.loadEventStart),
                    loadEventEnd: E(i.loadEventEnd),
                }));
            let T = e.paints.slice(0, 2),
                S = T.map(u),
                N = e.marks.slice(0, 50),
                C = N.map(u),
                O = [],
                R = null;
            null != e.largestContentfulPaints && (R = (O = e.largestContentfulPaints.slice(-10)).map(c));
            let y = 1 / 0,
                L = g?.loadEventEnd;
            null != n && null != L && L > 0 && (y = Math.max(n - r, L, ...[...T, ...N, ...O].map((e) => e.startTime)));
            let b = new Map(),
                D = 0,
                v = [];
            for (let t of e.resources) {
                let e = (function (e) {
                    let t = e.name.toLowerCase();
                    return s.some((e) => t.endsWith(e))
                        ? "script"
                        : l.some((e) => t.endsWith(e))
                          ? "font"
                          : o.some((e) => t.endsWith(e))
                            ? "img"
                            : (A(e.initiatorType) ?? "other");
                })(t);
                a.has(e)
                    ? t.startTime > y
                        ? D++
                        : v.push(t)
                    : (b.has(e) || b.size < 20) && b.set(e, (b.get(e) ?? 0) + 1);
            }
            let P = v.slice(0, 60),
                M = P.map((e) => d(e, m)),
                U = e.droppedResources + e.resources.length - P.length,
                w = null;
            return (
                null != e.longAnimationFrames &&
                    (w = e.longAnimationFrames.slice(0, 30).map((e) => {
                        var t, n;
                        return (
                            (t = e),
                            (n = m),
                            {
                                startTime: p(t.startTime),
                                duration: p(t.duration),
                                blockingDuration: E(t.blockingDuration),
                                scripts: (function (e, t) {
                                    let n = [];
                                    if (!Array.isArray(e)) return n;
                                    for (let i of e.slice(0, 5)) {
                                        if (!h(i)) continue;
                                        let {
                                            startTime: e,
                                            duration: r,
                                            invokerType: a,
                                            invoker: s,
                                            sourceURL: l,
                                            sourceFunctionName: o,
                                        } = i;
                                        "number" == typeof e &&
                                            "number" == typeof r &&
                                            n.push({
                                                startTime: p(e),
                                                duration: p(r),
                                                invokerType: A(a),
                                                invoker: f(s, t),
                                                sourceURL: f(l, t),
                                                sourceFunctionName: A(o),
                                            });
                                    }
                                    return n;
                                })(t.scripts, n),
                            }
                        );
                    })),
                {
                    offsetMs: _,
                    navigation: g,
                    resources: M,
                    droppedResources: U,
                    droppedAfterCutoff: D,
                    droppedByType: Object.fromEntries(b),
                    skippedRequests: e.skippedRequests,
                    paints: S,
                    marks: C,
                    largestContentfulPaints: R,
                    longAnimationFrames: w,
                }
            );
        },
    },
);
