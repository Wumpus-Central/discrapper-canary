t.d(n, { A: () => ex });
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
    x = t(339350),
    f = t(43990),
    h = t(331322),
    p = t(534514),
    j = t(192308),
    I = t(404778),
    v = t(477782),
    C = t(687966),
    b = t(793574),
    A = t(688810),
    E = t(660298),
    y = t(284460),
    N = t(531913),
    k = t(417270),
    P = t(80291),
    T = t(146587),
    D = t(429913),
    w = t(38145),
    _ = t(100663),
    R = t(316980),
    M = t(881116),
    W = t(260498),
    S = t(95264),
    O = t(872587),
    G = t(325137),
    L = t(964349),
    U = t(215380),
    F = t(870771);
let H = F.HL;
function z(e) {
    let { user: n, application: t, guildId: r } = e,
        a = (0, G.A)(null, "ConjureProfileWidgetAttribution"),
        { creator: s, project: o, isSettled: d } = (0, R.A)(a ? t : null, null, a),
        c = null != o && (0, W.H_)(o) ? o : null,
        g = i.useCallback(() => {
            null != s && ((0, w.M)(), (0, _.openUserProfileModal)({ userId: s.id, guildId: r }));
        }, [s, r]),
        x = i.useCallback(() => {
            null != c && ((0, w.M)(), (0, S.A)(c, r));
        }, [c, r]),
        h = i.useCallback(() => {
            (0, O.A)(null);
        }, []);
    if (!a) return null;
    let p = null != s ? (0, l.jsx)(M.A, { profileWidget: !0, creator: s, guildId: r, color: "text-subtle" }) : null;
    return (0, l.jsxs)("div", {
        className: F.qr,
        children: [
            (0, l.jsx)("div", {
                className: F.V2,
                children: (0, l.jsx)("div", {
                    className: F.xL,
                    children:
                        null == s
                            ? d &&
                              (0, l.jsx)(u.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  lineClamp: 1,
                                  children: T.intl.string(U.default.BUJbp3),
                              })
                            : s.id === n.id
                              ? (0, l.jsx)("div", { className: F.RM, children: p })
                              : (0, l.jsx)(m.D, { className: F.Dw, onClick: g, children: p }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: F.o1,
                children: [
                    null != c
                        ? (0, l.jsx)(f.$, {
                              variant: "primary",
                              size: "sm",
                              text: T.intl.string(U.default.XWgAfc),
                              onClick: x,
                          })
                        : null,
                    (0, l.jsx)(L.A, { text: T.intl.string(U.default["wjP/aC"]), variant: "secondary", onClick: h }),
                ],
            }),
        ],
    });
}
var B = t(90947),
    K = t(9578),
    q = t(421682),
    J = t(147930);
function V(e) {
    let { href: n, className: t, children: i } = e;
    return (0, l.jsx)(K.A, {
        className: t,
        href: n,
        title: n,
        onClick: (e) => (e?.stopPropagation(), e?.preventDefault(), (0, q.h)({ href: n, shouldConfirm: !0 }), !0),
        children: i,
    });
}
function Y(e) {
    let { rendererProps: n, interactive: t, widgetName: r } = e,
        { surfaceConfigs: a, resolutionContext: d, hasIdentity: c, showPlaceholders: u } = n,
        g = a[o.m.WIDGET_TOP],
        m = a[o.m.WIDGET_BOTTOM],
        x = (0, B.JP)(d),
        f = !0 === u || (0, B.z)(a, x, c),
        h = null != g && (0, B.S6)(g, x, f),
        p = null != m && (0, B.S6)(m, x, f),
        j = i.useCallback((e, n) => (0, y.hO)(e, { noStyleAndInteraction: n?.plain === !0 || !t }), [t]),
        I = t ? V : void 0;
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
                    showSkeletons: f,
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
                    showSkeletons: f,
                }),
        ],
    });
}
var Z = t(5960),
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
                                (0, l.jsx)(x.HourglassIcon, { size: "xxs" }),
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
                            buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, l.jsx)(em, {
                              heading: T.intl.string(T.t["9WarGY"]),
                              content: T.intl.string(T.t.qgxnKe),
                              buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.vD60Pv), onClick: o }),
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
let ex = Object.assign(
    function (e) {
        let n,
            {
                user: t,
                widget: r,
                disableCTA: x,
                disableCTAActions: f,
                cta: h,
                previewHeader: p,
                subtle: w = !1,
                embedded: _ = !1,
                allowEditing: R,
                disableInteraction: M,
                index: W,
                trailingContent: S,
                interactiveLinks: O = !1,
            } = e,
            G = (function (e) {
                let { trackUserProfileAction: n } = (0, ei.NJ)(),
                    { user: t, widget: r, cta: s } = e,
                    o = (0, c.bG)([el.default], () => el.default.getId()) === t.id,
                    x = (0, D.h)(r.applicationId),
                    f = x?.getIconURL(16),
                    h = (function (e) {
                        let n = e?.getCanonicalGameId(),
                            { data: t } = (0, et.I)(n);
                        return t;
                    })(x),
                    p = (0, $.GV)(),
                    j = (0, ed.Z)(r.id),
                    { primaryColor: I } = (0, ea.E)(),
                    v = (0, en.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: ee.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: t.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: C,
                        hasAlreadyLinked: y,
                        canStartAuthorization: N,
                        startAuthorization: k,
                        token: P,
                    } = (0, E.RD)(x),
                    { analyticsLocations: w } = (0, A.Ay)(b.A.USER_PROFILE_APPLICATION_WIDGET),
                    _ = i.useCallback(() => {
                        N &&
                            (n({
                                action: y
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: r.applicationId,
                            }),
                            k({ analyticsLocations: w }));
                    }, [N, y, k, n, r.applicationId, w]),
                    R = null == s && C && !y && N,
                    M =
                        null == s &&
                        C &&
                        y &&
                        N &&
                        null != P &&
                        !Array.from(d._.APPLICATION_IDENTITIES_SCOPES).some((e) => P.scopes.includes(e)) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER_PRESENCE),
                    W = (0, l.jsxs)(l.Fragment, {
                        children: [
                            null != f
                                ? (0, l.jsx)("img", { className: eu.Z2, src: f, width: 16, height: 16, alt: "" })
                                : null == x
                                  ? (0, l.jsx)("span", { className: eu.qP })
                                  : null,
                            (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: x?.name != null ? x.name : (0, l.jsx)("div", { className: eu.jC }),
                            }),
                            j &&
                                (0, l.jsx)(g.N, {
                                    variant: null != I ? "neutral" : "primary",
                                    "aria-label": T.intl.string(T.t.ceMCll),
                                }),
                        ],
                    }),
                    S =
                        null == h
                            ? (0, l.jsx)("div", { id: p, className: eu.qd, children: W })
                            : (0, l.jsx)(m.D, { id: p, className: a()(eu.qd, eu.vk), onClick: v, children: W });
                return {
                    isCurrentUser: o,
                    application: x,
                    game: h,
                    openGameProfileModal: v,
                    handleConnect: _,
                    showConnectCta: R,
                    showReconnectCta: M,
                    headerTitle: S,
                    labelId: p,
                    isGame: x?.getCanonicalGameId() != null,
                };
            })(e),
            L = (0, N.A)(t.id, r.applicationId),
            U = e.rendererProps ?? L,
            F = (0, Z.A)(r.applicationId, G.isCurrentUser),
            B = (function (e, n) {
                let { pending: t, refresh: i } = (0, P.A)(e);
                return n
                    ? (0, l.jsx)(v.Dr, {
                          id: "application-widget-refresh",
                          label: T.intl.string(T.t.wzzjk9),
                          leadingAccessory: { type: "icon", icon: k.RetryIcon },
                          disabled: t,
                          action: i,
                      })
                    : null;
            })(r.applicationId, !0 === F && !0 !== M),
            K =
                O ||
                (function (e) {
                    let { disableInteraction: n } = e;
                    return !0 !== n;
                })(e)
                    ? y.hO
                    : void 0,
            q = U.surfaceConfigs[o.m.WIDGET_TOP],
            J = U.surfaceConfigs[o.m.WIDGET_BOTTOM],
            { application: V } = G,
            em = V?.conjureProjectId != null,
            ex = (0, er.L0)(U.surfaceConfigs),
            ef = (0, Q.A)({ id: r.applicationId, label: T.intl.string(T.t["+NP/b2"]) }),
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
                projectId: V?.conjureProjectId,
                shouldFetch: em && !0 !== M && null == p,
                entryPoint: "profile_widget",
                location: "UserProfileApplicationWidget",
                wrapOpen: eh,
            }),
            ej = em && !G.isCurrentUser && !0 !== M && null == p,
            eI = null == p && null != K;
        if (ex)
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
                                children: V?.name ?? (0, l.jsx)("span", { className: eu.jC }),
                            }),
                        }),
                    (0, l.jsx)(Y, { rendererProps: U, interactive: eI, widgetName: V?.name ?? "" }),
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
        let ev = p?.title ?? (ex ? (V?.name ?? (0, l.jsx)("span", { className: eu.jC })) : void 0),
            eC = (0, l.jsxs)(l.Fragment, { children: [ep, B, ef] }),
            eb =
                p?.action ??
                (ex && G.isCurrentUser && R
                    ? (0, l.jsx)(eo.v, { widget: r, additionalMenuItems: eC }, "manage")
                    : void 0);
        return (0, l.jsxs)(ec.A, {
            userId: t.id,
            widget: r,
            allowEditing: R,
            disableInteraction: M,
            index: W,
            trailingContent: S,
            className: a()(eu.Y5, { [eu.Ph]: ex && null == p, [H]: ej, [eu.aK]: w, [eu.VH]: null != p, [eu.F9]: _ }),
            headerClassName: null != p ? eu.yl : ex ? eu.Mc : eu.JE,
            headerTitle:
                null != ev
                    ? "string" == typeof ev
                        ? (0, l.jsx)(u.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: ev,
                          })
                        : ev
                    : void 0,
            headerActionButtons: null != eb ? [eb] : void 0,
            labelId: null != ev ? void 0 : G.labelId,
            additionalManageWidgetMenuItems: (0, l.jsxs)(l.Fragment, {
                children: [
                    null != G.game
                        ? (0, l.jsx)(v.Dr, {
                              id: "view-game-profile",
                              label: T.intl.string(T.t.ajHoOr),
                              leadingAccessory: { type: "icon", icon: C.GameControllerIcon },
                              action: G.openGameProfileModal,
                          })
                        : null,
                    eC,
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
                    disableCTA: x,
                    disableCTAActions: !0 === f || !1 !== F,
                    cta: h,
                }),
                ej && (0, l.jsx)(z, { user: t, application: V, guildId: e.guildId ?? null }),
            ],
        });
    },
    { Cta: em },
);
