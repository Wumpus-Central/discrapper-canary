var n = r(477900),
    l = r(582128),
    a = r(503698),
    i = r.n(a),
    c = r(123292),
    s = r(770178),
    u = r(968616),
    o = r(498381),
    d = r(15447);
function h(e) {
    let { index: t, active: r, setPage: l } = e;
    return (0, n.jsx)("div", {
        className: i()(d.page, { [d.active]: r }),
        children: (0, n.jsx)(c.Q, {
            role: "button",
            variant: r ? "always-white" : "secondary",
            size: "sm",
            text: (t + 1).toString(),
            onClick: () => l(t),
        }),
    });
}
function m(e) {
    let { page: t, pages: r, setPage: a } = e,
        [i, u] = l.useState(0),
        m = (0, s.w)((e) => {
            let { contentRect: t } = e;
            u(t.width);
        }),
        f = l.useMemo(() => {
            let e;
            if (null == r || r < 1) return null;
            let l = Math.min(8, Math.max(3, Math.floor((i - 160) / 32)));
            if (r <= l) e = Array.from({ length: r }, (e, t) => t);
            else {
                let n = l - 2,
                    a = Math.max(1, t - Math.floor(n / 2)),
                    i = Math.min(r - 2, a + n - 1);
                a = Math.max(1, i - n + 1);
                let c = Array.from({ length: n }, (e, t) => a + t);
                (a > 1 && (c[0] = "ellipsis"), i < r - 2 && (c[c.length - 1] = "ellipsis"), (e = [0, ...c, r - 1]));
            }
            return e.map((e, r) =>
                "number" == typeof e
                    ? (0, n.jsx)(h, { index: e, active: t === e, setPage: a }, e)
                    : (0, n.jsx)(
                          "div",
                          {
                              className: d.page,
                              children: (0, n.jsx)(o.Ni, { variant: "body-md/semibold", content: "..." }),
                          },
                          `ellipsis-${r}`,
                      ),
            );
        }, [t, r, a, i]);
    return (0, n.jsx)("div", {
        ref: m,
        className: d.pagination,
        children: (0, n.jsxs)(o.Ym, {
            direction: "horizontal",
            justify: "center",
            align: "center",
            children: [
                (0, n.jsx)(c.Q, {
                    variant: "secondary",
                    disabled: 0 === t,
                    text: "Back",
                    onClick: () => {
                        a(t - 1);
                    },
                }),
                (0, n.jsx)("div", {
                    className: d.pageNumbers,
                    children: (0, n.jsx)(o.Ym, {
                        direction: "horizontal",
                        justify: "center",
                        align: "center",
                        children: f,
                    }),
                }),
                (0, n.jsx)(c.Q, {
                    variant: "secondary",
                    disabled: t === r - 1,
                    text: "Next",
                    onClick: () => {
                        a(t + 1);
                    },
                }),
            ],
        }),
    });
}
let f = l.createContext(void 0);
function p(e, t, r, n) {
    return null == t || null == r ? e : n ? e.slice(0, r) : e.slice(r * t, r * (t + 1));
}
function g(e, t, r) {
    let {
            paginationStrategy: n = u.oV.PAGINATE,
            perPage: a,
            paginationPosition: i = "bottom",
            scrollToTop: c = !0,
        } = t ?? {},
        s = n === u.oV.TRUNCATE,
        [o, d] = l.useState(0),
        [h, m] = l.useState(a),
        [f, p] = l.useState(e),
        g = null == a || a < 1 ? 0 : Math.ceil(e / a),
        v = null != a && a > 0;
    return (
        (h !== a || f !== e) && (m(a), p(e), d(0)),
        {
            page: o,
            pages: g,
            paginate: v,
            showPagination: !s && v && g > 1,
            paginationPosition: i,
            truncate: s,
            perPage: a,
            setPage: l.useCallback(
                (e) => {
                    (d(e),
                        c && r?.current != null && r.current.scrollIntoView({ behavior: "instant", block: "start" }));
                },
                [c, r],
            ),
        }
    );
}
r.d(
    t,
    {},
    {
        Ay: function (e) {
            let { columns: t = 3, paginationOptions: r, children: a } = e,
                c = Math.max(1, Math.min(6, Math.floor(t))),
                s = l.Children.count(a),
                u = l.useRef(null),
                {
                    page: o,
                    pages: h,
                    paginate: v,
                    showPagination: E,
                    paginationPosition: x,
                    truncate: b,
                    perPage: A,
                    setPage: y,
                } = g(s, r, u),
                S = l.useMemo(() => p(l.Children.toArray(a), v ? o : void 0, A, b), [o, A, a, v, b]);
            return (0, n.jsxs)(n.Fragment, {
                children: [
                    E && "top" === x && (0, n.jsx)(m, { page: o, pages: h, setPage: y }),
                    (0, n.jsx)(f.Provider, {
                        value: r,
                        children: (0, n.jsx)("div", {
                            ref: u,
                            className: d.gridContainer,
                            children: (0, n.jsx)("div", { className: i()(d.grid, d[`columns${c}`]), children: S }),
                        }),
                    }),
                    E && "bottom" === x && (0, n.jsx)(m, { page: o, pages: h, setPage: y }),
                ],
            });
        },
        JZ: function () {
            return l.useContext(f);
        },
        Wk: g,
        hi: m,
        oP: p,
    },
);
