var r = l(582128),
    o = l(855986),
    n = l(350172),
    u = l(730202),
    c = l(540737),
    s = l(821925),
    i = l(634393),
    f = l(969935),
    a = l(295586),
    d = l(510801),
    h = l(986630);
function S(e) {
    let {
        productFetchState: t,
        productAbsent: l,
        collectionFetchState: r,
        collectionAbsent: o,
        needsCategory: n,
        collectionId: u,
        product: c,
        category: s,
    } = e;
    return "error" === t || l || (n && ("error" === r || o)) || ("success" === t && (null == c || (n && "" === u)))
        ? "error"
        : null == c || (n && null == s)
          ? "loading"
          : "ready";
}
function p(e, t) {
    let [l, o] = r.useState({ id: e, sawFetch: !1 }),
        n = l.sawFetch;
    return (
        l.id !== e
            ? o({ id: e, sawFetch: (n = null != t) })
            : null == t || l.sawFetch || o({ id: e, sawFetch: (n = !0) }),
        "" !== e && null == t && n
    );
}
function g(e) {
    let [t, l] = r.useState(() => new Set()),
        o = Object.entries(e)
            .filter((e) => {
                let [t, l] = e;
                return "" !== t && null != l;
            })
            .map((e) => {
                let [t] = e;
                return t;
            }),
        n = o.some((e) => !t.has(e)),
        u = n ? new Set([...t, ...o]) : t;
    n && l(u);
    let c = Object.entries(e)
        .filter((e) => {
            let [t, l] = e;
            return "" !== t && null == l && u.has(t);
        })
        .map((e) => {
            let [t] = e;
            return t;
        })
        .join(",");
    return r.useMemo(() => new Set("" === c ? [] : c.split(",")), [c]);
}
l.d(
    t,
    {},
    {
        Hd: p,
        IK: function (e) {
            let {
                    needsCategory: t = !0,
                    seedCategoryStore: l = !1,
                    shouldFetchProduct: g = !0,
                    includeUnpublished: m = !1,
                    flattenVariants: A = !1,
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                C = (0, i.Nm)();
            r.useEffect(() => {
                g && a.p.requestProducts([e]);
            }, [e, g, C]);
            let { products: F, fetchState: b } = (0, o.cf)(
                    [s.A],
                    () => ({ products: s.A.getProductsForSku(e), fetchState: s.A.getFetchStateForSku(e) }),
                    [e],
                ),
                k = F?.[0],
                w = t ? (k?.primaryCollectionId ?? "") : "";
            r.useEffect(() => {
                t && "" !== w && a.p.requestCollections([w], { includeUnpublished: m });
            }, [t, w, m]);
            let { collection: v, fetchState: P } = (0, o.cf)(
                    [u.A],
                    () => ({ collection: u.A.getCollection(w), fetchState: u.A.getFetchState(w) }),
                    [w],
                ),
                I = r.useMemo(
                    () =>
                        null != k
                            ? (h.A.fromStorefrontProductRecord(k, { flattenVariantSkuId: A ? e : void 0 }) ?? null)
                            : null,
                    [k, A, e],
                ),
                M = r.useMemo(() => (t && null != v ? d.A.fromStorefrontCollectionRecord(v) : null), [t, v]),
                j = p(e, b),
                q = p(t ? w : "", P),
                E = r.useMemo(
                    () =>
                        S({
                            productFetchState: b,
                            productAbsent: j,
                            collectionFetchState: P,
                            collectionAbsent: q,
                            needsCategory: t,
                            collectionId: w,
                            product: I,
                            category: M,
                        }),
                    [b, j, P, q, t, w, I, M],
                );
            return (
                r.useEffect(() => {
                    l && null != I && (0, f.rh)(I);
                }, [l, I]),
                {
                    product: I,
                    category: M,
                    state: E,
                    retry: r.useCallback(() => {
                        ((0, c.tu)({ skuIds: [e], ignoreCache: !0 }),
                            t &&
                                "" !== w &&
                                (0, n._v)({
                                    collectionIds: [w],
                                    includeUnpublishedCollections: m,
                                    includeUnpublishedProducts: m,
                                    ignoreCache: !0,
                                }));
                    }, [e, t, w, m]),
                }
            );
        },
        hv: function (e) {
            let { needsCategory: t = !1, flattenVariants: l = !1 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = r.useMemo(() => e.filter((e) => "" !== e), [e]),
                c = n.join(","),
                f = (0, i.Nm)();
            r.useEffect(() => {
                n.length > 0 && a.p.requestProducts(n);
            }, [c, f]);
            let p = (0, o.cf)(
                    [s.A],
                    () => {
                        let e = {};
                        for (let t of n) e[t] = s.A.getProductsForSku(t)?.[0];
                        return e;
                    },
                    [n],
                ),
                m = (0, o.cf)(
                    [s.A],
                    () => {
                        let e = {};
                        for (let t of n) e[t] = s.A.getFetchStateForSku(t);
                        return e;
                    },
                    [n],
                ),
                A = r.useMemo(() => {
                    let e = {};
                    for (let l of n) e[l] = t ? (p[l]?.primaryCollectionId ?? "") : "";
                    return e;
                }, [n, p, t]),
                C = r.useMemo(() => [...new Set(Object.values(A).filter((e) => "" !== e))], [A]),
                F = C.join(",");
            r.useEffect(() => {
                t && C.length > 0 && a.p.requestCollections(C);
            }, [t, F]);
            let b = (0, o.cf)(
                    [u.A],
                    () => {
                        let e = {};
                        for (let t of C) e[t] = u.A.getCollection(t);
                        return e;
                    },
                    [C],
                ),
                k = (0, o.cf)(
                    [u.A],
                    () => {
                        let e = {};
                        for (let t of C) e[t] = u.A.getFetchState(t);
                        return e;
                    },
                    [C],
                ),
                w = g(m),
                v = g(k);
            return r.useMemo(() => {
                let e = {};
                for (let r of n) {
                    let o = p[r],
                        n = m[r],
                        u = A[r] ?? "",
                        c = b[u] ?? null,
                        s = k[u],
                        i =
                            null != o
                                ? (h.A.fromStorefrontProductRecord(o, { flattenVariantSkuId: l ? r : void 0 }) ?? null)
                                : null,
                        f = t && null != c ? d.A.fromStorefrontCollectionRecord(c) : null;
                    e[r] = {
                        product: i,
                        category: f,
                        state: S({
                            productFetchState: n,
                            productAbsent: w.has(r),
                            collectionFetchState: s,
                            collectionAbsent: "" !== u && v.has(u),
                            needsCategory: t,
                            collectionId: u,
                            product: i,
                            category: f,
                        }),
                    };
                }
                return e;
            }, [n, p, m, A, b, k, w, v, t, l]);
        },
    },
);
