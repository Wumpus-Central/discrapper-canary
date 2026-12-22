var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(363426),
    o = n(559106),
    d = n(820081),
    u = n(834730),
    c = n(140379);
n.d(
    t,
    {},
    {
        J: function (e) {
            let {
                    checked: t,
                    description: n,
                    onChange: a,
                    disabled: _ = !1,
                    displayOnly: E,
                    label: f,
                    labeledBy: A,
                    leadingIcon: h,
                    value: I,
                    labelType: p = "primary",
                    usageVariant: m = "single",
                } = e,
                g = (0, r.useRef)(null),
                T = (0, r.useRef)(null),
                S = (0, r.useRef)(null),
                N = r.useId(),
                C = `${N}label`,
                O = `${N}description`,
                [R, y] = (0, r.useState)(void 0),
                L = (0, r.useRef)(!1),
                b = null != f && "" !== f,
                D = null != n && "" !== n,
                v = null != h ? h : null;
            (0, r.useEffect)(() => {
                if (!L.current) {
                    L.current = !0;
                    return;
                }
                y(t ? "animateIn" : "animateOut");
            }, [t]);
            let P = s()(c.nj, {
                    [c.GA]: b,
                    [c.Gu]: b && null != v,
                    [c.HY]: "animateIn" === R,
                    [c.U9]: "animateOut" === R,
                    [c.YK]: "indicator" !== m,
                }),
                M = (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsxs)("div", {
                            className: c.fb,
                            ref: g,
                            "aria-hidden": !0,
                            children: [
                                (0, i.jsx)("svg", {
                                    className: c.AI,
                                    width: 20,
                                    height: 20,
                                    viewBox: "0 0 20 20",
                                    fill: "none",
                                    "aria-hidden": !0,
                                    children: (0, i.jsx)("circle", {
                                        className: c.Om,
                                        cx: "10",
                                        cy: "10",
                                        r: "1.1",
                                        fill: "currentColor",
                                    }),
                                }),
                                (0, i.jsx)(d.CheckmarkSmallBoldIcon, {
                                    className: c.Ho,
                                    size: "sm",
                                    color: "currentColor",
                                }),
                            ],
                        }),
                        b &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    null != v &&
                                        (0, i.jsx)(v, {
                                            className: c.iE,
                                            size: "sm",
                                            color: "currentColor",
                                            "aria-hidden": !0,
                                            focusable: !1,
                                        }),
                                    (0, i.jsx)(u.E, {
                                        id: C,
                                        tag: "span",
                                        className: c.Pf,
                                        variant: "body-md/normal",
                                        color: "primary" === p ? "text-strong" : "text-subtle",
                                        children: f,
                                    }),
                                    D &&
                                        (0, i.jsx)(u.E, {
                                            id: O,
                                            className: c.h_,
                                            variant: "body-sm/normal",
                                            color: "text-subtle",
                                            children: n,
                                        }),
                                ],
                            }),
                    ],
                });
            return E
                ? (0, i.jsx)("div", {
                      className: P,
                      "data-selected": t || void 0,
                      "data-disabled": _ || void 0,
                      children: M,
                  })
                : (0, i.jsx)(o.vN, {
                      focusTarget: T,
                      ringTarget: S,
                      children: (0, i.jsx)(l.Sc, {
                          ref: S,
                          inputRef: T,
                          "aria-labelledby": A ?? (b ? C : void 0),
                          "aria-describedby": b && D ? O : void 0,
                          isSelected: t,
                          onChange: function (e) {
                              null != a && a(e);
                          },
                          isDisabled: _,
                          isReadOnly: E,
                          "data-mana-component": "checkbox",
                          className: P,
                          value: String(I),
                          children: M,
                      }),
                  });
        },
    },
);
