var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(834730),
    o = n(28863),
    d = n(855986),
    c = n(473193),
    u = n(775602),
    _ = n(36075),
    E = n(545442),
    A = n(400590);
function f(e) {
    let {
            roleStyle: t,
            name: n,
            colorString: a,
            roleName: o,
            colorStrings: d,
            dotAlignment: u = "left",
            className: f,
            nameTextClassName: h,
            animateRoleGradient: I,
            variant: p,
            displayNameStylesFont: m = "",
            displayInline: g = !1,
        } = e,
        T = r.useContext(c.C),
        [S, N] = r.useState(!1),
        C = r.useCallback(() => {
            N(!0);
        }, []),
        O = r.useCallback(() => {
            N(!1);
        }, []),
        R = "username" === t,
        y = null != d && null != d.primaryColor && null != d.secondaryColor,
        L = R && y,
        {
            gradientStyle: b,
            gradientClassname: D,
            gradientGlowClassname: v,
        } = (0, _.v5)({ colorStrings: d, roleStyle: "username", animateGradient: I || S || T?.animate }),
        P = (0, _.CR)(n),
        M = { className: s()(A.UU, h, m, { [A.Xh]: R, [D]: L }), children: P },
        U = { className: s()(A.lD, v, m), children: n },
        w =
            "dot" === t
                ? (0, i.jsx)(E.W, {
                      color: a,
                      colors: y ? d : null,
                      name: o,
                      className: "left" === u ? A.Hf : A.WN,
                      hoverOverride: I || S || T?.animate,
                  })
                : null;
    return (0, i.jsxs)("span", {
        className: s()(f, A.kL, { [A.mO]: g }),
        onMouseEnter: C,
        onMouseLeave: O,
        children: [
            "left" === u && w,
            (0, i.jsxs)("span", {
                className: s()(A.VW, { [A.mO]: g }),
                style: { color: R && !y && null != a ? a : void 0, ...(L ? b : {}) },
                children: [
                    null != p
                        ? (0, i.jsx)(l.E, { tag: "span", color: "currentColor", variant: p, ...M })
                        : (0, i.jsx)("span", { ...M }),
                    L &&
                        (null != p
                            ? (0, i.jsx)(l.E, {
                                  tag: "span",
                                  color: "currentColor",
                                  "aria-hidden": !0,
                                  variant: p,
                                  ...U,
                              })
                            : (0, i.jsx)("span", { "aria-hidden": !0, ...U })),
                ],
            }),
            "right" === u && w,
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
                    roleName: r,
                    dotAlignment: a,
                    className: s,
                    colorStrings: l,
                    animateRoleGradient: c,
                    displayInline: _,
                    ref: E,
                    ...A
                } = e,
                h = (0, d.bG)([u.Ay], () => u.Ay.roleStyle),
                I = "username" === h,
                p = (0, i.jsx)(f, {
                    roleStyle: h,
                    name: t,
                    colorString: n,
                    roleName: r,
                    dotAlignment: a,
                    className: s,
                    colorStrings: l,
                    animateRoleGradient: c,
                    displayInline: _,
                }),
                m = I && null != n ? { color: n } : void 0;
            return (0, i.jsx)(o.Anchor, { ...A, children: p, style: m, ref: E });
        },
        g: function (e) {
            let t = (0, d.bG)([u.Ay], () => u.Ay.roleStyle);
            return (0, i.jsx)(f, { ...e, roleStyle: t });
        },
    },
);
