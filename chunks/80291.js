var l = t(582128),
    i = t(388664),
    a = t(384739);
t.d(
    n,
    {},
    {
        A: function (e) {
            let [n, t] = l.useState(!1),
                r = l.useRef(!0);
            l.useEffect(
                () => (
                    (r.current = !0),
                    () => {
                        r.current = !1;
                    }
                ),
                [],
            );
            let s = l.useCallback(() => {
                n ||
                    null == e ||
                    (t(!0),
                    (0, a.i)(e)
                        .then(i.A)
                        .finally(() => {
                            r.current && t(!1);
                        }));
            }, [e, n]);
            return { pending: n, refresh: s };
        },
    },
);
