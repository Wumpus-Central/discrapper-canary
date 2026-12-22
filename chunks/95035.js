var i = n(477900),
    s = n(582128),
    o = n(559106),
    l = n(976860),
    r = n(650583);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    href: t,
                    children: n,
                    onClick: u,
                    onKeyPress: a,
                    focusProps: c,
                    transitionExtras: d,
                    ref: E,
                    ..._
                } = e,
                C = s.useCallback(
                    (e) => {
                        e.repeat ||
                            ((e.key === r.dh.SPACE || e.key === r.dh.ENTER) &&
                                (e.preventDefault(), null != t && (0, l.pX)(t, d), u?.()),
                            a?.(e));
                    },
                    [t, a, u, d],
                ),
                p = s.useCallback(
                    (e) => {
                        e.metaKey ||
                            e.shiftKey ||
                            0 !== e.button ||
                            (e.preventDefault(), e.stopPropagation(), null != t && (0, l.pX)(t, d), u?.());
                    },
                    [t, u, d],
                ),
                f = (0, i.jsx)("a", { ref: E, href: t, onClick: p, onKeyPress: C, ..._, children: n });
            return (0, i.jsx)(o.vN, { ...c, children: f });
        },
    },
);
