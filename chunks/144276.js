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
                    validationBehavior: w = "aria",
                    "aria-label": _,
                    "aria-labelledby": E,
                    "aria-describedby": C,
                    onPressStart: x,
                    onPressEnd: T,
                    onPressChange: S,
                    onPress: P,
                    onPressUp: M,
                    onClick: k,
                } = e,
                A = (0, f.KZ)({ ...e, value: t.isSelected }),
                { isInvalid: R, validationErrors: O, validationDetails: I } = A.displayValidation;
            (0, l.X)(e, A, r);
            let { pressProps: D, isPressed: N } = (0, u.d)({
                    onPressStart: x,
                    onPressEnd: T,
                    onPressChange: S,
                    onPress: P,
                    onPressUp: M,
                    onClick: k,
                    isDisabled: p,
                }),
                [L, F] = (0, d.useState)(!1),
                { pressProps: j } = (0, u.d)({
                    onPressStart(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType
                            ? e.continuePropagation()
                            : (x?.(e), S?.(!0), F(!0));
                    },
                    onPressEnd(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType
                            ? e.continuePropagation()
                            : (T?.(e), S?.(!1), F(!1));
                    },
                    onPressUp(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType ? e.continuePropagation() : M?.(e);
                    },
                    onClick: k,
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
                { focusableProps: B } = (0, o.Wc)(e, r),
                $ = (0, a.v)(D, B),
                U = (0, n.$)(e, { labelable: !0 });
            (0, s.F)(r, t.defaultSelected, t.setSelected);
            let W = (0, c.L)(),
                V = (0, c.L)();
            return {
                labelProps: (0, a.v)(j, { onClick: (e) => e.preventDefault() }),
                inputProps: (0, a.v)(U, {
                    checked: t.isSelected,
                    "aria-required": (b && "aria" === w) || void 0,
                    required: b && "native" === w,
                    "aria-invalid": R || "invalid" === e.validationState || void 0,
                    "aria-errormessage": e["aria-errormessage"],
                    "aria-controls": e["aria-controls"],
                    "aria-readonly": h || void 0,
                    "aria-describedby": [W.id, V.id, C].filter(Boolean).join(" ") || void 0,
                    onChange: (e) => {
                        (e.stopPropagation(), t.setSelected((0, i.wt)(e).checked));
                    },
                    disabled: p,
                    ...(null == m ? {} : { value: m }),
                    name: g,
                    form: y,
                    type: "checkbox",
                    ...$,
                }),
                descriptionProps: W,
                errorMessageProps: V,
                isSelected: t.isSelected,
                isPressed: N || L,
                isDisabled: p,
                isReadOnly: h,
                isInvalid: R || "invalid" === e.validationState,
                validationErrors: O,
                validationDetails: I,
            };
        },
    },
);
