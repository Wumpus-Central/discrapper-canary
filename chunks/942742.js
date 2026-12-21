a.d(t, { A: () => er });
var l = a(477900),
    i = a(582128),
    n = a(503698),
    r = a.n(n),
    s = a(540185),
    c = a(554146),
    d = a(173936),
    o = a(245604),
    u = a(805251),
    A = a(939249),
    p = a(834730),
    m = a(793574),
    f = a(688810),
    g = a(660298),
    E = a(587895),
    I = a(429913),
    L = a(263775),
    N = a(403362);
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
var x = a(229231),
    h = a(146587),
    b = a(984951);
let v = {
    [s.x.FAVORITE_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: _.LEAGUE_OF_LEGENDS }),
        getAriaLabel: () => h.intl.string(h.t.xJtdIm),
    },
    [s.x.CURRENT_GAMES]: {
        placeholder: () => ({ variant: "details", applicationId: _.VALORANT }),
        getAriaLabel: () => h.intl.string(h.t.Ae8tRi),
    },
    [s.x.PLAYED_GAMES]: {
        placeholder: () => ({ variant: "grid", applicationIds: [_.PEAK, _.BATTLEFIELD_6, _.REPO, _.BALDURS_GATE_3] }),
        getAriaLabel: () => h.intl.string(h.t["pBR+4j"]),
    },
    [s.x.WANT_TO_PLAY_GAMES]: {
        placeholder: () => ({
            variant: "grid",
            applicationIds: [_.MARVEL_RIVALS, _.WORLD_OF_WARCRAFT, _.RUST, _.SILKSONG],
        }),
        getAriaLabel: () => h.intl.string(h.t.NtoBi1),
    },
    [s.x.APPLICATION]: {
        placeholder: (e) => ({ variant: "application-widget", applicationId: e.applicationId }),
        getAriaLabel: (e) =>
            h.intl.formatToPlainString(h.t.KfGahB, {
                applicationName: E.A.getApplication(e.applicationId)?.name ?? "",
            }),
    },
    [s.x.CLIPS_GALLERY]: {
        placeholder: () => ({ variant: "clips-gallery" }),
        getAriaLabel: () => h.intl.string(b.default["7AVpta"]),
    },
};
function y(e) {
    return v[e.type].placeholder(e);
}
var R = a(735321);
let P = (0, a(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var T = a(384377),
    C = a(492280),
    G = a(297161),
    S = a(598748),
    j = a(855986),
    D = a(141628),
    O = a(531913),
    w = a(287809),
    k = a(183555),
    U = a(378145);
function W(e) {
    let t = (0, j.bG)([w.default], () => w.default.getCurrentUser());
    return null == t ? null : (0, l.jsx)(F, { ...e, userId: t.id });
}
function F(e) {
    let { applicationId: t, size: a = "default", userId: i } = e,
        n = (0, O.A)(i, t),
        r = n.surfaceConfigs[S.m.ADD_WIDGET_PREVIEW];
    return null == r
        ? null
        : (0, l.jsx)("div", {
              className: U.kL,
              children: (0, l.jsx)(G.kH, {
                  ...n,
                  surface: S.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === a },
              }),
          });
}
function B(e) {
    let { applicationId: t, size: a = "default" } = e,
        { trackUserProfileAction: n } = (0, k.NJ)(),
        r = (0, I.h)(t),
        { hasAlreadyLinked: s, canStartAuthorization: c, startAuthorization: d, fetched: o } = (0, g.RD)(r),
        { analyticsLocations: u } = (0, f.Ay)(m.A.USER_PROFILE_APPLICATION_WIDGET),
        A = i.useCallback(() => {
            c &&
                (n({ action: "PRESS_APPLICATION_WIDGET_PLACEHOLDER_CONNECT", applicationId: t }),
                d({ analyticsLocations: u }));
        }, [c, n, t, d, u]);
    return "default" !== a || null == r
        ? null
        : (0, l.jsxs)("div", {
              className: U.qr,
              children: [
                  (0, l.jsx)(D.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: o
                          ? s
                              ? h.intl.format(h.t.wiyuG9, { applicationName: r.name })
                              : c
                                ? h.intl.format(h.t.RNWFOQ, { onConnect: A })
                                : h.intl.string(h.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: U.bg }),
                  }),
              ],
          });
}
var M = a(176781),
    V = a(734066),
    K = a(419490),
    z = a(311043),
    H = a(202163),
    q = a(780964),
    Q = a(766075),
    Y = a(288366),
    X = a(307897);
function J(e) {
    let { className: t, gridClassName: a } = e,
        i = (0, j.bG)([K.Ay, z.A], () => {
            let e = -1 / 0,
                t = null,
                { showPovClipsInGallery: a } = K.Ay.getSettings();
            for (let l of Object.values(K.Ay.getClips())) {
                if ("" === l.thumbnail || l.createdAt <= e) continue;
                let i = null != l.applicationId ? (z.A.getGame(l.applicationId) ?? null) : null;
                (0, Y.A)(l, i, a) && ((e = l.createdAt), (t = l.thumbnail));
            }
            return t;
        }),
        { gameRecord: n } = (0, H.Ay)(null == i ? _.VALORANT : void 0),
        s = i ?? n?.getScreenshotURL(2, 1280) ?? null;
    return (0, l.jsxs)("div", {
        className: r()(X.kL, t),
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("div", { className: X.St, children: (0, l.jsx)(C.E, { gridClassName: a }) }),
            (0, l.jsx)("div", {
                className: X.nZ,
                children: (0, l.jsx)("div", {
                    className: X.$Q,
                    style: null != s ? { backgroundImage: `url(${JSON.stringify(s)})` } : void 0,
                }),
            }),
        ],
    });
}
function $() {
    (0, Q.openUserSettings)(q.WebUserSettings.CLIPS_PANEL, { stackingBehavior: "stack" });
}
function Z(e) {
    let { size: t } = e,
        a = (0, V.sw)(),
        i = (0, j.bG)([K.Ay], () => K.Ay.getState().clipsSettings.clipsEnabled);
    return "default" !== t || !a || i
        ? null
        : (0, l.jsxs)("div", {
              className: U.qr,
              children: [
                  (0, l.jsx)(M.ClipsIcon, { size: "xs", color: "currentColor", className: X.Dq }),
                  (0, l.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: h.intl.format(b.default.iw6BvM, { onTurnOnClips: $ }),
                  }),
              ],
          });
}
var ee = a(518477),
    et = a(49999),
    ea = a(866680);
let el = [c.M.CLIPS_PROFILE_WIDGET_NUX_BADGE],
    ei = [],
    en = { [s.x.APPLICATION]: { icon: (e) => E.A.getApplication(e.applicationId)?.getIconURL(16) } };
function er(e) {
    let {
            widget: t,
            onAddWidget: a,
            listItemProps: n,
            size: c = "default",
            compact: E = !1,
            loading: _ = !1,
            trackUserProfileEditAction: b,
            isHighlighted: G = !1,
            onSelect: S,
        } = e,
        { icon: j } = en[t.type] ?? {},
        D = "small" === c,
        O = t.type === s.x.APPLICATION,
        w = O ? t.applicationId : void 0,
        k = (0, I.h)(w),
        { hasAlreadyLinked: U, canStartAuthorization: F, startAuthorization: M } = (0, g.RD)(k),
        V = null == S && O && !U && F,
        { analyticsLocations: K } = (0, f.Ay)(m.A.USER_PROFILE_APPLICATION_WIDGET),
        [z, H] = (0, L.kn)(t.type === s.x.CLIPS_GALLERY ? el : ei),
        q = null != z,
        Q = i.useCallback(() => {
            if (!_) {
                if ((q && H(et.i.TAKE_ACTION), null != S)) return void S();
                (0, R.Y5)(t) &&
                    (b({ action: "WIDGET_ADDED", ...t.getProfileEditAnalyticsOptions() }),
                    (0, T.XA)(ee.jM.WIDGET_ADDED),
                    a?.(),
                    V &&
                        !P.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        M({ analyticsLocations: K }));
            }
        }, [_, q, H, S, V, t, b, a, M, K]),
        Y = j?.(t),
        X =
            null == Y
                ? null
                : "string" == typeof Y
                  ? (0, l.jsx)("img", { src: Y, alt: "", width: 16, height: 16, className: ea.Kk })
                  : Y,
        $ = E && O,
        er = V ? d.LinkIcon : o.CirclePlusIcon,
        es = !O,
        ec = G ? (0, l.jsx)(u.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()(ea.LG, E && ea.oE),
        children: [
            (0, l.jsxs)(A.D, {
                className: r()(ea.PH, D && ea.PG, _ && ea.Lq),
                ...n,
                onClick: Q,
                "aria-label":
                    V && null != k
                        ? h.intl.formatToPlainString(h.t.ATS0FK, { applicationName: k.name })
                        : v[t.type].getAriaLabel(t),
                "aria-busy": _,
                children: [
                    (function () {
                        let e = y(t);
                        switch (e.variant) {
                            case "details":
                                return (0, l.jsx)(C.E, {
                                    className: ea.l4,
                                    gridClassName: ea.Qs,
                                    gameId: e.applicationId,
                                });
                            case "grid":
                                return (0, l.jsx)(C.l, {
                                    className: ea.l4,
                                    gridClassName: ea.Qs,
                                    gameIds: e.applicationIds,
                                });
                            case "application-widget":
                                return (0, l.jsx)(W, { applicationId: e.applicationId, size: c });
                            case "clips-gallery":
                                return (0, l.jsx)(J, { className: ea.l4, gridClassName: ea.Qs });
                            default:
                                return (0, N.xb)(e);
                        }
                    })(),
                    es && null != ec && (0, l.jsx)("div", { className: ea.X4, children: ec }),
                    (0, l.jsxs)("div", {
                        className: ea.Lw,
                        children: [
                            q
                                ? (0, l.jsx)(u.E, { type: "new", variant: "primary" })
                                : (0, l.jsx)(er, { size: "md", color: "currentColor", className: ea.c9 }),
                            (0, l.jsxs)("div", {
                                className: ea.DD,
                                children: [
                                    !$ && X,
                                    (0, l.jsx)(p.E, {
                                        variant: $ ? "body-sm/semibold" : "body-md/medium",
                                        color: E ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: t } = v[e.type];
                                            return null != t ? t(e) : x.Ok[e.type](e);
                                        })(t),
                                    }),
                                    $ && X,
                                    G && !es && (0, l.jsx)(u.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (function () {
                let e = y(t);
                switch (e.variant) {
                    case "application-widget":
                        return (0, l.jsx)(B, { applicationId: e.applicationId, size: c });
                    case "clips-gallery":
                        return (0, l.jsx)(Z, { size: c });
                    default:
                        return null;
                }
            })(),
        ],
    });
}
