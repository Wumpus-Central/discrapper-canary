var i = n(477900),
    r = n(582128),
    l = n(62617),
    s = n(246814);
function a(e) {
    let { alt: t, ariaLabel: n, ariaHidden: a, role: o, width: c, height: u, className: d, style: h } = e,
        C = r.useMemo(
            () => (0, l.H)({ width: c, height: u, intrinsicWidth: 288, intrinsicHeight: 192, style: h }),
            [c, u, h],
        );
    return (0, i.jsx)("img", {
        style: C,
        src: s.A,
        className: (0, l.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": a,
        role: o ?? "img",
    });
}
((a.asset = { kind: "illustration", width: 288, height: 192 }), n.d(t, {}, { f: a }));
