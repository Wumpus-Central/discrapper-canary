var i = e(582128),
    l = e(172218),
    a = e(855986),
    r = e(517164);
e.d(
    n,
    {},
    {
        A: function (t) {
            let { userId: n, onAction: e } = t,
                [s, o] = (0, i.useState)(!1),
                c = (0, a.bG)([r.A], () => r.A.isFetchingUserOutbox(n)),
                u = (0, i.useCallback)(
                    (t) => {
                        t && (e({ action: "VIEW_ACTIVITY_CARD" }), o(!0));
                    },
                    [e],
                );
            return (0, l.K)(u, void 0, !c && !s);
        },
    },
);
