var t = "function" == typeof Float32Array;
function r(e, t, r) {
    return (((1 - 3 * r + 3 * t) * e + (3 * r - 6 * t)) * e + 3 * t) * e;
}
function n(e, t, r) {
    return 3 * (1 - 3 * r + 3 * t) * e * e + 2 * (3 * r - 6 * t) * e + 3 * t;
}
e.exports = function (e, i, a, o) {
    if (!(0 <= e && e <= 1 && 0 <= a && a <= 1)) throw Error("bezier x values must be in [0, 1] range");
    var s = t ? new Float32Array(11) : Array(11);
    if (e !== i || a !== o) for (var l = 0; l < 11; ++l) s[l] = r(0.1 * l, e, a);
    return function (t) {
        return e === i && a === o
            ? t
            : 0 === t
              ? 0
              : 1 === t
                ? 1
                : r(
                      (function (t) {
                          for (var i = 0, o = 1; 10 !== o && s[o] <= t; ++o) i += 0.1;
                          var l = i + ((t - s[--o]) / (s[o + 1] - s[o])) * 0.1,
                              u = n(l, e, a);
                          if (u >= 0.001) {
                              for (var c = l, d = 0; d < 4; ++d) {
                                  var f = n(c, e, a);
                                  if (0 === f) break;
                                  var p = r(c, e, a) - t;
                                  c -= p / f;
                              }
                              return c;
                          }
                          return 0 === u
                              ? l
                              : (function (e, t, n, i, a) {
                                    var o,
                                        s,
                                        l = 0;
                                    do (o = r((s = t + (n - t) / 2), i, a) - e) > 0 ? (n = s) : (t = s);
                                    while (Math.abs(o) > 1e-7 && ++l < 10);
                                    return s;
                                })(t, i, i + 0.1, e, a);
                      })(t),
                      i,
                      o,
                  );
    };
};
