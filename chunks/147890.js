var s = e(477900),
    u = e(582128),
    o = e(503698),
    r = e.n(o),
    a = e(855986),
    i = e(950305),
    c = e(834730),
    t = e(260498),
    d = e(694185),
    p = e(967828),
    h = e(258576),
    x = e(792996),
    b = e(98478);
function j(l) {
    let { icon: n, label: e } = l;
    return (0, s.jsxs)("li", {
        className: b.tag,
        children: [
            (0, s.jsx)(n, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(c.E, { className: b.label, variant: "body-xs/medium", color: "none", children: e }),
        ],
    });
}
e.d(
    n,
    {},
    {
        A: function (l) {
            let { projectId: n, size: e, onCover: o, className: c } = l,
                m = (0, a.bG)([t.Ay], () => (null != n ? t.Ay.getProject(n) : void 0), [n]),
                f = m?.supported_surfaces,
                g = u.useMemo(() => (0, d.bQ)(f ?? []), [f]),
                k = m?.install_scope === "user";
            return null != g || k
                ? (0, s.jsxs)("ul", {
                      className: r()(b.tags, b[e], { [b.onCover]: o }, c),
                      children: [
                          null != g ? (0, s.jsx)(j, { icon: p.d[g], label: (0, d.T8)(g) }) : null,
                          k ? (0, s.jsx)(j, { icon: i.UserIcon, label: x.intl.string(h.default.KxFFKT) }) : null,
                      ],
                  })
                : null;
        },
    },
);
