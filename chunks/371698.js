var r = n(72408),
    i = n(165900),
    a = n(998178),
    o = n(131742),
    u = n(555241),
    s = n(183631),
    l = n(689582),
    c = n(28254),
    f = n(841577),
    d = n(323845),
    h = n(481814),
    p = n(109850),
    m = n(326562),
    y = n(858340),
    v = n(909816),
    g = n(377482),
    b = n(208009),
    _ = n(364173),
    w = n(980320),
    k = n(442123),
    x = n(473951),
    S = n(234820),
    O = "[object Arguments]",
    E = "[object Function]",
    T = "[object Object]",
    A = {};
((A[O] =
    A["[object Array]"] =
    A["[object ArrayBuffer]"] =
    A["[object DataView]"] =
    A["[object Boolean]"] =
    A["[object Date]"] =
    A["[object Float32Array]"] =
    A["[object Float64Array]"] =
    A["[object Int8Array]"] =
    A["[object Int16Array]"] =
    A["[object Int32Array]"] =
    A["[object Map]"] =
    A["[object Number]"] =
    A[T] =
    A["[object RegExp]"] =
    A["[object Set]"] =
    A["[object String]"] =
    A["[object Symbol]"] =
    A["[object Uint8Array]"] =
    A["[object Uint8ClampedArray]"] =
    A["[object Uint16Array]"] =
    A["[object Uint32Array]"] =
        !0),
    (A["[object Error]"] = A[E] = A["[object WeakMap]"] = !1),
    (e.exports = function e(t, n, P, C, R, j) {
        var D,
            M = 1 & n,
            z = 2 & n,
            N = 4 & n;
        if ((P && (D = R ? P(t, C, R, j) : P(t)), void 0 !== D)) return D;
        if (!w(t)) return t;
        var L = g(t);
        if (L) {
            if (((D = m(t)), !M)) return l(t, D);
        } else {
            var I = p(t),
                U = I == E || "[object GeneratorFunction]" == I;
            if (b(t)) return s(t, M);
            if (I == T || I == O || (U && !R)) {
                if (((D = z || U ? {} : v(t)), !M)) return z ? f(t, u(D, t)) : c(t, o(D, t));
            } else {
                if (!A[I]) return R ? t : {};
                D = y(t, I, M);
            }
        }
        j || (j = new r());
        var F = j.get(t);
        if (F) return F;
        (j.set(t, D),
            k(t)
                ? t.forEach(function (r) {
                      D.add(e(r, n, P, r, t, j));
                  })
                : _(t) &&
                  t.forEach(function (r, i) {
                      D.set(i, e(r, n, P, i, t, j));
                  }));
        var Y = N ? (z ? h : d) : z ? S : x,
            $ = L ? void 0 : Y(t);
        return (
            i($ || t, function (r, i) {
                ($ && (r = t[(i = r)]), a(D, i, e(r, n, P, i, t, j)));
            }),
            D
        );
    }));
