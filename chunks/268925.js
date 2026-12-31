t.d(n, { A: () => ef });
var l = t(477900),
    i = t(582128),
    r = t(503698),
    a = t.n(r),
    s = t(297161),
    o = t(598748),
    d = t(179771),
    c = t(855986),
    u = t(834730),
    g = t(329921),
    m = t(939249),
    f = t(339350),
    x = t(43990),
    h = t(331322),
    p = t(534514),
    j = t(192308),
    I = t(404778),
    C = t(477782),
    v = t(687966),
    b = t(793574),
    A = t(688810),
    E = t(660298),
    k = t(284460),
    y = t(531913),
    N = t(417270),
    P = t(80291),
    T = t(146587),
    D = t(429913),
    w = t(152367),
    _ = t(38145),
    M = t(100663),
    R = t(316980),
    O = t(995377),
    W = t(260498),
    S = t(32639),
    G = t(95264),
    L = t(325137),
    U = t(215380),
    F = t(870771);
let H = F.HL;
function z(e) {
    let { user: n, application: t, guildId: r } = e,
        a = (0, L.A)(null, "ConjureProfileWidgetAttribution"),
        { creator: s, originalCreator: o, project: d, editProject: c, isSettled: u } = (0, R.A)(a ? t : null, null, a),
        g = null == c && null != d && (0, W.H_)(d) ? d : null,
        m = i.useCallback(
            (e) => {
                ((0, _.M)(), (0, M.openUserProfileModal)({ userId: e, guildId: r }));
            },
            [r],
        ),
        f = i.useCallback(() => {
            null != s && m(s.id);
        }, [s, m]),
        h = i.useCallback(() => {
            null != o && m(o.id);
        }, [m, o]),
        p = i.useCallback(() => {
            null != c && ((0, _.M)(), (0, S.A)(c, t.id));
        }, [t.id, c]),
        j = i.useCallback(() => {
            null != g && ((0, _.M)(), (0, G.A)(g, r));
        }, [g, r]);
    if (!a) return null;
    let I =
        null != c
            ? (0, l.jsx)(x.$, {
                  size: "sm",
                  variant: "secondary",
                  icon: w.MagicWandIcon,
                  text: T.intl.string(T.t.bt75uw),
                  onClick: p,
              })
            : null != g
              ? (0, l.jsx)(x.$, { variant: "primary", size: "sm", text: T.intl.string(U.default.XWgAfc), onClick: j })
              : null;
    return (0, l.jsxs)("div", {
        className: F.qr,
        children: [
            (0, l.jsxs)("div", {
                className: F.al,
                children: [
                    (0, l.jsx)(O.Ay, {
                        creator: s,
                        guildId: r,
                        introGuildId: null,
                        surface: "profile_widget",
                        color: "text-subtle",
                        nameColor: "text-default",
                        onOpenCreatorProfile: f,
                        disableProfileClick: s?.id === n.id,
                        showFallback: u,
                    }),
                    null != s && null != o
                        ? (0, l.jsx)(O.hx, {
                              originalCreator: o,
                              guildId: r,
                              onOpenCreatorProfile: h,
                              disableProfileClick: o.id === n.id,
                          })
                        : null,
                ],
            }),
            null != I ? (0, l.jsx)("div", { className: F.o1, children: I }) : null,
        ],
    });
}
var B = t(90947),
    K = t(9578),
    q = t(421682),
    J = t(147930);
function Y(e) {
    let { href: n, className: t, children: i } = e;
    return (0, l.jsx)(K.A, {
        className: t,
        href: n,
        title: n,
        onClick: (e) => (e?.stopPropagation(), e?.preventDefault(), (0, q.h)({ href: n, shouldConfirm: !0 }), !0),
        children: i,
    });
}
function Z(e) {
    let { rendererProps: n, interactive: t, widgetName: r } = e,
        { surfaceConfigs: a, resolutionContext: d, hasIdentity: c, showPlaceholders: u } = n,
        g = a[o.m.WIDGET_TOP],
        m = a[o.m.WIDGET_BOTTOM],
        f = (0, B.JP)(d),
        x = !0 === u || (0, B.z)(a, f, c),
        h = null != g && (0, B.S6)(g, f, x),
        p = null != m && (0, B.S6)(m, f, x),
        j = i.useCallback((e, n) => (0, k.hO)(e, { noStyleAndInteraction: n?.plain === !0 || !t }), [t]),
        I = t ? Y : void 0;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            h &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_TOP,
                    surfaceConfig: g,
                    renderText: j,
                    renderItemLink: I,
                    widgetName: r,
                    showSkeletons: x,
                }),
            h && p && (0, l.jsx)("div", { className: J.y }),
            p &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_BOTTOM,
                    surfaceConfig: m,
                    renderText: j,
                    renderItemLink: I,
                    widgetName: r,
                    showSkeletons: x,
                }),
        ],
    });
}
var V = t(5960),
    X = t(657391),
    $ = t(915089),
    Q = t(50268),
    ee = t(409626),
    en = t(692969),
    et = t(454908),
    el = t(46653),
    ei = t(183555),
    er = t(142288),
    ea = t(939496),
    es = t(415916),
    eo = t(19333),
    ed = t(527748),
    ec = t(456999),
    eu = t(58266);
function eg(e) {
    let {
        isCurrentUser: n,
        isLoading: t,
        hasData: i,
        isGame: r,
        showConnectCta: a,
        showReconnectCta: s,
        handleConnect: o,
        disableCTA: d,
        disableCTAActions: c,
        cta: g,
    } = e;
    return !n || d
        ? null
        : (c && ((a = !1), (s = !1), (g = void 0)),
          (0, l.jsxs)("div", {
              className: eu.qr,
              children: [
                  t || i || a || s
                      ? null
                      : (0, l.jsxs)("div", {
                            className: eu.o8,
                            children: [
                                (0, l.jsx)(f.HourglassIcon, { size: "xxs" }),
                                (0, l.jsx)(u.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    children: T.intl.string(r ? T.t.z5K4Uv : T.t["dHt+Mt"]),
                                }),
                            ],
                        }),
                  a
                      ? (0, l.jsx)(em, {
                            heading: T.intl.string(T.t.UDPRLO),
                            content: T.intl.string(T.t["OW/2al"]),
                            buttons: (0, l.jsx)(x.$, { text: T.intl.string(T.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, l.jsx)(em, {
                              heading: T.intl.string(T.t["9WarGY"]),
                              content: T.intl.string(T.t.qgxnKe),
                              buttons: (0, l.jsx)(x.$, { text: T.intl.string(T.t.vD60Pv), onClick: o }),
                          })
                        : g,
              ],
          }));
}
function em(e) {
    let n = (0, l.jsxs)(h.B, {
        gap: 4,
        children: [
            e.showSuggestedForYou &&
                (0, l.jsx)(u.E, {
                    variant: "body-xs/medium",
                    color: "text-default",
                    children: T.intl.string(T.t.zMUr6Z),
                }),
            (0, l.jsx)(p.D, { variant: "heading-xs/medium", color: "text-default", children: e.heading }),
            (0, l.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: e.content }),
        ],
    });
    return (0, l.jsxs)(h.B, {
        direction: "horizontal",
        gap: 24,
        padding: 12,
        fullWidth: !1,
        className: eu.lO,
        children: [
            n,
            (0, l.jsx)(h.B, {
                direction: "horizontal",
                gap: 12,
                align: "center",
                justify: "end",
                fullWidth: !1,
                children: e.buttons,
            }),
        ],
    });
}
let ef = Object.assign(
    function (e) {
        let n,
            {
                user: t,
                widget: r,
                disableCTA: f,
                disableCTAActions: x,
                cta: h,
                previewHeader: p,
                subtle: w = !1,
                embedded: _ = !1,
                allowEditing: M,
                disableInteraction: R,
                index: O,
                trailingContent: W,
                interactiveLinks: S = !1,
            } = e,
            G = (function (e) {
                let { trackUserProfileAction: n } = (0, ei.NJ)(),
                    { user: t, widget: r, cta: s } = e,
                    o = (0, c.bG)([el.default], () => el.default.getId()) === t.id,
                    f = (0, D.h)(r.applicationId),
                    x = f?.getIconURL(16),
                    h = (function (e) {
                        let n = e?.getCanonicalGameId(),
                            { data: t } = (0, et.I)(n);
                        return t;
                    })(f),
                    p = (0, $.GV)(),
                    j = (0, ed.Z)(r.id),
                    { primaryColor: I } = (0, ea.E)(),
                    C = (0, en.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: ee.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: t.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: v,
                        hasAlreadyLinked: k,
                        canStartAuthorization: y,
                        startAuthorization: N,
                        token: P,
                    } = (0, E.RD)(f),
                    { analyticsLocations: w } = (0, A.Ay)(b.A.USER_PROFILE_APPLICATION_WIDGET),
                    _ = i.useCallback(() => {
                        y &&
                            (n({
                                action: k
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: r.applicationId,
                            }),
                            N({ analyticsLocations: w }));
                    }, [y, k, N, n, r.applicationId, w]),
                    M = null == s && v && !k && y,
                    R =
                        null == s &&
                        v &&
                        k &&
                        y &&
                        null != P &&
                        !Array.from(d._.APPLICATION_IDENTITIES_SCOPES).some((e) => P.scopes.includes(e)) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER_PRESENCE),
                    O = (0, l.jsxs)(l.Fragment, {
                        children: [
                            null != x
                                ? (0, l.jsx)("img", { className: eu.Z2, src: x, width: 16, height: 16, alt: "" })
                                : null == f
                                  ? (0, l.jsx)("span", { className: eu.qP })
                                  : null,
                            (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: f?.name != null ? f.name : (0, l.jsx)("div", { className: eu.jC }),
                            }),
                            j &&
                                (0, l.jsx)(g.N, {
                                    variant: null != I ? "neutral" : "primary",
                                    "aria-label": T.intl.string(T.t.ceMCll),
                                }),
                        ],
                    }),
                    W =
                        null == h
                            ? (0, l.jsx)("div", { id: p, className: eu.qd, children: O })
                            : (0, l.jsx)(m.D, { id: p, className: a()(eu.qd, eu.vk), onClick: C, children: O });
                return {
                    isCurrentUser: o,
                    application: f,
                    game: h,
                    openGameProfileModal: C,
                    handleConnect: _,
                    showConnectCta: M,
                    showReconnectCta: R,
                    headerTitle: W,
                    labelId: p,
                    isGame: f?.getCanonicalGameId() != null,
                };
            })(e),
            L = (0, y.A)(t.id, r.applicationId),
            U = e.rendererProps ?? L,
            F = (0, V.A)(r.applicationId, G.isCurrentUser),
            B = (function (e, n) {
                let { pending: t, refresh: i } = (0, P.A)(e);
                return n
                    ? (0, l.jsx)(C.Dr, {
                          id: "application-widget-refresh",
                          label: T.intl.string(T.t.wzzjk9),
                          leadingAccessory: { type: "icon", icon: N.RetryIcon },
                          disabled: t,
                          action: i,
                      })
                    : null;
            })(r.applicationId, !0 === F && !0 !== R),
            K =
                S ||
                (function (e) {
                    let { disableInteraction: n } = e;
                    return !0 !== n;
                })(e)
                    ? k.hO
                    : void 0,
            q = U.surfaceConfigs[o.m.WIDGET_TOP],
            J = U.surfaceConfigs[o.m.WIDGET_BOTTOM],
            { application: Y } = G,
            em = Y?.conjureProjectId != null,
            ef = (0, er.L0)(U.surfaceConfigs),
            ex = (0, Q.A)({ id: r.applicationId, label: T.intl.string(T.t["+NP/b2"]) }),
            eh = i.useCallback(
                (e) => {
                    (0, es.Ay)(G.isCurrentUser, () => {
                        ((0, j.s7)(), e());
                    });
                },
                [G.isCurrentUser],
            ),
            ep = (0, X.A)({
                applicationId: r.applicationId,
                projectId: Y?.conjureProjectId,
                shouldFetch: em && !0 !== R && null == p,
                entryPoint: "profile_widget",
                location: "UserProfileApplicationWidget",
                wrapOpen: eh,
            }),
            ej = em && !G.isCurrentUser && !0 !== R && null == p,
            eI = null == p && null != K;
        if (ef)
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    null != p &&
                        (0, l.jsx)("div", {
                            className: eu.F5,
                            children: (0, l.jsx)(u.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: Y?.name ?? (0, l.jsx)("span", { className: eu.jC }),
                            }),
                        }),
                    (0, l.jsx)(Z, { rendererProps: U, interactive: eI, widgetName: Y?.name ?? "" }),
                ],
            });
        else {
            if (null == q || null == J) return null;
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(s.kH, {
                        ...U,
                        surface: o.m.WIDGET_TOP,
                        surfaceConfig: q,
                        header: G.headerTitle,
                        renderText: null != p ? void 0 : K,
                    }),
                    (0, l.jsx)(I.c, {}),
                    (0, l.jsx)(s.kH, {
                        ...U,
                        surface: o.m.WIDGET_BOTTOM,
                        surfaceConfig: J,
                        renderText: null != p ? void 0 : K,
                    }),
                ],
            });
        }
        let eC = p?.title ?? (ef ? (Y?.name ?? (0, l.jsx)("span", { className: eu.jC })) : void 0),
            ev = (0, l.jsxs)(l.Fragment, { children: [ep, B, ex] }),
            eb =
                p?.action ??
                (ef && G.isCurrentUser && M
                    ? (0, l.jsx)(eo.v, { widget: r, additionalMenuItems: ev }, "manage")
                    : void 0);
        return (0, l.jsxs)(ec.A, {
            userId: t.id,
            widget: r,
            allowEditing: M,
            disableInteraction: R,
            index: O,
            trailingContent: W,
            className: a()(eu.Y5, { [eu.Ph]: ef && null == p, [H]: ej, [eu.aK]: w, [eu.VH]: null != p, [eu.F9]: _ }),
            headerClassName: null != p ? eu.yl : ef ? eu.Mc : eu.JE,
            headerTitle:
                null != eC
                    ? "string" == typeof eC
                        ? (0, l.jsx)(u.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: eC,
                          })
                        : eC
                    : void 0,
            headerActionButtons: null != eb ? [eb] : void 0,
            labelId: null != eC ? void 0 : G.labelId,
            additionalManageWidgetMenuItems: (0, l.jsxs)(l.Fragment, {
                children: [
                    null != G.game
                        ? (0, l.jsx)(C.Dr, {
                              id: "view-game-profile",
                              label: T.intl.string(T.t.ajHoOr),
                              leadingAccessory: { type: "icon", icon: v.GameControllerIcon },
                              action: G.openGameProfileModal,
                          })
                        : null,
                    ev,
                ],
            }),
            children: [
                null != p ? (0, l.jsx)("div", { className: eu.Rd, children: n }) : n,
                (0, l.jsx)(eg, {
                    isCurrentUser: G.isCurrentUser,
                    isLoading: U.isLoading,
                    hasData: U.hasIdentity,
                    isGame: G.isGame,
                    showConnectCta: G.showConnectCta,
                    showReconnectCta: G.showReconnectCta,
                    handleConnect: G.handleConnect,
                    disableCTA: f,
                    disableCTAActions: !0 === x || !1 !== F,
                    cta: h,
                }),
                ej && (0, l.jsx)(z, { user: t, application: Y, guildId: e.guildId ?? null }),
            ],
        });
    },
    { Cta: em },
);
