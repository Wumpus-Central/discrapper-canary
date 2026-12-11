a.d(t, { A: () => z });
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
var _ = a(229231),
    x = a(146587);
let N = {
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
        getAriaLabel: () => x.intl.string(x.t["7AVpta"]),
    },
};
function h(e) {
    return N[e.type].placeholder(e);
}
var v = a(735321);
let R = (0, a(945810).mj)({
    name: "2026-11-game-stats-widget-skip-connect-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var b = a(384377),
    T = a(492280),
    G = a(886100),
    P = a(598748),
    j = a(855986),
    y = a(141628),
    D = a(531913),
    C = a(287809),
    O = a(183555),
    S = a(378145);
function w(e) {
    let t = (0, j.bG)([C.default], () => C.default.getCurrentUser());
    return null == t ? null : (0, l.jsx)(W, { ...e, userId: t.id });
}
function W(e) {
    let { applicationId: t, size: a = "default", userId: i } = e,
        n = (0, D.A)(i, t),
        r = n.surfaceConfigs[P.m.ADD_WIDGET_PREVIEW];
    return null == r
        ? null
        : (0, l.jsx)("div", {
              className: S.kL,
              children: (0, l.jsx)(G.kH, {
                  ...n,
                  surface: P.m.ADD_WIDGET_PREVIEW,
                  surfaceConfig: r,
                  layoutProps: { small: "small" === a },
              }),
          });
}
function k(e) {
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
              className: S.qr,
              children: [
                  (0, l.jsx)(y.ExperimentalGameControllerLinkIcon, { size: "xs" }),
                  (0, l.jsx)(A.E, {
                      variant: "body-sm/medium",
                      color: "text-subtle",
                      children: o
                          ? s
                              ? x.intl.format(x.t.wiyuG9, { applicationName: r.name })
                              : c
                                ? x.intl.format(x.t.RNWFOQ, { onConnect: g })
                                : x.intl.string(x.t["9TX4UT"])
                          : (0, l.jsx)("div", { className: S.bg }),
                  }),
              ],
          });
}
var U = a(419490),
    F = a(311043),
    B = a(288366);
a(600253);
var V = a(307897);
function M(e) {
    let { className: t, size: a } = e,
        i = (0, j.bG)([U.Ay, F.A], () => {
            let e = -1 / 0,
                t = null,
                { showPovClipsInGallery: a } = U.Ay.getSettings();
            for (let l of Object.values(U.Ay.getClips())) {
                if ("" === l.thumbnail || l.createdAt <= e) continue;
                let i = null != l.applicationId ? (F.A.getGame(l.applicationId) ?? null) : null;
                (0, B.A)(l, i, a) && ((e = l.createdAt), (t = l.thumbnail));
            }
            return t;
        }),
        n = r()(V.$Q, { [V.EX]: "small" === a });
    return (0, l.jsx)("div", {
        className: r()(V.kL, t),
        "aria-hidden": !0,
        children: (0, l.jsxs)("div", {
            className: V.CX,
            children: [
                null != i
                    ? (0, l.jsx)("img", { src: i, alt: "", className: r()(n, V.xn) })
                    : (0, l.jsx)("div", { className: n }),
                (0, l.jsx)("div", {
                    className: V._A,
                    children: Array.from({ length: 4 }, (e, t) =>
                        (0, l.jsx)("div", { className: r()(V.Tc, { [V.EX]: "small" === a }) }, t),
                    ),
                }),
            ],
        }),
    });
}
var K = a(518477),
    H = a(866680);
let X = { [s.x.APPLICATION]: { icon: (e) => g.A.getApplication(e.applicationId)?.getIconURL(16) } };
function z(e) {
    let t,
        {
            widget: a,
            onAddWidget: n,
            listItemProps: g,
            size: L = "default",
            compact: G = !1,
            loading: P = !1,
            trackUserProfileEditAction: j,
            isHighlighted: y = !1,
            onSelect: D,
        } = e,
        { icon: C } = X[a.type] ?? {},
        O = "small" === L,
        S = a.type === s.x.APPLICATION,
        W = S ? a.applicationId : void 0,
        U = (0, E.h)(W),
        { hasAlreadyLinked: F, canStartAuthorization: B, startAuthorization: V } = (0, f.RD)(U),
        z = null == D && S && !F && B,
        { analyticsLocations: Q } = (0, m.Ay)(p.A.USER_PROFILE_APPLICATION_WIDGET),
        Y = i.useCallback(() => {
            if (!P) {
                if (null != D) return void D();
                (0, v.Y5)(a) &&
                    (j({ action: "WIDGET_ADDED", ...a.getProfileEditAnalyticsOptions() }),
                    (0, b.XA)(K.jM.WIDGET_ADDED),
                    n?.(),
                    z &&
                        !R.getConfig({ location: "UserProfileWidgetOptionAddButton" }).enabled &&
                        V({ analyticsLocations: Q }));
            }
        }, [P, D, z, a, j, n, V, Q]),
        q = C?.(a),
        J =
            null == q
                ? null
                : "string" == typeof q
                  ? (0, l.jsx)("img", { src: q, alt: "", width: 16, height: 16, className: H.Kk })
                  : q,
        $ = G && S,
        Z = z ? c.LinkIcon : d.CirclePlusIcon,
        ee = !S,
        et = y ? (0, l.jsx)(o.E, { type: "new", variant: "primary" }) : null;
    return (0, l.jsxs)("div", {
        className: r()(H.LG, G && H.oE),
        children: [
            (0, l.jsxs)(u.D, {
                className: r()(H.PH, O && H.PG, P && H.Lq),
                ...g,
                onClick: Y,
                "aria-label":
                    z && null != U
                        ? x.intl.formatToPlainString(x.t.ATS0FK, { applicationName: U.name })
                        : N[a.type].getAriaLabel(a),
                "aria-busy": P,
                children: [
                    (function () {
                        let e = h(a);
                        switch (e.variant) {
                            case "details":
                                return (0, l.jsx)(T.E, {
                                    className: H.l4,
                                    gridClassName: H.Qs,
                                    gameId: e.applicationId,
                                });
                            case "grid":
                                return (0, l.jsx)(T.l, {
                                    className: H.l4,
                                    gridClassName: H.Qs,
                                    gameIds: e.applicationIds,
                                });
                            case "application-widget":
                                return (0, l.jsx)(w, { applicationId: e.applicationId, size: L });
                            case "clips-gallery":
                                return (0, l.jsx)(M, { className: H.l4, size: L });
                            default:
                                return (0, I.xb)(e);
                        }
                    })(),
                    ee && null != et && (0, l.jsx)("div", { className: H.X4, children: et }),
                    (0, l.jsxs)("div", {
                        className: H.Lw,
                        children: [
                            (0, l.jsx)(Z, { size: "md", color: "currentColor", className: H.c9 }),
                            (0, l.jsxs)("div", {
                                className: H.DD,
                                children: [
                                    !$ && J,
                                    (0, l.jsx)(A.E, {
                                        variant: $ ? "body-sm/semibold" : "body-md/medium",
                                        color: G ? "text-default" : "text-strong",
                                        children: (function (e) {
                                            let { getTitle: t } = N[e.type];
                                            return null != t ? t(e) : _.Ok[e.type](e);
                                        })(a),
                                    }),
                                    $ && J,
                                    y && !ee && (0, l.jsx)(o.E, { type: "new", variant: "primary" }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            "application-widget" === (t = h(a)).variant
                ? (0, l.jsx)(k, { applicationId: t.applicationId, size: L })
                : null,
        ],
    });
}
