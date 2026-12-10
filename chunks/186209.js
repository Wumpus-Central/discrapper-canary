var a = r(477900),
    n = r(582128),
    s = r(43990),
    l = r(646514),
    i = r(834730),
    o = r(917267),
    c = r(258576),
    d = r(792996),
    u = r(958539);
let m = n.memo(function (t) {
        let { inspiration: e, onCopyPrompt: r } = t,
            n = o.z[e.category];
        return (0, a.jsxs)("li", {
            className: u.Nr,
            children: [
                (0, a.jsxs)("div", {
                    className: u.xn,
                    children: [
                        (0, a.jsx)("img", { className: u.q_, src: e.image, alt: "" }),
                        null != r
                            ? (0, a.jsx)("div", {
                                  className: u.o1,
                                  children: (0, a.jsx)(s.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: d.intl.string(c.default["6CQjTy"]),
                                      onClick: () => r(e.fullPrompt),
                                  }),
                              })
                            : null,
                    ],
                }),
                (0, a.jsxs)("div", {
                    className: u.Qs,
                    children: [
                        (0, a.jsx)("div", {
                            className: u.Kk,
                            "aria-hidden": !0,
                            children: (0, a.jsx)(n, { size: "sm", color: l.A.colors.ICON_STRONG }),
                        }),
                        (0, a.jsxs)("div", {
                            className: u.rf,
                            children: [
                                (0, a.jsx)(i.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    lineClamp: 1,
                                    children: e.name,
                                }),
                                (0, a.jsx)(i.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    lineClamp: 2,
                                    children: e.shortPrompt,
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }),
    h = n.memo(function (t) {
        let { inspirations: e, onCopyPrompt: r } = t;
        return (0, a.jsx)("ul", {
            className: u.Vg,
            children: e.map((t) => (0, a.jsx)(m, { inspiration: t, onCopyPrompt: r }, t.id)),
        });
    });
r.d(e, {}, { A: h });
