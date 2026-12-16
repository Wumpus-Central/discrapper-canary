var n = r(477900),
    a = r(582128),
    l = r(503698),
    s = r.n(l),
    i = r(366010),
    o = r(38021),
    c = r(43990),
    u = r(646514),
    d = r(834730),
    m = r(927404),
    h = r(443322),
    f = r(322303),
    g = r(258576),
    v = r(146587),
    p = r(958539);
let x = a.memo(function (e) {
        let { inspiration: t, onCopyPrompt: r } = e,
            a = h.z[t.category],
            l = (0, i.q)((0, o.wR)().theme);
        return (0, n.jsx)("li", {
            className: s()(p.AS, { [p.bG]: l }),
            children: (0, n.jsxs)("div", {
                className: p.Nr,
                children: [
                    (0, n.jsxs)("div", {
                        className: p.Iv,
                        children: [
                            (0, n.jsx)(m.C, { coverURL: t.image, seedId: t.id, started: !0, className: p.N4 }),
                            null != r
                                ? (0, n.jsx)("div", {
                                      className: p.o1,
                                      children: (0, n.jsx)(c.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: v.intl.string(g.default["6CQjTy"]),
                                          onClick: () => r(t.fullPrompt),
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, n.jsxs)("div", {
                        className: p.Qs,
                        children: [
                            (0, n.jsx)("div", {
                                className: p.Kk,
                                "aria-hidden": !0,
                                children: (0, n.jsx)(a, { size: "md", color: u.A.colors.ICON_STRONG }),
                            }),
                            (0, n.jsxs)("div", {
                                className: p.rf,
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
    b = a.memo(function (e) {
        let { inspirations: t, onCopyPrompt: r, columns: a } = e;
        return (0, n.jsx)("ul", {
            className: s()(p.Vg, (0, f.o)(a)),
            children: t.slice(0, 2 * a).map((e) => (0, n.jsx)(x, { inspiration: e, onCopyPrompt: r }, e.id)),
        });
    });
r.d(t, {}, { A: b });
