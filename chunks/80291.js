var l = n(582128),
    i = n(388664),
    a = n(384739);
n.d(
    t,
    {},
    {
        A: function (e) {
            let [t, n] = l.useState(!1),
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
                t ||
                    null == e ||
                    (n(!0),
                    (0, a.i)(e)
                        .then(i.A)
                        .finally(() => {
                            r.current && n(!1);
                        }));
            }, [e, t]);
            return { pending: t, refresh: s };
        },
    },
);
