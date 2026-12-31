e.d(a, { C: () => p, A: () => g });
var t = e(477900),
    n = e(582128),
    l = e(503698),
    r = e.n(l),
    d = e(639670);
let i = ["dots", "grid", "waves", "diagonal"];
var c = e(474736);
let u = [c.Rt, c.K, c.RU, c.Yw, c.d5, c.YL, c.RO, c.Yq],
    o = { dots: c.bf, grid: c.F, waves: c.R, diagonal: c.GB };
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
            pattern: i[Math.floor(a / 8) % i.length],
        };
    return (0, t.jsxs)("span", {
        className: c.qf,
        "aria-hidden": !0,
        children: [
            n ? (0, t.jsx)("span", { className: r()(c.uq, u[l]) }) : null,
            (0, t.jsx)("span", { className: r()(c.T1, o[d]) }),
        ],
    });
}
function p(s) {
    let { coverURL: a, seedId: e, started: l, className: d, loading: i } = s,
        [u, o] = n.useState(null),
        p = null != a && "" !== a.trim() && a !== u ? a : null;
    return (0, t.jsx)("span", {
        className: r()(c.Iv, d),
        children:
            null != p
                ? (0, t.jsx)("img", {
                      alt: "",
                      src: p,
                      loading: i,
                      className: r()(c.Sl, { [c.DY]: !l }),
                      onError: () => o(p),
                  })
                : (0, t.jsx)(h, { seedId: e, started: l }),
    });
}
function g(s) {
    let { project: a, started: e, className: n } = s,
        l = (0, d.A)(a, 320);
    return (0, t.jsx)(p, { coverURL: l, seedId: a.id, started: e, className: n });
}
