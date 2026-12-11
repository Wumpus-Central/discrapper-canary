var r = n(580589),
    i = n(114727),
    a = n(377482),
    o = n(208009),
    u = n(486412),
    s = n(678270),
    l = Object.prototype.hasOwnProperty;
e.exports = function (e, t) {
    var n = a(e),
        c = !n && i(e),
        f = !n && !c && o(e),
        d = !n && !c && !f && s(e),
        h = n || c || f || d,
        p = h ? r(e.length, String) : [],
        m = p.length;
    for (var y in e)
        (t || l.call(e, y)) &&
            !(
                h &&
                ("length" == y ||
                    (f && ("offset" == y || "parent" == y)) ||
                    (d && ("buffer" == y || "byteLength" == y || "byteOffset" == y)) ||
                    u(y, m))
            ) &&
            p.push(y);
    return p;
};
