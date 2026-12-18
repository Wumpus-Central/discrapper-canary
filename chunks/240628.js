var r = n(437791),
    i = n(569998),
    a = n(751223),
    o = RegExp("['\u2019]", "g");
e.exports = function (e) {
    return function (t) {
        return r(a(i(t).replace(o, "")), e, "");
    };
};
