var r = n(582128),
    a = n(775602);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            return r.useCallback(
                (n) => {
                    (e(n, { preventScroll: !0 }),
                        t.current?.scrollTo({ top: 0, behavior: a.Ay.useReducedMotion ? "auto" : "smooth" }));
                },
                [e, t],
            );
        },
    },
);
