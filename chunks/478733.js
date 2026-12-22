t.d(i, { default: () => en });
var s,
    l = t(477900),
    n = t(582128),
    r = t(855986),
    a = t(935462),
    c = t(43990),
    d = t(534514),
    u = t(289873),
    o = t(793574),
    p = t(688810),
    m = t(571827),
    h = t(725807),
    g = t(919395),
    x = t(84540),
    A = t(696451),
    j = t(287809),
    C = t(129230),
    I = t(927578),
    v = t(969935),
    y = t(993408),
    b = t(821701),
    f = t(841702),
    k = t(836602),
    N = t(448429),
    E = t(130147),
    _ = t(872200),
    w = t(146587),
    P = t(255852);
let S = function (e) {
    let { user: i, guildId: t, nameplate: s } = e,
        n = (0, r.cf)([k.A], () => k.A.getPendingChanges(t)),
        a = null != s ? w.intl.formatToPlainString(w.t["95pCSf"], { a11y_text: s.label }) : w.intl.string(w.t.SZeUdR);
    return (0, l.jsxs)("div", {
        className: P.i1,
        children: [
            (0, l.jsx)("div", {
                className: P.u_,
                role: "img",
                "aria-label": a,
                children: (0, l.jsxs)("div", {
                    className: P.Xp,
                    "aria-hidden": !0,
                    children: [
                        (0, l.jsx)(E._, { width: 124, opacity: 0.9 }),
                        (0, l.jsx)(E._, { width: 124, opacity: 0.9 }),
                        (0, l.jsx)(_.A, { ...n, user: i, guildId: t, nameplate: s, isHighlighted: !0 }),
                        (0, l.jsx)(E._, { width: 124, opacity: 0.9 }),
                        (0, l.jsx)(E._, { width: 124, opacity: 0.9 }),
                    ],
                }),
            }),
            (0, l.jsx)(N.A, {
                user: i,
                previewSkuId: s?.skuId,
                nitroChurnCTA: w.intl.string(w.t.nD78oa),
                nitroJoinCTA: w.intl.string(w.t["07vM9p"]),
            }),
        ],
    });
};
var M = t(503698),
    U = t.n(M),
    H = t(939249),
    T = t(95362),
    R = t(331322),
    D = t(428678),
    L = t(834730),
    O = t(34188),
    z = t(143133),
    G = t(713517),
    J = t(837015),
    V = t(483968);
t(321073);
var K = t(164636),
    X = t(590180),
    B = t(4227),
    W = t(407528),
    $ = t(758836),
    F = (((s = {}).PURCHASE = "purchase"), (s.PREMIUM_PURCHASE = "premium_purchase"), (s.PREVIEW = "preview"), s);
let Q = function () {
    let e = (0, K.bG)([B.A], () => B.A.purchases),
        [i, t] = (0, K.yK)([X.A], () => [X.A.categories, X.A.products]),
        s = (0, n.useMemo)(() => {
            let s = (0, y.zd)(e, i).reduce(
                (i, s) => {
                    let l = e.get(s.skuId),
                        n = t.get(s.skuId),
                        r = null != l ? (0, y.gA)(l) : (0, y.G0)(n),
                        a = n?.isCategoryReward ?? !1;
                    return (
                        r ? i.premium_purchase.push(s) : null != l ? i.purchase.push(s) : a || i.preview.push(s), i
                    );
                },
                { purchase: [], premium_purchase: [], preview: [] },
            );
            return [
                {
                    section: "purchase",
                    items: [$.dP, $.ZK, ...s.purchase],
                    height: 12,
                    header: w.intl.string(w.t.WfGV52),
                },
                {
                    section: "premium_purchase",
                    items: s.premium_purchase,
                    height: 12,
                    header: w.intl.string(w.t.TiLCgw),
                },
                { section: "preview", items: s.preview, height: 12, header: w.intl.string(w.t["1vbbee"]) },
            ].filter((e) => {
                let { items: i } = e;
                return i.length > 0;
            });
        }, [i, t, e]);
    return (0, W.A)(s, "preview");
};
var Z = t(664490),
    Y = t(710590);
function q(e) {
    let { currentUser: i, nameplate: t, section: s, canUsePremiumCollectibles: r, isSelected: a, onClick: c } = e,
        d = (0, n.useRef)(null),
        { isHoveringOrFocusing: u } = (0, G.A)(d);
    return (0, l.jsxs)(H.D, {
        innerRef: d,
        "aria-pressed": a,
        "aria-label": t.label ?? w.intl.string(w.t.x5CoXR),
        className: Y.Hj,
        onClick: c,
        children: [
            (0, l.jsx)(_.A, { nameplate: t, user: i, showPlaceholderUser: !0, isHighlighted: u }),
            (0, l.jsx)("div", { className: U()(Y.t1, { [Y.wH]: a }) }),
            (0, l.jsx)(V.A, {
                isPurchaseSection: s === F.PURCHASE,
                isPremiumSection: s === F.PREMIUM_PURCHASE,
                canUsePremiumCollectibles: r,
                skuId: t.skuId,
            }),
        ],
    });
}
let ee = function (e) {
    let { currentUser: i, selectedNameplate: t, guildId: s, onSelect: n, onOpenShop: r } = e,
        a = I.Ay.canUseCollectibles(i),
        c = Q();
    return (0, l.jsx)(T.d_, {
        className: Y.pf,
        children: c.map((e) =>
            (0, l.jsxs)(
                R.B,
                {
                    gap: 4,
                    children: [
                        (0, l.jsx)(d.D, { variant: "body-md/medium", children: e.header }),
                        e.section === F.PURCHASE &&
                            (0, l.jsxs)("div", {
                                className: Y.VQ,
                                children: [
                                    (0, l.jsxs)(H.D, {
                                        "aria-pressed": null == t,
                                        className: U()(Y.H5, { [Y.wH]: null == t }),
                                        onClick: () => n(null),
                                        children: [
                                            (0, l.jsx)(D.DenyIcon, { size: "md", color: "currentColor" }),
                                            (0, l.jsx)(L.E, {
                                                variant: "body-xs/normal",
                                                children:
                                                    null != s
                                                        ? w.intl.string((0, z.dU)(w.t.CHf9iJ, Z.default["6uzqbL"]))
                                                        : w.intl.string(w.t.PoWNfe),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsxs)(H.D, {
                                        className: Y.H5,
                                        onClick: () => r(),
                                        children: [
                                            (0, l.jsx)(O.ShopIcon, { size: "md", color: "currentColor" }),
                                            (0, l.jsx)(L.E, {
                                                variant: "body-xs/normal",
                                                children: w.intl.string(w.t.pWG4ze),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        (0, l.jsx)("div", {
                            className: Y.p_,
                            children: e.items
                                .filter(J.F)
                                .map((s) =>
                                    (0, l.jsx)(
                                        q,
                                        {
                                            currentUser: i,
                                            nameplate: s,
                                            section: e.section,
                                            canUsePremiumCollectibles: a,
                                            isSelected: t?.skuId === s.skuId,
                                            onClick: () => n(s),
                                        },
                                        s.skuId,
                                    ),
                                ),
                        }),
                    ],
                },
                e.section,
            ),
        ),
    });
};
var ei = t(652215),
    et = t(682901),
    es = t(379842);
function el(e) {
    let {
            currentUser: i,
            categories: t,
            purchases: s,
            analyticsLocations: u,
            modalHeadingId: p,
            onClose: j,
            guildId: C,
            initialSelectedNameplate: f,
        } = e,
        k = (0, r.bG)([A.Ay], () => (null != C && null != i ? A.Ay.getMember(C, i.id) : null)),
        N = null != k ? k.collectibles?.nameplate : i.collectibles?.nameplate,
        { pendingNameplate: E } = (0, g.rv)(i, C),
        [_, P] = (0, n.useState)(() =>
            null != f
                ? f
                : void 0 !== E
                  ? E
                  : null == N
                    ? null
                    : ((0, y.zd)(s, t).find((e) => {
                          let { skuId: i } = e;
                          return i === N.skuId;
                      }) ?? null),
        ),
        M = (0, g.lw)({
            pendingValue: _,
            userValue: i?.collectibles?.nameplate,
            guildValue: k?.collectibles?.nameplate,
            guildId: C,
        }),
        { product: U, purchase: H } = (0, b.A)(_?.skuId),
        T = null != H ? (0, y.gA)(H) : (0, y.G0)(U),
        R = I.Ay.canUseCollectibles(i),
        D = void 0 === E ? _?.skuId === N?.skuId : _?.skuId === E?.skuId,
        L = (0, n.useCallback)(
            (e) => {
                (j(),
                    (0, v.Cz)({
                        analyticsLocations: u,
                        analyticsSource: o.A.EDIT_NAMEPLATE_MODAL,
                        initialProductSkuId: e,
                    }));
            },
            [u, j],
        );
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsxs)(a.rQ, {
                "data-migration-pending": !0,
                separator: !1,
                className: es.wx,
                children: [
                    (0, l.jsx)(d.D, { id: p, variant: "heading-lg/semibold", children: w.intl.string(w.t.BwdeM1) }),
                    (0, l.jsx)(a.s_, { "data-migration-pending": !0, className: es.b, onClick: j }),
                ],
            }),
            (0, l.jsxs)(a.$m, {
                "data-migration-pending": !0,
                className: es.Qs,
                scrollbarType: "none",
                children: [
                    (0, l.jsx)(ee, { currentUser: i, selectedNameplate: _, guildId: C, onSelect: P, onOpenShop: L }),
                    (0, l.jsx)(S, { user: i, guildId: C, nameplate: M }),
                ],
            }),
            (0, l.jsxs)(a.jl, {
                "data-migration-pending": !0,
                className: es.Hx,
                children: [
                    (null != H && (!T || R)) || null === _
                        ? (0, l.jsx)(c.$, {
                              variant: "primary",
                              text: w.intl.string(w.t.Jh8fJz),
                              onClick: function () {
                                  ((0, x.p)({ guildId: C, nameplate: _ }), j());
                              },
                              disabled: D,
                          })
                        : null == H && (R || !T)
                          ? (0, l.jsx)(c.$, {
                                variant: "primary",
                                onClick: () => L(U?.skuId),
                                text: w.intl.string(w.t.fYfGgK),
                            })
                          : (0, l.jsx)(h.A, {
                                subscriptionTier: et.pe.TIER_2,
                                showGradient: !R,
                                textOptions: {
                                    textOverride: I.Ay.isPremium(i)
                                        ? w.intl.string(w.t.KXLX7l)
                                        : R
                                          ? w.intl.string(w.t.mr4K7D)
                                          : w.intl.string(w.t.pj0XBN),
                                },
                            }),
                    !R && T
                        ? (0, l.jsx)(m.A, { itemType: H?.type ?? U?.type, onClose: j })
                        : (0, l.jsx)(c.$, { variant: "secondary", text: w.intl.string(w.t["ETE/oC"]), onClick: j }),
                ],
            }),
        ],
    });
}
function en(e) {
    let {
            transitionState: i,
            analyticsLocations: t,
            onClose: s,
            guildId: c,
            initialSelectedNameplate: d,
            returnRef: m,
        } = e,
        h = (0, r.bG)([j.default], () => j.default.getCurrentUser()),
        { analyticsLocations: g } = (0, p.Ay)(t, o.A.EDIT_NAMEPLATE_MODAL),
        { categories: x, purchases: A, isFetchingCategories: I, isFetchingPurchases: v } = (0, f.Ay)(),
        y = I || (v && 0 === A.size),
        b = (0, n.useId)();
    return ((0, n.useEffect)(() => {
        C.default.track(ei.HAw.OPEN_MODAL, { type: ei.JJy.NAMEPLATE_CUSTOMIZATION, location_stack: g });
    }, [g]),
    null == h)
        ? null
        : (0, l.jsx)(p.f5, {
              value: g,
              children: (0, l.jsx)(a.EO, {
                  transitionState: i,
                  size: y ? a.rI.DYNAMIC : a.rI.MEDIUM,
                  parentComponent: "NameplateModal",
                  "aria-label": y ? w.intl.string(w.t.BwdeM1) : void 0,
                  "aria-labelledby": y ? void 0 : b,
                  returnRef: m,
                  "data-migration-pending": !0,
                  children: y
                      ? (0, l.jsx)(u.y, { className: es.u1, type: u.y.Type.SPINNING_CIRCLE })
                      : (0, l.jsx)(el, {
                            currentUser: h,
                            categories: x,
                            purchases: A,
                            analyticsLocations: g,
                            modalHeadingId: b,
                            guildId: c,
                            initialSelectedNameplate: d,
                            onClose: s,
                        }),
              }),
          });
}
