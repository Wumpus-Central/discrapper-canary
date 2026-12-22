var n = r(892730),
    i = r(518206),
    a = r(652664),
    o = r(994965),
    s = r(470194),
    l = r(631705),
    u = r(845062),
    c = r(958203),
    d = r(582128),
    f = r(997401);
r.d(
    t,
    {},
    {
        e: function (e, t, r) {
            let {
                    isDisabled: p = !1,
                    isReadOnly: h = !1,
                    value: m,
                    name: g,
                    form: y,
                    children: v,
                    isRequired: b,
                    validationBehavior: _ = "aria",
                    "aria-label": w,
                    "aria-labelledby": E,
                    "aria-describedby": x,
                    onPressStart: T,
                    onPressEnd: C,
                    onPressChange: S,
                    onPress: P,
                    onPressUp: k,
                    onClick: M,
                } = e,
                A = (0, f.KZ)({ ...e, value: t.isSelected }),
                { isInvalid: R, validationErrors: I, validationDetails: O } = A.displayValidation;
            (0, l.X)(e, A, r);
            let { pressProps: D, isPressed: L } = (0, u.d)({
                    onPressStart: T,
                    onPressEnd: C,
                    onPressChange: S,
                    onPress: P,
                    onPressUp: k,
                    onClick: M,
                    isDisabled: p,
                }),
                [N, F] = (0, d.useState)(!1),
                { pressProps: j } = (0, u.d)({
                    onPressStart(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType
                            ? e.continuePropagation()
                            : (T?.(e), S?.(!0), F(!0));
                    },
                    onPressEnd(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType
                            ? e.continuePropagation()
                            : (C?.(e), S?.(!1), F(!1));
                    },
                    onPressUp(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType ? e.continuePropagation() : k?.(e);
                    },
                    onClick: M,
                    onPress(n) {
                        if ("keyboard" === n.pointerType || "virtual" === n.pointerType)
                            return void n.continuePropagation();
                        (P?.(n), t.toggle(), r.current?.focus());
                        let { [f.Lf]: i } = e,
                            { commitValidation: a } = i || A;
                        a();
                    },
                    isDisabled: p || h,
                }),
                { focusableProps: V } = (0, o.Wc)(e, r),
                B = (0, a.v)(D, V),
                U = (0, n.$)(e, { labelable: !0 });
            (0, s.F)(r, t.defaultSelected, t.setSelected);
            let W = (0, c.L)(),
                $ = (0, c.L)();
            return {
                labelProps: (0, a.v)(j, { onClick: (e) => e.preventDefault() }),
                inputProps: (0, a.v)(U, {
                    checked: t.isSelected,
                    "aria-required": (b && "aria" === _) || void 0,
                    required: b && "native" === _,
                    "aria-invalid": R || "invalid" === e.validationState || void 0,
                    "aria-errormessage": e["aria-errormessage"],
                    "aria-controls": e["aria-controls"],
                    "aria-readonly": h || void 0,
                    "aria-describedby": [W.id, $.id, x].filter(Boolean).join(" ") || void 0,
                    onChange: (e) => {
                        (e.stopPropagation(), t.setSelected((0, i.wt)(e).checked));
                    },
                    disabled: p,
                    ...(null == m ? {} : { value: m }),
                    name: g,
                    form: y,
                    type: "checkbox",
                    ...B,
                }),
                descriptionProps: W,
                errorMessageProps: $,
                isSelected: t.isSelected,
                isPressed: L || N,
                isDisabled: p,
                isReadOnly: h,
                isInvalid: R || "invalid" === e.validationState,
                validationErrors: I,
                validationDetails: O,
            };
        },
    },
);
