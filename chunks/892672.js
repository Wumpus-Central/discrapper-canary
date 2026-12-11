i.d(t, { A: () => o });
var n = i(477900),
    s = i(582128),
    a = i(503698),
    r = i.n(a),
    c = i(62617),
    l = i(534573),
    d = i(66417);
let u = {
    guild: function (e) {
        let { alt: t, ariaLabel: i, ariaHidden: a, role: r, width: l, height: d, className: u, style: o } = e,
            h = s.useMemo(
                () => (0, c.H)({ width: l, height: d, intrinsicWidth: 144, intrinsicHeight: 144, style: o }),
                [l, d, o],
            );
        return (0, n.jsx)("img", {
            style: h,
            src: "https://cdn.discordapp.com/assets/content/0a671db7333efd668b15bbc2d4391833c3678a9d3243e8248c3408e58ef793fb.svg",
            className: (0, c.Z)(u),
            alt: t,
            "aria-label": i,
            "aria-hidden": a,
            role: r ?? "img",
        });
    },
    character: function (e) {
        let { alt: t, ariaLabel: i, ariaHidden: a, role: r, width: l, height: d, className: u, style: o } = e,
            h = s.useMemo(
                () => (0, c.H)({ width: l, height: d, intrinsicWidth: 144, intrinsicHeight: 144, style: o }),
                [l, d, o],
            );
        return (0, n.jsx)("img", {
            style: h,
            src: "https://cdn.discordapp.com/assets/content/3a5694a4ae500bdb24f202353ff9a648926bf762df037e73177596e5b527c6c9.svg",
            className: (0, c.Z)(u),
            alt: t,
            "aria-label": i,
            "aria-hidden": a,
            role: r ?? "img",
        });
    },
};
function o(e) {
    let { iconUrl: t, size: i, fallback: a, radius: c = "md", dimmed: o = !1 } = e,
        [h, m] = s.useState(null),
        f = null != t && t !== h,
        b = r()(d.Kk, { [d.YU]: "sm" === c, [d.rX]: o });
    if (!f) {
        let e = u[a];
        return (0, n.jsx)(e, { alt: "", ariaHidden: !0, width: i, height: i, className: b });
    }
    return (0, n.jsx)("img", {
        src: (0, l.Ec)(t, { size: i }),
        onError: () => m(t),
        width: i,
        height: i,
        alt: "",
        className: b,
    });
}
