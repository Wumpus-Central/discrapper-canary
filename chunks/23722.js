var r = n(582128),
    a = n(207803),
    u = n(485745);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = (0, u.A)(),
                i = r.useRef(e);
            return (
                r.useLayoutEffect(() => {
                    i.current = e;
                }),
                r.useCallback(
                    function () {
                        for (var e = arguments.length, r = Array(e), u = 0; u < e; u++) r[u] = arguments[u];
                        t && n ? (0, a.VQ)() : i.current(...r);
                    },
                    [t, n],
                )
            );
        },
    },
);
