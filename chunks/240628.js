var r = n(437791),
    i = n(623997),
    a = n(199846),
    o = RegExp("['\u2019]", "g");
e.exports = function (e) {
    return function (t) {
        return r(a(i(t).replace(o, "")), e, "");
    };
};
