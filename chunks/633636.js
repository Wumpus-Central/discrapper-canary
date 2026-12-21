var n = l(477900);
l(582128);
var r = l(834730),
    i = l(383668),
    a = l(215380),
    s = l(146587),
    u = l(391284);
function o(e) {
    return { labelId: `${e}-label`, markId: `${e}-mark`, helpId: `${e}-help` };
}
l.d(
    t,
    {},
    {
        A: function (e) {
            let { fieldId: t, label: l, help: d, labelsInput: c = !0, optional: f = !1, status: h } = e,
                { labelId: g, markId: m, helpId: p } = o(t);
            return (0, n.jsxs)("div", {
                className: u.R_,
                children: [
                    (0, n.jsxs)("div", {
                        className: u.Zz,
                        children: [
                            (0, n.jsx)(r.E, {
                                tag: c ? "label" : "span",
                                htmlFor: c ? t : void 0,
                                id: g,
                                variant: "body-sm/semibold",
                                color: "text-strong",
                                children: l,
                            }),
                            f
                                ? (0, n.jsx)(r.E, {
                                      tag: "span",
                                      id: m,
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: s.intl.string(a.default["3q5CYS"]),
                                  })
                                : null,
                            null != h ? (0, n.jsx)("span", { className: u.h5, children: h }) : null,
                        ],
                    }),
                    null != d && "" !== d
                        ? (0, n.jsx)("div", {
                              id: p,
                              children: (0, n.jsx)(i.A, {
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
