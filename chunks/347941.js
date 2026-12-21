var n = l(477900);
l(582128);
var r = l(646514),
    i = l(628284),
    a = l(834730),
    s = l(43990),
    u = l(95477),
    o = l(998445),
    d = l(633636),
    c = l(215380),
    f = l(146587),
    h = l(272975);
l.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    fieldId: t,
                    name: l,
                    label: g,
                    help: m,
                    hosts: p,
                    stored: v,
                    replacing: b,
                    onReplace: x,
                    required: y = !1,
                    value: j,
                    onChange: k,
                    error: A,
                    disabled: w = !1,
                } = e,
                _ = v && !b && "" === j,
                { labelId: S, helpId: C } = (0, d.x)(t),
                E = `${t}-hosts`,
                I = null != m && "" !== m,
                P = null != p && p.length > 0,
                N = [I ? C : null, P ? E : null].filter((e) => null != e).join(" ");
            return (0, n.jsxs)("div", {
                className: h.gd,
                role: "group",
                "aria-labelledby": S,
                children: [
                    (0, n.jsx)(d.A, {
                        fieldId: t,
                        label: g,
                        help: m,
                        labelsInput: !_,
                        status: v
                            ? (0, n.jsxs)("span", {
                                  className: h.aW,
                                  children: [
                                      (0, n.jsx)(i.CircleCheckIcon, {
                                          size: "xs",
                                          color: r.A.colors.ICON_FEEDBACK_POSITIVE,
                                          "aria-hidden": !0,
                                      }),
                                      (0, n.jsx)(a.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-feedback-positive",
                                          tag: "span",
                                          children: f.intl.string(c.default["6KzZZY"]),
                                      }),
                                  ],
                              })
                            : void 0,
                    }),
                    _
                        ? (0, n.jsxs)("div", {
                              className: h.su,
                              children: [
                                  (0, n.jsx)(a.E, {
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
                                      disabled: w,
                                      onClick: x,
                                  }),
                              ],
                          })
                        : (0, n.jsx)("div", {
                              className: h.SP,
                              children: (0, n.jsx)(u.k, {
                                  id: t,
                                  name: l,
                                  type: "password",
                                  revealable: !0,
                                  autoComplete: "off",
                                  autoFocus: b,
                                  required: y && !v,
                                  "aria-describedby": "" === N ? void 0 : N,
                                  value: j,
                                  error: A,
                                  onChange: k,
                                  disabled: w,
                                  fullWidth: !0,
                              }),
                          }),
                    P
                        ? (0, n.jsxs)("div", {
                              className: h.S,
                              children: [
                                  (0, n.jsx)(o.GlobeEarthIcon, {
                                      size: "xxs",
                                      color: r.A.colors.ICON_MUTED,
                                      "aria-hidden": !0,
                                  }),
                                  (0, n.jsx)(a.E, {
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
