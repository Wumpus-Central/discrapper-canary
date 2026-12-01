var n = r(802649),
    i = r(811390),
    a = r(582128);
r.d(
    t,
    {},
    {
        L: function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                t = (0, n.Bi)(),
                [r, o] = (function () {
                    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                        [t, r] = (0, a.useState)(e),
                        n = (0, a.useRef)(!1),
                        o = (0, a.useCallback)((e) => {
                            ((n.current = !0), r(!!e));
                        }, []);
                    return (
                        (0, i.N)(() => {
                            n.current || r(!1);
                        }, []),
                        [o, t]
                    );
                })(e);
            return { id: o ? t : void 0, ref: r };
        },
    },
);
