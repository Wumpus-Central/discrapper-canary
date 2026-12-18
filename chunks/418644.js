(n(321073), n(323874), n(14289), n(35956));
var i = n(807880);
let r = new Set(["script", "link", "css", "fetch", "xmlhttprequest", "font", "other"]),
    a = [".js", ".mjs", ".wasm"],
    s = [".woff2", ".woff", ".ttf", ".otf"],
    l = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg", ".ico"];
function o(e, t) {
    let { deliveryType: n } = e,
        r = (0, i.O)({ transferSize: e.transferSize, responseStart: e.responseStart, deliveryType: n }),
        a = (function (e) {
            if (!Array.isArray(e)) return null;
            let t = [];
            for (let n of e.slice(0, 100)) {
                if (!A(n)) continue;
                let { name: e, duration: i, description: r } = n;
                if ("string" != typeof e || "number" != typeof i || "string" != typeof r) continue;
                let a = e.endsWith(".start") ? 240 : 120;
                t.push({ name: h(e), duration: I(i), description: h(r, a) });
            }
            return t;
        })(e.serverTiming);
    return (
        r && null != a && (a = []),
        {
            url: u(e.name, t),
            initiatorType: f(e.initiatorType),
            nextHopProtocol: f(e.nextHopProtocol),
            startTime: I(e.startTime),
            duration: I(e.duration),
            fetchStart: I(e.fetchStart),
            domainLookupStart: _(e.domainLookupStart),
            domainLookupEnd: _(e.domainLookupEnd),
            connectStart: _(e.connectStart),
            secureConnectionStart: _(e.secureConnectionStart),
            connectEnd: _(e.connectEnd),
            requestStart: I(e.requestStart),
            responseStart: I(e.responseStart),
            responseEnd: I(e.responseEnd),
            transferSize: I(e.transferSize),
            fromBrowserCache: r,
            encodedBodySize: _(e.encodedBodySize),
            decodedBodySize: _(e.decodedBodySize),
            responseStatus: _(e.responseStatus),
            serverTiming: a,
        }
    );
}
function d(e) {
    return { name: h(e.name), startTime: I(e.startTime) };
}
function c(e) {
    return { startTime: I(e.startTime), size: I(e.size) };
}
function u(e, t) {
    return null != t && e.startsWith(`${t}/`) ? h(e.slice(t.length)) : h(e);
}
function _(e) {
    return "number" != typeof e ? null : I(e);
}
function E(e, t) {
    return "string" != typeof e ? null : u(e, t);
}
function f(e) {
    return "string" != typeof e ? null : h(e);
}
function A(e) {
    return "object" == typeof e && null != e;
}
function h(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 120;
    return e.slice(0, t);
}
function I(e) {
    return Math.round(10 * e) / 10;
}
n.d(
    t,
    {},
    {
        DA: function (e) {
            let t = e.navigation?.domContentLoadedEventStart;
            return null == t || t <= 0 ? null : I(e.offsetMs + t);
        },
        PO: function (e) {
            let t = e.navigation?.loadEventEnd;
            return null == t || t <= 0 ? null : I(e.offsetMs + t);
        },
        YK: function (e) {
            let t = e.navigation?.responseEnd;
            return null == t || t <= 0 ? null : I(e.offsetMs + t);
        },
        gw: function (e) {
            let t = e.paints.find((e) => "first-contentful-paint" === e.name);
            return null == t ? null : I(e.offsetMs + t.startTime);
        },
        wz: function (e, t, n) {
            var i;
            let u = e.timeOrigin - performance.timeOrigin,
                h = I(u - t),
                p = e.navigation[0],
                m = null,
                g = null;
            null != p &&
                ((m = (function (e) {
                    try {
                        return new URL(e).origin;
                    } catch {
                        return null;
                    }
                })(p.name)),
                (g = {
                    ...o((i = p), m),
                    type: f(i.type),
                    domInteractive: _(i.domInteractive),
                    domContentLoadedEventStart: _(i.domContentLoadedEventStart),
                    domContentLoadedEventEnd: _(i.domContentLoadedEventEnd),
                    loadEventStart: _(i.loadEventStart),
                    loadEventEnd: _(i.loadEventEnd),
                }));
            let T = e.paints.slice(0, 2),
                S = T.map(d),
                N = e.marks.slice(0, 50),
                C = N.map(d),
                O = [],
                R = null;
            null != e.largestContentfulPaints && (R = (O = e.largestContentfulPaints.slice(-10)).map(c));
            let y = 1 / 0,
                L = g?.loadEventEnd;
            null != n && null != L && L > 0 && (y = Math.max(n - u, L, ...[...T, ...N, ...O].map((e) => e.startTime)));
            let b = new Map(),
                D = 0,
                v = [];
            for (let t of e.resources) {
                let e = (function (e) {
                    let t = e.name.toLowerCase();
                    return a.some((e) => t.endsWith(e))
                        ? "script"
                        : s.some((e) => t.endsWith(e))
                          ? "font"
                          : l.some((e) => t.endsWith(e))
                            ? "img"
                            : (f(e.initiatorType) ?? "other");
                })(t);
                r.has(e)
                    ? t.startTime > y
                        ? D++
                        : v.push(t)
                    : (b.has(e) || b.size < 20) && b.set(e, (b.get(e) ?? 0) + 1);
            }
            let P = v.slice(0, 60),
                M = P.map((e) => o(e, m)),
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
                                startTime: I(t.startTime),
                                duration: I(t.duration),
                                blockingDuration: _(t.blockingDuration),
                                scripts: (function (e, t) {
                                    let n = [];
                                    if (!Array.isArray(e)) return n;
                                    for (let i of e.slice(0, 5)) {
                                        if (!A(i)) continue;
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
                                                startTime: I(e),
                                                duration: I(r),
                                                invokerType: f(a),
                                                invoker: E(s, t),
                                                sourceURL: E(l, t),
                                                sourceFunctionName: f(o),
                                            });
                                    }
                                    return n;
                                })(t.scripts, n),
                            }
                        );
                    })),
                {
                    offsetMs: h,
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
