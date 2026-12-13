(n.d(t, { a3: () => v, iS: () => D, X2: () => M }), n(321073));
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(896170),
    o = n(612324),
    d = n(646514),
    c = n(603392),
    u = n(559106),
    _ = n(452027),
    E = n(15626),
    A = n(941030),
    f = n(992251),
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
            ...c
        } = e,
        {
            selectionMode: u,
            disabled: _,
            readOnly: E,
            closeOnSelect: A,
            formatOption: f,
            onSelectionChange: h,
            value: I,
            customMatchSorter: p,
            matchSorterOptions: m,
            required: g,
        } = c,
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
        } = (0, O.K)({ active: s ?? !0, options: d, renderOption: f }),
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
                ("single" === u ? (H.current = U.find((e) => e.value === I)) : (H.current = void 0),
                null == I || (Array.isArray(I) && 0 === I.length))
                    ? []
                    : (Array.isArray(I) ? I : [I]).map((e) => U.find((t) => t.value === e)).filter((e) => null != e),
            [I, U, u],
        );
    (r.useEffect(() => {
        y || ("single" === u && k(H.current?.label ?? "", ""));
    }, [k, j, u, y]),
        r.useEffect(() => {
            n && !s && "multiple" === u && k("", "");
        }, [n, s, u, k]),
        r.useEffect(() => {
            if (s && null != H.current) {
                let e = B.findIndex((e) => e.value === H.current?.value);
                R(-1 !== e ? e : null);
            }
        }, [s, R, B]));
    let W = _ || E,
        Y = r.useCallback(
            (e) => {
                if (W || (g && 0 === e.length)) return;
                let t = Array.from(e);
                ("multiple" === u && t.length < 1
                    ? h([])
                    : "multiple" === u
                      ? h(t.map((e) => e.value))
                      : h(t[0]?.value),
                    "multiple" !== u || n || k("", ""),
                    A && s && o?.(!1),
                    L(!1));
            },
            [W, u, n, h, A, s, o, g, k],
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
            ...c,
        },
        children: t,
    });
}
function v(e) {
    let { ref: t, ...n } = e,
        { fieldProps: a, props: s } = (0, _.n)(n),
        l = (0, c.r)(d.A.modules.select.MAX_WIDTH),
        o = r.useMemo(() => ({ horizontalControlColumnWidth: `minmax(${l}px, auto)` }), [l]);
    return (0, i.jsx)(_.D, {
        ...a,
        "data-mana-component": "combobox",
        layoutConfig: o,
        children: (0, i.jsx)(P, { ...s, ref: t }),
    });
}
function P(e) {
    let {
            id: t,
            autoFocus: n,
            placeholder: a,
            hideTags: l,
            name: d,
            form: c,
            showChevronButton: _ = !1,
            selectOnBlur: A = !1,
            onQueryChange: f,
            onFocus: T,
            onBlur: N,
            onKeyDown: O,
            wrapTags: b,
            ref: D,
        } = e,
        v = r.useRef(null),
        P = r.useRef(null),
        M = r.useRef(null),
        U = r.useContext(E._),
        { i18n: w } = r.useContext(h.VO),
        {
            activeDescendantIndex: G,
            setActiveDescendantIndex: x,
            selectionMode: k,
            disabled: F,
            readOnly: B,
            loading: V,
            clearable: H,
            required: j,
            listBoxId: W,
            inputFieldRef: Y,
            shouldFocusWrap: K,
            isInert: $,
            isCollapsible: z,
            hasValue: X,
            handleSelectionChange: q,
            onSelectionChange: Q,
            isOpen: J,
            setIsOpen: Z,
            options: ee,
            selectedOptions: et,
            filteredOptions: en,
            query: ei,
            setQuery: er,
            isEditing: ea,
            setIsEditing: es,
        } = S(),
        el = "multiple" === k && X,
        eo = el && !0 !== l,
        ed = null != G ? (0, R.ZN)(W, G) : void 0,
        ec = r.useCallback(() => {
            $ || Z?.((e) => (e || P.current?.focus(), !e));
        }, [$, Z]),
        eu = r.useCallback(() => {
            !0 === H && ("multiple" === k ? Q([]) : Q(null), er(""), P.current?.focus());
        }, [Q, k, H, er]),
        e_ = r.useCallback(
            (e) => {
                (es(!0), T?.(e), P.current?.setSelectionRange(ei?.length ?? 0, ei?.length ?? 0));
            },
            [T, es, ei],
        ),
        eE = r.useCallback(() => {
            $ || Z?.(!0);
        }, [Z, $]),
        eA = r.useCallback(
            (e) => {
                if (e.relatedTarget?.closest(`[data-list-id="${W}"]`) == null) {
                    if (A && "single" === k && J && "" !== ei && null != G) {
                        let e = en[G];
                        null != e && !0 !== e.disabled && q([e]);
                    }
                    (es(!1), Z?.(!1), N?.(e));
                }
            },
            [N, Z, W, es, A, k, J, ei, G, en, q],
        );
    r.useEffect(() => {
        el &&
            !b &&
            (M.current = setTimeout(() => {
                P.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }, 10));
    }, [et, el, b]);
    let ef = r.useCallback(() => {
            $ || (Z?.(!0), P.current?.focus());
        }, [Z, $]),
        eh = r.useCallback(() => {
            P.current?.select();
        }, []),
        eI = r.useCallback(
            (e) => {
                if ($) return;
                let t = Array.from(e)[0];
                q(et.filter((e) => e.id !== t));
            },
            [q, et, $],
        ),
        ep = r.useCallback(
            (e) => {
                let t = en.length,
                    n = 1;
                if (!e.nativeEvent.isComposing && 229 !== e.keyCode && (O?.(e), !e.defaultPrevented))
                    switch (e.key) {
                        case "ArrowDown":
                        case "PageDown":
                            if (
                                ((n = "PageDown" === e.key ? 10 : 1),
                                0 === t || (e.preventDefault(), Z?.(!0), e.altKey || !J))
                            )
                                return;
                            x((e) => {
                                if (null === e) return 0;
                                let i = e + n;
                                return i >= t && K ? 0 : Math.min(i, t - 1);
                            });
                            break;
                        case "ArrowUp":
                        case "PageUp":
                            if (((n = "PageUp" === e.key ? 10 : 1), 0 === t)) return;
                            (e.preventDefault(),
                                x((e) => {
                                    if (null === e) return 0;
                                    let i = e - n;
                                    return i < 0 && K ? t - 1 : Math.max(i, 0);
                                }),
                                Z?.(!0));
                            break;
                        case "Enter":
                            if ((e.preventDefault(), e.stopPropagation(), !J)) {
                                if (0 === t) return;
                                Z?.(!0);
                                return;
                            }
                            if (null == G || t - 1 < G) return;
                            let i = en[G];
                            if (null == i || !0 === i.disabled) return;
                            if (j && 1 === et.length && et.includes(i)) return void q(et);
                            q("single" === k ? [i] : (0, R.qH)(k, et, i));
                            break;
                        case "Backspace":
                            "multiple" === k &&
                                "" === ei &&
                                et.length > 0 &&
                                null != v.current &&
                                (e.preventDefault(), e.stopPropagation(), v.current.lastChild?.focus());
                            break;
                        case "Escape":
                            X && H && (e.preventDefault(), e.stopPropagation(), eu());
                            break;
                        case "Home":
                            if ((e.preventDefault(), 0 === t)) return;
                            x(0);
                            break;
                        case "End":
                            if ((e.preventDefault(), 0 === t)) return;
                            x(t - 1);
                    }
            },
            [k, j, H, X, K, J, O, eu, q, et, ei, Z, en, G, x],
        ),
        em = r.useCallback(
            (e) => {
                (es(!0), er(e.target.value), Z?.(!0), f?.(e), x(null));
            },
            [f, es, er, Z, x],
        ),
        eg = r.useMemo(() => {
            if (0 === et.length) return null;
            if ("single" === k) {
                if (ea) return null;
                let e = Array.from(et)[0];
                return (0, i.jsx)("div", {
                    className: L.OS,
                    children: (0, i.jsx)(g.c, { ...e, onClick: eh, "aria-hidden": !0, inInput: !0 }),
                });
            }
            if (l) return null;
            let e = Array.from(et).map((e) => {
                let t;
                return (
                    null != e.leading && (t = e.leading),
                    {
                        id: e.id,
                        label: e.label,
                        icon: t,
                        isDisabled: F || e.disabled,
                        accessibilityHint: w.PRESS_DELETE_TO_REMOVE_TAG,
                    }
                );
            });
            return (0, i.jsx)(I.C, {
                listRef: v,
                label: w.SELECTED_TAGS_HEADING,
                items: e,
                layout: "inline",
                onRemove: eI,
            });
        }, [k, F, eh, eI, ea, et, l, w]),
        eT = (0, o.A)(Y, D);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(C.p, {
                ref: eT,
                disabled: F,
                readOnly: B,
                loading: V,
                clearable: H,
                fullWidth: !0,
                showChevronButton: _,
                isOpen: !!J,
                isInert: $,
                hasValue: X,
                hasError: U?.errorMessageId != null,
                handleToggle: ec,
                handleClear: eu,
                children: (0, i.jsx)("div", {
                    className: s()(L._U, { [L.kS]: el, [L.kj]: el && b }),
                    onClick: ef,
                    children: (0, i.jsxs)("div", {
                        className: L.P$,
                        children: [
                            eg,
                            (0, i.jsx)(u.vN, {
                                ringTarget: Y,
                                children: (0, i.jsx)(p.p, {
                                    ref: P,
                                    id: t,
                                    className: s()(y.input, L.kk, { [L.kK]: "single" === k && X && !ea }),
                                    autoFocus: n,
                                    placeholder: eo ? void 0 : (a ?? w.SELECT_PLACEHOLDER),
                                    role: "combobox",
                                    disabled: F,
                                    readOnly: B,
                                    "aria-haspopup": "listbox",
                                    "aria-autocomplete": "list",
                                    "aria-busy": V,
                                    "aria-controls": W,
                                    "aria-expanded": !z || J,
                                    "aria-activedescendant": ed,
                                    "aria-labelledby": U?.labelId,
                                    "aria-describedby": U?.describedById,
                                    "aria-errormessage": U?.errorMessageId,
                                    "aria-invalid": U?.errorMessageId != null,
                                    "aria-required": j,
                                    value: ei ?? "",
                                    onChange: em,
                                    onFocus: e_,
                                    onBlur: eA,
                                    onKeyDown: ep,
                                    onClick: eE,
                                }),
                            }),
                        ],
                    }),
                }),
            }),
            (0, i.jsx)(m.H, {
                name: d,
                form: c,
                disabled: $,
                selectionMode: k,
                selectedItems: et,
                onSelectionChange: q,
                listItems: ee,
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
            activeDescendantIndex: c,
            selectionMode: u,
            listBoxId: _,
            required: E,
            disabled: I,
            handleSelectionChange: p,
            query: m,
            loading: g,
        } = S(),
        { i18n: T } = r.useContext(h.VO);
    return (0, i.jsx)(A.q, {
        id: _,
        required: E,
        disabled: I,
        items: s ?? o,
        groups: d,
        tabIndex: -1,
        selectionMode: u,
        selectedItems: l,
        onSelectionChange: p,
        activeDescendantIndex: c,
        renderListItem: t,
        renderEmptyState:
            n ??
            (() =>
                (0, i.jsx)(f.o, {
                    message: null == m || "" === m ? T.LISTBOX_EMPTY_STATE : T.LISTBOX_EMPTY_STATE_WITH_QUERY(m),
                })),
        maxVisibleItems: a,
        loading: g,
    });
}
