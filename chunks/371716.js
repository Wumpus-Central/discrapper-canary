var n = r(560581),
    i = r(518206),
    a = r(809297),
    o = r(867085),
    s = r(582128);
r.d(
    t,
    {},
    {
        R: function (e) {
            let { isDisabled: t, onBlurWithin: r, onFocusWithin: l, onFocusWithinChange: u } = e,
                c = (0, s.useRef)({ isFocusWithin: !1 }),
                { addGlobalListener: d, removeAllGlobalListeners: f } = (0, o.A)(),
                h = (0, s.useCallback)(
                    (e) => {
                        (0, i.sD)(e.currentTarget, (0, i.wt)(e)) &&
                            c.current.isFocusWithin &&
                            !(0, i.sD)(e.currentTarget, e.relatedTarget) &&
                            ((c.current.isFocusWithin = !1), f(), r && r(e), u && u(!1));
                    },
                    [r, u, c, f],
                ),
                p = (0, n.yB)(h),
                m = (0, s.useCallback)(
                    (e) => {
                        if (!(0, i.sD)(e.currentTarget, (0, i.wt)(e))) return;
                        let t = (0, i.wt)(e),
                            r = (0, a.TW)(t),
                            o = (0, i.bq)(r);
                        if (!c.current.isFocusWithin && o === t) {
                            (l && l(e), u && u(!0), (c.current.isFocusWithin = !0), p(e));
                            let t = e.currentTarget;
                            d(
                                r,
                                "focus",
                                (e) => {
                                    let a = (0, i.wt)(e);
                                    if (c.current.isFocusWithin && !(0, i.sD)(t, a)) {
                                        let e = new r.defaultView.FocusEvent("blur", { relatedTarget: a });
                                        ((0, n.o1)(e, t), h((0, n.eg)(e)));
                                    }
                                },
                                { capture: !0 },
                            );
                        }
                    },
                    [l, u, p, d, h],
                );
            return t
                ? { focusWithinProps: { onFocus: void 0, onBlur: void 0 } }
                : { focusWithinProps: { onFocus: m, onBlur: h } };
        },
    },
);
