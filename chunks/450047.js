var r = n(582128),
    l = n(575593),
    i = n(164636),
    a = n(67480),
    s = n(969935),
    u = n(590180),
    o = n(652215);
n.d(
    t,
    {},
    {
        D: function (e, t) {
            let n = (0, i.yK)([a.A], () => e.map((e) => a.A.get(e))),
                c = (0, i.yK)([u.A], () => e.map((e) => u.A.getProduct(e))),
                d = (0, i.yK)([u.A], () => e.map((e) => u.A.getProductFetch(e))),
                p = (0, i.yK)([u.A], () => e.map((e) => u.A.isProductFetchBackedOff(e)));
            return (
                (0, r.useEffect)(() => {
                    for (let [r, i] of e.entries()) {
                        let e = n[r],
                            a = c[r],
                            u = d[r],
                            h = !0 === t && a?.type === l.R.BUNDLE && 0 === a.items.length;
                        (null == a || h) &&
                            (null == e || e.productLine === o.EZt.COLLECTIBLES) &&
                            u?.state !== "fetching" &&
                            !p[r] &&
                            (0, s.Jp)(i, { includeBundles: t });
                    }
                }, [e, n, d, c, t, p]),
                c.some((e, t) => d[t]?.state === "fetching" || (null == e && d[t]?.state !== "error"))
            );
        },
    },
);
