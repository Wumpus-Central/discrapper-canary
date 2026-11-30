var r = n(580589),
    a = n(114727),
    o = n(377482),
    i = n(208009),
    u = n(486412),
    l = n(678270),
    s = Object.prototype.hasOwnProperty;
e.exports = function (e, t) {
    var n = o(e),
        c = !n && a(e),
        f = !n && !c && i(e),
        d = !n && !c && !f && l(e),
        h = n || c || f || d,
        p = h ? r(e.length, String) : [],
        y = p.length;
    for (var m in e)
        (t || s.call(e, m)) &&
            !(
                h &&
                ("length" == m ||
                    (f && ("offset" == m || "parent" == m)) ||
                    (d && ("buffer" == m || "byteLength" == m || "byteOffset" == m)) ||
                    u(m, y))
            ) &&
            p.push(m);
    return p;
};
