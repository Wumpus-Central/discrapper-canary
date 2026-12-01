var n = r(582128);
r.d(
    t,
    {},
    {
        A: function () {
            let e = (0, n.useRef)(new Map()),
                t = (0, n.useCallback)((t, r, n, i) => {
                    let a = i?.once
                        ? function () {
                              for (var t = arguments.length, r = Array(t), i = 0; i < t; i++) r[i] = arguments[i];
                              (e.current.delete(n), n(...r));
                          }
                        : n;
                    (e.current.set(n, { type: r, eventTarget: t, fn: a, options: i }), t.addEventListener(r, a, i));
                }, []),
                r = (0, n.useCallback)((t, r, n, i) => {
                    let a = e.current.get(n)?.fn || n;
                    (t.removeEventListener(r, a, i), e.current.delete(n));
                }, []),
                i = (0, n.useCallback)(() => {
                    e.current.forEach((e, t) => {
                        r(e.eventTarget, e.type, t, e.options);
                    });
                }, [r]);
            return (
                (0, n.useEffect)(() => i, [i]),
                { addGlobalListener: t, removeGlobalListener: r, removeAllGlobalListeners: i }
            );
        },
    },
);
