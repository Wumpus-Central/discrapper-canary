var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    s = n(366010),
    o = n(38021),
    c = n(43990),
    u = n(646514),
    d = n(834730),
    m = n(191348),
    h = n(443322),
    f = n(322303),
    g = n(652215),
    v = n(215380),
    p = n(146587),
    x = n(958539);
let b = l.memo(function (e) {
        let { inspiration: t, onCopyPrompt: n } = e,
            l = h.z[t.category],
            a = (0, s.q)((0, o.wR)().theme);
        return (0, r.jsx)("li", {
            className: i()(x.AS, { [x.bG]: a }),
            children: (0, r.jsxs)("div", {
                className: x.Nr,
                children: [
                    (0, r.jsxs)("div", {
                        className: x.Iv,
                        children: [
                            (0, r.jsx)(m.C, { coverURL: t.image, seedId: t.id, started: !0, className: x.N4 }),
                            null != n
                                ? (0, r.jsx)("div", {
                                      className: x.o1,
                                      children: (0, r.jsx)(c.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: p.intl.string(v.default["6CQjTy"]),
                                          onClick: () => n(t.fullPrompt),
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: x.Qs,
                        children: [
                            (0, r.jsx)("div", {
                                className: x.Kk,
                                "aria-hidden": !0,
                                children: (0, r.jsx)(l, { size: "md", color: u.A.colors.ICON_STRONG }),
                            }),
                            (0, r.jsxs)("div", {
                                className: x.rf,
                                children: [
                                    (0, r.jsx)(d.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        lineClamp: 1,
                                        children: t.name,
                                    }),
                                    (0, r.jsx)(d.E, {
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
    y = l.memo(function (e) {
        let { isHome: t = !1, inspirations: n, onCopyPrompt: l, columns: a } = e,
            { theme: s } = (0, o.wR)(),
            c = t && (s === g.NJ8.DARK || s === g.NJ8.ONYX);
        return (0, r.jsx)("ul", {
            className: i()(x.Vg, (0, f.o)(a), { [x.Yb]: c }),
            children: n.slice(0, 2 * a).map((e) => (0, r.jsx)(b, { inspiration: e, onCopyPrompt: l }, e.id)),
        });
    });
n.d(t, {}, { A: y });
