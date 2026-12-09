i.d(n, { $: () => W, A: () => w });
var e = i(477900),
    o = i(582128),
    l = i(855986),
    r = i(265872),
    c = i(165862),
    a = i(477782),
    s = i(365199),
    u = i(793574),
    p = i(688810),
    d = i(991690),
    f = i(173936),
    g = i(735991),
    I = i(287809),
    A = i(957565),
    b = i(342384),
    x = i(878014),
    P = i(404938),
    R = i(192308),
    h = i(331322),
    O = i(928658),
    _ = i(632738),
    j = i(627363),
    y = i(587895),
    k = i(792996);
let C = "useReportAppItemModal";
var v = i(50268),
    E = i(239211),
    N = i(399476),
    m = i(183555),
    L = i(851767),
    U = i(256847),
    S = i(993401),
    B = i(518477);
function G(t) {
    let { user: n, guildId: i, viewProfileItem: o, popoutTargetRef: S, children: G } = t,
        { trackUserProfileAction: W } = (0, m.NJ)(),
        { analyticsLocations: w, newestAnalyticsLocation: K } = (0, p.Ay)(u.A.USER_PROFILE_OVERFLOW_MENU),
        M = (0, l.bG)([L.A], () => L.A.getUserProfile(n.id)),
        T = M?.application,
        V = (0, E.A)({
            user: n,
            guildId: i,
            location: K,
            onBlock: () => W({ action: "BLOCK", analyticsLocations: w }),
            onUnblock: () => W({ action: "UNBLOCK", analyticsLocations: w }),
        }),
        Y = (0, N.A)({
            user: n,
            guildId: i,
            location: K,
            onIgnore: () => W({ action: "IGNORE", analyticsLocations: w }),
            onUnignore: () => W({ action: "UNIGNORE", analyticsLocations: w }),
        }),
        D = (function (t) {
            let { applicationId: n, ...i } = t;
            return null == n
                ? null
                : (0, e.jsx)(a.Dr, {
                      id: "report-app",
                      color: i.color,
                      label: k.intl.string(k.t.NgA5vp),
                      action: () =>
                          (function (t, n) {
                              function i() {
                                  ((0, R.Oo)(C), n.onSubmit?.());
                              }
                              (0, R.mM)(
                                  async () => {
                                      await j.Ay.fetchApplication(t);
                                      let o = y.A.getApplication(t);
                                      return (t) =>
                                          (0, e.jsx)(P.a, {
                                              title: k.intl.string(k.t.Bd10bR),
                                              actions: [],
                                              ...t,
                                              children: (0, e.jsxs)(h.B, {
                                                  children: [
                                                      (0, e.jsx)(_.PQ, {
                                                          variant: "clickable",
                                                          title: k.intl.string(k.t.eyEkG1),
                                                          description: k.intl.string(k.t.ptItsj),
                                                          onButtonPress: () =>
                                                              (0, O.NW)(n.user, n.guildId, i, n.appContext),
                                                      }),
                                                      (0, e.jsx)(_.PQ, {
                                                          variant: "clickable",
                                                          title: k.intl.string(k.t.atP0yX),
                                                          description: k.intl.string(k.t.UGg603),
                                                          onButtonPress: () => {
                                                              (0, O.r3)({
                                                                  application: o,
                                                                  entrypoint: n.entrypoint ?? "user_profile",
                                                                  contextualGuildId: n.guildId,
                                                                  contextualChannelId: n.channelId,
                                                                  onSubmit: i,
                                                                  appContext: n.appContext,
                                                              });
                                                          },
                                                      }),
                                                  ],
                                              }),
                                          });
                                  },
                                  { modalKey: C },
                              );
                          })(n, i),
                  });
        })({
            applicationId: T?.id,
            user: n,
            guildId: i,
            onSubmit: () => W({ action: "REPORT", analyticsLocations: w }),
            color: "danger",
        }),
        F = (0, v.A)({
            id: T?.id,
            label: k.intl.string(k.t["+NP/b2"]),
            onSuccess: () => W({ action: "COPY_APP_ID", analyticsLocations: w }),
        }),
        X = (function (t) {
            let { application: n, label: i, onSuccess: o, showIconFirst: l } = t;
            if (__OVERLAY__ || !A.p5 || null == n) return null;
            let r = I.default.getCurrentUser(),
                c = (0, g.EF)(n),
                s = `copy-app-link-${n.id}`;
            return (0, e.jsx)(
                a.Dr,
                {
                    id: s,
                    label: i,
                    action: function () {
                        if (null == n) return;
                        let t = (0, x.W)(n, d.U.MAIN)
                            ? (0, b.W)({ applicationId: n.id, referrerId: r?.id })
                            : (0, b.V)({ id: n.id, ...c });
                        null != t && (0, A.C)(t, o);
                    },
                    icon: l ? void 0 : f.LinkIcon,
                    iconLeft: l ? f.LinkIcon : void 0,
                    leadingAccessory: { type: "icon", icon: f.LinkIcon },
                },
                s,
            );
        })({
            application: T,
            label: k.intl.string(k.t.WqhZss),
            onSuccess: () => W({ action: "COPY_APP_LINK", analyticsLocations: w }),
        }),
        q = [
            [o, (0, U.A)({ user: n })],
            [Y, V, D],
            [X, F],
        ];
    return q.every((t) => t.every((t) => null == t))
        ? null
        : (0, e.jsx)(r.Y, {
              targetElementRef: S,
              renderPopout: (t) => {
                  let { closePopout: n } = t;
                  return (0, e.jsx)(c.W, {
                      "data-menu-migrated": !0,
                      navId: "user-bot-profile-overflow-menu",
                      onSelect: void 0,
                      onClose: n,
                      "aria-label": k.intl.string(k.t.AXIHpV),
                      children: q.map((t, n) => (0, e.jsx)(a.rX, { children: t.map((t) => t) }, n)),
                  });
              },
              children: (t) =>
                  G({
                      ...t,
                      action: B.pt.PRESS_OPTIONS,
                      icon: s.MoreHorizontalIcon,
                      tooltipText: k.intl.string(k.t["UKOtz+"]),
                  }),
          });
}
function W(t) {
    let n = o.useRef(null);
    return (0, e.jsx)(G, { ...t, popoutTargetRef: n, children: (t) => (0, e.jsx)(S.br, { buttonRef: n, ...t }) });
}
function w(t) {
    let n = o.useRef(null);
    return (0, e.jsx)(G, { ...t, popoutTargetRef: n, children: (t) => (0, e.jsx)(S.q3, { buttonRef: n, ...t }) });
}
