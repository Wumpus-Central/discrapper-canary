var t = "\\ud800-\\udfff",
    n = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
    r = "\\ud83c[\\udffb-\\udfff]",
    a = "[^" + t + "]",
    o = "(?:\\ud83c[\\udde6-\\uddff]){2}",
    i = "[\\ud800-\\udbff][\\udc00-\\udfff]",
    u = "(?:" + n + "|" + r + ")?",
    l = "[\\ufe0e\\ufe0f]?",
    s = "(?:\\u200d(?:" + [a, o, i].join("|") + ")" + l + u + ")*",
    c = RegExp(
        r + "(?=" + r + ")|" + ("(?:" + [a + n + "?", n, o, i, "[" + t + "]"].join("|")) + ")" + (l + u + s),
        "g",
    );
e.exports = function (e) {
    return e.match(c) || [];
};
