var n = r(478793),
    i = r(454101),
    a = r(371716),
    o = r(582128);
r.d(
    t,
    {},
    {
        o: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                { autoFocus: t = !1, isTextInput: r, within: s } = e,
                l = (0, o.useRef)({ isFocused: !1, isFocusVisible: t || (0, n.pP)() }),
                [u, c] = (0, o.useState)(!1),
                [d, f] = (0, o.useState)(() => l.current.isFocused && l.current.isFocusVisible),
                p = (0, o.useCallback)(() => f(l.current.isFocused && l.current.isFocusVisible), []),
                h = (0, o.useCallback)(
                    (e) => {
                        ((l.current.isFocused = e), (l.current.isFocusVisible = (0, n.pP)()), c(e), p());
                    },
                    [p],
                );
            (0, n.K7)(
                (e) => {
                    ((l.current.isFocusVisible = e), p());
                },
                [r, u],
                { enabled: u, isTextInput: r },
            );
            let { focusProps: m } = (0, i.i)({ isDisabled: s, onFocusChange: h }),
                { focusWithinProps: g } = (0, a.R)({ isDisabled: !s, onFocusWithinChange: h });
            return { isFocused: u, isFocusVisible: d, focusProps: s ? g : m };
        },
    },
);
