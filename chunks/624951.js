var i = e(477900),
    l = e(554146),
    a = e(805251),
    r = e(834730),
    s = e(359549),
    o = e(793574),
    c = e(688810),
    u = e(627363),
    d = e(263775),
    A = e(308335),
    x = e(21241),
    _ = e(939496),
    p = e(985629),
    f = e(996988),
    C = e(146587),
    E = e(41821);
e.d(
    n,
    {},
    {
        A: function (t) {
            let { applicationId: n, onAction: e, onClose: T, activity: m } = t,
                { analyticsLocations: I } = (0, c.Ay)(o.A.USER_PROFILE_ACTIVITY_CLOUD_PLAY_SECTION),
                { data: g } = (0, u.YY)(n),
                N = (0, s.JC)(g),
                { themeType: S } = (0, _.E)(),
                j = S === f.d.MODAL_V2,
                O = (0, A.o)(m?.application_id ?? n),
                P = N && j && null != g && !O,
                y = P ? [l.M.CLOUD_PLAY_NEW_BADGE] : [],
                [h] = (0, d.kn)(y);
            return P
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(x.A, { className: E.Xl }),
                          (0, i.jsxs)("div", {
                              className: E.DK,
                              children: [
                                  (0, i.jsxs)("div", {
                                      className: E.tJ,
                                      children: [
                                          h === l.M.CLOUD_PLAY_NEW_BADGE &&
                                              (0, i.jsx)(a.E, { type: "new", variant: "primary" }),
                                          (0, i.jsx)(r.E, {
                                              variant: "body-xs/medium",
                                              children: C.intl.string(C.t.IQjdmV),
                                          }),
                                      ],
                                  }),
                                  (0, i.jsx)(p.A, { application: g, onAction: e, onClose: T, analyticsLocations: I }),
                              ],
                          }),
                      ],
                  })
                : null;
        },
    },
);
