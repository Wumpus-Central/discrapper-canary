var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(494012),
    o = n(612324),
    d = n(646514),
    c = n(603392),
    u = n(890856),
    _ = n(452027),
    E = n(140735),
    A = n(941030),
    f = n(116711),
    h = n(431527),
    I = n(834730),
    p = n(991957),
    m = n(44482),
    g = n(601973),
    T = n(483084),
    S = n(641668),
    N = n(715022),
    C = n(470791);
function O(e) {
    let { placeholder: t, selectionMode: n, selectedItems: r, onRemove: a, tagGroupRef: s } = e,
        { i18n: l } = (0, f.G9)();
    return null == r || 0 === r.length
        ? (0, i.jsx)("div", {
              className: C.qf,
              children: (0, i.jsx)(I.E, {
                  variant: "body-md/normal",
                  color: "currentColor",
                  lineClamp: 1,
                  children: t,
              }),
          })
        : "multiple" === n
          ? (0, i.jsx)(h.C, { listRef: s, label: l.SELECTED_TAGS_HEADING, items: r, layout: "inline", onRemove: a })
          : (0, i.jsx)(m.c, { ...r[0], inInput: !0 });
}
n.d(
    t,
    {},
    {
        l: function (e) {
            let { i18n: t } = (0, f.G9)(),
                {
                    selectionMode: n,
                    readOnly: a,
                    autoFocus: h,
                    clearable: I,
                    fullWidth: R,
                    closeOnSelect: y,
                    shouldFocusWrap: L,
                    placeholder: b = t.SELECT_PLACEHOLDER,
                    name: D,
                    form: v,
                    autoComplete: P,
                    maxOptionsVisible: M = 5,
                    fitContent: U = !1,
                    options: w,
                    formatOption: G,
                    onSelectionChange: x,
                    value: k,
                    wrapTags: F = !1,
                    variant: B = "default",
                    ...V
                } = e,
                H = r.useRef(null),
                { fieldProps: j } = (0, _.n)(V),
                { id: W, required: Y, label: K, disabled: $ } = j,
                {
                    isOpen: z,
                    setIsOpen: X,
                    refs: q,
                    floatingStyles: Q,
                    getReferenceProps: Z,
                    getFloatingProps: J,
                    transitionStyles: ee,
                } = (0, S.G)(),
                et = r.useId(),
                { options: en, groups: ei, loading: er } = (0, T.K)({ active: z, options: w, renderOption: G }),
                ea = r.useRef(null),
                es = r.useRef(null),
                [el, eo] = r.useState(null),
                ed = null != el ? (0, N.ZN)(et, el) : void 0,
                ec = r.useRef(!1),
                eu = r.useRef(!1),
                e_ = y ?? "multiple" !== n,
                eE = Array.isArray(k) ? k.length > 0 : null != k,
                eA = $ || a,
                { measuredWidth: ef, itemsForMeasurement: eh } = (function (e, t) {
                    let { ref: n, width: a } = (0, l.Ay)(),
                        s = r.useId();
                    return {
                        measuredWidth: a,
                        itemsForMeasurement: r.useMemo(
                            () =>
                                (0, i.jsx)("div", {
                                    ref: n,
                                    style: {
                                        position: "absolute",
                                        visibility: "hidden",
                                        pointerEvents: "none",
                                        width: "max-content",
                                    },
                                    "aria-hidden": "true",
                                    children: (0, i.jsx)(A.q, {
                                        id: `measurement-${s}`,
                                        required: !1,
                                        items: e,
                                        selectionMode: t,
                                        selectedItems: [],
                                        onSelectionChange: () => {},
                                        shouldFocusWrap: !1,
                                        renderListItem: (e) => (0, i.jsx)(m.c, { ...e }),
                                    }),
                                }),
                            [e, t, s, n],
                        ),
                    };
                })(en, n),
                eI = r.useCallback(() => {
                    eA || X(!z);
                }, [eA, X, z]),
                ep = r.useCallback(
                    (e) => {
                        z && 0 === e.button && e.preventDefault();
                    },
                    [z],
                ),
                em = r.useCallback(() => {
                    (X(!1), ea.current?.focus());
                }, [X]),
                eg = r.useCallback(() => {
                    !1 !== I && ("multiple" === n ? x([]) : x(null), ea.current?.focus());
                }, [x, n, I]);
            r.useEffect(() => {
                h && ea.current?.focus();
            }, [h]);
            let eT = r.useRef(null),
                eS = r.useCallback(
                    (e) => {
                        if (!eT.current?.contains(e.relatedTarget)) {
                            if (eu.current) {
                                eu.current = !1;
                                return;
                            }
                            if (z && "single" === n && null != el) {
                                let e = en[el];
                                null != e && !0 !== e.disabled && x(e.value);
                            }
                            z && X(!1);
                        }
                    },
                    [z, n, el, en, x, X],
                ),
                eN = r.useMemo(() => {
                    let e = Array.isArray(k) ? k : [k];
                    return en.filter((t) => (0, N.fI)(t.value, e));
                }, [k, en]),
                eC = r.useCallback(
                    (e) => {
                        if (eA) return;
                        let t = Array.from(e);
                        ("multiple" === n && t.length < 1
                            ? x([])
                            : "multiple" === n
                              ? x(t.map((e) => e.value))
                              : x(t[0]?.value),
                            e_ && z && em());
                    },
                    [eA, n, x, e_, em, z],
                ),
                { activeIndex: eO, handleKeyDown: eR } = (0, A.l)(!0, en),
                ey = r.useRef(null);
            r.useEffect(() => {
                let e = eO !== ey.current;
                ((ey.current = eO), null != eO && e && (eo(eO), z || ((ec.current = !0), X(!0))));
            }, [eO, z, X]);
            let eL = r.useCallback(
                    (e) => {
                        if (eA) return;
                        let t = en.length;
                        switch (e.key) {
                            case "ArrowDown":
                            case "PageDown": {
                                let n = "PageDown" === e.key ? 10 : 1;
                                if (0 === t) return;
                                if ((e.preventDefault(), !z || e.altKey)) {
                                    z || X(!0);
                                    return;
                                }
                                eo((e) => {
                                    if (null === e) return 0;
                                    let i = e + n;
                                    return i >= t && L ? 0 : Math.min(i, t - 1);
                                });
                                break;
                            }
                            case "ArrowUp":
                            case "PageUp": {
                                let n = "PageUp" === e.key ? 10 : 1;
                                if (0 === t) return;
                                if ((e.preventDefault(), e.altKey && z)) {
                                    if (null != el) {
                                        let e = en[el];
                                        if (null != e && !0 !== e.disabled) {
                                            eC([e]);
                                            break;
                                        }
                                    }
                                    em();
                                    break;
                                }
                                if (!z) return void X(!0);
                                eo((e) => {
                                    if (null === e) return 0;
                                    let i = e - n;
                                    return i < 0 && L ? t - 1 : Math.max(i, 0);
                                });
                                break;
                            }
                            case "Enter":
                            case " ":
                                if ((e.preventDefault(), e.stopPropagation(), !z)) return void X(!0);
                                if (null == el || el > t - 1) return;
                                {
                                    let e = en[el];
                                    if (null == e || !0 === e.disabled) return;
                                    eC("single" === n ? [e] : (0, N.qH)(n, eN, e));
                                }
                                break;
                            case "Home":
                                if ((e.preventDefault(), 0 === t)) return;
                                (eo(0), z || ((ec.current = !0), X(!0)));
                                break;
                            case "End":
                                if ((e.preventDefault(), 0 === t)) return;
                                (eo(t - 1), z || ((ec.current = !0), X(!0)));
                                break;
                            case "Tab":
                                if (z && "single" === n && null != el) {
                                    let e = en[el];
                                    null != e && !0 !== e.disabled && x(e.value);
                                }
                                ((eu.current = !0), X(!1));
                                break;
                            case "ArrowLeft":
                                (e.preventDefault(), H.current?.firstChild?.focus());
                                break;
                            case "ArrowRight":
                                (e.preventDefault(), H.current?.lastChild?.focus());
                                break;
                            case "Backspace":
                                eE && (e.preventDefault(), H.current?.lastChild?.focus());
                                break;
                            case "Escape":
                                z
                                    ? (e.preventDefault(), e.stopPropagation(), em())
                                    : eE && I && (e.preventDefault(), e.stopPropagation(), eg());
                                break;
                            default:
                                eR(e);
                        }
                    },
                    [eA, z, en, L, n, eN, el, x, eC, em, eg, eR, eE, I, X],
                ),
                eb = r.useMemo(() => {
                    if (!R || U)
                        return `${Math.max(ef ?? 200, 200) * ("multiple" === n ? 1.5 : 1) + 24 * !!I + 36 + 12}px`;
                }, [R, U, ef, n, I]),
                eD = "multiple" === n && eN.length > 0,
                ev = r.useRef(null);
            r.useEffect(() => {
                (clearTimeout(ev.current),
                    eD &&
                        !F &&
                        (ev.current = setTimeout(() => {
                            H.current?.lastElementChild?.scrollIntoView({
                                behavior: "smooth",
                                inline: "end",
                                block: "end",
                            });
                        }, 10)));
            }, [eN, eD, F]);
            let eP = (0, o.A)(es, q.setReference),
                eM = r.useCallback(
                    (e) => {
                        if (eA) return;
                        let t = Array.from(e)[0],
                            n = eN.filter((e) => e.id !== t);
                        (eC(n), 0 === n.length && ea.current?.focus());
                    },
                    [eC, eN, eA],
                ),
                eU = Math.max(
                    en.findIndex((e) => e.id === eN[eN.length - 1]?.id),
                    0,
                ),
                ew = r.useRef(!1);
            r.useEffect(() => {
                er || !z || ew.current
                    ? z || ((ew.current = !1), eo(null), (ec.current = !1))
                    : ((ew.current = !0),
                      ec.current || eo(en.length > 0 ? eU : null),
                      (ec.current = !1),
                      ea.current?.focus());
            }, [er, z, eU, en.length]);
            let eG = (0, c.r)(d.A.modules.select.MAX_WIDTH),
                ex = r.useMemo(
                    () =>
                        U && null != eb
                            ? { horizontalControlColumnWidth: eb }
                            : { horizontalControlColumnWidth: `min(${eG}px, auto)` },
                    [U, eb, eG],
                );
            return (0, i.jsx)(_.D, {
                ...j,
                "data-mana-component": "select",
                layoutConfig: ex,
                children: (e) =>
                    (0, i.jsx)("div", {
                        ref: eT,
                        style: { width: R ? "100%" : `minmax(${eb}px, 100%)` },
                        children: (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(g.p, {
                                    ref: eP,
                                    disabled: $,
                                    readOnly: a,
                                    loading: er,
                                    clearable: I,
                                    fullWidth: R,
                                    isOpen: z,
                                    isInert: eA,
                                    hasValue: eE,
                                    hasError: e?.errorMessageId != null,
                                    handleToggle: eI,
                                    handleClear: eg,
                                    variant: B,
                                    ...Z(),
                                    children: (0, i.jsxs)(u.s, {
                                        "aria-label": K,
                                        buttonRef: ea,
                                        buttonProps: {
                                            ...(null != W ? { id: W } : {}),
                                            style: { marginLeft: -4 },
                                            role: "combobox",
                                            "aria-haspopup": "listbox",
                                            "aria-controls": z ? et : void 0,
                                            "aria-expanded": z,
                                            "aria-activedescendant": ed,
                                            "aria-errormessage": e?.errorMessageId,
                                            "aria-invalid": e?.errorMessageId != null,
                                            "aria-required": Y,
                                            children: (0, i.jsx)(E.A, { children: eN.map((e) => e.label).join(", ") }),
                                        },
                                        focusProps: { ringTarget: es },
                                        className: s()(C.L5, { [C.kj]: F, [C.M8]: "multiple" === n }),
                                        onClick: eI,
                                        onMouseDown: ep,
                                        onKeyDown: eL,
                                        onBlur: eS,
                                        "aria-describedby": e?.describedById,
                                        children: [
                                            (0, i.jsxs)(E.A, { children: [K, ", "] }),
                                            (0, i.jsx)(O, {
                                                tagGroupRef: H,
                                                placeholder: b,
                                                selectionMode: n,
                                                selectedItems: eN,
                                                onRemove: eM,
                                            }),
                                        ],
                                    }),
                                }),
                                (0, i.jsx)(p.H, {
                                    name: D,
                                    form: v,
                                    disabled: eA,
                                    autoComplete: P,
                                    selectionMode: n,
                                    selectedItems: eN,
                                    onSelectionChange: eC,
                                    listItems: en,
                                }),
                                (!R || U) && eh,
                                !eA &&
                                    z &&
                                    (0, i.jsx)("div", {
                                        ref: q.setFloating,
                                        className: C.S_,
                                        ...J(),
                                        style: { ...Q, ...ee },
                                        children: (0, i.jsx)(A.q, {
                                            id: et,
                                            tabIndex: -1,
                                            required: Y,
                                            items: en,
                                            groups: ei,
                                            selectionMode: n,
                                            selectedItems: eN,
                                            onSelectionChange: eC,
                                            shouldFocusWrap: L,
                                            activeDescendantIndex: el,
                                            renderListItem: (e) => (0, i.jsx)(m.c, { ...e }),
                                            maxVisibleItems: M,
                                            loading: er,
                                        }),
                                    }),
                            ],
                        }),
                    }),
            });
        },
    },
);
