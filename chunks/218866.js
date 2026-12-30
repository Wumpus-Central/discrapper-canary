l.d(
    t,
    {},
    {
        Z: function (e, t) {
            let l = t.trim().toLocaleLowerCase();
            return "" === l ? e : e.filter((e) => e.name.toLocaleLowerCase().includes(l));
        },
    },
);
