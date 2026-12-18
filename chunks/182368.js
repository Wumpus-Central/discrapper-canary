t.d(s, { u: () => d });
var e = t(477900),
    c = t(582128),
    a = t(62617);
function d(i) {
    let { alt: s, ariaLabel: t, ariaHidden: d, role: h, size: n = 64 } = i,
        r = c.useMemo(() => (0, a.H)({ width: n, height: n, intrinsicWidth: 64, intrinsicHeight: 64 }), [n]);
    return (0, e.jsx)("img", {
        style: r,
        src: "https://cdn.discordapp.com/assets/content/96552954edc2aaf6953969b70c978f2601341c8c90edbc90e605e0392cada677.svg",
        className: (0, a.Z)(),
        alt: s,
        "aria-label": t,
        "aria-hidden": d,
        role: h ?? "img",
    });
}
d.asset = { kind: "illocon", width: 64, height: 64 };
