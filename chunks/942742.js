t.d(a, { A: () => K });
var l = t(477900),
    i = t(582128),
    n = t(503698),
    r = t.n(n),
    s = t(540185),
    c = t(173936),
    d = t(245604),
    o = t(805251),
    u = t(939249),
    p = t(834730),
    A = t(793574),
    m = t(688810),
    f = t(660298),
    E = t(587895),
    g = t(429913),
    I = t(403362);
let L = {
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
Object.values(L);
var _ = t(229231),
    N = t(792996);
let x = {
    [s.x.FAVORITE_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: L.LEAGUE_OF_LEGENDS }),
        getAriaLabel: () => N.intl.string(N.t.xJtdIm),
    },
    [s.x.CURRENT_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: L.VALORANT }),
        getAriaLabel: () => N.intl.string(N.t.Ae8tRi),
    },
    [s.x.PLAYED_GAMES]: {
        placeholder: () => ({ variant: "grid", applicationIds: [L.PEAK, L.BATTLEFIELD_6, L.REPO, L.BALDURS_GATE_3] }),
        getAriaLabel: () => N.intl.string(N.t["pBR+4j"]),
    },
    [s.x.WANT_TO_PLAY_GAMES]: {
        placeholder: () => ({
            variant: "grid",
            applicationIds: [L.MARVEL_RIVALS, L.WORLD_OF_WARCRAFT, L.RUST, L.SILKSONG],
        }),
        getAriaLabel: () => N.intl.string(N.t.NtoBi1),
    },
    [s.x.APPLICATION]: {
        placeholder: (e) => ({ variant: "application-widget", applicationId: e.applicationId }),
        getAriaLabel: (e) =>
            N.intl.formatToPlainString(N.t.KfGahB, {
                applicationName: E.A.getApplication(e.applicationId)?.name ?? "",
            }),
    },
    [s.x.CLIPS_GALLERY]: {
        placeholder: () => ({ variant: "clips-gallery" }),
        getAriaLabel: () => N.intl.string(N.t["7AVpta"]),
    },
};
function h(e) {
    return x[e.type].placeholder(e);
}
var R = t(735321);
let T = (0, t(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var v = t(384377),
    P = t(492280),
    D = t(886100),
    G = t(598748),
    b = t(855986),
    j = t(141628),
    y = t(531913),
    C = t(287809),
    O = t(183555),
    S = t(378145);
function w(e) {
    let a = (0, b.bG)([C.default], () => C.default.getCurrentUser());
    return null == a ? null : (0, l.jsx)(W, { ...e, userId: a.id });
}
function W(e) {
    let { applicationId: a, size: t = "default", userId: i } = e,
        n = (0, y.A)(i, a),
        r = n.surfaceConfigs[G.m.ADD_WIDGET_PREVIEW];
    return null == r
        ? null
        : (0, l.jsx)("div", {
              className: S.kL,
              children: (0, l.jsx)(D.kH, {
                  ...n,
                  surface: G.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === t },
              }),
          });
}
function k(e) {
    let { applicationId: a, size: t = "default" } = e,
        { trackUserProfileAction: n } = (0, O.NJ)(),
        r = (0, g.h)(a),
        { hasAlreadyLinked: s, canStartAuthorization: c, startAuthorization: d, fetched: o } = (0, f.RD)(r),
        { analyticsLocations: u } = (0, m.Ay)(A.A.USER_PROFILE_APPLICATION_WIDGET),
        E = i.useCallback(() => {
            c &&
                (n({ action: "PRESS_APPLICATION_WIDGET_PLACEHOLDER_CONNECT", applicationId: a }),
                d({ analyticsLocations: u }));
        }, [c, n, a, d, u]);
    return "default" !== t || null == r
        ? null
        : (0, l.jsxs)("div", {
              className: S.qr,
              children: [
                  (0, l.jsx)(j.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: o
                          ? s
                              ? N.intl.format(N.t.wiyuG9, { applicationName: r.name })
                              : c
                                ? N.intl.format(N.t.RNWFOQ, { onConnect: E })
                                : N.intl.string(N.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: S.bg }),
                  }),
              ],
          });
}
t(600253);
var U = t(307897);
function F(e) {
    let { className: a, size: t } = e;
    return (0, l.jsx)("div", {
        className: r()(U.kL, a),
        "aria-hidden": !0,
        children: (0, l.jsxs)("div", {
            className: U.CX,
            children: [
                (0, l.jsx)("div", { className: r()(U.$Q, { [U.EX]: "small" === t }) }),
                (0, l.jsx)("div", {
                    className: U._A,
                    children: Array.from({ length: 4 }, (e, a) =>
                        (0, l.jsx)("div", { className: r()(U.Tc, { [U.EX]: "small" === t }) }, a),
                    ),
                }),
            ],
        }),
    });
}
var B = t(518477),
    V = t(866680);
let M = { [s.x.APPLICATION]: { icon: (e) => E.A.getApplication(e.applicationId)?.getIconURL(16) } };
function K(e) {
    let a,
        {
            widget: t,
            onAddWidget: n,
            listItemProps: E,
            size: L = "default",
            compact: D = !1,
            loading: G = !1,
            trackUserProfileEditAction: b,
            isHighlighted: j = !1,
            onSelect: y,
        } = e,
        { icon: C } = M[t.type] ?? {},
        O = "small" === L,
        S = t.type === s.x.APPLICATION,
        W = S ? t.applicationId : void 0,
        U = (0, g.h)(W),
        { hasAlreadyLinked: K, canStartAuthorization: H, startAuthorization: X } = (0, f.RD)(U),
        z = null == y && S && !K && H,
        { analyticsLocations: Q } = (0, m.Ay)(A.A.USER_PROFILE_APPLICATION_WIDGET),
        Y = i.useCallback(() => {
            if (!G) {
                if (null != y) return void y();
                (0, R.Y5)(t) &&
                    (b({ action: "WIDGET_ADDED", ...t.getProfileEditAnalyticsOptions() }),
                    (0, v.XA)(B.jM.WIDGET_ADDED),
                    n?.(),
                    z &&
                        !T.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        X({ analyticsLocations: Q }));
            }
        }, [G, y, z, t, b, n, X, Q]),
        q = C?.(t),
        J =
            null == q
                ? null
                : "string" == typeof q
                  ? (0, l.jsx)("img", { src: q, alt: "", width: 16, height: 16, className: V.Kk })
                  : q,
        $ = D && S,
        Z = z ? c.LinkIcon : d.CirclePlusIcon,
        ee = !S,
        ea = j ? (0, l.jsx)(o.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()(V.LG, D && V.oE),
        children: [
            (0, l.jsxs)(u.D, {
                className: r()(V.PH, O && V.PG, G && V.Lq),
                ...E,
                onClick: Y,
                "aria-label":
                    z && null != U
                        ? N.intl.formatToPlainString(N.t.ATS0FK, { applicationName: U.name })
                        : x[t.type].getAriaLabel(t),
                "aria-busy": G,
                children: [
                    (function () {
                        let e = h(t);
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
                                return (0, l.jsx)(w, { applicationId: e.applicationId, size: L });
                            case "clips-gallery":
                                return (0, l.jsx)(F, { className: V.l4, size: L });
                            default:
                                return (0, I.xb)(e);
                        }
                    })(),
                    ee && null != ea && (0, l.jsx)("div", { className: V.X4, children: ea }),
                    (0, l.jsxs)("div", {
                        className: V.Lw,
                        children: [
                            (0, l.jsx)(Z, { size: "md", color: "currentColor", className: V.c9 }),
                            (0, l.jsxs)("div", {
                                className: V.DD,
                                children: [
                                    !$ && J,
                                    (0, l.jsx)(p.E, {
                                        variant: $ ? "body-sm/semibold" : "body-md/medium",
                                        color: D ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: a } = x[e.type];
                                            return null != a ? a(e) : _.Ok[e.type](e);
                                        })(t),
                                    }),
                                    $ && J,
                                    j && !ee && (0, l.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            "application-widget" === (a = h(t)).variant
                ? (0, l.jsx)(k, { applicationId: a.applicationId, size: L })
                : null,
        ],
    });
}
