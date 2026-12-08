var n = l(477900),
    r = l(582128),
    u = l(503698),
    a = l.n(u),
    c = l(855986),
    o = l(950305),
    i = l(834730),
    t = l(260498),
    d = l(694185),
    p = l(967828),
    x = l(258576),
    h = l(792996),
    b = l(98478);
function j(s) {
    let { icon: e, label: l } = s;
    return (0, n.jsxs)("li", {
        className: b.tag,
        children: [
            (0, n.jsx)(e, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, n.jsx)(i.E, { className: b.label, variant: "body-xs/medium", color: "none", children: l }),
        ],
    });
}
l.d(
    e,
    {},
    {
        A: function (s) {
            let { projectId: e, size: l, onCover: u, preview: i = !1, className: _ } = s,
                f = (0, c.bG)([t.Ay], () => (null != e ? t.Ay.getProject(e) : void 0), [e]),
                m = i ? (f?.preview_supported_surfaces ?? f?.supported_surfaces) : f?.supported_surfaces,
                v = r.useMemo(() => (0, d.bQ)(m ?? []), [m]),
                g = f?.install_scope === "user";
            return null != v || g
                ? (0, n.jsxs)("ul", {
                      className: a()(b.tags, b[l], { [b.onCover]: u }, _),
                      children: [
                          null != v ? (0, n.jsx)(j, { icon: p.d[v], label: (0, d.T8)(v) }) : null,
                          g ? (0, n.jsx)(j, { icon: o.UserIcon, label: h.intl.string(x.default.KxFFKT) }) : null,
                      ],
                  })
                : null;
        },
    },
);
