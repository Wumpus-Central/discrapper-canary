var a = n(477900),
    r = n(582128),
    i = n(265872),
    l = n(866665),
    s = n(939249),
    o = n(834730),
    u = n(7834);
let d = r.lazy(() =>
    Promise.all([n.e(131223), n.e(446054)])
        .then(n.bind(n, 680901))
        .then((e) => ({ default: e.ClipParticipantsList })),
);
n.d(
    t,
    {},
    {
        w: function (e) {
            let { participants: t, maxVisibleParticipants: n, overflowLabel: c, guildId: f, layerContext: b } = e,
                g = r.useRef(null),
                h = t.length - n,
                p = (0, r.useCallback)(
                    () => (0, a.jsx)(r.Suspense, { fallback: null, children: (0, a.jsx)(d, { users: t, guildId: f }) }),
                    [t, f],
                );
            return (0, a.jsx)(i.Y, {
                renderPopout: p,
                layerContext: b,
                targetElementRef: g,
                position: "right",
                children: (e) =>
                    (0, a.jsx)(l.m, {
                        text: c,
                        ariaHidden: !0,
                        children: (0, a.jsx)(s.D, {
                            ...e,
                            innerRef: g,
                            className: u.x,
                            "aria-label": c,
                            onClick: (t) => {
                                (t.stopPropagation(), e.onClick?.(t));
                            },
                            children: (0, a.jsxs)(o.E, {
                                className: u.s,
                                variant: "body-xs/medium",
                                color: "interactive-text-default",
                                children: ["+", h],
                            }),
                        }),
                    }),
            });
        },
    },
);
