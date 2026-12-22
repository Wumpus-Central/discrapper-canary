n.d(t, { r: () => r });
var a = n(477900),
    i = n(582128),
    s = n(62617);
function r(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: l, width: c, height: d, className: o, style: u } = e,
        f = i.useMemo(
            () => (0, s.H)({ width: c, height: d, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [c, d, u],
        );
    return (0, a.jsx)("img", {
        style: f,
        src: "https://cdn.discordapp.com/assets/content/f7e273b7dc25e6660e31315b01153be32ddbbb5d2934b9021b70aff085d022b2.svg",
        className: (0, s.Z)(o),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: l ?? "img",
    });
}
r.asset = { kind: "illustration", width: 288, height: 162 };
