(d.r(e), d.d(e, { default: () => g }));
var t = d(477900),
    s = d(582128),
    c = d(62617);
let i =
        "https://cdn.discordapp.com/assets/content/ede96cab95ae9d724ffdc1608c3502c8ec56d5879dd4d47cfc56780f9ac6b5fa.png",
    n = `${i} 1x, https://cdn.discordapp.com/assets/content/4ca9eb32edd9326c55a64ab8e28e7ce0bd5e6d123ada84d91286bf661b56fd87.png 2x, https://cdn.discordapp.com/assets/content/9c7a95bcad76a3f969d01c1e1e83488a1c51136824e1d28d78a022da15e137a4.png 3x`;
function r(a) {
    let { alt: e, ariaLabel: d, ariaHidden: r, role: l, width: p, height: h, className: o, style: b } = a,
        f = s.useMemo(
            () => (0, c.H)({ width: p, height: h, intrinsicWidth: 100, intrinsicHeight: 100, style: b }),
            [p, h, b],
        );
    return (0, t.jsx)("img", {
        style: f,
        src: i,
        srcSet: n,
        className: (0, c.Z)(o),
        alt: e,
        "aria-label": d,
        "aria-hidden": r,
        role: l ?? "img",
    });
}
let l =
        "https://cdn.discordapp.com/assets/content/d7a785c4938dc0d0a645ed569ad7bfa2a2daa7669d0f46b792679702e3843143.png",
    p = `${l} 1x, https://cdn.discordapp.com/assets/content/7693db5dc82f66d67f2a6a8f8c2bab97adef706bf59bc8a9ca1b7480191b078e.png 2x, https://cdn.discordapp.com/assets/content/9eb3d920222f2908c9d3feaf640dc11b58570a3754e2d75ae403b2ae19718ac3.png 3x`;
function h(a) {
    let { alt: e, ariaLabel: d, ariaHidden: i, role: n, width: r, height: h, className: o, style: b } = a,
        f = s.useMemo(
            () => (0, c.H)({ width: r, height: h, intrinsicWidth: 100, intrinsicHeight: 100, style: b }),
            [r, h, b],
        );
    return (0, t.jsx)("img", {
        style: f,
        src: l,
        srcSet: p,
        className: (0, c.Z)(o),
        alt: e,
        "aria-label": d,
        "aria-hidden": i,
        role: n ?? "img",
    });
}
var o = d(834730),
    b = d(887017),
    f = d(146587),
    m = d(839480);
function g() {
    return (0, t.jsxs)("div", {
        className: m.G,
        "aria-hidden": !0,
        children: [
            (0, t.jsxs)("div", {
                className: m.n,
                children: [
                    (0, t.jsx)(r, { alt: "", ariaHidden: !0, width: 12, height: 12 }),
                    (0, t.jsx)(h, { alt: "", ariaHidden: !0, width: 12, height: 12 }),
                    (0, t.jsx)(r, { alt: "", ariaHidden: !0, width: 12, height: 12 }),
                ],
            }),
            (0, t.jsx)(o.E, {
                variant: "body-xs/medium",
                lineClamp: 1,
                children: f.intl.format(b.default.m9AeqG, { name: "Rose" }),
            }),
        ],
    });
}
