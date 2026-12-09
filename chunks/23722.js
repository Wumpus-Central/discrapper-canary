var n = t(582128),
    a = t(207803),
    u = t(485745);
t.d(
    r,
    {},
    {
        A: function (e) {
            let r = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                t = (0, u.A)(),
                s = n.useRef(e);
            return (
                n.useLayoutEffect(() => {
                    s.current = e;
                }),
                n.useCallback(
                    function () {
                        for (var e = arguments.length, n = Array(e), u = 0; u < e; u++) n[u] = arguments[u];
                        r && t ? (0, a.VQ)() : s.current(...n);
                    },
                    [r, t],
                )
            );
        },
    },
);
