n.d(t, { A: () => L });
var r = n(477900),
    i = n(582128),
    l = n(575593),
    s = n(855986),
    a = n(43990),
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
        {
            product: L,
            primary: O,
            selectedVariantIndex: S,
            returnRef: T,
            onSuccess: j,
            tooltipDelay: P,
            fullWidth: N = !1,
            fullWidthLabel: V,
            giftRecipient: M,
            giftingOrigin: w = y.vQ.SHOP_PAGE,
            onTrackClick: D,
            tabIndex: G,
            isTrinketAnimationEnabled: B = !0,
        } = e,
        { analyticsLocations: H } = (0, p.Ay)(),
        F = i.useRef(null),
        U = (0, m.uM)(),
        K = (0, g.A)(),
        z = (0, s.bG)([d.Ay], () => d.Ay.useReducedMotion),
        Q = ((t = (0, v.uF)(h.oW.SHOP_GIFT_ICON)), (n = t?.surface.trinketAnimation), (0, x.uJ)(n) ? null : n);
    function $(e) {
        (e.stopPropagation(),
            I.default.track(b.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                collectibles_shop_session_id: U?.sessionId,
                sku_id: L.skuId,
                page_section: U?.pageSection,
                page_category: U?.pageCategory,
                tile_type: l.R[L.type],
                tile_position: String(U?.tilePosition),
                cta_name: "gift button",
                page_type: K ?? "home",
            }),
            D?.(E.sH.SEND_AS_GIFT),
            (0, f.A)({
                skuId: (0, _.Y)({ product: L, selectedVariantIndex: S }),
                isGift: !0,
                giftRecipient: M,
                giftingOrigin: w,
                analyticsLocations: H,
                discoverySessionId: U?.sessionId,
                returnRef: T,
                onClose:
                    null != j
                        ? (e) => {
                              e && j();
                          }
                        : void 0,
            }));
    }
    if (N)
        return (0, r.jsx)(a.$, {
            variant: O ? "primary" : "secondary",
            icon: u.GiftIcon,
            onClick: $,
            text: V ?? R.intl.string(R.t.gmnzqM),
            fullWidth: !0,
            tabIndex: G,
        });
    let X = R.intl.string(R.t["JCFN/y"]),
        W = (0, r.jsx)(o.m, {
            text: X,
            delay: P,
            children: (0, r.jsx)(c.K, {
                "aria-label": R.intl.formatToPlainString(R.t["5UYoSr"], { ctaLabel: X, productLabel: (0, C.s7)(L) }),
                buttonRef: F,
                variant: O ? "primary" : "secondary",
                icon: u.GiftIcon,
                size: "md",
                onClick: $,
                tabIndex: G,
            }),
        });
    return (0, r.jsxs)("div", {
        className: k.b,
        children: [
            W,
            B &&
                null != Q &&
                (z
                    ? (0, r.jsx)(A.A, { src: Q, className: k.y })
                    : (0, r.jsx)("img", { className: k.y, src: Q, alt: "" })),
        ],
    });
};
