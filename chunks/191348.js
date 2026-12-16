e.d(a, { C: () => p, A: () => m });
var t = e(477900),
    n = e(582128),
    l = e(503698),
    r = e.n(l),
    d = e(639670);
let c = ["dots", "grid", "waves", "diagonal"];
var i = e(474736);
let u = [i.Rt, i.K, i.RU, i.Yw, i.d5, i.YL, i.RO, i.Yq],
    o = { dots: i.bf, grid: i.F, waves: i.R, diagonal: i.GB };
function h(s) {
    let a,
        { seedId: e, started: n } = s,
        { gradient: l, pattern: d } = {
            gradient:
                (a = (function (s) {
                    let a = 0x811c9dc5;
                    for (let e = 0; e < s.length; e++) ((a ^= s.charCodeAt(e)), (a = Math.imul(a, 0x1000193)));
                    return a >>> 0;
                })(e)) % 8,
            pattern: c[Math.floor(a / 8) % c.length],
        };
    return (0, t.jsxs)("span", {
        className: i.qf,
        "aria-hidden": !0,
        children: [
            n ? (0, t.jsx)("span", { className: r()(i.uq, u[l]) }) : null,
            (0, t.jsx)("span", { className: r()(i.T1, o[d]) }),
        ],
    });
}
function p(s) {
    let { coverURL: a, seedId: e, started: l, className: d } = s,
        [c, u] = n.useState(null),
        o = null != a && "" !== a.trim() && a !== c ? a : null;
    return (0, t.jsx)("span", {
        className: r()(i.Iv, d),
        children:
            null != o
                ? (0, t.jsx)("img", { alt: "", src: o, className: r()(i.Sl, { [i.DY]: !l }), onError: () => u(o) })
                : (0, t.jsx)(h, { seedId: e, started: l }),
    });
}
function m(s) {
    let { project: a, started: e, className: n } = s,
        l = (0, d.A)(a, 320);
    return (0, t.jsx)(p, { coverURL: l, seedId: a.id, started: e, className: n });
}
