var n = r(582128);
let i = {
        badInput: !1,
        customError: !1,
        patternMismatch: !1,
        rangeOverflow: !1,
        rangeUnderflow: !1,
        stepMismatch: !1,
        tooLong: !1,
        tooShort: !1,
        typeMismatch: !1,
        valueMissing: !1,
        valid: !0,
    },
    a = { ...i, customError: !0, valid: !1 },
    o = { isInvalid: !1, validationDetails: i, validationErrors: [] },
    s = (0, n.createContext)({}),
    l = "__reactAriaFormValidationState";
function u(e) {
    return e ? (Array.isArray(e) ? e : [e]) : [];
}
function c(e) {
    return e.length ? { isInvalid: !0, validationErrors: e, validationDetails: a } : null;
}
function d(e, t) {
    return (
        e === t ||
        (!!e &&
            !!t &&
            e.isInvalid === t.isInvalid &&
            e.validationErrors.length === t.validationErrors.length &&
            e.validationErrors.every((e, r) => e === t.validationErrors[r]) &&
            Object.entries(e.validationDetails).every((e) => {
                let [r, n] = e;
                return t.validationDetails[r] === n;
            }))
    );
}
r.d(
    t,
    {},
    {
        KZ: function (e) {
            if (e[l]) {
                let {
                    realtimeValidation: t,
                    displayValidation: r,
                    updateValidation: n,
                    resetValidation: i,
                    commitValidation: a,
                } = e[l];
                return {
                    realtimeValidation: t,
                    displayValidation: r,
                    updateValidation: n,
                    resetValidation: i,
                    commitValidation: a,
                };
            }
            return (function (e) {
                let {
                    isInvalid: t,
                    validationState: r,
                    name: i,
                    value: l,
                    builtinValidation: f,
                    validate: h,
                    validationBehavior: p = "aria",
                } = e;
                r && (t ||= "invalid" === r);
                let m = void 0 !== t ? { isInvalid: t, validationErrors: [], validationDetails: a } : null,
                    g = (0, n.useMemo)(
                        () =>
                            h && null != l
                                ? c(
                                      (function (e, t) {
                                          if ("function" == typeof e) {
                                              let r = e(t);
                                              if (r && "boolean" != typeof r) return u(r);
                                          }
                                          return [];
                                      })(h, l),
                                  )
                                : null,
                        [h, l],
                    );
                f?.validationDetails.valid && (f = void 0);
                let y = (0, n.useContext)(s),
                    v = (0, n.useMemo)(
                        () => (i ? (Array.isArray(i) ? i.flatMap((e) => u(y[e])) : u(y[i])) : []),
                        [y, i],
                    ),
                    [b, _] = (0, n.useState)(y),
                    [w, E] = (0, n.useState)(!1);
                y !== b && (_(y), E(!1));
                let x = (0, n.useMemo)(() => c(w ? [] : v), [w, v]),
                    T = (0, n.useRef)(o),
                    [C, P] = (0, n.useState)(o),
                    S = (0, n.useRef)(o),
                    [k, A] = (0, n.useState)(!1);
                return (
                    (0, n.useEffect)(() => {
                        if (!k) return;
                        A(!1);
                        let e = g || f || T.current;
                        d(e, S.current) || ((S.current = e), P(e));
                    }),
                    {
                        realtimeValidation: m || x || g || f || o,
                        displayValidation: "native" === p ? m || x || C : m || x || g || f || C,
                        updateValidation(e) {
                            "aria" !== p || d(C, e) ? (T.current = e) : P(e);
                        },
                        resetValidation() {
                            (d(o, S.current) || ((S.current = o), P(o)), "native" === p && A(!1), E(!0));
                        },
                        commitValidation() {
                            ("native" === p && A(!0), E(!0));
                        },
                    }
                );
            })(e);
        },
        Lf: l,
        YD: o,
        cX: function () {
            for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
            let n = new Set(),
                a = !1,
                o = { ...i };
            for (let e of t) {
                for (let t of e.validationErrors) n.add(t);
                for (let t in ((a ||= e.isInvalid), o)) o[t] ||= e.validationDetails[t];
            }
            return ((o.valid = !a), { isInvalid: a, validationErrors: [...n], validationDetails: o });
        },
        oE: i,
    },
);
