e.d(n, { A: () => H });
var l = e(477900),
    i = e(582128),
    a = e(866665),
    r = e(939249),
    s = e(365199),
    o = e(646514),
    c = e(265872),
    u = e(165862),
    d = e(477782),
    A = e(793574),
    x = e(688810),
    m = e(315246),
    g = e(92240),
    f = e(679492),
    p = e(243949),
    _ = e(939496),
    I = e(855986),
    E = e(573648),
    T = e(541806),
    N = e(261020),
    C = e(83971),
    h = e(780964),
    v = e(766075),
    y = e(417869),
    S = e(652215),
    j = e(146587),
    O = e(754495),
    P = e(534465),
    R = e(306471),
    L = e(620678),
    b = e(540999),
    U = e(939075),
    M = e(647092),
    G = e(20805),
    D = e(655116),
    V = e(287809),
    Y = e(272984),
    w = e(695311),
    k = e(518477),
    W = e(996988);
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
            targetElementRef: H,
        } = t,
        [$, F] = i.useState(!1),
        { analyticsLocations: X } = (0, x.Ay)(A.A.USER_PROFILE_ACTIVITY_CONTEXT_MENU),
        Q = (0, g.A)({ display: s, user: e, activity: a, entry: r, analyticsLocations: X }),
        J = (0, f.NR)(),
        Z = i.useRef(null),
        q = J?.interactionPopoutTargetRef ?? Z,
        K = (function (t) {
            let { onAction: n } = t,
                { themeType: e } = (0, _.E)(),
                i = (0, p.A)({
                    userId: t.user.id,
                    tabSection: k.RP.ACTIVITY,
                    label: j.intl.string(j.t.pD1L1u),
                    onAction: () => n?.({ action: "PRESS_VIEW_ALL_ACTIVITY_MENU_ITEM" }),
                });
            return [
                e === W.d.POPOUT ? i : null,
                (function (t) {
                    let { user: n, entry: e, display: i, onAction: a, onClose: r } = t,
                        s = (0, I.bG)([V.default], () => V.default.getCurrentUser()?.id === n.id),
                        o = (0, I.bG)([D.A], () => D.A.hasConnectedAccount());
                    if ("recent" !== i || !(0, C.F3)(e)) return null;
                    if (!o)
                        return (0, l.jsx)(d.Dr, {
                            id: "connect-spotify",
                            label: j.intl.formatToPlainString(j.t.XWSHTb, { platform: Y.HD }),
                            action: () => {
                                (a?.({ action: "PRESS_CONNECT_SPOTIFY_MENU_ITEM" }),
                                    (0, v.openUserSettings)(h.WebUserSettings.CONNECTIONS_CATEGORY),
                                    r?.());
                            },
                        });
                    if (s) return null;
                    let c = (0, G.Tq)(e) ? e.extra.entries[0]?.media : e.extra.media;
                    if (null == c) return null;
                    let u = c.media_type === M.M.PODCAST ? Y.M0.EPISODE : Y.M0.TRACK;
                    return (0, l.jsx)(d.Dr, {
                        id: "play-on-spotify",
                        label: j.intl.string(j.t.rRffNz),
                        action: () => {
                            (a?.({ action: "PRESS_PLAY_ON_SPOTIFY_MENU_ITEM" }), (0, N.n)(u, c.external_id));
                        },
                    });
                })(t),
                (0, P.Ay)(t),
                (0, P.gA)(t),
                (function (t) {
                    let { display: n, entry: e, onAction: i, onClose: a } = t,
                        r = (0, G.yl)(e),
                        s = (0, w.A)({ applicationId: r ? e.extra.application_id : void 0, onClose: a });
                    return "recent" === n && r
                        ? (0, l.jsx)(d.Dr, {
                              id: "view-activity",
                              label: j.intl.string(j.t.GDWYR8),
                              action: () => {
                                  (i?.({ action: "PRESS_VIEW_ACTIVITY_MENU_ITEM" }), s());
                              },
                          })
                        : null;
                })(t),
                (0, U.A)(t),
                (function (t) {
                    let { activity: n, entry: e, display: i, onAction: a, onClose: r } = t,
                        s = (0, I.bG)([y.A], () => null != y.A.getAccount(null, S.fg2.CRUNCHYROLL));
                    if (!(0, T.A)(n) && !(0, C.CU)(e)) return null;
                    if (!s)
                        return (0, l.jsx)(d.Dr, {
                            id: "connect-crunchyroll",
                            label: j.intl.formatToPlainString(j.t.XWSHTb, {
                                platform: E.A.get(S.fg2.CRUNCHYROLL).name,
                            }),
                            action: () => {
                                (a?.({ action: "PRESS_CONNECT_CRUNCHYROLL_MENU_ITEM" }),
                                    (0, v.openUserSettings)(h.WebUserSettings.CONNECTIONS_CATEGORY),
                                    r?.());
                            },
                        });
                    if ("recent" !== i || !(0, C.CU)(e)) return null;
                    let o = e.extra.url;
                    return null == o || "" === o
                        ? null
                        : (0, l.jsx)(d.Dr, {
                              id: "watch-on-crunchyroll",
                              label: j.intl.string(j.t.OpxQVH),
                              action: () => {
                                  (a?.({ action: "PRESS_WATCH_ON_CRUNCHYROLL_MENU_ITEM" }), (0, N.C)(o));
                              },
                          });
                })(t),
                (0, O.s)(t),
                (function (t) {
                    let { user: n, activity: e } = t,
                        i = (0, I.bG)([b.A], () => b.A.isDeveloper);
                    return __OVERLAY__ || !i || null == e
                        ? null
                        : (0, l.jsx)(d.Dr, {
                              id: "inspect-presence",
                              label: "Inspect Presence",
                              leadingAccessory: { type: "icon", icon: R.StaffBadgeIcon },
                              action: () => (0, L.cN)(n.id),
                          });
                })(t),
            ].filter((t) => null != t);
        })({ entry: r, activity: a, user: e, display: s, onClose: z, onAction: Q, isMenuOpen: $, appContext: B });
    return 0 === K.length || e.bot
        ? null
        : (0, l.jsx)(c.Y, {
              targetElementRef: H ?? q,
              align: "top",
              position: "right",
              disablePointerEvents: !1,
              onRequestOpen: () => {
                  (Q({ action: "OPEN_MENU" }), F(!0));
              },
              renderPopout: (t) => {
                  let { closePopout: n } = t;
                  return (0, l.jsx)("div", {
                      onClick: (t) => t.stopPropagation(),
                      children: (0, l.jsx)(u.W, {
                          "data-menu-migrated-auto": !0,
                          navId: m.n,
                          onClose: () => {
                              (n(), F(!1));
                          },
                          "aria-label": j.intl.string(j.t.PlAQz1),
                          onSelect: o,
                          children: (0, l.jsx)(d.rX, { children: K }),
                      }),
                  });
              },
              children: n,
          });
}
var B = e(260155);
function H(t) {
    let n = i.useRef(null);
    return (0, l.jsx)(z, {
        ...t,
        targetElementRef: n,
        children: (t) =>
            (0, l.jsx)(a.m, {
                targetElementRef: n,
                text: j.intl.string(j.t["UKOtz+"]),
                ariaHidden: !0,
                children: (0, l.jsx)(r.D, {
                    ...t,
                    innerRef: n,
                    "aria-label": j.intl.string(j.t["UKOtz+"]),
                    onClick: (n) => {
                        (n.stopPropagation(), t.onClick(n));
                    },
                    onContextMenu: (n) => {
                        (n.preventDefault(), t.onClick(n));
                    },
                    className: B.He,
                    children: (0, l.jsx)(s.MoreHorizontalIcon, {
                        color: o.A.colors.INTERACTIVE_TEXT_DEFAULT,
                        size: "xs",
                    }),
                }),
            }),
    });
}
