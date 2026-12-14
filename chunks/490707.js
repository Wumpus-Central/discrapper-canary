var n = l(582128),
    i = l(989145);
l.d(
    t,
    {},
    {
        _: function (e, t) {
            let [l, a] = n.useState(null),
                [r, u] = n.useState(!1),
                [s, o] = n.useState(0);
            return (
                n.useEffect(() => {
                    let l = !1;
                    return (
                        (0, i.PK)(e, t).then(
                            (e) => {
                                l || a(e);
                            },
                            () => {
                                l || (0 === s ? o(1) : u(!0));
                            },
                        ),
                        () => {
                            l = !0;
                        }
                    );
                }, [e, t, s]),
                {
                    src: l,
                    gone: r,
                    handleError: n.useCallback(() => {
                        (a(null),
                            (0, i.n6)(e, t).then(
                                (e) => {
                                    e && 0 === s ? o(1) : u(!0);
                                },
                                () => u(!0),
                            ));
                    }, [e, t, s]),
                }
            );
        },
    },
);
