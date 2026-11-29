var n = t(477900);
t(582128);
var a = t(834730),
    r = t(383668),
    i = t(258576),
    s = t(792996),
    u = t(391284);
function o(e) {
    return { labelId: `${e}-label`, markId: `${e}-mark`, helpId: `${e}-help` };
}
t.d(
    l,
    {},
    {
        A: function (e) {
            let { fieldId: l, label: t, help: d, labelsInput: c = !0, optional: f = !1, status: m } = e,
                { labelId: h, markId: g, helpId: p } = o(l);
            return (0, n.jsxs)("div", {
                className: u.R_,
                children: [
                    (0, n.jsxs)("div", {
                        className: u.Zz,
                        children: [
                            (0, n.jsx)(a.E, {
                                tag: c ? "label" : "span",
                                htmlFor: c ? l : void 0,
                                id: h,
                                variant: "body-sm/semibold",
                                color: "text-strong",
                                children: t,
                            }),
                            f
                                ? (0, n.jsx)(a.E, {
                                      tag: "span",
                                      id: g,
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: s.intl.string(i.default["3q5CYS"]),
                                  })
                                : null,
                            null != m ? (0, n.jsx)("span", { className: u.h5, children: m }) : null,
                        ],
                    }),
                    null != d && "" !== d
                        ? (0, n.jsx)("div", {
                              id: p,
                              children: (0, n.jsx)(r.A, {
                                  text: d,
                                  variant: "body-sm/normal",
                                  color: "text-subtle",
                                  shortLinks: !0,
                              }),
                          })
                        : null,
                ],
            });
        },
        x: o,
    },
);
