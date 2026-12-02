n.d(t, { A: () => $ });
var i = n(477900),
    r = n(582128),
    s = n(503698),
    l = n.n(s),
    c = n(855986),
    a = n(554146),
    o = n(862482),
    u = n(939249),
    d = n(789645),
    _ = n(403581),
    I = n(192308),
    E = n(34188),
    S = n(534514),
    N = n(993077),
    R = n(315629),
    A = n(366010),
    P = n(688810),
    f = n(969935),
    m = n(915089),
    T = n(517057),
    h = n(826673),
    x = n(543862),
    v = n(725807),
    M = n(465794),
    O = n(976860),
    p = n(967198),
    L = n(183555),
    D = n(38145),
    k = n(291005),
    j = n(873298),
    U = n(834730),
    F = n(28863),
    C = n(263775),
    y = n(840387),
    g = n(253932),
    b = n(780964),
    V = n(766075),
    W = n(49999),
    w = n(792996),
    G = n(547522);
function H() {
    let e = (0, y.Z)(),
        t = g.KP.useSetting();
    return r.useMemo(() => (e && t !== j.KP.FRIENDS_AND_ALL_GUILDS ? [a.M.PRIVATE_PROFILE_INLINE_NOTICE] : []), [e, t]);
}
function Y(e) {
    let { className: t } = e,
        n = H(),
        [r, s] = (0, C.kn)(n),
        c = g.KP.useSetting();
    if (r !== a.M.PRIVATE_PROFILE_INLINE_NOTICE) return null;
    let o = (function (e) {
        switch (e) {
            case j.KP.FRIENDS_ONLY:
                return w.t["0UBDvq"];
            case j.KP.FRIENDS_AND_SMALL_GUILDS:
                return w.t["9AvQO/"];
            case j.KP.FRIENDS_AND_ALL_GUILDS:
            default:
                return w.t.dqQ7AN;
        }
    })(c);
    return (0, i.jsxs)("div", {
        className: l()(G.kL, t),
        children: [
            (0, i.jsx)(U.E, {
                variant: "body-sm/normal",
                className: G.Qq,
                children: w.intl.format(o, {
                    privacySettingsLink: (e, t) =>
                        (0, i.jsx)(
                            F.Anchor,
                            { onClick: () => (0, V.openUserSettings)(b.X.PROFILE_PRIVACY_CATEGORY), children: e },
                            t,
                        ),
                }),
            }),
            (0, i.jsx)(u.D, {
                "aria-label": w.intl.string(w.t.WAI6xu),
                onClick: () => s(W.i.USER_DISMISS),
                className: G.b,
                children: (0, i.jsx)(d.XSmallIcon, { size: "sm", color: "currentColor" }),
            }),
        ],
    });
}
var z = n(939496),
    J = n(993401),
    K = n(518477),
    Z = n(652215),
    q = n(682901),
    X = n(932454);
function Q(e) {
    let { onClose: t } = e;
    return (0, i.jsx)(u.D, {
        "aria-label": w.intl.string(w.t.WAI6xu),
        onClick: t,
        className: X.Sc,
        children: (0, i.jsx)(d.XSmallIcon, { size: "xs", className: X.Nk, color: "currentColor" }),
    });
}
function B(e) {
    let { isPremiumUser: t, isRefreshEnabled: n, onInteraction: r } = e,
        { analyticsLocations: s, newestAnalyticsLocation: l } = (0, P.Ay)(),
        { trackUserProfileAction: c } = (0, L.NJ)();
    return (0, i.jsxs)("div", {
        className: X.JO,
        children: [
            (0, i.jsx)("div", {
                className: X.xB,
                children: t
                    ? (0, i.jsx)(J.FD, {
                          action: K.pt.VIEW_PREMIUM_PERKS,
                          fullWidth: !0,
                          size: "sm",
                          variant: "secondary",
                          icon: _.NitroWheelIcon,
                          text: w.intl.string(w.t["0Q61kF"]),
                          onClick: () => {
                              (n && (0, I.s7)(), (0, O.pX)(Z.BVt.APPLICATION_STORE), (0, D.M)(), r?.());
                          },
                      })
                    : n
                      ? (0, i.jsx)(M.A, {
                            onClick: () => {
                                (c({ action: K.pt.GET_PREMIUM }), r?.());
                            },
                            buttonTextOverride: w.intl.string(w.t.x6rkDp),
                            subscriptionTier: q.pe.TIER_2,
                            premiumModalAnalyticsLocation: { section: Z.JJy.USER_PROFILE },
                            size: "sm",
                            variantOverride: "secondary",
                            fullWidth: !0,
                        })
                      : (0, i.jsx)(v.A, {
                            onClick: () => {
                                (c({ action: K.pt.GET_PREMIUM }), r?.());
                            },
                            textOptions: { textOverride: w.intl.string(w.t.x6rkDp) },
                            subscriptionTier: q.pe.TIER_2,
                            premiumModalAnalyticsLocation: { section: Z.JJy.USER_PROFILE },
                            className: X.Js,
                            size: o.$n.Sizes.SMALL,
                            look: o.$n.Looks.FILLED,
                            color: o.$n.Colors.PRIMARY,
                            onlyShineOnHover: !0,
                            fullWidth: !0,
                        }),
            }),
            (0, i.jsx)("div", {
                className: X.xB,
                children: (0, i.jsx)(J.FD, {
                    action: K.pt.VISIT_SHOP,
                    fullWidth: !0,
                    icon: E.ShopIcon,
                    text: w.intl.string(w.t.b2d0N0),
                    size: "sm",
                    variant: "secondary",
                    onClick: () => {
                        ((0, f.Cz)({ analyticsLocations: s, analyticsSource: l }), r?.());
                    },
                }),
            }),
        ],
    });
}
function $(e) {
    let { isPremiumUser: t, onInteraction: n, className: s } = e,
        l = (function () {
            let e = H(),
                [t] = (0, C.kn)(e);
            return t === a.M.PRIVATE_PROFILE_INLINE_NOTICE;
        })(),
        o = (0, h.HX)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
        u = (0, c.bG)([p.A], () => p.A.getGuildId());
    return (r.useEffect(() => {
        if (!o && !l)
            return (
                (0, x.Vh)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
                () => {
                    (0, T.pd)({ content: a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS }, !1);
                }
            );
    }, [o, l]),
    l)
        ? (0, i.jsx)(Y, { className: s })
        : o
          ? null
          : (0, i.jsx)(ee, {
                isPremiumUser: t,
                onInteraction: n,
                className: s,
                onClose: () => {
                    (0, h.Dr)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS, {
                        dismissAction: W.i.USER_DISMISS,
                        guildId: u,
                        forceTrack: !0,
                    });
                },
            });
}
function ee(e) {
    let { isPremiumUser: t, onInteraction: n, className: r, onClose: s } = e,
        c = (0, k.O)("UserProfileDismissibleUpsells"),
        a = (0, m.GV)(),
        { theme: o } = (0, z.E)(),
        u = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: X.$P,
                    children: [
                        (0, i.jsx)(S.D, { variant: "body-sm/normal", id: a, children: w.intl.string(w.t.EIYbj6) }),
                        (0, i.jsx)("div", { children: (0, i.jsx)(Q, { onClose: s }) }),
                    ],
                }),
                (0, i.jsx)(B, { isPremiumUser: t, isRefreshEnabled: c, onInteraction: n }),
            ],
        });
    return (0, i.jsx)("aside", {
        className: l()(X.Zj, r),
        "aria-labelledby": a,
        children: c
            ? (0, i.jsx)(N.Z, {
                  type: N.Z.Types.CUSTOM,
                  className: X.HZ,
                  children: t
                      ? (0, i.jsx)("div", { className: X.Zd, children: u })
                      : (0, i.jsx)(R.h, {
                            color: "nitro-pink",
                            className: l()(X.Zd, (0, A.q)(o) && X.s1),
                            children: u,
                        }),
              })
            : (0, i.jsx)("div", { className: l()(X.xw, X.K1), children: u }),
    });
}
