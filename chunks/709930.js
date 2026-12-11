var n = r(626800),
    i = r(133491),
    a = r(356681),
    o = r(634587);
function s(e) {
    return e.call.bind(e);
}
var l = "u" > typeof BigInt,
    u = "u" > typeof Symbol,
    c = s(Object.prototype.toString),
    d = s(Number.prototype.valueOf),
    f = s(String.prototype.valueOf),
    h = s(Boolean.prototype.valueOf);
if (l) var p = s(BigInt.prototype.valueOf);
if (u) var m = s(Symbol.prototype.valueOf);
function g(e, t) {
    if ("object" != typeof e) return !1;
    try {
        return (t(e), !0);
    } catch (e) {
        return !1;
    }
}
function y(e) {
    return "[object Map]" === c(e);
}
function v(e) {
    return "[object Set]" === c(e);
}
function b(e) {
    return "[object WeakMap]" === c(e);
}
function _(e) {
    return "[object WeakSet]" === c(e);
}
function w(e) {
    return "[object ArrayBuffer]" === c(e);
}
function E(e) {
    return !("u" < typeof ArrayBuffer) && (w.working ? w(e) : e instanceof ArrayBuffer);
}
function x(e) {
    return "[object DataView]" === c(e);
}
function T(e) {
    return !("u" < typeof DataView) && (x.working ? x(e) : e instanceof DataView);
}
((t.isArgumentsObject = n),
    (t.isGeneratorFunction = i),
    (t.isTypedArray = o),
    (t.isPromise = function (e) {
        return (
            ("u" > typeof Promise && e instanceof Promise) ||
            (null !== e && "object" == typeof e && "function" == typeof e.then && "function" == typeof e.catch)
        );
    }),
    (t.isArrayBufferView = function (e) {
        return "u" > typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : o(e) || T(e);
    }),
    (t.isUint8Array = function (e) {
        return "Uint8Array" === a(e);
    }),
    (t.isUint8ClampedArray = function (e) {
        return "Uint8ClampedArray" === a(e);
    }),
    (t.isUint16Array = function (e) {
        return "Uint16Array" === a(e);
    }),
    (t.isUint32Array = function (e) {
        return "Uint32Array" === a(e);
    }),
    (t.isInt8Array = function (e) {
        return "Int8Array" === a(e);
    }),
    (t.isInt16Array = function (e) {
        return "Int16Array" === a(e);
    }),
    (t.isInt32Array = function (e) {
        return "Int32Array" === a(e);
    }),
    (t.isFloat32Array = function (e) {
        return "Float32Array" === a(e);
    }),
    (t.isFloat64Array = function (e) {
        return "Float64Array" === a(e);
    }),
    (t.isBigInt64Array = function (e) {
        return "BigInt64Array" === a(e);
    }),
    (t.isBigUint64Array = function (e) {
        return "BigUint64Array" === a(e);
    }),
    (y.working = "u" > typeof Map && y(new Map())),
    (t.isMap = function (e) {
        return !("u" < typeof Map) && (y.working ? y(e) : e instanceof Map);
    }),
    (v.working = "u" > typeof Set && v(new Set())),
    (t.isSet = function (e) {
        return !("u" < typeof Set) && (v.working ? v(e) : e instanceof Set);
    }),
    (b.working = "u" > typeof WeakMap && b(new WeakMap())),
    (t.isWeakMap = function (e) {
        return !("u" < typeof WeakMap) && (b.working ? b(e) : e instanceof WeakMap);
    }),
    (_.working = "u" > typeof WeakSet && _(new WeakSet())),
    (t.isWeakSet = function (e) {
        return _(e);
    }),
    (w.working = "u" > typeof ArrayBuffer && w(new ArrayBuffer())),
    (t.isArrayBuffer = E),
    (x.working = "u" > typeof ArrayBuffer && "u" > typeof DataView && x(new DataView(new ArrayBuffer(1), 0, 1))),
    (t.isDataView = T));
var C = "u" > typeof SharedArrayBuffer ? SharedArrayBuffer : void 0;
function P(e) {
    return "[object SharedArrayBuffer]" === c(e);
}
function S(e) {
    return void 0 !== C && (void 0 === P.working && (P.working = P(new C())), P.working ? P(e) : e instanceof C);
}
function k(e) {
    return g(e, d);
}
function A(e) {
    return g(e, f);
}
function M(e) {
    return g(e, h);
}
function R(e) {
    return l && g(e, p);
}
function O(e) {
    return u && g(e, m);
}
((t.isSharedArrayBuffer = S),
    (t.isAsyncFunction = function (e) {
        return "[object AsyncFunction]" === c(e);
    }),
    (t.isMapIterator = function (e) {
        return "[object Map Iterator]" === c(e);
    }),
    (t.isSetIterator = function (e) {
        return "[object Set Iterator]" === c(e);
    }),
    (t.isGeneratorObject = function (e) {
        return "[object Generator]" === c(e);
    }),
    (t.isWebAssemblyCompiledModule = function (e) {
        return "[object WebAssembly.Module]" === c(e);
    }),
    (t.isNumberObject = k),
    (t.isStringObject = A),
    (t.isBooleanObject = M),
    (t.isBigIntObject = R),
    (t.isSymbolObject = O),
    (t.isBoxedPrimitive = function (e) {
        return k(e) || A(e) || M(e) || R(e) || O(e);
    }),
    (t.isAnyArrayBuffer = function (e) {
        return "u" > typeof Uint8Array && (E(e) || S(e));
    }),
    ["isProxy", "isExternal", "isModuleNamespaceObject"].forEach(function (e) {
        Object.defineProperty(t, e, {
            enumerable: !1,
            value: function () {
                throw Error(e + " is not supported in userland");
            },
        });
    }));
