var r = n(477900),
    i = n(582128),
    l = n(744682);
let a = { all: { name: "all", start: 0, duration: 90 } };
n.d(
    t,
    {},
    {
        O: function () {
            let e = i.useRef(null),
                t = i.useCallback(() => {
                    null != e.current && e.current.play("all");
                }, []),
                o = i.useCallback(() => {
                    null != e.current && e.current.play("all");
                }, []),
                s = i.useCallback(() => {
                    null != e.current && e.current.stopIfPlaying("all");
                }, []),
                u = i.useCallback(
                    (t) =>
                        (0, r.jsx)(l.P, {
                            ...t,
                            src: () => n.e(370552).then(n.t.bind(n, 772203, 19)),
                            ref: e,
                            markers: a,
                        }),
                    [],
                );
            return {
                events: { onMouseEnter: o, onMouseLeave: s },
                play: t,
                getDuration: i.useCallback(() => e.current?.getDuration(), []),
                getCurrentFrame: i.useCallback(() => e.current?.getCurrentFrame() ?? null, []),
                Component: u,
            };
        },
    },
);
