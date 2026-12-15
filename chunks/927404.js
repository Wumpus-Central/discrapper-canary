t.d(a, { C: () => f, A: () => m });
var s = t(477900),
    l = t(582128),
    n = t(503698),
    r = t.n(n),
    i = t(855986),
    d = t(587895),
    c = t(537129);
let u = ["dots", "grid", "waves", "diagonal"];
var o = t(474736);
let p = [o.Rt, o.K, o.RU, o.Yw, o.d5, o.YL, o.RO, o.Yq],
    h = { dots: o.bf, grid: o.F, waves: o.R, diagonal: o.GB };
function g(e) {
    let a,
        { seedId: t, started: l } = e,
        { gradient: n, pattern: i } = {
            gradient:
                (a = (function (e) {
                    let a = 0x811c9dc5;
                    for (let t = 0; t < e.length; t++) ((a ^= e.charCodeAt(t)), (a = Math.imul(a, 0x1000193)));
                    return a >>> 0;
                })(t)) % 8,
            pattern: u[Math.floor(a / 8) % u.length],
        };
    return (0, s.jsxs)("span", {
        className: o.qf,
        "aria-hidden": !0,
        children: [
            l ? (0, s.jsx)("span", { className: r()(o.uq, p[n]) }) : null,
            (0, s.jsx)("span", { className: r()(o.T1, h[i]) }),
        ],
    });
}
function f(e) {
    let { coverURL: a, seedId: t, started: n, className: i } = e,
        [d, c] = l.useState(null),
        u = null != a && "" !== a.trim() && a !== d ? a : null;
    return (0, s.jsx)("span", {
        className: r()(o.Iv, i),
        children:
            null != u
                ? (0, s.jsx)("img", { alt: "", src: u, className: r()(o.Sl, { [o.DY]: !n }), onError: () => c(u) })
                : (0, s.jsx)(g, { seedId: t, started: n }),
    });
}
function m(e) {
    let a,
        t,
        { project: n, started: r, className: u } = e,
        o =
            ((a = n.preview_application_id ?? n.application_id),
            (t = (0, i.bG)([d.A], () => d.A.getApplication(a)?.getCoverImageURL(320) ?? null, [a, 320])),
            l.useEffect(() => (0, c.A)(a), [a]),
            t);
    return (0, s.jsx)(f, { coverURL: o, seedId: n.id, started: r, className: u });
}
