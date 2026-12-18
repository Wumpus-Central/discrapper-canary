n.d(t, { t: () => o });
var i = n(477900),
    r = n(582128),
    a = n(62617);
let s =
        "https://cdn.discordapp.com/assets/content/2babfb296a4477affb8d33a3373319a8d5032f7bbaa5c679f35aa3a879547499.png",
    l = `${s} 1x, https://cdn.discordapp.com/assets/content/40875baf2ee95e3a3565c352102de84f40e14d109c20f9624b5121b8bd26cf71.png 2x, https://cdn.discordapp.com/assets/content/aafe397aef05aff53782c96f270e731d8ffb4f8ea0a1ac64eacea2e9619029ed.png 3x`;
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
