var l = n(477900),
    i = n(582128),
    s = n(536637),
    r = n.n(s),
    o = n(855986),
    a = n(506774),
    c = n(834730),
    u = n(403581),
    d = n(28863),
    m = n(939249),
    f = n(789645),
    g = n(669815),
    h = n(404374),
    E = n(780964),
    p = n(766075),
    I = n(166403),
    A = n(927578),
    y = n(822123),
    x = n(652215),
    S = n(682901),
    C = n(146587),
    _ = n(506150);
let j = "premiumRetentionEmojiPickerNotice",
    N = a.w.get(j);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { closePopout: t, channel: n } = e,
                [s, v] = i.useState(!1),
                { subscription: b, hasFetchedSubscriptions: R } = (0, o.cf)([I.A], () => ({
                    subscription: I.A.getPremiumSubscription(),
                    hasFetchedSubscriptions: I.A.hasFetchedSubscriptions(),
                }));
            if (
                (i.useEffect(() => {
                    R || (0, g.hP)();
                }, [R]),
                null == b || !(0, A.PK)(b.status) || s)
            )
                return null;
            let O = b.status === x.Dmq.PAST_DUE ? (0, A.ji)(b).expiresDate : r()(b.currentPeriodStart).add(30),
                T = `${b.id}:${O.toISOString()}`;
            if (N === T) return null;
            let k =
                A.Ay.getPremiumType(b.planId) === S.PremiumTypes.TIER_0
                    ? h.k0.PREMIUM_TIER_0
                    : A.Ay.getPremiumType(b.planId) === S.PremiumTypes.TIER_1
                      ? h.k0.PREMIUM_TIER_1
                      : h.k0.PREMIUM_TIER_2;
            return (0, l.jsxs)(c.E, {
                variant: "body-xs/medium",
                color: "text-default",
                className: _.g$,
                children: [
                    (0, l.jsx)(u.NitroWheelIcon, { size: "md", className: _.lu, color: k }),
                    (0, l.jsxs)("div", {
                        className: _.Xn,
                        children: [
                            (0, l.jsx)(c.E, {
                                variant: "body-xs/normal",
                                children: C.intl.format(C.t.bTMjiO, {
                                    planName: A.Ay.getTierDisplayNameByPlanId(b.planId),
                                    endsAt: O.toDate(),
                                }),
                            }),
                            (0, l.jsx)("div", {
                                children: (0, l.jsx)(d.Anchor, {
                                    onClick: () => {
                                        ((0, y.xf)(n), t(), (0, p.openUserSettings)(E.WebUserSettings.NITRO_PANEL));
                                    },
                                    children: C.intl.string(C.t.W3aavh),
                                }),
                            }),
                        ],
                    }),
                    (0, l.jsx)(m.D, {
                        onClick: () => {
                            (a.w.set(j, T), (N = T), v(!0));
                        },
                        children: (0, l.jsx)(f.XSmallIcon, { size: "md", color: "currentColor", className: _.YF }),
                    }),
                ],
            });
        },
    },
);
