e.d(n, { A: () => F });
var i = e(477900),
    l = e(582128),
    a = e(866665),
    r = e(939249),
    s = e(365199),
    o = e(646514),
    c = e(954040),
    u = e(165862),
    d = e(477782),
    A = e(793574),
    x = e(688810),
    _ = e(315246),
    p = e(92240),
    f = e(679492),
    C = e(243949),
    E = e(939496),
    T = e(855986),
    m = e(573648),
    I = e(541806),
    g = e(261020),
    N = e(83971),
    S = e(780964),
    j = e(766075),
    O = e(417869),
    P = e(652215),
    y = e(146587),
    h = e(754495),
    v = e(534465),
    R = e(306471),
    b = e(620678),
    U = e(540999),
    L = e(939075),
    D = e(647092),
    M = e(20805),
    V = e(655116),
    Y = e(287809),
    G = e(272984),
    W = e(695311),
    k = e(518477),
    w = e(996988);
function z(t) {
    let {
            children: n,
            user: e,
            activity: a,
            entry: r,
            display: s,
            onSelect: o,
            onClose: z,
            appContext: B,
            targetElementRef: F,
        } = t,
        [H, X] = l.useState(!1),
        { analyticsLocations: J } = (0, x.Ay)(A.A.USER_PROFILE_ACTIVITY_CONTEXT_MENU),
        Q = (0, p.A)({ display: s, user: e, activity: a, entry: r, analyticsLocations: J }),
        K = (0, f.NR)(),
        $ = l.useRef(null),
        q = K?.interactionPopoutTargetRef ?? $,
        Z = (function (t) {
            let { onAction: n } = t,
                { themeType: e } = (0, E.E)(),
                l = (0, C.A)({
                    userId: t.user.id,
                    tabSection: k.RP.ACTIVITY,
                    label: y.intl.string(y.t.pD1L1u),
                    onAction: () => n?.({ action: "PRESS_VIEW_ALL_ACTIVITY_MENU_ITEM" }),
                });
            return [
                e === w.d.POPOUT ? l : null,
                (function (t) {
                    let { user: n, entry: e, display: l, onAction: a, onClose: r } = t,
                        s = (0, T.bG)([Y.default], () => Y.default.getCurrentUser()?.id === n.id),
                        o = (0, T.bG)([V.A], () => V.A.hasConnectedAccount());
                    if ("recent" !== l || !(0, N.F3)(e)) return null;
                    if (!o)
                        return (0, i.jsx)(d.Dr, {
                            id: "connect-spotify",
                            label: y.intl.formatToPlainString(y.t.XWSHTb, { platform: G.HD }),
                            action: () => {
                                (a?.({ action: "PRESS_CONNECT_SPOTIFY_MENU_ITEM" }),
                                    (0, j.openUserSettings)(S.WebUserSettings.CONNECTIONS_CATEGORY),
                                    r?.());
                            },
                        });
                    if (s) return null;
                    let c = (0, M.Tq)(e) ? e.extra.entries[0]?.media : e.extra.media;
                    if (null == c) return null;
                    let u = c.media_type === D.M.PODCAST ? G.M0.EPISODE : G.M0.TRACK;
                    return (0, i.jsx)(d.Dr, {
                        id: "play-on-spotify",
                        label: y.intl.string(y.t.rRffNz),
                        action: () => {
                            (a?.({ action: "PRESS_PLAY_ON_SPOTIFY_MENU_ITEM" }), (0, g.n)(u, c.external_id));
                        },
                    });
                })(t),
                (0, v.Ay)(t),
                (0, v.gA)(t),
                (function (t) {
                    let { display: n, entry: e, onAction: l, onClose: a } = t,
                        r = (0, M.yl)(e),
                        s = (0, W.A)({ applicationId: r ? e.extra.application_id : void 0, onClose: a });
                    return "recent" === n && r
                        ? (0, i.jsx)(d.Dr, {
                              id: "view-activity",
                              label: y.intl.string(y.t.GDWYR8),
                              action: () => {
                                  (l?.({ action: "PRESS_VIEW_ACTIVITY_MENU_ITEM" }), s());
                              },
                          })
                        : null;
                })(t),
                (0, L.A)(t),
                (function (t) {
                    let { activity: n, entry: e, display: l, onAction: a, onClose: r } = t,
                        s = (0, T.bG)([O.A], () => null != O.A.getAccount(null, P.fg2.CRUNCHYROLL));
                    if (!(0, I.A)(n) && !(0, N.CU)(e)) return null;
                    if (!s)
                        return (0, i.jsx)(d.Dr, {
                            id: "connect-crunchyroll",
                            label: y.intl.formatToPlainString(y.t.XWSHTb, {
                                platform: m.A.get(P.fg2.CRUNCHYROLL).name,
                            }),
                            action: () => {
                                (a?.({ action: "PRESS_CONNECT_CRUNCHYROLL_MENU_ITEM" }),
                                    (0, j.openUserSettings)(S.WebUserSettings.CONNECTIONS_CATEGORY),
                                    r?.());
                            },
                        });
                    if ("recent" !== l || !(0, N.CU)(e)) return null;
                    let o = e.extra.url;
                    return null == o || "" === o
                        ? null
                        : (0, i.jsx)(d.Dr, {
                              id: "watch-on-crunchyroll",
                              label: y.intl.string(y.t.OpxQVH),
                              action: () => {
                                  (a?.({ action: "PRESS_WATCH_ON_CRUNCHYROLL_MENU_ITEM" }), (0, g.C)(o));
                              },
                          });
                })(t),
                (0, h.s)(t),
                (function (t) {
                    let { user: n, activity: e } = t,
                        l = (0, T.bG)([U.A], () => U.A.isDeveloper);
                    return __OVERLAY__ || !l || null == e
                        ? null
                        : (0, i.jsx)(d.Dr, {
                              id: "inspect-presence",
                              label: "Inspect Presence",
                              leadingAccessory: { type: "icon", icon: R.StaffBadgeIcon },
                              action: () => (0, b.cN)(n.id),
                          });
                })(t),
            ].filter((t) => null != t);
        })({ entry: r, activity: a, user: e, display: s, onClose: z, onAction: Q, isMenuOpen: H, appContext: B });
    return 0 === Z.length || e.bot
        ? null
        : (0, i.jsx)(c.Y, {
              targetElementRef: F ?? q,
              align: "top",
              position: "right",
              disablePointerEvents: !1,
              onRequestOpen: () => {
                  (Q({ action: "OPEN_MENU" }), X(!0));
              },
              renderPopout: (t) => {
                  let { closePopout: n } = t;
                  return (0, i.jsx)("div", {
                      onClick: (t) => t.stopPropagation(),
                      children: (0, i.jsx)(u.W, {
                          "data-menu-migrated-auto": !0,
                          navId: _.n,
                          onClose: () => {
                              (n(), X(!1));
                          },
                          "aria-label": y.intl.string(y.t.PlAQz1),
                          onSelect: o,
                          children: (0, i.jsx)(d.rX, { children: Z }),
                      }),
                  });
              },
              children: n,
          });
}
var B = e(260155);
function F(t) {
    let n = l.useRef(null);
    return (0, i.jsx)(z, {
        ...t,
        targetElementRef: n,
        children: (t) =>
            (0, i.jsx)(a.m, {
                targetElementRef: n,
                text: y.intl.string(y.t["UKOtz+"]),
                ariaHidden: !0,
                children: (0, i.jsx)(r.D, {
                    ...t,
                    innerRef: n,
                    "aria-label": y.intl.string(y.t["UKOtz+"]),
                    onClick: (n) => {
                        (n.stopPropagation(), t.onClick(n));
                    },
                    onContextMenu: (n) => {
                        (n.preventDefault(), t.onClick(n));
                    },
                    className: B.He,
                    children: (0, i.jsx)(s.MoreHorizontalIcon, {
                        color: o.A.colors.INTERACTIVE_TEXT_DEFAULT,
                        size: "xs",
                    }),
                }),
            }),
    });
}
