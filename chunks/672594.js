var i = n(477900),
    s = n(582128),
    l = n(462180),
    r = n(602034),
    a = n(683438),
    o = n(850992),
    c = n(151271);
n(732139);
var u = n(650583),
    d = n(792996);
let m = s.memo(function (e) {
    let {
            emojiListRef: t,
            gridNavigatorId: n,
            onKeyDown: m,
            onFocus: f,
            autoFocus: g,
            defaultSearchPlaceholder: E,
            activeDescendant: h,
            ref: I,
        } = e,
        p = s.useRef(null),
        A = (0, c.RQ)((e) => e.searchQuery),
        [x, y, _] = o.Om.useStore((e) => [e.inspectedExpressionPosition, e.searchPlaceholder, e.hasInteracted], l.x),
        j = s.useCallback(
            (e) => {
                (o.Om.setActiveCategoryIndex("" === e ? 0 : -1),
                    o.Om.setInspectedExpressionPosition(0, 0),
                    o.Om.setSearchPlaceholder(null),
                    (0, c.Ri)(e),
                    t.current?.scrollTo(0));
            },
            [t],
        ),
        N = s.useCallback(() => {
            j("");
        }, [j]);
    return (
        s.useImperativeHandle(I, () => ({ focus: () => p.current?.focus() })),
        (0, i.jsx)(a.I, {
            autoFocus: g,
            query: A,
            ref: p,
            placeholder: y ?? E,
            onClear: N,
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
                "aria-haspopup": null != h ? "listbox" : "grid",
                "aria-autocomplete": "list",
                "aria-controls": null != h ? (h.controlsId ?? void 0) : n,
                "aria-expanded": !0,
                ...(null != h
                    ? { "aria-activedescendant": h.id ?? void 0 }
                    : _
                      ? { "aria-activedescendant": (0, r.Aq)(n, x.columnIndex, x.rowIndex) }
                      : void 0),
            },
        })
    );
});
n.d(t, {}, { A: m });
