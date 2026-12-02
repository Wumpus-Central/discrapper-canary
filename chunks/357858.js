var E = i(582128);
let n = new Map();
i.d(
    e,
    {},
    {
        Pu: function (t) {
            E.useLayoutEffect(() => {
                if (null != t) {
                    let e;
                    return (
                        n.set(t, (n.get(t) ?? 0) + 1),
                        (e = !0),
                        () => {
                            if (!e) return;
                            e = !1;
                            let i = (n.get(t) ?? 1) - 1;
                            i > 0 ? n.set(t, i) : n.delete(t);
                        }
                    );
                }
            }, [t]);
        },
        Td: function (t) {
            return (n.get(t) ?? 0) > 0;
        },
    },
);
