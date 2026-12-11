a.d(t, { A: () => et });
var l = a(477900),
    i = a(582128),
    n = a(503698),
    r = a.n(n),
    s = a(540185),
    c = a(173936),
    d = a(245604),
    o = a(805251),
    u = a(939249),
    A = a(834730),
    p = a(793574),
    m = a(688810),
    f = a(660298),
    g = a(587895),
    E = a(429913),
    I = a(403362);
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
var N = a(229231),
    x = a(146587),
    _ = a(636107);
let h = {
    [s.x.FAVORITE_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: L.LEAGUE_OF_LEGENDS }),
        getAriaLabel: () => x.intl.string(x.t.xJtdIm),
    },
    [s.x.CURRENT_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: L.VALORANT }),
        getAriaLabel: () => x.intl.string(x.t.Ae8tRi),
    },
    [s.x.PLAYED_GAMES]: {
        placeholder: () => ({ variant: "grid", applicationIds: [L.PEAK, L.BATTLEFIELD_6, L.REPO, L.BALDURS_GATE_3] }),
        getAriaLabel: () => x.intl.string(x.t["pBR+4j"]),
    },
    [s.x.WANT_TO_PLAY_GAMES]: {
        placeholder: () => ({
            variant: "grid",
            applicationIds: [L.MARVEL_RIVALS, L.WORLD_OF_WARCRAFT, L.RUST, L.SILKSONG],
        }),
        getAriaLabel: () => x.intl.string(x.t.NtoBi1),
    },
    [s.x.APPLICATION]: {
        placeholder: (e) => ({ variant: "application-widget", applicationId: e.applicationId }),
        getAriaLabel: (e) =>
            x.intl.formatToPlainString(x.t.KfGahB, {
                applicationName: g.A.getApplication(e.applicationId)?.name ?? "",
            }),
    },
    [s.x.CLIPS_GALLERY]: {
        placeholder: () => ({ variant: "clips-gallery" }),
        getAriaLabel: () => x.intl.string(_.default["7AVpta"]),
    },
};
function b(e) {
    return h[e.type].placeholder(e);
}
var v = a(735321);
let R = (0, a(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var y = a(384377),
    P = a(492280),
    T = a(886100),
    j = a(598748),
    C = a(855986),
    G = a(141628),
    S = a(531913),
    D = a(287809),
    O = a(183555),
    w = a(378145);
function k(e) {
    let t = (0, C.bG)([D.default], () => D.default.getCurrentUser());
    return null == t ? null : (0, l.jsx)(U, { ...e, userId: t.id });
}
function U(e) {
    let { applicationId: t, size: a = "default", userId: i } = e,
        n = (0, S.A)(i, t),
        r = n.surfaceConfigs[j.m.ADD_WIDGET_PREVIEW];
    return null == r
        ? null
        : (0, l.jsx)("div", {
              className: w.kL,
              children: (0, l.jsx)(T.kH, {
                  ...n,
                  surface: j.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === a },
              }),
          });
}
function W(e) {
    let { applicationId: t, size: a = "default" } = e,
        { trackUserProfileAction: n } = (0, O.NJ)(),
        r = (0, E.h)(t),
        { hasAlreadyLinked: s, canStartAuthorization: c, startAuthorization: d, fetched: o } = (0, f.RD)(r),
        { analyticsLocations: u } = (0, m.Ay)(p.A.USER_PROFILE_APPLICATION_WIDGET),
        g = i.useCallback(() => {
            c &&
                (n({ action: "PRESS_APPLICATION_WIDGET_PLACEHOLDER_CONNECT", applicationId: t }),
                d({ analyticsLocations: u }));
        }, [c, n, t, d, u]);
    return "default" !== a || null == r
        ? null
        : (0, l.jsxs)("div", {
              className: w.qr,
              children: [
                  (0, l.jsx)(G.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: o
                          ? s
                              ? x.intl.format(x.t.wiyuG9, { applicationName: r.name })
                              : c
                                ? x.intl.format(x.t.RNWFOQ, { onConnect: g })
                                : x.intl.string(x.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: w.bg }),
                  }),
              ],
          });
}
var F = a(176781),
    B = a(734066),
    V = a(419490),
    M = a(311043),
    K = a(202163),
    z = a(780964),
    H = a(766075),
    q = a(288366),
    Q = a(307897);
function X(e) {
    let { className: t, gridClassName: a } = e,
        i = (0, C.bG)([V.Ay, M.A], () => {
            let e = -1 / 0,
                t = null,
                { showPovClipsInGallery: a } = V.Ay.getSettings();
            for (let l of Object.values(V.Ay.getClips())) {
                if ("" === l.thumbnail || l.createdAt <= e) continue;
                let i = null != l.applicationId ? (M.A.getGame(l.applicationId) ?? null) : null;
                (0, q.A)(l, i, a) && ((e = l.createdAt), (t = l.thumbnail));
            }
            return t;
        }),
        { gameRecord: n } = (0, K.Ay)(null == i ? L.VALORANT : void 0),
        s = i ?? n?.getScreenshotURL(2, 1280) ?? null;
    return (0, l.jsxs)("div", {
        className: r()(Q.kL, t),
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("div", { className: Q.St, children: (0, l.jsx)(P.E, { gridClassName: a }) }),
            (0, l.jsx)("div", {
                className: Q.nZ,
                children: (0, l.jsx)("div", {
                    className: Q.$Q,
                    style: null != s ? { backgroundImage: `url(${JSON.stringify(s)})` } : void 0,
                }),
            }),
        ],
    });
}
function Y() {
    (0, H.openUserSettings)(z.X.CLIPS_PANEL, { stackingBehavior: "stack" });
}
function J(e) {
    let { size: t } = e,
        a = (0, B.sw)(),
        i = (0, C.bG)([V.Ay], () => V.Ay.getState().clipsSettings.clipsEnabled);
    return "default" !== t || !a || i
        ? null
        : (0, l.jsxs)("div", {
              className: w.qr,
              children: [
                  (0, l.jsx)(F.ClipsIcon, { size: "xs", color: "currentColor", className: Q.Dq }),
                  (0, l.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: x.intl.format(_.default.iw6BvM, { onTurnOnClips: Y }),
                  }),
              ],
          });
}
var $ = a(518477),
    Z = a(866680);
let ee = { [s.x.APPLICATION]: { icon: (e) => g.A.getApplication(e.applicationId)?.getIconURL(16) } };
function et(e) {
    let {
            widget: t,
            onAddWidget: a,
            listItemProps: n,
            size: g = "default",
            compact: L = !1,
            loading: _ = !1,
            trackUserProfileEditAction: T,
            isHighlighted: j = !1,
            onSelect: C,
        } = e,
        { icon: G } = ee[t.type] ?? {},
        S = "small" === g,
        D = t.type === s.x.APPLICATION,
        O = D ? t.applicationId : void 0,
        w = (0, E.h)(O),
        { hasAlreadyLinked: U, canStartAuthorization: F, startAuthorization: B } = (0, f.RD)(w),
        V = null == C && D && !U && F,
        { analyticsLocations: M } = (0, m.Ay)(p.A.USER_PROFILE_APPLICATION_WIDGET),
        K = i.useCallback(() => {
            if (!_) {
                if (null != C) return void C();
                (0, v.Y5)(t) &&
                    (T({ action: "WIDGET_ADDED", ...t.getProfileEditAnalyticsOptions() }),
                    (0, y.XA)($.jM.WIDGET_ADDED),
                    a?.(),
                    V &&
                        !R.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        B({ analyticsLocations: M }));
            }
        }, [_, C, V, t, T, a, B, M]),
        z = G?.(t),
        H =
            null == z
                ? null
                : "string" == typeof z
                  ? (0, l.jsx)("img", { src: z, alt: "", width: 16, height: 16, className: Z.Kk })
                  : z,
        q = L && D,
        Q = V ? c.LinkIcon : d.CirclePlusIcon,
        Y = !D,
        et = j ? (0, l.jsx)(o.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()(Z.LG, L && Z.oE),
        children: [
            (0, l.jsxs)(u.D, {
                className: r()(Z.PH, S && Z.PG, _ && Z.Lq),
                ...n,
                onClick: K,
                "aria-label":
                    V && null != w
                        ? x.intl.formatToPlainString(x.t.ATS0FK, { applicationName: w.name })
                        : h[t.type].getAriaLabel(t),
                "aria-busy": _,
                children: [
                    (function () {
                        let e = b(t);
                        switch (e.variant) {
                            case "details":
                                return (0, l.jsx)(P.E, {
                                    className: Z.l4,
                                    gridClassName: Z.Qs,
                                    gameId: e.applicationId,
                                });
                            case "grid":
                                return (0, l.jsx)(P.l, {
                                    className: Z.l4,
                                    gridClassName: Z.Qs,
                                    gameIds: e.applicationIds,
                                });
                            case "application-widget":
                                return (0, l.jsx)(k, { applicationId: e.applicationId, size: g });
                            case "clips-gallery":
                                return (0, l.jsx)(X, { className: Z.l4, gridClassName: Z.Qs });
                            default:
                                return (0, I.xb)(e);
                        }
                    })(),
                    Y && null != et && (0, l.jsx)("div", { className: Z.X4, children: et }),
                    (0, l.jsxs)("div", {
                        className: Z.Lw,
                        children: [
                            (0, l.jsx)(Q, { size: "md", color: "currentColor", className: Z.c9 }),
                            (0, l.jsxs)("div", {
                                className: Z.DD,
                                children: [
                                    !q && H,
                                    (0, l.jsx)(A.E, {
                                        variant: q ? "body-sm/semibold" : "body-md/medium",
                                        color: L ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: t } = h[e.type];
                                            return null != t ? t(e) : N.Ok[e.type](e);
                                        })(t),
                                    }),
                                    q && H,
                                    j && !Y && (0, l.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (function () {
                let e = b(t);
                switch (e.variant) {
                    case "application-widget":
                        return (0, l.jsx)(W, { applicationId: e.applicationId, size: g });
                    case "clips-gallery":
                        return (0, l.jsx)(J, { size: g });
                    default:
                        return null;
                }
            })(),
        ],
    });
}
