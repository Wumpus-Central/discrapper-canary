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
            p = e[l].replace(a, "%20"),
            h = p.indexOf(r);
        (h >= 0 ? ((u = p.substr(0, h)), (c = p.substr(h + 1))) : ((u = p), (c = "")),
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
