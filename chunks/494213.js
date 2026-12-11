(i.d(t, { A: () => ee }), i(321073));
var a = i(477900),
    l = i(582128),
    n = i(90947),
    s = i(598748),
    r = i(540185),
    c = i(855986),
    o = i(688810),
    d = i(549699),
    u = i(29496),
    m = i(352003),
    p = i(429913),
    f = i(201718),
    g = i(773669),
    x = i(403362),
    h = i(183555),
    E = i(633075),
    I = i(424595),
    j = i(289173);
let v = (0, i(945810).mj)({
    name: "2026-07-clips-on-profile-viewer",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var C = i(80330),
    b = i(139730),
    y = i(503698),
    L = i.n(y),
    R = i(3026),
    A = i(534514),
    P = i(939249),
    S = i(834730),
    _ = i(123292),
    k = i(946356),
    w = i(939496),
    N = i(65154),
    M = i(682176),
    G = i(741934),
    T = i(798108),
    V = i(558285),
    D = i(608857),
    U = i(146587),
    W = i(636107),
    Y = i(599672);
function H() {
    return (0, a.jsx)(N.CirclePlayIcon, { size: "xs", color: "currentColor", className: Y.r, "aria-hidden": !0 });
}
function O(e) {
    let { title: t } = e;
    return null == t || "" === t.trim()
        ? (0, a.jsx)("div", { className: Y.yL, "aria-hidden": !0, children: (0, a.jsx)(H, {}) })
        : (0, a.jsx)(T.A, {
              contentClassName: Y.W_,
              children: (0, a.jsxs)("div", {
                  className: Y.E4,
                  children: [
                      (0, a.jsx)(H, {}),
                      (0, a.jsx)(S.E, {
                          variant: "body-xs/medium",
                          color: "text-overlay-light",
                          className: Y.rd,
                          children: (0, a.jsx)(R.A, { children: t }),
                      }),
                  ],
              }),
          });
}
function z(e) {
    let { item: t, isPlaying: i, onPlay: l, onHoverStart: n, onHoverEnd: s, className: r, children: c } = e;
    return (0, a.jsxs)(P.D, {
        className: L()(Y.Vs, r),
        "aria-label": U.intl.string(W.default.CscLHM),
        onClick: l,
        onMouseEnter: () => n(t.key),
        onMouseLeave: s,
        children: [(0, a.jsx)(G.A, { item: t, ringSize: "sm", isPlaying: i, className: Y.nC }), c],
    });
}
function B(e) {
    let { items: t, onPlay: i, onHoverPlay: n } = e,
        [s, r] = l.useState(null),
        c = l.useRef(void 0);
    l.useEffect(() => {
        (0, M.v)();
    }, []);
    let o = l.useCallback(
            (e) => {
                (i?.(), (0, V.A)({ clips: t, startingIndex: e }));
            },
            [t, i],
        ),
        d = l.useCallback(
            (e) => {
                (window.clearTimeout(c.current),
                    (c.current = window.setTimeout(() => {
                        (r(e), n?.());
                    }, 150)));
            },
            [n],
        ),
        u = l.useCallback(() => {
            (window.clearTimeout(c.current), r(null));
        }, []);
    l.useEffect(() => () => window.clearTimeout(c.current), []);
    let [m, ...p] = t;
    if (null == m) return null;
    let f = p.slice(0, 2),
        g = 0 === f.length,
        x = 1 === f.length,
        h = g ? void 0 : m.title;
    return (0, a.jsxs)("div", {
        className: L()(Y.z7, { [Y.J0]: g, [Y.V2]: x }),
        children: [
            (0, a.jsx)(z, {
                item: m,
                isPlaying: s === m.key,
                onPlay: () => o(0),
                onHoverStart: d,
                onHoverEnd: u,
                className: Y.N4,
                children: (0, a.jsx)(O, { title: h }),
            }),
            f.length > 0 &&
                (0, a.jsx)("div", {
                    className: Y.t$,
                    children: f.map((e, t) =>
                        (0, a.jsx)(
                            z,
                            {
                                item: e,
                                isPlaying: s === e.key,
                                onPlay: () => o(t + 1),
                                onHoverStart: d,
                                onHoverEnd: u,
                                className: Y.ZL,
                                children: (0, a.jsx)(O, { title: x ? e.title : void 0 }),
                            },
                            e.key,
                        ),
                    ),
                }),
        ],
    });
}
var q = i(996988),
    J = i(4431);
function F(e) {
    let { items: t, onViewAll: i, className: n } = e,
        s = l.useId(),
        { trackUserProfileAction: c } = (0, h.NJ)(),
        { themeType: o } = (0, w.E)(),
        d = o === q.d.SIDEBAR,
        u = l.useRef(!1);
    function m() {
        (c({ action: "PRESS_CLIPS_WIDGET_PREVIEW", widgetType: r.x.CLIPS_GALLERY }), i());
    }
    l.useEffect(() => {
        u.current || (c({ action: "VIEW_CLIPS_WIDGET_PREVIEW", widgetType: r.x.CLIPS_GALLERY }), (u.current = !0));
    }, [c]);
    let p = l.useCallback(() => {
            c({ action: "PRESS_PLAY_CLIP", widgetType: r.x.CLIPS_GALLERY });
        }, [c]),
        f = l.useCallback(() => {
            c({ action: "HOVER_PLAY_CLIP", widgetType: r.x.CLIPS_GALLERY });
        }, [c]),
        g = (0, a.jsx)(A.D, {
            variant: d ? "body-sm/medium" : "body-xs/medium",
            color: "text-strong",
            id: s,
            children: U.intl.string(W.default.zY8Ghg),
        }),
        x = (0, a.jsx)(B, { items: t, onPlay: p, onHoverPlay: f }),
        E = 1 === t.length,
        I = E ? t[0].title?.trim() : void 0;
    return (0, a.jsx)("section", {
        "aria-labelledby": s,
        children: (0, a.jsxs)(k.A.Overlay, {
            className: L()(J.kL, E && J.oE, n),
            children: [
                E
                    ? (0, a.jsxs)(P.D, {
                          className: J.XL,
                          "aria-label": U.intl.string(U.t.rUEjBe),
                          onClick: m,
                          children: [
                              g,
                              null != I &&
                                  "" !== I &&
                                  (0, a.jsx)(S.E, {
                                      variant: "body-xs/normal",
                                      color: "interactive-text-default",
                                      className: J.ID,
                                      children: (0, a.jsx)(R.A, { children: I }),
                                  }),
                          ],
                      })
                    : (0, a.jsxs)("div", {
                          className: J.wx,
                          children: [
                              g,
                              (0, a.jsx)(_.Q, {
                                  variant: "secondary",
                                  textVariant: "body-xs/medium",
                                  onClick: m,
                                  text: U.intl.string(U.t.rUEjBe),
                              }),
                          ],
                      }),
                x,
            ],
        }),
    });
}
var Q = i(321108),
    K = i(580065);
function $(e) {
    var t;
    let i,
        { widgets: n = [], onClick: s, className: r } = e,
        { trackUserProfileAction: c } = (0, h.NJ)(),
        o =
            ((t = n.filter((e) => e instanceof E.R)),
            (i = (0, p.A)(t.map((e) => e.applicationId))),
            (0, l.useMemo)(
                () =>
                    Object.fromEntries(
                        i
                            .filter(x.Vq)
                            .map((e) => [e.id, e.getCanonicalGameId()])
                            .filter((e) => {
                                let [t, i] = e;
                                return null != i;
                            }),
                    ),
                [i],
            )),
        d = (0, l.useMemo)(
            () => [
                ...new Set(
                    n
                        .map((e) =>
                            e instanceof j.Yy
                                ? e.games.map((e) => e.gameId)
                                : e instanceof E.R
                                  ? o[e.applicationId]
                                  : void 0,
                        )
                        .filter(x.Vq)
                        .flat(),
                ),
            ],
            [n, o],
        ),
        { themeType: u } = (0, w.E)(),
        m = u === q.d.SIDEBAR,
        f = (0, l.useRef)(!1),
        g = (0, Q.A)(d),
        I = (0, l.useMemo)(
            () =>
                g
                    .map((e) => ({ image: e.getIconURL(48) ?? "", name: e.name }))
                    .filter((e) => "" !== e.image)
                    .slice(0, 4),
            [g],
        );
    return (
        (0, l.useEffect)(() => {
            0 === I.length || f.current || (c({ action: "VIEW_GAME_WIDGET_BREADCRUMB" }), (f.current = !0));
        }, [c, I.length]),
        (0, a.jsx)(P.D, {
            "aria-label": U.intl.string(U.t.JjiwFx),
            onClick: () => {
                (c({ action: "PRESS_GAME_WIDGET_BREADCRUMB" }), s());
            },
            className: K.QF,
            children: (0, a.jsxs)(k.A.Overlay, {
                className: L()(K.WH, r),
                children: [
                    (0, a.jsx)(S.E, {
                        variant: m ? "body-sm/medium" : "body-xs/medium",
                        color: "text-strong",
                        children: U.intl.string(U.t.JjiwFx),
                    }),
                    (0, a.jsx)("div", {
                        className: K.Pt,
                        children: I.map((e, t) =>
                            (0, a.jsx)(
                                X,
                                {
                                    iconUrl: e.image,
                                    name: e.name,
                                    displayCount: t === I.length - 1 && d.length > 4,
                                    gameCount: d.length - I.length,
                                },
                                t,
                            ),
                        ),
                    }),
                ],
            }),
        })
    );
}
function X(e) {
    let { iconUrl: t, name: i, displayCount: l, gameCount: n } = e;
    return (0, a.jsxs)("div", {
        className: K.Kk,
        children: [
            (0, a.jsx)("img", { className: L()({ [K.um]: l }), src: t, alt: i }),
            l &&
                (0, a.jsx)("div", {
                    className: K.pp,
                    children: (0, a.jsxs)(S.E, { variant: "body-xs/medium", className: K.gq, children: ["+", n] }),
                }),
        ],
    });
}
var Z = i(518477);
function ee(e) {
    let { user: t, widgets: i = [], ...y } = e,
        {
            openModal: L,
            onExpand: R,
            openClipsGallery: A,
        } = (function (e) {
            let { onOpenUserProfileModal: t } = e,
                { analyticsLocations: i } = (0, o.Ay)(),
                { trackUserProfileAction: a } = (0, h.NJ)(),
                n = l.useCallback(() => {
                    t?.({ tabSection: Z.RP.WIDGETS });
                }, [t]),
                s = l.useCallback(() => {
                    (a({ action: "PRESS_SHOW_MORE_WIDGETS", analyticsLocations: i }), n());
                }, [a, i, n]);
            return {
                openModal: n,
                onExpand: s,
                openClipsGallery: l.useCallback(() => {
                    t?.({ tabSection: Z.RP.WIDGETS, scrollTarget: r.x.CLIPS_GALLERY });
                }, [t]),
            };
        })({ user: t, widgets: i, ...y }),
        P = v.useConfig({ location: "UserProfileStackedWidgetPreviews" }).enabled,
        S = l.useMemo(() => i.filter((e) => e instanceof E.R), [i]),
        _ = l.useMemo(() => S.map((e) => e.applicationId), [S]),
        k = (0, p.A)(_),
        w = l.useMemo(() => new Map(k.filter(x.Vq).map((e) => [e.id, e])), [k]),
        N = (0, m.A)(_),
        M = l.useMemo(() => new Map(N.map((e) => [e.application_id, e])), [N]),
        { data: G } = (0, f.P)(t.id),
        T = l.useMemo(() => new Map(G?.map((e) => [e.application_id, e])), [G]),
        V = (0, c.bG)([g.default], () => g.default.locale),
        W = (0, c.cf)([u.A], () => Object.fromEntries(S.map((e) => [e.applicationId, u.A.getAssets(e.applicationId)]))),
        Y = l.useMemo(
            () =>
                0 === w.size || 0 === M.size || 0 === T.size
                    ? null
                    : new Map(
                          S.map((e) => {
                              let t = w.get(e.applicationId),
                                  i = M.get(e.applicationId),
                                  a = T.get(e.applicationId);
                              if (null == t || null == i || null == a) return null;
                              let l = i.surfaces;
                              if (null == l || null == l[s.m.MINI_PROFILE]) return null;
                              let r = (0, n.VG)(a.profile),
                                  c = Object.values(W[e.applicationId] ?? {}).filter(x.Vq);
                              return [e, { surfaceConfigs: i.surfaces, data: r, application: t, assets: c }];
                          }).filter(x.Vq),
                      ),
            [S, w, M, T, W],
        ),
        H = l.useCallback(
            (e) => {
                let t = [],
                    l = !1;
                for (let n of i)
                    if (n instanceof E.R) {
                        let i = Y?.get(n);
                        if (null == i) continue;
                        t.push(
                            (0, a.jsx)(
                                b.A,
                                {
                                    application: i.application,
                                    rendererProps: {
                                        locale: V,
                                        surfaceConfigs: i.surfaceConfigs,
                                        isLoading: !1,
                                        hasIdentity: !0,
                                        resolutionContext: {
                                            data: i.data,
                                            applicationAssets: i.assets,
                                            getApplicationAssetUrl: (e) =>
                                                (0, d.Q)(n.applicationId, e, e.metadata.width),
                                            localizedStrings: [],
                                        },
                                    },
                                    onClick: L,
                                    ...e,
                                },
                                `application-widget-${n.applicationId}`,
                            ),
                        );
                    } else if (n instanceof j.Yy && !l)
                        (t.push((0, a.jsx)($, { widgets: i, onClick: L, ...e }, "collection-breadcrumb")), (l = !0));
                    else if (n instanceof I.kM) {
                        if (!P) continue;
                        let i = n.clips
                            .flatMap((e) =>
                                "saved" === e.status
                                    ? [
                                          {
                                              status: "saved",
                                              key: e.id,
                                              gameId: e.gameId,
                                              videoURL: e.videoURL,
                                              thumbnailURL: e.thumbnailURL,
                                              spritesheetImageURL: e.spritesheetImageURL,
                                              spritesheetVttURL: e.spritesheetVttURL,
                                              title: e.title,
                                          },
                                      ]
                                    : [],
                            )
                            .filter(D.Kg);
                        if (0 === i.length) continue;
                        t.push((0, a.jsx)(F, { items: i, onViewAll: A, ...e }, n.id ?? "clips-gallery-widget"));
                    }
                return t;
            },
            [i, L, Y, V, P, A],
        );
    return 0 === i.length ? null : (0, a.jsx)(C.A, { renderCards: H, heading: U.intl.string(U.t.Y55Tua), onExpand: R });
}
