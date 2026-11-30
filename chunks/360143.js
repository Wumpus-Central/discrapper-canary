var r = n(472822);
function a(e, t) {
    if ("function" != typeof e || (null != t && "function" != typeof t)) throw TypeError("Expected a function");
    var n = function () {
        var r = arguments,
            a = t ? t.apply(this, r) : r[0],
            o = n.cache;
        if (o.has(a)) return o.get(a);
        var i = e.apply(this, r);
        return ((n.cache = o.set(a, i) || o), i);
    };
    return ((n.cache = new (a.Cache || r)()), n);
}
((a.Cache = r), (e.exports = a));
