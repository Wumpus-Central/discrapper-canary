var n = e(477900),
    r = e(582128),
    a = e(284009),
    s = e.n(a),
    l = e(855986),
    o = e(404938),
    u = e(834730),
    c = e(793574),
    d = e(688810),
    p = e(778705),
    m = e(287809),
    I = e(129230),
    T = e(122328),
    _ = e(682901),
    f = e(652215),
    A = e(146587);
e.d(
    i,
    {},
    {
        default: function (t) {
            let { daysLeft: i, onClose: e, transitionState: a } = t,
                { analyticsLocations: C } = (0, d.Ay)(c.A.GIFT_NITRO_EXPIRATION_WINBACK_MODAL),
                b = (0, l.bG)([m.default], () => {
                    let t = m.default.getCurrentUser();
                    return (s()(null != t, "GiftExpirationWhatYouLoseModal: currentUser cannot be undefined"), t);
                });
            r.useEffect(() => {
                I.default.track(f.HAw.OPEN_MODAL, { type: "Gift Nitro Expiration Winback" });
            }, []);
            let h = r.useCallback(() => {
                (e(),
                    (0, p.A)({
                        subscriptionTier: _.pe.TIER_2,
                        analyticsLocations: C,
                        analyticsLocation: f.ThZ.GIFT_NITRO_EXPIRATION_WINBACK_MODAL,
                    }));
            }, [e, C]);
            return (0, n.jsx)(o.a, {
                title: A.intl.formatToPlainString(A.t.WjvJ4R, { daysLeft: i }),
                subtitle: A.intl.format(A.t.JCzxmU, {}),
                size: "md",
                onClose: e,
                preview: (0, n.jsx)(u.E, { variant: "body-sm/normal", children: A.intl.string(A.t.j5nCPU) }),
                actions: [
                    { text: A.intl.string(A.t.WAI6xu), variant: "secondary", onClick: e },
                    { text: A.intl.string(A.t.YScQSF), variant: "primary", onClick: h },
                ],
                transitionState: a,
                children: (0, n.jsx)(T.l, {
                    currentUser: b,
                    premiumType: _.PremiumTypes.TIER_2,
                    onClose: e,
                    isDowngrade: !1,
                    isPremiumRebrand: !0,
                }),
            });
        },
    },
);
