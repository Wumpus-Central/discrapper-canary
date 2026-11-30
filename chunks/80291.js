var i = n(582128),
    l = n(388664),
    r = n(384739);
n.d(
    t,
    {},
    {
        A: function (e) {
            let [t, n] = i.useState(!1),
                a = i.useRef(!0);
            i.useEffect(
                () => (
                    (a.current = !0),
                    () => {
                        a.current = !1;
                    }
                ),
                [],
            );
            let s = i.useCallback(() => {
                t ||
                    null == e ||
                    (n(!0),
                    (0, r.i)(e)
                        .then(l.A)
                        .finally(() => {
                            a.current && n(!1);
                        }));
            }, [e, t]);
            return { pending: t, refresh: s };
        },
    },
);
