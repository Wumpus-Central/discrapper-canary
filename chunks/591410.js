n.d(t, { A: () => L });
var i = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(886100),
    o = n(598748),
    c = n(179771),
    d = n(855986),
    u = n(834730),
    g = n(939249),
    f = n(339350),
    m = n(43990),
    h = n(331322),
    x = n(534514),
    p = n(477782),
    j = n(687966),
    I = n(404778),
    E = n(793574),
    b = n(688810),
    A = n(660298),
    v = n(284460),
    C = n(531913),
    y = n(417270),
    N = n(80291),
    k = n(792996),
    D = n(429913),
    T = n(5960),
    P = n(409626),
    R = n(692969),
    _ = n(454908),
    w = n(46653),
    W = n(183555),
    S = n(40989),
    G = n(58266);
function M(e) {
    let {
        isCurrentUser: t,
        isLoading: n,
        hasData: l,
        isGame: r,
        showConnectCta: a,
        showReconnectCta: s,
        handleConnect: o,
        disableCTA: c,
        disableCTAActions: d,
        cta: g,
    } = e;
    return !t || c
        ? null
        : (d && ((a = !1), (s = !1), (g = void 0)),
          (0, i.jsxs)("div", {
              className: G.qr,
              children: [
                  n || l || a || s
                      ? null
                      : (0, i.jsxs)("div", {
                            className: G.o8,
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
                      ? (0, i.jsx)(O, {
                            heading: k.intl.string(k.t.UDPRLO),
                            content: k.intl.string(k.t["OW/2al"]),
                            buttons: (0, i.jsx)(m.$, { text: k.intl.string(k.t.S0W8Z5), onClick: o }),
                        })
                      : s
                        ? (0, i.jsx)(O, {
                              heading: k.intl.string(k.t["9WarGY"]),
                              content: k.intl.string(k.t.qgxnKe),
                              buttons: (0, i.jsx)(m.$, { text: k.intl.string(k.t.vD60Pv), onClick: o }),
                          })
                        : g,
              ],
          }));
}
function O(e) {
    let t = (0, i.jsxs)(h.B, {
        gap: 4,
        children: [
            e.showSuggestedForYou &&
                (0, i.jsx)(u.E, {
                    variant: "body-xs/medium",
                    color: "text-default",
                    children: k.intl.string(k.t.zMUr6Z),
                }),
            (0, i.jsx)(x.D, { variant: "heading-xs/medium", color: "text-default", children: e.heading }),
            (0, i.jsx)(u.E, { variant: "body-xs/normal", color: "text-subtle", children: e.content }),
            e.attribution,
        ],
    });
    return null != e.icon
        ? (0, i.jsxs)(h.B, {
              gap: 12,
              padding: 12,
              fullWidth: !1,
              className: G.lO,
              children: [
                  (0, i.jsxs)(h.B, { direction: "horizontal", gap: 12, align: "start", children: [e.icon, t] }),
                  (0, i.jsx)(h.B, {
                      direction: "horizontal",
                      gap: 12,
                      align: "center",
                      justify: "end",
                      children: e.buttons,
                  }),
              ],
          })
        : (0, i.jsxs)(h.B, {
              direction: "horizontal",
              gap: 24,
              padding: 12,
              fullWidth: !1,
              className: G.lO,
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
let L = Object.assign(
    function (e) {
        let {
                user: t,
                widget: n,
                disableCTA: r,
                disableCTAActions: f,
                exclusiveCTA: m = !1,
                cta: h,
                subtle: x = !1,
                embedded: O = !1,
                allowEditing: L,
                disableInteraction: U,
                index: F,
                trailingContent: z,
                interactiveLinks: B = !1,
                className: H,
            } = e,
            K = (function (e) {
                let { trackUserProfileAction: t } = (0, W.NJ)(),
                    { user: n, widget: r, cta: s } = e,
                    o = (0, d.bG)([w.default], () => w.default.getId()) === n.id,
                    f = (0, D.h)(r.applicationId),
                    m = f?.getIconURL(16),
                    h = (function (e) {
                        let t = e?.getCanonicalGameId(),
                            { data: n } = (0, _.I)(t);
                        return n;
                    })(f),
                    x = (0, R.A)({
                        location: "UserProfileApplicationWidget",
                        applicationId: h?.id,
                        source: P.GameProfileSources.UserProfileApplicationWidget,
                        sourceUserId: n.id,
                        trackEntryPointImpression: !0,
                    }),
                    {
                        fetched: p,
                        hasAlreadyLinked: j,
                        canStartAuthorization: I,
                        startAuthorization: v,
                        token: C,
                    } = (0, A.RD)(f),
                    { analyticsLocations: y } = (0, b.Ay)(E.A.USER_PROFILE_APPLICATION_WIDGET),
                    N = l.useCallback(() => {
                        I &&
                            (t({
                                action: j
                                    ? "PRESS_APPLICATION_WIDGET_LINKED_RECONNECT"
                                    : "PRESS_APPLICATION_WIDGET_UNLINKED_CONNECT",
                                applicationId: r.applicationId,
                            }),
                            v({ analyticsLocations: y }));
                    }, [I, j, v, t, r.applicationId, y]),
                    k = null == s && p && !j && I,
                    T =
                        null == s &&
                        p &&
                        j &&
                        I &&
                        null != C &&
                        !Array.from(c._.APPLICATION_IDENTITIES_SCOPES).some((e) => C.scopes.includes(e)) &&
                        !C.scopes.includes(c.F.SDK_SOCIAL_LAYER) &&
                        !C.scopes.includes(c.F.SDK_SOCIAL_LAYER_PRESENCE),
                    S = (0, i.jsxs)(i.Fragment, {
                        children: [
                            null != m
                                ? (0, i.jsx)("img", { className: G.Z2, src: m, width: 16, height: 16, alt: "" })
                                : (0, i.jsx)("span", { className: G.qP }),
                            (0, i.jsx)(u.E, {
                                variant: "body-sm/medium",
                                children: f?.name != null ? f.name : (0, i.jsx)("div", { className: G.jC }),
                            }),
                        ],
                    }),
                    M =
                        null == h
                            ? (0, i.jsx)("div", { className: G.qd, children: S })
                            : (0, i.jsx)(g.D, { className: a()(G.qd, G.vk), onClick: x, children: S });
                return {
                    isCurrentUser: o,
                    game: h,
                    openGameProfileModal: x,
                    handleConnect: N,
                    showConnectCta: k,
                    showReconnectCta: T,
                    headerTitle: M,
                    isGame: f?.getCanonicalGameId() != null,
                };
            })(e),
            q = (0, C.A)(t.id, n.applicationId),
            Y = e.rendererProps ?? q,
            J = (0, T.A)(n.applicationId, K.isCurrentUser),
            V = (function (e, t) {
                let { pending: n, refresh: l } = (0, N.A)(e);
                return t
                    ? (0, i.jsx)(p.Dr, {
                          id: "application-widget-refresh",
                          label: k.intl.string(k.t.wzzjk9),
                          leadingAccessory: { type: "icon", icon: y.RetryIcon },
                          disabled: n,
                          action: l,
                      })
                    : null;
            })(n.applicationId, !0 === J && !0 !== U),
            X =
                B ||
                (function (e) {
                    let { disableInteraction: t } = e;
                    return !0 !== t;
                })(e)
                    ? v.hO
                    : void 0,
            Z = Y.surfaceConfigs[o.m.WIDGET_TOP],
            $ = Y.surfaceConfigs[o.m.WIDGET_BOTTOM];
        return null == Z || null == $
            ? null
            : (0, i.jsxs)(S.A, {
                  userId: t.id,
                  widget: n,
                  allowEditing: L,
                  disableInteraction: U,
                  index: F,
                  trailingContent: z,
                  className: a()(G.Y5, H, { [G.aK]: x, [G.F9]: O }),
                  headerClassName: G.JE,
                  additionalManageWidgetMenuItems: (0, i.jsxs)(i.Fragment, {
                      children: [
                          null != K.game
                              ? (0, i.jsx)(p.Dr, {
                                    id: "view-game-profile",
                                    label: k.intl.string(k.t.ajHoOr),
                                    leadingAccessory: { type: "icon", icon: j.GameControllerIcon },
                                    action: K.openGameProfileModal,
                                })
                              : null,
                          V,
                      ],
                  }),
                  children: [
                      (0, i.jsx)(s.kH, {
                          ...Y,
                          surface: o.m.WIDGET_TOP,
                          surfaceConfig: Z,
                          header: K.headerTitle,
                          renderText: X,
                      }),
                      (0, i.jsx)(I.c, {}),
                      (0, i.jsx)(s.kH, { ...Y, surface: o.m.WIDGET_BOTTOM, surfaceConfig: $, renderText: X }),
                      (0, i.jsx)(M, {
                          isCurrentUser: K.isCurrentUser,
                          isLoading: Y.isLoading,
                          hasData: Y.hasIdentity,
                          isGame: K.isGame,
                          showConnectCta: !m && K.showConnectCta,
                          showReconnectCta: !m && K.showReconnectCta,
                          handleConnect: K.handleConnect,
                          disableCTA: r,
                          disableCTAActions: !m && (!0 === f || !1 !== J),
                          cta: h,
                      }),
                  ],
              });
    },
    { Cta: O },
);
