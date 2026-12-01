var n = r(906046),
    i = r(486335),
    a = n("RegExp.prototype.exec"),
    o = r(741623);
e.exports = function (e) {
    if (!i(e)) throw new o("`regex` must be a RegExp");
    return function (t) {
        return null !== a(e, t);
    };
};
