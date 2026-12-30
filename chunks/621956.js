var i = n(477900),
    l = n(582128),
    r = n(744682);
let s = { all: { name: "all", start: 0, duration: 66 } };
n.d(
    t,
    {},
    {
        E: function () {
            let e = l.useRef(null),
                t = l.useCallback(() => {
                    null != e.current && e.current.play("all");
                }, []),
                a = l.useCallback(() => {
                    null != e.current && e.current.play("all");
                }, []),
                u = l.useCallback(() => {
                    null != e.current && e.current.stopIfPlaying("all");
                }, []),
                o = l.useCallback(
                    (t) =>
                        (0, i.jsx)(r.P, {
                            ...t,
                            src: () => n.e(905506).then(n.t.bind(n, 206905, 19)),
                            ref: e,
                            markers: s,
                        }),
                    [],
                );
            return {
                events: { onClick: t, onMouseEnter: a, onMouseLeave: u },
                play: t,
                getDuration: l.useCallback(() => e.current?.getDuration(), []),
                getCurrentFrame: l.useCallback(() => e.current?.getCurrentFrame() ?? null, []),
                Component: o,
            };
        },
    },
);
