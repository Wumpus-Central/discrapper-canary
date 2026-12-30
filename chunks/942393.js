var r = l(582128),
    n = l(775602);
l.d(
    a,
    {},
    {
        A: function (e, a) {
            return r.useCallback(
                (l) => {
                    (e(l, { preventScroll: !0 }),
                        a.current?.scrollTo({ top: 0, behavior: n.Ay.useReducedMotion ? "auto" : "smooth" }));
                },
                [e, a],
            );
        },
    },
);
