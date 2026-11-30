n(321073);
var l = n(991690),
    r = n(182025);
let i = new Set([r.nW.FAILED, r.nW.TIMEOUT]),
    a = {
        [r.aY.LAUNCH_STARTED]: !0,
        [r.aY.DISPATCHED]: !0,
        [r.aY.IFRAME_CREATED]: !0,
        [r.aY.IFRAME_LOAD]: !0,
        [r.aY.HANDSHAKE]: !0,
        [r.aY.SHIM_CONNECTED]: !0,
        [r.aY.READY]: !0,
        [r.aY.FRAME_REPORT]: !1,
    },
    s = new Set(Object.keys(a));
function u(e) {
    return `launch.${e}`;
}
function o(e, t, n, l) {
    return { parent: l, name: u(e), start: n, end: n, marker: t };
}
n.d(
    t,
    {},
    {
        x: function (e) {
            var t, n, c;
            let d,
                f,
                m = [];
            function h(e) {
                let t = m.length;
                return (m.push({ id: t, ...e }), t);
            }
            let g = h(
                ((n = e),
                (d = l.U[n.surface].toLowerCase()),
                (f = {
                    parent: null,
                    name: `launch.${d}`,
                    start: 0,
                    end: n.totalMs,
                    attrs: { outcome: n.outcome, trigger: n.trigger, surface: d, closed_by: n.closedBy },
                    details: (function (e) {
                        let t = { application_id: e.applicationId };
                        if (
                            (null != e.readyMs && (t.ready_ms = e.readyMs),
                            null != e.pageLoadMs && (t.page_load_ms = e.pageLoadMs),
                            null != e.pageLoadSource && (t.page_load_source = e.pageLoadSource),
                            null != e.sdkVersion && (t.sdk_version = e.sdkVersion),
                            e.capturedMs > e.totalMs)
                        ) {
                            let n = Math.round(e.capturedMs);
                            t.record_closed = `+${n}ms`;
                        }
                        return t;
                    })(n),
                }),
                i.has(n.outcome) && (f.error = n.error ?? n.outcome),
                f),
            );
            for (let n of e.steps) {
                if (
                    !(function (e) {
                        return !s.has(e) || a[e];
                    })(n.step)
                )
                    continue;
                let l = h(
                    (function (e, t, n) {
                        var l, i, a;
                        let o = {
                            parent: t,
                            name: u(e.step),
                            start: e.startMs,
                            end:
                                ((i = e),
                                (a = n),
                                null != i.durationMs
                                    ? i.startMs + i.durationMs
                                    : i.status === r.xo.PENDING
                                      ? a.totalMs
                                      : i.startMs),
                        };
                        return (
                            (l = e.step),
                            s.has(l) && (o.marker = "moment"),
                            e.status !== r.xo.OK && (o.attrs = { status: e.status }),
                            e.status === r.xo.FAILED && (o.error = "failed"),
                            o
                        );
                    })(n, g, e),
                );
                for (let e of ((t = n.step), s.has(t) && (l = g), n.resources)) {
                    h(
                        ((c = e),
                        {
                            parent: l,
                            name: `request.${c.kind}`,
                            start: c.startMs,
                            end: c.startMs + c.durationMs,
                            attrs: { path: c.path },
                            details: (function (e) {
                                let { phases: t } = e,
                                    n = {};
                                for (let l of ("" !== e.protocol && (n.protocol = e.protocol),
                                (n.transfer_size = e.transferSize),
                                (n.dns_ms = t.dns),
                                (n.connect_ms = t.connect),
                                (n.tls_ms = t.tls),
                                (n.request_ms = t.request),
                                (n.ttfb_ms = t.ttfb),
                                (n.download_ms = t.download),
                                e.serverTiming))
                                    n[`server ${l.name}`] = (function (e) {
                                        let t = `${e.duration}ms`;
                                        return "" === e.description ? t : `${t} ${e.description}`;
                                    })(l);
                                return n;
                            })(c),
                        }),
                    );
                }
            }
            null != e.firstContentfulPaintMs && h(o("first_contentful_paint", "moment", e.firstContentfulPaintMs, g));
            let p = {
                id: `frame-launch:${e.launchId}`,
                name: "App Launch",
                started_at: e.startedAt,
                as_of: e.totalMs,
                started_by: null,
                spans: m,
                dropped: 0,
                live: !1,
            };
            return (
                !(e.capturedMs > e.totalMs) ||
                    (function (e) {
                        let t = 0;
                        for (let n of e) null != n.end && n.end > t && (t = n.end);
                        return t;
                    })(m) <= e.totalMs ||
                    (h(o("ended", "end", e.totalMs, g)), (p.ended_at = e.totalMs)),
                p
            );
        },
    },
);
