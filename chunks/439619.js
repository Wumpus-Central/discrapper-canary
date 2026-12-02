var n,
    i = r(624462),
    a = r(866307),
    o = r(216233),
    s = r(333654),
    l = r(896758),
    u = r(870064),
    c = r(741623),
    d = r(913789),
    f = r(603763),
    p = r(949893),
    h = r(783277),
    m = r(658471),
    g = r(327709),
    y = r(682587),
    v = r(138478),
    b = Function,
    w = function (e) {
        try {
            return b('"use strict"; return (' + e + ").constructor;")();
        } catch (e) {}
    },
    _ = r(267768),
    E = r(969001),
    C = function () {
        throw new c();
    },
    x = _
        ? (function () {
              try {
                  return (arguments.callee, C);
              } catch (e) {
                  try {
                      return _(arguments, "callee").get;
                  } catch (e) {
                      return C;
                  }
              }
          })()
        : C,
    T = r(912877)(),
    S = r(428495),
    P = r(755311),
    M = r(521033),
    k = r(343920),
    A = r(357522),
    R = {},
    O = "u" > typeof Uint8Array && S ? S(Uint8Array) : n,
    I = {
        __proto__: null,
        "%AggregateError%": "u" < typeof AggregateError ? n : AggregateError,
        "%Array%": Array,
        "%ArrayBuffer%": "u" < typeof ArrayBuffer ? n : ArrayBuffer,
        "%ArrayIteratorPrototype%": T && S ? S([][Symbol.iterator]()) : n,
        "%AsyncFromSyncIteratorPrototype%": n,
        "%AsyncFunction%": R,
        "%AsyncGenerator%": R,
        "%AsyncGeneratorFunction%": R,
        "%AsyncIteratorPrototype%": R,
        "%Atomics%": "u" < typeof Atomics ? n : Atomics,
        "%BigInt%": "u" < typeof BigInt ? n : BigInt,
        "%BigInt64Array%": "u" < typeof BigInt64Array ? n : BigInt64Array,
        "%BigUint64Array%": "u" < typeof BigUint64Array ? n : BigUint64Array,
        "%Boolean%": Boolean,
        "%DataView%": "u" < typeof DataView ? n : DataView,
        "%Date%": Date,
        "%decodeURI%": decodeURI,
        "%decodeURIComponent%": decodeURIComponent,
        "%encodeURI%": encodeURI,
        "%encodeURIComponent%": encodeURIComponent,
        "%Error%": a,
        "%eval%": eval,
        "%EvalError%": o,
        "%Float16Array%": "u" < typeof Float16Array ? n : Float16Array,
        "%Float32Array%": "u" < typeof Float32Array ? n : Float32Array,
        "%Float64Array%": "u" < typeof Float64Array ? n : Float64Array,
        "%FinalizationRegistry%": "u" < typeof FinalizationRegistry ? n : FinalizationRegistry,
        "%Function%": b,
        "%GeneratorFunction%": R,
        "%Int8Array%": "u" < typeof Int8Array ? n : Int8Array,
        "%Int16Array%": "u" < typeof Int16Array ? n : Int16Array,
        "%Int32Array%": "u" < typeof Int32Array ? n : Int32Array,
        "%isFinite%": isFinite,
        "%isNaN%": isNaN,
        "%IteratorPrototype%": T && S ? S(S([][Symbol.iterator]())) : n,
        "%JSON%": "object" == typeof JSON ? JSON : n,
        "%Map%": "u" < typeof Map ? n : Map,
        "%MapIteratorPrototype%": "u" > typeof Map && T && S ? S(new Map()[Symbol.iterator]()) : n,
        "%Math%": Math,
        "%Number%": Number,
        "%Object%": i,
        "%Object.getOwnPropertyDescriptor%": _,
        "%parseFloat%": parseFloat,
        "%parseInt%": parseInt,
        "%Promise%": "u" < typeof Promise ? n : Promise,
        "%Proxy%": "u" < typeof Proxy ? n : Proxy,
        "%RangeError%": s,
        "%ReferenceError%": l,
        "%Reflect%": "u" < typeof Reflect ? n : Reflect,
        "%RegExp%": RegExp,
        "%Set%": "u" < typeof Set ? n : Set,
        "%SetIteratorPrototype%": "u" > typeof Set && T && S ? S(new Set()[Symbol.iterator]()) : n,
        "%SharedArrayBuffer%": "u" < typeof SharedArrayBuffer ? n : SharedArrayBuffer,
        "%String%": String,
        "%StringIteratorPrototype%": T && S ? S(""[Symbol.iterator]()) : n,
        "%Symbol%": T ? Symbol : n,
        "%SyntaxError%": u,
        "%ThrowTypeError%": x,
        "%TypedArray%": O,
        "%TypeError%": c,
        "%Uint8Array%": "u" < typeof Uint8Array ? n : Uint8Array,
        "%Uint8ClampedArray%": "u" < typeof Uint8ClampedArray ? n : Uint8ClampedArray,
        "%Uint16Array%": "u" < typeof Uint16Array ? n : Uint16Array,
        "%Uint32Array%": "u" < typeof Uint32Array ? n : Uint32Array,
        "%URIError%": d,
        "%WeakMap%": "u" < typeof WeakMap ? n : WeakMap,
        "%WeakRef%": "u" < typeof WeakRef ? n : WeakRef,
        "%WeakSet%": "u" < typeof WeakSet ? n : WeakSet,
        "%Function.prototype.call%": A,
        "%Function.prototype.apply%": k,
        "%Object.defineProperty%": E,
        "%Object.getPrototypeOf%": P,
        "%Math.abs%": f,
        "%Math.floor%": p,
        "%Math.max%": h,
        "%Math.min%": m,
        "%Math.pow%": g,
        "%Math.round%": y,
        "%Math.sign%": v,
        "%Reflect.getPrototypeOf%": M,
    };
if (S)
    try {
        null.error;
    } catch (e) {
        var D = S(S(e));
        I["%Error.prototype%"] = D;
    }
var N = function e(t) {
        var r;
        if ("%AsyncFunction%" === t) r = w("async function () {}");
        else if ("%GeneratorFunction%" === t) r = w("function* () {}");
        else if ("%AsyncGeneratorFunction%" === t) r = w("async function* () {}");
        else if ("%AsyncGenerator%" === t) {
            var n = e("%AsyncGeneratorFunction%");
            n && (r = n.prototype);
        } else if ("%AsyncIteratorPrototype%" === t) {
            var i = e("%AsyncGenerator%");
            i && S && (r = S(i.prototype));
        }
        return ((I[t] = r), r);
    },
    L = {
        __proto__: null,
        "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
        "%ArrayPrototype%": ["Array", "prototype"],
        "%ArrayProto_entries%": ["Array", "prototype", "entries"],
        "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
        "%ArrayProto_keys%": ["Array", "prototype", "keys"],
        "%ArrayProto_values%": ["Array", "prototype", "values"],
        "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
        "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
        "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
        "%BooleanPrototype%": ["Boolean", "prototype"],
        "%DataViewPrototype%": ["DataView", "prototype"],
        "%DatePrototype%": ["Date", "prototype"],
        "%ErrorPrototype%": ["Error", "prototype"],
        "%EvalErrorPrototype%": ["EvalError", "prototype"],
        "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
        "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
        "%FunctionPrototype%": ["Function", "prototype"],
        "%Generator%": ["GeneratorFunction", "prototype"],
        "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
        "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
        "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
        "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
        "%JSONParse%": ["JSON", "parse"],
        "%JSONStringify%": ["JSON", "stringify"],
        "%MapPrototype%": ["Map", "prototype"],
        "%NumberPrototype%": ["Number", "prototype"],
        "%ObjectPrototype%": ["Object", "prototype"],
        "%ObjProto_toString%": ["Object", "prototype", "toString"],
        "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
        "%PromisePrototype%": ["Promise", "prototype"],
        "%PromiseProto_then%": ["Promise", "prototype", "then"],
        "%Promise_all%": ["Promise", "all"],
        "%Promise_reject%": ["Promise", "reject"],
        "%Promise_resolve%": ["Promise", "resolve"],
        "%RangeErrorPrototype%": ["RangeError", "prototype"],
        "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
        "%RegExpPrototype%": ["RegExp", "prototype"],
        "%SetPrototype%": ["Set", "prototype"],
        "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
        "%StringPrototype%": ["String", "prototype"],
        "%SymbolPrototype%": ["Symbol", "prototype"],
        "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
        "%TypedArrayPrototype%": ["TypedArray", "prototype"],
        "%TypeErrorPrototype%": ["TypeError", "prototype"],
        "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
        "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
        "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
        "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
        "%URIErrorPrototype%": ["URIError", "prototype"],
        "%WeakMapPrototype%": ["WeakMap", "prototype"],
        "%WeakSetPrototype%": ["WeakSet", "prototype"],
    },
    F = r(94867),
    j = r(353841),
    B = F.call(A, Array.prototype.concat),
    $ = F.call(k, Array.prototype.splice),
    U = F.call(A, String.prototype.replace),
    W = F.call(A, String.prototype.slice),
    V = F.call(A, RegExp.prototype.exec),
    H = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
    z = /\\(\\)?/g,
    K = function (e) {
        var t = W(e, 0, 1),
            r = W(e, -1);
        if ("%" === t && "%" !== r) throw new u("invalid intrinsic syntax, expected closing `%`");
        if ("%" === r && "%" !== t) throw new u("invalid intrinsic syntax, expected opening `%`");
        var n = [];
        return (
            U(e, H, function (e, t, r, i) {
                n[n.length] = r ? U(i, z, "$1") : t || e;
            }),
            n
        );
    },
    Y = function (e, t) {
        var r,
            n = e;
        if ((j(L, n) && (n = "%" + (r = L[n])[0] + "%"), j(I, n))) {
            var i = I[n];
            if ((i === R && (i = N(n)), void 0 === i && !t))
                throw new c("intrinsic " + e + " exists, but is not available. Please file an issue!");
            return { alias: r, name: n, value: i };
        }
        throw new u("intrinsic " + e + " does not exist!");
    };
e.exports = function (e, t) {
    if ("string" != typeof e || 0 === e.length) throw new c("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && "boolean" != typeof t) throw new c('"allowMissing" argument must be a boolean');
    if (null === V(/^%?[^%]*%?$/, e))
        throw new u("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var r = K(e),
        n = r.length > 0 ? r[0] : "",
        i = Y("%" + n + "%", t),
        a = i.name,
        o = i.value,
        s = !1,
        l = i.alias;
    l && ((n = l[0]), $(r, B([0, 1], l)));
    for (var d = 1, f = !0; d < r.length; d += 1) {
        var p = r[d],
            h = W(p, 0, 1),
            m = W(p, -1);
        if (('"' === h || "'" === h || "`" === h || '"' === m || "'" === m || "`" === m) && h !== m)
            throw new u("property names with quotes must have matching quotes");
        if ((("constructor" !== p && f) || (s = !0), (n += "." + p), j(I, (a = "%" + n + "%")))) o = I[a];
        else if (null != o) {
            if (!(p in o)) {
                if (!t) throw new c("base intrinsic for " + e + " exists, but the property is not available.");
                return;
            }
            if (_ && d + 1 >= r.length) {
                var g = _(o, p);
                o = (f = !!g) && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
            } else ((f = j(o, p)), (o = o[p]));
            f && !s && (I[a] = o);
        }
    }
    return o;
};
