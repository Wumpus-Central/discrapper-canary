var l = n(477900),
    i = n(582128),
    r = n(192308),
    s = n(964486),
    a = n(793574),
    o = n(688810),
    u = n(523527),
    c = n(831318),
    d = n(976860),
    h = n(129230),
    f = n(676279),
    m = n(734091),
    p = n(652215),
    g = n(682901),
    x = n(146587),
    S = n(876708),
    E = n(642313);
n.d(
    t,
    {},
    {
        default: function (e) {
            let {
                    onClose: t,
                    analyticsLocations: n,
                    showBetaBadge: r = !1,
                    upsellType: A = g.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED,
                    location: y,
                    checkoutAnalyticsSection: C,
                    soundId: I,
                    ...b
                } = e,
                N = (0, f.TM)() ? S.A : E.A,
                { analyticsLocations: v } = (0, o.Ay)(n, a.A.PREMIUM_UPSELL),
                T = (0, m.o)(A, C);
            (0, s.Ay)(() => {
                (0, m.A)({ upsellType: A, location: y, analyticsLocations: v, soundId: I });
            });
            let k = (0, i.useCallback)(() => {
                (h.default.track(p.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: T ?? p.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                    location_object: p.ZSU.NAVIGATION_LINK,
                }),
                    (0, u.A)(),
                    t(),
                    (0, d.pX)(p.BVt.APPLICATION_STORE));
            }, [t, T]);
            return (0, l.jsx)(o.f5, {
                value: null != T ? n : v,
                children: (0, l.jsx)(c.A, {
                    title: x.intl.string(x.t.jGDYF0),
                    subtitle: x.intl.string(x.t["grL/hg"]),
                    graphic: { type: "video", src: N, loop: !0, loopAt: 5 },
                    badgeType: r ? "beta" : null,
                    badgeVariant: r ? "primary" : void 0,
                    premiumModalAnalyticsLocation: null != T ? { section: T, object: p.ZSU.BUTTON_CTA } : void 0,
                    secondaryCTA: x.intl.string(x.t.ZnqyZ2),
                    onSecondaryClick: k,
                    onClose: t,
                    ...b,
                }),
            });
        },
        p: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            (0, r.mM)(async () => {
                let { default: i } = await Promise.resolve().then(n.bind(n, 368309));
                return (n) => (0, l.jsx)(i, { ...n, ...t, analyticsLocations: e });
            });
        },
    },
);
