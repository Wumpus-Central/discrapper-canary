t.d(n, { A: () => ec });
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
    j = t(534514),
    p = t(404778),
    I = t(477782),
    v = t(687966),
    C = t(793574),
    b = t(688810),
    A = t(660298),
    E = t(284460),
    N = t(531913),
    y = t(417270),
    k = t(80291),
    T = t(146587),
    D = t(429913),
    P = t(38145),
    w = t(100663),
    R = t(316980),
    _ = t(881116),
    M = t(260498),
    S = t(95264),
    W = t(998194),
    O = t(325137),
    G = t(964349),
    L = t(215380),
    H = t(870771);
let U = H.HL;
function F(e) {
    let { user: n, application: t, guildId: r } = e,
        a = (0, O.A)(null, "ConjureProfileWidgetAttribution"),
        { creator: s, project: o, isSettled: d } = (0, R.A)(a ? t : null, null, a),
        c = null != o && (0, M.H_)(o) ? o : null,
        g = i.useCallback(() => {
            null != s && ((0, P.M)(), (0, w.openUserProfileModal)({ userId: s.id, guildId: r }));
        }, [s, r]),
        x = i.useCallback(() => {
            null != c && ((0, P.M)(), (0, S.A)(c, r));
        }, [c, r]),
        h = i.useCallback(() => {
            (0, P.H)(() => (0, W.A)(null));
        }, []);
    if (!a) return null;
    let j = null != s ? (0, l.jsx)(_.A, { profileWidget: !0, creator: s, guildId: r, color: "text-subtle" }) : null;
    return (0, l.jsxs)("div", {
        className: H.qr,
        children: [
            (0, l.jsx)("div", {
                className: H.V2,
                children: (0, l.jsx)("div", {
                    className: H.xL,
                    children:
                        null == s
                            ? d &&
                              (0, l.jsx)(u.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  lineClamp: 1,
                                  children: T.intl.string(L.default.BUJbp3),
                              })
                            : s.id === n.id
                              ? (0, l.jsx)("div", { className: H.RM, children: j })
                              : (0, l.jsx)(m.D, { className: H.Dw, onClick: g, children: j }),
                }),
            }),
            (0, l.jsxs)("div", {
                className: H.o1,
                children: [
                    null != c
                        ? (0, l.jsx)(f.$, {
                              variant: "primary",
                              size: "sm",
                              text: T.intl.string(L.default.XWgAfc),
                              onClick: x,
                          })
                        : null,
                    (0, l.jsx)(G.A, { text: T.intl.string(L.default["wjP/aC"]), variant: "secondary", onClick: h }),
                ],
            }),
        ],
    });
}
var z = t(90947),
    B = t(9578),
    K = t(421682),
    q = t(147930);
function J(e) {
    let { href: n, className: t, children: i } = e;
    return (0, l.jsx)(B.A, {
        className: t,
        href: n,
        title: n,
        onClick: (e) => (e?.stopPropagation(), e?.preventDefault(), (0, K.h)({ href: n, shouldConfirm: !0 }), !0),
        children: i,
    });
}
function V(e) {
    let { rendererProps: n, interactive: t, widgetName: r } = e,
        { surfaceConfigs: a, resolutionContext: d, hasIdentity: c, showPlaceholders: u } = n,
        g = a[o.m.WIDGET_TOP],
        m = a[o.m.WIDGET_BOTTOM],
        x = (0, z.JP)(d),
        f = !0 === u || (0, z.z)(a, x, c),
        h = null != g && (0, z.S6)(g, x, f),
        j = null != m && (0, z.S6)(m, x, f),
        p = i.useCallback((e, n) => (0, E.hO)(e, { noStyleAndInteraction: n?.plain === !0 || !t }), [t]),
        I = t ? J : void 0;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            h &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_TOP,
                    surfaceConfig: g,
                    renderText: p,
                    renderItemLink: I,
                    widgetName: r,
                    showSkeletons: f,
                }),
            h && j && (0, l.jsx)("div", { className: q.y }),
            j &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_BOTTOM,
                    surfaceConfig: m,
                    renderText: p,
                    renderItemLink: I,
                    widgetName: r,
                    showSkeletons: f,
                }),
        ],
    });
}
var Y = t(5960),
    Z = t(915089),
    X = t(409626),
    $ = t(692969),
    Q = t(454908),
    ee = t(46653),
    en = t(183555),
    et = t(142288),
    el = t(939496),
    ei = t(19333),
    er = t(527748),
    ea = t(456999),
    es = t(58266);
function eo(e) {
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
              className: es.qr,
              children: [
                  t || i || a || s
                      ? null
                      : (0, l.jsxs)("div", {
                            className: es.o8,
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
                      ? (0, l.jsx)(ed, {
                            heading: T.intl.string(T.t.UDPRLO),
                            content: T.intl.string(T.t["OW/2al"]),
                            buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, l.jsx)(ed, {
                              heading: T.intl.string(T.t["9WarGY"]),
                              content: T.intl.string(T.t.qgxnKe),
                              buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.vD60Pv), onClick: o }),
                          })
                        : g,
              ],
          }));
}
function ed(e) {
    let n = (0, l.jsxs)(h.B, {
        gap: 4,
        children: [
            e.showSuggestedForYou &&
                (0, l.jsx)(u.E, {
                    variant: "body-xs/medium",
                    color: "text-default",
                    children: T.intl.string(T.t.zMUr6Z),
                }),
            (0, l.jsx)(j.D, { variant: "heading-xs/medium", color: "text-default", children: e.heading }),
            (0, l.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: e.content }),
        ],
    });
    return (0, l.jsxs)(h.B, {
        direction: "horizontal",
        gap: 24,
        padding: 12,
        fullWidth: !1,
        className: es.lO,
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
let ec = Object.assign(
    function (e) {
        let n,
            {
                user: t,
                widget: r,
                disableCTA: x,
                disableCTAActions: f,
                cta: h,
                previewHeader: j,
                subtle: P = !1,
                embedded: w = !1,
                allowEditing: R,
                disableInteraction: _,
                index: M,
                trailingContent: S,
                interactiveLinks: W = !1,
            } = e,
            O = (function (e) {
                let { trackUserProfileAction: n } = (0, en.NJ)(),
                    { user: t, widget: r, cta: s } = e,
                    o = (0, c.bG)([ee.default], () => ee.default.getId()) === t.id,
                    x = (0, D.h)(r.applicationId),
                    f = x?.getIconURL(16),
                    h = (function (e) {
                        let n = e?.getCanonicalGameId(),
                            { data: t } = (0, Q.I)(n);
                        return t;
                    })(x),
                    j = (0, Z.GV)(),
                    p = (0, er.Z)(r.id),
                    { primaryColor: I } = (0, el.E)(),
                    v = (0, $.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: X.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: t.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: E,
                        hasAlreadyLinked: N,
                        canStartAuthorization: y,
                        startAuthorization: k,
                        token: P,
                    } = (0, A.RD)(x),
                    { analyticsLocations: w } = (0, b.Ay)(C.A.USER_PROFILE_APPLICATION_WIDGET),
                    R = i.useCallback(() => {
                        y &&
                            (n({
                                action: N
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: r.applicationId,
                            }),
                            k({ analyticsLocations: w }));
                    }, [y, N, k, n, r.applicationId, w]),
                    _ = null == s && E && !N && y,
                    M =
                        null == s &&
                        E &&
                        N &&
                        y &&
                        null != P &&
                        !Array.from(d._.APPLICATION_IDENTITIES_SCOPES).some((e) => P.scopes.includes(e)) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER_PRESENCE),
                    S = (0, l.jsxs)(l.Fragment, {
                        children: [
                            null != f
                                ? (0, l.jsx)("img", { className: es.Z2, src: f, width: 16, height: 16, alt: "" })
                                : null == x
                                  ? (0, l.jsx)("span", { className: es.qP })
                                  : null,
                            (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: x?.name != null ? x.name : (0, l.jsx)("div", { className: es.jC }),
                            }),
                            p &&
                                (0, l.jsx)(g.N, {
                                    variant: null != I ? "neutral" : "primary",
                                    "aria-label": T.intl.string(T.t.ceMCll),
                                }),
                        ],
                    }),
                    W =
                        null == h
                            ? (0, l.jsx)("div", { id: j, className: es.qd, children: S })
                            : (0, l.jsx)(m.D, { id: j, className: a()(es.qd, es.vk), onClick: v, children: S });
                return {
                    isCurrentUser: o,
                    application: x,
                    game: h,
                    openGameProfileModal: v,
                    handleConnect: R,
                    showConnectCta: _,
                    showReconnectCta: M,
                    headerTitle: W,
                    labelId: j,
                    isGame: x?.getCanonicalGameId() != null,
                };
            })(e),
            G = (0, N.A)(t.id, r.applicationId),
            L = e.rendererProps ?? G,
            H = (0, Y.A)(r.applicationId, O.isCurrentUser),
            z = (function (e, n) {
                let { pending: t, refresh: i } = (0, k.A)(e);
                return n
                    ? (0, l.jsx)(I.Dr, {
                          id: "application-widget-refresh",
                          label: T.intl.string(T.t.wzzjk9),
                          leadingAccessory: { type: "icon", icon: y.RetryIcon },
                          disabled: t,
                          action: i,
                      })
                    : null;
            })(r.applicationId, !0 === H && !0 !== _),
            B =
                W ||
                (function (e) {
                    let { disableInteraction: n } = e;
                    return !0 !== n;
                })(e)
                    ? E.hO
                    : void 0,
            K = L.surfaceConfigs[o.m.WIDGET_TOP],
            q = L.surfaceConfigs[o.m.WIDGET_BOTTOM],
            { application: J } = O,
            ed = J?.conjureProjectId != null,
            ec = (0, et.L0)(L.surfaceConfigs),
            eu = ed && !O.isCurrentUser && !0 !== _ && null == j,
            eg = null == j && null != B;
        if (ec)
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    null != j &&
                        (0, l.jsx)("div", {
                            className: es.F5,
                            children: (0, l.jsx)(u.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: J?.name ?? (0, l.jsx)("span", { className: es.jC }),
                            }),
                        }),
                    (0, l.jsx)(V, { rendererProps: L, interactive: eg, widgetName: J?.name ?? "" }),
                ],
            });
        else {
            if (null == K || null == q) return null;
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(s.kH, {
                        ...L,
                        surface: o.m.WIDGET_TOP,
                        surfaceConfig: K,
                        header: O.headerTitle,
                        renderText: null != j ? void 0 : B,
                    }),
                    (0, l.jsx)(p.c, {}),
                    (0, l.jsx)(s.kH, {
                        ...L,
                        surface: o.m.WIDGET_BOTTOM,
                        surfaceConfig: q,
                        renderText: null != j ? void 0 : B,
                    }),
                ],
            });
        }
        let em = j?.title ?? (ec ? (J?.name ?? (0, l.jsx)("span", { className: es.jC })) : void 0),
            ex =
                j?.action ??
                (ec && O.isCurrentUser && R
                    ? (0, l.jsx)(ei.v, { widget: r, additionalMenuItems: z }, "manage")
                    : void 0);
        return (0, l.jsxs)(ea.A, {
            userId: t.id,
            widget: r,
            allowEditing: R,
            disableInteraction: _,
            index: M,
            trailingContent: S,
            className: a()(es.Y5, { [es.Ph]: ec && null == j, [U]: eu, [es.aK]: P, [es.VH]: null != j, [es.F9]: w }),
            headerClassName: null != j ? es.yl : ec ? es.Mc : es.JE,
            headerTitle:
                null != em
                    ? "string" == typeof em
                        ? (0, l.jsx)(u.E, {
                              tag: "span",
                              variant: "body-sm/medium",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: em,
                          })
                        : em
                    : void 0,
            headerActionButtons: null != ex ? [ex] : void 0,
            labelId: null != em ? void 0 : O.labelId,
            additionalManageWidgetMenuItems: (0, l.jsxs)(l.Fragment, {
                children: [
                    null != O.game
                        ? (0, l.jsx)(I.Dr, {
                              id: "view-game-profile",
                              label: T.intl.string(T.t.ajHoOr),
                              leadingAccessory: { type: "icon", icon: v.GameControllerIcon },
                              action: O.openGameProfileModal,
                          })
                        : null,
                    z,
                ],
            }),
            children: [
                null != j ? (0, l.jsx)("div", { className: es.Rd, children: n }) : n,
                (0, l.jsx)(eo, {
                    isCurrentUser: O.isCurrentUser,
                    isLoading: L.isLoading,
                    hasData: L.hasIdentity,
                    isGame: O.isGame,
                    showConnectCta: O.showConnectCta,
                    showReconnectCta: O.showReconnectCta,
                    handleConnect: O.handleConnect,
                    disableCTA: x,
                    disableCTAActions: !0 === f || !1 !== H,
                    cta: h,
                }),
                eu && (0, l.jsx)(F, { user: t, application: J, guildId: e.guildId ?? null }),
            ],
        });
    },
    { Cta: ed },
);
