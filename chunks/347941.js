var n = l(477900);
l(582128);
var r = l(646514),
    a = l(628284),
    i = l(834730),
    s = l(43990),
    u = l(95477),
    o = l(998445),
    d = l(633636),
    c = l(215380),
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
                    label: h,
                    help: g,
                    hosts: v,
                    stored: p,
                    replacing: b,
                    onReplace: x,
                    required: y = !1,
                    value: j,
                    onChange: w,
                    error: k,
                    disabled: S = !1,
                } = e,
                C = p && !b && "" === j,
                { labelId: A, helpId: E } = (0, d.x)(t),
                P = `${t}-hosts`,
                T = null != g && "" !== g,
                $ = null != v && v.length > 0,
                I = [T ? E : null, $ ? P : null].filter((e) => null != e).join(" ");
            return (0, n.jsxs)("div", {
                className: m.gd,
                role: "group",
                "aria-labelledby": A,
                children: [
                    (0, n.jsx)(d.A, {
                        fieldId: t,
                        label: h,
                        help: g,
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
                                      "aria-label": f.intl.formatToPlainString(c.default.hqR5SF, { label: h }),
                                      disabled: S,
                                      onClick: x,
                                  }),
                              ],
                          })
                        : (0, n.jsx)("div", {
                              className: m.SP,
                              children: (0, n.jsx)(u.k, {
                                  id: t,
                                  name: l,
                                  type: "password",
                                  revealable: !0,
                                  autoComplete: "off",
                                  autoFocus: b,
                                  required: y && !p,
                                  "aria-describedby": "" === I ? void 0 : I,
                                  value: j,
                                  error: k,
                                  onChange: w,
                                  disabled: S,
                                  fullWidth: !0,
                              }),
                          }),
                    $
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
                                      id: P,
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
