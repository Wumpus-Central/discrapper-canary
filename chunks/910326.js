var r = n(173260),
    a = Math.max;
e.exports = function (e, t, n) {
    return (
        (t = a(void 0 === t ? e.length - 1 : t, 0)),
        function () {
            for (var o = arguments, i = -1, u = a(o.length - t, 0), l = Array(u); ++i < u;) l[i] = o[t + i];
            i = -1;
            for (var s = Array(t + 1); ++i < t;) s[i] = o[i];
            return ((s[t] = n(l)), r(e, this, s));
        }
    );
};
