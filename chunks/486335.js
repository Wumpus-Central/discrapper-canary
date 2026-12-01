var n,
    i = r(906046),
    a = r(581070)(),
    o = r(353841),
    s = r(267768);
if (a) {
    var l = i("RegExp.prototype.exec"),
        u = {},
        c = function () {
            throw u;
        },
        d = { toString: c, valueOf: c };
    ("symbol" == typeof Symbol.toPrimitive && (d[Symbol.toPrimitive] = c),
        (n = function (e) {
            if (!e || "object" != typeof e) return !1;
            var t = s(e, "lastIndex");
            if (!(t && o(t, "value"))) return !1;
            try {
                l(e, d);
            } catch (e) {
                return e === u;
            }
        }));
} else {
    var f = i("Object.prototype.toString");
    n = function (e) {
        return !!e && ("object" == typeof e || "function" == typeof e) && "[object RegExp]" === f(e);
    };
}
e.exports = n;
