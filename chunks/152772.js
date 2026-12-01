t.default = function (e, t, r) {
    let n = 0,
        i = e.length;
    for (; i > 0;) {
        let a = (i / 2) | 0,
            o = n + a;
        0 >= r(e[o], t) ? ((n = ++o), (i -= a + 1)) : (i = a);
    }
    return n;
};
