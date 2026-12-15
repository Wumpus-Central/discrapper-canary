var i = n(477900),
    l = n(582128),
    s = n(462180),
    r = n(602034),
    o = n(683438),
    a = n(850992),
    c = n(151271);
n(732139);
var u = n(650583),
    d = n(146587);
let m = l.memo(function (e) {
    let {
            emojiListRef: t,
            gridNavigatorId: n,
            onKeyDown: m,
            onFocus: f,
            autoFocus: h,
            defaultSearchPlaceholder: g,
            activeDescendant: E,
            ref: p,
        } = e,
        I = l.useRef(null),
        A = (0, c.RQ)((e) => e.searchQuery),
        [y, x, _] = a.Om.useStore((e) => [e.inspectedExpressionPosition, e.searchPlaceholder, e.hasInteracted], s.x),
        j = l.useCallback(
            (e) => {
                (a.Om.setActiveCategoryIndex("" === e ? 0 : -1),
                    a.Om.setInspectedExpressionPosition(0, 0),
                    a.Om.setSearchPlaceholder(null),
                    (0, c.Ri)(e),
                    t.current?.scrollTo(0));
            },
            [t],
        ),
        C = l.useCallback(() => {
            j("");
        }, [j]);
    return (
        l.useImperativeHandle(p, () => ({ focus: () => I.current?.focus() })),
        (0, i.jsx)(o.I, {
            autoFocus: h,
            query: A,
            ref: I,
            placeholder: x ?? g,
            onClear: C,
            onKeyDown: function (e) {
                switch (e.key) {
                    case u.dh.ARROW_LEFT:
                    case u.dh.ARROW_RIGHT:
                    case u.dh.ARROW_UP:
                    case u.dh.ARROW_DOWN:
                        document.activeElement !== e.target && e.preventDefault();
                }
                m(e);
            },
            onFocus: f,
            onChange: j,
            inputProps: {
                role: "combobox",
                "aria-label": d.intl.string(d.t.tCauZX),
                "aria-haspopup": null != E ? "listbox" : "grid",
                "aria-autocomplete": "list",
                "aria-controls": null != E ? (E.controlsId ?? void 0) : n,
                "aria-expanded": !0,
                ...(null != E
                    ? { "aria-activedescendant": E.id ?? void 0 }
                    : _
                      ? { "aria-activedescendant": (0, r.Aq)(n, y.columnIndex, y.rowIndex) }
                      : void 0),
            },
        })
    );
});
n.d(t, {}, { A: m });
