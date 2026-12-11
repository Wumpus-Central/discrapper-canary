n.d(t, { i: () => E });
var l = n(477900),
    i = n(582128),
    r = n(517352),
    a = n(125423),
    s = n(641436),
    o = n(613412),
    u = n(297204),
    c = n(251843),
    d = n(262427),
    m = n(139286),
    p = n(462718);
function h(e) {
    let {
        componentId: t,
        componentType: n = r.oW.PAYMENT_MODAL_BANNER,
        promotionId: i,
        promotionBannerMarketingComponentFields: a,
    } = e;
    (0, m.A)({
        type: o.ImpressionTypes.VIEW,
        name: o.ImpressionNames.PREMIUM_MARKETING_COMPONENT,
        properties: { component_type: n, component_id: t, promotion_id: i },
    });
    let s = (0, l.jsx)(c._, { src: a.assetUrl, width: 48, height: 48, zoomable: !1, className: p.LY });
    return (0, l.jsx)(d.J, {
        className: p.No,
        gradientColor: a.gradient === u.y.NITRO_PINK ? "nitro-pink" : "default",
        customGraphic: s,
        text: a.body,
    });
}
var f = n(418200),
    C = n(682901);
function E(e) {
    let { planSkuId: t } = e,
        { isGift: n } = (0, f.Pv)(),
        o = (0, a.t4)((e) => e.get("selectedPlanAttributes").isPremiumGroupPurchase),
        u = (0, s.uF)(r.oW.PAYMENT_MODAL_BANNER);
    return i.useMemo(() => {
        if (n || o || t !== C.pe.TIER_2 || null == u) return null;
        let { surface: e, id: i, promotionId: r, componentType: a } = u;
        return (0, l.jsx)(h, {
            componentId: i,
            componentType: a,
            promotionId: r,
            promotionBannerMarketingComponentFields: e,
        });
    }, [n, o, t, u]);
}
