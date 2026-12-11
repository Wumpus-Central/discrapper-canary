var i = n(477900),
    r = n(582128),
    a = n(626551),
    s = n(503698),
    l = n.n(s),
    o = n(689894),
    d = n(611818);
function c(e) {
    let { code: t, ...n } = e;
    return (0, i.jsx)("code", { ...n, children: t });
}
function u(e) {
    let { code: t, lang: n, className: r, highlightedClassName: a, ...s } = e,
        d = (0, o.OY)(n, t);
    return null == d
        ? (0, i.jsx)(c, { code: t, className: r, ...s })
        : (0, i.jsx)(E, { html: d, className: l()(r, `language-${n}`, a), ...s });
}
function _(e) {
    let { code: t, className: n, highlightedClassName: s, ...c } = e,
        u = r.useMemo(() => (0, a.$M)(t), [t]);
    return (0, i.jsx)("code", {
        className: l()(n, d.ansi, s),
        ...c,
        children: u.map((e, t) => (0, i.jsx)("span", { style: (0, o.OT)(e), children: e.value }, t)),
    });
}
function E(e) {
    let { html: t, ...n } = e;
    return (0, i.jsx)("code", { ...n, dangerouslySetInnerHTML: { __html: t } });
}
n.d(
    t,
    {},
    {
        E: function (e) {
            let { code: t, lang: n, highlightedClassName: a, ...s } = e,
                l = r.useMemo(() => (0, o.py)(n), [n]);
            return null == l
                ? (0, i.jsx)(c, { code: t, ...s })
                : (0, i.jsx)(r.Suspense, {
                      fallback: (0, i.jsx)(c, { code: t, ...s }),
                      children:
                          "ansi" === l
                              ? (0, i.jsx)(_, { code: t, highlightedClassName: a, ...s })
                              : (0, i.jsx)(u, { code: t, lang: l, highlightedClassName: a, ...s }),
                  });
        },
    },
);
