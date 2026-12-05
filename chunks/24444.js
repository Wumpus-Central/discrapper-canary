n.d(t, { A: () => ee });
var i = n(477900),
    r = n(582128),
    s = n(503698),
    l = n.n(s),
    c = n(855986),
    a = n(554146),
    o = n(939249),
    u = n(789645),
    d = n(403581),
    _ = n(192308),
    I = n(34188),
    E = n(534514),
    f = n(993077),
    N = n(315629),
    S = n(366010),
    m = n(688810),
    R = n(969935),
    A = n(915089),
    P = n(199773),
    T = n(517057),
    v = n(826673),
    h = n(543862),
    O = n(340344),
    M = n(465794),
    x = n(976860),
    D = n(46653),
    p = n(967198),
    L = n(183555),
    U = n(38145);
let j = (0, n(945810).mj)({
    name: "2026-12-amp-up-your-profile-negative-test",
    kind: "user",
    defaultConfig: { dismissOnNavigation: !1 },
    variations: { 2: { dismissOnNavigation: !0 } },
});
var k = n(873298),
    g = n(834730),
    F = n(28863),
    C = n(263775),
    y = n(840387),
    b = n(253932),
    V = n(780964),
    G = n(766075),
    H = n(49999),
    W = n(792996),
    Y = n(547522);
function w() {
    let e = (0, y.Z)(),
        t = b.KP.useSetting();
    return r.useMemo(() => (e && t !== k.KP.FRIENDS_AND_ALL_GUILDS ? [a.M.PRIVATE_PROFILE_INLINE_NOTICE] : []), [e, t]);
}
function q(e) {
    let { className: t } = e,
        n = w(),
        [r, s] = (0, C.kn)(n),
        c = b.KP.useSetting();
    if (r !== a.M.PRIVATE_PROFILE_INLINE_NOTICE) return null;
    let d = (function (e) {
        switch (e) {
            case k.KP.FRIENDS_ONLY:
                return W.t["0UBDvq"];
            case k.KP.FRIENDS_AND_SMALL_GUILDS:
                return W.t["9AvQO/"];
            case k.KP.FRIENDS_AND_ALL_GUILDS:
            default:
                return W.t.dqQ7AN;
        }
    })(c);
    return (0, i.jsxs)("div", {
        className: l()(Y.kL, t),
        children: [
            (0, i.jsx)(g.E, {
                variant: "body-sm/normal",
                className: Y.Qq,
                children: W.intl.format(d, {
                    privacySettingsLink: (e, t) =>
                        (0, i.jsx)(
                            F.Anchor,
                            { onClick: () => (0, G.openUserSettings)(V.X.PROFILE_PRIVACY_CATEGORY), children: e },
                            t,
                        ),
                }),
            }),
            (0, i.jsx)(o.D, {
                "aria-label": W.intl.string(W.t.WAI6xu),
                onClick: () => s(H.i.USER_DISMISS),
                className: Y.b,
                children: (0, i.jsx)(u.XSmallIcon, { size: "sm", color: "currentColor" }),
            }),
        ],
    });
}
var z = n(939496),
    K = n(993401),
    Z = n(518477),
    X = n(652215),
    J = n(682901),
    Q = n(932454);
function B(e) {
    let { onClose: t } = e;
    return (0, i.jsx)(o.D, {
        "aria-label": W.intl.string(W.t.WAI6xu),
        onClick: t,
        className: Q.Sc,
        children: (0, i.jsx)(u.XSmallIcon, { size: "xs", className: Q.Nk, color: "currentColor" }),
    });
}
function $(e) {
    let { isPremiumUser: t, onInteraction: n } = e,
        { analyticsLocations: r, newestAnalyticsLocation: s } = (0, m.Ay)(),
        { trackUserProfileAction: l } = (0, L.NJ)();
    return (0, i.jsxs)("div", {
        className: Q.JO,
        children: [
            (0, i.jsx)("div", {
                className: Q.xB,
                children: t
                    ? (0, i.jsx)(K.FD, {
                          action: Z.pt.VIEW_PREMIUM_PERKS,
                          fullWidth: !0,
                          size: "sm",
                          variant: "secondary",
                          icon: d.NitroWheelIcon,
                          text: W.intl.string(W.t["0Q61kF"]),
                          onClick: () => {
                              ((0, _.s7)(), (0, x.pX)(X.BVt.APPLICATION_STORE), (0, U.M)(), n?.());
                          },
                      })
                    : (0, i.jsx)(M.A, {
                          onClick: () => {
                              (l({ action: Z.pt.GET_PREMIUM }), n?.());
                          },
                          buttonTextOverride: W.intl.string(W.t.x6rkDp),
                          subscriptionTier: J.pe.TIER_2,
                          premiumModalAnalyticsLocation: { section: X.JJy.USER_PROFILE },
                          size: "sm",
                          variantOverride: "secondary",
                          fullWidth: !0,
                      }),
            }),
            (0, i.jsx)("div", {
                className: Q.xB,
                children: (0, i.jsx)(K.FD, {
                    action: Z.pt.VISIT_SHOP,
                    fullWidth: !0,
                    icon: I.ShopIcon,
                    text: W.intl.string(W.t.b2d0N0),
                    size: "sm",
                    variant: "secondary",
                    onClick: () => {
                        ((0, R.Cz)({ analyticsLocations: r, analyticsSource: s }), n?.());
                    },
                }),
            }),
        ],
    });
}
let ee = r.memo(function (e) {
    let { isPremiumUser: t, onInteraction: n, className: r } = e,
        s = (function () {
            let e = w(),
                [t] = (0, C.kn)(e);
            return t === a.M.PRIVATE_PROFILE_INLINE_NOTICE;
        })(),
        l = (0, v.HX)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS);
    return s
        ? (0, i.jsx)(q, { className: r })
        : l
          ? null
          : (0, i.jsx)(et, { isPremiumUser: t, onInteraction: n, className: r });
});
function et(e) {
    let { isPremiumUser: t, onInteraction: n, className: s } = e,
        { dismissOnNavigation: l } = j.useConfig({ location: "UserProfileDismissibleUpsells" }),
        o = (0, c.bG)([O.A, D.default], () => O.A.hasLoaded(D.default.getId())),
        u = (0, c.bG)([p.A], () => p.A.getGuildId()),
        d = r.useRef(!1),
        _ = r.useRef(!1);
    function I(e) {
        ((d.current = !0),
            (0, v.Dr)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS, {
                dismissAction: e,
                guildId: u,
                forceTrack: !0,
            }));
    }
    let E = r.useEffectEvent(() => {
        o &&
            l &&
            !d.current &&
            P.A.lastDismissed?.content !== a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS &&
            I(H.i.AUTO_DISMISS);
    });
    return (r.useEffect(
        () => (
            (_.current = !0),
            () => {
                ((_.current = !1),
                    queueMicrotask(() => {
                        _.current || E();
                    }));
            }
        ),
        [],
    ),
    r.useEffect(() => {
        if (o)
            return (
                (0, h.Vh)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
                () => {
                    (0, T.pd)({ content: a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS }, !1);
                }
            );
    }, [o]),
    o)
        ? (0, i.jsx)(en, { isPremiumUser: t, onInteraction: n, className: s, onDismiss: I })
        : null;
}
function en(e) {
    let { isPremiumUser: t, onInteraction: n, className: r, onDismiss: s } = e,
        c = (0, A.GV)(),
        { theme: a } = (0, z.E)(),
        o = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: Q.$P,
                    children: [
                        (0, i.jsx)(E.D, { variant: "body-sm/normal", id: c, children: W.intl.string(W.t.EIYbj6) }),
                        (0, i.jsx)("div", { children: (0, i.jsx)(B, { onClose: () => s(H.i.USER_DISMISS) }) }),
                    ],
                }),
                (0, i.jsx)($, { isPremiumUser: t, onInteraction: n }),
            ],
        });
    return (0, i.jsx)("aside", {
        className: l()(Q.Zj, r),
        "aria-labelledby": c,
        children: (0, i.jsx)(f.Z, {
            type: f.Z.Types.CUSTOM,
            className: Q.HZ,
            children: t
                ? (0, i.jsx)("div", { className: Q.Zd, children: o })
                : (0, i.jsx)(N.h, { color: "nitro-pink", className: l()(Q.Zd, (0, S.q)(a) && Q.s1), children: o }),
        }),
    });
}
