var r = n(272454),
    i = n(667349);
e.exports = function (e, t) {
    var n = -1,
        a = i(e) ? Array(e.length) : [];
    return (
        r(e, function (e, r, i) {
            a[++n] = t(e, r, i);
        }),
        a
    );
};
