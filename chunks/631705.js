var n = r(518206),
    i = r(478793),
    a = r(829904),
    o = r(811390),
    s = r(582128);
r.d(
    t,
    {},
    {
        X: function (e, t, r) {
            let { validationBehavior: l, focus: u } = e;
            (0, o.N)(() => {
                if ("native" === l && r?.current && "setCustomValidity" in r.current && !r.current.disabled) {
                    var e;
                    let n,
                        i = t.realtimeValidation.isInvalid
                            ? t.realtimeValidation.validationErrors.join(" ") || "Invalid value."
                            : "";
                    (r.current.setCustomValidity(i),
                        r.current.hasAttribute("title") || (r.current.title = ""),
                        t.realtimeValidation.isInvalid ||
                            t.updateValidation({
                                isInvalid: !(e = r.current).validity.valid,
                                validationDetails: {
                                    badInput: (n = e.validity).badInput,
                                    customError: n.customError,
                                    patternMismatch: n.patternMismatch,
                                    rangeOverflow: n.rangeOverflow,
                                    rangeUnderflow: n.rangeUnderflow,
                                    stepMismatch: n.stepMismatch,
                                    tooLong: n.tooLong,
                                    tooShort: n.tooShort,
                                    typeMismatch: n.typeMismatch,
                                    valueMissing: n.valueMissing,
                                    valid: n.valid,
                                },
                                validationErrors: e.validationMessage ? [e.validationMessage] : [],
                            }));
                }
            });
            let c = (0, s.useRef)(!1),
                d = (0, a.J)(() => {
                    c.current || t.resetValidation();
                }),
                f = (0, a.J)((e) => {
                    t.displayValidation.isInvalid || t.commitValidation();
                    let n = r?.current?.form;
                    (!e.defaultPrevented &&
                        r &&
                        n &&
                        (function (e) {
                            for (let t = 0; t < e.elements.length; t++) {
                                let r = e.elements[t];
                                if (r.validity?.valid === !1) return r;
                            }
                            return null;
                        })(n) === r.current &&
                        (u ? u() : r.current?.focus(), (0, i.Cl)("keyboard")),
                        e.preventDefault());
                }),
                h = (0, a.J)(() => {
                    t.commitValidation();
                });
            (0, s.useEffect)(() => {
                let e = r?.current;
                if (!e) return;
                let t = e.form,
                    i = t?.reset;
                return (
                    t &&
                        (t.reset = () => {
                            ((c.current =
                                !window.event ||
                                ("message" === window.event.type && (0, n.wt)(window.event) instanceof MessagePort)),
                                i?.call(t),
                                (c.current = !1));
                        }),
                    e.addEventListener("invalid", f),
                    e.addEventListener("change", h),
                    t?.addEventListener("reset", d),
                    () => {
                        (e.removeEventListener("invalid", f),
                            e.removeEventListener("change", h),
                            t?.removeEventListener("reset", d),
                            t && (t.reset = i));
                    }
                );
            }, [r, l]);
        },
    },
);
