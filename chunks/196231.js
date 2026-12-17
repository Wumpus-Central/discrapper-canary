var l = n(477900),
    r = n(582128),
    s = n(831259),
    a = n(805251),
    i = n(129230),
    o = n(857512),
    u = n(590180),
    c = n(993408),
    d = n(304210),
    m = n(597783),
    g = n(347478),
    h = n(454688),
    f = n(325802),
    E = n(212407),
    p = n(758836),
    x = n(652215),
    v = n(146587),
    A = n(762917);
function C(e) {
    let { skuId: t, unpublishedAt: n } = e,
        r = (0, d.ty)(t),
        s = (0, g.$)(r) ? r : null;
    return null != s
        ? (0, l.jsx)(f.b, { promotion: s })
        : (0, c.HF)(n)
          ? (0, l.jsx)(a.E, { type: { text: v.intl.string(v.t["h/uBCR"]) }, variant: "inverted" })
          : null;
}
n.d(
    t,
    {},
    {
        S: function (e) {
            let {
                    layout: t,
                    category: n,
                    subblock: a,
                    enablePreview: c,
                    pageType: d = p.G2.HOME,
                    handleTransition: g,
                    listItemProps: f,
                } = e,
                y = a?.categorySkuId;
            null == y && null != a && (y = u.A.getCategoryByStoreListingId(a?.categoryStoreListingId)?.skuId);
            let b = y ?? n?.skuId ?? "",
                { handleCardVisibilityChange: L } = (0, m.Z)(b, d, "marketing featured block"),
                _ = (0, E.s4)(n, a, c),
                I = r.useRef(null),
                S = a?.bodyText,
                k = n?.isOrbsExclusive,
                N = a?.name ?? n?.name,
                j = null != N ? v.intl.formatToPlainString(v.t.frSHlf, { destination: N }) : void 0,
                O = (0, o.uM)(),
                T = r.useCallback(
                    (e, t) => {
                        (g({ sourceButton: e, categorySkuId: b, isInternalShopDeeplink: !0, isOrbsExclusive: k }),
                            i.default.track(x.HAw.COLLECTIBLES_SHOP_ELEMENT_CLICKED, {
                                collectibles_shop_session_id: O?.sessionId,
                                sku_id: b,
                                page_type: d,
                                page_section: O?.pageSection,
                                page_category: O?.pageCategory,
                                tile_type: "FEATURED_BLOCK",
                                tile_position: String(O?.tilePosition),
                                cta_name: t,
                            }));
                    },
                    [g, b, k, d, O?.sessionId, O?.pageSection, O?.pageCategory, O?.tilePosition],
                ),
                R = r.useCallback(() => {
                    T("shop marketing take me there button", "Take me there button");
                }, [T]),
                D = r.useCallback(() => {
                    T("shop marketing tile", null);
                }, [T]);
            return (0, l.jsx)(s.L, {
                innerRef: I,
                onChange: L,
                threshold: 0,
                children: (0, l.jsx)(h.Ay, {
                    layout: t,
                    innerRef: I,
                    backgroundImageUrl: _,
                    title:
                        null != S
                            ? { text: S, variant: "heading-sm/medium", color: a?.bannerTextColor, className: A.D }
                            : void 0,
                    badge: (0, l.jsx)(C, { skuId: b, unpublishedAt: a?.unpublishedAt ?? n?.unpublishedAt }),
                    ctaText: v.intl.string(v.t.jVcuVY),
                    "aria-label": j,
                    onButtonClick: R,
                    onBlockClick: D,
                    listItemProps: f,
                }),
            });
        },
    },
);
