var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(855986),
    o = n(554146),
    c = n(366010),
    u = n(194261),
    d = n(604121),
    m = n(403581),
    f = n(834730),
    h = n(736653),
    g = n(775602),
    E = n(263775),
    p = n(49999),
    I = n(792996),
    A = n(988864);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { className: t } = e,
                n = (0, h.Ay)(),
                l = (0, c.q)(n);
            return (0, i.jsxs)("div", {
                className: r()(A.gg, t),
                children: [
                    (0, i.jsx)("div", { className: A.d6 }),
                    (0, i.jsx)("div", { className: A.FV }),
                    (0, i.jsxs)("div", {
                        className: A.tP,
                        children: [
                            (0, i.jsx)("div", { className: A.Mq }),
                            (0, i.jsx)("div", {
                                className: A._Y,
                                children: (0, i.jsx)(u.LockIcon, { size: "xs", color: l ? "black" : "white" }),
                            }),
                            (0, i.jsx)("div", { className: A.Ss }),
                        ],
                    }),
                    (0, i.jsx)("div", { className: A.KI }),
                ],
            });
        },
        a: function () {
            let e = (0, a.bG)([g.Ay], () => g.Ay.useReducedMotion),
                [t, s] = (0, E.kn)([o.M.TRIAL_NUX_EMOJI_PICKER]),
                c = t === o.M.TRIAL_NUX_EMOJI_PICKER;
            return (
                l.useEffect(
                    () => () => {
                        c && s(p.i.TAKE_ACTION);
                    },
                    [c, s],
                ),
                (0, i.jsxs)("div", {
                    className: r()(A.gg, A.sk),
                    children: [
                        (0, i.jsx)("div", { className: A.d6 }),
                        (0, i.jsx)("div", { className: r()(A.FV, A.ys, { [A.VN]: e || !c }) }),
                        (0, i.jsxs)("div", {
                            className: A.tP,
                            children: [
                                (0, i.jsx)("div", { className: A.Mq }),
                                !e &&
                                    c &&
                                    (0, i.jsx)(d.a, {
                                        className: A.UV,
                                        loop: !1,
                                        importData: () => n.e(131838).then(n.t.bind(n, 650125, 19)),
                                    }),
                                (0, i.jsxs)("div", {
                                    className: r()(A.bl, { [A.VN]: e || !c }),
                                    children: [
                                        (0, i.jsx)(m.NitroWheelIcon, { size: "xs", color: "white" }),
                                        (0, i.jsx)(f.E, {
                                            variant: "body-xs/medium",
                                            color: "text-overlay-light",
                                            lineClamp: 1,
                                            children: I.intl.string(I.t["BMw+7I"]),
                                        }),
                                    ],
                                }),
                                (0, i.jsx)("div", { className: A.Ss }),
                            ],
                        }),
                        (0, i.jsx)("div", { className: A.EL }),
                    ],
                })
            );
        },
    },
);
