n.d(t, { A: () => J });
var i = n(477900),
    r = n(582128),
    l = n(503698),
    c = n.n(l),
    s = n(855986),
    a = n(554146),
    o = n(939249),
    u = n(789645),
    d = n(403581),
    _ = n(192308),
    I = n(34188),
    E = n(534514),
    N = n(993077),
    S = n(315629),
    A = n(366010),
    R = n(688810),
    f = n(969935),
    m = n(915089),
    P = n(517057),
    T = n(826673),
    h = n(543862),
    x = n(465794),
    v = n(976860),
    M = n(967198),
    O = n(183555),
    D = n(38145),
    p = n(873298),
    L = n(834730),
    j = n(28863),
    k = n(263775),
    U = n(840387),
    F = n(253932),
    C = n(780964),
    g = n(766075),
    y = n(49999),
    b = n(792996),
    V = n(547522);
function W() {
    let e = (0, U.Z)(),
        t = F.KP.useSetting();
    return r.useMemo(() => (e && t !== p.KP.FRIENDS_AND_ALL_GUILDS ? [a.M.PRIVATE_PROFILE_INLINE_NOTICE] : []), [e, t]);
}
function w(e) {
    let { className: t } = e,
        n = W(),
        [r, l] = (0, k.kn)(n),
        s = F.KP.useSetting();
    if (r !== a.M.PRIVATE_PROFILE_INLINE_NOTICE) return null;
    let d = (function (e) {
        switch (e) {
            case p.KP.FRIENDS_ONLY:
                return b.t["0UBDvq"];
            case p.KP.FRIENDS_AND_SMALL_GUILDS:
                return b.t["9AvQO/"];
            case p.KP.FRIENDS_AND_ALL_GUILDS:
            default:
                return b.t.dqQ7AN;
        }
    })(s);
    return (0, i.jsxs)("div", {
        className: c()(V.kL, t),
        children: [
            (0, i.jsx)(L.E, {
                variant: "body-sm/normal",
                className: V.Qq,
                children: b.intl.format(d, {
                    privacySettingsLink: (e, t) =>
                        (0, i.jsx)(
                            j.Anchor,
                            { onClick: () => (0, g.openUserSettings)(C.X.PROFILE_PRIVACY_CATEGORY), children: e },
                            t,
                        ),
                }),
            }),
            (0, i.jsx)(o.D, {
                "aria-label": b.intl.string(b.t.WAI6xu),
                onClick: () => l(y.i.USER_DISMISS),
                className: V.b,
                children: (0, i.jsx)(u.XSmallIcon, { size: "sm", color: "currentColor" }),
            }),
        ],
    });
}
var G = n(939496),
    H = n(993401),
    Y = n(518477),
    z = n(652215),
    K = n(682901),
    Z = n(932454);
function q(e) {
    let { onClose: t } = e;
    return (0, i.jsx)(o.D, {
        "aria-label": b.intl.string(b.t.WAI6xu),
        onClick: t,
        className: Z.Sc,
        children: (0, i.jsx)(u.XSmallIcon, { size: "xs", className: Z.Nk, color: "currentColor" }),
    });
}
function X(e) {
    let { isPremiumUser: t, onInteraction: n } = e,
        { analyticsLocations: r, newestAnalyticsLocation: l } = (0, R.Ay)(),
        { trackUserProfileAction: c } = (0, O.NJ)();
    return (0, i.jsxs)("div", {
        className: Z.JO,
        children: [
            (0, i.jsx)("div", {
                className: Z.xB,
                children: t
                    ? (0, i.jsx)(H.FD, {
                          action: Y.pt.VIEW_PREMIUM_PERKS,
                          fullWidth: !0,
                          size: "sm",
                          variant: "secondary",
                          icon: d.NitroWheelIcon,
                          text: b.intl.string(b.t["0Q61kF"]),
                          onClick: () => {
                              ((0, _.s7)(), (0, v.pX)(z.BVt.APPLICATION_STORE), (0, D.M)(), n?.());
                          },
                      })
                    : (0, i.jsx)(x.A, {
                          onClick: () => {
                              (c({ action: Y.pt.GET_PREMIUM }), n?.());
                          },
                          buttonTextOverride: b.intl.string(b.t.x6rkDp),
                          subscriptionTier: K.pe.TIER_2,
                          premiumModalAnalyticsLocation: { section: z.JJy.USER_PROFILE },
                          size: "sm",
                          variantOverride: "secondary",
                          fullWidth: !0,
                      }),
            }),
            (0, i.jsx)("div", {
                className: Z.xB,
                children: (0, i.jsx)(H.FD, {
                    action: Y.pt.VISIT_SHOP,
                    fullWidth: !0,
                    icon: I.ShopIcon,
                    text: b.intl.string(b.t.b2d0N0),
                    size: "sm",
                    variant: "secondary",
                    onClick: () => {
                        ((0, f.Cz)({ analyticsLocations: r, analyticsSource: l }), n?.());
                    },
                }),
            }),
        ],
    });
}
let J = r.memo(function (e) {
    let { isPremiumUser: t, onInteraction: n, className: l } = e,
        c = (function () {
            let e = W(),
                [t] = (0, k.kn)(e);
            return t === a.M.PRIVATE_PROFILE_INLINE_NOTICE;
        })(),
        o = (0, T.HX)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
        u = (0, s.bG)([M.A], () => M.A.getGuildId());
    return (r.useEffect(() => {
        if (!o && !c)
            return (
                (0, h.Vh)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
                () => {
                    (0, P.pd)({ content: a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS }, !1);
                }
            );
    }, [o, c]),
    c)
        ? (0, i.jsx)(w, { className: l })
        : o
          ? null
          : (0, i.jsx)(Q, {
                isPremiumUser: t,
                onInteraction: n,
                className: l,
                onClose: () => {
                    (0, T.Dr)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS, {
                        dismissAction: y.i.USER_DISMISS,
                        guildId: u,
                        forceTrack: !0,
                    });
                },
            });
});
function Q(e) {
    let { isPremiumUser: t, onInteraction: n, className: r, onClose: l } = e,
        s = (0, m.GV)(),
        { theme: a } = (0, G.E)(),
        o = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: Z.$P,
                    children: [
                        (0, i.jsx)(E.D, { variant: "body-sm/normal", id: s, children: b.intl.string(b.t.EIYbj6) }),
                        (0, i.jsx)("div", { children: (0, i.jsx)(q, { onClose: l }) }),
                    ],
                }),
                (0, i.jsx)(X, { isPremiumUser: t, onInteraction: n }),
            ],
        });
    return (0, i.jsx)("aside", {
        className: c()(Z.Zj, r),
        "aria-labelledby": s,
        children: (0, i.jsx)(N.Z, {
            type: N.Z.Types.CUSTOM,
            className: Z.HZ,
            children: t
                ? (0, i.jsx)("div", { className: Z.Zd, children: o })
                : (0, i.jsx)(S.h, { color: "nitro-pink", className: c()(Z.Zd, (0, A.q)(a) && Z.s1), children: o }),
        }),
    });
}
