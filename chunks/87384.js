e.exports = function (e) {
    return function (t, n, r) {
        for (var i = -1, a = Object(t), o = r(t), u = o.length; u--;) {
            var s = o[e ? u : ++i];
            if (!1 === n(a[s], s, a)) break;
        }
        return t;
    };
};
