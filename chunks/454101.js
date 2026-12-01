var n = r(518206),
    i = r(809297),
    a = r(560581),
    o = r(582128);
r.d(
    t,
    {},
    {
        i: function (e) {
            let { isDisabled: t, onFocus: r, onBlur: s, onFocusChange: l } = e,
                u = (0, o.useCallback)(
                    (e) => {
                        if ((0, n.wt)(e) === e.currentTarget) return (s && s(e), l && l(!1), !0);
                    },
                    [s, l],
                ),
                c = (0, a.yB)(u),
                d = (0, o.useCallback)(
                    (e) => {
                        let t = (0, n.wt)(e),
                            a = (0, i.TW)(t),
                            o = a ? (0, n.bq)(a) : (0, n.bq)();
                        t === e.currentTarget && t === o && (r && r(e), l && l(!0), c(e));
                    },
                    [l, r, c],
                );
            return { focusProps: { onFocus: !t && (r || l || s) ? d : void 0, onBlur: !t && (s || l) ? u : void 0 } };
        },
    },
);
