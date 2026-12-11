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
    h = r(949893),
    p = r(783277),
    m = r(658471),
    g = r(327709),
    y = r(682587),
    v = r(138478),
    b = Function,
    _ = function (e) {
        try {
            return b('"use strict"; return (' + e + ").constructor;")();
        } catch (e) {}
    },
    w = r(267768),
    E = r(969001),
    x = function () {
        throw new c();
    },
    T = w
        ? (function () {
              try {
                  return (arguments.callee, x);
              } catch (e) {
                  try {
                      return w(arguments, "callee").get;
                  } catch (e) {
                      return x;
                  }
              }
          })()
        : x,
    C = r(912877)(),
    P = r(428495),
    S = r(755311),
    k = r(521033),
    A = r(343920),
    M = r(357522),
    R = {},
    O = "u" > typeof Uint8Array && P ? P(Uint8Array) : n,
    I = {
        __proto__: null,
        "%AggregateError%": "u" < typeof AggregateError ? n : AggregateError,
        "%Array%": Array,
        "%ArrayBuffer%": "u" < typeof ArrayBuffer ? n : ArrayBuffer,
        "%ArrayIteratorPrototype%": C && P ? P([][Symbol.iterator]()) : n,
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
        "%IteratorPrototype%": C && P ? P(P([][Symbol.iterator]())) : n,
        "%JSON%": "object" == typeof JSON ? JSON : n,
        "%Map%": "u" < typeof Map ? n : Map,
        "%MapIteratorPrototype%": "u" > typeof Map && C && P ? P(new Map()[Symbol.iterator]()) : n,
        "%Math%": Math,
        "%Number%": Number,
        "%Object%": i,
        "%Object.getOwnPropertyDescriptor%": w,
        "%parseFloat%": parseFloat,
        "%parseInt%": parseInt,
        "%Promise%": "u" < typeof Promise ? n : Promise,
        "%Proxy%": "u" < typeof Proxy ? n : Proxy,
        "%RangeError%": s,
        "%ReferenceError%": l,
        "%Reflect%": "u" < typeof Reflect ? n : Reflect,
        "%RegExp%": RegExp,
        "%Set%": "u" < typeof Set ? n : Set,
        "%SetIteratorPrototype%": "u" > typeof Set && C && P ? P(new Set()[Symbol.iterator]()) : n,
        "%SharedArrayBuffer%": "u" < typeof SharedArrayBuffer ? n : SharedArrayBuffer,
        "%String%": String,
        "%StringIteratorPrototype%": C && P ? P(""[Symbol.iterator]()) : n,
        "%Symbol%": C ? Symbol : n,
        "%SyntaxError%": u,
        "%ThrowTypeError%": T,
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
        "%Function.prototype.call%": M,
        "%Function.prototype.apply%": A,
        "%Object.defineProperty%": E,
        "%Object.getPrototypeOf%": S,
        "%Math.abs%": f,
        "%Math.floor%": h,
        "%Math.max%": p,
        "%Math.min%": m,
        "%Math.pow%": g,
        "%Math.round%": y,
        "%Math.sign%": v,
        "%Reflect.getPrototypeOf%": k,
    };
if (P)
    try {
        null.error;
    } catch (e) {
        var D = P(P(e));
        I["%Error.prototype%"] = D;
    }
var L = function e(t) {
        var r;
        if ("%AsyncFunction%" === t) r = _("async function () {}");
        else if ("%GeneratorFunction%" === t) r = _("function* () {}");
        else if ("%AsyncGeneratorFunction%" === t) r = _("async function* () {}");
        else if ("%AsyncGenerator%" === t) {
            var n = e("%AsyncGeneratorFunction%");
            n && (r = n.prototype);
        } else if ("%AsyncIteratorPrototype%" === t) {
            var i = e("%AsyncGenerator%");
            i && P && (r = P(i.prototype));
        }
        return ((I[t] = r), r);
    },
    N = {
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
    V = F.call(M, Array.prototype.concat),
    B = F.call(A, Array.prototype.splice),
    U = F.call(M, String.prototype.replace),
    $ = F.call(M, String.prototype.slice),
    W = F.call(M, RegExp.prototype.exec),
    H = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
    z = /\\(\\)?/g,
    K = function (e) {
        var t = $(e, 0, 1),
            r = $(e, -1);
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
    G = function (e, t) {
        var r,
            n = e;
        if ((j(N, n) && (n = "%" + (r = N[n])[0] + "%"), j(I, n))) {
            var i = I[n];
            if ((i === R && (i = L(n)), void 0 === i && !t))
                throw new c("intrinsic " + e + " exists, but is not available. Please file an issue!");
            return { alias: r, name: n, value: i };
        }
        throw new u("intrinsic " + e + " does not exist!");
    };
e.exports = function (e, t) {
    if ("string" != typeof e || 0 === e.length) throw new c("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && "boolean" != typeof t) throw new c('"allowMissing" argument must be a boolean');
    if (null === W(/^%?[^%]*%?$/, e))
        throw new u("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var r = K(e),
        n = r.length > 0 ? r[0] : "",
        i = G("%" + n + "%", t),
        a = i.name,
        o = i.value,
        s = !1,
        l = i.alias;
    l && ((n = l[0]), B(r, V([0, 1], l)));
    for (var d = 1, f = !0; d < r.length; d += 1) {
        var h = r[d],
            p = $(h, 0, 1),
            m = $(h, -1);
        if (('"' === p || "'" === p || "`" === p || '"' === m || "'" === m || "`" === m) && p !== m)
            throw new u("property names with quotes must have matching quotes");
        if ((("constructor" !== h && f) || (s = !0), (n += "." + h), j(I, (a = "%" + n + "%")))) o = I[a];
        else if (null != o) {
            if (!(h in o)) {
                if (!t) throw new c("base intrinsic for " + e + " exists, but the property is not available.");
                return;
            }
            if (w && d + 1 >= r.length) {
                var g = w(o, h);
                o = (f = !!g) && "get" in g && !("originalValue" in g.get) ? g.get : o[h];
            } else ((f = j(o, h)), (o = o[h]));
            f && !s && (I[a] = o);
        }
    }
    return o;
};
