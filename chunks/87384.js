e.exports = function (e) {
    return function (t, n, r) {
        for (var a = -1, o = Object(t), i = r(t), u = i.length; u--;) {
            var l = i[e ? u : ++a];
            if (!1 === n(o[l], l, o)) break;
        }
        return t;
    };
};
