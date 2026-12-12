l.d(n, { C: () => p, A: () => h });
var s = l(477900),
    t = l(582128),
    r = l(503698),
    a = l.n(r),
    i = l(855986),
    u = l(587895),
    c = l(537129);
let o = ["dots", "grid", "waves", "diagonal"];
var d = l(474736);
let x = [d.Rt, d.K, d.RU, d.Yw, d.d5, d.YL, d.RO, d.Yq],
    j = { dots: d.bf, grid: d.F, waves: d.R, diagonal: d.GB };
function m(e) {
    let n,
        { seedId: l, started: t } = e,
        { gradient: r, pattern: i } = {
            gradient:
                (n = (function (e) {
                    let n = 0x811c9dc5;
                    for (let l = 0; l < e.length; l++) ((n ^= e.charCodeAt(l)), (n = Math.imul(n, 0x1000193)));
                    return n >>> 0;
                })(l)) % 8,
            pattern: o[Math.floor(n / 8) % o.length],
        };
    return (0, s.jsxs)("span", {
        className: d.qf,
        "aria-hidden": !0,
        children: [
            t ? (0, s.jsx)("span", { className: a()(d.uq, x[r]) }) : null,
            (0, s.jsx)("span", { className: a()(d.T1, j[i]) }),
        ],
    });
}
function p(e) {
    let { coverURL: n, seedId: l, started: r, className: i } = e,
        [u, c] = t.useState(null),
        o = null != n && "" !== n.trim() && n !== u ? n : null;
    return (0, s.jsx)("span", {
        className: a()(d.Iv, i),
        children:
            null != o
                ? (0, s.jsx)("img", { alt: "", src: o, className: a()(d.Sl, { [d.DY]: !r }), onError: () => c(o) })
                : (0, s.jsx)(m, { seedId: l, started: r }),
    });
}
function h(e) {
    let n,
        l,
        { project: r, started: a, className: o } = e,
        d =
            ((n = r.preview_application_id ?? r.application_id),
            (l = (0, i.bG)([u.A], () => u.A.getApplication(n)?.getCoverImageURL(320) ?? null, [n, 320])),
            t.useEffect(() => (0, c.A)(n), [n]),
            l);
    return (0, s.jsx)(p, { coverURL: d, seedId: r.id, started: a, className: o });
}
