n.d(t, { n: () => r });
var i = n(477900),
    l = n(582128),
    s = n(62617);
function r(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: a, width: o, height: c, className: u, style: d } = e,
        m = l.useMemo(
            () => (0, s.H)({ width: o, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [o, c, d],
        );
    return (0, i.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/c561ce5c9866c0bdb3f8c9dc43164f873414c3d905d1ab4beace8020dc4933fc.svg",
        className: (0, s.Z)(u),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: a ?? "img",
    });
}
