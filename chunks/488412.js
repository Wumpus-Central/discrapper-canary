n(321073);
var l = n(697361),
    r = n(667931),
    i = n(691401),
    a = n(258576),
    s = n(146587);
function u(e) {
    var t;
    return (t = (0, i.K)(e)) < 1e3 ? `${t}ms` : `${(t / 1e3).toFixed(1)}s`;
}
function o(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "span";
    return `${e} ${t}${1 === e ? "" : "s"}`;
}
function c(e) {
    return u(e.count > 1 ? e.totalMs : e.end - e.start);
}
let d = ["Arguments", "Result", "Usage", "Details"];
function f(e, t) {
    return { label: e, value: t, block: t.length > 80 || t.includes("\n") };
}
function m(e) {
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
            let t = (0, r.bM)(e)?.end;
            return null != t ? `${(t / 1e3).toFixed(2)}s` : (0, r.lp)(e) ? "interrupted" : "still running";
        },
        Pv: { running: "Running", ok: "Done", error: "Failed" },
        Tl: function (e) {
            return [
                (0, l.R)(new Date(e.started_at).toISOString()) ?? "",
                o(e.spans.length),
                (0, r.Sj)((0, r.bM)(e)?.attrs),
            ]
                .filter((e) => "" !== e)
                .join(" \xb7 ");
        },
        UK: m,
        Zy: u,
        _y: function (e) {
            if (e < 1e3) return String(e);
            if (e >= 1e6) return `${(e / 1e6).toFixed(1)}M`;
            let t = e / 1e3;
            return `${t < 10 ? t.toFixed(1) : Math.round(t)}k`;
        },
        n2: function (e) {
            return e.marker ? `at ${u(e.start)}` : c(e);
        },
        oX: function (e) {
            return s.intl.formatToPlainString(a.default.nGUkob, { count: e.count });
        },
        qL: function (e) {
            let t = [f("Start", `+${u(e.start)}`)];
            (e.marker || t.push(f("Duration", c(e))),
                e.count > 1
                    ? t.push(
                          f("Calls", String(e.count)),
                          f("Longest call", u(e.maxMs)),
                          f("Spread over", u(e.end - e.start)),
                      )
                    : e.children.length > 0 && t.push(f("Self time", u(e.selfMs))));
            let n = e.span.waits_on;
            null != n && t.push(f("Waited on", `${n.span_name} in ${n.trace_name}`));
            let l = [
                e.parallel ? "ran in parallel with a sibling" : null,
                e.running ? "still running" : null,
                e.outlivedParent ? "outlived its parent" : null,
            ].filter((e) => null != e);
            (l.length > 0 && t.push(f("Notes", l.join(", "))),
                null != e.span.error && t.push(f("Error", e.span.error)));
            let r = new Map();
            for (let [t, n] of Object.entries({ ...e.span.attrs, ...(1 === e.count ? e.span.details : null) })) {
                var i, a;
                let l =
                        ((i = e),
                        "args" === (a = t) || a.startsWith("arg ")
                            ? "Arguments"
                            : "result" === a || "result_chars" === a
                              ? "Result"
                              : "model" === i.service
                                ? "Usage"
                                : "Details"),
                    s = "cost_usd" === t ? m(Number(n)) : String(n);
                r.set(l, [...(r.get(l) ?? []), f(t.replace(/_/g, " "), s)]);
            }
            return [
                { title: null, rows: t },
                ...d.flatMap((e) => {
                    let t = r.get(e);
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
