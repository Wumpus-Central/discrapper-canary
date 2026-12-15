var r = n(477900),
    l = n(582128),
    i = n(503698),
    a = n.n(i),
    s = n(575593),
    u = n(855986),
    o = n(646514),
    c = n(38021),
    d = n(844222),
    p = n(580573),
    h = n(775602),
    f = n(139136),
    m = n(665411),
    C = n(474012),
    y = n(929283),
    E = n(842385),
    _ = n(761365),
    g = n(366523),
    S = n(403362),
    I = n(652215),
    A = n(778712),
    x = n(880465);
function P(e) {
    let {
        collectiblesItem: t,
        isFocused: n = !1,
        user: l,
        guildId: i,
        nameplatePreviewStyle: u,
        nameplatePreviewRescalerStyle: o,
    } = e;
    if (null == t) return null;
    if ("bundle" === t.type) {
        let e = t.previewAssets?.fgStatic != null;
        return (0, r.jsx)("div", {
            className: e ? x.Nq : x.hT,
            children: (0, r.jsx)(E.X, { product: t, isHighlighted: n, user: l }),
        });
    }
    switch (t.item.type) {
        case s.R.AVATAR_DECORATION:
            return (0, r.jsx)(y.i, { user: l, guildId: i, avatarSize: A._3.SIZE_80, item: t.item, isHighlighted: n });
        case s.R.PROFILE_EFFECT:
            return (0, r.jsx)("div", {
                className: x.xC,
                children: (0, r.jsx)(f.A, {
                    skuId: t.item.skuId,
                    isHighlighted: n,
                    removeSetHeight: !0,
                    hideBackground: !0,
                }),
            });
        case s.R.NAMEPLATE:
            return (0, r.jsx)("div", {
                className: a()(x.M4, u),
                children: (0, r.jsx)("div", {
                    className: a()(x.N1, o),
                    children: (0, r.jsx)(_.A, {
                        user: l,
                        guildId: i,
                        nameplate: t.item,
                        isHighlighted: n,
                        size: "small",
                    }),
                }),
            });
        case s.R.PROFILE_FRAME:
            return (0, r.jsx)("div", {
                className: x.pI,
                children: (0, r.jsx)(m.A, { frame: t.item, transparentBackground: !0 }),
            });
        default:
            return null;
    }
}
function v(e) {
    let { sku: t, ...n } = e,
        i = l.useMemo(() => (0, C.T7)(t), [t]);
    return null == i ? null : (0, r.jsx)(P, { collectiblesItem: i, ...n });
}
function R(e) {
    let { sku: t, isFocused: n } = e;
    return (0, r.jsx)(g.e, {
        shape: "custom",
        containerClassName: a()(x.JS, n && x.P3),
        backgroundImageClassName: x.m1,
        foregroundImageClassName: x.aF,
        sku: t,
    });
}
function T(e) {
    let { eventTargetRef: t, assetClassName: n, disableHover: i } = e,
        s = (0, u.bG)([h.Ay], () => h.Ay.useReducedMotion),
        { theme: f, saturation: m } = (0, c.wR)(),
        { highContrastModeEnabled: C } = l.useContext(d.C),
        [y, E, _, g] = o.A.colors.TEXT_DEFAULT.resolve({ theme: f, saturation: m, highContrastModeEnabled: C }).rgba();
    return (0, r.jsx)("div", {
        className: x.yv,
        children: (0, r.jsx)(p.u, {
            className: a()(x.MO, n),
            dataBinding: { reducedMotion: i || s, logoColor: { r: y, g: E, b: _, a: g } },
            eventTargetRef: t,
            fit: "contain",
        }),
    });
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                sku: t,
                isFocused: n,
                user: l,
                guildId: i,
                eventTargetRef: a,
                assetClassName: s,
                disableHover: u,
            } = e;
            switch (t.productLine) {
                case I.EZt.COLLECTIBLES:
                    return (0, r.jsx)(v, { sku: t, isFocused: n, user: l, guildId: i });
                case I.EZt.SOCIAL_LAYER_GAME_ITEM:
                    return (0, r.jsx)(R, { sku: t, isFocused: n });
                case I.EZt.APPLICATION:
                case I.EZt.BOOST:
                case I.EZt.GUILD_ROLE:
                    return null;
                case I.EZt.PREMIUM:
                    return (0, r.jsx)(T, { eventTargetRef: a, assetClassName: s, disableHover: u });
                case I.EZt.GUILD_PRODUCT:
                    return null;
                default:
                    (0, S.xb)(t.productLine);
            }
        },
        pL: P,
    },
);
