var i = n(582128),
    r = n(240810),
    a = n.n(r),
    s = n(964486),
    l = n(192308),
    o = n(638495);
n.d(
    t,
    {},
    {
        aF: function (e) {
            let { renderModal: t, onCloseRequest: n, onCloseCallback: r } = e,
                [d] = i.useState(() => a()()),
                u = (0, o.k)();
            (0, s.u5)(
                () => (
                    (0, l.qf)(t, { modalKey: d, onCloseRequest: n, onCloseCallback: r }, u),
                    () => {
                        (0, l.Oo)(d, u);
                    }
                ),
            );
            let c = i.useRef(!0),
                _ = { contextKey: u, modalKey: d, onCloseCallback: r },
                E = i.useRef(_);
            return (
                i.useEffect(() => {
                    E.current = _;
                }),
                i.useLayoutEffect(() => {
                    let { contextKey: e, modalKey: i, onCloseCallback: r } = E.current;
                    (c.current || (0, l.zb)(i, t, n, r, e), (c.current = !1));
                }, [t, n]),
                null
            );
        },
    },
);
