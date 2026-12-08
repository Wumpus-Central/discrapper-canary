var n = t(582128),
    a = t(989145);
t.d(
    l,
    {},
    {
        _: function (e, l) {
            let [t, i] = n.useState(null),
                [r, s] = n.useState(!1),
                [u, o] = n.useState(0);
            return (
                n.useEffect(() => {
                    let t = !1;
                    return (
                        (0, a.PK)(e, l).then(
                            (e) => {
                                t || i(e);
                            },
                            () => {
                                t || (0 === u ? o(1) : s(!0));
                            },
                        ),
                        () => {
                            t = !0;
                        }
                    );
                }, [e, l, u]),
                {
                    src: t,
                    gone: r,
                    handleError: n.useCallback(() => {
                        (i(null),
                            (0, a.n6)(e, l).then(
                                (e) => {
                                    e && 0 === u ? o(1) : s(!0);
                                },
                                () => s(!0),
                            ));
                    }, [e, l, u]),
                }
            );
        },
    },
);
