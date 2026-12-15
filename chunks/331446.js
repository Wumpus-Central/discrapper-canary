var i = n(477900),
    a = n(582128),
    r = n(265872),
    s = n(866665),
    l = n(939249),
    o = n(834730),
    u = n(7834);
let c = a.lazy(() =>
    Promise.all([n.e(131223), n.e(446054)])
        .then(n.bind(n, 680901))
        .then((e) => ({ default: e.ClipParticipantsList })),
);
n.d(
    t,
    {},
    {
        w: function (e) {
            let { participants: t, maxVisibleParticipants: n, overflowLabel: d, guildId: b, layerContext: f } = e,
                h = a.useRef(null),
                g = t.length - n,
                m = (0, a.useCallback)(
                    () => (0, i.jsx)(a.Suspense, { fallback: null, children: (0, i.jsx)(c, { users: t, guildId: b }) }),
                    [t, b],
                );
            return (0, i.jsx)(r.Y, {
                renderPopout: m,
                layerContext: f,
                targetElementRef: h,
                position: "right",
                children: (e) =>
                    (0, i.jsx)(s.m, {
                        text: d,
                        ariaHidden: !0,
                        children: (0, i.jsx)(l.D, {
                            ...e,
                            innerRef: h,
                            className: u.x,
                            "aria-label": d,
                            onClick: (t) => {
                                (t.stopPropagation(), e.onClick?.(t));
                            },
                            children: (0, i.jsxs)(o.E, {
                                className: u.s,
                                variant: "body-xs/medium",
                                color: "interactive-text-default",
                                children: ["+", g],
                            }),
                        }),
                    }),
            });
        },
    },
);
