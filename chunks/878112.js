var r = n(477900),
    i = n(582128),
    s = n(575593),
    l = n(43990),
    a = n(597770),
    u = n(866665),
    o = n(408278),
    c = n(688810),
    d = n(44120),
    p = n(129230),
    f = n(857512),
    I = n(238184),
    m = n(536572),
    v = n(766172),
    g = n(758836),
    h = n(652215),
    x = n(682901),
    C = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    product: t,
                    primary: n,
                    selectedVariantIndex: _,
                    returnRef: A,
                    onSuccess: E,
                    tooltipDelay: b,
                    fullWidth: y = !1,
                    fullWidthLabel: R,
                    giftRecipient: k,
                    giftingOrigin: L = x.vQ.SHOP_PAGE,
                    onTrackClick: O,
                    tabIndex: S,
                } = e,
                { analyticsLocations: T } = (0, c.Ay)(),
                P = i.useRef(null),
                j = (0, f.uM)(),
                N = (0, I.A)();
            function V(e) {
                (e.stopPropagation(),
                    p.default.track(h.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                        collectibles_shop_session_id: j?.sessionId,
                        sku_id: t.skuId,
                        page_section: j?.pageSection,
                        page_category: j?.pageCategory,
                        tile_type: s.R[t.type],
                        tile_position: String(j?.tilePosition),
                        cta_name: "gift button",
                        page_type: N ?? "home",
                    }),
                    O?.(g.sH.SEND_AS_GIFT),
                    (0, d.A)({
                        skuId: (0, v.Y)({ product: t, selectedVariantIndex: _ }),
                        isGift: !0,
                        giftRecipient: k,
                        giftingOrigin: L,
                        analyticsLocations: T,
                        discoverySessionId: j?.sessionId,
                        returnRef: A,
                        onClose:
                            null != E
                                ? (e) => {
                                      e && E();
                                  }
                                : void 0,
                    }));
            }
            if (y)
                return (0, r.jsx)(l.$, {
                    variant: n ? "primary" : "secondary",
                    icon: a.GiftIcon,
                    onClick: V,
                    text: R ?? C.intl.string(C.t.gmnzqM),
                    fullWidth: !0,
                    tabIndex: S,
                });
            let M = C.intl.string(C.t["JCFN/y"]);
            return (0, r.jsx)(u.m, {
                text: M,
                delay: b,
                children: (0, r.jsx)(o.K, {
                    "aria-label": C.intl.formatToPlainString(C.t["5UYoSr"], {
                        ctaLabel: M,
                        productLabel: (0, m.s7)(t),
                    }),
                    buttonRef: P,
                    variant: n ? "primary" : "secondary",
                    icon: a.GiftIcon,
                    size: "md",
                    onClick: V,
                    tabIndex: S,
                }),
            });
        },
    },
);
