var r = n(410323),
    a = Error,
    o = r("".replace),
    i = String(new a("zxcasd").stack),
    u = /\n\s*at [^:]*:[^\n]*/,
    l = u.test(i);
e.exports = function (e, t) {
    if (l && "string" == typeof e && !a.prepareStackTrace) for (; t--;) e = o(e, u, "");
    return e;
};
