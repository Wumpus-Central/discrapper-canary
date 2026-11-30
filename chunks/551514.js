var r = n(24011),
    a = n(941063),
    o = n(548178),
    i = n(883093),
    u = n(859462),
    l = n(26352),
    s = n(456819),
    c = n(999193),
    f = n(377482);
e.exports = function (e, t, n) {
    t = t.length
        ? r(t, function (e) {
              return f(e)
                  ? function (t) {
                        return a(t, 1 === e.length ? e[0] : e);
                    }
                  : e;
          })
        : [c];
    var d = -1;
    return (
        (t = r(t, l(o))),
        u(
            i(e, function (e, n, a) {
                return {
                    criteria: r(t, function (t) {
                        return t(e);
                    }),
                    index: ++d,
                    value: e,
                };
            }),
            function (e, t) {
                return s(e, t, n);
            },
        )
    );
};
