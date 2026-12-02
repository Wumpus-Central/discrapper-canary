var a = s(477900);
s(582128);
var n = s(855986),
    r = s(834730),
    t = s(821609),
    i = s(289873),
    c = s(233470),
    o = s(260498),
    d = s(258576),
    u = s(792996),
    m = s(730731);
s.d(
    l,
    {},
    {
        A: function (e) {
            let { hasProjects: l, searchEmptyClassName: s } = e,
                h = (0, n.bG)([o.Ay], () => o.Ay.getOwnedProjectsFetchState());
            return l
                ? (0, a.jsx)(r.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      className: s,
                      children: u.intl.string(d.default.X37fkR),
                  })
                : "error" === h
                  ? (0, a.jsxs)("div", {
                        className: m.w,
                        children: [
                            (0, a.jsx)(r.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: u.intl.string(d.default.DJAPMO),
                            }),
                            (0, a.jsx)(t.$, {
                                variant: "secondary",
                                size: "sm",
                                text: u.intl.string(d.default["WFJ/vb"]),
                                onClick: () => (0, c.listMyProjects)(),
                            }),
                        ],
                    })
                  : "success" !== h
                    ? (0, a.jsx)("div", { className: m.w, children: (0, a.jsx)(i.y, {}) })
                    : null;
        },
    },
);
