n.d(t, { A: () => k });
var r = n(477900),
    i = n(503698),
    s = n.n(i),
    l = n(575593),
    a = n(855986),
    u = n(778712),
    o = n(947641),
    c = n(646514),
    d = n(287809),
    p = n(298072),
    f = n(466459),
    I = n(139136),
    m = n(395744),
    v = n(623373),
    g = n(561769),
    h = n(846957),
    x = n(929283),
    C = n(842385),
    _ = n(761365),
    A = n(844266);
function E(e) {
    let { responsive: t } = e;
    return !0 !== t;
}
function b(e) {
    let { product: t, isCardHovered: n } = e,
        i = (0, v.YW)(t),
        { isPurchased: a, isPartiallyOwnedBundle: u } = (0, f.h)(t),
        o = i === l.R.PROFILE_EFFECT || i === l.R.PROFILE_FRAME || i === l.R.BUNDLE;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)("div", {
                className: s()(A.mA, { [A.zj]: (a || u) && !n, [A.Ge]: o }),
                children: (0, r.jsx)(y, { product: t, isCardHovered: n }),
            }),
            a && (0, r.jsx)(R, { hidden: n }),
        ],
    });
}
function y(e) {
    let t,
        { product: n, isCardHovered: i } = e,
        s = (0, a.bG)([d.default], () => d.default.getCurrentUser()),
        o = (0, v.YW)(n),
        c =
            ((t = (0, p.Q)(n)),
            n?.type === l.R.VARIANTS_GROUP && null != n.variants && n.variants.length > t
                ? n.variants[t].items[0]
                : n.items[0]);
    switch (o) {
        case l.R.PROFILE_EFFECT:
            return (0, r.jsx)(I.A, { skuId: c.skuId, isHighlighted: i, removeSetHeight: !0, hideBackground: !0 });
        case l.R.PROFILE_FRAME:
            return (0, r.jsx)("div", { className: A.pI, children: (0, r.jsx)(m.A, { frame: c, filterLayer: E }) });
        case l.R.AVATAR_DECORATION:
            return (0, r.jsx)(x.i, { item: c, user: s, isHighlighted: i, avatarSize: u._3.SIZE_120 });
        case l.R.NAMEPLATE:
            return (0, r.jsx)(_.A, { nameplate: c, user: s, isHighlighted: i });
        case l.R.BUNDLE:
            return (0, r.jsx)(C.X, { product: n, user: s, isHighlighted: i });
        case l.R.EXTERNAL_SKU:
            return (0, r.jsx)(h.B, { product: n, animationState: i ? "on" : "off" });
        default:
            return null;
    }
}
function R(e) {
    let { hidden: t } = e;
    return (0, r.jsx)(o.CheckmarkLargeBoldIcon, {
        size: "custom",
        color: c.A.colors.INTERACTIVE_TEXT_ACTIVE,
        width: 40,
        height: 40,
        className: s()(A.zo, { [A.R]: t }),
    });
}
let k = function (e) {
    let { skuId: t, isCardHovered: n, overrideVariantIndex: i } = e,
        s = (0, g.Vm)(t),
        l = (0, p.Q)(s);
    if (null == s) return null;
    let a = (0, v.rb)(s, i ?? l);
    return (0, r.jsx)(b, { product: a, isCardHovered: n });
};
