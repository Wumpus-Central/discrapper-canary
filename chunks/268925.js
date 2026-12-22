t.d(n, { A: () => ed });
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
    W = t(95264),
    O = t(998194),
    G = t(325137),
    S = t(964349),
    L = t(215380),
    H = t(870771);
let U = H.HL;
function F(e) {
    let { user: n, application: t, guildId: r } = e,
        a = (0, G.A)(null, "ConjureProfileWidgetAttribution"),
        { creator: s, project: o, isSettled: d } = (0, R.A)(a ? t : null, null, a),
        c = null != o && (0, M.H_)(o) ? o : null,
        g = i.useCallback(() => {
            null != s && ((0, P.M)(), (0, w.openUserProfileModal)({ userId: s.id, guildId: r }));
        }, [s, r]),
        x = i.useCallback(() => {
            null != c && ((0, P.M)(), (0, W.A)(c, r));
        }, [c, r]),
        h = i.useCallback(() => {
            (0, P.H)(() => (0, O.A)(null));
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
                    (0, l.jsx)(S.A, { text: T.intl.string(L.default["wjP/aC"]), variant: "secondary", onClick: h }),
                ],
            }),
        ],
    });
}
var z = t(9578),
    B = t(421682),
    K = t(147930);
function q(e) {
    let { href: n, className: t, children: i } = e;
    return (0, l.jsx)(z.A, {
        className: t,
        href: n,
        title: n,
        onClick: (e) => (e?.stopPropagation(), e?.preventDefault(), (0, B.h)({ href: n, shouldConfirm: !0 }), !0),
        children: i,
    });
}
function J(e) {
    let { rendererProps: n, interactive: t, widgetName: r } = e,
        { surfaceConfigs: a } = n,
        d = a[o.m.WIDGET_TOP],
        c = a[o.m.WIDGET_BOTTOM],
        u = i.useCallback((e, n) => (0, E.hO)(e, { noStyleAndInteraction: n?.plain === !0 || !t }), [t]),
        g = t ? q : void 0;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != d &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_TOP,
                    surfaceConfig: d,
                    renderText: u,
                    renderItemLink: g,
                    widgetName: r,
                }),
            null != d && null != c && (0, l.jsx)("div", { className: K.y }),
            null != c &&
                (0, l.jsx)(s.kH, {
                    ...n,
                    surface: o.m.WIDGET_BOTTOM,
                    surfaceConfig: c,
                    renderText: u,
                    renderItemLink: g,
                    widgetName: r,
                }),
        ],
    });
}
var V = t(5960),
    Y = t(915089),
    Z = t(409626),
    X = t(692969),
    $ = t(454908),
    Q = t(46653),
    ee = t(183555),
    en = t(142288),
    et = t(939496),
    el = t(19333),
    ei = t(527748),
    er = t(456999),
    ea = t(58266);
function es(e) {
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
              className: ea.qr,
              children: [
                  t || i || a || s
                      ? null
                      : (0, l.jsxs)("div", {
                            className: ea.o8,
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
                      ? (0, l.jsx)(eo, {
                            heading: T.intl.string(T.t.UDPRLO),
                            content: T.intl.string(T.t["OW/2al"]),
                            buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, l.jsx)(eo, {
                              heading: T.intl.string(T.t["9WarGY"]),
                              content: T.intl.string(T.t.qgxnKe),
                              buttons: (0, l.jsx)(f.$, { text: T.intl.string(T.t.vD60Pv), onClick: o }),
                          })
                        : g,
              ],
          }));
}
function eo(e) {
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
        className: ea.lO,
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
let ed = Object.assign(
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
                trailingContent: W,
                interactiveLinks: O = !1,
            } = e,
            G = (function (e) {
                let { trackUserProfileAction: n } = (0, ee.NJ)(),
                    { user: t, widget: r, cta: s } = e,
                    o = (0, c.bG)([Q.default], () => Q.default.getId()) === t.id,
                    x = (0, D.h)(r.applicationId),
                    f = x?.getIconURL(16),
                    h = (function (e) {
                        let n = e?.getCanonicalGameId(),
                            { data: t } = (0, $.I)(n);
                        return t;
                    })(x),
                    j = (0, Y.GV)(),
                    p = (0, ei.Z)(r.id),
                    { primaryColor: I } = (0, et.E)(),
                    v = (0, X.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: Z.GameProfileSources.UserProfileApplicationWidget,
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
                    W = (0, l.jsxs)(l.Fragment, {
                        children: [
                            null != f
                                ? (0, l.jsx)("img", { className: ea.Z2, src: f, width: 16, height: 16, alt: "" })
                                : null == x
                                  ? (0, l.jsx)("span", { className: ea.qP })
                                  : null,
                            (0, l.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: x?.name != null ? x.name : (0, l.jsx)("div", { className: ea.jC }),
                            }),
                            p &&
                                (0, l.jsx)(g.N, {
                                    variant: null != I ? "neutral" : "primary",
                                    "aria-label": T.intl.string(T.t.ceMCll),
                                }),
                        ],
                    }),
                    O =
                        null == h
                            ? (0, l.jsx)("div", { id: j, className: ea.qd, children: W })
                            : (0, l.jsx)(m.D, { id: j, className: a()(ea.qd, ea.vk), onClick: v, children: W });
                return {
                    isCurrentUser: o,
                    application: x,
                    game: h,
                    openGameProfileModal: v,
                    handleConnect: R,
                    showConnectCta: _,
                    showReconnectCta: M,
                    headerTitle: O,
                    labelId: j,
                    isGame: x?.getCanonicalGameId() != null,
                };
            })(e),
            S = (0, N.A)(t.id, r.applicationId),
            L = e.rendererProps ?? S,
            H = (0, V.A)(r.applicationId, G.isCurrentUser),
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
                O ||
                (function (e) {
                    let { disableInteraction: n } = e;
                    return !0 !== n;
                })(e)
                    ? E.hO
                    : void 0,
            K = L.surfaceConfigs[o.m.WIDGET_TOP],
            q = L.surfaceConfigs[o.m.WIDGET_BOTTOM],
            { application: eo } = G,
            ed = eo?.conjureProjectId != null,
            ec = (0, en.L0)(L.surfaceConfigs),
            eu = ed && !G.isCurrentUser && !0 !== _ && null == j,
            eg = null == j && null != B;
        if (ec)
            n = (0, l.jsxs)(l.Fragment, {
                children: [
                    null != j &&
                        (0, l.jsx)("div", {
                            className: ea.F5,
                            children: (0, l.jsx)(u.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: eo?.name ?? (0, l.jsx)("span", { className: ea.jC }),
                            }),
                        }),
                    (0, l.jsx)(J, { rendererProps: L, interactive: eg, widgetName: eo?.name ?? "" }),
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
                        header: G.headerTitle,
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
        let em = j?.title ?? (ec ? (eo?.name ?? (0, l.jsx)("span", { className: ea.jC })) : void 0),
            ex =
                j?.action ??
                (ec && G.isCurrentUser && R
                    ? (0, l.jsx)(el.v, { widget: r, additionalMenuItems: z }, "manage")
                    : void 0);
        return (0, l.jsxs)(er.A, {
            userId: t.id,
            widget: r,
            allowEditing: R,
            disableInteraction: _,
            index: M,
            trailingContent: W,
            className: a()(ea.Y5, { [ea.Ph]: ec && null == j, [U]: eu, [ea.aK]: P, [ea.VH]: null != j, [ea.F9]: w }),
            headerClassName: null != j ? ea.yl : ec ? ea.Mc : ea.JE,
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
            labelId: null != em ? void 0 : G.labelId,
            additionalManageWidgetMenuItems: (0, l.jsxs)(l.Fragment, {
                children: [
                    null != G.game
                        ? (0, l.jsx)(I.Dr, {
                              id: "view-game-profile",
                              label: T.intl.string(T.t.ajHoOr),
                              leadingAccessory: { type: "icon", icon: v.GameControllerIcon },
                              action: G.openGameProfileModal,
                          })
                        : null,
                    z,
                ],
            }),
            children: [
                null != j ? (0, l.jsx)("div", { className: ea.Rd, children: n }) : n,
                (0, l.jsx)(es, {
                    isCurrentUser: G.isCurrentUser,
                    isLoading: L.isLoading,
                    hasData: L.hasIdentity,
                    isGame: G.isGame,
                    showConnectCta: G.showConnectCta,
                    showReconnectCta: G.showReconnectCta,
                    handleConnect: G.handleConnect,
                    disableCTA: x,
                    disableCTAActions: !0 === f || !1 !== H,
                    cta: h,
                }),
                eu && (0, l.jsx)(F, { user: t, application: eo, guildId: e.guildId ?? null }),
            ],
        });
    },
    { Cta: eo },
);
