n.d(t, { r: () => r });
var a = n(477900),
    s = n(582128),
    i = n(62617);
function r(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: l, width: d, height: c, className: o, style: u } = e,
        b = s.useMemo(
            () => (0, i.H)({ width: d, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [d, c, u],
        );
    return (0, a.jsx)("img", {
        style: b,
        src: "https://cdn.discordapp.com/assets/content/f7e273b7dc25e6660e31315b01153be32ddbbb5d2934b9021b70aff085d022b2.svg",
        className: (0, i.Z)(o),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: l ?? "img",
    });
}
r.asset = { kind: "illustration", width: 288, height: 162 };
