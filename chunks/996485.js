e.d(
    l,
    {},
    {
        Z: function (n, l) {
            let e = l.trim().toLocaleLowerCase();
            return "" === e ? n : n.filter((n) => n.name.toLocaleLowerCase().includes(e));
        },
    },
);
