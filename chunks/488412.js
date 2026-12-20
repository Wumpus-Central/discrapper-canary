n(321073);
var r = n(697361),
    s = n(667931),
    a = n(691401),
    l = n(334414),
    i = n(146587);
function u(e) {
    var t;
    return (t = (0, a.K)(e)) < 1e3 ? `${t}ms` : `${(t / 1e3).toFixed(1)}s`;
}
function o(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "span";
    return `${e} ${t}${1 === e ? "" : "s"}`;
}
function d(e) {
    return u(e.count > 1 ? e.totalMs : e.end - e.start);
}
let c = new Set(["queue_ms", "dns_ms", "connect_ms", "tls_ms", "request_ms", "download_ms"]),
    p = ["Arguments", "Result", "Usage", "Details"];
function h(e, t) {
    return { label: e, value: t, block: t.length > 80 || t.includes("\n") };
}
function f(e) {
    return `$${e.toFixed(e < 1 ? 3 : 2)}`;
}
n.d(
    t,
    {},
    {
        $Q: function (e) {
            return 0 === e ? "0" : u(e);
        },
        LK: function (e) {
            if (null != e.headline) return `${e.headline.label} ${(e.headline.ms / 1e3).toFixed(2)}s`;
            let t = (0, s.bM)(e)?.end;
            return null != t ? `${(t / 1e3).toFixed(2)}s` : (0, s.lp)(e) ? "interrupted" : "still running";
        },
        Pv: { running: "Running", ok: "Done", error: "Failed" },
        Tl: function (e) {
            let t = "launch" === e.category_set ? e.spans.filter((e) => !e.browserPhase).length : e.spans.length;
            return [(0, r.R)(new Date(e.started_at).toISOString()) ?? "", o(t), (0, s.Sj)((0, s.bM)(e)?.attrs)]
                .filter((e) => "" !== e)
                .join(" \xb7 ");
        },
        UK: f,
        Zy: u,
        _y: function (e) {
            if (e < 1e3) return String(e);
            if (e >= 1e6) return `${(e / 1e6).toFixed(1)}M`;
            let t = e / 1e3;
            return `${t < 10 ? t.toFixed(1) : Math.round(t)}k`;
        },
        n2: function (e) {
            return e.marker ? `at ${u(e.start)}` : d(e);
        },
        oX: function (e) {
            return i.intl.formatToPlainString(l.default.nGUkob, { count: e.count });
        },
        qL: function (e) {
            let t = [h("Start", `+${u(e.start)}`)];
            if ((e.marker || t.push(h("Duration", d(e))), e.count > 1))
                t.push(
                    h("Calls", String(e.count)),
                    h("Longest call", u(e.maxMs)),
                    h("Spread over", u(e.end - e.start)),
                );
            else if (e.children.length > 0) {
                let n = u(e.selfMs);
                t.push(h("Self time", null == e.span.requestTiming ? n : `${n} outside visible child calls`));
            }
            let n = e.span.waits_on;
            null != n && t.push(h("Waited on", `${n.span_name} in ${n.trace_name}`));
            let r = [
                e.parallel ? "ran in parallel with a sibling" : null,
                e.running ? "still running" : null,
                e.outlivedParent ? "outlived its parent" : null,
            ].filter((e) => null != e);
            (r.length > 0 && t.push(h("Notes", r.join(", "))),
                null != e.span.error && t.push(h("Error", e.span.error)));
            let s = new Map();
            for (let [t, n] of Object.entries({ ...e.span.attrs, ...(1 === e.count ? e.span.details : null) })) {
                var a, l;
                if (null != e.span.requestTiming && c.has(t)) continue;
                let r =
                        ((a = e),
                        "args" === (l = t) || l.startsWith("arg ")
                            ? "Arguments"
                            : "result" === l || "result_chars" === l
                              ? "Result"
                              : "model" === a.service
                                ? "Usage"
                                : "Details"),
                    i = "cost_usd" === t ? f(Number(n)) : String(n);
                s.set(r, [...(s.get(r) ?? []), h(t.replace(/_/g, " "), i)]);
            }
            return [
                { title: null, rows: t },
                ...p.flatMap((e) => {
                    let t = s.get(e);
                    return null == t ? [] : [{ title: e, rows: t }];
                }),
            ];
        },
        qO: function (e, t) {
            let n = e.categories.find((e) => e.category === t)?.ms ?? 0;
            return 0 === n || 0 === e.busyMs ? null : `${Math.round((n / e.busyMs) * 100)}% \xb7 ${u(n)}`;
        },
        xo: o,
    },
);
