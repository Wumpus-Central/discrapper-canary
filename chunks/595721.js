var r = n(477900),
    o = n(582128),
    a = n(503698),
    i = n.n(a),
    l = n(640302);
n(83766);
var s = n(797139),
    _ = n(447199);
let c = o.createContext({ treatment: 0, hasArchived: !1 });
function d(e) {
    let { last: t, dimmed: n = !1 } = e,
        { treatment: a } = o.useContext(c);
    return 2 !== a
        ? null
        : (0, r.jsx)("span", {
              className: i()(s.GI, { [s.rX]: n }),
              "data-cap-project-spine": t ? "end" : "continuing",
              "aria-hidden": !0,
              children: (0, r.jsx)(l.bl, { isLast: t }),
          });
}
n.d(
    t,
    {},
    {
        f6: function (e) {
            let {
                    children: t,
                    header: n,
                    footer: a,
                    projectId: d,
                    name: p,
                    treatment: u,
                    lastActiveId: m,
                    hasArchived: g,
                    compact: h = !0,
                    lastRowExtraHeight: x = 0,
                } = e,
                C = o.useMemo(() => ({ treatment: u, lastActiveId: m, hasArchived: g }), [u, m, g]);
            if (0 === u) return (0, r.jsxs)(r.Fragment, { children: [n, t, a] });
            let f = o.Children.toArray(t);
            return (0, r.jsx)(c.Provider, {
                value: C,
                children: (0, r.jsx)("li", {
                    role: "presentation",
                    className: s.iE,
                    "data-cap-project-grouping": u,
                    "data-cap-group-project": d,
                    children: (0, r.jsx)("ul", {
                        role: "group",
                        "aria-label": p ?? "Project conversations",
                        className: i()(s.Os, { [s.om]: 1 === u, [s.zr]: 2 === u }),
                        children:
                            2 === u
                                ? (0, r.jsxs)(r.Fragment, {
                                      children: [
                                          n,
                                          f.length > 0
                                              ? (0, r.jsx)("li", {
                                                    role: "presentation",
                                                    className: _.k,
                                                    children: (0, r.jsxs)("ul", {
                                                        role: "group",
                                                        "aria-label": p ?? "Project conversations",
                                                        children: [
                                                            (0, r.jsx)(l.qG, { lastRowExtraHeight: x + 16 * !h }),
                                                            f,
                                                        ],
                                                    }),
                                                })
                                              : null,
                                          a,
                                      ],
                                  })
                                : (0, r.jsxs)(r.Fragment, { children: [n, t, a] }),
                    }),
                }),
            });
        },
        hs: function (e) {
            let { threadId: t } = e,
                { lastActiveId: n } = o.useContext(c);
            return (0, r.jsx)(d, { last: t === n });
        },
        s$: c,
        v0: d,
    },
);
