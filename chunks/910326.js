var e = n(173260),
    a = Math.max;
r.exports = function (r, t, n) {
    return (
        (t = a(void 0 === t ? r.length - 1 : t, 0)),
        function () {
            for (var u = arguments, o = -1, c = a(u.length - t, 0), i = Array(c); ++o < c;) i[o] = u[t + o];
            o = -1;
            for (var s = Array(t + 1); ++o < t;) s[o] = u[o];
            return ((s[t] = n(i)), e(r, this, s));
        }
    );
};
