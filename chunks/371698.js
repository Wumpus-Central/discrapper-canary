var r = n(72408),
    a = n(165900),
    o = n(998178),
    i = n(131742),
    u = n(555241),
    l = n(183631),
    s = n(689582),
    c = n(28254),
    f = n(841577),
    d = n(323845),
    h = n(481814),
    p = n(109850),
    y = n(326562),
    m = n(858340),
    v = n(909816),
    g = n(377482),
    b = n(208009),
    w = n(364173),
    _ = n(980320),
    k = n(442123),
    x = n(473951),
    S = n(234820),
    O = "[object Arguments]",
    E = "[object Function]",
    T = "[object Object]",
    C = {};
((C[O] =
    C["[object Array]"] =
    C["[object ArrayBuffer]"] =
    C["[object DataView]"] =
    C["[object Boolean]"] =
    C["[object Date]"] =
    C["[object Float32Array]"] =
    C["[object Float64Array]"] =
    C["[object Int8Array]"] =
    C["[object Int16Array]"] =
    C["[object Int32Array]"] =
    C["[object Map]"] =
    C["[object Number]"] =
    C[T] =
    C["[object RegExp]"] =
    C["[object Set]"] =
    C["[object String]"] =
    C["[object Symbol]"] =
    C["[object Uint8Array]"] =
    C["[object Uint8ClampedArray]"] =
    C["[object Uint16Array]"] =
    C["[object Uint32Array]"] =
        !0),
    (C["[object Error]"] = C[E] = C["[object WeakMap]"] = !1),
    (e.exports = function e(t, n, R, A, M, P) {
        var D,
            j = 1 & n,
            N = 2 & n,
            L = 4 & n;
        if ((R && (D = M ? R(t, A, M, P) : R(t)), void 0 !== D)) return D;
        if (!_(t)) return t;
        var z = g(t);
        if (z) {
            if (((D = y(t)), !j)) return s(t, D);
        } else {
            var U = p(t),
                I = U == E || "[object GeneratorFunction]" == U;
            if (b(t)) return l(t, j);
            if (U == T || U == O || (I && !M)) {
                if (((D = N || I ? {} : v(t)), !j)) return N ? f(t, u(D, t)) : c(t, i(D, t));
            } else {
                if (!C[U]) return M ? t : {};
                D = m(t, U, j);
            }
        }
        P || (P = new r());
        var Y = P.get(t);
        if (Y) return Y;
        (P.set(t, D),
            k(t)
                ? t.forEach(function (r) {
                      D.add(e(r, n, R, r, t, P));
                  })
                : w(t) &&
                  t.forEach(function (r, a) {
                      D.set(a, e(r, n, R, a, t, P));
                  }));
        var F = L ? (N ? h : d) : N ? S : x,
            W = z ? void 0 : F(t);
        return (
            a(W || t, function (r, a) {
                (W && (r = t[(a = r)]), o(D, a, e(r, n, R, a, t, P)));
            }),
            D
        );
    }));
