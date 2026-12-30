var r = l(477900),
    n = l(582128),
    s = l(503698),
    t = l.n(s),
    i = l(366010),
    o = l(38021),
    d = l(43990),
    c = l(646514),
    u = l(834730),
    m = l(191348),
    h = l(443322),
    p = l(322303),
    v = l(652215),
    x = l(215380),
    b = l(146587),
    f = l(958539);
let j = n.memo(function (e) {
        let { inspiration: a, onCopyPrompt: l } = e,
            n = h.z[a.category],
            s = (0, i.q)((0, o.wR)().theme);
        return (0, r.jsx)("li", {
            className: t()(f.AS, { [f.bG]: s }),
            children: (0, r.jsxs)("div", {
                className: f.Nr,
                children: [
                    (0, r.jsxs)("div", {
                        className: f.Iv,
                        children: [
                            (0, r.jsx)(m.C, { coverURL: a.image, seedId: a.id, started: !0, className: f.N4 }),
                            null != l
                                ? (0, r.jsx)("div", {
                                      className: f.o1,
                                      children: (0, r.jsx)(d.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: b.intl.string(x.default["6CQjTy"]),
                                          onClick: () => l(a.fullPrompt),
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: f.Qs,
                        children: [
                            (0, r.jsx)("div", {
                                className: f.Kk,
                                "aria-hidden": !0,
                                children: (0, r.jsx)(n, { size: "md", color: c.A.colors.ICON_STRONG }),
                            }),
                            (0, r.jsxs)("div", {
                                className: f.rf,
                                children: [
                                    (0, r.jsx)(u.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        lineClamp: 1,
                                        children: a.name,
                                    }),
                                    (0, r.jsx)(u.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 2,
                                        children: a.shortPrompt,
                                    }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
        });
    }),
    N = n.memo(function (e) {
        let { isHome: a = !1, inspirations: l, onCopyPrompt: n, columns: s } = e,
            { theme: i } = (0, o.wR)(),
            d = a && (i === v.NJ8.DARK || i === v.NJ8.ONYX);
        return (0, r.jsx)("ul", {
            className: t()(f.Vg, (0, p.o)(s), { [f.Yb]: d }),
            children: l.slice(0, 2 * s).map((e) => (0, r.jsx)(j, { inspiration: e, onCopyPrompt: n }, e.id)),
        });
    });
l.d(a, {}, { A: N });
