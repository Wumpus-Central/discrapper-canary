i.d(t, { A: () => C });
var n = i(477900),
    l = i(582128),
    s = i(503698),
    a = i.n(s),
    r = i(834730),
    d = i(43990),
    o = i(688810),
    u = i(429913),
    c = i(769015),
    g = i(390848),
    A = i(39623),
    f = i(420825),
    m = i(22212),
    h = i(146587),
    I = i(266600);
function x(e) {
    let { userId: t, analyticsLocation: i } = e,
        s = (0, f.z)(t),
        [a, o] = l.useState(!1),
        u = l.useCallback(() => {
            (o(!0), (0, m.Yq)({ analyticsLocation: i, noteLength: s?.length ?? 0 }));
        }, [i, s]);
    return null == s
        ? null
        : (0, n.jsxs)("div", {
              className: I.kL,
              children: [
                  a
                      ? null
                      : (0, n.jsx)("div", {
                            className: I.p6,
                            children: (0, n.jsx)(d.$, {
                                icon: A.EyeIcon,
                                variant: "secondary",
                                size: "sm",
                                onClick: u,
                                text: h.intl.string(h.t.sB0q4C),
                            }),
                        }),
                  (0, n.jsx)(r.E, {
                      tag: "div",
                      className: a ? void 0 : I.R,
                      "aria-label": a ? s : "",
                      variant: "heading-sm/medium",
                      children: s,
                  }),
              ],
          });
}
var E = i(562153),
    v = i(183555),
    b = i(939496),
    y = i(996988),
    j = i(216057);
function C(e) {
    let { user: t, guildId: i, channelId: s, applicationId: A, isGameRelationship: f = !1, className: m } = e,
        { themeType: I } = (0, b.E)(),
        C = I === y.d.MODAL_V2,
        p = E.Ay.getName(i, s, t),
        { trackUserProfileAction: N } = (0, v.NJ)(),
        { newestAnalyticsLocation: k } = (0, o.Ay)(),
        { acceptFriendRequest: R, cancelFriendRequest: L } = (0, g.I)({
            userId: t.id,
            applicationId: A,
            isGameRelationship: f,
            location: k,
        }),
        S = l.useCallback(() => {
            (R(), N({ action: f ? "ACCEPT_GAME_FRIEND_REQUEST" : "ACCEPT_FRIEND_REQUEST" }));
        }, [R, f, N]),
        P = l.useCallback(() => {
            (L(), N({ action: f ? "IGNORE_GAME_FRIEND_REQUEST" : "IGNORE_FRIEND_REQUEST" }));
        }, [L, f, N]),
        W = null != A,
        U = (0, u.h)(A);
    return W && null == U
        ? null
        : (0, n.jsxs)("div", {
              className: a()(j.kL, m),
              children: [
                  W
                      ? (0, n.jsx)(r.E, {
                            variant: "body-sm/normal",
                            children: h.intl.format(f ? h.t.syHjLL : h.t.V15uUI, {
                                username: p,
                                applicationIcon: () =>
                                    (0, n.jsx)(c.A, { className: j.Gt, game: U, size: c.M.XXSMALL }, U?.id),
                                applicationName: U?.name,
                            }),
                        })
                      : (0, n.jsx)(r.E, {
                            variant: "body-sm/normal",
                            children: h.intl.format(h.t.uIomXw, { username: p }),
                        }),
                  (0, n.jsx)(x, { userId: t.id, analyticsLocation: "User Profile" }),
                  (0, n.jsxs)("div", {
                      className: j.UD,
                      children: [
                          (0, n.jsx)(d.$, {
                              variant: C ? "secondary" : "primary",
                              size: "sm",
                              onClick: S,
                              text: h.intl.string(h.t.Zcibdf),
                          }),
                          (0, n.jsx)(d.$, {
                              variant: "secondary",
                              size: "sm",
                              onClick: P,
                              text: h.intl.string(h.t.xuio0C),
                          }),
                      ],
                  }),
              ],
          });
}
