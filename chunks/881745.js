var t = "\\ud800-\\udfff",
    n = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
    r = "\\ud83c[\\udffb-\\udfff]",
    i = "[^" + t + "]",
    a = "(?:\\ud83c[\\udde6-\\uddff]){2}",
    o = "[\\ud800-\\udbff][\\udc00-\\udfff]",
    u = "(?:" + n + "|" + r + ")?",
    s = "[\\ufe0e\\ufe0f]?",
    l = "(?:\\u200d(?:" + [i, a, o].join("|") + ")" + s + u + ")*",
    c = RegExp(
        r + "(?=" + r + ")|" + ("(?:" + [i + n + "?", n, a, o, "[" + t + "]"].join("|")) + ")" + (s + u + l),
        "g",
    );
e.exports = function (e) {
    return e.match(c) || [];
};
