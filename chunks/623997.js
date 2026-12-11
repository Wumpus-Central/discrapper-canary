var r = n(349468),
    i = n(762479),
    a = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
    o = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
e.exports = function (e) {
    return (e = i(e)) && e.replace(a, r).replace(o, "");
};
