var n = l(477900);
l(582128);
var i = l(834730),
    a = l(383668),
    r = l(258576),
    u = l(146587),
    s = l(391284);
function o(e) {
    return { labelId: `${e}-label`, markId: `${e}-mark`, helpId: `${e}-help` };
}
l.d(
    t,
    {},
    {
        A: function (e) {
            let { fieldId: t, label: l, help: d, labelsInput: c = !0, optional: f = !1, status: m } = e,
                { labelId: p, markId: h, helpId: g } = o(t);
            return (0, n.jsxs)("div", {
                className: s.R_,
                children: [
                    (0, n.jsxs)("div", {
                        className: s.Zz,
                        children: [
                            (0, n.jsx)(i.E, {
                                tag: c ? "label" : "span",
                                htmlFor: c ? t : void 0,
                                id: p,
                                variant: "body-sm/semibold",
                                color: "text-strong",
                                children: l,
                            }),
                            f
                                ? (0, n.jsx)(i.E, {
                                      tag: "span",
                                      id: h,
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: u.intl.string(r.default["3q5CYS"]),
                                  })
                                : null,
                            null != m ? (0, n.jsx)("span", { className: s.h5, children: m }) : null,
                        ],
                    }),
                    null != d && "" !== d
                        ? (0, n.jsx)("div", {
                              id: g,
                              children: (0, n.jsx)(a.A, {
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
