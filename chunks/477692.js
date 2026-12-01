var n = r(892730),
    i = r(652664),
    a = r(994965),
    o = r(845062);
r.d(
    t,
    {},
    {
        s: function (e, t) {
            let r,
                {
                    elementType: s = "button",
                    isDisabled: l,
                    onPress: u,
                    onPressStart: c,
                    onPressEnd: d,
                    onPressUp: f,
                    onPressChange: p,
                    preventFocusOnPress: h,
                    allowFocusWhenDisabled: m,
                    onClick: g,
                    href: y,
                    target: v,
                    rel: b,
                    type: w = "button",
                } = e;
            r =
                "button" === s
                    ? {
                          type: w,
                          disabled: l,
                          form: e.form,
                          formAction: e.formAction,
                          formEncType: e.formEncType,
                          formMethod: e.formMethod,
                          formNoValidate: e.formNoValidate,
                          formTarget: e.formTarget,
                          name: e.name,
                          value: e.value,
                      }
                    : {
                          role: "button",
                          href: "a" !== s || l ? void 0 : y,
                          target: "a" === s ? v : void 0,
                          type: "input" === s ? w : void 0,
                          disabled: "input" === s ? l : void 0,
                          "aria-disabled": l && "input" !== s ? l : void 0,
                          rel: "a" === s ? b : void 0,
                      };
            let { pressProps: _, isPressed: E } = (0, o.d)({
                    onPressStart: c,
                    onPressEnd: d,
                    onPressChange: p,
                    onPress: u,
                    onPressUp: f,
                    onClick: g,
                    isDisabled: l,
                    preventFocusOnPress: h,
                    ref: t,
                }),
                { focusableProps: x } = (0, a.Wc)(e, t);
            m && (x.tabIndex = l ? -1 : x.tabIndex);
            let C = (0, i.v)(x, _, (0, n.$)(e, { labelable: !0 }));
            return {
                isPressed: E,
                buttonProps: (0, i.v)(r, C, {
                    "aria-haspopup": e["aria-haspopup"],
                    "aria-expanded": e["aria-expanded"],
                    "aria-controls": e["aria-controls"],
                    "aria-pressed": e["aria-pressed"],
                    "aria-current": e["aria-current"],
                    "aria-disabled": e["aria-disabled"],
                }),
            };
        },
    },
);
