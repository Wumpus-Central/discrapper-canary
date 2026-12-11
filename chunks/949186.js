var r = n(410323),
    i = Error,
    a = r("".replace),
    o = String(new i("zxcasd").stack),
    u = /\n\s*at [^:]*:[^\n]*/,
    s = u.test(o);
e.exports = function (e, t) {
    if (s && "string" == typeof e && !i.prepareStackTrace) for (; t--;) e = a(e, u, "");
    return e;
};
