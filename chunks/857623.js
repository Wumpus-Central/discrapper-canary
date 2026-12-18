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
        v = (0, i.D)(t, !0),
        { purchases: g, isFetching: x } = (0, a.b5)(),
        b = (0, l.useMemo)(() => {
            if (!u) return h;
            let e = [...t].sort((e, t) => (null != g.get(e)) - (null != g.get(t)));
            return (0, c.oP)(e, m, f, p);
        }, [t, h, u, g, m, f, p]),
        E = d[r],
        A = d.Skeleton;
    return null == E
        ? null
        : (v || (u && x)) && o
          ? b.map((e, t) =>
                null != A
                    ? (0, n.jsx)(A, { children: (0, n.jsx)(E, { ...s, skuId: e, productId: e }) }, `${e}-${t}`)
                    : null,
            )
          : b.map((e, t) => (0, n.jsx)(E, { ...s, skuId: e, productId: e }, `${e}-${t}`));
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
                    page: v,
                    pages: g,
                    paginate: x,
                    showPagination: b,
                    paginationPosition: E,
                    truncate: A,
                    perPage: y,
                    setPage: T,
                } = (0, c.Wk)(t.length, f, p),
                C = (0, l.useMemo)(() => (0, c.oP)(t, x ? v : void 0, y, A), [t, x, v, y, A]),
                S = b && "top" === E,
                j = b && "bottom" === E,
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
                        S && (0, n.jsx)(c.hi, { page: v, pages: g, setPage: T }),
                        (0, n.jsx)(s, {
                            skuIds: t,
                            skuBlock: r,
                            skuBlockProps: a,
                            sortPurchased: i,
                            showSkeleton: o,
                            componentMap: d,
                            pagedSkuIds: C,
                            page: x ? v : void 0,
                            perPage: x ? y : void 0,
                            truncate: A,
                        }),
                        j && (0, n.jsx)(c.hi, { page: v, pages: g, setPage: T }),
                    ],
                });
            let L = d[r];
            return null == L
                ? null
                : (0, n.jsxs)(n.Fragment, {
                      children: [
                          k,
                          S && (0, n.jsx)(c.hi, { page: v, pages: g, setPage: T }),
                          C.map((e, t) => (0, n.jsx)(L, { ...a, skuId: e, productId: e }, `${e}-${t}`)),
                          j && (0, n.jsx)(c.hi, { page: v, pages: g, setPage: T }),
                      ],
                  });
        },
    },
);
