var i = n(477900);
n(582128);
var s = n(95278),
    l = n(212245),
    r = n(793574),
    a = n(688810),
    o = n(151271),
    c = n(401507),
    u = n(463057),
    d = n(410558),
    m = n(652215),
    f = n(682901),
    E = n(792996);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onUpsellClicked: t } = e,
                { location: n } = (0, l.p)(),
                { analyticsLocations: g } = (0, a.Ay)(r.A.STICKER_PICKER),
                h = (0, o.RQ)((e) => e.searchQuery);
            return (0, i.jsx)(c.A, {
                title: E.intl.string(E.t.Eukdgl),
                description: E.intl.string(E.t.sMmd7s),
                analyticsLocationSection: m.JJy.STICKER_PICKER_UPSELL,
                onClose: () => (0, d.U)(!1),
                onUpsellClicked: t,
                upsellViewedTrackingData: {
                    type: f.e.STICKER_PICKER_UPSELL,
                    location: { ...n, object: m.ZSU.STICKER },
                    location_stack: g,
                    sku_id: (0, u.mH)(u.Ay.getSkuIdForPremiumType(f.PremiumTypes.TIER_2)),
                    has_search_query: "" !== h,
                },
                graphic: (0, i.jsx)(s.n, { alt: "", ariaHidden: !0 }),
                useNitroGradient: !0,
            });
        },
    },
);
