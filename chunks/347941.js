var n = l(477900);
l(582128);
var i = l(646514),
    a = l(628284),
    r = l(834730),
    u = l(43990),
    s = l(95477),
    o = l(998445),
    d = l(633636),
    c = l(258576),
    f = l(146587),
    m = l(272975);
l.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    fieldId: t,
                    name: l,
                    label: p,
                    help: h,
                    hosts: g,
                    stored: v,
                    replacing: b,
                    onReplace: y,
                    required: x = !1,
                    value: j,
                    onChange: k,
                    disabled: A = !1,
                } = e,
                w = v && !b && "" === j,
                { labelId: _, helpId: S } = (0, d.x)(t),
                E = `${t}-hosts`,
                C = null != h && "" !== h,
                P = null != g && g.length > 0,
                I = [C ? S : null, P ? E : null].filter((e) => null != e).join(" ");
            return (0, n.jsxs)("div", {
                className: m.gd,
                role: "group",
                "aria-labelledby": _,
                children: [
                    (0, n.jsx)(d.A, {
                        fieldId: t,
                        label: p,
                        help: h,
                        labelsInput: !w,
                        status: v
                            ? (0, n.jsxs)("span", {
                                  className: m.aW,
                                  children: [
                                      (0, n.jsx)(a.CircleCheckIcon, {
                                          size: "xs",
                                          color: i.A.colors.ICON_FEEDBACK_POSITIVE,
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
                              className: m.su,
                              children: [
                                  (0, n.jsx)(r.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      tag: "span",
                                      "aria-hidden": !0,
                                      children:
                                          "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                                  }),
                                  (0, n.jsx)(u.$, {
                                      variant: "secondary",
                                      size: "sm",
                                      text: f.intl.string(c.default.du47JY),
                                      "aria-label": f.intl.formatToPlainString(c.default.hqR5SF, { label: p }),
                                      disabled: A,
                                      onClick: y,
                                  }),
                              ],
                          })
                        : (0, n.jsx)("div", {
                              className: m.SP,
                              children: (0, n.jsx)(s.k, {
                                  id: t,
                                  name: l,
                                  type: "password",
                                  revealable: !0,
                                  autoComplete: "off",
                                  autoFocus: b,
                                  required: x && !v,
                                  "aria-describedby": "" === I ? void 0 : I,
                                  value: j,
                                  onChange: k,
                                  disabled: A,
                                  fullWidth: !0,
                              }),
                          }),
                    P
                        ? (0, n.jsxs)("div", {
                              className: m.S,
                              children: [
                                  (0, n.jsx)(o.GlobeEarthIcon, {
                                      size: "xxs",
                                      color: i.A.colors.ICON_MUTED,
                                      "aria-hidden": !0,
                                  }),
                                  (0, n.jsx)(r.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      id: E,
                                      selectable: !0,
                                      children: f.intl.formatToPlainString(c.default.Ww9HFO, { hosts: g.join(", ") }),
                                  }),
                              ],
                          })
                        : null,
                ],
            });
        },
    },
);
