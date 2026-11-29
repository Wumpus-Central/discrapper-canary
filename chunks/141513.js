var l = r(477900);
r(582128);
var n = r(855986),
    s = r(834730),
    a = r(821609),
    i = r(289873),
    u = r(233470),
    o = r(260498),
    d = r(258576),
    c = r(792996),
    p = r(730731);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { hasProjects: t, searchEmptyClassName: r } = e,
                y = (0, n.bG)([o.Ay], () => o.Ay.getOwnedProjectsFetchState());
            return t
                ? (0, l.jsx)(s.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      className: r,
                      children: c.intl.string(d.default.X37fkR),
                  })
                : "error" === y
                  ? (0, l.jsxs)("div", {
                        className: p.w,
                        children: [
                            (0, l.jsx)(s.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: c.intl.string(d.default.DJAPMO),
                            }),
                            (0, l.jsx)(a.$, {
                                variant: "secondary",
                                size: "sm",
                                text: c.intl.string(d.default["WFJ/vb"]),
                                onClick: () => (0, u.listProjects)(),
                            }),
                        ],
                    })
                  : "success" !== y
                    ? (0, l.jsx)("div", { className: p.w, children: (0, l.jsx)(i.y, {}) })
                    : null;
        },
    },
);
