n.d(t, { default: () => eo });
var i,
    s = n(477900),
    r = n(582128),
    l = n(855986),
    a = n(935462),
    u = n(43990),
    o = n(534514),
    d = n(289873),
    c = n(793574),
    p = n(688810),
    m = n(571827),
    g = n(725807),
    h = n(919395),
    f = n(84540),
    I = n(287809),
    x = n(129230),
    A = n(927578),
    C = n(969935),
    j = n(993408),
    y = n(821701),
    P = n(841702),
    v = n(451909),
    k = n(641318),
    E = n(101058),
    S = n(836602),
    b = n(814390),
    R = n(448429),
    N = n(146587),
    _ = n(788991);
let M = function (e) {
    let { user: t, profileFrame: n, guild: i } = e,
        {
            pendingGlobalName: r,
            pendingNickname: a,
            pendingPronouns: u,
            pendingBio: o,
            pendingBanner: d,
            pendingAvatar: c,
            pendingAvatarDecoration: p,
            pendingProfileEffect: m,
            pendingDisplayNameStyles: g,
            pendingThemeColors: h,
            pendingAccentColor: f,
            pendingPrimaryGuildId: I,
        } = (0, l.cf)([S.A], () => S.A.getPendingChanges(i?.id)),
        x = A.Ay.canUsePremiumProfileCustomization(t),
        C = (0, b.A)() && null != o ? v.Ay.parse(void 0, o).content : o;
    return (0, s.jsxs)("div", {
        className: _.i,
        children: [
            (0, s.jsx)(k.A, {
                user: t,
                guild: i,
                pendingProfileFrame: n ?? null,
                pendingGlobalName: r,
                pendingNickname: a,
                pendingPronouns: u,
                pendingBio: C,
                pendingBanner: d,
                pendingAvatar: (0, E.V7)({ userId: t.id, image: c }),
                pendingAvatarDecoration: p,
                pendingThemeColors: h,
                pendingAccentColor: f,
                pendingProfileEffect: m,
                pendingDisplayNameStyles: g,
                pendingPrimaryGuildId: I,
                canUsePremiumCustomization: x,
                disabledInputs: !0,
                hideCustomStatus: !0,
            }),
            (0, s.jsx)(R.A, {
                user: t,
                previewSkuId: n?.skuId,
                nitroChurnCTA: N.intl.string(N.t.RPIwEb),
                nitroJoinCTA: N.intl.string(N.t.iu352Z),
            }),
        ],
    });
};
var F = n(503698),
    O = n.n(F),
    T = n(575593),
    U = n(939249),
    w = n(428678),
    G = n(834730),
    D = n(34188),
    H = n(238399),
    L = n(143133),
    z = n(892118),
    K = n(483968);
n(321073);
var J = n(164636),
    X = n(590180),
    Z = n(4227),
    B = n(407528),
    V = n(758836),
    W = (((i = {}).PURCHASE = "purchase"), (i.PREMIUM_PURCHASE = "premium_purchase"), (i.PREVIEW = "preview"), i);
let $ = function () {
    let e = (0, J.bG)([Z.A], () => Z.A.purchases),
        [t, n] = (0, J.yK)([X.A], () => [X.A.categories, X.A.products]),
        i = (0, r.useMemo)(() => {
            let i = (0, j.MG)(e, t).reduce(
                    (t, i) => {
                        let s = e.get(i.skuId);
                        return (
                            (null != s ? (0, j.gA)(s) : (0, j.G0)(n.get(i.skuId)))
                                ? t.premium_purchase.push(i)
                                : null != s
                                  ? t.purchase.push(i)
                                  : t.preview.push(i),
                            t
                        );
                    },
                    { purchase: [], premium_purchase: [], preview: [] },
                ),
                s = N.intl.string(N.t.TiLCgw);
            return [
                {
                    section: "purchase",
                    items: [V.dP, V.ZK, ...i.purchase],
                    height: 12,
                    header: N.intl.string(N.t["9eZ4aO"]),
                },
                { section: "premium_purchase", items: i.premium_purchase, height: 12, header: s },
                { section: "preview", items: i.preview, height: 12, header: N.intl.string(N.t["1vbbee"]) },
            ].filter((e) => {
                let { items: t } = e;
                return t.length > 0;
            });
        }, [t, n, e]);
    return (0, B.A)(i, "preview");
};
var q = n(665411),
    Y = n(664490),
    Q = n(774832);
function ee() {
    return 80;
}
function et(e) {
    let { children: t, className: n, isSelected: i, ...r } = e;
    return (0, s.jsx)(U.D, {
        "aria-pressed": i,
        className: O()(Q.X5, n, { [Q.wH]: i }),
        ...r,
        onClick: r.onSelect,
        children: t,
    });
}
function en(e) {
    let { profileFrame: t, innerRef: n, section: i, isSelected: l, canUsePremiumCollectibles: a, ...u } = e,
        o = r.useRef(null);
    return (0, s.jsxs)(et, {
        innerRef: n ?? o,
        isSelected: l,
        className: Q.IO,
        ...u,
        children: [
            (0, s.jsx)(q.A, { frame: t }),
            (0, s.jsx)(K.A, {
                skuId: t.skuId,
                canUsePremiumCollectibles: a,
                isPurchaseSection: i === W.PURCHASE,
                isPremiumSection: i === W.PREMIUM_PURCHASE,
            }),
        ],
    });
}
let ei = function (e) {
    let { user: t, guild: n, pendingProfileFrame: i, selectedProfileFrameRef: r, onSelect: l, onOpenShop: a } = e,
        u = $(),
        d = null != i,
        c = A.Ay.canUseCollectibles(t);
    return (0, s.jsx)("section", {
        className: Q.uW,
        children: (0, s.jsx)(H.f, {
            fade: !0,
            itemGutter: 12,
            sectionGutter: 16,
            paddingVertical: 0,
            paddingHorizontal: 12,
            className: Q.p_,
            columns: 3,
            sections: u.map((e) => {
                let { items: t } = e;
                return t.length;
            }),
            renderItem: (e, t, o, p) => {
                let { section: m, items: g } = u[e],
                    h = g[t];
                if (h === V.dP)
                    return (0, s.jsxs)(
                        et,
                        {
                            style: { ...o },
                            isSelected: !d,
                            onSelect: () => l(null),
                            children: [
                                (0, s.jsx)(w.DenyIcon, { size: "md", color: "currentColor", className: Q.vo }),
                                (0, s.jsx)(G.E, {
                                    variant: "body-xs/normal",
                                    color: "text-strong",
                                    children:
                                        null != n
                                            ? N.intl.string((0, L.dU)(N.t.CHf9iJ, Y.default["6uzqbL"]))
                                            : N.intl.string(N.t.PoWNfe),
                                }),
                            ],
                        },
                        p,
                    );
                if (h === V.ZK)
                    return (0, s.jsxs)(
                        et,
                        {
                            style: o,
                            onSelect: () => a(),
                            children: [
                                (0, s.jsx)(D.ShopIcon, {
                                    size: "custom",
                                    width: 23,
                                    height: 23,
                                    color: "currentColor",
                                    className: Q.sV,
                                }),
                                (0, s.jsx)(G.E, {
                                    variant: "body-xs/normal",
                                    color: "text-strong",
                                    children: N.intl.string(N.t.pWG4ze),
                                }),
                            ],
                        },
                        p,
                    );
                if ((0, z.s)(h)) {
                    let e = i?.skuId === h.skuId;
                    return (0, s.jsx)(
                        en,
                        {
                            style: { ...o },
                            profileFrame: h,
                            section: m,
                            innerRef: e ? r : void 0,
                            isSelected: e,
                            canUsePremiumCollectibles: c,
                            onSelect: () => l({ skuId: h.skuId, type: T.R.PROFILE_FRAME }),
                        },
                        p,
                    );
                }
                return null;
            },
            renderSection: (e, t) => {
                let { header: n } = u[e];
                return (0, s.jsx)("div", {
                    style: { ...t, height: "16px", position: "absolute" },
                    children: (0, s.jsx)(o.D, { variant: "heading-sm/medium", children: n }),
                });
            },
            getSectionHeight: () => 16,
            getItemKey: (e, t) => u[e].items[t].skuId,
            getItemHeight: ee,
            removeEdgeItemGutters: !0,
        }),
    });
};
var es = n(652215),
    er = n(682901),
    el = n(409451);
function ea(e) {
    let {
            user: t,
            product: n,
            purchase: i,
            onApply: r,
            onClose: l,
            onOpenShop: o,
            disableApplyButton: d,
            canUsePremiumCollectibles: c,
            selectedProfileFrame: p,
        } = e,
        h = null != i ? (0, j.gA)(i) : (0, j.G0)(n);
    return (0, s.jsx)(s.Fragment, {
        children: (0, s.jsxs)(a.jl, {
            "data-migration-pending": !0,
            className: el.Hx,
            children: [
                (null != i && (c || !h)) || null === p
                    ? (0, s.jsx)(u.$, { variant: "primary", text: N.intl.string(N.t.Jh8fJz), onClick: r, disabled: d })
                    : null == i && (c || !h)
                      ? (0, s.jsx)(u.$, {
                            variant: "primary",
                            text: N.intl.string(N.t.fYfGgK),
                            onClick: () => o(p?.skuId),
                        })
                      : (0, s.jsx)(g.A, {
                            subscriptionTier: er.pe.TIER_2,
                            showGradient: !c,
                            textOptions: {
                                textOverride: A.Ay.isPremium(t)
                                    ? N.intl.string(N.t.KXLX7l)
                                    : c
                                      ? N.intl.string(N.t.mr4K7D)
                                      : N.intl.string(N.t.pj0XBN),
                            },
                        }),
                !c && h
                    ? (0, s.jsx)(m.A, { itemType: i?.type ?? n?.type, onClose: l })
                    : (0, s.jsx)(u.$, { variant: "secondary", text: N.intl.string(N.t["ETE/oC"]), onClick: l }),
            ],
        }),
    });
}
function eu(e) {
    let {
            user: t,
            guild: n,
            categories: i,
            purchases: l,
            currentSavedFrame: u,
            analyticsLocations: d,
            modalHeadingId: p,
            initialSelectedProfileFrame: m,
            onClose: g,
        } = e,
        { pendingProfileFrame: I } = (0, h.Tu)(n?.id),
        x = r.useMemo(() => (0, j.MG)(l, i), [i, l]),
        [P, v] = r.useState(() => (null != m ? m : void 0 !== I ? I : (u ?? null))),
        k = r.useMemo(
            () =>
                x.find((e) => {
                    let { skuId: t } = e;
                    return t === P?.skuId;
                }) ?? null,
            [P, x],
        ),
        { product: E, purchase: S } = (0, y.A)(k?.skuId),
        b = r.useRef(null),
        R = A.Ay.canUseCollectibles(t),
        _ = void 0 === I ? P?.skuId === u?.skuId : P?.skuId === I?.skuId,
        F = r.useCallback(
            (e) => {
                v(e);
            },
            [v],
        ),
        O = r.useCallback(
            (e) => {
                (g(),
                    (0, C.Cz)({
                        analyticsLocations: d,
                        analyticsSource: c.A.EDIT_PROFILE_FRAME_MODAL,
                        initialProductSkuId: e,
                    }));
            },
            [d, g],
        );
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)(a.rQ, {
                "data-migration-pending": !0,
                separator: !1,
                className: el.Hc,
                children: [
                    (0, s.jsx)(o.D, { id: p, variant: "heading-lg/semibold", children: N.intl.string(N.t["oTSa/q"]) }),
                    (0, s.jsx)(a.s_, { "data-migration-pending": !0, className: el.iT, onClick: g }),
                ],
            }),
            (0, s.jsxs)(a.$m, {
                "data-migration-pending": !0,
                className: el.jE,
                children: [
                    (0, s.jsx)(ei, {
                        user: t,
                        guild: n,
                        pendingProfileFrame: P,
                        selectedProfileFrameRef: b,
                        onSelect: F,
                        onOpenShop: O,
                    }),
                    (0, s.jsx)(M, { user: t, profileFrame: k, guild: n }),
                ],
            }),
            (0, s.jsx)(ea, {
                user: t,
                onApply: function () {
                    ((0, f.p)({ guildId: n?.id, profileFrame: P ?? null }), g());
                },
                onClose: g,
                onOpenShop: O,
                product: E,
                purchase: S,
                canUsePremiumCollectibles: R,
                selectedProfileFrame: P,
                disableApplyButton: _,
            }),
        ],
    });
}
function eo(e) {
    let {
            transitionState: t,
            analyticsLocations: n,
            guild: i,
            onClose: u,
            initialSelectedProfileFrame: o,
            returnRef: m,
        } = e,
        { categories: g, purchases: f, isFetchingCategories: A, isFetchingPurchases: C } = (0, P.Ay)(),
        j = A || (C && 0 === f.size),
        y = r.useId(),
        v = (0, l.bG)([I.default], () => I.default.getCurrentUser()),
        { analyticsLocations: k } = (0, p.Ay)(n, c.A.EDIT_PROFILE_FRAME_MODAL),
        E = (0, h.Xf)({ user: v, guildId: i?.id });
    return (
        r.useEffect(() => {
            x.default.track(es.HAw.OPEN_MODAL, { type: es.JJy.PROFILE_FRAME_CUSTOMIZATION, location_stack: k });
        }, [k]),
        (0, s.jsx)(p.f5, {
            value: k,
            children: (0, s.jsx)(a.EO, {
                transitionState: t,
                className: el.yl,
                size: j ? a.rI.DYNAMIC : a.rI.MEDIUM,
                parentComponent: "ProfileFrameModal",
                returnRef: m,
                "aria-label": j ? N.intl.string(N.t["oTSa/q"]) : void 0,
                "aria-labelledby": j ? void 0 : y,
                "data-migration-pending": !0,
                children: j
                    ? (0, s.jsx)(d.y, { className: el.u1, type: d.y.Type.SPINNING_CIRCLE })
                    : (0, s.jsx)(eu, {
                          user: v,
                          guild: i,
                          categories: g,
                          purchases: f,
                          currentSavedFrame: E,
                          onClose: u,
                          analyticsLocations: k,
                          modalHeadingId: y,
                          initialSelectedProfileFrame: o,
                      }),
            }),
        })
    );
}
