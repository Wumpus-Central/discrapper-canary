var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    s = n(43990),
    u = n(696208),
    o = n(364840),
    c = n(866665),
    d = n(820287),
    p = n(999784),
    h = n(429308);
function f(e) {
    let { onClick: t, loading: n, disabled: r, text: i, tooltipText: a, ...u } = e,
        o = { text: i, ...u },
        d = (0, l.jsx)(s.$, { ...o, onClick: t, loading: n, disabled: r, text: i });
    return null != a ? (0, l.jsx)(c.m, { text: a, asContainer: !0, children: d }) : d;
}
n.d(
    t,
    {},
    {
        cy: function (e) {
            let { primaryCTAButtonProps: t, showLockIcon: n, onBackClick: i } = e,
                s = r.useMemo(() => [t], [t]),
                c = r.useMemo(() => (null != i ? (0, l.jsx)(d.A, { onClick: i }) : void 0), [i]);
            return null != t.tooltipText || n
                ? (0, l.jsx)(o.j, {
                      children: (0, l.jsxs)("div", {
                          className: a()(h.wm, null != i ? h.LT : h.Ub),
                          children: [
                              null != i ? (0, l.jsx)(d.A, { onClick: i }) : null,
                              n && (0, l.jsx)(p.A, {}),
                              (0, l.jsx)(f, { ...t }),
                          ],
                      }),
                  })
                : (0, l.jsx)(u.H, { leading: c, actions: s });
        },
        p: f,
    },
);
