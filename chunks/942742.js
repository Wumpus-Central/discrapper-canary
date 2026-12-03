a.d(t, { A: () => M });
var l = a(477900),
    i = a(582128),
    n = a(503698),
    r = a.n(n),
    s = a(540185),
    c = a(173936),
    d = a(245604),
    o = a(805251),
    u = a(939249),
    p = a(834730),
    A = a(793574),
    E = a(688810),
    f = a(660298),
    I = a(587895),
    m = a(429913),
    g = a(403362);
let _ = {
    LEAGUE_OF_LEGENDS: "1402418696126992445",
    VALORANT: "700136079562375258",
    PEAK: "1384276457596911676",
    REPO: "1344368447928401961",
    BALDURS_GATE_3: "1137125502985961543",
    MARVEL_RIVALS: "1314395942253756416",
    WORLD_OF_WARCRAFT: "356875762940379136",
    RUST: "1402418594532298837",
    BATTLEFIELD_6: "1402692356343599254",
    SILKSONG: "1413176957381771337",
};
Object.values(_);
var L = a(229231),
    R = a(792996);
let h = {
    [s.x.FAVORITE_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: _.LEAGUE_OF_LEGENDS }),
        getAriaLabel: () => R.intl.string(R.t.xJtdIm),
    },
    [s.x.CURRENT_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: _.VALORANT }),
        getAriaLabel: () => R.intl.string(R.t.Ae8tRi),
    },
    [s.x.PLAYED_GAMES]: {
        placeholder: () => ({ variant: "grid", applicationIds: [_.PEAK, _.BATTLEFIELD_6, _.REPO, _.BALDURS_GATE_3] }),
        getAriaLabel: () => R.intl.string(R.t["pBR+4j"]),
    },
    [s.x.WANT_TO_PLAY_GAMES]: {
        placeholder: () => ({
            variant: "grid",
            applicationIds: [_.MARVEL_RIVALS, _.WORLD_OF_WARCRAFT, _.RUST, _.SILKSONG],
        }),
        getAriaLabel: () => R.intl.string(R.t.NtoBi1),
    },
    [s.x.APPLICATION]: {
        placeholder: (e) => ({ variant: "application-widget", applicationId: e.applicationId }),
        getAriaLabel: (e) =>
            R.intl.formatToPlainString(R.t.KfGahB, {
                applicationName: I.A.getApplication(e.applicationId)?.name ?? "",
            }),
    },
    [s.x.CLIPS_GALLERY]: {
        placeholder: () => ({ variant: "clips-gallery" }),
        getAriaLabel: () => R.intl.string(R.t["7AVpta"]),
    },
};
function T(e) {
    return h[e.type].placeholder(e);
}
var N = a(735321);
let x = (0, a(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var C = a(384377),
    P = a(492280),
    S = a(886100),
    D = a(598748),
    G = a(855986),
    O = a(141628),
    v = a(531913),
    y = a(287809),
    j = a(183555),
    b = a(378145);
function F(e) {
    let t = (0, G.bG)([y.default], () => y.default.getCurrentUser());
    return null == t ? null : (0, l.jsx)(W, { ...e, userId: t.id });
}
function W(e) {
    let { applicationId: t, size: a = "default", userId: i } = e,
        n = (0, v.A)(i, t),
        r = n.surfaceConfigs[D.m.ADD_WIDGET_PREVIEW];
    return null == r
        ? null
        : (0, l.jsx)("div", {
              className: b.kL,
              children: (0, l.jsx)(S.kH, {
                  ...n,
                  surface: D.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === a },
              }),
          });
}
function w(e) {
    let { applicationId: t, size: a = "default" } = e,
        { trackUserProfileAction: n } = (0, j.NJ)(),
        r = (0, m.h)(t),
        { hasAlreadyLinked: s, canStartAuthorization: c, startAuthorization: d, fetched: o } = (0, f.RD)(r),
        { analyticsLocations: u } = (0, E.Ay)(A.A.USER_PROFILE_APPLICATION_WIDGET),
        I = i.useCallback(() => {
            c &&
                (n({ action: "PRESS_APPLICATION_WIDGET_PLACEHOLDER_CONNECT", applicationId: t }),
                d({ analyticsLocations: u }));
        }, [c, n, t, d, u]);
    return "default" !== a || null == r
        ? null
        : (0, l.jsxs)("div", {
              className: b.qr,
              children: [
                  (0, l.jsx)(O.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: o
                          ? s
                              ? R.intl.format(R.t.wiyuG9, { applicationName: r.name })
                              : c
                                ? R.intl.format(R.t.RNWFOQ, { onConnect: I })
                                : R.intl.string(R.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: b.bg }),
                  }),
              ],
          });
}
a(600253);
var U = a(307897);
function k(e) {
    let { className: t, size: a } = e;
    return (0, l.jsx)("div", {
        className: r()(U.kL, t),
        "aria-hidden": !0,
        children: (0, l.jsxs)("div", {
            className: U.CX,
            children: [
                (0, l.jsx)("div", { className: r()(U.$Q, { [U.EX]: "small" === a }) }),
                (0, l.jsx)("div", {
                    className: U._A,
                    children: Array.from({ length: 4 }, (e, t) =>
                        (0, l.jsx)("div", { className: r()(U.Tc, { [U.EX]: "small" === a }) }, t),
                    ),
                }),
            ],
        }),
    });
}
var B = a(518477),
    V = a(866680);
let H = { [s.x.APPLICATION]: { icon: (e) => I.A.getApplication(e.applicationId)?.getIconURL(16) } };
function M(e) {
    let t,
        {
            widget: a,
            onAddWidget: n,
            listItemProps: I,
            size: _ = "default",
            compact: S = !1,
            loading: D = !1,
            trackUserProfileEditAction: G,
            isHighlighted: O = !1,
            onSelect: v,
        } = e,
        { icon: y } = H[a.type] ?? {},
        j = "small" === _,
        b = a.type === s.x.APPLICATION,
        W = b ? a.applicationId : void 0,
        U = (0, m.h)(W),
        { hasAlreadyLinked: M, canStartAuthorization: J, startAuthorization: K } = (0, f.RD)(U),
        X = null == v && b && !M && J,
        { analyticsLocations: q } = (0, E.Ay)(A.A.USER_PROFILE_APPLICATION_WIDGET),
        z = i.useCallback(() => {
            if (!D) {
                if (null != v) return void v();
                (0, N.Y5)(a) &&
                    (G({ action: "WIDGET_ADDED", ...a.getProfileEditAnalyticsOptions() }),
                    (0, C.XA)(B.jM.WIDGET_ADDED),
                    n?.(),
                    X &&
                        !x.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        K({ analyticsLocations: q }));
            }
        }, [D, v, X, a, G, n, K, q]),
        Q = y?.(a),
        Y =
            null == Q
                ? null
                : "string" == typeof Q
                  ? (0, l.jsx)("img", { src: Q, alt: "", width: 16, height: 16, className: V.Kk })
                  : Q,
        $ = S && b,
        Z = X ? c.LinkIcon : d.CirclePlusIcon,
        ee = !b,
        et = O ? (0, l.jsx)(o.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()(V.LG, S && V.oE),
        children: [
            (0, l.jsxs)(u.D, {
                className: r()(V.PH, j && V.PG, D && V.Lq),
                ...I,
                onClick: z,
                "aria-label":
                    X && null != U
                        ? R.intl.formatToPlainString(R.t.ATS0FK, { applicationName: U.name })
                        : h[a.type].getAriaLabel(a),
                "aria-busy": D,
                children: [
                    (function () {
                        let e = T(a);
                        switch (e.variant) {
                            case "details":
                                return (0, l.jsx)(P.E, {
                                    className: V.l4,
                                    gridClassName: V.Qs,
                                    gameId: e.applicationId,
                                });
                            case "grid":
                                return (0, l.jsx)(P.l, {
                                    className: V.l4,
                                    gridClassName: V.Qs,
                                    gameIds: e.applicationIds,
                                });
                            case "application-widget":
                                return (0, l.jsx)(F, { applicationId: e.applicationId, size: _ });
                            case "clips-gallery":
                                return (0, l.jsx)(k, { className: V.l4, size: _ });
                            default:
                                return (0, g.xb)(e);
                        }
                    })(),
                    ee && null != et && (0, l.jsx)("div", { className: V.X4, children: et }),
                    (0, l.jsxs)("div", {
                        className: V.Lw,
                        children: [
                            (0, l.jsx)(Z, { size: "md", color: "currentColor", className: V.c9 }),
                            (0, l.jsxs)("div", {
                                className: V.DD,
                                children: [
                                    !$ && Y,
                                    (0, l.jsx)(p.E, {
                                        variant: $ ? "body-sm/semibold" : "body-md/medium",
                                        color: S ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: t } = h[e.type];
                                            return null != t ? t(e) : L.Ok[e.type](e);
                                        })(a),
                                    }),
                                    $ && Y,
                                    O && !ee && (0, l.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            "application-widget" === (t = T(a)).variant
                ? (0, l.jsx)(w, { applicationId: t.applicationId, size: _ })
                : null,
        ],
    });
}
