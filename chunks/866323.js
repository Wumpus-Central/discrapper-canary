var i = n(582128),
    r = n(156150),
    a = n(844222),
    s = n(995054),
    l = n(366007);
n.d(
    t,
    {},
    {
        p: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "respect-motion-settings",
                o = arguments.length > 3 ? arguments[3] : void 0,
                d = i.useContext(a.C).reducedMotion.enabled,
                c = (0, s.Uj)(t),
                u = c;
            "animate-always" !== n && ("respect-motion-settings" !== n || d) && (u = { ...c, ...l.W });
            let [_, E, A] = (0, r.useTransition)(e, u, o);
            return 4 == arguments.length ? [_, E, A] : _;
        },
    },
);
