var i = n(477900),
    l = n(834730),
    s = n(177953),
    r = n(769015),
    a = n(207661),
    o = n(217904);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { gameOrganization: t, application: n, game: d, trailing: c } = e,
                { memberCount: u, maxMembers: m } = t;
            return (0, i.jsxs)("div", {
                className: o.kw,
                children: [
                    (0, i.jsx)(a.A, { gameOrganization: t, application: n }),
                    (0, i.jsxs)("div", {
                        className: o.gB,
                        children: [
                            (0, i.jsx)(l.E, { variant: "body-md/semibold", color: "text-strong", children: t.name }),
                            (0, i.jsxs)(l.E, {
                                variant: "body-sm/medium",
                                color: "text-subtle",
                                className: o.xb,
                                children: [
                                    null != d
                                        ? (0, i.jsxs)("span", {
                                              className: o.iG,
                                              children: [(0, i.jsx)(r.A, { game: d, size: r.M.XXSMALL }), d.name],
                                          })
                                        : null,
                                    null != u
                                        ? (0, i.jsxs)("span", {
                                              className: o.iG,
                                              children: [
                                                  (0, i.jsx)(s.GroupIcon, { size: "sm" }),
                                                  u,
                                                  null != m ? `/${m}` : "",
                                              ],
                                          })
                                        : null,
                                ],
                            }),
                        ],
                    }),
                    c,
                ],
            });
        },
    },
);
