var n = a(477900),
    t = a(582128),
    i = a(503698),
    s = a.n(i),
    r = a(461771),
    o = a(116903),
    u = a(837381),
    d = a(602034),
    c = a(172218),
    b = a(452027),
    p = a(900797),
    h = a(847374),
    f = a(862301),
    m = a(939249),
    g = a(834730),
    v = a(789645),
    x = a(315710),
    S = a(516521),
    C = a(628284),
    j = a(691885),
    y = a(863610),
    w = a(265872),
    k = a(765671),
    N = a(194498),
    I = a(146587),
    O = a(980148);
function E(e) {
    return e?.label;
}
function L(e) {
    return e.map((e) => E(e)).join(", ");
}
function D(e) {
    let {
            options: l,
            placeholder: a = I.intl.string(I.t.XqMe3N),
            className: i,
            isDisabled: r = !1,
            maxVisibleItems: o = 7,
            autoFocus: u = !1,
            popoutWidth: d,
            clearable: x = !1,
            size: S = "md",
            variant: C = "filled",
            onClose: j,
            onOpen: N,
            renderOptionLabel: D = E,
            renderOptionValue: R = L,
            popoutClassName: z,
            popoutPosition: M = "bottom",
            popoutLayerContext: V,
            optionClassName: q,
            closeOnSelect: F,
            select: K,
            isSelected: A,
            serialize: T,
            clear: W,
            hideIcon: $ = !1,
            isProcessing: B = !1,
            "aria-label": G,
            "aria-labelledby": U,
            label: _,
            description: H,
            helperText: X,
            errorMessage: Y,
            successMessage: Z,
            layout: J = "vertical",
        } = e,
        [Q, ee] = t.useState(!1),
        { ref: el, width: ea, height: en } = (0, k.Ay)(),
        et = t.useId();
    t.useLayoutEffect(() => {
        r && ee(!1);
    }, [r]);
    let ei = t.useCallback(
            (e) => {
                Q === e || r || (ee(e), e ? N?.() : j?.());
            },
            [r, j, N, Q],
        ),
        es = t.useCallback(
            (e) => {
                Q && !e && ei(!1);
            },
            [ei, Q],
        ),
        er = (0, c.K)(es),
        eo = t.useCallback(
            (e) => {
                (K(e), F && el.current?.focus());
            },
            [K, F, el],
        ),
        eu = t.useCallback(
            (e) => {
                (e.stopPropagation(), W?.());
            },
            [W],
        ),
        ed = l.filter((e) => A(e.value));
    return (
        t.useLayoutEffect(() => {
            u && el.current?.focus();
        }, [u, el]),
        (0, n.jsx)(b.D, {
            label: _,
            description: H,
            helperText: X,
            errorMessage: Y,
            successMessage: Z,
            layout: J,
            children: (e) =>
                (0, n.jsx)(w.Y, {
                    targetElementRef: el,
                    spacing: 0,
                    animation: w.Y.Animation.NONE,
                    shouldShow: Q,
                    onRequestOpen: () => {
                        ei(!0);
                    },
                    onRequestClose: () => {
                        ei(!1);
                    },
                    renderPopout: (a) => {
                        let { closePopout: t, position: i, updatePosition: s } = a;
                        return (0, n.jsx)(P, {
                            className: z,
                            closeOnSelect: F,
                            maxVisibleItems: o,
                            width: "auto" === d ? void 0 : (d ?? ea),
                            isSelected: A,
                            closePopout: t,
                            buttonHeight: en ?? 0,
                            buttonRef: el,
                            onSelect: eo,
                            options: l,
                            serialize: T,
                            renderOptionLabel: D,
                            optionClassName: q,
                            updatePosition: s,
                            popoutPosition: i,
                            labelId: e?.labelId,
                            triggerLabelledBy: U,
                            triggerLabel: G,
                        });
                    },
                    position: M,
                    layerContext: V,
                    children: (l, t) => {
                        let { onClick: o, onKeyDown: u, ...d } = l,
                            { isShown: c } = t,
                            b = c ? p.ChevronSmallUpIcon : h.ChevronSmallDownIcon,
                            j = null == G && e?.labelId != null ? [e.labelId, et].join(" ") : void 0;
                        return (0, n.jsxs)(f.F, {
                            as: m.D,
                            tag: "div",
                            role: "button",
                            id: e?.controlId,
                            "aria-describedby": e?.describedById,
                            "aria-errormessage": e?.errorMessageId,
                            "aria-invalid": e?.errorMessageId != null,
                            disabled: r,
                            "aria-busy": B,
                            "aria-disabled": r,
                            fullWidth: "horizontal" === J,
                            innerRef: (e) => {
                                ((el.current = e), (er.current = e));
                            },
                            onClick: r
                                ? void 0
                                : (e) => {
                                      (o(e), ei(!Q));
                                  },
                            onKeyDown: (e) => {
                                ("ArrowDown" === e.key
                                    ? ei(!0)
                                    : "Escape" === e.key && c && (e.stopPropagation(), ei(!1)),
                                    u(e));
                            },
                            ...d,
                            containerClassName: s()(O.kL, i),
                            "data-size": S,
                            "data-variant": C,
                            className: O.Lt,
                            "aria-haspopup": "listbox",
                            "aria-expanded": c,
                            "aria-label": G,
                            "aria-labelledby": U ?? j,
                            children: [
                                ed.length > 0
                                    ? (0, n.jsx)(g.E, {
                                          id: et,
                                          className: O.Uq,
                                          variant: "body-md/medium",
                                          children: R(ed),
                                      })
                                    : (0, n.jsx)("span", { id: et, className: O.qf, children: a }),
                                (0, n.jsx)("div", {
                                    className: O.Pt,
                                    children: B
                                        ? (0, n.jsx)(y.n, { dotRadius: 3.5, themed: !0 })
                                        : (0, n.jsxs)(n.Fragment, {
                                              children: [
                                                  x
                                                      ? (0, n.jsx)(m.D, {
                                                            role: "button",
                                                            "aria-disabled": r,
                                                            onClick: eu,
                                                            "aria-label": I.intl.string(I.t.VkKicb),
                                                            children: (0, n.jsx)(v.XSmallIcon, {
                                                                size: "xs",
                                                                color: "currentColor",
                                                                className: O.IU,
                                                            }),
                                                        })
                                                      : null,
                                                  $ ? null : (0, n.jsx)(b, { color: "currentColor", size: "sm" }),
                                              ],
                                          }),
                                }),
                            ],
                        });
                    },
                }),
        })
    );
}
function P(e) {
    let {
            className: l,
            onSelect: a,
            closePopout: i,
            closeOnSelect: c = !0,
            isSelected: b,
            options: p,
            width: h,
            maxVisibleItems: f,
            renderOptionLabel: m,
            serialize: g,
            optionClassName: v,
            buttonHeight: C,
            buttonRef: j,
            updatePosition: y,
            popoutPosition: w,
            labelId: k,
            triggerLabelledBy: I,
            triggerLabel: E,
        } = e,
        [L, D] = t.useState(0),
        P = t.useRef(null),
        z = t.useId().replace(/_/g, "-"),
        M = (0, o.Ay)({ id: z, async scrollToEnd() {}, async scrollToStart() {}, isEnabled: !0, wrap: !0 }),
        [V, q] = t.useState(null);
    t.useEffect(
        () =>
            (0, r.e)(z, (e) => {
                q(e);
            }),
        [z],
    );
    let F = t.useRef(null);
    ((0, x.tj)(F, { returnRef: j }),
        t.useLayoutEffect(() => {
            F.current?.focus();
        }, []),
        t.useEffect(() => {
            C > 0 && y();
        }, [C, y]),
        (0, N.A)(y),
        t.useLayoutEffect(() => {
            let e = P.current?.getBoundingClientRect()?.height;
            null != e && D(e);
        }, [f, p.length]),
        t.useEffect(() => {
            y();
        }, [y, L]));
    let K = t.useCallback(
            (e, l) => {
                (a(e), c && !l && i());
            },
            [i, a, c],
        ),
        A = t.useMemo(
            () =>
                p.map((e, l) =>
                    (0, n.jsx)(
                        R,
                        {
                            isSelected: b(e.value),
                            value: e.value,
                            label: m(e),
                            onSelect: K,
                            className: v,
                            isDisabled: e.disabled,
                            isFocused: null != V && g(e.value) === V,
                            preventCloseOnSelect: e.preventCloseOnSelect,
                            serialize: g,
                        },
                        e.key ?? l,
                    ),
                ),
            [V, K, b, v, p, m, g],
        ),
        T = t.useMemo(
            () =>
                p
                    .slice(0, f)
                    .map((e, l) =>
                        (0, n.jsx)(
                            R,
                            {
                                isSelected: b(e.value),
                                value: e.value,
                                label: m(e),
                                onSelect: K,
                                className: v,
                                isDisabled: e.disabled,
                                preventCloseOnSelect: e.preventCloseOnSelect,
                                serialize: g,
                                omitId: !0,
                            },
                            e.key ?? l,
                        ),
                    ),
            [K, b, f, v, p, m, g],
        ),
        W = p.length <= f ? S.zC : S.Ch;
    return (0, n.jsx)(u.hD, {
        navigator: M,
        children: (0, n.jsx)(u.PR, {
            children: (e) => {
                let { ref: a, onKeyDown: t, ...r } = e;
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsx)(W, {
                            className: s()(O.SW, l, { [O.O3]: "top" === w }),
                            style: { width: h, maxHeight: L },
                            ref: (e) => {
                                let l = e?.getScrollerNode() ?? null;
                                ((a.current = l), (F.current = l));
                            },
                            ...r,
                            onKeyDown: (e) => {
                                if ("Escape" === e.key) {
                                    (e.stopPropagation(), e.preventDefault(), i());
                                    return;
                                }
                                t(e);
                            },
                            "aria-activedescendant": null != V ? (0, d.t$)(z, V) : void 0,
                            "aria-labelledby": k ?? I,
                            "aria-label": null == k && null == I ? E : void 0,
                            role: "listbox",
                            children: A,
                        }),
                        (0, n.jsx)("div", { "aria-hidden": !0, ref: P, className: O.PG, children: T }),
                    ],
                });
            },
        }),
    });
}
function R(e) {
    let {
            className: l,
            value: a,
            label: t,
            onSelect: i,
            isSelected: r,
            isDisabled: o,
            preventCloseOnSelect: d,
            serialize: c,
            omitId: b = !1,
            isFocused: p = !1,
        } = e,
        h = (0, u.rm)(c(a));
    return (0, n.jsxs)(m.D, {
        focusProps: { enabled: !1 },
        className: s()(O.uK, l, { [O.IZ]: o, [O.in]: p }),
        onClick: () => !o && i(a, d),
        ...h,
        id: b ? void 0 : h["data-list-item-id"],
        "aria-selected": r,
        "aria-disabled": o,
        role: "option",
        children: [
            t,
            r &&
                (0, n.jsx)(C.CircleCheckIcon, {
                    size: "custom",
                    color: "currentColor",
                    secondaryColor: "white",
                    className: O.Dt,
                    width: 20,
                    height: 20,
                }),
        ],
    });
}
a.d(
    l,
    {},
    {
        $l: function (e, l) {
            return l.has(e) ? { newValues: new Set(), updated: !0 } : { newValues: new Set([e]), updated: !0 };
        },
        Ev: function (e) {
            let { value: l, onChange: a, onSelectInteraction: n, serialize: t = (e) => String(e) } = e;
            return {
                select: (e) => {
                    let { newValues: t, updated: i } = n(e, l);
                    i && a(t);
                },
                isSelected: (e) => l?.has(e) ?? !1,
                clear: () => a(new Set()),
                serialize: t,
            };
        },
        M8: function (e, l) {
            let a = new Set(l);
            return (a.has(e) ? a.delete(e) : a.add(e), { newValues: a, updated: !0 });
        },
        Pw: function (e) {
            let { renderLeading: l, renderTrailing: a, ...t } = e,
                {
                    id: i,
                    serialize: s,
                    options: r,
                    select: o,
                    autoFocus: u,
                    required: d,
                    isDisabled: c,
                    isProcessing: p,
                    clearable: h,
                    closeOnSelect: f,
                    maxVisibleItems: m,
                    placeholder: g,
                    "aria-label": v,
                    variant: x,
                    isSelected: S,
                    renderOptionLabel: C,
                } = t,
                { fieldProps: y } = (0, b.n)(t);
            if ("text-only" !== x && null == C) {
                let e = null == y.label && null != v;
                return (0, n.jsx)(j.l, {
                    id: i,
                    selectionMode: "single",
                    onSelectionChange: (e) => {
                        o(e);
                    },
                    value: r?.find((e) => S?.(e.value))?.value ?? void 0,
                    options: r,
                    formatOption: (e) => {
                        let { key: n, value: t, label: i, disabled: r } = e;
                        return {
                            id: n ?? s(t),
                            value: t,
                            label: i,
                            disabled: r,
                            leading: null != l ? l(e) : void 0,
                            trailing: null != a ? a(e) : void 0,
                        };
                    },
                    fullWidth: !0,
                    autoFocus: u,
                    required: d,
                    disabled: c,
                    loading: p,
                    clearable: h,
                    closeOnSelect: f,
                    maxOptionsVisible: m,
                    placeholder: g,
                    ...y,
                    label: e ? v : y.label,
                    hideLabel: !0 === y.hideLabel || e,
                });
            }
            return (0, n.jsx)(D, {
                ...t,
                renderOptionLabel:
                    C ??
                    (function () {
                        if (null != l || null != a)
                            return (e) => (0, n.jsxs)("div", { className: O.G$, children: [l?.(e), e.label, a?.(e)] });
                    })(),
            });
        },
        Te: function (e) {
            let { renderLeading: l, renderTrailing: a, value: t, onChange: i, ...s } = e,
                r = (function (e) {
                    let { value: l, onChange: a, serialize: n = (e) => String(e) } = e;
                    return { select: (e) => a(e), isSelected: (e) => e === l, clear: () => a(null), serialize: n };
                })({ value: t, onChange: i }),
                {
                    id: o,
                    options: u,
                    autoFocus: d,
                    required: c,
                    isDisabled: p,
                    isProcessing: h,
                    clearable: f,
                    closeOnSelect: m = !0,
                    maxVisibleItems: g,
                    "aria-label": v,
                    placeholder: x,
                    variant: S,
                    renderOptionLabel: C,
                } = s,
                { fieldProps: y } = (0, b.n)(s);
            if ("text-only" !== S && null == C) {
                let e = null == y.label && null != v;
                return (0, n.jsx)(j.l, {
                    id: o,
                    selectionMode: "single",
                    onSelectionChange: (e) => {
                        i(e);
                    },
                    options: u,
                    formatOption: (e) => {
                        let { key: n, value: t, label: i, disabled: s } = e;
                        return {
                            id: n ?? r.serialize(t),
                            value: t,
                            label: i,
                            disabled: s,
                            leading: null != l ? l(e) : void 0,
                            trailing: null != a ? a(e) : void 0,
                        };
                    },
                    value: t,
                    fullWidth: !0,
                    autoFocus: d,
                    required: c,
                    disabled: p,
                    loading: h,
                    clearable: f,
                    closeOnSelect: m,
                    maxOptionsVisible: g,
                    placeholder: x,
                    ...y,
                    label: e ? v : y.label,
                    hideLabel: !0 === y.hideLabel || e,
                });
            }
            return (0, n.jsx)(D, {
                ...s,
                ...r,
                renderOptionLabel:
                    C ??
                    (function () {
                        if (null != l || null != a)
                            return (e) => (0, n.jsxs)("div", { className: O.G$, children: [l?.(e), e.label, a?.(e)] });
                    })(),
            });
        },
        lS: function (e, l) {
            return l.has(e) ? { newValues: l, updated: !1 } : { newValues: new Set([e]), updated: !0 };
        },
    },
);
