var n = r(477900),
    a = r(582128),
    l = r(503698),
    i = r.n(l),
    s = r(366010),
    o = r(38021),
    c = r(43990),
    u = r(646514),
    d = r(834730),
    m = r(191348),
    h = r(443322),
    f = r(322303),
    g = r(652215),
    v = r(334414),
    p = r(146587),
    x = r(958539);
let b = a.memo(function (e) {
        let { inspiration: t, onCopyPrompt: r } = e,
            a = h.z[t.category],
            l = (0, s.q)((0, o.wR)().theme);
        return (0, n.jsx)("li", {
            className: i()(x.AS, { [x.bG]: l }),
            children: (0, n.jsxs)("div", {
                className: x.Nr,
                children: [
                    (0, n.jsxs)("div", {
                        className: x.Iv,
                        children: [
                            (0, n.jsx)(m.C, { coverURL: t.image, seedId: t.id, started: !0, className: x.N4 }),
                            null != r
                                ? (0, n.jsx)("div", {
                                      className: x.o1,
                                      children: (0, n.jsx)(c.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: p.intl.string(v.default["6CQjTy"]),
                                          onClick: () => r(t.fullPrompt),
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, n.jsxs)("div", {
                        className: x.Qs,
                        children: [
                            (0, n.jsx)("div", {
                                className: x.Kk,
                                "aria-hidden": !0,
                                children: (0, n.jsx)(a, { size: "md", color: u.A.colors.ICON_STRONG }),
                            }),
                            (0, n.jsxs)("div", {
                                className: x.rf,
                                children: [
                                    (0, n.jsx)(d.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        lineClamp: 1,
                                        children: t.name,
                                    }),
                                    (0, n.jsx)(d.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 2,
                                        children: t.shortPrompt,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        });
    }),
    y = a.memo(function (e) {
        let { isHome: t = !1, inspirations: r, onCopyPrompt: a, columns: l } = e,
            { theme: s } = (0, o.wR)(),
            c = t && (s === g.NJ8.DARK || s === g.NJ8.ONYX);
        return (0, n.jsx)("ul", {
            className: i()(x.Vg, (0, f.o)(l), { [x.Yb]: c }),
            children: r.slice(0, 2 * l).map((e) => (0, n.jsx)(b, { inspiration: e, onCopyPrompt: a }, e.id)),
        });
    });
r.d(t, {}, { A: y });
