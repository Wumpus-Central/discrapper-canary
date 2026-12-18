i.d(e, { A: () => m });
var s = i(477900),
    a = i(582128),
    n = i(503698),
    r = i.n(n),
    c = i(62617);
function l(t) {
    let { alt: e, ariaLabel: i, ariaHidden: n, role: r, width: l, height: d, className: u, style: h } = t,
        o = a.useMemo(
            () => (0, c.H)({ width: l, height: d, intrinsicWidth: 144, intrinsicHeight: 144, style: h }),
            [l, d, h],
        );
    return (0, s.jsx)("img", {
        style: o,
        src: "https://cdn.discordapp.com/assets/content/0a671db7333efd668b15bbc2d4391833c3678a9d3243e8248c3408e58ef793fb.svg",
        className: (0, c.Z)(u),
        alt: e,
        "aria-label": i,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
function d(t) {
    let { alt: e, ariaLabel: i, ariaHidden: n, role: r, width: l, height: d, className: u, style: h } = t,
        o = a.useMemo(
            () => (0, c.H)({ width: l, height: d, intrinsicWidth: 144, intrinsicHeight: 144, style: h }),
            [l, d, h],
        );
    return (0, s.jsx)("img", {
        style: o,
        src: "https://cdn.discordapp.com/assets/content/3a5694a4ae500bdb24f202353ff9a648926bf762df037e73177596e5b527c6c9.svg",
        className: (0, c.Z)(u),
        alt: e,
        "aria-label": i,
        "aria-hidden": n,
        role: r ?? "img",
    });
}
((l.asset = { kind: "illustration", width: 144, height: 144 }),
    (d.asset = { kind: "illustration", width: 144, height: 144 }));
var u = i(534573),
    h = i(66417);
let o = { guild: l, character: d };
function m(t) {
    let { iconUrl: e, size: i, fallback: n, radius: c = "md", dimmed: l = !1 } = t,
        [d, m] = a.useState(null),
        f = null != e && e !== d,
        g = r()(h.Kk, { [h.YU]: "sm" === c, [h.rX]: l });
    if (!f) {
        let t = o[n];
        return (0, s.jsx)(t, { alt: "", ariaHidden: !0, width: i, height: i, className: g });
    }
    return (0, s.jsx)("img", {
        src: (0, u.Ec)(e, { size: i }),
        onError: () => m(e),
        width: i,
        height: i,
        alt: "",
        className: g,
    });
}
