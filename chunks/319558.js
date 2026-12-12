(i.r(n), i.d(n, { default: () => W }));
var l = i(477900),
    a = i(582128),
    t = i(806163),
    c = i(837381),
    d = i(855986),
    s = i(602853),
    r = i(646514),
    o = i(862328),
    u = i(67811),
    p = i(442433),
    h = i(941971),
    j = i(900848),
    g = i(550591),
    m = i(751841),
    x = i(233470),
    A = i(260498),
    y = i(522265),
    f = i(104299),
    M = i(827813),
    b = i(165862),
    k = i(477782),
    v = i(152367),
    C = i(609731),
    I = i(137801),
    _ = i(258576),
    P = i(146587);
function S(e) {
    let { project: n } = e;
    return (0, l.jsxs)(b.W, {
        "data-menu-migrated": !0,
        navId: `conjure-pinned-app-${n.id}`,
        onClose: p.Z_,
        onSelect: p.Z_,
        "aria-label": n.name,
        children: [
            (0, l.jsx)(k.rX, {
                children: (0, l.jsx)(k.Dr, {
                    id: "edit-app",
                    label: P.intl.string(_.default.jMMrDM),
                    icon: v.MagicWandIcon,
                    leadingAccessory: { type: "icon", icon: v.MagicWandIcon },
                    action: () => (0, I.gD)(n.id, { edit: !0 }),
                }),
            }),
            (0, l.jsx)(k.rX, {
                children: (0, l.jsx)(k.Dr, {
                    id: "unpin",
                    label: P.intl.string(_.default.fQk4Zq),
                    icon: C.PinUprightSlashIcon,
                    leadingAccessory: { type: "icon", icon: C.PinUprightSlashIcon },
                    action: () => (0, I.Kv)(n.id),
                }),
            }),
        ],
    });
}
var D = i(17545);
function K(e) {
    let { project: n, selected: i } = e,
        [t, d] = a.useState(!1),
        m = (0, s.r)(r.A.modules.guildbar.AVATAR_SIZE),
        { url: x, glyphSize: A } = (0, y.A)(n, 2 * m),
        M = (0, c.Vd)(`conjure-app-${n.id}`),
        b = a.useCallback(() => (0, I.gD)(n.id), [n.id]),
        k = a.useCallback((e) => (0, p.jA)(e, () => (0, l.jsx)(S, { project: n })), [n]);
    return (0, l.jsxs)(j.c, {
        children: [
            (0, l.jsx)(h.A, { overlay: !0, hovered: t, selected: i }),
            (0, l.jsx)(g.A, {
                hideOnClick: !0,
                text: n.name,
                selected: i,
                children: (0, l.jsx)(o.Q, {
                    selected: i,
                    children: (0, l.jsx)(u.j, {
                        ariaLabel: n.name,
                        name: null != x ? n.name : void 0,
                        icon: x,
                        selected: i || t,
                        onMouseEnter: () => d(!0),
                        onMouseLeave: () => d(!1),
                        onClick: b,
                        onContextMenu: k,
                        "aria-selected": i,
                        ...M,
                        children:
                            null == x
                                ? (0, l.jsx)("div", {
                                      className: D.T,
                                      children: (0, l.jsx)(f.A, {
                                          applicationId: n.application_id,
                                          name: n.name,
                                          glyphSize: Math.round(A / 2),
                                          className: D.V,
                                      }),
                                  })
                                : null,
                    }),
                }),
            }),
        ],
    });
}
function W() {
    let e = (0, m.WJ)((0, t.zy)().pathname),
        n = (0, d.yK)([M.A], () => [...M.A.getPinnedProjectIds()]),
        i = a.useMemo(() => (null == e || n.includes(e) ? n : [...n, e]), [n, e]),
        c = (0, d.yK)([A.Ay], () => i.filter((e) => null == A.Ay.getProject(e)), [i]);
    a.useEffect(() => {
        c.length > 0 && (0, x.tF)(c);
    }, [c]);
    let s = (0, d.yK)(
        [A.Ay],
        () => i.map((e) => A.Ay.getProject(e)).filter((e) => null != e && "user" === e.install_scope),
        [i],
    );
    return 0 === s.length
        ? null
        : (0, l.jsx)(l.Fragment, { children: s.map((n) => (0, l.jsx)(K, { project: n, selected: n.id === e }, n.id)) });
}
