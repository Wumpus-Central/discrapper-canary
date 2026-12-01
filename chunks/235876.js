var n = e(196765),
    a = e(121894);
let r = (0, n.v)(() => ({}));
e.d(
    i,
    {},
    {
        Q: function (t, i, e) {
            let n = r.getState();
            (0, a.r)(() => {
                r.setState({ ...n, [t]: { ...n[t], [i]: e } });
            });
        },
        i: r,
    },
);
