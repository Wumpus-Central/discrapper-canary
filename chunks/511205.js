var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(962125),
    o = n(265287);
let c = 16 / 9;
function d(e, t) {
    return Math.max(1, Math.floor((t - e) / (8 + e)) + 1);
}
function u(e, t, n) {
    let i = t - e;
    for (; i > 0;) {
        let t = e,
            l = Math.floor(i / 2);
        n((t += l)) ? ((e = t + 1), (i -= l + 1)) : (i = l);
    }
    return e;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { className: t, children: n, keyExtractor: a, paddingTop: p = 0, paddingBottom: h = 0 } = e,
                [A, m] = l.useState({ width: 0, height: 0 }),
                { width: g, height: x } = A,
                C = n?.length ?? 0,
                f = g - 16,
                I = x - (p + h),
                {
                    tileStyle: N,
                    tileWidth: E,
                    rows: y,
                    columns: j,
                } = l.useMemo(
                    () =>
                        (function (e, t, n) {
                            var i, l, a;
                            let s,
                                r,
                                o,
                                p,
                                {
                                    rows: h,
                                    columns: A,
                                    tileWidth: m,
                                } = ((i = e),
                                (l = t),
                                (a = n),
                                (r = Math.floor(l / 25)),
                                (s =
                                    i > 25
                                        ? u(r, l, (e) => {
                                              let t;
                                              return d(e, l) * (Math.ceil((a - (t = e / c)) / (8 + t)) + 1) > 25;
                                          })
                                        : u(r, l, (e) => {
                                              let t;
                                              return d(e, l) * (Math.floor((a - (t = e / c)) / (8 + t)) + 1) >= i;
                                          }) - 1),
                                (p = Math.ceil(i / (o = d(s, l)))),
                                { tileWidth: s, columns: Math.max(1, o), rows: p });
                            return { tileStyle: { width: m }, tileWidth: m, rows: h, columns: A };
                        })(C, f, I),
                    [C, f, I],
                ),
                T = j + 1,
                _ = T * E + (T - 1) * 8 <= g,
                v = Math.floor(E / c) + 8,
                S = Math.max(0, I - v * y) / 2;
            return (0, i.jsx)(r.A, {
                fade: !0,
                className: t,
                listPadding: [p + S, 0, h + S - 8, 8],
                renderRow: function (e) {
                    let t = e * j;
                    return (0, i.jsx)(
                        "div",
                        {
                            className: o.nM,
                            children: n?.slice(t, t + j)?.map((e, n) => {
                                let l = t + n;
                                return (0, i.jsx)(
                                    "div",
                                    {
                                        style: N,
                                        className: s()(o.Vs, {
                                            [o.E3]: _,
                                            [o.k4]: l >= (y - 1) * j,
                                            [o.Kk]: (l + 1) % j == 0 || l === C - 1,
                                        }),
                                        children: (0, i.jsx)("div", { className: o.eP, children: e(E) }),
                                    },
                                    a?.(l) ?? l,
                                );
                            }),
                        },
                        e,
                    );
                },
                rowCount: y,
                rowCountBySection: [y],
                rowHeight: v,
                onResize: m,
            });
        },
    },
);
