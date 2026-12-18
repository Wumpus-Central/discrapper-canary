var n = l(477900),
    a = l(582128),
    r = l(503698),
    i = l.n(r),
    s = l(575593),
    o = l(855986),
    c = l(646514),
    d = l(834730),
    u = l(866665),
    m = l(939249),
    x = l(778712),
    f = l(315629),
    p = l(403581),
    h = l(104510),
    v = l(323384),
    j = l(966327),
    b = l(195684),
    E = l(575926),
    g = l(682163),
    y = l(319820),
    N = l(291322),
    T = l(328968),
    I = l(403362),
    A = l(371794),
    C = l(427262),
    _ = l(652215),
    P = l(682901),
    D = l(998058),
    S = l(146587),
    R = l(242695);
function L(e) {
    let { target: t } = e;
    switch (t?.type) {
        case "gift":
            return S.intl.format(D.default["2PiTTi"], {
                username: C.Ay.getUserTag(t.user),
                nickname: C.Ay.getName(t.user),
                avatar: (0, n.jsx)(j.A, { user: t.user, size: x._3.SIZE_16, className: R.RG }),
            });
        case "guildSubscription":
            return S.intl.format(D.default.mXvZt2, {
                guildName: t.guild.name,
                icon: (0, n.jsx)(g.Ay, { guild: t.guild, size: g.Ay.Sizes.SMOL, className: R.RG }),
            });
        case "boost":
            return S.intl.format(D.default["8imbq5"], {
                guildName: t.guild.name,
                guildIcon: () =>
                    (0, n.jsx)(g.Ay, { guild: t.guild, size: g.Ay.Sizes.SMOL, className: R.RG, active: !0 }),
            });
        case void 0:
            return null;
        default:
            (0, I.xb)(t);
    }
}
function k(e) {
    let { color: t, Icon: l } = e;
    return (0, n.jsx)(f.h, {
        color: t,
        className: R.nC,
        children: (0, n.jsx)(l, { size: "lg", color: "var(--icon-strong)" }),
    });
}
function G() {
    return (0, n.jsx)(N.A, { size: 64, iconSize: 32, color: c.A.unsafe_rawColors.NEUTRAL_1 });
}
function O() {
    return (0, n.jsx)("div", {
        className: R.Ty,
        children: (0, n.jsx)(p.NitroWheelIcon, { size: "lg", color: c.A.colors.ICON_DEFAULT }),
    });
}
function U() {
    return (0, n.jsx)(v.AppsIcon, { size: "lg", color: "var(--icon-muted)" });
}
let w = {
    [_.EZt.APPLICATION]: { preferredAssetType: "headerBackground" },
    [_.EZt.GUILD_ROLE]: { preferredAssetType: "thumbnail" },
    [_.EZt.GUILD_PRODUCT]: { preferredAssetType: "thumbnail" },
};
function F(e) {
    let { skuId: t, productLine: l, applicationId: r, storeListing: i } = e,
        s = (0, o.bG)([T.A], () => i ?? T.A.getForSKU(t), [i, t]),
        c = w[l].preferredAssetType,
        d = a.useMemo(
            () =>
                null == s
                    ? null
                    : "headerBackground" === c
                      ? (s.headerBackground ?? s.thumbnail)
                      : (s.thumbnail ?? s.headerBackground),
            [c, s],
        );
    return null != d
        ? (0, n.jsx)("img", { src: (0, A.YE)(r, d, 64), alt: "", className: R.gw })
        : l === _.EZt.APPLICATION
          ? (0, n.jsx)(U, {})
          : l === _.EZt.GUILD_ROLE
            ? (0, n.jsx)(E.h, { width: 48, height: 48 })
            : null;
}
l.d(
    t,
    {},
    {
        DH: O,
        JW: G,
        WH: function (e) {
            let { sku: t, premiumType: l, product: a, storeListing: r } = e;
            return l === P.PremiumTypes.TIER_0
                ? (0, n.jsx)(O, {})
                : l === P.PremiumTypes.TIER_2
                  ? (0, n.jsx)(G, {})
                  : a?.type === s.R.BUNDLE
                    ? (0, n.jsx)(b.a, { product: a, staticPreviewClassName: R.C0 })
                    : null == t
                      ? null
                      : t.productLine in w
                        ? (0, n.jsx)(F, {
                              skuId: t.id,
                              productLine: t.productLine,
                              applicationId: t.applicationId,
                              storeListing: r,
                          })
                        : (0, n.jsx)(y.r$, { sku: t, slayerProductPreviewClassName: R.gw });
        },
        a6: function () {
            return (0, n.jsx)(k, { color: "pink", Icon: h.BoostGemIcon });
        },
        f7: function (e) {
            let {
                    header: t,
                    headerIconSrc: l,
                    headerIconComponent: r,
                    bottomSubText: s,
                    label: o,
                    description: c,
                    graphic: x,
                    price: f,
                    priceStrikethroughText: p,
                    PriceIcon: h,
                    priceTooltip: v,
                    priceSubText: j,
                    priceSubTextHasStrikethrough: b = !0,
                    omitDefaultIconBackground: E,
                    target: g,
                    onClick: y,
                    className: N,
                } = e,
                T = (0, n.jsx)(L, { target: g }),
                I = a.useMemo(() => {
                    let e = (0, n.jsxs)(d.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        className: R.nw,
                        children: [
                            null != h && (0, n.jsx)(h, { size: "xs" }),
                            null != p &&
                                (0, n.jsx)(d.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-subtle",
                                    className: R.EF,
                                    children: p,
                                }),
                            f,
                        ],
                    });
                    return null != v
                        ? (0, n.jsx)(u.m, { text: v, asContainer: !0, position: "top", align: "center", children: e })
                        : e;
                }, [h, f, p, v]),
                A = a.useMemo(
                    () =>
                        null != r
                            ? (0, n.jsx)("span", { className: R.nr, children: r })
                            : null != l
                              ? (0, n.jsx)("img", { alt: "", src: l, className: R.nr })
                              : null,
                    [l, r],
                ),
                C = (0, n.jsxs)(n.Fragment, {
                    children: [
                        null != x && (0, n.jsx)("div", { className: i()(R.Kk, { [R.H9]: !E }), children: x }),
                        (0, n.jsxs)("div", {
                            className: R.Qs,
                            children: [
                                null != t &&
                                    (0, n.jsxs)(d.E, {
                                        variant: "body-sm/semibold",
                                        color: "text-muted",
                                        lineClamp: 2,
                                        className: R.wx,
                                        children: [A, t],
                                    }),
                                (0, n.jsxs)("div", {
                                    className: R.zH,
                                    children: [
                                        (0, n.jsxs)("div", {
                                            className: R.Qq,
                                            children: [
                                                (0, n.jsx)(d.E, {
                                                    variant: "body-md/normal",
                                                    color: "text-default",
                                                    lineClamp: 2,
                                                    children: o,
                                                }),
                                                null != c &&
                                                    (0, n.jsx)(d.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        lineClamp: 2,
                                                        children: c,
                                                    }),
                                                null != T &&
                                                    (0, n.jsx)(d.E, {
                                                        variant: "body-sm/normal",
                                                        color: "text-muted",
                                                        lineClamp: 1,
                                                        children: T,
                                                    }),
                                            ],
                                        }),
                                        (0, n.jsxs)("div", {
                                            className: R.p6,
                                            children: [
                                                I,
                                                null != j &&
                                                    (0, n.jsx)(d.E, {
                                                        variant: b ? "body-xs/medium" : "body-sm/normal",
                                                        color: "text-muted",
                                                        className: i()(R.Jb, { [R.Nc]: b }),
                                                        children: j,
                                                    }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            return (0, n.jsxs)(n.Fragment, {
                children: [
                    null != y
                        ? (0, n.jsx)(m.D, { className: i()(R.kL, R.vk, N), onClick: y, children: C })
                        : (0, n.jsx)("div", { className: i()(R.kL, N), children: C }),
                    null != s &&
                        (0, n.jsx)(d.E, {
                            variant: "body-sm/medium",
                            color: "text-muted",
                            className: R.dx,
                            children: s,
                        }),
                ],
            });
        },
        jw: U,
        oo: function () {
            return (0, n.jsx)("div", {
                className: R.CX,
                children: (0, n.jsx)(p.NitroWheelIcon, { size: "lg", color: "var(--neutral-1)" }),
            });
        },
    },
);
