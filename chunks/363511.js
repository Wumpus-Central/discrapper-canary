n.d(t, { A: () => S });
var r = n(477900),
    i = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(575593),
    u = n(855986),
    o = n(43990),
    c = n(597770),
    d = n(866665),
    p = n(408278),
    f = n(775602),
    I = n(688810),
    m = n(44120),
    g = n(810498),
    h = n(129230),
    v = n(857512),
    x = n(238184),
    C = n(517352),
    A = n(641436),
    _ = n(240248),
    E = n(536572),
    b = n(135996),
    y = n(766172),
    R = n(758836),
    k = n(652215),
    L = n(682901),
    O = n(146587),
    T = n(151408);
let S = function (e) {
    let t,
        n,
        l,
        S,
        {
            product: j,
            primary: P,
            selectedVariantIndex: N,
            returnRef: V,
            onSuccess: M,
            tooltipDelay: w,
            fullWidth: D = !1,
            fullWidthLabel: G,
            giftRecipient: B,
            giftingOrigin: H = L.vQ.SHOP_PAGE,
            onTrackClick: F,
            tabIndex: U,
            isTrinketAnimationEnabled: K = !0,
        } = e,
        { analyticsLocations: z } = (0, I.Ay)(),
        $ = i.useRef(null),
        Q = (0, v.uM)(),
        X = (0, x.A)(),
        W = (0, u.bG)([f.Ay], () => f.Ay.useReducedMotion),
        {
            trinketAnimationUrl: Y,
            gradient: q,
            tooltipText: J,
        } = ((t = (0, A.uF)(C.oW.SHOP_GIFT_ICON)?.surface),
        (n = t?.trinketAnimation),
        (l = t?.gradient),
        (S = t?.tooltipText),
        {
            trinketAnimationUrl: (0, _.uJ)(n) ? null : n,
            gradient: null != l && l.colors.length >= 2 ? l : null,
            tooltipText: (0, _.uJ)(S) ? null : S,
        }),
        Z = i.useMemo(() => {
            if (!K || !P || null == q) return;
            let { colors: e, angle: t } = q;
            return { "--custom-shop-gift-icon-gradient": (0, g.K5)({ gradient: e, angle: t })?.background };
        }, [K, P, q]);
    function ee(e) {
        (e.stopPropagation(),
            h.default.track(k.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                collectibles_shop_session_id: Q?.sessionId,
                sku_id: j.skuId,
                page_section: Q?.pageSection,
                page_category: Q?.pageCategory,
                tile_type: a.R[j.type],
                tile_position: String(Q?.tilePosition),
                cta_name: "gift button",
                page_type: X ?? "home",
            }),
            F?.(R.sH.SEND_AS_GIFT),
            (0, m.A)({
                skuId: (0, y.Y)({ product: j, selectedVariantIndex: N }),
                isGift: !0,
                giftRecipient: B,
                giftingOrigin: H,
                analyticsLocations: z,
                discoverySessionId: Q?.sessionId,
                returnRef: V,
                onClose:
                    null != M
                        ? (e) => {
                              e && M();
                          }
                        : void 0,
            }));
    }
    if (D)
        return (0, r.jsx)(o.$, {
            variant: P ? "primary" : "secondary",
            icon: c.GiftIcon,
            onClick: ee,
            text: G ?? O.intl.string(O.t.gmnzqM),
            fullWidth: !0,
            tabIndex: U,
        });
    let et = O.intl.string(O.t["JCFN/y"]),
        en = (0, r.jsx)(d.m, {
            text: J ?? et,
            delay: w,
            children: (0, r.jsx)(p.K, {
                "aria-label": O.intl.formatToPlainString(O.t["5UYoSr"], { ctaLabel: et, productLabel: (0, E.s7)(j) }),
                buttonRef: $,
                variant: P ? "primary" : "secondary",
                icon: c.GiftIcon,
                size: "md",
                onClick: ee,
                tabIndex: U,
            }),
        });
    return (0, r.jsxs)("div", {
        className: s()(T.bL, { [T.pm]: null != Z }),
        style: Z,
        children: [
            en,
            K &&
                null != Y &&
                (W
                    ? (0, r.jsx)(b.A, { src: Y, className: T.y$ })
                    : (0, r.jsx)("img", { className: T.y$, src: Y, alt: "" })),
        ],
    });
};
