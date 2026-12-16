var n = r(582128),
    a = r(775602);
r.d(
    t,
    {},
    {
        A: function (e, t) {
            return n.useCallback(
                (r) => {
                    (e(r, { preventScroll: !0 }),
                        t.current?.scrollTo({ top: 0, behavior: a.Ay.useReducedMotion ? "auto" : "smooth" }));
                },
                [e, t],
            );
        },
    },
);
