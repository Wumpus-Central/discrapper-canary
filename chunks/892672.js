s.d(t, { A: () => o });
var i = s(477900),
    a = s(582128),
    c = s(503698),
    n = s.n(c),
    r = s(62617),
    l = s(534573),
    d = s(66417);
let h = {
    guild: function (e) {
        let { alt: t, ariaLabel: s, ariaHidden: c, role: n, width: l, height: d, className: h, style: o } = e,
            u = a.useMemo(
                () => (0, r.H)({ width: l, height: d, intrinsicWidth: 144, intrinsicHeight: 144, style: o }),
                [l, d, o],
            );
        return (0, i.jsx)("img", {
            style: u,
            src: "https://cdn.discordapp.com/assets/content/0a671db7333efd668b15bbc2d4391833c3678a9d3243e8248c3408e58ef793fb.svg",
            className: (0, r.Z)(h),
            alt: t,
            "aria-label": s,
            "aria-hidden": c,
            role: n ?? "img",
        });
    },
    character: function (e) {
        let { alt: t, ariaLabel: s, ariaHidden: c, role: n, width: l, height: d, className: h, style: o } = e,
            u = a.useMemo(
                () => (0, r.H)({ width: l, height: d, intrinsicWidth: 144, intrinsicHeight: 144, style: o }),
                [l, d, o],
            );
        return (0, i.jsx)("img", {
            style: u,
            src: "https://cdn.discordapp.com/assets/content/3a5694a4ae500bdb24f202353ff9a648926bf762df037e73177596e5b527c6c9.svg",
            className: (0, r.Z)(h),
            alt: t,
            "aria-label": s,
            "aria-hidden": c,
            role: n ?? "img",
        });
    },
};
function o(e) {
    let { iconUrl: t, size: s, fallback: c, radius: r = "md" } = e,
        [o, u] = a.useState(null),
        m = null != t && t !== o,
        b = n()(d.K, { [d.Y]: "sm" === r });
    if (!m) {
        let e = h[c];
        return (0, i.jsx)(e, { alt: "", ariaHidden: !0, width: s, height: s, className: b });
    }
    return (0, i.jsx)("img", {
        src: (0, l.Ec)(t, { size: s }),
        onError: () => u(t),
        width: s,
        height: s,
        alt: "",
        className: b,
    });
}
