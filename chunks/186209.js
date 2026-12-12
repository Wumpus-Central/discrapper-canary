var n = r(477900),
    l = r(582128),
    a = r(503698),
    s = r.n(a),
    i = r(366010),
    o = r(38021),
    d = r(43990),
    c = r(646514),
    u = r(834730),
    m = r(927404),
    h = r(752289),
    f = r(322303),
    g = r(258576),
    v = r(146587),
    x = r(958539);
let p = l.memo(function (e) {
        let { inspiration: t, onCopyPrompt: r } = e,
            l = h.z[t.category],
            a = (0, i.q)((0, o.wR)().theme);
        return (0, n.jsx)("li", {
            className: s()(x.AS, { [x.bG]: a }),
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
                                      children: (0, n.jsx)(d.$, {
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
                        className: x.Qs,
                        children: [
                            (0, n.jsx)("div", {
                                className: x.Kk,
                                "aria-hidden": !0,
                                children: (0, n.jsx)(l, { size: "md", color: c.A.colors.ICON_STRONG }),
                            }),
                            (0, n.jsxs)("div", {
                                className: x.rf,
                                children: [
                                    (0, n.jsx)(u.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        lineClamp: 1,
                                        children: t.name,
                                    }),
                                    (0, n.jsx)(u.E, {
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
    j = l.memo(function (e) {
        let { inspirations: t, onCopyPrompt: r, columns: l } = e;
        return (0, n.jsx)("ul", {
            className: s()(x.Vg, (0, f.o)(l)),
            children: t.slice(0, 2 * l).map((e) => (0, n.jsx)(p, { inspiration: e, onCopyPrompt: r }, e.id)),
        });
    });
r.d(t, {}, { A: j });
