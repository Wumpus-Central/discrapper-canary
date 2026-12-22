var n = r(594946),
    i = r(500243),
    a = r(582128);
function o(e, t, r) {
    return e[t] === r ? e : [...e.slice(0, t), r, ...e.slice(t + 1)];
}
function s(e) {
    if (null != e) return Array.isArray(e) ? e : [e];
}
function l(e, t, r) {
    return (n) => {
        "number" == typeof e || "number" == typeof t ? r?.(n[0]) : r?.(n);
    };
}
r.d(
    t,
    {},
    {
        S: function (e) {
            let {
                    isDisabled: t = !1,
                    minValue: r = 0,
                    maxValue: u = 100,
                    numberFormatter: c,
                    step: d = 1,
                    orientation: f = "horizontal",
                } = e,
                p = (0, a.useMemo)(() => {
                    let e = (u - r) / 10;
                    return Math.max((e = (0, n.BU)(e, 0, e + d, d)), d);
                }, [d, u, r]),
                h = (0, a.useCallback)(
                    (e) =>
                        e?.map((t, i) => {
                            let a = 0 === i ? r : e[i - 1],
                                o = i === e.length - 1 ? u : e[i + 1];
                            return (0, n.BU)(t, a, o, d);
                        }),
                    [r, u, d],
                ),
                m = (0, a.useMemo)(() => h(s(e.value)), [e.value, h]),
                g = (0, a.useMemo)(() => h(s(e.defaultValue) ?? [r]), [e.defaultValue, r, h]),
                y = l(e.value, e.defaultValue, e.onChange),
                v = l(e.value, e.defaultValue, e.onChangeEnd),
                [b, _] = (0, i.P)(m, g, y),
                [w] = (0, a.useState)(b),
                [E, x] = (0, a.useState)(Array(b.length).fill(!1)),
                T = (0, a.useRef)(Array(b.length).fill(!0)),
                [C, S] = (0, a.useState)(void 0),
                P = (0, a.useRef)(b),
                k = (0, a.useRef)(E);
            function M(e) {
                return (e - r) / (u - r);
            }
            function A(e) {
                return 0 === e ? r : b[e - 1];
            }
            function R(e) {
                return e === b.length - 1 ? u : b[e + 1];
            }
            function I(e) {
                return T.current[e];
            }
            function O(e, r) {
                if (t || !I(e)) return;
                let i = A(e),
                    a = R(e);
                r = (0, n.BU)(r, i, a, d);
                let s = o(P.current, e, r);
                ((P.current = s), _(s));
            }
            let D = (0, a.useRef)(null);
            function L() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : b;
                switch (("number" == typeof e && (e = [e]), e.length)) {
                    case 0:
                        return "";
                    case 1:
                        return c.format(e[0]);
                    case 2:
                        return c.formatRange(e[0], e[1]);
                    default: {
                        let t = e.map((e) => c.format(e)),
                            r = D.current;
                        return (
                            (r && r.resolvedOptions().locale === c.resolvedOptions().locale) ||
                                (r = D.current = new Intl.ListFormat(c.resolvedOptions().locale, { type: "unit" })),
                            r.format(t)
                        );
                    }
                }
            }
            function N(e) {
                let t = e * (u - r) + r;
                return (0, n.qE)(Math.round((t - r) / d) * d + r, r, u);
            }
            return {
                values: b,
                defaultValues: void 0 !== e.defaultValue ? g : w,
                getThumbValue: (e) => b[e],
                setThumbValue: O,
                setThumbPercent: function (e, t) {
                    O(e, N(t));
                },
                isThumbDragging: (e) => E[e],
                setThumbDragging: function (e, r) {
                    var n;
                    if (t || !I(e)) return;
                    r && (P.current = b);
                    let i = k.current[e];
                    ((k.current = o(k.current, e, r)),
                        (n = k.current),
                        (k.current = n),
                        x(n),
                        v && i && !k.current.some(Boolean) && v(P.current));
                },
                focusedThumb: C,
                setFocusedThumb: S,
                getThumbPercent: (e) => M(b[e]),
                getValuePercent: M,
                getThumbValueLabel: (e) => L(b[e]),
                getFormattedValue: L,
                getThumbMinValue: A,
                getThumbMaxValue: R,
                getPercentValue: N,
                isThumbEditable: I,
                setThumbEditable: function (e, t) {
                    T.current[e] = t;
                },
                incrementThumb: function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                        i = Math.max(t, d);
                    O(e, (0, n.BU)(b[e] + i, r, u, d));
                },
                decrementThumb: function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                        i = Math.max(t, d);
                    O(e, (0, n.BU)(b[e] - i, r, u, d));
                },
                step: d,
                pageSize: p,
                orientation: f,
                isDisabled: t,
            };
        },
    },
);
