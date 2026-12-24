var r = n(477900),
    i = n(582128),
    l = n(744682);
let a = {
    enable: { name: "enable", start: 0, duration: 70 },
    disable: { name: "disable", start: 90, duration: 70 },
    hover_enabled: { name: "hover_enabled", start: 180, duration: 40 },
    hover_disabled: { name: "hover_disabled", start: 240, duration: 40 },
};
n.d(
    t,
    {},
    {
        c: function (e) {
            let t = i.useRef(null),
                o = i.useRef(e);
            o.current = e;
            let s = i.useMemo(
                    () => () => {
                        null != t.current && t.current.play(e);
                    },
                    [e],
                ),
                u = i.useCallback(() => {
                    if (null == t.current) return;
                    let n = "enable" === e ? "hover_disabled" : "hover_enabled";
                    t.current.play(n);
                }, [e]),
                c = i.useCallback(() => {
                    if (null == t.current) return;
                    let n = "enable" === e ? "hover_disabled" : "hover_enabled";
                    t.current.stopIfPlaying(n);
                }, [e]),
                d = i.useCallback(
                    (e) =>
                        (0, r.jsx)(l.P, {
                            ...e,
                            src: () => n.e(836306).then(n.t.bind(n, 478313, 19)),
                            ref: t,
                            initialAnimation: o.current,
                            markers: a,
                        }),
                    [],
                );
            return {
                events: { onClick: s, onMouseEnter: u, onMouseLeave: c },
                play: s,
                getDuration: i.useCallback(() => t.current?.getDuration(), []),
                getCurrentFrame: i.useCallback(() => t.current?.getCurrentFrame() ?? null, []),
                Component: d,
            };
        },
    },
);
