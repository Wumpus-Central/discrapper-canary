var n = i(477900);
i(582128);
var r = i(855986),
    a = i(192308),
    o = i(617020),
    s = i(454153),
    l = i(775602),
    u = i(976860),
    d = i(475489),
    p = i(652215),
    c = i(991104),
    h = i(146587);
i.d(
    e,
    {},
    {
        default: function (t) {
            let { onClose: e, ...i } = t,
                k = (0, r.bG)([l.Ay], () => l.Ay.useReducedMotion);
            return (0, n.jsx)("div", {
                onKeyDownCapture: function (t) {
                    t.repeat && ("Enter" === t.key || " " === t.key) && t.preventDefault();
                },
                children: (0, n.jsx)(o.k, {
                    ...i,
                    onClose: e,
                    gradientColor: "blue",
                    title: h.intl.string(c.default.hasoQT),
                    subtitle: h.intl.string(c.default.cR0S28),
                    graphic: {
                        type: "rive",
                        rive: s.E,
                        props: { artboard: "Torbs_Multiply", dataBinding: { reducedMotion: k } },
                    },
                    actions: [
                        {
                            text: h.intl.string(c.default["0h5Qiv"]),
                            variant: "secondary",
                            onClick: () => {
                                (e(), (0, a.Oo)(d.jK), (0, u.pX)(p.BVt.QUEST_HOME));
                            },
                        },
                        { text: h.intl.string(c.default.NhQXzj), variant: "primary", onClick: e, autoFocus: !1 },
                    ],
                }),
            });
        },
    },
);
