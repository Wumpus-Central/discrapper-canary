e.d(n, { $: () => W, A: () => K });
var i = e(477900),
    o = e(582128),
    l = e(855986),
    r = e(192308),
    c = e(165862),
    a = e(477782),
    s = e(954040),
    u = e(365199),
    p = e(793574),
    d = e(688810),
    f = e(991690),
    g = e(173936),
    I = e(735991),
    A = e(287809),
    b = e(957565),
    x = e(342384),
    P = e(878014),
    R = e(404938),
    h = e(331322),
    j = e(928658),
    O = e(632738),
    _ = e(627363),
    y = e(587895),
    k = e(146587);
let v = "useReportAppItemModal";
var C = e(657391),
    U = e(50268),
    E = e(239211),
    N = e(399476),
    m = e(183555),
    L = e(851767),
    S = e(256847),
    B = e(993401),
    w = e(518477);
function G(t) {
    let { user: n, applicationId: e, groups: o, closePopout: l } = t,
        s = (0, C.A)({
            botUser: n,
            applicationId: e,
            entryPoint: "bot_profile",
            location: "BotUserProfileOverflowMenuButton",
            onSelect: r.s7,
        });
    return (0, i.jsxs)(c.W, {
        "data-menu-migrated": !0,
        navId: "user-bot-profile-overflow-menu",
        onSelect: void 0,
        onClose: l,
        "aria-label": k.intl.string(k.t.AXIHpV),
        children: [
            null != s ? (0, i.jsx)(a.rX, { children: s }) : null,
            o.map((t, n) => (0, i.jsx)(a.rX, { children: t.map((t) => t) }, n)),
        ],
    });
}
function M(t) {
    let { user: n, guildId: e, viewProfileItem: o, popoutTargetRef: c, children: C } = t,
        { trackUserProfileAction: B } = (0, m.NJ)(),
        { analyticsLocations: M, newestAnalyticsLocation: W } = (0, d.Ay)(p.A.USER_PROFILE_OVERFLOW_MENU),
        K = (0, l.bG)([L.A], () => L.A.getUserProfile(n.id)),
        T = K?.application,
        V = (0, E.A)({
            user: n,
            guildId: e,
            location: W,
            onBlock: () => B({ action: "BLOCK", analyticsLocations: M }),
            onUnblock: () => B({ action: "UNBLOCK", analyticsLocations: M }),
        }),
        X = (0, N.A)({
            user: n,
            guildId: e,
            location: W,
            onIgnore: () => B({ action: "IGNORE", analyticsLocations: M }),
            onUnignore: () => B({ action: "UNIGNORE", analyticsLocations: M }),
        }),
        Y = (function (t) {
            let { applicationId: n, ...e } = t;
            return null == n
                ? null
                : (0, i.jsx)(a.Dr, {
                      id: "report-app",
                      color: e.color,
                      label: k.intl.string(k.t.NgA5vp),
                      action: () =>
                          (function (t, n) {
                              function e() {
                                  ((0, r.Oo)(v), n.onSubmit?.());
                              }
                              (0, r.mM)(
                                  async () => {
                                      await _.Ay.fetchApplication(t);
                                      let o = y.A.getApplication(t);
                                      return (t) =>
                                          (0, i.jsx)(R.a, {
                                              title: k.intl.string(k.t.Bd10bR),
                                              actions: [],
                                              ...t,
                                              children: (0, i.jsxs)(h.B, {
                                                  children: [
                                                      (0, i.jsx)(O.PQ, {
                                                          variant: "clickable",
                                                          title: k.intl.string(k.t.eyEkG1),
                                                          description: k.intl.string(k.t.ptItsj),
                                                          onButtonPress: () =>
                                                              (0, j.NW)(n.user, n.guildId, e, n.appContext),
                                                      }),
                                                      (0, i.jsx)(O.PQ, {
                                                          variant: "clickable",
                                                          title: k.intl.string(k.t.atP0yX),
                                                          description: k.intl.string(k.t.UGg603),
                                                          onButtonPress: () => {
                                                              (0, j.r3)({
                                                                  application: o,
                                                                  entrypoint: n.entrypoint ?? "user_profile",
                                                                  contextualGuildId: n.guildId,
                                                                  contextualChannelId: n.channelId,
                                                                  onSubmit: e,
                                                                  appContext: n.appContext,
                                                              });
                                                          },
                                                      }),
                                                  ],
                                              }),
                                          });
                                  },
                                  { modalKey: v },
                              );
                          })(n, e),
                  });
        })({
            applicationId: T?.id,
            user: n,
            guildId: e,
            onSubmit: () => B({ action: "REPORT", analyticsLocations: M }),
            color: "danger",
        }),
        D = (0, U.A)({
            id: T?.id,
            label: k.intl.string(k.t["+NP/b2"]),
            onSuccess: () => B({ action: "COPY_APP_ID", analyticsLocations: M }),
        }),
        F = (function (t) {
            let { application: n, label: e, onSuccess: o, showIconFirst: l } = t;
            if (__OVERLAY__ || !b.p5 || null == n) return null;
            let r = A.default.getCurrentUser(),
                c = (0, I.EF)(n),
                s = `copy-app-link-${n.id}`;
            return (0, i.jsx)(
                a.Dr,
                {
                    id: s,
                    label: e,
                    action: function () {
                        if (null == n) return;
                        let t = (0, P.W)(n, f.U.MAIN)
                            ? (0, x.W)({ applicationId: n.id, referrerId: r?.id })
                            : (0, x.V)({ id: n.id, ...c });
                        null != t && (0, b.C)(t, o);
                    },
                    icon: l ? void 0 : g.LinkIcon,
                    iconLeft: l ? g.LinkIcon : void 0,
                    leadingAccessory: { type: "icon", icon: g.LinkIcon },
                },
                s,
            );
        })({
            application: T,
            label: k.intl.string(k.t.WqhZss),
            onSuccess: () => B({ action: "COPY_APP_LINK", analyticsLocations: M }),
        }),
        q = [
            [o, (0, S.A)({ user: n })],
            [X, V, Y],
            [F, D],
        ];
    return q.every((t) => t.every((t) => null == t))
        ? null
        : (0, i.jsx)(s.Y, {
              targetElementRef: c,
              renderPopout: (t) => {
                  let { closePopout: e } = t;
                  return (0, i.jsx)(G, { user: n, applicationId: T?.id, groups: q, closePopout: e });
              },
              children: (t) =>
                  C({
                      ...t,
                      action: w.pt.PRESS_OPTIONS,
                      icon: u.MoreHorizontalIcon,
                      tooltipText: k.intl.string(k.t["UKOtz+"]),
                  }),
          });
}
function W(t) {
    let n = o.useRef(null);
    return (0, i.jsx)(M, { ...t, popoutTargetRef: n, children: (t) => (0, i.jsx)(B.br, { buttonRef: n, ...t }) });
}
function K(t) {
    let n = o.useRef(null);
    return (0, i.jsx)(M, { ...t, popoutTargetRef: n, children: (t) => (0, i.jsx)(B.q3, { buttonRef: n, ...t }) });
}
