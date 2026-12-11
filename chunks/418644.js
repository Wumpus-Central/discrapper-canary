(n(321073), n(323874), n(14289), n(35956));
var i = n(807880);
function r(e, t) {
    let { deliveryType: n } = e,
        r = (0, i.O)({ transferSize: e.transferSize, responseStart: e.responseStart, deliveryType: n }),
        a = (function (e) {
            if (!Array.isArray(e)) return null;
            let t = [];
            for (let n of e.slice(0, 100)) {
                if (!u(n)) continue;
                let { name: e, duration: i, description: r } = n;
                "string" == typeof e &&
                    "number" == typeof i &&
                    "string" == typeof r &&
                    t.push({ name: _(e), duration: E(i), description: _(r) });
            }
            return t;
        })(e.serverTiming);
    return (
        r && null != a && (a = []),
        {
            url: l(e.name, t),
            initiatorType: c(e.initiatorType),
            nextHopProtocol: c(e.nextHopProtocol),
            startTime: E(e.startTime),
            duration: E(e.duration),
            fetchStart: E(e.fetchStart),
            domainLookupStart: o(e.domainLookupStart),
            domainLookupEnd: o(e.domainLookupEnd),
            connectStart: o(e.connectStart),
            secureConnectionStart: o(e.secureConnectionStart),
            connectEnd: o(e.connectEnd),
            requestStart: E(e.requestStart),
            responseStart: E(e.responseStart),
            responseEnd: E(e.responseEnd),
            transferSize: E(e.transferSize),
            fromBrowserCache: r,
            encodedBodySize: o(e.encodedBodySize),
            decodedBodySize: o(e.decodedBodySize),
            responseStatus: o(e.responseStatus),
            serverTiming: a,
        }
    );
}
function a(e) {
    return { name: _(e.name), startTime: E(e.startTime) };
}
function s(e) {
    return { startTime: E(e.startTime), size: E(e.size) };
}
function l(e, t) {
    return null != t && e.startsWith(`${t}/`) ? _(e.slice(t.length)) : _(e);
}
function o(e) {
    return "number" != typeof e ? null : E(e);
}
function d(e, t) {
    return "string" != typeof e ? null : l(e, t);
}
function c(e) {
    return "string" != typeof e ? null : _(e);
}
function u(e) {
    return "object" == typeof e && null != e;
}
function _(e) {
    return e.slice(0, 120);
}
function E(e) {
    return Math.round(10 * e) / 10;
}
n.d(
    t,
    {},
    {
        PO: function (e) {
            let t = e.navigation?.loadEventEnd;
            return null == t || t <= 0 ? null : E(e.offsetMs + t);
        },
        YK: function (e) {
            let t = e.navigation?.responseEnd;
            return null == t || t <= 0 ? null : E(e.offsetMs + t);
        },
        gw: function (e) {
            let t = e.paints.find((e) => "first-contentful-paint" === e.name);
            return null == t ? null : E(e.offsetMs + t.startTime);
        },
        wz: function (e, t) {
            var n;
            let i = E(e.timeOrigin - performance.timeOrigin - t),
                l = e.navigation[0],
                _ = null,
                A = null;
            null != l &&
                ((_ = (function (e) {
                    try {
                        return new URL(e).origin;
                    } catch {
                        return null;
                    }
                })(l.name)),
                (A = {
                    ...r((n = l), _),
                    type: c(n.type),
                    domInteractive: o(n.domInteractive),
                    domContentLoadedEventStart: o(n.domContentLoadedEventStart),
                    domContentLoadedEventEnd: o(n.domContentLoadedEventEnd),
                    loadEventStart: o(n.loadEventStart),
                    loadEventEnd: o(n.loadEventEnd),
                }));
            let f = e.resources.slice(0, 60),
                h = f.map((e) => r(e, _)),
                I = e.resources.length - f.length,
                p = e.droppedResources + I,
                m = e.paints.slice(0, 2).map(a),
                g = e.marks.slice(0, 50).map(a),
                T = null;
            null != e.largestContentfulPaints && (T = e.largestContentfulPaints.slice(-10).map(s));
            let S = null;
            return (
                null != e.longAnimationFrames &&
                    (S = e.longAnimationFrames.slice(0, 30).map((e) => {
                        var t, n;
                        return (
                            (t = e),
                            (n = _),
                            {
                                startTime: E(t.startTime),
                                duration: E(t.duration),
                                blockingDuration: o(t.blockingDuration),
                                scripts: (function (e, t) {
                                    let n = [];
                                    if (!Array.isArray(e)) return n;
                                    for (let i of e.slice(0, 5)) {
                                        if (!u(i)) continue;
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
                                                startTime: E(e),
                                                duration: E(r),
                                                invokerType: c(a),
                                                invoker: d(s, t),
                                                sourceURL: d(l, t),
                                                sourceFunctionName: c(o),
                                            });
                                    }
                                    return n;
                                })(t.scripts, n),
                            }
                        );
                    })),
                {
                    offsetMs: i,
                    navigation: A,
                    resources: h,
                    droppedResources: p,
                    paints: m,
                    marks: g,
                    largestContentfulPaints: T,
                    longAnimationFrames: S,
                }
            );
        },
    },
);
