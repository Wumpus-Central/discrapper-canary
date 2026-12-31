var l = t(582128),
    i = t(388664),
    r = t(384739);
t.d(
    n,
    {},
    {
        A: function (e) {
            let [n, t] = l.useState(!1),
                a = l.useRef(!0);
            l.useEffect(
                () => (
                    (a.current = !0),
                    () => {
                        a.current = !1;
                    }
                ),
                [],
            );
            let s = l.useCallback(() => {
                n ||
                    null == e ||
                    (t(!0),
                    (0, r.i)(e)
                        .then(i.A)
                        .finally(() => {
                            a.current && t(!1);
                        }));
            }, [e, n]);
            return { pending: n, refresh: s };
        },
    },
);
