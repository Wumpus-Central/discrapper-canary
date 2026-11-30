e.exports = function (e, t, n, r) {
    for (var a = e.length, o = n + (r ? 1 : -1); r ? o-- : ++o < a;) if (t(e[o], o, e)) return o;
    return -1;
};
