var i = n(582128),
    r = n(156150),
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
                c = d;
            "animate-always" !== t &&
                ("respect-motion-settings" !== t || o) &&
                (c = "function" == typeof d ? () => ({ ...d(), ...l.W }) : { ...d, ...l.W });
            let u = "function" == typeof c,
                [_, E, A] = (0, r.useSpring)(c, n);
            return u || 3 == arguments.length ? [_, E, A] : _;
        },
    },
);
