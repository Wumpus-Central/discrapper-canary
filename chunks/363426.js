r.d(t, { Sc: () => A, BP: () => C, t7: () => T, $Q: () => M });
var n = r(980807),
    i = r(592026),
    a = r(582510),
    o = r(24322),
    s = r(301153);
let l = new WeakMap();
var u = r(892730),
    c = r(652664),
    d = r(795094),
    f = r(371716),
    p = r(144276),
    h = r(582128);
function m(e, t, r) {
    let {
            labelProps: n,
            inputProps: i,
            descriptionProps: a,
            errorMessageProps: o,
            isSelected: s,
            isPressed: l,
            isDisabled: u,
            isReadOnly: d,
            isInvalid: f,
            validationErrors: m,
            validationDetails: g,
        } = (0, p.e)(e, t, r),
        { isIndeterminate: y } = e;
    return (
        (0, h.useEffect)(() => {
            r.current && (r.current.indeterminate = !!y);
        }),
        {
            labelProps: (0, c.v)(
                n,
                (0, h.useMemo)(() => ({ onMouseDown: (e) => e.preventDefault() }), []),
            ),
            inputProps: i,
            descriptionProps: a,
            errorMessageProps: o,
            isSelected: s,
            isPressed: l,
            isDisabled: u,
            isReadOnly: d,
            isInvalid: f,
            validationErrors: m,
            validationDetails: g,
        }
    );
}
var g = r(997401),
    y = r(461062),
    v = r(500243),
    b = r(161596),
    w = r(736570),
    _ = r(599291),
    E = r(808529),
    x = r(77692);
let C = (0, h.createContext)(null),
    T = (0, h.createContext)(null),
    S = (0, h.createContext)(null),
    P = (0, h.createContext)(null),
    M = (0, h.forwardRef)(function (e, t) {
        [e, t] = (0, n.JT)(e, t, S);
        let { validationBehavior: r } = (0, n.CC)(a.c) || {},
            p = e.validationBehavior ?? r ?? "native",
            m = (function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    [t, r] = (0, v.P)(e.value, e.defaultValue || [], e.onChange),
                    [n] = (0, h.useState)(t),
                    i = !!e.isRequired && 0 === t.length,
                    a = (0, h.useRef)(new Map()),
                    o = (0, g.KZ)({ ...e, value: t }),
                    s = o.displayValidation.isInvalid;
                return {
                    ...o,
                    value: t,
                    defaultValue: e.defaultValue ?? n,
                    setValue(t) {
                        e.isReadOnly || e.isDisabled || r(t);
                    },
                    isDisabled: e.isDisabled || !1,
                    isReadOnly: e.isReadOnly || !1,
                    isSelected: (e) => t.includes(e),
                    addValue(t) {
                        e.isReadOnly || e.isDisabled || r((e) => (e.includes(t) ? e : e.concat(t)));
                    },
                    removeValue(n) {
                        e.isReadOnly || e.isDisabled || (t.includes(n) && r(t.filter((e) => e !== n)));
                    },
                    toggleValue(n) {
                        e.isReadOnly || e.isDisabled || (t.includes(n) ? r(t.filter((e) => e !== n)) : r(t.concat(n)));
                    },
                    setInvalid(e, t) {
                        let r = new Map(a.current);
                        (t.isInvalid ? r.set(e, t) : r.delete(e),
                            (a.current = r),
                            o.updateValidation((0, g.cX)(...r.values())));
                    },
                    validationState: e.validationState ?? (s ? "invalid" : null),
                    isInvalid: s,
                    isRequired: i,
                };
            })({ ...e, validationBehavior: p }),
            [y, b] = (0, n._E)(!e["aria-label"] && !e["aria-labelledby"]),
            {
                groupProps: w,
                labelProps: _,
                descriptionProps: E,
                errorMessageProps: x,
                ...C
            } = (function (e, t) {
                let { isDisabled: r, name: n, form: i, validationBehavior: a = "aria" } = e,
                    { isInvalid: o, validationErrors: s, validationDetails: p } = t.displayValidation,
                    {
                        labelProps: h,
                        fieldProps: m,
                        descriptionProps: g,
                        errorMessageProps: y,
                    } = (0, d.M)({ ...e, labelElementType: "span", isInvalid: o, errorMessage: e.errorMessage || s });
                l.set(t, { name: n, form: i, descriptionId: g.id, errorMessageId: y.id, validationBehavior: a });
                let v = (0, u.$)(e, { labelable: !0 }),
                    { focusWithinProps: b } = (0, f.R)({
                        onBlurWithin: e.onBlur,
                        onFocusWithin: e.onFocus,
                        onFocusWithinChange: e.onFocusChange,
                    });
                return {
                    groupProps: (0, c.v)(v, { role: "group", "aria-disabled": r || void 0, ...m, ...b }),
                    labelProps: h,
                    descriptionProps: g,
                    errorMessageProps: y,
                    isInvalid: o,
                    validationErrors: s,
                    validationDetails: p,
                };
            })({ ...e, label: b, validationBehavior: p }, m),
            T = (0, n.Sl)({
                ...e,
                values: {
                    isDisabled: m.isDisabled,
                    isReadOnly: m.isReadOnly,
                    isRequired: e.isRequired || !1,
                    isInvalid: m.isInvalid,
                    state: m,
                },
                defaultClassName: "react-aria-CheckboxGroup",
            }),
            M = (0, u.$)(e, { global: !0 });
        return h.createElement(
            n.tT.div,
            {
                ...(0, c.v)(M, T, w),
                ref: t,
                slot: e.slot || void 0,
                "data-readonly": m.isReadOnly || void 0,
                "data-required": e.isRequired || void 0,
                "data-invalid": m.isInvalid || void 0,
                "data-disabled": e.isDisabled || void 0,
            },
            h.createElement(
                n.Kq,
                {
                    values: [
                        [P, m],
                        [o.I, { ..._, ref: y, elementType: "span" }],
                        [s.h, { slots: { description: E, errorMessage: x } }],
                        [i.C, C],
                    ],
                },
                T.children,
            ),
        );
    }),
    k = (0, h.createContext)(null),
    A = (0, h.forwardRef)(function (e, t) {
        let { inputRef: r = null, ...i } = e;
        [e, t] = (0, n.JT)(i, t, C);
        let [o, s] = (function (e, t) {
            let { validationBehavior: r } = (0, n.CC)(a.c) || {},
                i = e.validationBehavior ?? r ?? "native",
                o = (0, h.useContext)(P),
                s = (0, E.U)(
                    (0, h.useMemo)(() => (0, b.P)(t, void 0 !== e.inputRef ? e.inputRef : null), [t, e.inputRef]),
                ),
                u = {
                    ...(0, n.SK)(e),
                    children: "function" == typeof e.children || e.children,
                    value: e.value,
                    validationBehavior: i,
                };
            return [
                o
                    ? (function (e, t, r) {
                          let n = (0, y.H)({
                                  isReadOnly: e.isReadOnly || t.isReadOnly,
                                  isSelected: t.isSelected(e.value),
                                  defaultSelected: t.defaultValue.includes(e.value),
                                  onChange(r) {
                                      (r ? t.addValue(e.value) : t.removeValue(e.value), e.onChange && e.onChange(r));
                                  },
                              }),
                              {
                                  name: i,
                                  form: a,
                                  descriptionId: o,
                                  errorMessageId: s,
                                  validationBehavior: u,
                              } = l.get(t);
                          u = e.validationBehavior ?? u;
                          let { realtimeValidation: c } = (0, g.KZ)({
                                  ...e,
                                  value: n.isSelected,
                                  name: void 0,
                                  validationBehavior: "aria",
                              }),
                              d = (0, h.useRef)(g.YD),
                              f = () => {
                                  t.setInvalid(e.value, c.isInvalid ? c : d.current);
                              };
                          (0, h.useEffect)(f);
                          let p = t.realtimeValidation.isInvalid ? t.realtimeValidation : c,
                              v = "native" === u ? t.displayValidation : p,
                              b = m(
                                  {
                                      ...e,
                                      isReadOnly: e.isReadOnly || t.isReadOnly,
                                      isDisabled: e.isDisabled || t.isDisabled,
                                      name: e.name || i,
                                      form: e.form || a,
                                      isRequired: e.isRequired ?? t.isRequired,
                                      validationBehavior: u,
                                      [g.Lf]: {
                                          realtimeValidation: p,
                                          displayValidation: v,
                                          resetValidation: t.resetValidation,
                                          commitValidation: t.commitValidation,
                                          updateValidation(e) {
                                              ((d.current = e), f());
                                          },
                                      },
                                  },
                                  n,
                                  r,
                              );
                          return {
                              ...b,
                              inputProps: {
                                  ...b.inputProps,
                                  "aria-describedby":
                                      [b.inputProps["aria-describedby"], t.isInvalid ? s : null, o]
                                          .filter(Boolean)
                                          .join(" ") || void 0,
                              },
                          };
                      })(u, o, s)
                    : m(u, (0, y.H)(e), s),
                s,
            ];
        })(e, r);
        return h.createElement(
            k.Provider,
            {
                value: {
                    ...o,
                    inputRef: s,
                    defaultClassName: "react-aria-Checkbox",
                    isIndeterminate: e.isIndeterminate,
                    isRequired: e.isRequired,
                },
            },
            h.createElement(R, { ...e, ref: t }),
        );
    }),
    R = (0, h.forwardRef)(function (e, t) {
        let {
                labelProps: r,
                inputProps: i,
                isSelected: a,
                isDisabled: o,
                isReadOnly: s,
                isPressed: l,
                isInvalid: d,
                inputRef: f,
                defaultClassName: p,
                isIndeterminate: m,
                isRequired: g,
            } = (0, h.useContext)(k),
            { isFocused: y, isFocusVisible: v, focusProps: b } = (0, w.o)(),
            E = o || s,
            { hoverProps: C, isHovered: T } = (0, _.M)({ ...e, isDisabled: E }),
            S = (0, n.Sl)({
                ...e,
                defaultClassName: p,
                values: {
                    isSelected: a,
                    isIndeterminate: m || !1,
                    isPressed: l,
                    isHovered: T,
                    isFocused: y,
                    isFocusVisible: v,
                    isDisabled: o,
                    isReadOnly: s,
                    isInvalid: d,
                    isRequired: g || !1,
                },
            }),
            P = (0, u.$)(e, { global: !0 });
        return (
            delete P.id,
            delete P.onClick,
            h.createElement(
                n.tT.label,
                {
                    ...(0, c.v)(P, r, C, S),
                    ref: t,
                    slot: e.slot || void 0,
                    "data-selected": a || void 0,
                    "data-indeterminate": m || void 0,
                    "data-pressed": l || void 0,
                    "data-hovered": T || void 0,
                    "data-focused": y || void 0,
                    "data-focus-visible": v || void 0,
                    "data-disabled": o || void 0,
                    "data-readonly": s || void 0,
                    "data-invalid": d || void 0,
                    "data-required": g || void 0,
                },
                h.createElement(x.s, { elementType: "span" }, h.createElement("input", { ...(0, c.v)(i, b), ref: f })),
                S.children,
            )
        );
    });
