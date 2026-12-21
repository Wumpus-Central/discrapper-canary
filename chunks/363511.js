n.d(t, { A: () => L });
var r = n(477900),
    i = n(582128),
    l = n(575593),
    a = n(855986),
    s = n(43990),
    u = n(597770),
    o = n(866665),
    c = n(408278),
    d = n(775602),
    p = n(688810),
    f = n(44120),
    I = n(129230),
    m = n(857512),
    g = n(238184),
    h = n(517352),
    v = n(641436),
    x = n(240248),
    C = n(536572),
    A = n(135996),
    _ = n(766172),
    E = n(758836),
    b = n(652215),
    y = n(682901),
    R = n(146587),
    k = n(151408);
let L = function (e) {
    let t,
        n,
        L,
        O,
        {
            product: T,
            primary: S,
            selectedVariantIndex: j,
            returnRef: P,
            onSuccess: N,
            tooltipDelay: V,
            fullWidth: M = !1,
            fullWidthLabel: w,
            giftRecipient: D,
            giftingOrigin: G = y.vQ.SHOP_PAGE,
            onTrackClick: B,
            tabIndex: H,
            isTrinketAnimationEnabled: F = !0,
        } = e,
        { analyticsLocations: U } = (0, p.Ay)(),
        K = i.useRef(null),
        z = (0, m.uM)(),
        Q = (0, g.A)(),
        $ = (0, a.bG)([d.Ay], () => d.Ay.useReducedMotion),
        { trinketAnimationUrl: X, tooltipText: W } =
            ((t = (0, v.uF)(h.oW.SHOP_GIFT_ICON)?.surface),
            (n = t?.trinketAnimation),
            (L = t?.gradient),
            (O = t?.tooltipText),
            {
                trinketAnimationUrl: (0, x.uJ)(n) ? null : n,
                gradient: null != L && L.colors.length >= 2 ? L : null,
                tooltipText: (0, x.uJ)(O) ? null : O,
            });
    function Y(e) {
        (e.stopPropagation(),
            I.default.track(b.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                collectibles_shop_session_id: z?.sessionId,
                sku_id: T.skuId,
                page_section: z?.pageSection,
                page_category: z?.pageCategory,
                tile_type: l.R[T.type],
                tile_position: String(z?.tilePosition),
                cta_name: "gift button",
                page_type: Q ?? "home",
            }),
            B?.(E.sH.SEND_AS_GIFT),
            (0, f.A)({
                skuId: (0, _.Y)({ product: T, selectedVariantIndex: j }),
                isGift: !0,
                giftRecipient: D,
                giftingOrigin: G,
                analyticsLocations: U,
                discoverySessionId: z?.sessionId,
                returnRef: P,
                onClose:
                    null != N
                        ? (e) => {
                              e && N();
                          }
                        : void 0,
            }));
    }
    if (M)
        return (0, r.jsx)(s.$, {
            variant: S ? "primary" : "secondary",
            icon: u.GiftIcon,
            onClick: Y,
            text: w ?? R.intl.string(R.t.gmnzqM),
            fullWidth: !0,
            tabIndex: H,
        });
    let q = R.intl.string(R.t["JCFN/y"]),
        J = (0, r.jsx)(o.m, {
            text: W ?? q,
            delay: V,
            children: (0, r.jsx)(c.K, {
                "aria-label": R.intl.formatToPlainString(R.t["5UYoSr"], { ctaLabel: q, productLabel: (0, C.s7)(T) }),
                buttonRef: K,
                variant: S ? "primary" : "secondary",
                icon: u.GiftIcon,
                size: "md",
                onClick: Y,
                tabIndex: H,
            }),
        });
    return (0, r.jsxs)("div", {
        className: k.b,
        children: [
            J,
            F &&
                null != X &&
                ($
                    ? (0, r.jsx)(A.A, { src: X, className: k.y })
                    : (0, r.jsx)("img", { className: k.y, src: X, alt: "" })),
        ],
    });
};
