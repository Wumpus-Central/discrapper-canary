i.d(t, { H: () => a });
var s = i(477900),
    l = i(582128),
    n = i(62617);
function a(e) {
    let { alt: t, ariaLabel: i, ariaHidden: a, role: r, size: c = 64 } = e,
        o = l.useMemo(() => (0, n.H)({ width: c, height: c, intrinsicWidth: 64, intrinsicHeight: 64 }), [c]);
    return (0, s.jsx)("img", {
        style: o,
        src: "https://cdn.discordapp.com/assets/content/cb869ee40a8ed5d6210e69a02cebbf03025be47006b310ec2564f74f6ad1dff8.svg",
        className: (0, n.Z)(),
        alt: t,
        "aria-label": i,
        "aria-hidden": a,
        role: r ?? "img",
    });
}
a.asset = { kind: "illocon", width: 64, height: 64 };
