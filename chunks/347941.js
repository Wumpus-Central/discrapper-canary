var n = t(477900);
t(582128);
var a = t(646514),
    r = t(628284),
    i = t(834730),
    s = t(821609),
    u = t(95477),
    o = t(998445),
    d = t(633636),
    c = t(258576),
    f = t(792996),
    m = t(272975);
t.d(
    l,
    {},
    {
        A: function (e) {
            let {
                    fieldId: l,
                    name: t,
                    label: h,
                    help: g,
                    hosts: p,
                    stored: v,
                    replacing: x,
                    onReplace: b,
                    required: j = !1,
                    value: y,
                    onChange: k,
                    disabled: A = !1,
                } = e,
                S = v && !x && "" === y,
                { labelId: w, helpId: C } = (0, d.x)(l),
                E = `${l}-hosts`,
                P = null != g && "" !== g,
                T = null != p && p.length > 0,
                I = [P ? C : null, T ? E : null].filter((e) => null != e).join(" ");
            return (0, n.jsxs)("div", {
                className: m.gd,
                role: "group",
                "aria-labelledby": w,
                children: [
                    (0, n.jsx)(d.A, {
                        fieldId: l,
                        label: h,
                        help: g,
                        labelsInput: !S,
                        status: v
                            ? (0, n.jsxs)("span", {
                                  className: m.aW,
                                  children: [
                                      (0, n.jsx)(r.CircleCheckIcon, {
                                          size: "xs",
                                          color: a.A.colors.ICON_FEEDBACK_POSITIVE,
                                          "aria-hidden": !0,
                                      }),
                                      (0, n.jsx)(i.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-feedback-positive",
                                          tag: "span",
                                          children: f.intl.string(c.default["6KzZZY"]),
                                      }),
                                  ],
                              })
                            : void 0,
                    }),
                    S
                        ? (0, n.jsxs)("div", {
                              className: m.su,
                              children: [
                                  (0, n.jsx)(i.E, {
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
                                      "aria-label": f.intl.formatToPlainString(c.default.hqR5SF, { label: h }),
                                      disabled: A,
                                      onClick: b,
                                  }),
                              ],
                          })
                        : (0, n.jsx)("div", {
                              className: m.SP,
                              children: (0, n.jsx)(u.k, {
                                  id: l,
                                  name: t,
                                  type: "password",
                                  revealable: !0,
                                  autoComplete: "off",
                                  autoFocus: x,
                                  required: j && !v,
                                  "aria-describedby": "" === I ? void 0 : I,
                                  value: y,
                                  onChange: k,
                                  disabled: A,
                                  fullWidth: !0,
                              }),
                          }),
                    T
                        ? (0, n.jsxs)("div", {
                              className: m.S,
                              children: [
                                  (0, n.jsx)(o.GlobeEarthIcon, {
                                      size: "xxs",
                                      color: a.A.colors.ICON_MUTED,
                                      "aria-hidden": !0,
                                  }),
                                  (0, n.jsx)(i.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      id: E,
                                      selectable: !0,
                                      children: f.intl.formatToPlainString(c.default.Ww9HFO, { hosts: p.join(", ") }),
                                  }),
                              ],
                          })
                        : null,
                ],
            });
        },
    },
);
