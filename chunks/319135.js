var n = r(696219),
    i = Object.prototype.toString,
    a = Object.prototype.hasOwnProperty,
    o = function (e, t, r) {
        for (var n = 0, i = e.length; n < i; n++) a.call(e, n) && (null == r ? t(e[n], n, e) : t.call(r, e[n], n, e));
    },
    s = function (e, t, r) {
        for (var n = 0, i = e.length; n < i; n++) null == r ? t(e.charAt(n), n, e) : t.call(r, e.charAt(n), n, e);
    },
    l = function (e, t, r) {
        for (var n in e) a.call(e, n) && (null == r ? t(e[n], n, e) : t.call(r, e[n], n, e));
    };
e.exports = function (e, t, r) {
    var a;
    if (!n(t)) throw TypeError("iterator must be a function");
    (arguments.length >= 3 && (a = r), "[object Array]" === i.call(e))
        ? o(e, t, a)
        : "string" == typeof e
          ? s(e, t, a)
          : l(e, t, a);
};
