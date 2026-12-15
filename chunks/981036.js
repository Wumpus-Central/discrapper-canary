var r = n(477900),
    l = n(582128),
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
    let { onClick: t, loading: n, disabled: l, text: i, tooltipText: a, ...u } = e,
        o = { text: i, ...u },
        d = (0, r.jsx)(s.$, { ...o, onClick: t, loading: n, disabled: l, text: i });
    return null != a ? (0, r.jsx)(c.m, { text: a, asContainer: !0, children: d }) : d;
}
n.d(
    t,
    {},
    {
        cy: function (e) {
            let { primaryCTAButtonProps: t, showLockIcon: n, onBackClick: i } = e,
                s = l.useMemo(() => [t], [t]),
                c = l.useMemo(() => (null != i ? (0, r.jsx)(d.A, { onClick: i }) : void 0), [i]);
            return null != t.tooltipText || n
                ? (0, r.jsx)(o.j, {
                      children: (0, r.jsxs)("div", {
                          className: a()(h.wm, null != i ? h.LT : h.Ub),
                          children: [
                              null != i ? (0, r.jsx)(d.A, { onClick: i }) : null,
                              n && (0, r.jsx)(p.A, {}),
                              (0, r.jsx)(f, { ...t }),
                          ],
                      }),
                  })
                : (0, r.jsx)(u.H, { leading: c, actions: s });
        },
        p: f,
    },
);
