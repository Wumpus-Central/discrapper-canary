function i(e, t) {
    return {
        url: s(e.name, t),
        initiatorType: d(e.initiatorType),
        nextHopProtocol: d(e.nextHopProtocol),
        startTime: _(e.startTime),
        duration: _(e.duration),
        fetchStart: _(e.fetchStart),
        domainLookupStart: l(e.domainLookupStart),
        domainLookupEnd: l(e.domainLookupEnd),
        connectStart: l(e.connectStart),
        secureConnectionStart: l(e.secureConnectionStart),
        connectEnd: l(e.connectEnd),
        requestStart: _(e.requestStart),
        responseStart: _(e.responseStart),
        responseEnd: _(e.responseEnd),
        transferSize: _(e.transferSize),
        encodedBodySize: l(e.encodedBodySize),
        decodedBodySize: l(e.decodedBodySize),
        responseStatus: l(e.responseStatus),
        serverTiming: (function (e) {
            if (!Array.isArray(e)) return null;
            let t = [];
            for (let n of e.slice(0, 100)) {
                if (!c(n)) continue;
                let { name: e, duration: i, description: r } = n;
                "string" == typeof e &&
                    "number" == typeof i &&
                    "string" == typeof r &&
                    t.push({ name: u(e), duration: _(i), description: u(r) });
            }
            return t;
        })(e.serverTiming),
    };
}
function r(e) {
    return { name: u(e.name), startTime: _(e.startTime) };
}
function a(e) {
    return { startTime: _(e.startTime), size: _(e.size) };
}
function s(e, t) {
    return null != t && e.startsWith(`${t}/`) ? u(e.slice(t.length)) : u(e);
}
function l(e) {
    return "number" != typeof e ? null : _(e);
}
function o(e, t) {
    return "string" != typeof e ? null : s(e, t);
}
function d(e) {
    return "string" != typeof e ? null : u(e);
}
function c(e) {
    return "object" == typeof e && null != e;
}
function u(e) {
    return e.slice(0, 120);
}
function _(e) {
    return Math.round(10 * e) / 10;
}
(n(321073),
    n(323874),
    n(14289),
    n(35956),
    n.d(
        t,
        {},
        {
            PO: function (e) {
                let t = e.navigation?.loadEventEnd;
                return null == t || t <= 0 ? null : _(e.offsetMs + t);
            },
            YK: function (e) {
                let t = e.navigation?.responseEnd;
                return null == t || t <= 0 ? null : _(e.offsetMs + t);
            },
            gw: function (e) {
                let t = e.paints.find((e) => "first-contentful-paint" === e.name);
                return null == t ? null : _(e.offsetMs + t.startTime);
            },
            wz: function (e, t) {
                var n;
                let s = _(e.timeOrigin - performance.timeOrigin - t),
                    u = e.navigation[0],
                    E = null,
                    A = null;
                null != u &&
                    ((E = (function (e) {
                        try {
                            return new URL(e).origin;
                        } catch {
                            return null;
                        }
                    })(u.name)),
                    (A = {
                        ...i((n = u), E),
                        type: d(n.type),
                        domInteractive: l(n.domInteractive),
                        domContentLoadedEventStart: l(n.domContentLoadedEventStart),
                        domContentLoadedEventEnd: l(n.domContentLoadedEventEnd),
                        loadEventStart: l(n.loadEventStart),
                        loadEventEnd: l(n.loadEventEnd),
                    }));
                let f = e.resources.slice(0, 60),
                    h = f.map((e) => i(e, E)),
                    I = e.resources.length - f.length,
                    p = e.droppedResources + I,
                    m = e.paints.slice(0, 2).map(r),
                    g = e.marks.slice(0, 50).map(r),
                    T = null;
                null != e.largestContentfulPaints && (T = e.largestContentfulPaints.slice(-10).map(a));
                let S = null;
                return (
                    null != e.longAnimationFrames &&
                        (S = e.longAnimationFrames.slice(0, 30).map((e) => {
                            var t, n;
                            return (
                                (t = e),
                                (n = E),
                                {
                                    startTime: _(t.startTime),
                                    duration: _(t.duration),
                                    blockingDuration: l(t.blockingDuration),
                                    scripts: (function (e, t) {
                                        let n = [];
                                        if (!Array.isArray(e)) return n;
                                        for (let i of e.slice(0, 5)) {
                                            if (!c(i)) continue;
                                            let {
                                                startTime: e,
                                                duration: r,
                                                invokerType: a,
                                                invoker: s,
                                                sourceURL: l,
                                                sourceFunctionName: u,
                                            } = i;
                                            "number" == typeof e &&
                                                "number" == typeof r &&
                                                n.push({
                                                    startTime: _(e),
                                                    duration: _(r),
                                                    invokerType: d(a),
                                                    invoker: o(s, t),
                                                    sourceURL: o(l, t),
                                                    sourceFunctionName: d(u),
                                                });
                                        }
                                        return n;
                                    })(t.scripts, n),
                                }
                            );
                        })),
                    {
                        offsetMs: s,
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
    ));
