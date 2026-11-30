var r = a(477900),
    n = a(582128),
    l = a(821609),
    s = a(646514),
    i = a(834730),
    o = a(917267),
    c = a(258576),
    d = a(792996),
    u = a(958539);
let m = n.memo(function (t) {
        let { inspiration: e, onCopyPrompt: a } = t,
            n = o.z[e.category];
        return (0, r.jsxs)("li", {
            className: u.Nr,
            children: [
                (0, r.jsxs)("div", {
                    className: u.xn,
                    children: [
                        (0, r.jsx)("img", { className: u.q_, src: e.image, alt: "" }),
                        null != a
                            ? (0, r.jsx)("div", {
                                  className: u.o1,
                                  children: (0, r.jsx)(l.$, {
                                      variant: "primary",
                                      size: "sm",
                                      text: d.intl.string(c.default["6CQjTy"]),
                                      onClick: () => a(e.fullPrompt),
                                  }),
                              })
                            : null,
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: u.Qs,
                    children: [
                        (0, r.jsx)("div", {
                            className: u.Kk,
                            "aria-hidden": !0,
                            children: (0, r.jsx)(n, { size: "sm", color: s.A.colors.ICON_STRONG }),
                        }),
                        (0, r.jsxs)("div", {
                            className: u.rf,
                            children: [
                                (0, r.jsx)(i.E, {
                                    variant: "body-sm/medium",
                                    color: "text-default",
                                    lineClamp: 1,
                                    children: e.name,
                                }),
                                (0, r.jsx)(i.E, {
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
        let { inspirations: e, onCopyPrompt: a } = t;
        return (0, r.jsx)("ul", {
            className: u.Vg,
            children: e.map((t) => (0, r.jsx)(m, { inspiration: t, onCopyPrompt: a }, t.id)),
        });
    });
a.d(e, {}, { A: h });
