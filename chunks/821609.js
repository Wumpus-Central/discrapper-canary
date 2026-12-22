var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(38021),
    o = n(86182),
    d = n(112834);
n.d(
    t,
    {},
    {
        N: function (e) {
            let {
                    theme: t,
                    gradient: n,
                    disableAdaptiveTheme: a,
                    reduceAdaptiveTheme: u,
                    customBackgroundClassName: c,
                    children: _,
                } = e,
                { theme: E } = r.useContext(l.Dx),
                f = n?.theme ?? t;
            return (0, i.jsx)(o.w, {
                theme: f,
                gradient: n,
                disableAdaptiveTheme: a,
                reduceAdaptiveTheme: u,
                children: _(
                    s()((0, d.m)(f ?? E), {
                        [c ?? ""]: null != n && null != c,
                        "disable-adaptive-theme": a,
                        "reduce-adaptive-theme": u,
                    }),
                ),
            });
        },
    },
);
