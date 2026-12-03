var i = n(582128),
    s = n(998304);
let l = [],
    r = new Map();
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = null != e ? r.get(e) : void 0,
                [a, o] = i.useState(null);
            return (i.useEffect(() => {
                if (null == e || null != n) return;
                let i = !0;
                return (
                    !(async function () {
                        let n = l;
                        try {
                            let e;
                            n = (
                                (e = (await t()).filter((e) => !(48 > Math.max(...(0, s.Xk)(e))))).length > 0 ? e : l
                            ).slice(0, 3);
                        } catch {
                            n = l;
                        }
                        (r.set(e, n), i && o({ key: e, colors: n }));
                    })(),
                    () => {
                        i = !1;
                    }
                );
            }, [e, n, t]),
            null == e)
                ? l
                : (n ?? a?.colors ?? l);
        },
    },
);
