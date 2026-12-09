var s = n(477900),
    u = n(582128),
    r = n(503698),
    o = n.n(r),
    a = n(855986),
    i = n(950305),
    c = n(834730),
    t = n(260498),
    d = n(694185),
    p = n(967828),
    h = n(258576),
    x = n(792996),
    b = n(98478);
function j(l) {
    let { icon: e, label: n } = l;
    return (0, s.jsxs)("li", {
        className: b.tag,
        children: [
            (0, s.jsx)(e, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, s.jsx)(c.E, { className: b.label, variant: "body-xs/medium", color: "none", children: n }),
        ],
    });
}
n.d(
    e,
    {},
    {
        A: function (l) {
            let { projectId: e, size: n, onCover: r, preview: c = !1, className: f } = l,
                _ = (0, a.bG)([t.Ay], () => (null != e ? t.Ay.getProject(e) : void 0), [e]),
                m = c ? (_?.preview_supported_surfaces ?? _?.supported_surfaces) : _?.supported_surfaces,
                v = u.useMemo(() => (0, d.bQ)(m ?? []), [m]),
                g = _?.install_scope === "user";
            return null != v || g
                ? (0, s.jsxs)("ul", {
                      className: o()(b.tags, b[n], { [b.onCover]: r }, f),
                      children: [
                          null != v ? (0, s.jsx)(j, { icon: p.d[v], label: (0, d.T8)(v) }) : null,
                          g ? (0, s.jsx)(j, { icon: i.UserIcon, label: x.intl.string(h.default.KxFFKT) }) : null,
                      ],
                  })
                : null;
        },
    },
);
