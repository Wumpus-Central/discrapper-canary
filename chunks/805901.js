var i = o(477900),
    s = o(582128),
    n = o(156150),
    a = o(844222),
    r = o(995054);
o.d(
    t,
    {},
    {
        c: function (e) {
            let { shouldAnimate: t = "respect-motion-settings", ...o } = e,
                l = s.useContext(a.C).reducedMotion.enabled;
            return (0, i.jsx)(n.Spring, {
                ...(0, r.Vj)(o),
                immediate: !("animate-always" === t || ("respect-motion-settings" === t && !l)),
            });
        },
    },
);
