s.d(t, { EN: () => m, Tw: () => b, kS: () => v });
var l = s(51340),
    a = s(980807),
    i = s(512597),
    n = s(802649),
    d = s(922446),
    r = s(811390),
    o = s(333007),
    u = s(582128),
    p = s(500243),
    c = s(892730),
    h = s(652664),
    x = s(161596),
    f = s(736570);
let y = (0, u.createContext)(null),
    b = (0, u.forwardRef)(function (e, t) {
        let s = (function (e) {
                let { allowsMultipleExpanded: t = !1, isDisabled: s = !1 } = e,
                    [l, a] = (0, p.P)(
                        (0, u.useMemo)(() => (e.expandedKeys ? new Set(e.expandedKeys) : void 0), [e.expandedKeys]),
                        (0, u.useMemo)(
                            () => (e.defaultExpandedKeys ? new Set(e.defaultExpandedKeys) : new Set()),
                            [e.defaultExpandedKeys],
                        ),
                        e.onExpandedChange,
                    );
                return (
                    (0, u.useEffect)(() => {
                        if (!t && l.size > 1) {
                            let e = l.values().next().value;
                            null != e && a(new Set([e]));
                        }
                    }),
                    {
                        allowsMultipleExpanded: t,
                        isDisabled: s,
                        expandedKeys: l,
                        setExpandedKeys: a,
                        toggleKey(e) {
                            let s;
                            (t
                                ? (s = new Set(l)).has(e)
                                    ? s.delete(e)
                                    : s.add(e)
                                : (s = new Set(l.has(e) ? [] : [e])),
                                a(s));
                        },
                    }
                );
            })(e),
            l = (0, a.Sl)({
                ...e,
                defaultClassName: "react-aria-DisclosureGroup",
                values: { isDisabled: s.isDisabled, state: s },
            }),
            i = (0, c.$)(e, { global: !0 });
        return u.createElement(
            a.tT.div,
            { ...i, ...l, ref: t, "data-disabled": e.isDisabled || void 0 },
            u.createElement(y.Provider, { value: s }, l.children),
        );
    }),
    E = (0, u.createContext)(null),
    g = (0, u.createContext)(null),
    P = (0, u.createContext)(null),
    m = (0, u.forwardRef)(function (e, t) {
        [e, t] = (0, a.JT)(e, t, E);
        let s = (0, u.useContext)(y),
            { id: x, ...b } = e,
            m = (0, n.Bi)();
        x ||= m;
        let v = s ? s.expandedKeys.has(x) : e.isExpanded,
            w = (function (e) {
                let [t, s] = (0, p.P)(e.isExpanded, e.defaultExpanded || !1, e.onExpandedChange),
                    l = (0, u.useCallback)(() => {
                        s(!0);
                    }, [s]),
                    a = (0, u.useCallback)(() => {
                        s(!1);
                    }, [s]),
                    i = (0, u.useCallback)(() => {
                        s(!t);
                    }, [s, t]);
                return { isExpanded: t, setExpanded: s, expand: l, collapse: a, toggle: i };
            })({
                ...e,
                isExpanded: v,
                onExpandedChange(t) {
                    (s && s.toggleKey(x), e.onExpandedChange?.(t));
                },
            }),
            C = u.useRef(null),
            D = e.isDisabled || s?.isDisabled || !1,
            { buttonProps: k, panelProps: K } = (function (e, t, s) {
                let { isDisabled: l } = e,
                    a = (0, n.Bi)(),
                    p = (0, n.Bi)(),
                    c = (0, d.wR)(),
                    h = (0, u.useRef)(null),
                    x = (0, u.useCallback)(() => {
                        ((h.current = requestAnimationFrame(() => {
                            s.current && s.current.setAttribute("hidden", "until-found");
                        })),
                            (0, o.flushSync)(() => {
                                t.toggle();
                            }));
                    }, [s, t]);
                (0, i._)(s, "beforematch", x);
                let f = (0, u.useRef)(null);
                return (
                    (0, r.N)(() => {
                        if ((h.current && cancelAnimationFrame(h.current), s.current && !c)) {
                            let e = s.current;
                            (null == f.current || "function" != typeof e.getAnimations
                                ? t.isExpanded
                                    ? (e.removeAttribute("hidden"),
                                      e.style.setProperty("--disclosure-panel-width", "auto"),
                                      e.style.setProperty("--disclosure-panel-height", "auto"))
                                    : (e.setAttribute("hidden", "until-found"),
                                      e.style.setProperty("--disclosure-panel-width", "0px"),
                                      e.style.setProperty("--disclosure-panel-height", "0px"))
                                : t.isExpanded !== f.current &&
                                  (t.isExpanded
                                      ? (e.removeAttribute("hidden"),
                                        e.style.setProperty("--disclosure-panel-width", e.scrollWidth + "px"),
                                        e.style.setProperty("--disclosure-panel-height", e.scrollHeight + "px"),
                                        Promise.all(e.getAnimations().map((e) => e.finished))
                                            .then(() => {
                                                (e.style.setProperty("--disclosure-panel-width", "auto"),
                                                    e.style.setProperty("--disclosure-panel-height", "auto"));
                                            })
                                            .catch(() => {}))
                                      : (e.style.setProperty("--disclosure-panel-width", e.scrollWidth + "px"),
                                        e.style.setProperty("--disclosure-panel-height", e.scrollHeight + "px"),
                                        window.getComputedStyle(e).height,
                                        e.style.setProperty("--disclosure-panel-width", "0px"),
                                        e.style.setProperty("--disclosure-panel-height", "0px"),
                                        Promise.all(e.getAnimations().map((e) => e.finished))
                                            .then(() => e.setAttribute("hidden", "until-found"))
                                            .catch(() => {}))),
                                (f.current = t.isExpanded));
                        }
                    }, [l, s, t.isExpanded, c]),
                    (0, u.useEffect)(
                        () => () => {
                            h.current && cancelAnimationFrame(h.current);
                        },
                        [],
                    ),
                    {
                        buttonProps: {
                            id: a,
                            "aria-expanded": t.isExpanded,
                            "aria-controls": p,
                            onPress: (e) => {
                                l || "keyboard" === e.pointerType || t.toggle();
                            },
                            isDisabled: l,
                            onPressStart(e) {
                                "keyboard" !== e.pointerType || l || t.toggle();
                            },
                        },
                        panelProps: {
                            id: p,
                            role: "group",
                            "aria-labelledby": a,
                            "aria-hidden": !t.isExpanded,
                            hidden: c ? !t.isExpanded : void 0,
                        },
                    }
                );
            })({ ...e, isExpanded: v, isDisabled: D }, w, C),
            { isFocusVisible: S, focusProps: A } = (0, f.o)({ within: !0 }),
            R = (0, a.Sl)({
                ...e,
                id: void 0,
                defaultClassName: "react-aria-Disclosure",
                values: { isExpanded: w.isExpanded, isDisabled: D, isFocusVisibleWithin: S, state: w },
            }),
            F = (0, c.$)(b, { global: !0 });
        return u.createElement(
            a.Kq,
            {
                values: [
                    [l.k, { slots: { [a.P_]: {}, trigger: k } }],
                    [P, { panelProps: K, panelRef: C }],
                    [g, w],
                ],
            },
            u.createElement(
                a.tT.div,
                {
                    ...(0, h.v)(F, R, A),
                    ref: t,
                    "data-expanded": w.isExpanded || void 0,
                    "data-disabled": D || void 0,
                    "data-focus-visible-within": S || void 0,
                },
                R.children,
            ),
        );
    }),
    v = (0, u.forwardRef)(function (e, t) {
        let { role: s = "group" } = e,
            { panelProps: i, panelRef: n } = (0, u.useContext)(P),
            { isFocusVisible: d, focusProps: r } = (0, f.o)({ within: !0 }),
            o = (0, a.Sl)({
                ...e,
                defaultClassName: "react-aria-DisclosurePanel",
                values: { isFocusVisibleWithin: d },
            }),
            p = (0, c.$)(e, { global: !0, labelable: !0 });
        return u.createElement(
            a.tT.div,
            { ...(0, h.v)(p, o, i, r), ref: (0, x.P)(t, n), role: s, "data-focus-visible-within": d || void 0 },
            u.createElement(a.Kq, { values: [[l.k, null]] }, e.children),
        );
    });
