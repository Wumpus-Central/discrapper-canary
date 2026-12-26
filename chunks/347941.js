var n = t(477900);
t(582128);
var r = t(646514),
    a = t(628284),
    i = t(834730),
    s = t(43990),
    u = t(95477),
    o = t(998445),
    d = t(633636),
    c = t(215380),
    f = t(146587),
    m = t(272975);
t.d(
    l,
    {},
    {
        A: function (e) {
            let {
                    fieldId: l,
                    name: t,
                    label: g,
                    help: h,
                    hosts: v,
                    stored: p,
                    replacing: b,
                    onReplace: x,
                    required: y = !1,
                    value: j,
                    onChange: k,
                    error: w,
                    disabled: S = !1,
                } = e,
                C = p && !b && "" === j,
                { labelId: A, helpId: E } = (0, d.x)(l),
                T = `${l}-hosts`,
                P = null != h && "" !== h,
                L = null != v && v.length > 0,
                I = [P ? E : null, L ? T : null].filter((e) => null != e).join(" ");
            return (0, n.jsxs)("div", {
                className: m.gd,
                role: "group",
                "aria-labelledby": A,
                children: [
                    (0, n.jsx)(d.A, {
                        fieldId: l,
                        label: g,
                        help: h,
                        labelsInput: !C,
                        status: p
                            ? (0, n.jsxs)("span", {
                                  className: m.aW,
                                  children: [
                                      (0, n.jsx)(a.CircleCheckIcon, {
                                          size: "xs",
                                          color: r.A.colors.ICON_FEEDBACK_POSITIVE,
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
                    C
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
                                      "aria-label": f.intl.formatToPlainString(c.default.hqR5SF, { label: g }),
                                      disabled: S,
                                      onClick: x,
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
                                  autoFocus: b,
                                  required: y && !p,
                                  "aria-describedby": "" === I ? void 0 : I,
                                  value: j,
                                  error: w,
                                  onChange: k,
                                  disabled: S,
                                  fullWidth: !0,
                              }),
                          }),
                    L
                        ? (0, n.jsxs)("div", {
                              className: m.S,
                              children: [
                                  (0, n.jsx)(o.GlobeEarthIcon, {
                                      size: "xxs",
                                      color: r.A.colors.ICON_MUTED,
                                      "aria-hidden": !0,
                                  }),
                                  (0, n.jsx)(i.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      id: T,
                                      selectable: !0,
                                      children: f.intl.formatToPlainString(c.default.Ww9HFO, { hosts: v.join(", ") }),
                                  }),
                              ],
                          })
                        : null,
                ],
            });
        },
    },
);
