var r = n(477900),
    a = n(582128),
    l = n(503698),
    i = n.n(l),
    s = n(366010),
    o = n(38021),
    c = n(43990),
    u = n(646514),
    d = n(834730),
    m = n(191348),
    h = n(443322),
    f = n(322303),
    g = n(652215),
    p = n(215380),
    v = n(146587),
    x = n(958539);
let b = a.memo(function (e) {
        let { inspiration: t, onCopyPrompt: n } = e,
            a = h.z[t.category],
            l = (0, s.q)((0, o.wR)().theme);
        return (0, r.jsx)("li", {
            className: i()(x.AS, { [x.bG]: l }),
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
                                          text: v.intl.string(p.default["6CQjTy"]),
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
                                children: (0, r.jsx)(a, { size: "md", color: u.A.colors.ICON_STRONG }),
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
    y = a.memo(function (e) {
        let { isHome: t = !1, inspirations: n, onCopyPrompt: a, columns: l } = e,
            { theme: s } = (0, o.wR)(),
            c = t && (s === g.NJ8.DARK || s === g.NJ8.ONYX);
        return (0, r.jsx)("ul", {
            className: i()(x.Vg, (0, f.o)(l), { [x.Yb]: c }),
            children: n.slice(0, 2 * l).map((e) => (0, r.jsx)(b, { inspiration: e, onCopyPrompt: a }, e.id)),
        });
    });
n.d(t, {}, { A: y });
