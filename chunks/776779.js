var n = i(477900);
i(582128);
var r = i(855986),
    a = i(192308),
    o = i(617020),
    u = i(454153),
    s = i(775602),
    l = i(976860),
    d = i(475489),
    p = i(652215),
    c = i(991104),
    y = i(146587);
i.d(
    e,
    {},
    {
        default: function (t) {
            let { onClose: e, ...i } = t,
                h = (0, r.bG)([s.Ay], () => s.Ay.useReducedMotion);
            return (0, n.jsx)("div", {
                onKeyDownCapture: function (t) {
                    t.repeat && ("Enter" === t.key || " " === t.key) && t.preventDefault();
                },
                children: (0, n.jsx)(o.k, {
                    ...i,
                    onClose: e,
                    gradientColor: "blue",
                    title: y.intl.string(c.default.hasoQT),
                    subtitle: y.intl.string(c.default.VuuFZt),
                    graphic: {
                        type: "rive",
                        rive: u.E,
                        props: { artboard: "Torbs_Multiply", dataBinding: { reducedMotion: h } },
                    },
                    actions: [
                        {
                            text: y.intl.string(c.default.PYOIyK),
                            variant: "secondary",
                            onClick: () => {
                                (e(), (0, a.Oo)(d.jK), (0, l.pX)(p.BVt.QUEST_HOME));
                            },
                        },
                        { text: y.intl.string(c.default.NhQXzj), variant: "primary", onClick: e, autoFocus: !1 },
                    ],
                }),
            });
        },
    },
);
