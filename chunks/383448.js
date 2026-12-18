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
    g = i(652215),
    A = i(146587),
    f = i(342528);
i.d(
    t,
    {},
    {
        A: function (e) {
            let { user: t, className: i } = e,
                {
                    isPendingIncoming: l,
                    isBlocked: m,
                    isIgnored: h,
                } = (0, a.cf)([u.A], () => ({
                    isPendingIncoming: u.A.getRelationshipType(t.id) === g.eA$.PENDING_INCOMING,
                    isBlocked: u.A.isBlocked(t.id),
                    isIgnored: u.A.isIgnored(t.id),
                }));
            return m || (h && !l)
                ? (0, n.jsxs)(c.A.Overlay, {
                      className: s()(f.k, i),
                      children: [
                          m &&
                              (0, n.jsx)(r.E, {
                                  variant: "body-sm/semibold",
                                  color: "text-default",
                                  children: A.intl.string(A.t["oC/fU6"]),
                              }),
                          h &&
                              (0, n.jsxs)(n.Fragment, {
                                  children: [
                                      (0, n.jsx)(r.E, {
                                          variant: "body-sm/semibold",
                                          color: "text-default",
                                          children: A.intl.string(A.t.HXz5An),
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
                                                  children: A.intl.format(A.t.PrtAqy, {
                                                      unignoreHook: (e, i) =>
                                                          (0, n.jsx)(
                                                              d.Anchor,
                                                              {
                                                                  onClick: () =>
                                                                      o.A.unignoreUser(
                                                                          t.id,
                                                                          "UserProfileRemediatedNotice",
                                                                      ),
                                                                  children: e,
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
