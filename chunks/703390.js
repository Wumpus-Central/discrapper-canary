var t = i(477900),
    n = i(582128),
    l = i(503698),
    r = i.n(l),
    a = i(866665),
    d = i(939249),
    c = i(481901),
    o = i(115723),
    u = i(683438);
if (221552 == i.j) var m = i(834730);
var x = i(971197),
    h = i(218866),
    j = i(631631),
    g = i(776060),
    v = i(79918),
    f = i(215380),
    p = i(146587),
    N = i(879330);
function b(e) {
    let { icon: s, label: i, pressed: n, onClick: l } = e;
    return (0, t.jsx)(a.m, {
        text: i,
        ariaHidden: !0,
        children: (0, t.jsx)(d.D, {
            className: r()(N.CU, { [N.wQ]: n }),
            "aria-label": i,
            "aria-pressed": n,
            onClick: l,
            children: (0, t.jsx)(s, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function C(e) {
    let { view: s, onChange: i } = e;
    return (0, t.jsxs)("div", {
        className: N.MH,
        role: "group",
        "aria-label": p.intl.string(f.default.nKIWDQ),
        children: [
            (0, t.jsx)(b, {
                icon: c.GridSquareIcon,
                label: p.intl.string(f.default.jHWBqa),
                pressed: "grid" === s,
                onClick: () => i("grid"),
            }),
            (0, t.jsx)(b, {
                icon: o.ListViewIcon,
                label: p.intl.string(f.default.iGLR7p),
                pressed: "list" === s,
                onClick: () => i("list"),
            }),
        ],
    });
}
function y(e) {
    let { query: s, onQueryChange: i, view: n, onViewChange: l } = e;
    return (0, t.jsxs)("div", {
        className: N.KE,
        children: [
            (0, t.jsx)("div", {
                className: N.$P,
                children: (0, t.jsx)(u.I, {
                    query: s,
                    onChange: i,
                    onClear: () => i(""),
                    size: "sm",
                    placeholder: p.intl.string(f.default["2y8sUh"]),
                    "aria-label": p.intl.string(f.default["3o+t2r"]),
                }),
            }),
            (0, t.jsx)(C, { view: n, onChange: l }),
        ],
    });
}
let I = 221552 == i.j ? [] : null;
i.d(
    s,
    {},
    {
        A: function (e) {
            let { guildId: s, participating: i, shared: l = I, columns: r } = e,
                [a, d] = n.useState(""),
                [c, o] = (0, v.A)(s),
                u = (0, x.V)(),
                b = "" !== a.trim(),
                C = n.useMemo(() => (b ? (0, h.Z)([...i, ...l], a) : []), [b, i, l, a]);
            return (0, t.jsxs)("div", {
                className: N.dt,
                children: [
                    (0, t.jsx)(y, { query: a, onQueryChange: d, view: c, onViewChange: o }),
                    b
                        ? C.length > 0
                            ? (0, t.jsx)(g.A, {
                                  title: p.intl.string(f.default.wzcPrM),
                                  projects: C,
                                  guildId: s,
                                  view: c,
                                  columns: r,
                                  collapsible: !1,
                                  hideOwner: u,
                              })
                            : (0, t.jsx)(m.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  className: N.kc,
                                  children: p.intl.string(f.default.X37fkR),
                              })
                        : (0, t.jsxs)(t.Fragment, {
                              children: [
                                  (0, t.jsx)(g.A, {
                                      title: (0, j.x)(s),
                                      projects: i,
                                      guildId: s,
                                      view: c,
                                      columns: r,
                                      hideOwner: u,
                                  }),
                                  (0, t.jsx)(g.A, {
                                      title: p.intl.string(f.default["0A2hXa"]),
                                      projects: l,
                                      guildId: s,
                                      view: c,
                                      columns: r,
                                      hideOwner: u,
                                  }),
                              ],
                          }),
                ],
            });
        },
        b: y,
    },
);
