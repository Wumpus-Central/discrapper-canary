var l = n(477900),
    i = n(582128),
    r = n(462180),
    s = n(602034),
    a = n(683438);
n(850992);
var o = n(151271),
    u = n(642232);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    store: t,
                    hasSendableExpressions: n,
                    onKeyDown: c,
                    gridNavigatorId: d,
                    expressionsListRef: h,
                    defaultSearchPlaceholder: m,
                    emptySearchPlaceholder: f,
                    ref: p,
                } = e,
                g = i.useRef(null),
                [x, S] = (0, o.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], r.x),
                E = t.useStore((e) => e.searchPlaceholder),
                [y, C] = t.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], r.x),
                A = i.useCallback(
                    (e) => {
                        (t.setActiveCategoryIndex("" === e ? 0 : -1),
                            t.setInspectedExpressionPosition(0, 0),
                            t.setSearchPlaceholder(null),
                            (0, o.Ri)(e),
                            h.current?.scrollTo(0));
                    },
                    [h, t],
                ),
                I = i.useCallback(() => {
                    A("");
                }, [A]);
            return (
                i.useImperativeHandle(p, () => ({ focus: () => g.current?.focus() })),
                i.useLayoutEffect(() => {
                    S && g.current?.focus();
                }, [S]),
                (0, l.jsx)("div", {
                    className: u.i,
                    children: (0, l.jsx)(a.I, {
                        autoFocus: n,
                        disabled: !n,
                        query: x,
                        ref: g,
                        placeholder: null != E ? E : n || null == f ? m : f,
                        onClear: I,
                        onKeyDown: c,
                        onChange: A,
                        inputProps: {
                            "aria-haspopup": "grid",
                            "aria-controls": d,
                            "aria-expanded": !0,
                            ...(C ? { "aria-activedescendant": (0, s.Aq)(d, y.columnIndex, y.rowIndex) } : void 0),
                        },
                    }),
                })
            );
        },
    },
);
