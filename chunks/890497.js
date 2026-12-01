var i = n(477900),
    r = n(452027),
    a = n(873200),
    s = n(44482),
    l = n(641668),
    o = n(470791);
n.d(
    t,
    {},
    {
        Z: function (e) {
            let { hideTags: t, wrapTags: n, maxOptionsVisible: d = 5, ...c } = e,
                { fieldProps: u } = (0, r.n)(c),
                {
                    autoFocus: _,
                    disabled: E,
                    required: A,
                    onQueryChange: f,
                    onKeyDown: h,
                    onFocus: I,
                    onBlur: p,
                    placeholder: m,
                    closeOnSelect: g,
                    selectionMode: T,
                    selectOnBlur: S,
                } = c,
                {
                    isOpen: N,
                    setIsOpen: C,
                    refs: O,
                    floatingStyles: R,
                    getFloatingProps: L,
                    getReferenceProps: y,
                    transitionStyles: D,
                } = (0, l.G)();
            return (0, i.jsxs)(a.iS, {
                ...c,
                isCollapsible: !0,
                isOpen: N,
                setIsOpen: C,
                closeOnSelect: g ?? "single" === T,
                children: [
                    (0, i.jsx)(a.a3, {
                        autoFocus: _,
                        hideTags: t,
                        required: A,
                        disabled: E,
                        wrapTags: n,
                        showChevronButton: !0,
                        ref: O.setReference,
                        placeholder: m,
                        ...u,
                        ...y(),
                        onKeyDown: h,
                        onBlur: p,
                        selectOnBlur: S,
                        onQueryChange: f,
                        onFocus: I,
                    }),
                    N &&
                        (0, i.jsx)("div", {
                            ref: O.setFloating,
                            className: o.S_,
                            style: { ...R, ...D },
                            ...L(),
                            children: (0, i.jsx)(a.X2, {
                                renderListItem: (e) => (0, i.jsx)(s.c, { ...e }),
                                maxVisibleItems: d,
                            }),
                        }),
                ],
            });
        },
    },
);
