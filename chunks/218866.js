n.d(
    t,
    {},
    {
        Z: function (e, t) {
            let n = t.trim().toLocaleLowerCase();
            return "" === n ? e : e.filter((e) => e.name.toLocaleLowerCase().includes(n));
        },
    },
);
