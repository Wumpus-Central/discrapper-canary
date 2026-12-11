e.exports = function (e, t, r, n) {
    ((t = t || "&"), (r = r || "="));
    var i = {};
    if ("string" != typeof e || 0 === e.length) return i;
    var a = /\+/g;
    e = e.split(t);
    var o = 1e3;
    n && "number" == typeof n.maxKeys && (o = n.maxKeys);
    var s = e.length;
    o > 0 && s > o && (s = o);
    for (var l = 0; l < s; ++l) {
        var u,
            c,
            d,
            f,
            h = e[l].replace(a, "%20"),
            p = h.indexOf(r);
        (p >= 0 ? ((u = h.substr(0, p)), (c = h.substr(p + 1))) : ((u = h), (c = "")),
        (d = decodeURIComponent(u)),
        (f = decodeURIComponent(c)),
        Object.prototype.hasOwnProperty.call(i, d))
            ? Array.isArray(i[d])
                ? i[d].push(f)
                : (i[d] = [i[d], f])
            : (i[d] = f);
    }
    return i;
};
