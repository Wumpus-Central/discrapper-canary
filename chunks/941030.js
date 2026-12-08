n.d(t, { q: () => C, l: () => R });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(116903),
    o = n(602034),
    d = n(837381),
    c = n(646514),
    u = n(658675),
    _ = n(820081),
    E = n(475825),
    A = n(289873),
    f = n(834730),
    h = n(992251);
function I() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "listbox",
        t = arguments.length > 1 ? arguments[1] : void 0;
    return `${e}-option-${t}`;
}
n(321073);
var p = n(869431),
    m = n(594615);
let g = c.A.modules.select.OPTION_HEIGHT.resolve(),
    T = g + 4,
    S = [];
function N(e) {
    return null != e.description && "" !== e.description;
}
function C(e) {
    let t,
        {
            id: n,
            tabIndex: a = 0,
            required: c = !1,
            disabled: u = !1,
            selectionMode: _ = "single",
            items: p,
            groups: C = S,
            defaultSelectedItems: L,
            selectedItems: y,
            onSelectionChange: b,
            activeDescendantIndex: D,
            shouldFocusWrap: v = !1,
            renderListItem: P,
            renderEmptyState: M,
            maxVisibleItems: U = 5,
            loading: w = !1,
            onBlur: G,
            onFocus: x,
            typeahead: k = !1,
        } = e,
        F = r.useId(),
        B = n ?? F,
        V = r.useRef(null),
        H = r.useMemo(() => p.map((e, t) => ({ ...e, index: t })), [p]),
        [j, W] = r.useState(L ?? []),
        Y = null != y,
        K = Y ? y : j,
        $ = (0, l.Ay)({
            id: B,
            defaultFocused: null != D ? I(B, D) : void 0,
            async scrollToEnd() {},
            async scrollToStart() {},
            isEnabled: !u,
            wrap: v,
            preserveFocusPosition: !1,
            useVirtualFocus: -1 === a,
        }),
        z = r.useRef(C),
        X = r.useRef(H);
    (r.useLayoutEffect(() => {
        ((z.current = C), (X.current = H));
    }, [C, H]),
        r.useEffect(() => {
            let e = requestAnimationFrame(() => {
                if (null != D && D < X.current.length) {
                    let [e, t] = (function (e, t) {
                        let n = 0;
                        for (let i = 0; i < e.length; i++) {
                            let r = e[i].count;
                            if (t < n + r) return [i, t - n];
                            n += r;
                        }
                        return [0, t];
                    })(z.current, D);
                    V.current?.scrollToIndex({ section: e, row: t });
                }
            });
            return () => cancelAnimationFrame(e);
        }, [B, D, H.length]));
    let { activeIndex: q, handleKeyDown: Q } = R(k, H);
    r.useEffect(() => {
        if (null != q && k && -1 !== a) {
            let e = (0, o.t$)(B, I(B, q)),
                t = document.querySelector((0, o.Mz)(e));
            t?.focus();
        }
    }, [q, H, k, B, a]);
    let J = r.useCallback(
            (e, t) =>
                N(
                    H[
                        (function (e, t, n) {
                            let i = 0;
                            for (let n = 0; n < t; n++) i += e[n].count;
                            return i + n;
                        })(C, e, t)
                    ],
                )
                    ? T
                    : g,
            [H, C],
        ),
        Z = r.useCallback(
            (e) => {
                let t;
                if (!0 === c && 1 === K.length && K.includes(e)) return;
                let n =
                    ((t = [...K]),
                    "multiple" === _
                        ? null != K.find((t) => t.id === e.id)
                            ? (t = K.filter((t) => t.id !== e.id))
                            : t.push(e)
                        : (t = [e]),
                    t);
                (Y || W(n), b?.(n));
            },
            [c, K, b, Y, _],
        ),
        ee = r.useCallback((e, t) => {
            let { label: n, description: r } = e,
                a = N(e);
            return (0, i.jsxs)("div", {
                className: m.uN,
                "data-has-description": a || void 0,
                children: [
                    (0, i.jsx)(f.E, { variant: "body-md/medium", color: "currentColor", className: m.vF, children: n }),
                    a &&
                        (0, i.jsx)(f.E, {
                            id: t,
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            lineClamp: 1,
                            className: m.vL,
                            children: r,
                        }),
                ],
            });
        }, []);
    if (w)
        t = (0, i.jsx)("div", {
            className: m.vG,
            "aria-busy": !0,
            children: (0, i.jsx)(A.y, { type: A.t.PULSING_ELLIPSIS, className: m.S, itemClassName: m.Ci }),
        });
    else if (H.length > 0) {
        let e = C.length > 0;
        t = (0, i.jsx)(E.Ei, {
            ref: V,
            style: {
                height:
                    null != U
                        ? `${
                              H.slice(0, U).reduce((e, t) => e + (N(t) ? T : g), 0) +
                              26 *
                                  (function (e, t) {
                                      let n = 0,
                                          i = 0;
                                      for (let r of e) (i < t && n++, (i += r.count));
                                      return n;
                                  })(C, U)
                          }px`
                        : "100%",
            },
            role: void 0,
            tabIndex: a,
            rowHeight: J,
            sections: e ? C.map((e) => e.count) : [H.length],
            sectionHeight: 26 * !!e,
            renderSection: e
                ? (e) => {
                      let { section: t } = e;
                      return (0, i.jsx)(
                          f.E,
                          {
                              "aria-hidden": !0,
                              variant: "body-sm/semibold",
                              color: "text-muted",
                              className: m.SG,
                              children: C[t].label,
                          },
                          `section-${t}`,
                      );
                  }
                : () => null,
            wrapSection: e
                ? (e, t) =>
                      (0, i.jsx)("div", { role: "group", "aria-label": C[e].label, children: t }, `section-group-${e}`)
                : void 0,
            renderRow: (e) => {
                let { rowIndex: t } = e,
                    n = H[t],
                    r = I(B, t),
                    s = null == P && N(n) ? `${r}-desc` : void 0,
                    l = 0 !== K.length && null != K.find((e) => e.id === n.id);
                return (0, i.jsx)(
                    O,
                    {
                        ...n,
                        id: r,
                        descriptionId: s,
                        tabIndex: a,
                        selectionMode: _,
                        selected: l,
                        disabled: u || n.disabled,
                        focused: t === D,
                        onClick: () => {
                            u || n.disabled || Z(n);
                        },
                        children: P?.(n, s) ?? ee(n, s),
                    },
                    n.index,
                );
            },
        });
    } else t = M?.() ?? (0, i.jsx)(h.o, {});
    return (0, i.jsx)(d.hD, {
        navigator: $,
        children: (0, i.jsx)(d.PR, {
            children: (e) => {
                let { ref: n, onKeyDown: r, ...l } = e;
                return (0, i.jsx)("div", {
                    onBlur: G,
                    onFocus: x,
                    onMouseDown: -1 === a ? (e) => e.preventDefault() : void 0,
                    "aria-busy": w,
                    ref: n,
                    onKeyDown: (e) => {
                        (r?.(e), Q(e));
                    },
                    ...l,
                    role: "listbox",
                    tabIndex: a,
                    "aria-multiselectable": "multiple" === _,
                    className: s()(m.cu, { [m.E1]: H.length > U }),
                    "data-mana-component": "listbox",
                    children: t,
                });
            },
        }),
    });
}
function O(e) {
    let {
            children: t,
            id: n,
            descriptionId: r,
            tabIndex: a,
            selected: l,
            disabled: o,
            focused: c,
            selectionMode: E,
            onClick: A,
        } = e,
        f = (0, d.rm)(n);
    return (0, i.jsxs)("div", {
        ...f,
        id: n,
        className: s()(m.Vu, p.nM),
        role: "option",
        tabIndex: -1 === a ? -1 : f.tabIndex,
        onClick: A,
        "aria-disabled": o,
        "aria-selected": l,
        "aria-describedby": r,
        "data-focus-visible": c,
        "data-marquee-active": c,
        children: [
            t,
            (0, i.jsx)("div", {
                className: m.Dt,
                "aria-hidden": !0,
                children:
                    "multiple" === E
                        ? (0, i.jsx)(u.P, { checked: l })
                        : l
                          ? (0, i.jsx)(_.CheckmarkSmallBoldIcon, { color: "currentColor", size: "refresh_sm" })
                          : null,
            }),
        ],
    });
}
function R(e, t) {
    let [n, i] = r.useState(""),
        a = r.useMemo(
            () =>
                e
                    ? t.map((e) =>
                          null != e.label && "function" == typeof e.label.toLowerCase ? e.label.toLowerCase() : "",
                      )
                    : [],
            [t, e],
        ),
        s = r.useCallback((e) => {
            e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.key.length > 1 || i((t) => t + e.key);
        }, []),
        l = r.useRef(null);
    return (
        r.useEffect(
            () => (
                (l.current = setTimeout(() => {
                    i("");
                }, 750)),
                () => {
                    clearTimeout(l.current);
                }
            ),
            [n],
        ),
        {
            activeIndex: r.useMemo(() => {
                if ("" === n || !e) return null;
                let t = a.findIndex((e) => e.startsWith(n.toLowerCase()));
                return t >= 0 ? t : null;
            }, [a, n, e]),
            handleKeyDown: s,
        }
    );
}
