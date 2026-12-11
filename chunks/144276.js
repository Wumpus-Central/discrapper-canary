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
                    isDisabled: h = !1,
                    isReadOnly: p = !1,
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
                    onPressChange: P,
                    onPress: S,
                    onPressUp: k,
                    onClick: A,
                } = e,
                M = (0, f.KZ)({ ...e, value: t.isSelected }),
                { isInvalid: R, validationErrors: O, validationDetails: I } = M.displayValidation;
            (0, l.X)(e, M, r);
            let { pressProps: D, isPressed: L } = (0, u.d)({
                    onPressStart: T,
                    onPressEnd: C,
                    onPressChange: P,
                    onPress: S,
                    onPressUp: k,
                    onClick: A,
                    isDisabled: h,
                }),
                [N, F] = (0, d.useState)(!1),
                { pressProps: j } = (0, u.d)({
                    onPressStart(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType
                            ? e.continuePropagation()
                            : (T?.(e), P?.(!0), F(!0));
                    },
                    onPressEnd(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType
                            ? e.continuePropagation()
                            : (C?.(e), P?.(!1), F(!1));
                    },
                    onPressUp(e) {
                        "keyboard" === e.pointerType || "virtual" === e.pointerType ? e.continuePropagation() : k?.(e);
                    },
                    onClick: A,
                    onPress(n) {
                        if ("keyboard" === n.pointerType || "virtual" === n.pointerType)
                            return void n.continuePropagation();
                        (S?.(n), t.toggle(), r.current?.focus());
                        let { [f.Lf]: i } = e,
                            { commitValidation: a } = i || M;
                        a();
                    },
                    isDisabled: h || p,
                }),
                { focusableProps: V } = (0, o.Wc)(e, r),
                B = (0, a.v)(D, V),
                U = (0, n.$)(e, { labelable: !0 });
            (0, s.F)(r, t.defaultSelected, t.setSelected);
            let $ = (0, c.L)(),
                W = (0, c.L)();
            return {
                labelProps: (0, a.v)(j, { onClick: (e) => e.preventDefault() }),
                inputProps: (0, a.v)(U, {
                    checked: t.isSelected,
                    "aria-required": (b && "aria" === _) || void 0,
                    required: b && "native" === _,
                    "aria-invalid": R || "invalid" === e.validationState || void 0,
                    "aria-errormessage": e["aria-errormessage"],
                    "aria-controls": e["aria-controls"],
                    "aria-readonly": p || void 0,
                    "aria-describedby": [$.id, W.id, x].filter(Boolean).join(" ") || void 0,
                    onChange: (e) => {
                        (e.stopPropagation(), t.setSelected((0, i.wt)(e).checked));
                    },
                    disabled: h,
                    ...(null == m ? {} : { value: m }),
                    name: g,
                    form: y,
                    type: "checkbox",
                    ...B,
                }),
                descriptionProps: $,
                errorMessageProps: W,
                isSelected: t.isSelected,
                isPressed: L || N,
                isDisabled: h,
                isReadOnly: p,
                isInvalid: R || "invalid" === e.validationState,
                validationErrors: O,
                validationDetails: I,
            };
        },
    },
);
