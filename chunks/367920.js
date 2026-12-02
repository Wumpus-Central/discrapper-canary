let i = (0, n(196765).v)(() => ({}));
n.d(
    t,
    {},
    {
        Y: function (e) {
            i.setState((t) => ({ [e]: (t[e] ?? 0) + 1 }));
            let t = !1;
            return () => {
                t || ((t = !0), i.setState((t) => ({ [e]: (t[e] ?? 0) - 1 })));
            };
        },
        y: function (e) {
            return i((t) => (t[e] ?? 0) > 0);
        },
    },
);
