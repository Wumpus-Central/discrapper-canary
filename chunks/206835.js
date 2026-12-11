var i = t(582128),
    n = t(591179),
    p = t(195446);
t.d(
    s,
    {},
    {
        A: function () {
            let {
                    guild: e,
                    scrollPosition: s,
                    initialTab: t,
                    analyticsLocations: u,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                a = (0, n.X)("useOpenProfileSettings");
            return (0, i.useCallback)(
                () =>
                    (0, p.B)({
                        guild: e,
                        scrollPosition: s,
                        initialTab: t,
                        analyticsLocations: u,
                        isWYSIWYGEnabled: a,
                    }),
                [e, s, t, u, a],
            );
        },
    },
);
