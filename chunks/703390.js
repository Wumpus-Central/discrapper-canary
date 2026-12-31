var i = l(477900),
    s = l(582128),
    n = l(503698),
    r = l.n(n),
    a = l(855986),
    d = l(866665),
    o = l(939249),
    u = l(481901),
    c = l(115723),
    m = l(683438);
if (221552 == l.j) var g = l(834730);
var f = l(71393),
    p = l(971197),
    h = l(218866),
    b = l(776060),
    y = l(79918),
    j = l(215380),
    x = l(146587),
    v = l(879330);
function P(t) {
    let { icon: e, label: l, pressed: s, onClick: n } = t;
    return (0, i.jsx)(d.m, {
        text: l,
        ariaHidden: !0,
        children: (0, i.jsx)(o.D, {
            className: r()(v.CU, { [v.wQ]: s }),
            "aria-label": l,
            "aria-pressed": s,
            onClick: n,
            children: (0, i.jsx)(e, { size: "refresh_sm", color: "currentColor" }),
        }),
    });
}
function w(t) {
    let { view: e, onChange: l } = t;
    return (0, i.jsxs)("div", {
        className: v.MH,
        role: "group",
        "aria-label": x.intl.string(j.default.nKIWDQ),
        children: [
            (0, i.jsx)(P, {
                icon: u.GridSquareIcon,
                label: x.intl.string(j.default.jHWBqa),
                pressed: "grid" === e,
                onClick: () => l("grid"),
            }),
            (0, i.jsx)(P, {
                icon: c.ListViewIcon,
                label: x.intl.string(j.default.iGLR7p),
                pressed: "list" === e,
                onClick: () => l("list"),
            }),
        ],
    });
}
function N(t) {
    let { query: e, onQueryChange: l, view: s, onViewChange: n } = t;
    return (0, i.jsxs)("div", {
        className: v.KE,
        children: [
            (0, i.jsx)("div", {
                className: v.$P,
                children: (0, i.jsx)(m.I, {
                    query: e,
                    onChange: l,
                    onClear: () => l(""),
                    size: "sm",
                    placeholder: x.intl.string(j.default["2y8sUh"]),
                    "aria-label": x.intl.string(j.default["3o+t2r"]),
                }),
            }),
            (0, i.jsx)(w, { view: s, onChange: n }),
        ],
    });
}
let I = 221552 == l.j ? [] : null;
l.d(
    e,
    {},
    {
        A: function (t) {
            let { guildId: e, participating: l, shared: n = I, columns: d } = t,
                [o, u] = s.useState(""),
                [c, m] = (0, y.A)(e),
                P = (0, a.bG)([f.A], () => f.A.getGuild(e)?.name, [e]),
                w = (0, p.V)(),
                k = "" !== o.trim(),
                A = s.useMemo(() => (k ? (0, h.Z)([...l, ...n], o) : []), [k, l, n, o]);
            return (0, i.jsxs)("div", {
                className: r()(v.dt, { [v.Dq]: "list" === c }),
                children: [
                    (0, i.jsx)(N, { query: o, onQueryChange: u, view: c, onViewChange: m }),
                    k
                        ? A.length > 0
                            ? (0, i.jsx)(b.A, {
                                  title: x.intl.string(j.default.wzcPrM),
                                  projects: A,
                                  guildId: e,
                                  view: c,
                                  columns: d,
                                  collapsible: !1,
                                  hideOwner: w,
                              })
                            : (0, i.jsx)(g.E, {
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  className: v.kc,
                                  children: x.intl.string(j.default.X37fkR),
                              })
                        : (0, i.jsxs)(i.Fragment, {
                              children: [
                                  (0, i.jsx)(b.A, {
                                      title: x.intl.string(j.default.ewtlbC),
                                      subtitle: P,
                                      projects: l,
                                      guildId: e,
                                      view: c,
                                      columns: d,
                                      hideOwner: w,
                                  }),
                                  (0, i.jsx)(b.A, {
                                      title: x.intl.string(j.default.hYZFbv),
                                      subtitle: P,
                                      projects: n,
                                      guildId: e,
                                      view: c,
                                      columns: d,
                                      hideOwner: w,
                                  }),
                              ],
                          }),
                ],
            });
        },
        b: N,
    },
);
