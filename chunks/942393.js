var i = l(582128),
    s = l(775602);
l.d(
    e,
    {},
    {
        A: function (t, e) {
            return i.useCallback(
                (l) => {
                    (t(l, { preventScroll: !0 }),
                        e.current?.scrollTo({ top: 0, behavior: s.Ay.useReducedMotion ? "auto" : "smooth" }));
                },
                [t, e],
            );
        },
    },
);
