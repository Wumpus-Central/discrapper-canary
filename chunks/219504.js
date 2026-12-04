var l = n(582128);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let [n, i] = l.useState(null),
                r = l.useCallback((e) => {
                    i(e);
                }, []),
                u = l.useCallback(() => {
                    i(null);
                }, []),
                o = l.useCallback(
                    (l) => {
                        u();
                        let i = e.find((e) => {
                                let { id: t } = e;
                                return n === t;
                            }),
                            r = e.find((e) => {
                                let { id: t } = e;
                                return l === t;
                            });
                        if (null == i || null == r || i === r) return;
                        let o = [...e],
                            a = o.indexOf(i),
                            c = o.indexOf(r),
                            s = +(c - a > 0);
                        (o.splice(a, 1), (c = o.indexOf(r)), o.splice(c + s, 0, i), t(o));
                    },
                    [e, n, u, t],
                );
            return { draggingId: n, handleDragStart: r, handleDragReset: u, handleDragComplete: o };
        },
    },
);
