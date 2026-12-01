var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(156150),
    o = n(855986),
    c = n(554146),
    u = n(717421),
    d = n(343032),
    m = n(683063),
    E = n(403581),
    f = n(939249),
    I = n(775602),
    g = n(263775),
    h = n(287809),
    A = n(448645),
    p = n(49999),
    N = n(792996),
    _ = n(748798);
let C = { tension: 750, mass: 2.5, friction: 70 };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { checked: t, onClick: n, buttonRef: l } = e,
                j = (0, o.bG)([I.Ay], () => I.Ay.useReducedMotion),
                y = h.default.getCurrentUser(),
                x = null != y && !(0, A.TW)(y),
                S = x ? [] : [c.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
                [O, b] = (0, g.kn)(S),
                [T, v] = s.useState(!1),
                [R, L] = (0, u.z)(() => ({})),
                P = (0, a.animated)(d.SuperReactionIcon);
            s.useEffect(() => {
                let e = O === c.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
                e && (b(p.i.DISMISS), setTimeout(() => v(e), 200));
            }, [O, b]);
            let M = T
                    ? N.intl.string(N.t["Osi/uy"])
                    : t && !x
                      ? N.intl.string(N.t["5cRA/b"])
                      : N.intl.string(N.t.buV4av),
                D = T ? N.intl.string(N.t.ORK94p) : void 0;
            return (0, i.jsx)(m.u, {
                position: "top",
                title: D,
                body: M,
                asset: (0, i.jsx)(E.NitroWheelIcon, { size: "md", color: "currentColor" }),
                assetSize: 20,
                forceOpen: T,
                children: (0, i.jsx)(f.D, {
                    innerRef: l,
                    "aria-label": M,
                    "aria-pressed": t,
                    onClick: function () {
                        (L({
                            from: { rotate: t ? "360deg" : "0deg" },
                            to: { rotate: t ? "0deg" : "360deg" },
                            config: C,
                        }),
                            n?.(),
                            v(!1));
                    },
                    focusProps: { enabled: !1 },
                    className: r()(_.Pf, { [_.wM]: t }),
                    children: (0, i.jsx)(P, {
                        style: j ? void 0 : R,
                        size: "custom",
                        width: 20,
                        height: 20,
                        color: t ? "white" : "currentColor",
                        className: _.Kk,
                    }),
                }),
            });
        },
    },
);
