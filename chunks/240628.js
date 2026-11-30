var r = n(437791),
    a = n(623997),
    o = n(199846),
    i = RegExp("['\u2019]", "g");
e.exports = function (e) {
    return function (t) {
        return r(o(a(t).replace(i, "")), e, "");
    };
};
