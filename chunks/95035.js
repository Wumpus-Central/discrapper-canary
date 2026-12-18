var i = n(477900),
    s = n(582128),
    o = n(559106),
    l = n(976860),
    u = n(650583);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    href: t,
                    children: n,
                    onClick: r,
                    onKeyPress: a,
                    focusProps: c,
                    transitionExtras: d,
                    ref: E,
                    ..._
                } = e,
                C = s.useCallback(
                    (e) => {
                        e.repeat ||
                            ((e.key === u.dh.SPACE || e.key === u.dh.ENTER) &&
                                (e.preventDefault(), null != t && (0, l.pX)(t, d), r?.()),
                            a?.(e));
                    },
                    [t, a, r, d],
                ),
                p = s.useCallback(
                    (e) => {
                        e.metaKey ||
                            e.shiftKey ||
                            0 !== e.button ||
                            (e.preventDefault(), e.stopPropagation(), null != t && (0, l.pX)(t, d), r?.());
                    },
                    [t, r, d],
                ),
                f = (0, i.jsx)("a", { ref: E, href: t, onClick: p, onKeyPress: C, ..._, children: n });
            return (0, i.jsx)(o.vN, { ...c, children: f });
        },
    },
);
