var i = t(477900),
    l = t(582128),
    s = t(523875),
    r = t(666654),
    a = t(688810),
    o = t(980923),
    c = t(384059),
    u = t(693409),
    d = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    selfMute: n,
                    serverMute: t,
                    suppress: A,
                    centerButton: h = !1,
                    awaitingRemote: m,
                    onMouseEnter: g,
                    onMouseLeave: C,
                    onClick: x,
                    ...f
                } = e,
                { parentAnalyticsLocation: p } = (0, a.Ay)(),
                E = n || t || A,
                I = h ? u.l : u.A,
                N = (0, o.A)(n, t, A, m),
                { events: j, play: v, Component: _ } = (0, s.L)(E ? "unmute" : "mute"),
                T = t || A ? r.MicrophoneDenyIcon : _;
            return (
                l.useEffect(() => () => v(), [v, E]),
                (0, i.jsx)(I, {
                    ...f,
                    iconComponent: T,
                    isTrayButton: !0,
                    caretColor: E ? "red" : "primaryDark",
                    caretAriaLabel: d.intl.string(d.t["+ybWO4"]),
                    color: E ? "red" : void 0,
                    label: N,
                    onMouseEnter: (e) => {
                        (g?.(e), j.onMouseEnter());
                    },
                    onMouseLeave: (e) => {
                        (C?.(e), j.onMouseLeave());
                    },
                    onClick: (e) => {
                        (x?.(e), (0, c.XJ)(p, c.OP.MIC, n));
                    },
                })
            );
        },
    },
);
