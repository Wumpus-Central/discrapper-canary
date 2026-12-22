var a = i(196765),
    n = i(121894);
let r = (0, a.v)(() => ({}));
i.d(
    e,
    {},
    {
        Q: function (t, e, i) {
            let a = r.getState();
            (0, n.r)(() => {
                r.setState({ ...a, [t]: { ...a[t], [e]: i } });
            });
        },
        i: r,
    },
);
