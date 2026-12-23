var t = u(284009),
    r = u.n(t),
    l = u(855986),
    d = u(260509),
    s = u(287809);
u.d(
    n,
    {},
    {
        A: function (e) {
            let { requireUser: n = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return (0, l.bG)(
                [s.default],
                () => {
                    let u = s.default.getCurrentUser();
                    return (
                        r()(!n || null != u, "useIsGuildOwner: user cannot be undefined"),
                        null != e && null != u && (0, d.bM)(e, u)
                    );
                },
                [e, n],
            );
        },
    },
);
