var n = l(582128),
    r = l(989145);
l.d(
    t,
    {},
    {
        _: function (e, t) {
            let [l, i] = n.useState(null),
                [a, s] = n.useState(!1),
                [u, o] = n.useState(0);
            return (
                n.useEffect(() => {
                    let l = !1;
                    return (
                        (0, r.PK)(e, t).then(
                            (e) => {
                                l || i(e);
                            },
                            () => {
                                l || (0 === u ? o(1) : s(!0));
                            },
                        ),
                        () => {
                            l = !0;
                        }
                    );
                }, [e, t, u]),
                {
                    src: l,
                    gone: a,
                    handleError: n.useCallback(() => {
                        (i(null),
                            (0, r.n6)(e, t).then(
                                (e) => {
                                    e && 0 === u ? o(1) : s(!0);
                                },
                                () => s(!0),
                            ));
                    }, [e, t, u]),
                }
            );
        },
    },
);
