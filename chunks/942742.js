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
    R = a(984951);
let b = {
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
        getAriaLabel: () => h.intl.string(R.default["7AVpta"]),
    },
};
function v(e) {
    return b[e.type].placeholder(e);
}
var y = a(735321);
let G = (0, a(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var P = a(384377),
    T = a(492280),
    C = a(297161),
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
              children: (0, l.jsx)(C.kH, {
                  ...n,
                  surface: S.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === a },
              }),
          });
}
function B(e) {
    let { applicationId: t, size: a = "default", useGenericFooter: n = !1 } = e,
        { trackUserProfileAction: r } = (0, k.NJ)(),
        s = (0, I.h)(t),
        { hasAlreadyLinked: c, canStartAuthorization: d, startAuthorization: o, fetched: u } = (0, g.RD)(s),
        { analyticsLocations: A } = (0, f.Ay)(m.A.USER_PROFILE_APPLICATION_WIDGET),
        E = i.useCallback(() => {
            d &&
                (r({ action: "PRESS_APPLICATION_WIDGET_PLACEHOLDER_CONNECT", applicationId: t }),
                o({ analyticsLocations: A }));
        }, [d, r, t, o, A]);
    return "default" !== a || null == s
        ? null
        : (0, l.jsxs)("div", {
              className: U.qr,
              children: [
                  (0, l.jsx)(D.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(p.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: u
                          ? c
                              ? h.intl.format(h.t.wiyuG9, { applicationName: s.name })
                              : d
                                ? h.intl.format(n ? h.t.Rqb4o6 : h.t.RNWFOQ, { onConnect: E })
                                : h.intl.string(n ? h.t.mNmLRO : h.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: U.bg }),
                  }),
              ],
          });
}
var M = a(176781),
    V = a(734066),
    K = a(419490),
    q = a(311043),
    z = a(202163),
    H = a(780964),
    Q = a(766075),
    Y = a(288366),
    X = a(307897);
function J(e) {
    let { className: t, gridClassName: a } = e,
        i = (0, j.bG)([K.Ay, q.A], () => {
            let e = -1 / 0,
                t = null,
                { showPovClipsInGallery: a } = K.Ay.getSettings();
            for (let l of Object.values(K.Ay.getClips())) {
                if ("" === l.thumbnail || l.createdAt <= e) continue;
                let i = null != l.applicationId ? (q.A.getGame(l.applicationId) ?? null) : null;
                (0, Y.A)(l, i, a) && ((e = l.createdAt), (t = l.thumbnail));
            }
            return t;
        }),
        { gameRecord: n } = (0, z.Ay)(null == i ? _.VALORANT : void 0),
        s = i ?? n?.getScreenshotURL(2, 1280) ?? null;
    return (0, l.jsxs)("div", {
        className: r()(X.kL, t),
        "aria-hidden": !0,
        children: [
            (0, l.jsx)("div", { className: X.St, children: (0, l.jsx)(T.E, { gridClassName: a }) }),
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
    (0, Q.openUserSettings)(H.WebUserSettings.CLIPS_PANEL, { stackingBehavior: "stack" });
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
                      children: h.intl.format(R.default.iw6BvM, { onTurnOnClips: $ }),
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
            trackUserProfileEditAction: R,
            isHighlighted: C = !1,
            useGenericFooter: S,
            onSelect: j,
        } = e,
        { icon: D } = en[t.type] ?? {},
        O = "small" === c,
        w = t.type === s.x.APPLICATION,
        k = w ? t.applicationId : void 0,
        U = (0, I.h)(k),
        { hasAlreadyLinked: F, canStartAuthorization: M, startAuthorization: V } = (0, g.RD)(U),
        K = null == j && w && !F && M,
        { analyticsLocations: q } = (0, f.Ay)(m.A.USER_PROFILE_APPLICATION_WIDGET),
        [z, H] = (0, L.kn)(t.type === s.x.CLIPS_GALLERY ? el : ei),
        Q = null != z,
        Y = i.useCallback(() => {
            if (!_) {
                if ((Q && H(et.i.TAKE_ACTION), null != j)) return void j();
                (0, y.Y5)(t) &&
                    (R({ action: "WIDGET_ADDED", ...t.getProfileEditAnalyticsOptions() }),
                    (0, P.XA)(ee.jM.WIDGET_ADDED),
                    a?.(),
                    K &&
                        !G.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        V({ analyticsLocations: q }));
            }
        }, [_, Q, H, j, K, t, R, a, V, q]),
        X = D?.(t),
        $ =
            null == X
                ? null
                : "string" == typeof X
                  ? (0, l.jsx)("img", { src: X, alt: "", width: 16, height: 16, className: ea.Kk })
                  : X,
        er = E && w,
        es = K ? d.LinkIcon : o.CirclePlusIcon,
        ec = !w,
        ed = C ? (0, l.jsx)(u.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()(ea.LG, E && ea.oE),
        children: [
            (0, l.jsxs)(A.D, {
                className: r()(ea.PH, O && ea.PG, _ && ea.Lq),
                ...n,
                onClick: Y,
                "aria-label":
                    K && null != U
                        ? h.intl.formatToPlainString(h.t.ATS0FK, { applicationName: U.name })
                        : b[t.type].getAriaLabel(t),
                "aria-busy": _,
                children: [
                    (function () {
                        let e = v(t);
                        switch (e.variant) {
                            case "details":
                                return (0, l.jsx)(T.E, {
                                    className: ea.l4,
                                    gridClassName: ea.Qs,
                                    gameId: e.applicationId,
                                });
                            case "grid":
                                return (0, l.jsx)(T.l, {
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
                    ec && null != ed && (0, l.jsx)("div", { className: ea.X4, children: ed }),
                    (0, l.jsxs)("div", {
                        className: ea.Lw,
                        children: [
                            Q
                                ? (0, l.jsx)(u.E, { type: "new", variant: "primary" })
                                : (0, l.jsx)(es, { size: "md", color: "currentColor", className: ea.c9 }),
                            (0, l.jsxs)("div", {
                                className: ea.DD,
                                children: [
                                    !er && $,
                                    (0, l.jsx)(p.E, {
                                        variant: er ? "body-sm/semibold" : "body-md/medium",
                                        color: E ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: t } = b[e.type];
                                            return null != t ? t(e) : x.Ok[e.type](e);
                                        })(t),
                                    }),
                                    er && $,
                                    C && !ec && (0, l.jsx)(u.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (function () {
                let e = v(t);
                switch (e.variant) {
                    case "application-widget":
                        return (0, l.jsx)(B, { useGenericFooter: S, applicationId: e.applicationId, size: c });
                    case "clips-gallery":
                        return (0, l.jsx)(Z, { size: c });
                    default:
                        return null;
                }
            })(),
        ],
    });
}
