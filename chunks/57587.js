var i = n(582128),
    r = n(710778);
n.d(
    t,
    {},
    {
        q: function (e, t) {
            let [n, a] = i.useState(null),
                s = i.useRef(null),
                l = i.useRef(null),
                o = i.useRef(null != e),
                d = i.useRef(!1),
                u = i.useCallback((e) => {
                    e !== s.current && ((s.current = e), a(e));
                }, []);
            return (
                i.useLayoutEffect(() => {
                    ((o.current = null != e), u(null != e ? e.current : l.current));
                }, [e, u]),
                {
                    targetElement: n,
                    setTargetElementRef: i.useCallback(
                        (e) => {
                            ((l.current = e),
                                (0, r.cZ)(t, e),
                                !o.current &&
                                    (null != e
                                        ? u(e)
                                        : d.current ||
                                          ((d.current = !0),
                                          queueMicrotask(() => {
                                              ((d.current = !1), o.current || u(l.current));
                                          }))));
                        },
                        [t, u],
                    ),
                }
            );
        },
    },
);
