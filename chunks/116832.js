var n = r(862615),
    i = r(518206),
    a = r(291513),
    o = r(652664),
    s = r(994965),
    l = r(470194),
    u = r(867085),
    c = r(376541),
    d = r(514912),
    f = r(677654),
    h = r(363948),
    p = r(594946),
    m = r(582128);
r.d(
    t,
    {},
    {
        x: function (e, t) {
            let {
                    index: r = 0,
                    isRequired: g,
                    validationState: y,
                    isInvalid: v,
                    trackRef: b,
                    inputRef: _,
                    orientation: w = t.orientation,
                    name: E,
                    form: x,
                } = e,
                T = e.isDisabled || t.isDisabled,
                C = "vertical" === w,
                { direction: P } = (0, f.Y)(),
                { addGlobalListener: S, removeGlobalListener: k } = (0, u.A)(),
                A = a.S.get(t),
                { labelProps: M, fieldProps: R } = (0, d.M)({
                    ...e,
                    id: (0, a.h)(t, r),
                    "aria-labelledby": `${A.id} ${e["aria-labelledby"] ?? ""}`.trim(),
                }),
                O = t.values[r],
                I = (0, m.useCallback)(() => {
                    _.current && (0, n.e)(_.current);
                }, [_]),
                D = t.focusedThumb === r;
            (0, m.useEffect)(() => {
                D && I();
            }, [D, I]);
            let L = "rtl" === P,
                N = (0, m.useRef)(null),
                F = (e) => {
                    (t.setThumbDragging(r, !0), e(), t.setThumbDragging(r, !1));
                },
                { keyboardProps: j } = (0, c.d)({
                    shortcuts: {
                        PageUp: () =>
                            F(() => {
                                t.incrementThumb(r, t.pageSize);
                            }),
                        PageDown: () =>
                            F(() => {
                                t.decrementThumb(r, t.pageSize);
                            }),
                        Home: () =>
                            F(() => {
                                t.setThumbValue(r, t.getThumbMinValue(r));
                            }),
                        End: () =>
                            F(() => {
                                t.setThumbValue(r, t.getThumbMaxValue(r));
                            }),
                    },
                    allowRepeats: !0,
                }),
                { moveProps: V } = (0, h.f)({
                    onMoveStart() {
                        ((N.current = null), t.setThumbDragging(r, !0));
                    },
                    onMove(e) {
                        let { deltaX: n, deltaY: i, pointerType: a, shiftKey: o } = e,
                            {
                                getThumbPercent: s,
                                setThumbPercent: l,
                                decrementThumb: u,
                                incrementThumb: c,
                                step: d,
                                pageSize: f,
                            } = t;
                        if (!b.current) return;
                        let { width: h, height: m } = b.current.getBoundingClientRect(),
                            g = C ? m : h;
                        if ((null == N.current && (N.current = s(r) * g), "keyboard" === a))
                            (n > 0 && L) || (n < 0 && !L) || i > 0 ? u(r, o ? f : d) : c(r, o ? f : d);
                        else {
                            let e = C ? i : n;
                            ((C || L) && (e = -e), (N.current += e), l(r, (0, p.qE)(N.current / g, 0, 1)));
                        }
                    },
                    onMoveEnd() {
                        t.setThumbDragging(r, !1);
                    },
                });
            t.setThumbEditable(r, !T);
            let { focusableProps: B } = (0, s.Wc)(
                    (0, o.v)(e, { onFocus: () => t.setFocusedThumb(r), onBlur: () => t.setFocusedThumb(void 0) }),
                    _,
                ),
                U = (0, m.useRef)(void 0),
                $ = (e) => {
                    (I(),
                        (U.current = e),
                        t.setThumbDragging(r, !0),
                        S(window, "mouseup", W, !1),
                        S(window, "touchend", W, !1),
                        S(window, "pointerup", W, !1));
                },
                W = (e) => {
                    (e.pointerId ?? e.changedTouches?.[0].identifier) === U.current &&
                        (I(),
                        t.setThumbDragging(r, !1),
                        k(window, "mouseup", W, !1),
                        k(window, "touchend", W, !1),
                        k(window, "pointerup", W, !1));
                },
                H = t.getThumbPercent(r);
            (C || "rtl" === P) && (H = 1 - H);
            let z = T
                ? {}
                : (0, o.v)(j, V, {
                      onMouseDown: (e) => {
                          0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || $();
                      },
                      onPointerDown: (e) => {
                          0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || $(e.pointerId);
                      },
                      onTouchStart: (e) => {
                          $(e.changedTouches[0].identifier);
                      },
                  });
            return (
                (0, l.F)(_, t.defaultValues[r], (e) => {
                    t.setThumbValue(r, e);
                }),
                {
                    inputProps: (0, o.v)(B, R, {
                        type: "range",
                        tabIndex: T ? void 0 : 0,
                        min: t.getThumbMinValue(r),
                        max: t.getThumbMaxValue(r),
                        step: t.step,
                        value: O,
                        name: E,
                        form: x,
                        disabled: T,
                        "aria-orientation": w,
                        "aria-valuetext": t.getThumbValueLabel(r),
                        "aria-required": g || void 0,
                        "aria-invalid": v || "invalid" === y || void 0,
                        "aria-errormessage": e["aria-errormessage"],
                        "aria-describedby": [A["aria-describedby"], e["aria-describedby"]].filter(Boolean).join(" "),
                        "aria-details": [A["aria-details"], e["aria-details"]].filter(Boolean).join(" "),
                        onChange: (e) => {
                            t.setThumbValue(r, parseFloat((0, i.wt)(e).value));
                        },
                    }),
                    thumbProps: {
                        ...z,
                        style: {
                            position: "absolute",
                            [C ? "top" : "left"]: `${100 * H}%`,
                            transform: "translate(-50%, -50%)",
                            touchAction: "none",
                        },
                    },
                    labelProps: M,
                    isDragging: t.isThumbDragging(r),
                    isDisabled: T,
                    isFocused: D,
                }
            );
        },
    },
);
