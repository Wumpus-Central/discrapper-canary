a.d(t, { A: () => ee });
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
    g = a(660298),
    f = a(587895),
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
    x = a(146587);
let _ = {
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
                applicationName: f.A.getApplication(e.applicationId)?.name ?? "",
            }),
    },
    [s.x.CLIPS_GALLERY]: {
        placeholder: () => ({ variant: "clips-gallery" }),
        getAriaLabel: () => x.intl.string(x.t["7AVpta"]),
    },
};
function h(e) {
    return _[e.type].placeholder(e);
}
var b = a(735321);
let v = (0, a(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var R = a(384377),
    y = a(492280),
    P = a(886100),
    T = a(598748),
    j = a(855986),
    C = a(141628),
    G = a(531913),
    S = a(287809),
    D = a(183555),
    O = a(378145);
function w(e) {
    let t = (0, j.bG)([S.default], () => S.default.getCurrentUser());
    return null == t ? null : (0, l.jsx)(k, { ...e, userId: t.id });
}
function k(e) {
    let { applicationId: t, size: a = "default", userId: i } = e,
        n = (0, G.A)(i, t),
        r = n.surfaceConfigs[T.m.ADD_WIDGET_PREVIEW];
    return null == r
        ? null
        : (0, l.jsx)("div", {
              className: O.kL,
              children: (0, l.jsx)(P.kH, {
                  ...n,
                  surface: T.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === a },
              }),
          });
}
function U(e) {
    let { applicationId: t, size: a = "default" } = e,
        { trackUserProfileAction: n } = (0, D.NJ)(),
        r = (0, E.h)(t),
        { hasAlreadyLinked: s, canStartAuthorization: c, startAuthorization: d, fetched: o } = (0, g.RD)(r),
        { analyticsLocations: u } = (0, m.Ay)(p.A.USER_PROFILE_APPLICATION_WIDGET),
        f = i.useCallback(() => {
            c &&
                (n({ action: "PRESS_APPLICATION_WIDGET_PLACEHOLDER_CONNECT", applicationId: t }),
                d({ analyticsLocations: u }));
        }, [c, n, t, d, u]);
    return "default" !== a || null == r
        ? null
        : (0, l.jsxs)("div", {
              className: O.qr,
              children: [
                  (0, l.jsx)(C.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: o
                          ? s
                              ? x.intl.format(x.t.wiyuG9, { applicationName: r.name })
                              : c
                                ? x.intl.format(x.t.RNWFOQ, { onConnect: f })
                                : x.intl.string(x.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: O.bg }),
                  }),
              ],
          });
}
var W = a(176781),
    F = a(734066),
    B = a(419490),
    V = a(311043),
    M = a(202163),
    K = a(780964),
    z = a(766075),
    H = a(288366),
    q = a(307897);
function Q(e) {
    let { className: t, gridClassName: a } = e,
        i = (0, j.bG)([B.Ay, V.A], () => {
            let e = -1 / 0,
                t = null,
                { showPovClipsInGallery: a } = B.Ay.getSettings();
            for (let l of Object.values(B.Ay.getClips())) {
                if ("" === l.thumbnail || l.createdAt <= e) continue;
                let i = null != l.applicationId ? (V.A.getGame(l.applicationId) ?? null) : null;
                (0, H.A)(l, i, a) && ((e = l.createdAt), (t = l.thumbnail));
            }
            return t;
        }),
        { gameRecord: n } = (0, M.Ay)(null == i ? L.VALORANT : void 0),
        s = i ?? n?.getScreenshotURL(2, 1280) ?? null;
    return (0, l.jsxs)("div", {
        className: r()(q.kL, t),
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("div", { className: q.St, children: (0, l.jsx)(y.E, { gridClassName: a }) }),
            (0, l.jsx)("div", {
                className: q.nZ,
                children: (0, l.jsx)("div", {
                    className: q.$Q,
                    style: null != s ? { backgroundImage: `url(${JSON.stringify(s)})` } : void 0,
                }),
            }),
        ],
    });
}
function X() {
    (0, z.openUserSettings)(K.X.CLIPS_PANEL, { stackingBehavior: "stack" });
}
function Y(e) {
    let { size: t } = e,
        a = (0, F.sw)(),
        i = (0, j.bG)([B.Ay], () => B.Ay.getState().clipsSettings.clipsEnabled);
    return "default" !== t || !a || i
        ? null
        : (0, l.jsxs)("div", {
              className: O.qr,
              children: [
                  (0, l.jsx)(W.ClipsIcon, { size: "xs", color: "currentColor", className: q.Dq }),
                  (0, l.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: x.intl.format(x.t.iw6BvM, { onTurnOnClips: X }),
                  }),
              ],
          });
}
var J = a(518477),
    $ = a(866680);
let Z = { [s.x.APPLICATION]: { icon: (e) => f.A.getApplication(e.applicationId)?.getIconURL(16) } };
function ee(e) {
    let {
            widget: t,
            onAddWidget: a,
            listItemProps: n,
            size: f = "default",
            compact: L = !1,
            loading: P = !1,
            trackUserProfileEditAction: T,
            isHighlighted: j = !1,
            onSelect: C,
        } = e,
        { icon: G } = Z[t.type] ?? {},
        S = "small" === f,
        D = t.type === s.x.APPLICATION,
        O = D ? t.applicationId : void 0,
        k = (0, E.h)(O),
        { hasAlreadyLinked: W, canStartAuthorization: F, startAuthorization: B } = (0, g.RD)(k),
        V = null == C && D && !W && F,
        { analyticsLocations: M } = (0, m.Ay)(p.A.USER_PROFILE_APPLICATION_WIDGET),
        K = i.useCallback(() => {
            if (!P) {
                if (null != C) return void C();
                (0, b.Y5)(t) &&
                    (T({ action: "WIDGET_ADDED", ...t.getProfileEditAnalyticsOptions() }),
                    (0, R.XA)(J.jM.WIDGET_ADDED),
                    a?.(),
                    V &&
                        !v.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        B({ analyticsLocations: M }));
            }
        }, [P, C, V, t, T, a, B, M]),
        z = G?.(t),
        H =
            null == z
                ? null
                : "string" == typeof z
                  ? (0, l.jsx)("img", { src: z, alt: "", width: 16, height: 16, className: $.Kk })
                  : z,
        q = L && D,
        X = V ? c.LinkIcon : d.CirclePlusIcon,
        ee = !D,
        et = j ? (0, l.jsx)(o.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()($.LG, L && $.oE),
        children: [
            (0, l.jsxs)(u.D, {
                className: r()($.PH, S && $.PG, P && $.Lq),
                ...n,
                onClick: K,
                "aria-label":
                    V && null != k
                        ? x.intl.formatToPlainString(x.t.ATS0FK, { applicationName: k.name })
                        : _[t.type].getAriaLabel(t),
                "aria-busy": P,
                children: [
                    (function () {
                        let e = h(t);
                        switch (e.variant) {
                            case "details":
                                return (0, l.jsx)(y.E, {
                                    className: $.l4,
                                    gridClassName: $.Qs,
                                    gameId: e.applicationId,
                                });
                            case "grid":
                                return (0, l.jsx)(y.l, {
                                    className: $.l4,
                                    gridClassName: $.Qs,
                                    gameIds: e.applicationIds,
                                });
                            case "application-widget":
                                return (0, l.jsx)(w, { applicationId: e.applicationId, size: f });
                            case "clips-gallery":
                                return (0, l.jsx)(Q, { className: $.l4, gridClassName: $.Qs });
                            default:
                                return (0, I.xb)(e);
                        }
                    })(),
                    ee && null != et && (0, l.jsx)("div", { className: $.X4, children: et }),
                    (0, l.jsxs)("div", {
                        className: $.Lw,
                        children: [
                            (0, l.jsx)(X, { size: "md", color: "currentColor", className: $.c9 }),
                            (0, l.jsxs)("div", {
                                className: $.DD,
                                children: [
                                    !q && H,
                                    (0, l.jsx)(A.E, {
                                        variant: q ? "body-sm/semibold" : "body-md/medium",
                                        color: L ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: t } = _[e.type];
                                            return null != t ? t(e) : N.Ok[e.type](e);
                                        })(t),
                                    }),
                                    q && H,
                                    j && !ee && (0, l.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (function () {
                let e = h(t);
                switch (e.variant) {
                    case "application-widget":
                        return (0, l.jsx)(U, { applicationId: e.applicationId, size: f });
                    case "clips-gallery":
                        return (0, l.jsx)(Y, { size: f });
                    default:
                        return null;
                }
            })(),
        ],
    });
}
