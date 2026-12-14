var n = l(582128),
    i = l(989145);
l.d(
    t,
    {},
    {
        _: function (e, t) {
            let [l, a] = n.useState(null),
                [r, s] = n.useState(!1),
                [u, o] = n.useState(0);
            return (
                n.useEffect(() => {
                    let l = !1;
                    return (
                        (0, i.PK)(e, t).then(
                            (e) => {
                                l || a(e);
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
                    gone: r,
                    handleError: n.useCallback(() => {
                        (a(null),
                            (0, i.n6)(e, t).then(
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
