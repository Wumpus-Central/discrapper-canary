function i(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return null == e || null == t || e <= 0 || t < e ? 0 : r(Math.max(0, t - Math.max(e, n)));
}
function r(e) {
    return Math.round(10 * e) / 10;
}
n.d(
    t,
    {},
    {
        D: function (e, t) {
            let { connectStart: n, connectEnd: r } = e;
            if (t || e.requestStart <= 0 || null == n || null == r || n <= 0) return null;
            let a = i(e.domainLookupStart, e.domainLookupEnd) > 0;
            return 0 === i(n, r) && !a && n <= e.fetchStart;
        },
        K: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e.startTime,
                n = i(e.domainLookupStart, e.domainLookupEnd, t),
                a = i(e.connectStart, e.connectEnd, t),
                s = 0;
            e.requestStart > 0 && (s = r(Math.max(0, e.requestStart - t - n - a)));
            let l = 0;
            return (
                e.responseStart > 0 && (l = r(Math.max(0, e.responseStart - t))),
                {
                    queue: s,
                    dns: n,
                    connect: a,
                    tls: i(e.secureConnectionStart, e.connectEnd, t),
                    request: i(e.requestStart, e.responseStart, t),
                    ttfb: l,
                    download: i(e.responseStart, e.responseEnd, t),
                }
            );
        },
    },
);
