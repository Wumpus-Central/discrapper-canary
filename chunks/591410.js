n.d(t, { A: () => z });
var i = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(886100),
    o = n(598748),
    d = n(179771),
    c = n(855986),
    u = n(834730),
    g = n(329921),
    m = n(939249),
    f = n(339350),
    x = n(43990),
    h = n(331322),
    p = n(534514),
    j = n(477782),
    I = n(687966),
    E = n(404778),
    b = n(793574),
    v = n(688810),
    A = n(660298),
    C = n(284460),
    y = n(531913),
    N = n(417270),
    D = n(80291),
    k = n(146587),
    T = n(429913),
    P = n(5960),
    R = n(915089),
    _ = n(409626),
    w = n(692969),
    M = n(454908),
    G = n(46653),
    S = n(183555),
    W = n(939496),
    O = n(527748),
    L = n(40989),
    U = n(58266);
function F(e) {
    let {
        isCurrentUser: t,
        isLoading: n,
        hasData: l,
        isGame: r,
        showConnectCta: a,
        showReconnectCta: s,
        handleConnect: o,
        disableCTA: d,
        disableCTAActions: c,
        cta: g,
    } = e;
    return !t || d
        ? null
        : (c && ((a = !1), (s = !1), (g = void 0)),
          (0, i.jsxs)("div", {
              className: U.qr,
              children: [
                  n || l || a || s
                      ? null
                      : (0, i.jsxs)("div", {
                            className: U.o8,
                            children: [
                                (0, i.jsx)(f.HourglassIcon, { size: "xxs" }),
                                (0, i.jsx)(u.E, {
                                    variant: "body-sm/medium",
                                    color: "text-subtle",
                                    children: k.intl.string(r ? k.t.z5K4Uv : k.t["dHt+Mt"]),
                                }),
                            ],
                        }),
                  a
                      ? (0, i.jsx)(H, {
                            heading: k.intl.string(k.t.UDPRLO),
                            content: k.intl.string(k.t["OW/2al"]),
                            buttons: (0, i.jsx)(x.$, { text: k.intl.string(k.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, i.jsx)(H, {
                              heading: k.intl.string(k.t["9WarGY"]),
                              content: k.intl.string(k.t.qgxnKe),
                              buttons: (0, i.jsx)(x.$, { text: k.intl.string(k.t.vD60Pv), onClick: o }),
                          })
                        : g,
              ],
          }));
}
function H(e) {
    let t = (0, i.jsxs)(h.B, {
        gap: 4,
        children: [
            e.showSuggestedForYou &&
                (0, i.jsx)(u.E, {
                    variant: "body-xs/medium",
                    color: "text-default",
                    children: k.intl.string(k.t.zMUr6Z),
                }),
            (0, i.jsx)(p.D, { variant: "heading-xs/medium", color: "text-default", children: e.heading }),
            (0, i.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: e.content }),
        ],
    });
    return (0, i.jsxs)(h.B, {
        direction: "horizontal",
        gap: 24,
        padding: 12,
        fullWidth: !1,
        className: U.lO,
        children: [
            t,
            (0, i.jsx)(h.B, {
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
let z = Object.assign(
    function (e) {
        let {
                user: t,
                widget: n,
                disableCTA: r,
                disableCTAActions: f,
                cta: x,
                previewHeader: h,
                subtle: p = !1,
                embedded: H = !1,
                allowEditing: z,
                disableInteraction: B,
                index: K,
                trailingContent: q,
                interactiveLinks: Y = !1,
                className: Z,
            } = e,
            J = (function (e) {
                let { trackUserProfileAction: t } = (0, S.NJ)(),
                    { user: n, widget: r, cta: s } = e,
                    o = (0, c.bG)([G.default], () => G.default.getId()) === n.id,
                    f = (0, T.h)(r.applicationId),
                    x = f?.getIconURL(16),
                    h = (function (e) {
                        let t = e?.getCanonicalGameId(),
                            { data: n } = (0, M.I)(t);
                        return n;
                    })(f),
                    p = (0, R.GV)(),
                    j = (0, O.Z)(r.id),
                    { primaryColor: I } = (0, W.E)(),
                    E = (0, w.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: _.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: n.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: C,
                        hasAlreadyLinked: y,
                        canStartAuthorization: N,
                        startAuthorization: D,
                        token: P,
                    } = (0, A.RD)(f),
                    { analyticsLocations: L } = (0, v.Ay)(b.A.USER_PROFILE_APPLICATION_WIDGET),
                    F = l.useCallback(() => {
                        N &&
                            (t({
                                action: y
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: r.applicationId,
                            }),
                            D({ analyticsLocations: L }));
                    }, [N, y, D, t, r.applicationId, L]),
                    H = null == s && C && !y && N,
                    z =
                        null == s &&
                        C &&
                        y &&
                        N &&
                        null != P &&
                        !Array.from(d._.APPLICATION_IDENTITIES_SCOPES).some((e) => P.scopes.includes(e)) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER) &&
                        !P.scopes.includes(d.F.SDK_SOCIAL_LAYER_PRESENCE),
                    B = (0, i.jsxs)(i.Fragment, {
                        children: [
                            null != x
                                ? (0, i.jsx)("img", { className: U.Z2, src: x, width: 16, height: 16, alt: "" })
                                : null == f
                                  ? (0, i.jsx)("span", { className: U.qP })
                                  : null,
                            (0, i.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: f?.name != null ? f.name : (0, i.jsx)("div", { className: U.jC }),
                            }),
                            j &&
                                (0, i.jsx)(g.N, {
                                    variant: null != I ? "neutral" : "primary",
                                    "aria-label": k.intl.string(k.t.ceMCll),
                                }),
                        ],
                    }),
                    K =
                        null == h
                            ? (0, i.jsx)("div", { id: p, className: U.qd, children: B })
                            : (0, i.jsx)(m.D, { id: p, className: a()(U.qd, U.vk), onClick: E, children: B });
                return {
                    isCurrentUser: o,
                    game: h,
                    openGameProfileModal: E,
                    handleConnect: F,
                    showConnectCta: H,
                    showReconnectCta: z,
                    headerTitle: K,
                    labelId: p,
                    isGame: f?.getCanonicalGameId() != null,
                };
            })(e),
            V = (0, y.A)(t.id, n.applicationId),
            X = e.rendererProps ?? V,
            $ = (0, P.A)(n.applicationId, J.isCurrentUser),
            Q = (function (e, t) {
                let { pending: n, refresh: l } = (0, D.A)(e);
                return t
                    ? (0, i.jsx)(j.Dr, {
                          id: "application-widget-refresh",
                          label: k.intl.string(k.t.wzzjk9),
                          leadingAccessory: { type: "icon", icon: N.RetryIcon },
                          disabled: n,
                          action: l,
                      })
                    : null;
            })(n.applicationId, !0 === $ && !0 !== B),
            ee =
                Y ||
                (function (e) {
                    let { disableInteraction: t } = e;
                    return !0 !== t;
                })(e)
                    ? C.hO
                    : void 0,
            et = X.surfaceConfigs[o.m.WIDGET_TOP],
            en = X.surfaceConfigs[o.m.WIDGET_BOTTOM];
        return null == et || null == en
            ? null
            : (0, i.jsxs)(L.A, {
                  userId: t.id,
                  widget: n,
                  allowEditing: z,
                  disableInteraction: B,
                  index: K,
                  trailingContent: q,
                  className: a()(U.Y5, Z, { [U.aK]: p, [U.VH]: null != h, [U.F9]: H }),
                  headerClassName: null != h ? U.yl : U.JE,
                  headerTitle:
                      null != h
                          ? (0, i.jsx)(u.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                lineClamp: 1,
                                children: h.title,
                            })
                          : void 0,
                  headerActionButtons: null != h ? [h.action] : void 0,
                  labelId: null != h ? void 0 : J.labelId,
                  additionalManageWidgetMenuItems: (0, i.jsxs)(i.Fragment, {
                      children: [
                          null != J.game
                              ? (0, i.jsx)(j.Dr, {
                                    id: "view-game-profile",
                                    label: k.intl.string(k.t.ajHoOr),
                                    leadingAccessory: { type: "icon", icon: I.GameControllerIcon },
                                    action: J.openGameProfileModal,
                                })
                              : null,
                          Q,
                      ],
                  }),
                  children: [
                      (0, i.jsx)(s.kH, {
                          ...X,
                          surface: o.m.WIDGET_TOP,
                          surfaceConfig: et,
                          header: null != h ? void 0 : J.headerTitle,
                          renderText: ee,
                      }),
                      (0, i.jsx)(E.c, {}),
                      (0, i.jsx)(s.kH, { ...X, surface: o.m.WIDGET_BOTTOM, surfaceConfig: en, renderText: ee }),
                      (0, i.jsx)(F, {
                          isCurrentUser: J.isCurrentUser,
                          isLoading: X.isLoading,
                          hasData: X.hasIdentity,
                          isGame: J.isGame,
                          showConnectCta: J.showConnectCta,
                          showReconnectCta: J.showReconnectCta,
                          handleConnect: J.handleConnect,
                          disableCTA: r,
                          disableCTAActions: !0 === f || !1 !== $,
                          cta: x,
                      }),
                  ],
              });
    },
    { Cta: H },
);
