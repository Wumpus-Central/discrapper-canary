var n = i(582128);
let E = new Map();
i.d(
    e,
    {},
    {
        Pu: function (t) {
            n.useLayoutEffect(() => {
                if (null != t) {
                    let e;
                    return (
                        E.set(t, (E.get(t) ?? 0) + 1),
                        (e = !0),
                        () => {
                            if (!e) return;
                            e = !1;
                            let i = (E.get(t) ?? 1) - 1;
                            i > 0 ? E.set(t, i) : E.delete(t);
                        }
                    );
                }
            }, [t]);
        },
        Td: function (t) {
            return (E.get(t) ?? 0) > 0;
        },
    },
);
