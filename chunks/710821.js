var n = e(503199),
    o = e(120394),
    a = RangeError;
r.exports = function (r, t, e, i) {
    var f = n(r),
        p = o(e),
        y = p < 0 ? f + p : p;
    if (y >= f || y < 0) throw new a("Incorrect index");
    for (var u = new t(f), c = 0; c < f; c++) u[c] = c === y ? i : r[c];
    return u;
};
