var t = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(896170),
    o = n(52724),
    u = n(116903),
    c = n(837381),
    d = n(602034),
    f = n(66455),
    m = n(172218),
    p = n(452027),
    h = n(668639),
    g = n(900797),
    b = n(847374),
    x = n(862301),
    v = n(559106),
    y = n(939249),
    w = n(789645),
    C = n(890497),
    j = n(289873),
    N = n(475825),
    P = n(658675),
    k = n(628284),
    I = n(140735),
    S = n(862482),
    D = n(863610),
    E = n(265872),
    O = n(834730),
    A = n(765671),
    F = n(194498),
    q = n(146587),
    R = n(980148);
let T = { keys: ["label"] };
function L(e) {
    return e.label;
}
let M = function (e) {
    let {
            options: l,
            value: n,
            onChange: r,
            clearable: o = !1,
            multi: d = !1,
            closeOnSelect: C = !0,
            onOpen: j,
            onClose: N,
            placeholder: P = q.intl.string(q.t.XqMe3N),
            wrapperClassName: k,
            className: I,
            isDisabled: S = !1,
            isProcessing: O = !1,
            maxVisibleItems: F = 7,
            autoFocus: M = !1,
            popoutPosition: V = "bottom",
            popoutWidth: U,
            filter: Q = !0,
            debounceTime: X,
            renderOptionLabel: z = L,
            onSearchChange: W,
            renderOptionPrefix: Y = () => null,
            renderOptionSuffix: G = () => null,
            "aria-describedby": J,
            "aria-invalid": Z,
            "aria-labelledby": ee,
            "aria-required": el,
            inputClassNames: en,
            onBlur: et,
            onFocus: ei,
            matchSorterOptions: er,
            clearQueryOnSelect: ea = !1,
            hidePills: es,
            renderCustomPill: eo,
            customPillContainerClassName: eu,
            ref: ec,
            ...ed
        } = e,
        { fieldProps: ef, props: em } = (0, p.n)(ed),
        { ref: ep, width: eh } = (0, A.Ay)(),
        { titleId: eg, errorId: eb, error: ex } = (0, h.xW)(),
        { ref: ev, width: ey } = (0, A.Ay)(),
        ew = i.useRef(null),
        [eC, ej] = i.useState(null),
        [eN, eP] = i.useState(!1),
        [ek, eI] = i.useState(null),
        [eS, eD] = i.useState(!1);
    S && eN && eP(!1);
    let eE = i.useRef(null),
        eO = i.useRef(null),
        {
            options: eA,
            loading: eF,
            onQueryChange: eq,
        } = (function (e) {
            let { active: l, loadableOptions: n, debounceTime: t } = e,
                r = "function" == typeof n,
                [a, s] = i.useState({ options: r ? [] : n, query: "", debouncedQuery: "", loading: !1 }),
                { options: o, loading: u, query: c, debouncedQuery: d } = a,
                f = i.useCallback((e) => s((l) => ({ ...l, loading: r, query: e, debouncedQuery: e })), [r]);
            return (
                i.useEffect(() => {
                    l && f("");
                }, [l, f]),
                i.useEffect(() => {
                    let e;
                    return (
                        r
                            ? (s((e) => ({ ...e, loading: !0, debouncedQuery: null })),
                              (e = setTimeout(() => {
                                  f(c);
                              }, t ?? 500)))
                            : f(c),
                        () => {
                            clearTimeout(e);
                        }
                    );
                }, [r, c, t, f]),
                i.useEffect(() => {
                    let e = !1;
                    return (
                        l &&
                            null !== d &&
                            ("function" == typeof n ? n(d) : Promise.resolve(n)).then((l) => {
                                e || s((e) => ({ ...e, options: l, loading: !1 }));
                            }),
                        () => {
                            e = !0;
                        }
                    );
                }, [l, n, d]),
                {
                    options: o,
                    loading: u,
                    onQueryChange: i.useCallback((e) => {
                        s((l) => ({ ...l, query: e }));
                    }, []),
                }
            );
        })({ active: eN, loadableOptions: l, debounceTime: X }),
        eR = i.useMemo(
            () =>
                null == n
                    ? []
                    : (Array.isArray(n) ? n : [n])
                          .map((e) =>
                              "object" == typeof e && (null == e || "value" in e) ? e : eA.find((l) => l.value === e),
                          )
                          .filter(Boolean),
            [eA, n],
        ),
        eT = i.useMemo(() => eR.map((e) => e.value), [eR]),
        eL = eR[eR.length - 1],
        eM = (0, f.A)(eL),
        eK = i.useId(),
        eV = i.useId(),
        eB = i.useCallback(
            (e) => {
                eN === e || S || (eP(e), e ? j?.() : N?.());
            },
            [S, N, j, eN],
        ),
        e_ = i.useCallback(
            (e) => {
                eN && !e && eB(!1);
            },
            [eB, eN],
        ),
        eU = (0, m.K)(e_);
    i.useImperativeHandle(ec, () => ({
        close() {
            eB(!1);
        },
    }));
    let eQ = i.useCallback((e, l) => {
            let n = document.querySelector(e),
                t = eE.current;
            (ej(l), null != t && null != n && t.scrollIntoViewNode({ node: n }));
        }, []),
        e$ = i.useCallback(
            () =>
                new Promise((e) => {
                    let l = eE.current;
                    if (null == l) return e();
                    l.scrollToTop({ callback: () => requestAnimationFrame(() => e()) });
                }),
            [],
        ),
        eH = i.useCallback(
            () =>
                new Promise((e) => {
                    let l = eE.current;
                    if (null == l) return e();
                    l.scrollToBottom({ callback: () => requestAnimationFrame(() => e()) });
                }),
            [],
        ),
        eX = (0, u.Ay)({
            id: eV,
            defaultFocused: null != eL ? String(eL.value) : void 0,
            scrollToStart: e$,
            scrollToEnd: eH,
            isEnabled: eN,
            wrap: !0,
            useVirtualFocus: !0,
            setFocus: eQ,
            disableClickOnSpace: !0,
        }),
        ez = (0, f.A)(eX),
        eW = (0, f.A)(eA);
    (i.useEffect(() => {
        let e = eW.current,
            l = eM.current;
        eN &&
            null != l &&
            !eF &&
            requestAnimationFrame(() => {
                let n = eE.current,
                    t = e.indexOf(l);
                n?.scrollToIndex({ section: 0, row: t });
            });
    }, [eN, eF, eW, eM]),
        i.useEffect(() => {
            eN && ew.current?.scrollIntoView();
        }, [eN]),
        i.useEffect(() => {
            let e = ez.current;
            if (eN && !eF) {
                let l = ew.current;
                if (null != l) {
                    l.focus();
                    let { value: e } = l;
                    ((l.value = " "), (l.value = e));
                }
                ej(e.focusedItemId() ?? null);
            } else {
                let l = eM.current,
                    n = null != l ? String(l.value) : null;
                (e.setFocus(n), ej(null));
            }
        }, [eN, eF, ez, eM]),
        i.useLayoutEffect(() => {
            eN || (d ? eI("") : null != eL && eI(eL.label));
        }, [d, eL, eN]),
        i.useLayoutEffect(() => {
            d && eI("");
        }, [d, eR.length]));
    let eY = i.useCallback(
        function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            if (S) return;
            if (null == e) return void r(d ? [] : void 0);
            let i = "function" == typeof l,
                a = i ? eA.find((l) => l.value === e) : e;
            if (d) {
                let l = n ?? [];
                (l.some((l) => (i ? l.value : l) === e) ? r(l.filter((l) => (i ? l.value : l) !== e)) : r([...l, a]),
                    t && ew.current?.focus());
            } else r(a);
            (ej(null), (!d || C) && eB(!1), eD(!1), ea && eI(""));
        },
        [S, l, eA, d, C, ea, r, n, eB],
    );
    i.useLayoutEffect(() => {
        M && ew.current?.focus();
    }, [M]);
    let eG = i.useCallback(() => {
            S || (eI(""), eY(null), eB(!0));
        }, [S, eY, eB]),
        eJ = i.useCallback(
            (e) => {
                switch (e.key) {
                    case "Escape":
                        eN && (e.stopPropagation(), eB(!1));
                        break;
                    case "ArrowDown":
                    case "ArrowUp":
                        eB(!0);
                }
            },
            [eB, eN],
        ),
        eZ = eA;
    (eS && null != ek && !1 !== Q && (eZ = "function" == typeof Q ? Q(eA, ek) : (0, s.Ht)(eA, ek, er ?? T)),
        i.useEffect(() => {
            let e = eE.current;
            e?.scrollToTop();
        }, [ek]),
        i.useEffect(() => {
            !eF && eS && null !== ek && requestAnimationFrame(() => eX.focusFirstVisibleItem());
        }, [eF, eS, ek, eX]));
    let e0 = d ? H : $,
        e1 = i.useRef(null),
        { focusPreviousItem: e4, focusNextItem: e8 } = B(e1, ew, eR);
    return (0, t.jsxs)(c.hD, {
        navigator: eX,
        children: [
            (0, t.jsx)(E.Y, {
                targetElementRef: eO,
                spacing: 0,
                animation: E.Y.Animation.NONE,
                shouldShow: eN,
                onRequestClose: () => eB(!1),
                layerContext: em.popoutLayerContext,
                renderPopout: (e) => {
                    let { closePopout: l, position: n, updatePosition: i } = e;
                    return (0, t.jsx)(K, {
                        loading: eF,
                        multi: !!d,
                        listRef: eE,
                        listId: eK,
                        maxVisibleItems: F,
                        width: null != U && "auto" !== U ? U : ey,
                        selectedValues: eT,
                        closePopout: l,
                        onSelect: eY,
                        closeOnSelect: C,
                        options: eZ,
                        activeDescendant: eC,
                        renderOptionLabel: z,
                        updatePosition: i,
                        popoutPosition: n,
                        renderOptionPrefix: Y,
                        renderOptionSuffix: G,
                    });
                },
                position: V,
                children: (e, l) => {
                    let { "aria-expanded": n, "aria-controls": i } = e,
                        { isShown: r } = l,
                        s = r ? g.ChevronSmallUpIcon : b.ChevronSmallDownIcon,
                        { ref: u, onKeyDown: c } = eX.containerProps;
                    function f(e) {
                        (em.onKeyDown?.(e), c(e), eJ(e));
                    }
                    return (0, t.jsx)(p.D, {
                        ...ef,
                        children: (e) => {
                            let l = e?.controlId;
                            return (0, t.jsxs)(x.F, {
                                as: "div",
                                disabled: S,
                                ref: eO,
                                className: a()(k, R.iE),
                                containerClassName: I,
                                style: { "--icons-width": `${eh}px` },
                                onBlur: (e) => {
                                    eO.current?.contains(e.relatedTarget) ||
                                        eE.current?.getScrollerNode()?.contains(e.relatedTarget) ||
                                        (d || null == eL || eI(eL.label), eD(!1), eB(!1), et?.(e));
                                },
                                children: [
                                    (0, t.jsx)(v.vN, {
                                        ringTarget: ev,
                                        focusTarget: ew,
                                        offset: 4,
                                        children: (0, t.jsx)("div", {
                                            onClick: S
                                                ? void 0
                                                : (e) => {
                                                      (e.stopPropagation(), e.preventDefault(), eI(""), eB(!0));
                                                  },
                                            onMouseDown: (e) => {
                                                e.preventDefault();
                                            },
                                            ref: (e) => {
                                                ((ev.current = e), (eU.current = e));
                                            },
                                            className: a()(R.Lt, R.Vk, { [R.m3]: d }),
                                            children: (0, t.jsx)("div", {
                                                className: a()(R.Uq, { [R.m3]: d }),
                                                children: (0, t.jsx)(e0, {
                                                    query: ek,
                                                    selectedOptions: eR,
                                                    loading: eF,
                                                    renderOptionPrefix: Y,
                                                    renderOptionSuffix: G,
                                                    isDisabled: S,
                                                    isEditing: eS,
                                                    isProcessing: O,
                                                    inputRef: ew,
                                                    "aria-describedby": J ?? e?.describedById,
                                                    "aria-errormessage": e?.errorMessageId ?? eb,
                                                    "aria-invalid": Z ?? (e?.errorMessageId != null || null != ex),
                                                    "aria-required": el ?? ef.required,
                                                    "aria-labelledby": ee ?? eg,
                                                    "aria-expanded": n,
                                                    setInputRef: (e) => {
                                                        ((u.current = e), (ew.current = e));
                                                    },
                                                    onFocus: (e) => {
                                                        (ew.current?.setSelectionRange(0, ek?.length ?? 0), ei?.(e));
                                                    },
                                                    onChange: (e) => {
                                                        (eq(e), W?.(e), eI(e), eB(!0), eD(!0));
                                                    },
                                                    onKeyDown: f,
                                                    activeDescendant: eC,
                                                    placeholder: P,
                                                    inputId: l,
                                                    listboxId: eK,
                                                    navigatorId: eV,
                                                    selectValue: function (e) {
                                                        let l =
                                                            !(arguments.length > 1) ||
                                                            void 0 === arguments[1] ||
                                                            arguments[1];
                                                        eY(e, l);
                                                    },
                                                    inputClassNames: en,
                                                    hidePills: es,
                                                }),
                                            }),
                                        }),
                                    }),
                                    (0, t.jsx)("div", {
                                        className: a()(R.Pt, R._q, { [R.m3]: d }),
                                        ref: ep,
                                        children: O
                                            ? (0, t.jsx)(D.n, { dotRadius: 3.5, themed: !0 })
                                            : (0, t.jsxs)(t.Fragment, {
                                                  children: [
                                                      o && ((null != ek && "" !== ek) || eR.length > 0)
                                                          ? (0, t.jsx)(y.D, {
                                                                "aria-label": q.intl.string(q.t.VkKicb),
                                                                "aria-controls": l,
                                                                "aria-disabled": S,
                                                                tabIndex: S ? -1 : 0,
                                                                onClick: eG,
                                                                children: (0, t.jsx)(w.XSmallIcon, {
                                                                    size: "xs",
                                                                    color: "currentColor",
                                                                    className: R.IU,
                                                                }),
                                                            })
                                                          : null,
                                                      (0, t.jsx)(y.D, {
                                                          "aria-label": eN
                                                              ? q.intl.string(q.t.cpT0Cq)
                                                              : q.intl.string(q.t["3xjX0U"]),
                                                          "aria-controls": l,
                                                          "aria-disabled": S,
                                                          tabIndex: S ? -1 : 0,
                                                          onClick: () => {
                                                              eB(!eN);
                                                          },
                                                          children: (0, t.jsx)(s, { className: R.vP, size: "sm" }),
                                                      }),
                                                  ],
                                              }),
                                    }),
                                ],
                            });
                        },
                    });
                },
            }),
            eR.length > 0 &&
                null != eo &&
                (0, t.jsx)("div", {
                    children: (0, t.jsx)(_, {
                        isDisabled: S,
                        listRef: e1,
                        selectedOptions: eR,
                        selectValue: function (e) {
                            let l = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                            eY(e, l);
                        },
                        focusNextItem: e8,
                        focusPreviousItem: e4,
                        renderCustomPill: eo,
                        customPillContainerClassName: eu,
                    }),
                }),
        ],
    });
};
function K(e) {
    let {
            onSelect: l,
            closePopout: n,
            selectedValues: r,
            options: s,
            width: o,
            maxVisibleItems: u,
            activeDescendant: d,
            listRef: f,
            listId: m,
            renderOptionLabel: p,
            updatePosition: h,
            loading: g = !1,
            multi: b,
            popoutPosition: x,
            closeOnSelect: v,
            renderOptionPrefix: y = () => null,
            renderOptionSuffix: w = () => null,
        } = e,
        C = i.useRef(null),
        P = i.useCallback(
            (e) => {
                (l(e), v && n());
            },
            [v, n, l],
        );
    return ((0, F.A)(h), g)
        ? (0, t.jsx)("div", {
              "aria-busy": !0,
              className: a()(R.SW, R.Lq, { [R.O3]: "top" === x }),
              style: { width: o },
              children: (0, t.jsx)(j.y, { itemClassName: R.S, type: j.t.PULSING_ELLIPSIS }),
          })
        : 0 === s.length
          ? (0, t.jsx)("div", {
                className: a()(R.SW, R.wV, { [R.O3]: "top" === x }),
                style: { width: o },
                children: (0, t.jsx)(O.E, {
                    color: "text-muted",
                    variant: "body-md/normal",
                    children: q.intl.string(q.t["Xe+fJM"]),
                }),
            })
          : (0, t.jsx)(c.PR, {
                children: (e) => {
                    let { ref: l, onKeyDown: n, ...i } = e;
                    return (0, t.jsx)(N.Ei, {
                        className: a()(R.SW, R.HJ, { [R.a_]: s.length <= u, [R.O3]: "top" === x }),
                        style: { width: o, maxHeight: 44 * u },
                        ref: (e) => {
                            f.current = e;
                            let n = e?.getScrollerNode() ?? null;
                            ((C.current = n), (l.current = n));
                        },
                        ...i,
                        role: void 0,
                        innerRole: "listbox",
                        innerAriaMultiselectable: b,
                        innerId: m,
                        rowHeight: 44,
                        sections: [s.length],
                        sectionHeight: 0,
                        renderRow: (e) => {
                            let { row: l } = e,
                                n = s[l],
                                i = p(n);
                            return (0, t.jsx)(
                                U,
                                {
                                    multi: b,
                                    "aria-posinset": l,
                                    "aria-setsize": s.length,
                                    isSelected: r.includes(n.value),
                                    isFocused: d === String(n.value),
                                    value: n.value,
                                    label: i,
                                    onSelect: P,
                                    prefix: y(n, { inPill: !1, inDropdown: !0 }),
                                    suffix: w(n, { inPill: !1, inDropdown: !0 }),
                                },
                                n.key ?? l,
                            );
                        },
                        renderSection: () => null,
                    });
                },
            });
}
function V(e, l) {
    if (null == e || null == l) return !1;
    let n = Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_FOLLOWING;
    return (e.compareDocumentPosition(l) & n) === n;
}
function B(e, l, n) {
    let t = i.useMemo(
            () =>
                (0, o.C)({
                    getFocusableElements() {
                        let l = e.current;
                        return null != l ? Array.from(l.querySelectorAll("[data-option-pill-value]")) : [];
                    },
                    getActiveElement: () => e?.current?.ownerDocument?.activeElement,
                }),
            [n, e],
        ),
        r = i.useCallback((l) => l === e.current?.ownerDocument?.activeElement, [e]),
        a = i.useCallback(
            async function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                    n = await t.getPreviousFocusableElement({ wrap: !e });
                return e && ((null == n || r(n)) && (n = await t.getNextFocusableElement()), null == n || r(n))
                    ? l.current?.focus()
                    : n?.focus();
            },
            [t, r, l],
        );
    return {
        focusPreviousItem: a,
        focusNextItem: i.useCallback(
            async function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                    n = await t.getNextFocusableElement({ wrap: !e });
                return e && ((null == n || r(n)) && (n = await t.getPreviousFocusableElement()), null == n || r(n))
                    ? l.current?.focus()
                    : n?.focus();
            },
            [t, r, l],
        ),
        focusLastItem: i.useCallback(async () => {
            let e = await t.getLastFocusableElement();
            return e?.focus();
        }, [t]),
    };
}
function _(e) {
    let {
            isDisabled: l,
            selectedOptions: n,
            selectValue: r,
            listRef: a,
            focusPreviousItem: s,
            focusNextItem: o,
            renderOptionSuffix: u,
            renderOptionPrefix: c,
            renderCustomPill: d,
            customPillContainerClassName: f,
        } = e,
        m = null != d,
        p = i.useCallback(
            (e) => {
                if (null != a.current)
                    switch (e.key) {
                        case "ArrowRight":
                            return (e.stopPropagation(), e.preventDefault(), o());
                        case "ArrowLeft":
                            return (e.stopPropagation(), e.preventDefault(), s());
                    }
            },
            [a, s, o],
        ),
        [h, g] = i.useState(null);
    return (0, t.jsx)("ul", {
        className: m ? f : R.I6,
        ref: a,
        onKeyDown: p,
        onFocus: (e) => {
            let l = e.target;
            null != a.current && V(a.current, l) && g(l.getAttribute("data-option-pill-value"));
        },
        onBlur: (e) => {
            let l = e.relatedTarget;
            V(a.current, l) || g(null);
        },
        children: n.map((e, n) =>
            (0, t.jsx)(
                "li",
                {
                    className: m ? void 0 : R.kf,
                    children: (0, t.jsx)(z, {
                        disabled: l,
                        isCustomPill: m,
                        option: e,
                        focused: null == h ? 0 === n : h === String(e.value),
                        onClick: () => r(e.value),
                        renderOptionPrefix: c,
                        renderOptionSuffix: u,
                        onKeyDown: async (l) => {
                            "Backspace" === l.key
                                ? (await s(!0), r(e.value, !1))
                                : "Delete" === l.key && (await o(!0), r(e.value, !1));
                        },
                        children: m ? d(e) : (0, t.jsx)("div", { className: R.Qs, children: e.label }),
                    }),
                },
                e.key ?? `${e.label}-${e.value}`,
            ),
        ),
    });
}
function U(e) {
    let { value: l, label: n, prefix: i, suffix: r, onSelect: s, isSelected: o, isFocused: u, multi: d, ...f } = e,
        m = (0, c.rm)(String(l));
    return (0, t.jsxs)(y.D, {
        tag: "li",
        style: { height: 44 },
        focusProps: { enabled: !1 },
        className: a()(R.uK, { [R.in]: u, [R.m3]: d }),
        onClick: () => s(l),
        ...m,
        ...f,
        "aria-selected": o,
        id: m["data-list-item-id"],
        "data-searchable-select-option": !0,
        role: "option",
        children: [
            (0, t.jsxs)("div", { className: R.Qs, children: [n, "\xa0"] }),
            null != i && (0, t.jsx)("div", { className: R.Pl, children: i }),
            " ",
            null != r && (0, t.jsx)("div", { className: R.ei, children: r }),
            " ",
            (0, t.jsx)(Q, { isSelected: o, multi: d }),
        ],
    });
}
function Q(e) {
    let { isSelected: l, multi: n } = e;
    return n
        ? (0, t.jsx)(P.P, { checked: l })
        : l
          ? (0, t.jsx)(k.CircleCheckIcon, {
                size: "custom",
                color: "currentColor",
                "aria-hidden": !0,
                secondaryColor: "white",
                className: R.Dt,
                width: 24,
                height: 24,
            })
          : null;
}
function $(e) {
    let { selectedOptions: l, renderOptionPrefix: n, renderOptionSuffix: i, ...r } = e,
        a = l[0],
        s = n?.(a ?? null, { inPill: !1, inDropdown: !1 }),
        o = i?.(a ?? null, { inPill: !1, inDropdown: !1 });
    return (0, t.jsxs)(t.Fragment, {
        children: [
            null != s ? (0, t.jsx)("div", { "aria-hidden": !0, children: s }) : null,
            (0, t.jsx)(X, { selectedOptions: l, ...r }),
            null != o ? (0, t.jsx)("div", { "aria-hidden": !0, children: o }) : null,
        ],
    });
}
function H(e) {
    let {
            query: l,
            placeholder: n,
            selectedOptions: r,
            selectValue: s,
            onKeyDown: o,
            isEditing: u,
            isDisabled: c,
            isProcessing: d,
            inputRef: f,
            renderOptionPrefix: m,
            renderOptionSuffix: p,
            inputClassNames: h,
            hidePills: g,
            ...b
        } = e,
        x = Math.max(n.length, (l ?? "").length),
        v = i.useRef(null),
        { focusPreviousItem: y, focusNextItem: w, focusLastItem: C } = B(v, f, r);
    return (0, t.jsxs)(t.Fragment, {
        children: [
            r.length > 0 &&
                !g &&
                (0, t.jsx)(_, {
                    isDisabled: c,
                    listRef: v,
                    selectedOptions: r,
                    renderOptionPrefix: m,
                    renderOptionSuffix: p,
                    selectValue: s,
                    focusNextItem: w,
                    focusPreviousItem: y,
                }),
            (0, t.jsx)(X, {
                style: { width: `${x}ch` },
                className: a()(R.m3, h),
                query: l,
                placeholder: n,
                selectValue: s,
                selectedOptions: r,
                hidePills: g,
                isEditing: u,
                isDisabled: c,
                isProcessing: d,
                inputRef: f,
                onKeyDown: (e) => {
                    ["ArrowLeft", "Backspace"].includes(e.key) && ("" === l || null == l) && r.length > 0 ? C() : o(e);
                },
                ...b,
            }),
        ],
    });
}
function X(e) {
    let {
        query: l,
        inputId: n,
        "aria-describedby": i,
        "aria-invalid": r,
        "aria-required": s,
        "aria-labelledby": o,
        "aria-expanded": u,
        isDisabled: c,
        listboxId: f,
        activeDescendant: m,
        navigatorId: p,
        onChange: h,
        onFocus: g,
        setInputRef: b,
        isEditing: x,
        onKeyDown: v,
        placeholder: y,
        isProcessing: w,
        loading: C,
        style: j,
        className: N,
        selectedOptions: P,
        hidePills: k,
    } = e;
    return (0, t.jsx)("input", {
        role: "combobox",
        id: n,
        "aria-haspopup": "listbox",
        "aria-invalid": r,
        "aria-labelledby": o,
        "aria-autocomplete": "list",
        "aria-expanded": u,
        "aria-describedby": i,
        "aria-disabled": c,
        "aria-controls": f,
        "aria-required": s,
        "aria-busy": C || w,
        style: j ?? {},
        "aria-activedescendant": null != m ? (0, d.t$)(p, m) : "",
        disabled: c,
        value: l ?? "",
        onChange: (e) => {
            h(e.target.value);
        },
        onFocus: g,
        className: a()(R.Rt, N, { [R.Dy]: x, [R.r9]: c }),
        onKeyDown: v,
        placeholder: "" !== (l ?? "").trim() || (P.length > 0 && !k) ? void 0 : y,
        ref: b,
    });
}
function z(e) {
    let {
            disabled: l,
            option: n,
            focused: i,
            onClick: r,
            onKeyDown: a,
            renderOptionPrefix: s,
            renderOptionSuffix: o,
            children: u,
            isCustomPill: c,
        } = e,
        d = !c && s?.(n, { inPill: !0, inDropdown: !1 }),
        f = !c && o?.(n, { inPill: !0, inDropdown: !1 });
    return (0, t.jsx)(v.vN, {
        offset: 3,
        children: (0, t.jsxs)(S.$n, {
            "data-migration-pending": !0,
            disabled: l,
            look: S.$n.Looks.BLANK,
            tabIndex: !l && i ? 0 : -1,
            "data-option-pill-value": n.value,
            className: R.Nm,
            innerClassName: c ? null : R.xP,
            onClick: () => r?.(n.value),
            onKeyDown: a,
            children: [
                u,
                null != d && (0, t.jsx)("div", { className: R.Pl, children: d }),
                " ",
                null != f && (0, t.jsx)("div", { className: R.ei, children: f }),
                (0, t.jsx)(I.A, { children: q.intl.string(q.t.N86XcP) }),
                !c &&
                    (0, t.jsx)(w.XSmallIcon, {
                        size: "custom",
                        color: "currentColor",
                        className: R.gU,
                        width: 14,
                        height: 14,
                    }),
            ],
        }),
    });
}
n.d(
    l,
    {},
    {
        p: function (e) {
            let {
                    id: l,
                    options: n,
                    required: r,
                    disabled: a,
                    isDisabled: s,
                    value: o,
                    multi: u,
                    clearable: c,
                    closeOnSelect: d = !0,
                    filter: f,
                    matchSorterOptions: m,
                    placeholder: h,
                    "aria-required": g,
                    onChange: b,
                    onSearchChange: x,
                    onKeyDown: v,
                    onFocus: y,
                    onBlur: w,
                    debounceTime: j,
                    hidePills: N,
                    renderOptionLabel: P,
                    renderOptionPrefix: k,
                    renderOptionSuffix: I,
                } = e,
                { fieldProps: S } = (0, p.n)(e),
                D = null != j || "function" == typeof n || null != P,
                E = i.useCallback(
                    (e) => {
                        let { key: l, value: n, label: t, disabled: i } = e;
                        return {
                            id: l ?? n,
                            value: n,
                            label: t,
                            disabled: i,
                            leading: k?.(e, { inPill: !1, inDropdown: !0 }),
                            trailing: I?.(e, { inPill: !1, inDropdown: !0 }),
                        };
                    },
                    [k, I],
                );
            return D
                ? (0, t.jsx)(M, { ...e })
                : (0, t.jsx)(C.Z, {
                      id: l,
                      selectionMode: u ? "multiple" : "single",
                      required: r || g,
                      disabled: a || s,
                      hideTags: N,
                      ...S,
                      value: o,
                      options: n,
                      formatOption: E,
                      onSelectionChange: b,
                      customMatchSorter: null != f && "function" == typeof f ? f : void 0,
                      matchSorterOptions: m,
                      placeholder: h,
                      onQueryChange: (e) => x?.(e.target.value),
                      onKeyDown: v,
                      onFocus: y,
                      onBlur: w,
                      clearable: c,
                      closeOnSelect: d,
                  });
        },
    },
);
