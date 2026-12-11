var n = r(144276);
r.d(
    t,
    {},
    {
        K: function (e, t, r) {
            let { labelProps: i, inputProps: a, isSelected: o, ...s } = (0, n.e)(e, t, r);
            return { labelProps: i, inputProps: { ...a, role: "switch", checked: o }, isSelected: o, ...s };
        },
    },
);
