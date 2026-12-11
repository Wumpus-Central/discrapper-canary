var r = n(24011),
    i = n(941063),
    a = n(548178),
    o = n(883093),
    u = n(859462),
    s = n(26352),
    l = n(456819),
    c = n(999193),
    f = n(377482);
e.exports = function (e, t, n) {
    t = t.length
        ? r(t, function (e) {
              return f(e)
                  ? function (t) {
                        return i(t, 1 === e.length ? e[0] : e);
                    }
                  : e;
          })
        : [c];
    var d = -1;
    return (
        (t = r(t, s(a))),
        u(
            o(e, function (e, n, i) {
                return {
                    criteria: r(t, function (t) {
                        return t(e);
                    }),
                    index: ++d,
                    value: e,
                };
            }),
            function (e, t) {
                return l(e, t, n);
            },
        )
    );
};
