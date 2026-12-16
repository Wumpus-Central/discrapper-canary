var n,
    o,
    a,
    i = e(593858),
    f = e(257943),
    p = e(860511),
    y = e(339626),
    u = e(598349),
    c = e(210140),
    s = e(324988),
    d = e(406208),
    h = e(706938),
    v = e(693655),
    A = e(485155),
    g = e(524152),
    T = e(42756),
    w = e(458680),
    l = e(380744),
    x = e(753891),
    E = e(883972),
    I = E.enforce,
    b = E.get,
    R = p.Int8Array,
    C = R && R.prototype,
    O = p.Uint8ClampedArray,
    _ = O && O.prototype,
    M = R && T(R),
    P = C && T(C),
    U = Object.prototype,
    m = p.TypeError,
    B = l("toStringTag"),
    F = x("TYPED_ARRAY_TAG"),
    V = "TypedArrayConstructor",
    j = i && !!w && "Opera" !== s(p.opera),
    L = !1,
    Y = {
        Int8Array: 1,
        Uint8Array: 1,
        Uint8ClampedArray: 1,
        Int16Array: 2,
        Uint16Array: 2,
        Int32Array: 4,
        Uint32Array: 4,
        Float32Array: 4,
        Float64Array: 8,
    },
    D = { BigInt64Array: 8, BigUint64Array: 8 },
    S = function (r) {
        var t = T(r);
        if (u(t)) {
            var e = b(t);
            return e && c(e, V) ? e[V] : S(t);
        }
    },
    k = function (r) {
        if (!u(r)) return !1;
        var t = s(r);
        return c(Y, t) || c(D, t);
    };
for (n in Y) (a = (o = p[n]) && o.prototype) ? (I(a)[V] = o) : (j = !1);
for (n in D) (a = (o = p[n]) && o.prototype) && (I(a)[V] = o);
if (
    (!j || !y(M) || M === Function.prototype) &&
    ((M = function () {
        throw new m("Incorrect invocation");
    }),
    j)
)
    for (n in Y) p[n] && w(p[n], M);
if ((!j || !P || P === U) && ((P = M.prototype), j)) for (n in Y) p[n] && w(p[n].prototype, P);
if ((j && T(_) !== P && w(_, P), f && !c(P, B)))
    for (n in ((L = !0),
    A(P, B, {
        configurable: !0,
        get: function () {
            return u(this) ? this[F] : void 0;
        },
    }),
    Y))
        p[n] && h(p[n], F, n);
r.exports = {
    NATIVE_ARRAY_BUFFER_VIEWS: j,
    TYPED_ARRAY_TAG: L && F,
    aTypedArray: function (r) {
        if (k(r)) return r;
        throw new m("Target is not a typed array");
    },
    aTypedArrayConstructor: function (r) {
        if (y(r) && (!w || g(M, r))) return r;
        throw new m(d(r) + " is not a typed array constructor");
    },
    exportTypedArrayMethod: function (r, t, e, n) {
        if (f) {
            if (e)
                for (var o in Y) {
                    var a = p[o];
                    if (a && c(a.prototype, r))
                        try {
                            delete a.prototype[r];
                        } catch (e) {
                            try {
                                a.prototype[r] = t;
                            } catch (r) {}
                        }
                }
            (!P[r] || e) && v(P, r, e ? t : (j && C[r]) || t, n);
        }
    },
    exportTypedArrayStaticMethod: function (r, t, e) {
        var n, o;
        if (f) {
            if (w) {
                if (e) {
                    for (n in Y)
                        if ((o = p[n]) && c(o, r))
                            try {
                                delete o[r];
                            } catch (r) {}
                }
                if (M[r] && !e) return;
                try {
                    return v(M, r, e ? t : (j && M[r]) || t);
                } catch (r) {}
            }
            for (n in Y) (o = p[n]) && (!o[r] || e) && v(o, r, t);
        }
    },
    getTypedArrayConstructor: S,
    isView: function (r) {
        if (!u(r)) return !1;
        var t = s(r);
        return "DataView" === t || c(Y, t) || c(D, t);
    },
    isTypedArray: k,
    TypedArray: M,
    TypedArrayPrototype: P,
};
