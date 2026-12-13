var n = t(477900);
t(582128);
var a = t(646514),
    i = t(628284),
    r = t(834730),
    s = t(43990),
    u = t(95477),
    o = t(998445),
    d = t(633636),
    c = t(258576),
    f = t(146587),
    p = t(272975);
t.d(
    l,
    {},
    {
        A: function (e) {
            let {
                    fieldId: l,
                    name: t,
                    label: m,
                    help: v,
                    hosts: h,
                    stored: g,
                    replacing: b,
                    onReplace: x,
                    required: y = !1,
                    value: j,
                    onChange: k,
                    disabled: A = !1,
                } = e,
                w = g && !b && "" === j,
                { labelId: _, helpId: S } = (0, d.x)(l),
                C = `${l}-hosts`,
                E = null != v && "" !== v,
                I = null != h && h.length > 0,
                P = [E ? S : null, I ? C : null].filter((e) => null != e).join(" ");
            return (0, n.jsxs)("div", {
                className: p.gd,
                role: "group",
                "aria-labelledby": _,
                children: [
                    (0, n.jsx)(d.A, {
                        fieldId: l,
                        label: m,
                        help: v,
                        labelsInput: !w,
                        status: g
                            ? (0, n.jsxs)("span", {
                                  className: p.aW,
                                  children: [
                                      (0, n.jsx)(i.CircleCheckIcon, {
                                          size: "xs",
                                          color: a.A.colors.ICON_FEEDBACK_POSITIVE,
                                          "aria-hidden": !0,
                                      }),
                                      (0, n.jsx)(r.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-feedback-positive",
                                          tag: "span",
                                          children: f.intl.string(c.default["6KzZZY"]),
                                      }),
                                  ],
                              })
                            : void 0,
                    }),
                    w
                        ? (0, n.jsxs)("div", {
                              className: p.su,
                              children: [
                                  (0, n.jsx)(r.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      "aria-hidden": !0,
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  (0, n.jsx)(s.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: f.intl.string(c.default.du47JY),
                                      "aria-label": f.intl.formatToPlainString(c.default.hqR5SF, { label: m }),
                                      disabled: A,
                                      onClick: x,
                                  }),
                              ],
                          })
                        : (0, n.jsx)("div", {
                              className: p.SP,
                              children: (0, n.jsx)(u.k, {
                                  id: l,
                                  name: t,
                                  type: "password",
                                  revealable: !0,
                                  autoComplete: "off",
                                  autoFocus: b,
                                  required: y && !g,
                                  "aria-describedby": "" === P ? void 0 : P,
                                  value: j,
                                  onChange: k,
                                  disabled: A,
                                  fullWidth: !0,
                              }),
                          }),
                    I
                        ? (0, n.jsxs)("div", {
                              className: p.S,
                              children: [
                                  (0, n.jsx)(o.GlobeEarthIcon, {
                                      size: "xxs",
                                      color: a.A.colors.ICON_MUTED,
                                      "aria-hidden": !0,
                                  }),
                                  (0, n.jsx)(r.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      id: C,
                                      selectable: !0,
                                      children: f.intl.formatToPlainString(c.default.Ww9HFO, { hosts: h.join(", ") }),
                                  }),
                              ],
                          })
                        : null,
                ],
            });
        },
    },
);
