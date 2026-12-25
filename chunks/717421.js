var i = n(582128),
    r = n(575675),
    a = n(844222),
    s = n(995054),
    l = n(384494);
n.d(
    t,
    {},
    {
        z: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "respect-motion-settings",
                n = arguments.length > 2 ? arguments[2] : void 0,
                o = i.useContext(a.C).reducedMotion.enabled,
                d = "function" == typeof e ? () => (0, s.Vj)(e()) : (0, s.Vj)(e),
                u = d;
            "animate-always" !== t &&
                ("respect-motion-settings" !== t || o) &&
                (u = "function" == typeof d ? () => ({ ...d(), ...l.W }) : { ...d, ...l.W });
            let c = "function" == typeof u,
                [_, E, f] = (0, r.useSpring)(u, n);
            return c || 3 == arguments.length ? [_, E, f] : _;
        },
    },
);
