(n.d(t, { a3: () => v, iS: () => D, X2: () => M }), n(321073));
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(896170),
    o = n(612324),
    d = n(646514),
    u = n(603392),
    c = n(559106),
    _ = n(452027),
    E = n(15626),
    f = n(941030),
    A = n(992251),
    h = n(116711),
    I = n(431527),
    p = n(95477),
    m = n(991957),
    g = n(44482);
function T() {}
function S() {
    return r.useContext(N);
}
let N = r.createContext({
    value: void 0,
    options: [],
    selectedOptions: [],
    filteredOptions: [],
    groups: [],
    query: "",
    setQuery: T,
    activeDescendantIndex: null,
    setActiveDescendantIndex: T,
    loading: !1,
    selectionMode: "single",
    handleSelectionChange: T,
    onSelectionChange: T,
    isOpen: !1,
    setIsOpen: T,
    isEditing: !1,
    setIsEditing: T,
});
var C = n(601973),
    O = n(483084),
    R = n(715022);
n(650583);
var y = n(358983),
    L = n(470791);
let b = { keys: ["label"] };
function D(e) {
    let {
            children: t,
            isCollapsible: n = !1,
            maxOptionsVisible: a = 5,
            isOpen: s = !0,
            setIsOpen: o,
            options: d,
            ...u
        } = e,
        {
            selectionMode: c,
            disabled: _,
            readOnly: E,
            closeOnSelect: f,
            formatOption: A,
            onSelectionChange: h,
            value: I,
            customMatchSorter: p,
            matchSorterOptions: m,
            required: g,
        } = u,
        T = r.useId(),
        S = r.useRef(null),
        [C, R] = r.useState(null),
        [y, L] = r.useState(!1),
        [D, v] = r.useState(""),
        [P, M] = r.useState(""),
        {
            options: U,
            groups: w,
            loading: G,
            onQueryChange: x,
        } = (0, O.K)({ active: s ?? !0, options: d, renderOption: A }),
        k = r.useCallback((e, t) => {
            (M(e), v(t ?? e));
        }, []);
    r.useEffect(() => {
        x(D);
    }, [x, D]);
    let F = r.useCallback((e) => (null != p ? p(e, D) : (0, l.Ht)(e, D, m ?? b)), [D, p, m]),
        { flatOptions: B, groups: V } = r.useMemo(() => {
            if ("" === D) return { flatOptions: U, groups: w };
            if (0 === w.length) return { flatOptions: F(U), groups: [] };
            let e = [],
                t = [],
                n = 0;
            for (let i of w) {
                let r = F(U.slice(n, n + i.count));
                ((n += i.count), 0 !== r.length && (e.push(...r), t.push({ label: i.label, count: r.length })));
            }
            return { flatOptions: e, groups: t };
        }, [U, w, D, F]),
        H = r.useRef(void 0),
        j = r.useMemo(
            () =>
                ("single" === c ? (H.current = U.find((e) => e.value === I)) : (H.current = void 0),
                null == I || (Array.isArray(I) && 0 === I.length))
                    ? []
                    : (Array.isArray(I) ? I : [I]).map((e) => U.find((t) => t.value === e)).filter((e) => null != e),
            [I, U, c],
        );
    (r.useEffect(() => {
        y || ("single" === c && k(H.current?.label ?? "", ""));
    }, [k, j, c, y]),
        r.useEffect(() => {
            n && !s && "multiple" === c && k("", "");
        }, [n, s, c, k]),
        r.useEffect(() => {
            if (s) {
                if (null != H.current) {
                    let e = B.findIndex((e) => e.value === H.current?.value);
                    R(-1 !== e ? e : null);
                }
            } else R(null);
        }, [s, R, B]));
    let W = _ || E,
        Y = r.useCallback(
            (e) => {
                if (W || (g && 0 === e.length)) return;
                let t = Array.from(e);
                ("multiple" === c && t.length < 1
                    ? h([])
                    : "multiple" === c
                      ? h(t.map((e) => e.value))
                      : h(t[0]?.value),
                    "" === D ||
                        ("single" !== c && n) ||
                        R((e) => {
                            let t = null != e ? B[e] : void 0,
                                n = null != t ? U.indexOf(t) : -1;
                            return -1 !== n ? n : null;
                        }),
                    "multiple" !== c || n || k("", ""),
                    f && s && o?.(!1),
                    L(!1));
            },
            [W, c, n, h, f, s, o, g, k, D, B, U],
        ),
        K = j.length > 0;
    return (0, i.jsx)(N.Provider, {
        value: {
            activeDescendantIndex: C,
            setActiveDescendantIndex: R,
            listBoxId: T,
            inputFieldRef: S,
            isInert: W,
            isCollapsible: n,
            hasValue: K,
            value: I,
            options: U,
            filteredOptions: B,
            groups: V,
            selectedOptions: j,
            maxOptionsVisible: a,
            query: P,
            setQuery: k,
            loading: G,
            handleSelectionChange: Y,
            isOpen: s,
            setIsOpen: o,
            isEditing: y,
            setIsEditing: L,
            ...u,
        },
        children: t,
    });
}
function v(e) {
    let { ref: t, ...n } = e,
        { fieldProps: a, props: s } = (0, _.n)(n),
        l = (0, u.r)(d.A.modules.select.MAX_WIDTH),
        o = r.useMemo(() => ({ horizontalControlColumnWidth: `minmax(${l}px, auto)` }), [l]);
    return (0, i.jsx)(_.D, {
        ...a,
        "data-mana-component": "combobox",
        layoutConfig: o,
        children: (0, i.jsx)(P, { ...s, ref: t, fieldRequired: a.required }),
    });
}
function P(e) {
    let {
            id: t,
            autoFocus: n,
            placeholder: a,
            hideTags: l,
            name: d,
            form: u,
            showChevronButton: _ = !1,
            selectOnBlur: f = !1,
            onQueryChange: A,
            onFocus: T,
            onBlur: N,
            onKeyDown: O,
            wrapTags: b,
            ref: D,
            fieldRequired: v,
        } = e,
        P = r.useRef(null),
        M = r.useRef(null),
        U = r.useRef(null),
        w = r.useContext(E._),
        { i18n: G } = r.useContext(h.VO),
        {
            activeDescendantIndex: x,
            setActiveDescendantIndex: k,
            selectionMode: F,
            disabled: B,
            readOnly: V,
            loading: H,
            clearable: j,
            required: W,
            listBoxId: Y,
            inputFieldRef: K,
            shouldFocusWrap: $,
            isInert: z,
            isCollapsible: X,
            hasValue: q,
            handleSelectionChange: Q,
            onSelectionChange: J,
            isOpen: Z,
            setIsOpen: ee,
            options: et,
            selectedOptions: en,
            filteredOptions: ei,
            query: er,
            setQuery: ea,
            isEditing: es,
            setIsEditing: el,
        } = S(),
        eo = "multiple" === F && q,
        ed = eo && !0 !== l,
        eu = null != x && (Z || !X) ? (0, R.ZN)(Y, x) : void 0,
        ec = r.useCallback(() => {
            z || ee?.((e) => (e || M.current?.focus(), !e));
        }, [z, ee]),
        e_ = r.useCallback(() => {
            !0 === j && ("multiple" === F ? J([]) : J(null), ea(""), M.current?.focus());
        }, [J, F, j, ea]),
        eE = r.useCallback(
            (e) => {
                (el(!0), T?.(e), M.current?.setSelectionRange(er?.length ?? 0, er?.length ?? 0));
            },
            [T, el, er],
        ),
        ef = r.useCallback(() => {
            z || ee?.(!0);
        }, [ee, z]),
        eA = r.useCallback(
            (e) => {
                if (e.relatedTarget?.closest(`[data-list-id="${Y}"]`) == null) {
                    if (f && "single" === F && Z && "" !== er && null != x) {
                        let e = ei[x];
                        null != e && !0 !== e.disabled && Q([e]);
                    }
                    (el(!1), ee?.(!1), N?.(e));
                }
            },
            [N, ee, Y, el, f, F, Z, er, x, ei, Q],
        );
    r.useEffect(() => {
        eo &&
            !b &&
            (U.current = setTimeout(() => {
                M.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }, 10));
    }, [en, eo, b]);
    let eh = r.useCallback(() => {
            z || (ee?.(!0), M.current?.focus());
        }, [ee, z]),
        eI = r.useCallback(() => {
            M.current?.select();
        }, []),
        ep = r.useCallback(
            (e) => {
                if (z) return;
                let t = Array.from(e)[0],
                    n = en.filter((e) => e.id !== t);
                (Q(n), 0 !== n.length || W || M.current?.focus());
            },
            [Q, en, z, W],
        ),
        em = r.useCallback(
            (e) => {
                let t = ei.length,
                    n = 1;
                if (!e.nativeEvent.isComposing && 229 !== e.keyCode && (O?.(e), !e.defaultPrevented))
                    switch (e.key) {
                        case "ArrowDown":
                        case "PageDown":
                            if (
                                ((n = "PageDown" === e.key ? 10 : 1),
                                0 === t || (e.preventDefault(), ee?.(!0), e.altKey || !Z))
                            )
                                return;
                            k((e) => {
                                if (null === e) return 0;
                                let i = e + n;
                                return i >= t && $ ? 0 : Math.min(i, t - 1);
                            });
                            break;
                        case "ArrowUp":
                        case "PageUp":
                            if (((n = "PageUp" === e.key ? 10 : 1), 0 === t)) return;
                            (e.preventDefault(),
                                k((e) => {
                                    if (null === e) return 0;
                                    let i = e - n;
                                    return i < 0 && $ ? t - 1 : Math.max(i, 0);
                                }),
                                ee?.(!0));
                            break;
                        case "Enter":
                            if ((e.preventDefault(), e.stopPropagation(), !Z)) {
                                if (0 === t) return;
                                ee?.(!0);
                                return;
                            }
                            if (null == x || t - 1 < x) return;
                            let i = ei[x];
                            if (null == i || !0 === i.disabled) return;
                            if (W && 1 === en.length && en.includes(i)) return void Q(en);
                            Q("single" === F ? [i] : (0, R.qH)(F, en, i));
                            break;
                        case "Backspace":
                            "multiple" === F &&
                                "" === er &&
                                en.length > 0 &&
                                null != P.current &&
                                (e.preventDefault(), e.stopPropagation(), P.current.lastChild?.focus());
                            break;
                        case "Escape":
                            X && Z
                                ? (e.preventDefault(), e.stopPropagation(), ee?.(!1))
                                : q && j && (e.preventDefault(), e.stopPropagation(), e_());
                            break;
                        case "Home":
                            if ((X && !Z) || (e.preventDefault(), 0 === t)) return;
                            k(0);
                            break;
                        case "End":
                            if ((X && !Z) || (e.preventDefault(), 0 === t)) return;
                            k(t - 1);
                    }
            },
            [F, W, j, q, $, X, Z, O, e_, Q, en, er, ee, ei, x, k],
        ),
        eg = r.useCallback(
            (e) => {
                (el(!0), ea(e.target.value), ee?.(!0), A?.(e), k(null));
            },
            [A, el, ea, ee, k],
        ),
        eT = r.useMemo(() => {
            if (0 === en.length) return null;
            if ("single" === F) {
                if (es) return null;
                let e = Array.from(en)[0];
                return (0, i.jsx)("div", {
                    className: L.OS,
                    children: (0, i.jsx)(g.c, { ...e, onClick: eI, "aria-hidden": !0, inInput: !0 }),
                });
            }
            if (l) return null;
            let e = Array.from(en).map((e) => {
                let t;
                return (
                    null != e.leading && (t = e.leading),
                    {
                        id: e.id,
                        label: e.label,
                        icon: t,
                        isDisabled: B || e.disabled,
                        accessibilityHint: G.PRESS_DELETE_TO_REMOVE_TAG,
                    }
                );
            });
            return (0, i.jsx)(I.C, {
                listRef: P,
                label: G.SELECTED_TAGS_HEADING,
                items: e,
                layout: "inline",
                onRemove: ep,
            });
        }, [F, B, eI, ep, es, en, l, G]),
        eS = (0, o.A)(K, D);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(C.p, {
                ref: eS,
                disabled: B,
                readOnly: V,
                loading: H,
                clearable: j,
                fullWidth: !0,
                showChevronButton: _,
                isOpen: !!Z,
                isInert: z,
                hasValue: q,
                hasError: w?.errorMessageId != null,
                handleToggle: ec,
                handleClear: e_,
                children: (0, i.jsx)("div", {
                    className: s()(L._U, { [L.kS]: eo, [L.kj]: eo && b }),
                    onClick: eh,
                    children: (0, i.jsxs)("div", {
                        className: L.P$,
                        children: [
                            eT,
                            (0, i.jsx)(c.vN, {
                                ringTarget: K,
                                children: (0, i.jsx)(p.p, {
                                    ref: M,
                                    id: t,
                                    className: s()(y.input, L.kk, { [L.kK]: "single" === F && q && !es }),
                                    autoFocus: n,
                                    placeholder: ed ? void 0 : (a ?? G.SELECT_PLACEHOLDER),
                                    role: "combobox",
                                    disabled: B,
                                    readOnly: V,
                                    "aria-haspopup": "listbox",
                                    "aria-autocomplete": "list",
                                    "aria-busy": H,
                                    "aria-controls": Y,
                                    "aria-expanded": !X || Z,
                                    "aria-activedescendant": eu,
                                    "aria-labelledby": w?.labelId,
                                    "aria-describedby": w?.describedById,
                                    "aria-errormessage": w?.errorMessageId,
                                    "aria-invalid": w?.errorMessageId != null,
                                    "aria-required": v ?? W,
                                    value: er ?? "",
                                    onChange: eg,
                                    onFocus: eE,
                                    onBlur: eA,
                                    onKeyDown: em,
                                    onClick: ef,
                                }),
                            }),
                        ],
                    }),
                }),
            }),
            (0, i.jsx)(m.H, {
                name: d,
                form: u,
                disabled: z,
                selectionMode: F,
                selectedItems: en,
                onSelectionChange: Q,
                listItems: et,
            }),
        ],
    });
}
function M(e) {
    let { renderListItem: t, renderEmptyState: n, maxVisibleItems: a = 5 } = e,
        {
            filteredOptions: s,
            selectedOptions: l,
            options: o,
            groups: d,
            activeDescendantIndex: u,
            selectionMode: c,
            listBoxId: _,
            required: E,
            disabled: I,
            handleSelectionChange: p,
            query: m,
            loading: g,
            inputFieldRef: T,
            setIsOpen: N,
            setIsEditing: C,
        } = S(),
        { i18n: O } = r.useContext(h.VO),
        R = r.useCallback(
            (e) => {
                let t = e.relatedTarget;
                (null != t && (e.currentTarget.contains(t) || T?.current?.contains(t) === !0)) || (C(!1), N?.(!1));
            },
            [T, C, N],
        );
    return (0, i.jsx)(f.q, {
        id: _,
        required: E,
        disabled: I,
        items: s ?? o,
        groups: d,
        tabIndex: -1,
        selectionMode: c,
        selectedItems: l,
        onSelectionChange: p,
        activeDescendantIndex: u,
        renderListItem: t,
        renderEmptyState:
            n ??
            (() =>
                (0, i.jsx)(A.o, {
                    message: null == m || "" === m ? O.LISTBOX_EMPTY_STATE : O.LISTBOX_EMPTY_STATE_WITH_QUERY(m),
                })),
        maxVisibleItems: a,
        loading: g,
        onBlur: R,
    });
}
