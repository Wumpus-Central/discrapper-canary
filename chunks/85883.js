var i = n(582128),
    l = n(998304);
let s = [],
    r = new Map();
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = null != e ? r.get(e) : void 0,
                [o, a] = i.useState(null);
            return (i.useEffect(() => {
                if (null == e || null != n) return;
                let i = !0;
                return (
                    !(async function () {
                        let n = s;
                        try {
                            let e;
                            n = (
                                (e = (await t()).filter((e) => !(48 > Math.max(...(0, l.Xk)(e))))).length > 0 ? e : s
                            ).slice(0, 3);
                        } catch {
                            n = s;
                        }
                        (r.set(e, n), i && a({ key: e, colors: n }));
                    })(),
                    () => {
                        i = !1;
                    }
                );
            }, [e, n, t]),
            null == e)
                ? s
                : (n ?? o?.colors ?? s);
        },
    },
);
