function i(e, t) {
    return null == e || null == t || e <= 0 || t < e ? 0 : r(t - e);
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
            let t = i(e.domainLookupStart, e.domainLookupEnd),
                n = i(e.connectStart, e.connectEnd),
                a = 0;
            e.requestStart > 0 && (a = r(Math.max(0, e.requestStart - e.startTime - t - n)));
            let s = 0;
            return (
                e.responseStart > 0 && (s = r(Math.max(0, e.responseStart - e.startTime))),
                {
                    queue: a,
                    dns: t,
                    connect: n,
                    tls: i(e.secureConnectionStart, e.connectEnd),
                    request: i(e.requestStart, e.responseStart),
                    ttfb: s,
                    download: i(e.responseStart, e.responseEnd),
                }
            );
        },
    },
);
