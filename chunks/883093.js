var r = n(272454),
    a = n(667349);
e.exports = function (e, t) {
    var n = -1,
        o = a(e) ? Array(e.length) : [];
    return (
        r(e, function (e, r, a) {
            o[++n] = t(e, r, a);
        }),
        o
    );
};
