var i = n(582128),
    r = n(575675),
    a = n(844222),
    s = n(995054),
    l = n(384494);
n.d(
    t,
    {},
    {
        p: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "respect-motion-settings",
                o = arguments.length > 3 ? arguments[3] : void 0,
                d = i.useContext(a.C).reducedMotion.enabled,
                u = (0, s.Uj)(t),
                c = u;
            "animate-always" !== n && ("respect-motion-settings" !== n || d) && (c = { ...u, ...l.W });
            let [_, E, f] = (0, r.useTransition)(e, c, o);
            return 4 == arguments.length ? [_, E, f] : _;
        },
    },
);
