(e.r(i), e.d(i, { default: () => u }));
var a = e(477900),
    t = e(582128),
    d = e(62617);
function c(s) {
    let { alt: i, ariaLabel: e, ariaHidden: c, role: l, width: n, height: r, className: h, style: u } = s,
        m = t.useMemo(
            () => (0, d.H)({ width: n, height: r, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [n, r, u],
        );
    return (0, a.jsx)("img", {
        style: m,
        src: "https://cdn.discordapp.com/assets/content/97efcab305acfef6df77283013b078805c8f158502ab8be2c3261f6fe609e614.svg",
        className: (0, d.Z)(h),
        alt: i,
        "aria-label": e,
        "aria-hidden": c,
        role: l ?? "img",
    });
}
c.asset = { kind: "illustration", width: 288, height: 162 };
var l = e(573435),
    n = e(682163),
    r = e(652537);
let h = n.Ay.Sizes.LARGER;
function u(s) {
    let { guild: i } = s;
    return (0, a.jsxs)("div", {
        className: r.kL,
        children: [
            (0, a.jsx)(c, { alt: "", ariaHidden: !0, width: "100%", className: r.bm }),
            (0, a.jsx)("div", {
                className: r.lM,
                children: (0, a.jsx)(l.Ay, {
                    mask: l.Ay.Masks.SQUIRCLE,
                    width: n.iu[h],
                    height: n.iu[h],
                    className: r.$d,
                    children: (0, a.jsx)(n.Ay, { guild: i, size: h, className: r.$f, "aria-hidden": !0 }),
                }),
            }),
        ],
    });
}
