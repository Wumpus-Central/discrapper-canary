var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(834730),
    o = n(28863),
    d = n(855986),
    u = n(473193),
    c = n(775602),
    _ = n(36075),
    f = n(545442),
    E = n(400590);
function g(e) {
    let {
            roleStyle: t,
            name: n,
            colorString: r,
            roleName: o,
            colorStrings: d,
            dotAlignment: c = "left",
            className: g,
            nameTextClassName: m,
            animateRoleGradient: A,
            variant: p,
            displayNameStylesFont: S = "",
            displayInline: h = !1,
        } = e,
        y = i.useContext(u.C),
        [R, D] = i.useState(!1),
        b = i.useCallback(() => {
            D(!0);
        }, []),
        w = i.useCallback(() => {
            D(!1);
        }, []),
        T = "username" === t,
        M = null != d && null != d.primaryColor && null != d.secondaryColor,
        I = T && M,
        {
            gradientStyle: x,
            gradientClassname: G,
            gradientGlowClassname: N,
        } = (0, _.v5)({ colorStrings: d, roleStyle: "username", animateGradient: A || R || y?.animate }),
        H = (0, _.CR)(n),
        C = { className: a()(E.UU, m, S, { [E.Xh]: T, [G]: I }), children: H },
        L = { className: a()(E.lD, N, S), children: n },
        v =
            "dot" === t
                ? (0, l.jsx)(f.W, {
                      color: r,
                      colors: M ? d : null,
                      name: o,
                      className: "left" === c ? E.Hf : E.WN,
                      hoverOverride: A || R || y?.animate,
                  })
                : null;
    return (0, l.jsxs)("span", {
        className: a()(g, E.kL, { [E.mO]: h }),
        onMouseEnter: b,
        onMouseLeave: w,
        children: [
            "left" === c && v,
            (0, l.jsxs)("span", {
                className: a()(E.VW, { [E.mO]: h }),
                style: { color: T && !M && null != r ? r : void 0, ...(I ? x : {}) },
                children: [
                    null != p
                        ? (0, l.jsx)(s.E, { tag: "span", color: "currentColor", variant: p, ...C })
                        : (0, l.jsx)("span", { ...C }),
                    I &&
                        (null != p
                            ? (0, l.jsx)(s.E, {
                                  tag: "span",
                                  color: "currentColor",
                                  "aria-hidden": !0,
                                  variant: p,
                                  ...L,
                              })
                            : (0, l.jsx)("span", { "aria-hidden": !0, ...L })),
                ],
            }),
            "right" === c && v,
        ],
    });
}
n.d(
    t,
    {},
    {
        V: function (e) {
            let {
                    name: t,
                    colorString: n,
                    roleName: i,
                    dotAlignment: r,
                    className: a,
                    colorStrings: s,
                    animateRoleGradient: u,
                    displayInline: _,
                    ref: f,
                    ...E
                } = e,
                m = (0, d.bG)([c.Ay], () => c.Ay.roleStyle),
                A = "username" === m,
                p = (0, l.jsx)(g, {
                    roleStyle: m,
                    name: t,
                    colorString: n,
                    roleName: i,
                    dotAlignment: r,
                    className: a,
                    colorStrings: s,
                    animateRoleGradient: u,
                    displayInline: _,
                }),
                S = A && null != n ? { color: n } : void 0;
            return (0, l.jsx)(o.Anchor, { ...E, children: p, style: S, ref: f });
        },
        g: function (e) {
            let t = (0, d.bG)([c.Ay], () => c.Ay.roleStyle);
            return (0, l.jsx)(g, { ...e, roleStyle: t });
        },
    },
);
