(n.d(e, { d: () => v }), n(321073));
var l = n(477900),
    a = n(582128),
    r = n(696292),
    i = n(855986),
    u = n(638495),
    o = n(43990),
    s = n(318254),
    c = n(830382),
    d = n(216934),
    p = n(561573),
    k = n(828596),
    f = n(288106),
    I = n(786953),
    C = n(505274),
    m = n(652165),
    A = n(67480),
    S = n(733391),
    h = n(192308),
    g = n(129230),
    y = n(188275),
    O = n(652215);
let x = "social-layer-storefront-coupon-purchase-complete-modal";
var R = n(317560),
    _ = n(804280),
    b = n(146587),
    E = n(777462);
function v(t) {
    let { applicationId: e, coupon: v, discountPercent: w, analyticsLocations: B, surface: F = "storefront" } = t,
        { skuId: L, applicationId: M } = v,
        P = (0, u.k)(),
        [D, N] = a.useState(!1),
        T = (0, i.bG)([C.A], () => C.A.getCurrentBalance()),
        j = (0, i.bG)([p.A], () => {
            var t;
            let e;
            return (
                (t = p.A.getPricesForSkuId(L)),
                (e = t?.[f.QK.SELF_PURCHASE]?.userPrice?.find((t) => t.currency === O.Yri.DISCORD_ORB)),
                e?.amount ?? null
            );
        });
    a.useEffect(() => {
        (null == p.A.getPricesForSkuId(L) && (0, k.N4)({ skuIds: [L] }),
            null == C.A.getCurrentBalance() && (0, I.Bf)());
    }, [L]);
    let K = a.useCallback(async () => {
            if (!D) {
                N(!0);
                try {
                    let t = [];
                    (null == A.A.get(L) && t.push((0, c.fM)(L)),
                        null == p.A.getPricesForSkuId(L) && t.push((0, k.N4)({ skuIds: [L] })),
                        t.length > 0 && (await Promise.all(t)),
                        await (0, m.B4)({
                            skuId: L,
                            applicationId: M,
                            contextKey: P,
                            analyticsLocations: B,
                            onComplete: () => {
                                ((0, S.ap)(e, { forceFetch: !0 }),
                                    (function (t) {
                                        let { contextKey: e, ...a } = t,
                                            r = e ?? (0, h.lx)();
                                        (0, h.mM)(
                                            async () => {
                                                let { SocialLayerStorefrontCouponPurchaseCompleteModal: t } = await n
                                                    .e(108770)
                                                    .then(n.bind(n, 783481));
                                                return function (e) {
                                                    return (0, l.jsx)(t, { ...e, ...a });
                                                };
                                            },
                                            {
                                                modalKey: x,
                                                contextKey: r,
                                                stackingBehavior: "replaceAll",
                                                onCloseRequest: () => (0, h.Oo)(x, r),
                                                onCloseCallback: () => {
                                                    g.default.track(O.HAw.SLAYER_STOREFRONT_MODAL_CLOSED, {
                                                        type: y.nI,
                                                        application_id: a.applicationId,
                                                        sku_id: a.skuId,
                                                        location_stack: a.analyticsLocations,
                                                    });
                                                },
                                            },
                                        );
                                    })({
                                        applicationId: e,
                                        skuId: L,
                                        discountPercent: w,
                                        surface: F,
                                        analyticsLocations: B,
                                        contextKey: P,
                                    }));
                            },
                        }));
                } finally {
                    N(!1);
                }
            }
        }, [B, e, M, w, D, P, L, F]),
        G = "pdp" === F ? "overlay-primary" : "expressive";
    return null != T && null != j && T < j
        ? (0, l.jsx)(o.$, {
              variant: G,
              size: "sm",
              icon: s.OrbsIcon,
              text: b.intl.string(b.t.SymzJC),
              onClick: () => {
                  ((0, d.m)({ fromContent: r.u.SOCIAL_LAYER_STOREFRONT }), (0, R.j)(P));
              },
          })
        : (0, l.jsx)(o.$, {
              variant: G,
              size: "sm",
              icon: s.OrbsIcon,
              text: "pdp" === F && null != j ? String(j) : b.intl.string(E.default.BxjHiu),
              "aria-label":
                  "pdp" === F && null != j ? b.intl.formatToPlainString(_.default.lTwxHh, { orbAmount: j }) : void 0,
              loading: D || ("pdp" === F && (null == j || null == T)),
              onClick: K,
          });
}
