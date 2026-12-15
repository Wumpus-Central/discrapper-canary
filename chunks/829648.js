var i = n(477900),
    a = n(582128),
    r = n(866665),
    s = n(939249),
    l = n(97808),
    o = n(778712),
    u = n(342296),
    c = n(427262),
    d = n(447177);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { user: t, guildId: n, layerContext: b } = e,
                f = a.useRef(null),
                h = (0, c.$3)(t);
            return (0, i.jsx)(u.A, {
                targetElementRef: f,
                shouldPreload: !0,
                user: t,
                guildId: n,
                position: "bottom",
                layerContext: b,
                children: (e) =>
                    (0, i.jsx)(r.m, {
                        text: h,
                        ariaHidden: !0,
                        children: (0, i.jsx)(s.D, {
                            ...e,
                            innerRef: f,
                            className: d.RB,
                            onClick: (t) => {
                                (e.onClick(t), t.stopPropagation());
                            },
                            "aria-label": h,
                            children: (0, i.jsx)(l.eu, {
                                src: t.getAvatarURL(n, 24),
                                size: o._3.SIZE_24,
                                "aria-hidden": !0,
                            }),
                        }),
                    }),
            });
        },
    },
);
