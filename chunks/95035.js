var i = n(477900),
    s = n(582128),
    a = n(559106),
    l = n(976860),
    r = n(650583);
n.d(
    e,
    {},
    {
        A: function (t) {
            let {
                    href: e,
                    children: n,
                    onClick: o,
                    onKeyPress: u,
                    focusProps: c,
                    transitionExtras: d,
                    ref: E,
                    ..._
                } = t,
                C = s.useCallback(
                    (t) => {
                        t.repeat ||
                            ((t.key === r.dh.SPACE || t.key === r.dh.ENTER) &&
                                (t.preventDefault(), null != e && (0, l.pX)(e, d), o?.()),
                            u?.(t));
                    },
                    [e, u, o, d],
                ),
                f = s.useCallback(
                    (t) => {
                        t.metaKey ||
                            t.shiftKey ||
                            0 !== t.button ||
                            (t.preventDefault(), t.stopPropagation(), null != e && (0, l.pX)(e, d), o?.());
                    },
                    [e, o, d],
                ),
                g = (0, i.jsx)("a", { ref: E, href: e, onClick: f, onKeyPress: C, ..._, children: n });
            return (0, i.jsx)(a.vN, { ...c, children: g });
        },
    },
);
