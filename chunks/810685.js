var e = t(477900),
    a = t(582128),
    r = t(62617),
    n = t(700129);
function h(i) {
    let { alt: s, ariaLabel: t, ariaHidden: h, role: l, width: c, height: d, className: u, style: p } = i,
        o = a.useMemo(
            () => (0, r.H)({ width: c, height: d, intrinsicWidth: 288, intrinsicHeight: 162, style: p }),
            [c, d, p],
        );
    return (0, e.jsx)("img", {
        style: o,
        src: n.A,
        className: (0, r.Z)(u),
        alt: s,
        "aria-label": t,
        "aria-hidden": h,
        role: l ?? "img",
    });
}
((h.asset = { kind: "illustration", width: 288, height: 162 }), t.d(s, {}, { M: h }));
