var i = t(477900),
    l = t(582128),
    s = t(499462),
    r = t(913183),
    o = t(834730),
    a = t(299871),
    c = t(447404),
    u = t(696016),
    d = t(49247);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { targetElementRef: n, shouldShow: t, text: g, onRequestClose: x } = e,
                { preventIdle: p, allowIdle: h } = (0, c.o)("clips-in-call-notice");
            return (
                l.useEffect(() => {
                    if (t) return (p(), h);
                }, [t, p, h]),
                (0, i.jsxs)(s.x0, {
                    targetElementRef: n,
                    shouldShow: t,
                    position: "bottom",
                    alignmentStrategy: "trigger-center",
                    caretConfig: { align: "end" },
                    onRequestClose: x,
                    children: [
                        (0, i.jsxs)("div", {
                            className: d.Qs,
                            children: [
                                (0, i.jsx)(o.E, {
                                    variant: "body-sm/medium",
                                    color: "text-strong",
                                    className: d.Qq,
                                    children: g,
                                }),
                                (0, i.jsx)(a.r, { durationMs: u.Vi, className: d.p4 }),
                            ],
                        }),
                        (0, i.jsx)(r.F, {}),
                    ],
                })
            );
        },
    },
);
