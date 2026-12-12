l.d(
    n,
    {},
    {
        Z: function (e, n) {
            let l = n.trim().toLocaleLowerCase();
            return "" === l ? e : e.filter((e) => e.name.toLocaleLowerCase().includes(l));
        },
    },
);
