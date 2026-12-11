var r = n(173260),
    i = Math.max;
e.exports = function (e, t, n) {
    return (
        (t = i(void 0 === t ? e.length - 1 : t, 0)),
        function () {
            for (var a = arguments, o = -1, u = i(a.length - t, 0), s = Array(u); ++o < u;) s[o] = a[t + o];
            o = -1;
            for (var l = Array(t + 1); ++o < t;) l[o] = a[o];
            return ((l[t] = n(s)), r(e, this, l));
        }
    );
};
