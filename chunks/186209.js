var i = t(477900),
    a = t(582128),
    l = t(503698),
    n = t.n(l),
    r = t(366010),
    d = t(38021),
    c = t(43990),
    o = t(646514),
    u = t(834730),
    m = t(191348),
    h = t(752289),
    x = t(322303),
    v = t(652215),
    j = t(215380),
    f = t(146587),
    g = t(958539);
let p = a.memo(function (e) {
        let { inspiration: s, onCopyPrompt: t } = e,
            a = h.z[s.category],
            l = (0, r.q)((0, d.wR)().theme);
        return (0, i.jsx)("li", {
            className: n()(g.AS, { [g.bG]: l }),
            children: (0, i.jsxs)("div", {
                className: g.Nr,
                children: [
                    (0, i.jsxs)("div", {
                        className: g.Iv,
                        children: [
                            (0, i.jsx)(m.C, { coverURL: s.image, seedId: s.id, started: !0, className: g.N4 }),
                            null != t
                                ? (0, i.jsx)("div", {
                                      className: g.o1,
                                      children: (0, i.jsx)(c.$, {
                                          variant: "primary",
                                          size: "sm",
                                          text: f.intl.string(j.default["6CQjTy"]),
                                          onClick: () => t(s.fullPrompt),
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    (0, i.jsxs)("div", {
                        className: g.Qs,
                        children: [
                            (0, i.jsx)("div", {
                                className: g.Kk,
                                "aria-hidden": !0,
                                children: (0, i.jsx)(a, { size: "md", color: o.A.colors.ICON_STRONG }),
                            }),
                            (0, i.jsxs)("div", {
                                className: g.rf,
                                children: [
                                    (0, i.jsx)(u.E, {
                                        variant: "body-md/medium",
                                        color: "text-default",
                                        lineClamp: 1,
                                        children: s.name,
                                    }),
                                    (0, i.jsx)(u.E, {
                                        variant: "body-xs/normal",
                                        color: "text-subtle",
                                        lineClamp: 2,
                                        children: s.shortPrompt,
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
        let { isHome: s = !1, inspirations: t, onCopyPrompt: a, columns: l } = e,
            { theme: r } = (0, d.wR)(),
            c = s && (r === v.NJ8.DARK || r === v.NJ8.ONYX);
        return (0, i.jsx)("ul", {
            className: n()(g.Vg, (0, x.o)(l), { [g.Yb]: c }),
            children: t.slice(0, 2 * l).map((e) => (0, i.jsx)(p, { inspiration: e, onCopyPrompt: a }, e.id)),
        });
    });
t.d(s, {}, { A: b });
