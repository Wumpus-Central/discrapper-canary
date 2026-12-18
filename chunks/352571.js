var r = n(582128),
    o = n(855986),
    a = n(738601);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (function (e) {
                    let [t, n] = r.useState({ open: e, left: null }),
                        o = t.open !== e ? t.open : t.left;
                    return (
                        t.open !== e && n({ open: e, left: o }),
                        r.useEffect(() => {
                            null != o && n((e) => ({ ...e, left: null }));
                        }, [o]),
                        o
                    );
                })(t),
                i = (function (e, t) {
                    let [n, o] = r.useState(() => new Set(e));
                    if (e.some((e) => !n.has(e)) || (null != t && n.has(t))) {
                        let r = new Set([...n, ...e]);
                        (null != t && r.delete(t), o(r));
                    }
                    let a = r.useRef(new Map());
                    return (
                        r.useEffect(() => {
                            let t = new Set(e);
                            for (let [e, r] of a.current)
                                (t.has(e) || !n.has(e)) && (clearTimeout(r), a.current.delete(e));
                            for (let e of n)
                                t.has(e) ||
                                    a.current.has(e) ||
                                    a.current.set(
                                        e,
                                        setTimeout(() => {
                                            (a.current.delete(e),
                                                o((t) => {
                                                    let n = new Set(t);
                                                    return (n.delete(e), n);
                                                }));
                                        }, 5e3),
                                    );
                        }, [e, n, 5e3]),
                        r.useEffect(() => {
                            let e = a.current;
                            return () => {
                                for (let t of e.values()) clearTimeout(t);
                                e.clear();
                            };
                        }, []),
                        n
                    );
                })(
                    (0, o.yK)(
                        a.Nl,
                        () =>
                            e
                                .filter((e) => {
                                    if (e.id === t) return !1;
                                    let r = (0, a.AK)(e.id);
                                    return "working" === r || ("unread" === r && e.id !== n);
                                })
                                .map((e) => e.id),
                        [e, t, n],
                    ),
                    t,
                );
            return r.useMemo(() => e.filter((e) => i.has(e.id)), [e, i]);
        },
    },
);
