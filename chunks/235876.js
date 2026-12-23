var a = i(196765),
    r = i(121894);
let n = (0, a.v)(() => ({}));
i.d(
    e,
    {},
    {
        Q: function (t, e, i) {
            let a = n.getState();
            (0, r.r)(() => {
                n.setState({ ...a, [t]: { ...a[t], [e]: i } });
            });
        },
        i: n,
    },
);
