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
    p = r(363948),
    h = r(594946),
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
                    inputRef: w,
                    orientation: _ = t.orientation,
                    name: E,
                    form: C,
                } = e,
                x = e.isDisabled || t.isDisabled,
                T = "vertical" === _,
                { direction: S } = (0, f.Y)(),
                { addGlobalListener: P, removeGlobalListener: M } = (0, u.A)(),
                k = a.S.get(t),
                { labelProps: A, fieldProps: R } = (0, d.M)({
                    ...e,
                    id: (0, a.h)(t, r),
                    "aria-labelledby": `${k.id} ${e["aria-labelledby"] ?? ""}`.trim(),
                }),
                O = t.values[r],
                I = (0, m.useCallback)(() => {
                    w.current && (0, n.e)(w.current);
                }, [w]),
                D = t.focusedThumb === r;
            (0, m.useEffect)(() => {
                D && I();
            }, [D, I]);
            let N = "rtl" === S,
                L = (0, m.useRef)(null),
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
                { moveProps: B } = (0, p.f)({
                    onMoveStart() {
                        ((L.current = null), t.setThumbDragging(r, !0));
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
                        let { width: p, height: m } = b.current.getBoundingClientRect(),
                            g = T ? m : p;
                        if ((null == L.current && (L.current = s(r) * g), "keyboard" === a))
                            (n > 0 && N) || (n < 0 && !N) || i > 0 ? u(r, o ? f : d) : c(r, o ? f : d);
                        else {
                            let e = T ? i : n;
                            ((T || N) && (e = -e), (L.current += e), l(r, (0, h.qE)(L.current / g, 0, 1)));
                        }
                    },
                    onMoveEnd() {
                        t.setThumbDragging(r, !1);
                    },
                });
            t.setThumbEditable(r, !x);
            let { focusableProps: $ } = (0, s.Wc)(
                    (0, o.v)(e, { onFocus: () => t.setFocusedThumb(r), onBlur: () => t.setFocusedThumb(void 0) }),
                    w,
                ),
                U = (0, m.useRef)(void 0),
                W = (e) => {
                    (I(),
                        (U.current = e),
                        t.setThumbDragging(r, !0),
                        P(window, "mouseup", V, !1),
                        P(window, "touchend", V, !1),
                        P(window, "pointerup", V, !1));
                },
                V = (e) => {
                    (e.pointerId ?? e.changedTouches?.[0].identifier) === U.current &&
                        (I(),
                        t.setThumbDragging(r, !1),
                        M(window, "mouseup", V, !1),
                        M(window, "touchend", V, !1),
                        M(window, "pointerup", V, !1));
                },
                H = t.getThumbPercent(r);
            (T || "rtl" === S) && (H = 1 - H);
            let z = x
                ? {}
                : (0, o.v)(j, B, {
                      onMouseDown: (e) => {
                          0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || W();
                      },
                      onPointerDown: (e) => {
                          0 !== e.button || e.altKey || e.ctrlKey || e.metaKey || W(e.pointerId);
                      },
                      onTouchStart: (e) => {
                          W(e.changedTouches[0].identifier);
                      },
                  });
            return (
                (0, l.F)(w, t.defaultValues[r], (e) => {
                    t.setThumbValue(r, e);
                }),
                {
                    inputProps: (0, o.v)($, R, {
                        type: "range",
                        tabIndex: x ? void 0 : 0,
                        min: t.getThumbMinValue(r),
                        max: t.getThumbMaxValue(r),
                        step: t.step,
                        value: O,
                        name: E,
                        form: C,
                        disabled: x,
                        "aria-orientation": _,
                        "aria-valuetext": t.getThumbValueLabel(r),
                        "aria-required": g || void 0,
                        "aria-invalid": v || "invalid" === y || void 0,
                        "aria-errormessage": e["aria-errormessage"],
                        "aria-describedby": [k["aria-describedby"], e["aria-describedby"]].filter(Boolean).join(" "),
                        "aria-details": [k["aria-details"], e["aria-details"]].filter(Boolean).join(" "),
                        onChange: (e) => {
                            t.setThumbValue(r, parseFloat((0, i.wt)(e).value));
                        },
                    }),
                    thumbProps: {
                        ...z,
                        style: {
                            position: "absolute",
                            [T ? "top" : "left"]: `${100 * H}%`,
                            transform: "translate(-50%, -50%)",
                            touchAction: "none",
                        },
                    },
                    labelProps: A,
                    isDragging: t.isThumbDragging(r),
                    isDisabled: x,
                    isFocused: D,
                }
            );
        },
    },
);
