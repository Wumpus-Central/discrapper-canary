var n = i(477900);
i(582128);
var l = i(503698),
    s = i.n(l),
    a = i(855986),
    r = i(834730),
    d = i(28863),
    o = i(492366),
    u = i(994500),
    c = i(946356),
    A = i(652215),
    g = i(146587),
    m = i(342528);
i.d(
    e,
    {},
    {
        A: function (t) {
            let { user: e, className: i } = t,
                {
                    isPendingIncoming: l,
                    isBlocked: f,
                    isIgnored: h,
                } = (0, a.cf)([u.A], () => ({
                    isPendingIncoming: u.A.getRelationshipType(e.id) === A.eA$.PENDING_INCOMING,
                    isBlocked: u.A.isBlocked(e.id),
                    isIgnored: u.A.isIgnored(e.id),
                }));
            return f || (h && !l)
                ? (0, n.jsxs)(c.A.Overlay, {
                      className: s()(m.k, i),
                      children: [
                          f &&
                              (0, n.jsx)(r.E, {
                                  variant: "body-sm/semibold",
                                  color: "text-default",
                                  children: g.intl.string(g.t["oC/fU6"]),
                              }),
                          h &&
                              (0, n.jsxs)(n.Fragment, {
                                  children: [
                                      (0, n.jsx)(r.E, {
                                          variant: "body-sm/semibold",
                                          color: "text-default",
                                          children: g.intl.string(g.t.HXz5An),
                                      }),
                                      (0, n.jsxs)(n.Fragment, {
                                          children: [
                                              (0, n.jsx)(r.E, {
                                                  variant: "body-sm/semibold",
                                                  color: "text-default",
                                                  children: "\u2022",
                                              }),
                                              (0, n.jsx)(r.E, {
                                                  variant: "body-sm/semibold",
                                                  color: "text-default",
                                                  children: g.intl.format(g.t.PrtAqy, {
                                                      unignoreHook: (t, i) =>
                                                          (0, n.jsx)(
                                                              d.Anchor,
                                                              {
                                                                  onClick: () =>
                                                                      o.A.unignoreUser(
                                                                          e.id,
                                                                          "UserProfileRemediatedNotice",
                                                                      ),
                                                                  children: t,
                                                              },
                                                              i,
                                                          ),
                                                  }),
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                      ],
                  })
                : null;
        },
    },
);
