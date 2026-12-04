n.d(t, { A: () => $ });
var i = n(477900),
    s = n(582128),
    r = n(503698),
    l = n.n(r),
    c = n(855986),
    a = n(554146),
    o = n(939249),
    u = n(789645),
    d = n(403581),
    _ = n(192308),
    I = n(34188),
    E = n(534514),
    N = n(993077),
    m = n(315629),
    f = n(366010),
    S = n(688810),
    A = n(969935),
    P = n(915089),
    R = n(517057),
    h = n(826673),
    v = n(543862),
    T = n(340344),
    x = n(465794),
    O = n(976860),
    p = n(46653),
    M = n(967198),
    D = n(183555),
    L = n(38145);
let j = (0, n(945810).mj)({
    name: "2026-12-amp-up-your-profile-negative-test",
    kind: "user",
    defaultConfig: { showBanner: !0, dismissOnNavigation: !1 },
    variations: { 1: { showBanner: !1, dismissOnNavigation: !1 }, 2: { showBanner: !0, dismissOnNavigation: !0 } },
});
var U = n(873298),
    g = n(834730),
    k = n(28863),
    C = n(263775),
    F = n(840387),
    y = n(253932),
    b = n(780964),
    w = n(766075),
    V = n(49999),
    G = n(792996),
    W = n(547522);
function H() {
    let e = (0, F.Z)(),
        t = y.KP.useSetting();
    return s.useMemo(() => (e && t !== U.KP.FRIENDS_AND_ALL_GUILDS ? [a.M.PRIVATE_PROFILE_INLINE_NOTICE] : []), [e, t]);
}
function Y(e) {
    let { className: t } = e,
        n = H(),
        [s, r] = (0, C.kn)(n),
        c = y.KP.useSetting();
    if (s !== a.M.PRIVATE_PROFILE_INLINE_NOTICE) return null;
    let d = (function (e) {
        switch (e) {
            case U.KP.FRIENDS_ONLY:
                return G.t["0UBDvq"];
            case U.KP.FRIENDS_AND_SMALL_GUILDS:
                return G.t["9AvQO/"];
            case U.KP.FRIENDS_AND_ALL_GUILDS:
            default:
                return G.t.dqQ7AN;
        }
    })(c);
    return (0, i.jsxs)("div", {
        className: l()(W.kL, t),
        children: [
            (0, i.jsx)(g.E, {
                variant: "body-sm/normal",
                className: W.Qq,
                children: G.intl.format(d, {
                    privacySettingsLink: (e, t) =>
                        (0, i.jsx)(
                            k.Anchor,
                            { onClick: () => (0, w.openUserSettings)(b.X.PROFILE_PRIVACY_CATEGORY), children: e },
                            t,
                        ),
                }),
            }),
            (0, i.jsx)(o.D, {
                "aria-label": G.intl.string(G.t.WAI6xu),
                onClick: () => r(V.i.USER_DISMISS),
                className: W.b,
                children: (0, i.jsx)(u.XSmallIcon, { size: "sm", color: "currentColor" }),
            }),
        ],
    });
}
var z = n(939496),
    B = n(993401),
    K = n(518477),
    Z = n(652215),
    q = n(682901),
    X = n(932454);
function J(e) {
    let { onClose: t } = e;
    return (0, i.jsx)(o.D, {
        "aria-label": G.intl.string(G.t.WAI6xu),
        onClick: t,
        className: X.Sc,
        children: (0, i.jsx)(u.XSmallIcon, { size: "xs", className: X.Nk, color: "currentColor" }),
    });
}
function Q(e) {
    let { isPremiumUser: t, onInteraction: n } = e,
        { analyticsLocations: s, newestAnalyticsLocation: r } = (0, S.Ay)(),
        { trackUserProfileAction: l } = (0, D.NJ)();
    return (0, i.jsxs)("div", {
        className: X.JO,
        children: [
            (0, i.jsx)("div", {
                className: X.xB,
                children: t
                    ? (0, i.jsx)(B.FD, {
                          action: K.pt.VIEW_PREMIUM_PERKS,
                          fullWidth: !0,
                          size: "sm",
                          variant: "secondary",
                          icon: d.NitroWheelIcon,
                          text: G.intl.string(G.t["0Q61kF"]),
                          onClick: () => {
                              ((0, _.s7)(), (0, O.pX)(Z.BVt.APPLICATION_STORE), (0, L.M)(), n?.());
                          },
                      })
                    : (0, i.jsx)(x.A, {
                          onClick: () => {
                              (l({ action: K.pt.GET_PREMIUM }), n?.());
                          },
                          buttonTextOverride: G.intl.string(G.t.x6rkDp),
                          subscriptionTier: q.pe.TIER_2,
                          premiumModalAnalyticsLocation: { section: Z.JJy.USER_PROFILE },
                          size: "sm",
                          variantOverride: "secondary",
                          fullWidth: !0,
                      }),
            }),
            (0, i.jsx)("div", {
                className: X.xB,
                children: (0, i.jsx)(B.FD, {
                    action: K.pt.VISIT_SHOP,
                    fullWidth: !0,
                    icon: I.ShopIcon,
                    text: G.intl.string(G.t.b2d0N0),
                    size: "sm",
                    variant: "secondary",
                    onClick: () => {
                        ((0, A.Cz)({ analyticsLocations: s, analyticsSource: r }), n?.());
                    },
                }),
            }),
        ],
    });
}
let $ = s.memo(function (e) {
    let { isPremiumUser: t, onInteraction: n, className: s } = e,
        r = (function () {
            let e = H(),
                [t] = (0, C.kn)(e);
            return t === a.M.PRIVATE_PROFILE_INLINE_NOTICE;
        })(),
        l = (0, h.HX)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS);
    return r
        ? (0, i.jsx)(Y, { className: s })
        : l
          ? null
          : (0, i.jsx)(ee, { isPremiumUser: t, onInteraction: n, className: s });
});
function ee(e) {
    let { isPremiumUser: t, onInteraction: n, className: r } = e,
        { showBanner: l } = j.useConfig({ location: "UserProfileDismissibleUpsells" }),
        o = (0, c.bG)([T.A, p.default], () => T.A.hasLoaded(p.default.getId())) && l,
        u = (0, c.bG)([M.A], () => M.A.getGuildId());
    return (s.useEffect(() => {
        if (o)
            return (
                (0, v.Vh)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
                () => {
                    (0, R.pd)({ content: a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS }, !1);
                }
            );
    }, [o]),
    o)
        ? (0, i.jsx)(et, {
              isPremiumUser: t,
              onInteraction: n,
              className: r,
              onClose: () => {
                  (0, h.Dr)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS, {
                      dismissAction: V.i.USER_DISMISS,
                      guildId: u,
                      forceTrack: !0,
                  });
              },
          })
        : null;
}
function et(e) {
    let { isPremiumUser: t, onInteraction: n, className: s, onClose: r } = e,
        c = (0, P.GV)(),
        { theme: a } = (0, z.E)(),
        o = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: X.$P,
                    children: [
                        (0, i.jsx)(E.D, { variant: "body-sm/normal", id: c, children: G.intl.string(G.t.EIYbj6) }),
                        (0, i.jsx)("div", { children: (0, i.jsx)(J, { onClose: r }) }),
                    ],
                }),
                (0, i.jsx)(Q, { isPremiumUser: t, onInteraction: n }),
            ],
        });
    return (0, i.jsx)("aside", {
        className: l()(X.Zj, s),
        "aria-labelledby": c,
        children: (0, i.jsx)(N.Z, {
            type: N.Z.Types.CUSTOM,
            className: X.HZ,
            children: t
                ? (0, i.jsx)("div", { className: X.Zd, children: o })
                : (0, i.jsx)(m.h, { color: "nitro-pink", className: l()(X.Zd, (0, f.q)(a) && X.s1), children: o }),
        }),
    });
}
