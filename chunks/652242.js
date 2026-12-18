a.d(c, { l: () => l, b: () => d });
var t = a(477900),
    e = a(503698),
    r = a.n(e),
    i = a(512750),
    n = a(990208),
    u = a(568065),
    p = a(448527);
function d(s) {
    let { className: c } = s;
    return (0, t.jsx)("img", { className: c, alt: "", src: "/assets/6cc7df94a1e18cbc.svg" });
}
function l(s) {
    let { className: c, powerup: a, isHovering: e, forceStaticImage: l } = s,
        h = (0, n.A)(a, e, l);
    switch (a.type) {
        case u.o9.LEVEL:
            return (0, t.jsx)(d, {});
        case u.o9.PERK:
            return (0, t.jsx)("img", { alt: "", src: h, className: r()(p.T, { [p.W]: a.skuId === i.aN }, c) });
    }
}
