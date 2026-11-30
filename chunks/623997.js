var r = n(349468),
    a = n(762479),
    o = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
    i = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
e.exports = function (e) {
    return (e = a(e)) && e.replace(o, r).replace(i, "");
};
