var i = n(477900),
    r = n(582128),
    a = n(683438),
    s = n(900283),
    l = n(146587);
n.d(
    t,
    {},
    {
        V: function (e) {
            let { ref: t, ...n } = e,
                {
                    query: o,
                    onChange: d,
                    disabled: u = !1,
                    placeholder: c = l.intl.string(l.t["5h0QOP"]),
                    "aria-label": _,
                    onInteraction: E,
                    onKeyDown: f,
                } = n,
                A = r.useRef(null);
            return (
                r.useImperativeHandle(
                    t,
                    () => ({ focus: () => A.current?.focus(), blur: () => A.current?.blur(), activate: () => !1 }),
                    [],
                ),
                (0, i.jsx)(a.I, {
                    size: "sm",
                    disabled: u,
                    onChange: function (e) {
                        (d(e), E?.(s.Q.SEARCH));
                    },
                    onClear: function () {
                        (d(""), E?.(s.Q.SEARCH));
                    },
                    onKeyDown: f,
                    query: o,
                    placeholder: c,
                    autoFocus: !1,
                    "aria-label": _,
                    ref: A,
                    focusProps: { offset: { top: 2, bottom: 2, left: 4, right: 4 } },
                })
            );
        },
    },
);
