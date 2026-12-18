var n = r(477900),
    l = r(582128),
    a = r(841702),
    i = r(450047),
    c = r(217109);
function s(e) {
    let {
            skuIds: t = [],
            skuBlock: r = "CollectiblesProductCard",
            skuBlockProps: s,
            sortPurchased: u = !1,
            showSkeleton: o = !1,
            componentMap: d,
            pagedSkuIds: h,
            page: m,
            perPage: f,
            truncate: p,
        } = e,
        g = (0, i.D)(t, !0),
        { purchases: v, isFetching: b } = (0, a.b5)(),
        E = (0, l.useMemo)(() => {
            if (!u) return h;
            let e = [...t].sort((e, t) => (null != v.get(e)) - (null != v.get(t)));
            return (0, c.oP)(e, m, f, p);
        }, [t, h, u, v, m, f, p]),
        x = d[r],
        A = d.Skeleton;
    return null == x
        ? null
        : (g || (u && b)) && o
          ? E.map((e, t) =>
                null != A
                    ? (0, n.jsx)(A, { children: (0, n.jsx)(x, { ...s, skuId: e, productId: e }) }, `${e}-${t}`)
                    : null,
            )
          : E.map((e, t) => (0, n.jsx)(x, { ...s, skuId: e, productId: e }, `${e}-${t}`));
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    skuIds: t = [],
                    skuBlock: r = "CollectiblesProductCard",
                    skuBlockProps: a,
                    sortPurchased: i = !1,
                    eagerLoad: u = !1,
                    showSkeleton: o = !1,
                    componentMap: d,
                    paginationOptions: h,
                } = e,
                m = (0, c.JZ)(),
                f = h ?? m,
                p = l.useRef(null),
                {
                    page: g,
                    pages: v,
                    paginate: b,
                    showPagination: E,
                    paginationPosition: x,
                    truncate: A,
                    perPage: y,
                    setPage: T,
                } = (0, c.Wk)(t.length, f, p),
                S = (0, l.useMemo)(() => (0, c.oP)(t, b ? g : void 0, y, A), [t, b, g, y, A]),
                j = E && "top" === x,
                C = E && "bottom" === x,
                k =
                    null != f
                        ? (0, n.jsx)("div", {
                              ref: p,
                              "aria-hidden": "true",
                              style: { position: "absolute", top: 0, height: 0 },
                          })
                        : null;
            if (u || i)
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        k,
                        j && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: T }),
                        (0, n.jsx)(s, {
                            skuIds: t,
                            skuBlock: r,
                            skuBlockProps: a,
                            sortPurchased: i,
                            showSkeleton: o,
                            componentMap: d,
                            pagedSkuIds: S,
                            page: b ? g : void 0,
                            perPage: b ? y : void 0,
                            truncate: A,
                        }),
                        C && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: T }),
                    ],
                });
            let L = d[r];
            return null == L
                ? null
                : (0, n.jsxs)(n.Fragment, {
                      children: [
                          k,
                          j && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: T }),
                          S.map((e, t) => (0, n.jsx)(L, { ...a, skuId: e, productId: e }, `${e}-${t}`)),
                          C && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: T }),
                      ],
                  });
        },
    },
);
