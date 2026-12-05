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
    N = n(993077),
    f = n(315629),
    S = n(366010),
    m = n(688810),
    R = n(969935),
    A = n(915089),
    P = n(199773),
    T = n(517057),
    h = n(826673),
    v = n(543862),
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
    defaultConfig: { showBanner: !0, dismissOnNavigation: !1 },
    variations: { 1: { showBanner: !1, dismissOnNavigation: !1 }, 2: { showBanner: !0, dismissOnNavigation: !0 } },
});
var k = n(873298),
    g = n(834730),
    F = n(28863),
    C = n(263775),
    y = n(840387),
    b = n(253932),
    w = n(780964),
    V = n(766075),
    G = n(49999),
    H = n(792996),
    W = n(547522);
function Y() {
    let e = (0, y.Z)(),
        t = b.KP.useSetting();
    return r.useMemo(() => (e && t !== k.KP.FRIENDS_AND_ALL_GUILDS ? [a.M.PRIVATE_PROFILE_INLINE_NOTICE] : []), [e, t]);
}
function q(e) {
    let { className: t } = e,
        n = Y(),
        [r, s] = (0, C.kn)(n),
        c = b.KP.useSetting();
    if (r !== a.M.PRIVATE_PROFILE_INLINE_NOTICE) return null;
    let d = (function (e) {
        switch (e) {
            case k.KP.FRIENDS_ONLY:
                return H.t["0UBDvq"];
            case k.KP.FRIENDS_AND_SMALL_GUILDS:
                return H.t["9AvQO/"];
            case k.KP.FRIENDS_AND_ALL_GUILDS:
            default:
                return H.t.dqQ7AN;
        }
    })(c);
    return (0, i.jsxs)("div", {
        className: l()(W.kL, t),
        children: [
            (0, i.jsx)(g.E, {
                variant: "body-sm/normal",
                className: W.Qq,
                children: H.intl.format(d, {
                    privacySettingsLink: (e, t) =>
                        (0, i.jsx)(
                            F.Anchor,
                            { onClick: () => (0, V.openUserSettings)(w.X.PROFILE_PRIVACY_CATEGORY), children: e },
                            t,
                        ),
                }),
            }),
            (0, i.jsx)(o.D, {
                "aria-label": H.intl.string(H.t.WAI6xu),
                onClick: () => s(G.i.USER_DISMISS),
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
    X = n(682901),
    J = n(932454);
function Q(e) {
    let { onClose: t } = e;
    return (0, i.jsx)(o.D, {
        "aria-label": H.intl.string(H.t.WAI6xu),
        onClick: t,
        className: J.Sc,
        children: (0, i.jsx)(u.XSmallIcon, { size: "xs", className: J.Nk, color: "currentColor" }),
    });
}
function $(e) {
    let { isPremiumUser: t, onInteraction: n } = e,
        { analyticsLocations: r, newestAnalyticsLocation: s } = (0, m.Ay)(),
        { trackUserProfileAction: l } = (0, L.NJ)();
    return (0, i.jsxs)("div", {
        className: J.JO,
        children: [
            (0, i.jsx)("div", {
                className: J.xB,
                children: t
                    ? (0, i.jsx)(B.FD, {
                          action: K.pt.VIEW_PREMIUM_PERKS,
                          fullWidth: !0,
                          size: "sm",
                          variant: "secondary",
                          icon: d.NitroWheelIcon,
                          text: H.intl.string(H.t["0Q61kF"]),
                          onClick: () => {
                              ((0, _.s7)(), (0, x.pX)(Z.BVt.APPLICATION_STORE), (0, U.M)(), n?.());
                          },
                      })
                    : (0, i.jsx)(M.A, {
                          onClick: () => {
                              (l({ action: K.pt.GET_PREMIUM }), n?.());
                          },
                          buttonTextOverride: H.intl.string(H.t.x6rkDp),
                          subscriptionTier: X.pe.TIER_2,
                          premiumModalAnalyticsLocation: { section: Z.JJy.USER_PROFILE },
                          size: "sm",
                          variantOverride: "secondary",
                          fullWidth: !0,
                      }),
            }),
            (0, i.jsx)("div", {
                className: J.xB,
                children: (0, i.jsx)(B.FD, {
                    action: K.pt.VISIT_SHOP,
                    fullWidth: !0,
                    icon: I.ShopIcon,
                    text: H.intl.string(H.t.b2d0N0),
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
            let e = Y(),
                [t] = (0, C.kn)(e);
            return t === a.M.PRIVATE_PROFILE_INLINE_NOTICE;
        })(),
        l = (0, h.HX)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS);
    return s
        ? (0, i.jsx)(q, { className: r })
        : l
          ? null
          : (0, i.jsx)(et, { isPremiumUser: t, onInteraction: n, className: r });
});
function et(e) {
    let { isPremiumUser: t, onInteraction: n, className: s } = e,
        { showBanner: l, dismissOnNavigation: o } = j.useConfig({ location: "UserProfileDismissibleUpsells" }),
        u = (0, c.bG)([O.A, D.default], () => O.A.hasLoaded(D.default.getId())) && l,
        d = (0, c.bG)([p.A], () => p.A.getGuildId()),
        _ = r.useRef(!1),
        I = r.useRef(!1);
    function E(e) {
        ((_.current = !0),
            (0, h.Dr)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS, {
                dismissAction: e,
                guildId: d,
                forceTrack: !0,
            }));
    }
    let N = r.useEffectEvent(() => {
        u &&
            o &&
            !_.current &&
            P.A.lastDismissed?.content !== a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS &&
            E(G.i.AUTO_DISMISS);
    });
    return (r.useEffect(
        () => (
            (I.current = !0),
            () => {
                ((I.current = !1),
                    queueMicrotask(() => {
                        I.current || N();
                    }));
            }
        ),
        [],
    ),
    r.useEffect(() => {
        if (u)
            return (
                (0, v.Vh)(a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS),
                () => {
                    (0, T.pd)({ content: a.M.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS }, !1);
                }
            );
    }, [u]),
    u)
        ? (0, i.jsx)(en, { isPremiumUser: t, onInteraction: n, className: s, onDismiss: E })
        : null;
}
function en(e) {
    let { isPremiumUser: t, onInteraction: n, className: r, onDismiss: s } = e,
        c = (0, A.GV)(),
        { theme: a } = (0, z.E)(),
        o = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: J.$P,
                    children: [
                        (0, i.jsx)(E.D, { variant: "body-sm/normal", id: c, children: H.intl.string(H.t.EIYbj6) }),
                        (0, i.jsx)("div", { children: (0, i.jsx)(Q, { onClose: () => s(G.i.USER_DISMISS) }) }),
                    ],
                }),
                (0, i.jsx)($, { isPremiumUser: t, onInteraction: n }),
            ],
        });
    return (0, i.jsx)("aside", {
        className: l()(J.Zj, r),
        "aria-labelledby": c,
        children: (0, i.jsx)(N.Z, {
            type: N.Z.Types.CUSTOM,
            className: J.HZ,
            children: t
                ? (0, i.jsx)("div", { className: J.Zd, children: o })
                : (0, i.jsx)(f.h, { color: "nitro-pink", className: l()(J.Zd, (0, S.q)(a) && J.s1), children: o }),
        }),
    });
}
