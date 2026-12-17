var n = r(477900),
    l = r(582128),
    a = r(841702),
    i = r(450047),
    c = r(217109);
function s(e) {
    let {
            skuIds: t = [],
            skuBlock: r = "ShopProductCard",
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
        { purchases: v, isFetching: E } = (0, a.b5)(),
        x = (0, l.useMemo)(() => {
            if (!u) return h;
            let e = [...t].sort((e, t) => (null != v.get(e)) - (null != v.get(t)));
            return (0, c.oP)(e, m, f, p);
        }, [t, h, u, v, m, f, p]),
        b = d[r],
        A = d.Skeleton;
    return null == b
        ? null
        : (g || (u && E)) && o
          ? x.map((e, t) =>
                null != A
                    ? (0, n.jsx)(A, { children: (0, n.jsx)(b, { ...s, skuId: e, productId: e }) }, `${e}-${t}`)
                    : null,
            )
          : x.map((e, t) => (0, n.jsx)(b, { ...s, skuId: e, productId: e }, `${e}-${t}`));
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    skuIds: t = [],
                    skuBlock: r = "ShopProductCard",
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
                    paginate: E,
                    showPagination: x,
                    paginationPosition: b,
                    truncate: A,
                    perPage: y,
                    setPage: S,
                } = (0, c.Wk)(t.length, f, p),
                T = (0, l.useMemo)(() => (0, c.oP)(t, E ? g : void 0, y, A), [t, E, g, y, A]),
                j = x && "top" === b,
                C = x && "bottom" === b,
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
                        j && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: S }),
                        (0, n.jsx)(s, {
                            skuIds: t,
                            skuBlock: r,
                            skuBlockProps: a,
                            sortPurchased: i,
                            showSkeleton: o,
                            componentMap: d,
                            pagedSkuIds: T,
                            page: E ? g : void 0,
                            perPage: E ? y : void 0,
                            truncate: A,
                        }),
                        C && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: S }),
                    ],
                });
            let L = d[r];
            return null == L
                ? null
                : (0, n.jsxs)(n.Fragment, {
                      children: [
                          k,
                          j && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: S }),
                          T.map((e, t) => (0, n.jsx)(L, { ...a, skuId: e, productId: e }, `${e}-${t}`)),
                          C && (0, n.jsx)(c.hi, { page: g, pages: v, setPage: S }),
                      ],
                  });
        },
    },
);
