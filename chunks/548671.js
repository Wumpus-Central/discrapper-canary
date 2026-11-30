var r = n(377482),
    a = n(574151),
    o = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    i = /^\w*$/;
e.exports = function (e, t) {
    if (r(e)) return !1;
    var n = typeof e;
    return (
        !!("number" == n || "symbol" == n || "boolean" == n || null == e || a(e)) ||
        i.test(e) ||
        !o.test(e) ||
        (null != t && e in Object(t))
    );
};
