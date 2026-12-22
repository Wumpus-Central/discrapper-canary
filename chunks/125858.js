n.d(t, { b: () => o });
var i = n(477900),
    r = n(582128),
    a = n(62617);
let s =
        "https://cdn.discordapp.com/assets/content/e3ff12ce9ff6af64661e245a86c558e608cffbcb918af93a1114fe79804d7861.png",
    l = `${s} 1x, https://cdn.discordapp.com/assets/content/8f5f221111fa3615d69d879043b508468a28555a8f79f1d8c2c72c02d341f6cd.png 2x, https://cdn.discordapp.com/assets/content/7932e36c4b8669c5e63659892d67e50374cd334d7d34026d428db30055172f4a.png 3x`;
function o(e) {
    let { alt: t, ariaLabel: n, ariaHidden: o, role: d, width: u, height: c, className: _, style: E } = e,
        f = r.useMemo(
            () => (0, a.H)({ width: u, height: c, intrinsicWidth: 24, intrinsicHeight: 24, style: E }),
            [u, c, E],
        );
    return (0, i.jsx)("img", {
        style: f,
        src: s,
        srcSet: l,
        className: (0, a.Z)(_),
        alt: t,
        "aria-label": n,
        "aria-hidden": o,
        role: d ?? "img",
    });
}
o.asset = { kind: "illustration", width: 24, height: 24 };
