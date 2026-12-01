function r(e, t) {
    return null != e.colorSlots ? e.colorSlots[t] : t === e.categories.length - 1 ? 8 : t;
}
(n.j,
    n.d(
        t,
        {},
        {
            bF: function (e, t) {
                let n = e.categories.findIndex((e) => e.id === t);
                return -1 === n ? r(e, e.categories.length - 1) : r(e, n);
            },
            rD: r,
        },
    ));
