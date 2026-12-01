var n = r(582128);
let i = "u" > typeof document ? (n.useInsertionEffect ?? n.useLayoutEffect) : () => {};
r.d(
    t,
    {},
    {
        P: function (e, t, r) {
            let [a, o] = (0, n.useState)(e || t),
                s = (0, n.useRef)(a),
                l = (0, n.useRef)(void 0 !== e),
                u = void 0 !== e;
            (0, n.useEffect)(() => {
                (l.current, (l.current = u));
            }, [u]);
            let c = u ? e : a;
            i(() => {
                s.current = c;
            });
            let [, d] = (0, n.useReducer)(() => ({}), {});
            return [
                c,
                (0, n.useCallback)(
                    function (e) {
                        for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
                            n[i - 1] = arguments[i];
                        let a = "function" == typeof e ? e(s.current) : e;
                        Object.is(s.current, a) || ((s.current = a), o(a), d(), r?.(a, ...n));
                    },
                    [r],
                ),
            ];
        },
    },
);
