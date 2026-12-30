var a = l(477900);
l(582128);
var n = l(855986),
    r = l(834730),
    i = l(43990),
    t = l(289873),
    c = l(233470),
    d = l(260498),
    o = l(215380),
    u = l(146587),
    m = l(730731);
l.d(
    s,
    {},
    {
        A: function (e) {
            let { hasProjects: s, searchEmptyClassName: l } = e,
                h = (0, n.bG)([d.Ay], () => d.Ay.getOwnedProjectsFetchState());
            return s
                ? (0, a.jsx)(r.E, {
                      variant: "body-sm/normal",
                      color: "text-subtle",
                      className: l,
                      children: u.intl.string(o.default.X37fkR),
                  })
                : "error" === h
                  ? (0, a.jsxs)("div", {
                        className: m.w,
                        children: [
                            (0, a.jsx)(r.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: u.intl.string(o.default.DJAPMO),
                            }),
                            (0, a.jsx)(i.$, {
                                variant: "secondary",
                                size: "sm",
                                text: u.intl.string(o.default["WFJ/vb"]),
                                onClick: () => (0, c.listMyProjects)(),
                            }),
                        ],
                    })
                  : "success" !== h
                    ? (0, a.jsx)("div", { className: m.w, children: (0, a.jsx)(t.y, {}) })
                    : null;
        },
    },
);
