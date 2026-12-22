i.d(t, { v: () => a });
var s = i(477900),
    l = i(582128),
    n = i(62617);
function a(e) {
    let { alt: t, ariaLabel: i, ariaHidden: a, role: r, size: c = 64 } = e,
        o = l.useMemo(() => (0, n.H)({ width: c, height: c, intrinsicWidth: 64, intrinsicHeight: 64 }), [c]);
    return (0, s.jsx)("img", {
        style: o,
        src: "https://cdn.discordapp.com/assets/content/33e98755a49cf85d07b8189a0001926c17d91599d53662a39999329f5253254f.svg",
        className: (0, n.Z)(),
        alt: t,
        "aria-label": i,
        "aria-hidden": a,
        role: r ?? "img",
    });
}
a.asset = { kind: "illocon", width: 64, height: 64 };
