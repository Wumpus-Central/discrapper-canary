t.d(n, { A: () => ep });
var l = t(477900),
    i = t(582128),
    a = t(503698),
    r = t.n(a),
    s = t(297161),
    o = t(598748),
    d = t(179771),
    c = t(855986),
    u = t(834730),
    m = t(329921),
    g = t(939249),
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
    N = t(284460),
    y = t(531913),
    k = t(417270),
    P = t(80291),
    T = t(146587),
    D = t(429913),
    w = t(97808),
    _ = t(778712),
    R = t(38145),
    M = t(100663),
    S = t(427262),
    W = t(316980),
    O = t(881116),
    G = t(260498),
    L = t(95264),
    U = t(872587),
    F = t(325137),
    H = t(964349),
    z = t(215380),
    B = t(870771);
let K = B.HL;
function q(e) {
    let { user: n, application: t, guildId: a } = e,
        r = (0, F.A)(null, "ConjureProfileWidgetAttribution"),
        { creator: s, originalCreator: o, project: d, isSettled: c } = (0, W.A)(r ? t : null, null, r),
        m = null != d && (0, G.H_)(d) ? d : null,
        x = i.useCallback(
            (e) => {
                ((0, R.M)(), (0, M.openUserProfileModal)({ userId: e, guildId: a }));
            },
            [a],
        ),
        h = i.useCallback(() => {
            null != s && x(s.id);
        }, [s, x]),
        p = i.useCallback(() => {
            null != m && ((0, R.M)(), (0, L.A)(m, a));
        }, [m, a]),
        j = i.useCallback(() => {
            (0, U.A)(null);
        }, []);
    if (!r) return null;
    let I = null != s ? (0, l.jsx)(O.A, { profileWidget: !0, creator: s, guildId: a, color: "text-subtle" }) : null,
        v = (e, t) => {
            let i = (0, l.jsx)(
                u.E,
                { tag: "span", variant: "body-sm/medium", color: "text-subtle", children: (0, S.mG)(e) },
                t,
            );
            return e.id === n.id
                ? i
                : (0, l.jsx)(g.D, { tag: "span", className: B.U1, onClick: () => x(e.id), children: i }, t);
        };
    return (0, l.jsxs)("div", {
        className: B.qr,
        children: [
            (0, l.jsx)("div", {
                className: B.V2,
                children: (0, l.jsx)("div", {
                    className: B.xL,
                    children:
                        null == s
                            ? c &&
                              (0, l.jsx)(u.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  lineClamp: 1,
                                  children: T.intl.string(z.default.BUJbp3),
                              })
                            : null != o
                              ? (0, l.jsxs)("div", {
                                    className: B.RM,
                                    children: [
                                        (0, l.jsx)(w.eu, {
                                            src: s.getAvatarURL(a, 48),
                                            size: _._3.SIZE_24,
                                            "aria-hidden": !0,
                                        }),
                                        (0, l.jsx)(u.E, {
                                            variant: "body-sm/normal",
                                            color: "text-subtle",
                                            lineClamp: 1,
                                            children: T.intl.format(z.default.UjN3eF, {
                                                name: v(s, "name"),
                                                originalName: v(o, "originalName"),
                                            }),
                                        }),
                                    ],
                                })
                              : s.id === n.id
                                ? (0, l.jsx)("div", { className: B.RM, children: I })
                                : (0, l.jsx)(g.D, { className: B.Dw, onClick: h, children: I }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: B.o1,
                children: [
                    null != m
                        ? (0, l.jsx)(f.$, {
                              variant: "primary",
                              size: "sm",
                              text: T.intl.string(z.default.XWgAfc),
                              onClick: p,
                          })
                        : null,
                    (0, l.jsx)(H.A, { text: T.intl.string(z.default["wjP/aC"]), variant: "secondary", onClick: j }),
                ],
            }),
        ],
    });
}
var J = t(90947),
    Z = t(9578),
    V = t(421682),
    Y = t(147930);
function X(e) {
    let { href: n, className: t, children: i } = e;
    return (0, l.jsx)(Z.A, {
        className: t,
        href: n,
        title: n,
        onClick: (e) => (e?.stopPropagation(), e?.preventDefault(), (0, V.h)({ href: n, shouldConfirm: !0 }), !0),
        children: i,
    });
}
function $(e) {
    let { rendererProps: n, interactive: t, widgetName: a } = e,
        { surfaceConfigs: r, resolutionContext: d, hasIdentity: c, showPlaceholders: u } = n,
        m = r[o.m.WIDGET_TOP],
        g = r[o.m.WIDGET_BOTTOM],
        x = (0, J.JP)(d),
        f = !0 === u || (0, J.z)(r, x, c),
        h = null != m && (0, J.S6)(m, x, f),
        p = null != g && (0, J.S6)(g, x, f),
        j = i.useCallback((e, n) => (0, N.hO)(e, { noStyleAndInteraction: n?.plain === !0 || !t }), [t]),
        I = t ? X : void 0;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            h &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_TOP,
                    surfaceConfig: m,
                    renderText: j,
                    renderItemLink: I,
                    widgetName: a,
                    showSkeletons: f,
                }),
            h && p && (0, l.jsx)("div", { className: Y.y }),
            p &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_BOTTOM,
                    surfaceConfig: g,
                    renderText: j,
                    renderItemLink: I,
                    widgetName: a,
                    showSkeletons: f,
                }),
        ],
    });
}
var Q = t(5960),
    ee = t(657391),
    en = t(915089),
    et = t(50268),
    el = t(409626),
    ei = t(692969),
    ea = t(454908),
    er = t(46653),
    es = t(183555),
    eo = t(142288),
    ed = t(939496),
    ec = t(415916),
    eu = t(19333),
    em = t(527748),
    eg = t(456999),
    ex = t(58266);
function ef(e) {
    let {
        isCurrentUser: n,
        isLoading: t,
        hasData: i,
        isGame: a,
        showConnectCta: r,
        showReconnectCta: s,
        handleConnect: o,
        disableCTA: d,
        disableCTAActions: c,
        cta: m,
    } = e;
    return !n || d
        ? null
        : (c && ((r = !1), (s = !1), (m = void 0)),
          (0, l.jsxs)("div", {
              className: ex.qr,
              children: [
                  t || i || r || s
                      ? null
                      : (0, l.jsxs)("div", {
                            className: ex.o8,
                            children: [
                                (0, l.jsx)(x.HourglassIcon, { size: "xxs" }),
                                (0, l.jsx)(u.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    children: T.intl.string(a ? T.t.z5K4Uv : T.t["dHt+Mt"]),
                                }),
                            ],
                        }),
                  r
                      ? (0, l.jsx)(eh, {
                            heading: T.intl.string(T.t.UDPRLO),
                            content: T.intl.string(T.t["OW/2al"]),
                            buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, l.jsx)(eh, {
                              heading: T.intl.string(T.t["9WarGY"]),
                              content: T.intl.string(T.t.qgxnKe),
                              buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.vD60Pv), onClick: o }),
                          })
                        : m,
              ],
          }));
}
function eh(e) {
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
        className: ex.lO,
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
let ep = Object.assign(
    function (e) {
        let n,
            {
                user: t,
                widget: a,
                disableCTA: x,
                disableCTAActions: f,
                cta: h,
                previewHeader: p,
                subtle: w = !1,
                embedded: _ = !1,
                allowEditing: R,
                disableInteraction: M,
                index: S,
                trailingContent: W,
                interactiveLinks: O = !1,
            } = e,
            G = (function (e) {
                let { trackUserProfileAction: n } = (0, es.NJ)(),
                    { user: t, widget: a, cta: s } = e,
                    o = (0, c.bG)([er.default], () => er.default.getId()) === t.id,
                    x = (0, D.h)(a.applicationId),
                    f = x?.getIconURL(16),
                    h = (function (e) {
                        let n = e?.getCanonicalGameId(),
                            { data: t } = (0, ea.I)(n);
                        return t;
                    })(x),
                    p = (0, en.GV)(),
                    j = (0, em.Z)(a.id),
                    { primaryColor: I } = (0, ed.E)(),
                    v = (0, ei.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: el.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: t.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: C,
                        hasAlreadyLinked: N,
                        canStartAuthorization: y,
                        startAuthorization: k,
                        token: P,
                    } = (0, E.RD)(x),
                    { analyticsLocations: w } = (0, A.Ay)(b.A.USER_PROFILE_APPLICATION_WIDGET),
                    _ = i.useCallback(() => {
                        y &&
                            (n({
                                action: N
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: a.applicationId,
                            }),
                            k({ analyticsLocations: w }));
                    }, [y, N, k, n, a.applicationId, w]),
                    R = null == s && C && !N && y,
                    M =
                        null == s &&
                        C &&
                        N &&
                        y &&
                        null != P &&
                        !Array.from(d._.APPLICATION_IDENTITIES_SCOPES).some((e) => P.scopes.includes(e)) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER_PRESENCE),
                    S = (0, l.jsxs)(l.Fragment, {
                        children: [
                            null != f
                                ? (0, l.jsx)("img", { className: ex.Z2, src: f, width: 16, height: 16, alt: "" })
                                : null == x
                                  ? (0, l.jsx)("span", { className: ex.qP })
                                  : null,
                            (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: x?.name != null ? x.name : (0, l.jsx)("div", { className: ex.jC }),
                            }),
                            j &&
                                (0, l.jsx)(m.N, {
                                    variant: null != I ? "neutral" : "primary",
                                    "aria-label": T.intl.string(T.t.ceMCll),
                                }),
                        ],
                    }),
                    W =
                        null == h
                            ? (0, l.jsx)("div", { id: p, className: ex.qd, children: S })
                            : (0, l.jsx)(g.D, { id: p, className: r()(ex.qd, ex.vk), onClick: v, children: S });
                return {
                    isCurrentUser: o,
                    application: x,
                    game: h,
                    openGameProfileModal: v,
                    handleConnect: _,
                    showConnectCta: R,
                    showReconnectCta: M,
                    headerTitle: W,
                    labelId: p,
                    isGame: x?.getCanonicalGameId() != null,
                };
            })(e),
            L = (0, y.A)(t.id, a.applicationId),
            U = e.rendererProps ?? L,
            F = (0, Q.A)(a.applicationId, G.isCurrentUser),
            H = (function (e, n) {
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
            })(a.applicationId, !0 === F && !0 !== M),
            z =
                O ||
                (function (e) {
                    let { disableInteraction: n } = e;
                    return !0 !== n;
                })(e)
                    ? N.hO
                    : void 0,
            B = U.surfaceConfigs[o.m.WIDGET_TOP],
            J = U.surfaceConfigs[o.m.WIDGET_BOTTOM],
            { application: Z } = G,
            V = Z?.conjureProjectId != null,
            Y = (0, eo.L0)(U.surfaceConfigs),
            X = (0, et.A)({ id: a.applicationId, label: T.intl.string(T.t["+NP/b2"]) }),
            eh = i.useCallback(
                (e) => {
                    (0, ec.Ay)(G.isCurrentUser, () => {
                        ((0, j.s7)(), e());
                    });
                },
                [G.isCurrentUser],
            ),
            ep = (0, ee.A)({
                applicationId: a.applicationId,
                projectId: Z?.conjureProjectId,
                shouldFetch: V && !0 !== M && null == p,
                entryPoint: "profile_widget",
                location: "UserProfileApplicationWidget",
                wrapOpen: eh,
            }),
            ej = V && !G.isCurrentUser && !0 !== M && null == p,
            eI = null == p && null != z;
        if (Y)
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    null != p &&
                        (0, l.jsx)("div", {
                            className: ex.F5,
                            children: (0, l.jsx)(u.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: Z?.name ?? (0, l.jsx)("span", { className: ex.jC }),
                            }),
                        }),
                    (0, l.jsx)($, { rendererProps: U, interactive: eI, widgetName: Z?.name ?? "" }),
                ],
            });
        else {
            if (null == B || null == J) return null;
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(s.kH, {
                        ...U,
                        surface: o.m.WIDGET_TOP,
                        surfaceConfig: B,
                        header: G.headerTitle,
                        renderText: null != p ? void 0 : z,
                    }),
                    (0, l.jsx)(I.c, {}),
                    (0, l.jsx)(s.kH, {
                        ...U,
                        surface: o.m.WIDGET_BOTTOM,
                        surfaceConfig: J,
                        renderText: null != p ? void 0 : z,
                    }),
                ],
            });
        }
        let ev = p?.title ?? (Y ? (Z?.name ?? (0, l.jsx)("span", { className: ex.jC })) : void 0),
            eC = (0, l.jsxs)(l.Fragment, { children: [ep, H, X] }),
            eb =
                p?.action ??
                (Y && G.isCurrentUser && R
                    ? (0, l.jsx)(eu.v, { widget: a, additionalMenuItems: eC }, "manage")
                    : void 0);
        return (0, l.jsxs)(eg.A, {
            userId: t.id,
            widget: a,
            allowEditing: R,
            disableInteraction: M,
            index: S,
            trailingContent: W,
            className: r()(ex.Y5, { [ex.Ph]: Y && null == p, [K]: ej, [ex.aK]: w, [ex.VH]: null != p, [ex.F9]: _ }),
            headerClassName: null != p ? ex.yl : Y ? ex.Mc : ex.JE,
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
                null != p ? (0, l.jsx)("div", { className: ex.Rd, children: n }) : n,
                (0, l.jsx)(ef, {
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
                ej && (0, l.jsx)(q, { user: t, application: Z, guildId: e.guildId ?? null }),
            ],
        });
    },
    { Cta: eh },
);
