var l = n(477900),
    s = n(582128),
    r = n(499462),
    i = n(913183),
    a = n(834730),
    o = n(299871),
    c = n(447404),
    u = n(696016),
    d = n(49247);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { targetElementRef: t, shouldShow: n, text: A, onRequestClose: g } = e,
                { preventIdle: f, allowIdle: h } = (0, c.o)("clips-in-call-notice");
            return (
                s.useEffect(() => {
                    if (n) return (f(), h);
                }, [n, f, h]),
                (0, l.jsxs)(r.x0, {
                    targetElementRef: t,
                    shouldShow: n,
                    position: "bottom",
                    alignmentStrategy: "trigger-center",
                    caretConfig: { align: "end" },
                    onRequestClose: g,
                    children: [
                        (0, l.jsxs)("div", {
                            className: d.Qs,
                            children: [
                                (0, l.jsx)(a.E, {
                                    variant: "body-sm/medium",
                                    color: "text-strong",
                                    className: d.Qq,
                                    children: A,
                                }),
                                (0, l.jsx)(o.r, { durationMs: u.Vi, className: d.p4 }),
                            ],
                        }),
                        (0, l.jsx)(i.F, {}),
                    ],
                })
            );
        },
    },
);
