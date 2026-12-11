var r, i;
let a, o, u, s, l, c, f, d, h, p;
function m(e) {
    let t = Object.values(e).filter((e) => "number" == typeof e);
    return Object.entries(e)
        .filter(([e, n]) => -1 === t.indexOf(+e))
        .map(([e, t]) => t);
}
function y(e, t = "|") {
    return e.map((e) => N(e)).join(t);
}
function v(e, t) {
    return "bigint" == typeof t ? t.toString() : t;
}
n.d(t, { k5n: () => rF, Ikc: () => rM, jgl: () => rI, YjP: () => ri });
class g {
    constructor(e) {
        ((this._getter = e), (this._value = void 0));
    }
    get value() {
        let e = this._getter;
        return (void 0 !== e && ((this._value = e()), (this._getter = void 0)), this._value);
    }
}
function b(e) {
    let t = +!!e.startsWith("^"),
        n = e.endsWith("$") ? e.length - 1 : e.length;
    return e.slice(t, n);
}
function _(e, t, n) {
    Object.defineProperty(e, t, { value: n, writable: !0, enumerable: !0, configurable: !0 });
}
function w(e) {
    let t = Object.getOwnPropertyDescriptor(e, "shape");
    return t?.get ? t.get.raw : t?.value;
}
function k(e) {
    return w(e._zod.def) ?? e._zod.def.shape;
}
function x(e, t, n) {
    Object.defineProperty(e, t, {
        get() {
            let e = n();
            return (_(this, t, e), e);
        },
        enumerable: !0,
        configurable: !0,
    });
}
function S(e, t, n) {
    t in e ? _(e, t, n) : (e[t] = n);
}
function O(e, t, n, r) {
    let i = k(t);
    for (let a of n) {
        let n = Object.getOwnPropertyDescriptor(i, a);
        n.enumerable &&
            (n.get
                ? x(e, a, () => {
                      let e = t._zod.def.shape[a];
                      return r ? r(e, a) : e;
                  })
                : S(e, a, r ? r(n.value, a) : n.value));
    }
}
function E(...e) {
    let t = {};
    for (let n of e) Object.assign(t, Object.getOwnPropertyDescriptors(n));
    return Object.defineProperties({}, t);
}
let T = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function A(e) {
    return "object" == typeof e && null !== e && !Array.isArray(e);
}
let P = new g(() => {
    if (eu.jitless || ("u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare"))) return !1;
    try {
        return (Function(""), !0);
    } catch (e) {
        return !1;
    }
});
function C(e) {
    if (!1 === A(e)) return !1;
    let t = e.constructor;
    if (void 0 === t || "function" != typeof t) return !0;
    let n = t.prototype;
    return !1 !== A(n) && !1 !== Object.prototype.hasOwnProperty.call(n, "isPrototypeOf");
}
function R(e) {
    return C(e)
        ? { ...e }
        : Array.isArray(e)
          ? [...e]
          : e instanceof Map
            ? new Map(e)
            : e instanceof Set
              ? new Set(e)
              : e;
}
let j = new Set(["string", "number", "symbol"]);
function D(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function M(e, t, n) {
    let r = new e._zod.constr(t ?? e._zod.def);
    return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function z(e) {
    if (!e) return {};
    if ("string" == typeof e) return { error: () => e };
    if (e?.message !== void 0) {
        if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
        e.error = e.message;
    }
    return (delete e.message, "string" == typeof e.error) ? { ...e, error: () => e.error } : e;
}
function N(e) {
    return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
}
let L = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-0x80000000, 0x7fffffff],
        uint32: [0, 0xffffffff],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
    },
    I = {
        int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
        uint64: [BigInt(0), BigInt("18446744073709551615")],
    };
function U(e, t) {
    let n = k(e),
        r = [];
    for (let e of Reflect.ownKeys(t)) {
        if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
        t[e] && r.push(e);
    }
    return r;
}
function F(e, t) {
    let n = {};
    O(n, e, Reflect.ownKeys(k(e)));
    for (let e of Reflect.ownKeys(t)) {
        let r = Object.getOwnPropertyDescriptor(t, e);
        r.enumerable && (r.get ? x(n, e, () => t[e]) : S(n, e, r.value));
    }
    return n;
}
function Y(e, t, n, r = "partial") {
    let i = t._zod.def.checks;
    if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
    let a = n ? new Set(U(t, n)) : void 0,
        o = {};
    return (
        O(
            o,
            t,
            Reflect.ownKeys(k(t)),
            e && ((t, n) => (a && !a.has(n) ? t : new e({ type: "optional", innerType: t }))),
        ),
        M(t, E(t._zod.def, { shape: o, checks: [] }))
    );
}
function $(e, t = 0) {
    if (!0 === e.aborted) return !0;
    for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
    return !1;
}
function Z(e, t) {
    return t.map((t) => (t.path ?? (t.path = []), t.path.unshift(e), t));
}
function W(e) {
    return "string" == typeof e ? e : e?.message;
}
function B(e) {
    let t = [];
    for (let n of e ?? []) {
        let e = n._zod.def;
        if (!/_(length|size)$|_equals$/.test(e.check)) break;
        let r = e.maximum ?? e.length ?? e.size;
        r >= 0 && t.push([r, n]);
    }
    return t;
}
function H(e, t, n) {
    var r;
    for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function q(e, t, n) {
    let r = e.inst?._zod?.traits;
    r?.has("$ZodType") && (r.has("$ZodCheck") ? (e.schema ?? (e.schema = e.inst)) : (e.schema = e.inst));
    let i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0,
        a = e.message
            ? e.message
            : (W(e.inst?._zod.def?.error?.(e)) ??
              W(i?.(e)) ??
              W(t?.error?.(e)) ??
              W(n.customError?.(e)) ??
              W(n.localeError?.(e)) ??
              "Invalid input"),
        o = {};
    for (let t of Object.keys(e))
        "inst" !== t && "schema" !== t && "continue" !== t && "input" !== t && "__proto__" !== t && (o[t] = e[t]);
    return (o.path ?? (o.path = []), (o.message = a), t?.reportInput && (o.input = e.input), o);
}
let V = /[\uD800-\uDBFF]/;
function G(e) {
    let t = e.length;
    if (!V.test(e)) return t;
    let n = t;
    for (let r = 0; r < t - 1; r++)
        (64512 & e.charCodeAt(r)) == 55296 && (64512 & e.charCodeAt(r + 1)) == 56320 && (n--, r++);
    return n;
}
function X(e) {
    return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
}
function K(...e) {
    let [t, n, r] = e;
    return "string" == typeof t ? { message: t, code: "custom", input: n, inst: r } : { ...t };
}
function Q(e, t, n, r = !0) {
    return (Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n);
}
let J = !1,
    ee = {
        configurable: !0,
        get() {
            J = !0;
        },
    };
function et(e, t, n) {
    let r = Object.getPrototypeOf(e._zod);
    if (t in r && a !== e._zod) {
        a = void 0;
        return;
    }
    ((a = e._zod),
        Object.defineProperty(r, t, {
            configurable: !0,
            get() {
                Object.defineProperty(this, t, ee);
                let e = J;
                J = !1;
                try {
                    let r = n(this);
                    return (
                        J
                            ? delete this[t]
                            : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: r }),
                        (J = J || e),
                        r
                    );
                } catch (n) {
                    throw (delete this[t], (J = J || e), n);
                }
            },
            set(e) {
                Object.defineProperty(this, t, { configurable: !0, writable: !0, value: e });
            },
        }));
}
let en = { value: void 0, enumerable: !1 },
    er = "captureStackTrace" in Error ? Error : null;
function ei(e, t, n, r) {
    function i(e) {
        ((this.def = e), (this.constr = l), (this.traits = new Set()));
    }
    i.prototype = {};
    let a = n && new WeakSet();
    function o(r, o) {
        if (r._zod) {
            if (r._zod.traits.has(e)) return;
        } else {
            en.value = new i(o);
            try {
                Object.defineProperty(r, "_zod", en);
            } finally {
                en.value = void 0;
            }
        }
        if ((r._zod.traits.add(e), t(r, o), a)) {
            let e = Object.getPrototypeOf(r),
                t = r._zod.constr.prototype,
                i = e;
            for (; i && i !== t;) i = Object.getPrototypeOf(i);
            let o = i ?? e;
            if (!a.has(o)) {
                a.add(o);
                for (let e in n) {
                    let t = Object.getOwnPropertyDescriptor(n, e);
                    t.get
                        ? Object.defineProperty(o, e, { ...t, enumerable: !1 })
                        : (function (e, t, n) {
                              Object.defineProperty(e, t, {
                                  configurable: !0,
                                  get() {
                                      return this == null ? n : Q(this, t, n.bind(this));
                                  },
                                  set(e) {
                                      Q(this, t, e);
                                  },
                              });
                          })(o, e, t.value);
                }
            }
        }
        let u = l.prototype;
        for (let e in u) Object.prototype.hasOwnProperty.call(u, e) && (e in r || (r[e] = u[e].bind(r)));
    }
    let u = r?.Parent ?? Object;
    class s extends u {}
    function l(e) {
        let t = r?.Parent
            ? (function (e) {
                  let t = er;
                  if (t) {
                      let n = t.stackTraceLimit;
                      if ("number" == typeof n) {
                          try {
                              t.stackTraceLimit = 0;
                          } catch {
                              return ((er = null), new e());
                          }
                          try {
                              return new e();
                          } finally {
                              t.stackTraceLimit = n;
                          }
                      }
                  }
                  return new e();
              })(s)
            : this;
        o(t, e);
        let n = t._zod.deferred;
        if (n) {
            for (let e of n) e();
            t._zod.deferred = void 0;
        }
        let i = globalThis.__zod_globalConfig?.postProcessor;
        return (i && i(t), t);
    }
    return (
        Object.defineProperty(s, "name", { value: e }),
        Object.defineProperty(l, "init", { value: o }),
        Object.defineProperty(l, Symbol.hasInstance, {
            value: (t) => (!!r?.Parent && t instanceof r.Parent) || t?._zod?.traits?.has(e),
        }),
        Object.defineProperty(l, "name", { value: e }),
        l
    );
}
class ea extends Error {
    constructor() {
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
}
class eo extends Error {
    constructor(e) {
        (super(`Encountered unidirectional transform during encode: ${e}`), (this.name = "ZodEncodeError"));
    }
}
(r = globalThis).__zod_globalConfig ?? (r.__zod_globalConfig = {});
let eu = globalThis.__zod_globalConfig;
function es(e) {
    return (e && Object.assign(eu, e), eu);
}
class el extends Error {
    constructor() {
        (super("Cannot parse a reference cycle that closes through a transform"), (this.name = "ZodCyclicError"));
    }
}
let ec = "~memo",
    ef = [];
function ed(e) {
    return null !== e && "object" == typeof e;
}
function eh(e) {
    return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }));
}
let ep = new WeakMap(),
    em = [],
    ey = {
        alloc(e, t, n) {
            let r = o;
            if (!r) return n;
            o = void 0;
            let i = { value: n, issues: null };
            return (r.set(t.value, i), em.push(i), n);
        },
        guard(e) {
            var t;
            ((t = e._zod).deferred ?? (t.deferred = []),
                e._zod.deferred.push(() => {
                    let t = e._zod.parse,
                        n = (e, n) => {
                            var r, i;
                            let a;
                            if (
                                "backward" !== n.direction &&
                                ((r = n), (i = e.value), void 0 !== (a = r[ec]?.backEdges) && ed(i) && a.has(i))
                            )
                                throw new el();
                            return t(e, n);
                        };
                    ((e._zod.parse = n), e._zod.run === t && (e._zod.run = n));
                }));
        },
        attach(e) {
            var t;
            let n,
                r,
                i,
                a = !1;
            ((t = e._zod).deferred ?? (t.deferred = []),
                e._zod.deferred.push(() => {
                    let t = e._zod.parse,
                        u = (s, l) => {
                            let c;
                            if (void 0 === n) {
                                let r = (function e(t, n, r) {
                                    var i, a;
                                    let o = ep.get(t);
                                    if (void 0 !== o) return 2 * !!o;
                                    if (n.has(t)) return 2;
                                    n.add(t);
                                    let u = 0,
                                        s = (t) => {
                                            if (2 !== u && t?._zod) {
                                                let i = e(t, n, r);
                                                i > u && (u = i);
                                            }
                                        },
                                        l = (e) => {
                                            e > u && (u = e);
                                        },
                                        c = t._zod.def;
                                    switch (c.type) {
                                        case "object": {
                                            let t = w(c);
                                            (l(
                                                t
                                                    ? ((t, i) => {
                                                          let a = 0;
                                                          for (let o of Reflect.ownKeys(t)) {
                                                              let u = Object.getOwnPropertyDescriptor(t, o);
                                                              if (i && !u.enumerable) continue;
                                                              let s = u.get ? 1 : u.value?._zod ? e(u.value, n, r) : 0;
                                                              s > a && (a = s);
                                                          }
                                                          return a;
                                                      })(t, !0)
                                                    : 1,
                                            ),
                                                s(c.catchall));
                                            break;
                                        }
                                        case "array":
                                            s(c.element);
                                            break;
                                        case "tuple":
                                            for (let e of c.items) s(e);
                                            s(c.rest);
                                            break;
                                        case "record":
                                        case "map":
                                            (s(c.keyType), s(c.valueType));
                                            break;
                                        case "set":
                                            s(c.valueType);
                                            break;
                                        case "union":
                                            for (let e of c.options) s(e);
                                            break;
                                        case "intersection":
                                            (s(c.left), s(c.right));
                                            break;
                                        case "optional":
                                        case "nullable":
                                        case "default":
                                        case "prefault":
                                        case "catch":
                                        case "readonly":
                                        case "nonoptional":
                                        case "promise":
                                        case "success":
                                            s(c.innerType);
                                            break;
                                        case "pipe":
                                            (s(c.in), s(c.out));
                                            break;
                                        case "function":
                                            (s(c.input), s(c.output));
                                            break;
                                        case "lazy": {
                                            let i = c._cachedInner ?? (r ? t._zod.innerType : void 0);
                                            l(i ? e(i, n, !1) : 1);
                                            break;
                                        }
                                        case "template_literal":
                                        case "string":
                                        case "number":
                                        case "int":
                                        case "boolean":
                                        case "bigint":
                                        case "symbol":
                                        case "undefined":
                                        case "null":
                                        case "void":
                                        case "never":
                                        case "any":
                                        case "unknown":
                                        case "date":
                                        case "nan":
                                        case "enum":
                                        case "literal":
                                        case "file":
                                        case "transform":
                                        case "custom":
                                            break;
                                        default:
                                            for (let e in c) {
                                                let t = Object.getOwnPropertyDescriptor(c, e);
                                                if (!t || t.get) continue;
                                                let n = t.value;
                                                if (n && "object" == typeof n) {
                                                    if (n._zod) s(n);
                                                    else if (Array.isArray(n)) for (let e of n) s(e);
                                                }
                                            }
                                    }
                                    return (n.delete(t), (i = t), 1 !== (a = u) && ep.set(i, 2 === a), a);
                                })(e, new Set(), !1);
                                if (0 === r) return ((e._zod.parse = t), e._zod.run === u && (e._zod.run = t), t(s, l));
                                2 === r || a ? (n = !0) : (a = !0);
                            }
                            let f = s.value;
                            if (!ed(f)) return t(s, l);
                            let d = l[ec];
                            if ((d || ((d = { buckets: new WeakMap(), backEdges: void 0 }), (l[ec] = d)), r === l))
                                c = i;
                            else {
                                var h;
                                let t;
                                ((t = (h = d).buckets.get(e)) || ((t = new WeakMap()), h.buckets.set(e, t)),
                                    (c = t),
                                    (r = l),
                                    (i = c));
                            }
                            let p = c.get(f);
                            if (p)
                                return (
                                    (s.value = p.value),
                                    p.issues
                                        ? p.issues.length && s.issues.push(...eh(p.issues))
                                        : ((s.memo = !0),
                                          d.backEdges ?? (d.backEdges = new WeakSet()),
                                          d.backEdges.add(p.value)),
                                    s
                                );
                            o = c;
                            let m = em.length,
                                y = t(s, l);
                            o = void 0;
                            let v = em.length > m ? em.pop() : void 0;
                            return y instanceof Promise
                                ? y.then((e) => (v && (v.issues = e.issues.length ? eh(e.issues) : ef), e))
                                : (v && (v.issues = y.issues.length ? eh(y.issues) : ef), y);
                        };
                    ((e._zod.parse = u), e._zod.run === t && (e._zod.run = u));
                }));
        },
    },
    ev = /^[cC][0-9a-z]{6,}$/,
    eg = /^[0-9a-z]+$/,
    eb = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
    e_ = /^[0-9a-vA-V]{20}$/,
    ew = /^[A-Za-z0-9]{27}$/,
    ek = /^[a-zA-Z0-9_-]{21}$/,
    ex = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    eS = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
    eO = (e) =>
        e
            ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`)
            : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    eE = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
    eT =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    eA =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
    eP =
        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
    eC =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
    eR = /^https?$/,
    ej = /^\+[1-9]\d{6,14}$/,
    eD =
        "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
    eM = RegExp(`^${eD}$`);
function ez(e) {
    let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    return "number" == typeof e.precision
        ? -1 === e.precision
            ? `${t}`
            : 0 === e.precision
              ? `${t}:[0-5]\\d`
              : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
        : e.seconds
          ? `${t}:[0-5]\\d(?:\\.\\d+)?`
          : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
let eN = /^[\s\S]{0,}$/,
    eL = /^-?\d+$/,
    eI = /^-?\d+(?:\.\d+)?$/,
    eU = /^[^A-Z]*$/,
    eF = /^[^a-z]*$/,
    eY = ei("$ZodCheck", (e, t) => {
        var n;
        (e._zod ?? (e._zod = {}), (e._zod.def = t), (n = e._zod).onattach ?? (n.onattach = []));
    }),
    e$ = (e) => {
        let t = e.value;
        return null != t && void 0 !== t.length;
    },
    eZ = ei("$ZodCheckMaxLength", (e, t) => {
        var n;
        (eY.init(e, t),
            (n = e._zod.def).when ?? (n.when = e$),
            (e._zod.check = (n) => {
                let r = n.value,
                    i = r.length;
                if (("string" == typeof r && i > t.maximum ? G(r) : i) <= t.maximum) return;
                let a = X(r);
                n.issues.push({
                    origin: a,
                    code: "too_big",
                    maximum: t.maximum,
                    inclusive: !0,
                    input: r,
                    inst: e,
                    continue: !t.abort,
                });
            }));
    }),
    eW = ei("$ZodCheckMinLength", (e, t) => {
        var n;
        (eY.init(e, t),
            (n = e._zod.def).when ?? (n.when = e$),
            (e._zod.check = (n) => {
                let r = n.value,
                    i = r.length;
                if (("string" == typeof r && i >= t.minimum && i < 2 * t.minimum ? G(r) : i) >= t.minimum) return;
                let a = X(r);
                n.issues.push({
                    origin: a,
                    code: "too_small",
                    minimum: t.minimum,
                    inclusive: !0,
                    input: r,
                    inst: e,
                    continue: !t.abort,
                });
            }));
    }),
    eB = ei("$ZodCheckLengthEquals", (e, t) => {
        var n;
        (eY.init(e, t),
            (n = e._zod.def).when ?? (n.when = e$),
            (e._zod.check = (n) => {
                let r = n.value,
                    i = r.length,
                    a = "string" == typeof r && i >= t.length && i <= 2 * t.length ? G(r) : i;
                if (a === t.length) return;
                let o = X(r),
                    u = a > t.length;
                n.issues.push({
                    origin: o,
                    ...(u ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length }),
                    inclusive: !0,
                    exact: !0,
                    input: n.value,
                    inst: e,
                    continue: !t.abort,
                });
            }));
    }),
    eH = ei("$ZodCheckStringFormat", (e, t) => {
        var n, r;
        (eY.init(e, t),
            t.pattern
                ? ((n = e._zod).check ??
                  (n.check = (n) => {
                      ((t.pattern.lastIndex = 0),
                          t.pattern.test(n.value) ||
                              n.issues.push({
                                  origin: "string",
                                  code: "invalid_format",
                                  format: t.format,
                                  input: n.value,
                                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                                  inst: e,
                                  continue: !t.abort,
                              }));
                  }))
                : ((r = e._zod).check ?? (r.check = () => {})));
    }),
    eq = ei("$ZodCheckRegex", (e, t) => {
        (eH.init(e, t),
            (e._zod.check = (n) => {
                ((t.pattern.lastIndex = 0),
                    t.pattern.test(n.value) ||
                        n.issues.push({
                            origin: "string",
                            code: "invalid_format",
                            format: "regex",
                            input: n.value,
                            pattern: t.pattern.toString(),
                            inst: e,
                            continue: !t.abort,
                        }));
            }));
    }),
    eV = ei("$ZodCheckLowerCase", (e, t) => {
        (t.pattern ?? (t.pattern = eU), eH.init(e, t));
    }),
    eG = ei("$ZodCheckUpperCase", (e, t) => {
        (t.pattern ?? (t.pattern = eF), eH.init(e, t));
    }),
    eX = ei("$ZodCheckIncludes", (e, t) => {
        eY.init(e, t);
        let n = D(t.includes),
            r = new RegExp("number" == typeof t.position ? `^.{${t.position},}${n}` : n);
        ((t.pattern = r),
            (e._zod.check = (n) => {
                n.value.includes(t.includes, t.position) ||
                    n.issues.push({
                        origin: "string",
                        code: "invalid_format",
                        format: "includes",
                        includes: t.includes,
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    eK = ei("$ZodCheckStartsWith", (e, t) => {
        eY.init(e, t);
        let n = RegExp(`^${D(t.prefix)}.*`);
        (t.pattern ?? (t.pattern = n),
            (e._zod.check = (n) => {
                n.value.startsWith(t.prefix) ||
                    n.issues.push({
                        origin: "string",
                        code: "invalid_format",
                        format: "starts_with",
                        prefix: t.prefix,
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    eQ = ei("$ZodCheckEndsWith", (e, t) => {
        eY.init(e, t);
        let n = RegExp(`.*${D(t.suffix)}$`);
        (t.pattern ?? (t.pattern = n),
            (e._zod.check = (n) => {
                n.value.endsWith(t.suffix) ||
                    n.issues.push({
                        origin: "string",
                        code: "invalid_format",
                        format: "ends_with",
                        suffix: t.suffix,
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    eJ = ei("$ZodCheckOverwrite", (e, t) => {
        (eY.init(e, t),
            (e._zod.check = (e) => {
                e.value = t.tx(e.value);
            }));
    });
class e0 {
    constructor(e = [], t = {}) {
        ((this.content = []), (this.indent = 0), (this.args = e), (this.closed = t));
    }
    indented(e) {
        this.indent += 1;
        try {
            e(this);
        } finally {
            this.indent -= 1;
        }
    }
    write(e) {
        if ("function" == typeof e) {
            (e(this, { execution: "sync" }), e(this, { execution: "async" }));
            return;
        }
        let t = e.split("\n").filter((e) => e),
            n = Math.min(...t.map((e) => e.length - e.trimStart().length));
        for (let e of t.map((e) => e.slice(n)).map((e) => " ".repeat(2 * this.indent) + e)) this.content.push(e);
    }
    compile() {
        let e = Function,
            t = this?.content ?? [""];
        return new e(
            ...Object.keys(this.closed),
            `return function (${this.args.join(", ")}) {
${t.join("\n")}
};`,
        )(...Object.values(this.closed));
    }
}
let e1 = { major: 4, minor: 6, patch: 7 },
    e2 = ei(
        "$ZodType",
        (e, t) => {
            var n;
            (e ?? (e = {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = e1));
            let r = e._zod.def.checks,
                i = e._zod.traits.has("$ZodCheck") ? [e, ...(r ?? [])] : r?.length ? [...r] : [];
            for (let t of i) for (let n of t._zod.onattach) n(e);
            if (0 === i.length)
                ((n = e._zod).deferred ?? (n.deferred = []),
                    e._zod.deferred?.push(() => {
                        e._zod.run = e._zod.parse;
                    }));
            else {
                let t = (t, n, r) => {
                        let i;
                        if (t.memo) return t;
                        let a = $(t);
                        for (let o of n) {
                            if (o._zod.def.when) {
                                if (
                                    (function (e, t = 0) {
                                        if (!0 === e.aborted) return !0;
                                        for (let n = t; n < e.issues.length; n++)
                                            if (e.issues[n]?.continue === !1) return !0;
                                        return !1;
                                    })(t) ||
                                    !o._zod.def.when(t)
                                )
                                    continue;
                            } else if (a) continue;
                            let n = t.issues.length,
                                u = o._zod.check(t);
                            if (u instanceof Promise && r?.async === !1) throw new ea();
                            if (i || u instanceof Promise)
                                i = (i ?? Promise.resolve()).then(async () => {
                                    (await u, t.issues.length !== n && (H(t.issues, n, e), a || (a = $(t, n))));
                                });
                            else {
                                if (t.issues.length === n) continue;
                                (H(t.issues, n, e), a || (a = $(t, n)));
                            }
                        }
                        return i ? i.then(() => t) : t;
                    },
                    n = (n, r, a) => {
                        if ($(n)) return ((n.aborted = !0), n);
                        let o = t(r, i, a);
                        if (o instanceof Promise) {
                            if (!1 === a.async) throw new ea();
                            return o.then((t) => e._zod.parse(t, a));
                        }
                        return e._zod.parse(o, a);
                    };
                e._zod.run = (r, a) => {
                    if (a.skipChecks) return e._zod.parse(r, a);
                    if ("backward" === a.direction) {
                        let t = e._zod.parse({ value: r.value, issues: [] }, { ...a, skipChecks: !0 });
                        return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
                    }
                    let o = e._zod.parse(r, a);
                    if (o instanceof Promise) {
                        if (!1 === a.async) throw new ea();
                        return o.then((e) => t(e, i, a));
                    }
                    return t(o, i, a);
                };
            }
        },
        {
            get "~standard"() {
                return Q(this, "~standard", e5(this), !1);
            },
            set "~standard"(e) {
                Q(this, "~standard", e);
            },
        },
    ),
    e3 = (e, t) => (e.issues.length ? { issues: e.issues.map((e) => q(e, t, es())) } : { value: e.value });
function e5(e) {
    return {
        validate: (t) => {
            let n = { async: !1 };
            try {
                let r = e._zod.run({ value: t, issues: [] }, n);
                if (!(r instanceof Promise)) return e3(r, n);
            } catch (e) {}
            return (async function (e, t) {
                let n = { async: !0 };
                return e3(await e._zod.run({ value: t, issues: [] }, n), n);
            })(e, t);
        },
        vendor: "zod",
        version: 1,
    };
}
let e4 = ei("$ZodString", (e, t) => {
        (e2.init(e, t),
            (e._zod.pattern = t.pattern ?? eN),
            (e._zod.parse = (n, r) => {
                if (t.coerce)
                    try {
                        n.value = String(n.value);
                    } catch (e) {}
                return (
                    "string" == typeof n.value ||
                        n.issues.push({ expected: "string", code: "invalid_type", input: n.value, inst: e }),
                    n
                );
            }));
    }),
    e6 = ei("$ZodStringFormat", (e, t) => {
        (eH.init(e, t), e4.init(e, t));
    }),
    e8 = ei("$ZodGUID", (e, t) => {
        (t.pattern ?? (t.pattern = eS), e6.init(e, t));
    }),
    e9 = ei("$ZodUUID", (e, t) => {
        if (t.version) {
            let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t.version];
            if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`);
            t.pattern ?? (t.pattern = eO(e));
        } else t.pattern ?? (t.pattern = eO());
        e6.init(e, t);
    }),
    e7 = ei("$ZodEmail", (e, t) => {
        (t.pattern ?? (t.pattern = eE), e6.init(e, t));
    });
function te(e) {
    try {
        if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(e);
        return (new URL(e), !0);
    } catch {
        return !1;
    }
}
let tt = /[\t\n\r]/g;
function tn(e) {
    return e.replace(tt, "");
}
let tr = ei("$ZodURL", (e, t) => {
        (e6.init(e, t),
            (e._zod.check = (n) => {
                try {
                    var r, i;
                    let a = n.value.trim(),
                        o =
                            "normalize" in t || "hostname" in t || "protocol" in t
                                ? (function (e, t) {
                                      if (!t.normalize && t.protocol?.source === eR.source && !/^https?:\/\//i.test(e))
                                          return 1;
                                      try {
                                          if ("u" > typeof URL) {
                                              let t = URL;
                                              if ("function" == typeof t.parse) return t.parse(e) ?? 2;
                                          }
                                          return new URL(e);
                                      } catch {
                                          return 2;
                                      }
                                  })(a, t)
                                : te(a) || 2;
                    if (1 === o)
                        return void n.issues.push({
                            code: "invalid_format",
                            format: "url",
                            note: "Invalid URL format",
                            input: n.value,
                            inst: e,
                            continue: !t.abort,
                        });
                    if (2 === o)
                        return void n.issues.push({
                            code: "invalid_format",
                            format: "url",
                            input: n.value,
                            inst: e,
                            continue: !t.abort,
                        });
                    if (!0 === o) {
                        n.value = tn(a);
                        return;
                    }
                    (t.hostname &&
                        (((r = t.hostname).lastIndex = 0), !r.test(o.hostname)) &&
                        n.issues.push({
                            code: "invalid_format",
                            format: "url",
                            note: "Invalid hostname",
                            pattern: t.hostname.source,
                            input: n.value,
                            inst: e,
                            continue: !t.abort,
                        }),
                        t.protocol &&
                            (((i = t.protocol).lastIndex = 0),
                            !i.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol)) &&
                            n.issues.push({
                                code: "invalid_format",
                                format: "url",
                                note: "Invalid protocol",
                                pattern: t.protocol.source,
                                input: n.value,
                                inst: e,
                                continue: !t.abort,
                            }),
                        (n.value = t.normalize ? o.href : tn(a)));
                    return;
                } catch (r) {
                    n.issues.push({
                        code: "invalid_format",
                        format: "url",
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
                }
            }));
    }),
    ti = ei("$ZodEmoji", (e, t) => {
        (t.pattern ??
            (t.pattern = RegExp(
                "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$",
                "u",
            )),
            e6.init(e, t));
    }),
    ta = ei("$ZodNanoID", (e, t) => {
        var n;
        if (void 0 !== t.length && (!Number.isInteger(t.length) || t.length < 1))
            throw Error(`Invalid nanoid length: ${t.length}`);
        (t.pattern ?? (t.pattern = void 0 === t.length ? ek : ((n = t.length), RegExp(`^[a-zA-Z0-9_-]{${n}}$`))),
            e6.init(e, t));
    }),
    to = ei("$ZodCUID", (e, t) => {
        (t.pattern ?? (t.pattern = ev), e6.init(e, t));
    }),
    tu = ei("$ZodCUID2", (e, t) => {
        (t.pattern ?? (t.pattern = eg), e6.init(e, t));
    }),
    ts = ei("$ZodULID", (e, t) => {
        (t.pattern ?? (t.pattern = eb), e6.init(e, t));
    }),
    tl = ei("$ZodXID", (e, t) => {
        (t.pattern ?? (t.pattern = e_), e6.init(e, t));
    }),
    tc = ei("$ZodKSUID", (e, t) => {
        (t.pattern ?? (t.pattern = ew), e6.init(e, t));
    }),
    tf = ei("$ZodISODateTime", (e, t) => {
        let n, r, i;
        (t.pattern ??
            ((n = ["Z"]),
            t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"),
            (r = `${ez({ precision: t.precision, seconds: !0 })}(?:${n.join("|")})`),
            (i = t.local ? `${r}|${ez({ precision: t.precision })}` : r),
            (t.pattern = RegExp(`^${eD}T(?:${i})$`))),
            e6.init(e, t));
    }),
    td = ei("$ZodISODate", (e, t) => {
        (t.pattern ?? (t.pattern = eM), e6.init(e, t));
    }),
    th = ei("$ZodISOTime", (e, t) => {
        (t.pattern ?? (t.pattern = RegExp(`^${ez(t)}$`)), e6.init(e, t));
    }),
    tp = ei("$ZodISODuration", (e, t) => {
        (t.pattern ?? (t.pattern = ex), e6.init(e, t));
    }),
    tm = ei("$ZodIPv4", (e, t) => {
        (t.pattern ?? (t.pattern = eT), e6.init(e, t));
    }),
    ty = /^[0-9a-fA-F:.]+$/;
function tv(e) {
    return !!ty.test(e) && te(`http://[${e}]`);
}
let tg = ei("$ZodIPv6", (e, t) => {
        (t.pattern ?? (t.pattern = eA),
            e6.init(e, t),
            (e._zod.check = (n) => {
                tv(n.value) ||
                    n.issues.push({
                        code: "invalid_format",
                        format: "ipv6",
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    tb = ei("$ZodCIDRv4", (e, t) => {
        (t.pattern ?? (t.pattern = eP), e6.init(e, t));
    }),
    t_ = ei("$ZodCIDRv6", (e, t) => {
        (t.pattern ?? (t.pattern = eC),
            e6.init(e, t),
            (e._zod.check = (n) => {
                !(function (e) {
                    let t = e.split("/");
                    if (2 !== t.length) return !1;
                    let [n, r] = t;
                    if (!r) return !1;
                    let i = Number(r);
                    return `${i}` === r && !(i < 0) && !(i > 128) && tv(n);
                })(n.value) &&
                    n.issues.push({
                        code: "invalid_format",
                        format: "cidrv6",
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    });
function tw(e) {
    if ("" === e) return !0;
    if (/\s/.test(e) || e.length % 4 != 0) return !1;
    try {
        return (atob(e), !0);
    } catch {
        return !1;
    }
}
let tk = /^[0-9a-zA-Z+/]*={0,2}$/,
    tx = ei("$ZodBase64", (e, t) => {
        (t.pattern ?? (t.pattern = tk),
            e6.init(e, t),
            (e._zod.check = (n) => {
                tw(n.value) ||
                    n.issues.push({
                        code: "invalid_format",
                        format: "base64",
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    tS = /^[A-Za-z0-9_-]*$/,
    tO = ei("$ZodBase64URL", (e, t) => {
        (t.pattern ?? (t.pattern = tS),
            e6.init(e, t),
            (e._zod.check = (n) => {
                !(function (e) {
                    if (!tS.test(e)) return !1;
                    let t = e.replace(/[-_]/g, (e) => ("-" === e ? "+" : "/"));
                    return tw(t.padEnd(4 * Math.ceil(t.length / 4), "="));
                })(n.value) &&
                    n.issues.push({
                        code: "invalid_format",
                        format: "base64url",
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    tE = ei("$ZodE164", (e, t) => {
        (t.pattern ?? (t.pattern = ej), e6.init(e, t));
    }),
    tT = ei("$ZodJWT", (e, t) => {
        (e6.init(e, t),
            (e._zod.check = (n) => {
                !(function (e, t = null) {
                    try {
                        let n = e.split(".");
                        if (3 !== n.length) return !1;
                        let [r] = n;
                        if (!r) return !1;
                        let i = JSON.parse(atob(r));
                        if (("typ" in i && i?.typ !== "JWT") || !i.alg || (t && (!("alg" in i) || i.alg !== t)))
                            return !1;
                        return !0;
                    } catch {
                        return !1;
                    }
                })(n.value, t.alg) &&
                    n.issues.push({
                        code: "invalid_format",
                        format: "jwt",
                        input: n.value,
                        inst: e,
                        continue: !t.abort,
                    });
            }));
    }),
    tA = ei("$ZodUnknown", (e, t) => {
        (e2.init(e, t), (e._zod.parse = (e) => e));
    }),
    tP = ei("$ZodNever", (e, t) => {
        (e2.init(e, t),
            (e._zod.parse = (t, n) => (
                t.issues.push({ expected: "never", code: "invalid_type", input: t.value, inst: e }),
                t
            )));
    }),
    tC = (e) => (Array.isArray(e) ? e.length : -1);
function tR(e, t, n) {
    (e.issues.length && t.issues.push(...Z(n, e.issues)), (t.value[n] = e.value));
}
let tj = ei("$ZodArray", (e, t) => {
    e2.init(e, t);
    let n = eu.memoizer;
    (n?.attach(e),
        (e._zod.parse = (r, i) => {
            let a = r.value;
            if (!Array.isArray(a))
                return (r.issues.push({ expected: "array", code: "invalid_type", input: a, inst: e }), r);
            r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
            let o = [],
                u = i?.abortEarly;
            for (let e = 0; e < a.length; e++) {
                let n = a[e],
                    s = t.element._zod.run({ value: n, issues: [] }, i);
                if (s instanceof Promise) o.push(s.then((t) => tR(t, r, e)));
                else if ((tR(s, r, e), u && 0 !== s.issues.length && $(s))) break;
            }
            return o.length ? Promise.all(o).then(() => r) : r;
        }),
        (function (e, t) {
            let n = B(e._zod.def.checks);
            if (!n.length) return;
            let r = Math.min(...n.map((e) => e[0])),
                i = e._zod.parse;
            e._zod.parse = (n, a) => {
                let o = t(n.value);
                if (o > r && !a?.skipChecks && a?.direction !== "backward") {
                    for (let [t, r] of B(e._zod.def.checks))
                        if (o > t && r._zod.def.when(n)) {
                            let t = n.issues.length;
                            return (r._zod.check(n), (n.issues[t].continue = !1), H(n.issues, t, e), n);
                        }
                }
                return i(n, a);
            };
        })(e, tC));
});
function tD(e, t, n, r, i, a) {
    let o = n in r,
        u = "optional" === a;
    if (o || !u || "optional" !== i) {
        if (e.issues.length) {
            if (void 0 !== i && u && !o) return;
            t.issues.push(...Z(n, e.issues));
        }
        if (!o && void 0 === i) {
            e.issues.length ||
                t.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [n] });
            return;
        }
        void 0 === e.value ? (o || ("defaulted" === i && !u)) && (t.value[n] = void 0) : (t.value[n] = e.value);
    }
}
let tM = [];
function tz(e) {
    var t;
    let n = Object.keys(e.shape),
        r = Object.getOwnPropertySymbols(e.shape),
        i = r.length ? r : tM,
        a = i.length ? [...n, ...i] : n;
    for (let t of a)
        if (!e.shape?.[t]?._zod?.traits?.has("$ZodType"))
            throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
    let o = Object.keys((t = e.shape)).filter((e) => void 0 !== t[e]._zod.optin && "optional" === t[e]._zod.optout);
    return { ...e, allKeys: a, symbolKeys: i, keySet: new Set(n), numKeys: n.length, optionalKeys: new Set(o) };
}
function tN(e, t, n, r, i, a, o) {
    let u = [],
        s = i.keySet,
        l = i.catchall._zod,
        c = l.def.type,
        f = l.optin,
        d = l.optout,
        h = 0;
    for (let i in t) {
        if (o && n.issues.length !== h) {
            if ($(n, h)) break;
            h = n.issues.length;
        }
        if (s.has(i)) continue;
        if ("__proto__" === i) {
            "never" === c && u.push(i);
            continue;
        }
        if ("never" === c) {
            u.push(i);
            continue;
        }
        let a = l.run({ value: t[i], issues: [] }, r);
        a instanceof Promise ? e.push(a.then((e) => tD(e, n, i, t, f, d))) : tD(a, n, i, t, f, d);
    }
    return (u.length && n.issues.push({ code: "unrecognized_keys", keys: u, input: t, inst: a, continue: !0 }),
    e.length)
        ? Promise.all(e).then(() => n)
        : n;
}
let tL = ei("$ZodObject", (e, t) => {
        let n;
        e2.init(e, t);
        let r = Object.getOwnPropertyDescriptor(t, "shape"),
            i = r?.get ? r.get.raw : (t.shape ?? {});
        if (i) {
            let e = () => {
                let n = { ...i };
                return (Object.defineProperty(t, "shape", { value: n }), (e.raw = n), n);
            };
            ((e.raw = i), Object.defineProperty(t, "shape", { get: e }));
        }
        let a = new g(() => tz(t));
        et(e, "propValues", (e) => {
            let t = e.def.shape,
                n = {};
            for (let e in t) {
                let r = t[e]._zod;
                if (r.values) {
                    for (let t of (Object.prototype.hasOwnProperty.call(n, e) || _(n, e, new Set()), r.values))
                        n[e].add(t);
                    void 0 !== r.optin && n[e].add(void 0);
                }
            }
            return n;
        });
        let o = t.catchall,
            u = eu.memoizer;
        (u?.attach(e),
            (e._zod.parse = (t, r) => {
                n ?? (n = a.value);
                let i = t.value;
                if (!A(i)) return (t.issues.push({ expected: "object", code: "invalid_type", input: i, inst: e }), t);
                t.value = u ? u.alloc(e, t, {}, r) : {};
                let s = [],
                    l = n.shape,
                    c = r?.abortEarly,
                    f = t.issues.length;
                for (let e of n.allKeys) {
                    if (c && t.issues.length !== f) {
                        if ($(t, f)) break;
                        f = t.issues.length;
                    }
                    if ("__proto__" === e) continue;
                    let n = l[e],
                        a = n._zod.optin,
                        o = n._zod.optout,
                        u = n._zod.run({ value: i[e], issues: [] }, r);
                    u instanceof Promise ? s.push(u.then((n) => tD(n, t, e, i, a, o))) : tD(u, t, e, i, a, o);
                }
                return o ? tN(s, i, t, r, a.value, e, !0 === c) : s.length ? Promise.all(s).then(() => t) : t;
            }));
    }),
    tI = ei("$ZodObjectJIT", (e, t) => {
        let n, r;
        tL.init(e, t);
        let i = e._zod.parse,
            a = new g(() => tz(t)),
            o = eu.memoizer,
            u = !eu.jitless,
            s = u && P.value,
            l = t.catchall;
        e._zod.parse = (c, f) => {
            r ?? (r = a.value);
            let d = c.value;
            return A(d)
                ? u && s && f?.async === !1 && !0 !== f.jitless
                    ? (n ||
                          (n = ((t) => {
                              let n = a.value,
                                  r = n.symbolKeys,
                                  i = new e0(["payload", "ctx"], { shape: t, inst: e, memo: o, syms: r }),
                                  u = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
                                  s = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
                              i.write("const input = payload.value;");
                              let l = Object.create(null),
                                  c = 0;
                              for (let e of n.allKeys) l[e] = `key_${c++}`;
                              for (let e of (i.write(
                                  o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};",
                              ),
                              n.allKeys)) {
                                  if ("__proto__" === e) continue;
                                  let n = l[e],
                                      a = "symbol" == typeof e ? `syms[${r.indexOf(e)}]` : JSON.stringify(e),
                                      o = `${a} in input`,
                                      c = t[e],
                                      f = c?._zod?.optin,
                                      d = void 0 !== f,
                                      h = c?._zod?.optout === "optional";
                                  if ((i.write(`const ${n} = ${u(a)};`), d && h)) {
                                      let e =
                                          "optional" === f
                                              ? `${n}_present`
                                              : `${n}.value !== undefined || ${n}_present`;
                                      i.write(`
        const ${n}_present = ${o};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${s(n, a)}
          }

          if (${e}) {
            newResult[${a}] = ${n}.value;
          }
        }

      `);
                                  } else
                                      d
                                          ? (i.write(`
        if (${n}.issues.length) {${s(n, a)}
        }
      `),
                                            "defaulted" === f
                                                ? i.write(`newResult[${a}] = ${n}.value;`)
                                                : i.write(`
        if (${n}.value !== undefined || ${o}) {
          newResult[${a}] = ${n}.value;
        }
      `))
                                          : i.write(`
        const ${n}_present = ${o};
        if (${n}.issues.length) {${s(n, a)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${a}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${a}] = ${n}.value;
        }

      `);
                              }
                              return (i.write("payload.value = newResult;"), i.write("return payload;"), i.compile());
                          })(t.shape)),
                      (c = n(c, f)),
                      l)
                        ? tN([], d, c, f, r, e, f?.abortEarly === !0)
                        : c
                    : i(c, f)
                : (c.issues.push({ expected: "object", code: "invalid_type", input: d, inst: e }), c);
        };
    });
function tU(e, t, n, r) {
    for (let n of e) if (0 === n.issues.length) return ((t.value = n.value), t);
    let i = e.filter((e) => !$(e));
    return 1 === i.length
        ? ((t.value = i[0].value), i[0])
        : (t.issues.push({
              code: "invalid_union",
              input: t.value,
              inst: n,
              errors: e.map((e) => e.issues.map((e) => q(e, r, es()))),
          }),
          t);
}
let tF = ei("$ZodUnion", (e, t) => {
        (e2.init(e, t),
            et(e, "optin", (e) =>
                e.def.options.some((e) => "defaulted" === e._zod.optin)
                    ? "defaulted"
                    : e.def.options.some((e) => void 0 !== e._zod.optin)
                      ? "optional"
                      : void 0,
            ),
            et(e, "optout", (e) => (e.def.options.some((e) => "optional" === e._zod.optout) ? "optional" : void 0)),
            et(e, "values", (e) => {
                if (e.def.options.every((e) => e._zod.values))
                    return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
            }),
            et(e, "pattern", (e) => {
                if (e.def.options.every((e) => e._zod.pattern)) {
                    let t = e.def.options.map((e) => e._zod.pattern);
                    return RegExp(`^(${t.map((e) => b(e.source)).join("|")})$`);
                }
            }));
        let n = 1 === t.options.length ? t.options[0]._zod.run : null;
        e._zod.parse = (r, i) => {
            if (n) return n(r, i);
            let a = !1,
                o = [];
            for (let e of t.options) {
                let t = e._zod.run({ value: r.value, issues: [] }, i);
                if (t instanceof Promise) (o.push(t), (a = !0));
                else {
                    if (0 === t.issues.length) return t;
                    o.push(t);
                }
            }
            return a ? Promise.all(o).then((t) => tU(t, r, e, i)) : tU(o, r, e, i);
        };
    }),
    tY = ei("$ZodIntersection", (e, t) => {
        (e2.init(e, t),
            (e._zod.parse = (e, n) => {
                let r = e.value,
                    i = t.left._zod.run({ value: r, issues: [] }, n),
                    a = t.right._zod.run({ value: r, issues: [] }, n);
                return i instanceof Promise || a instanceof Promise
                    ? Promise.all([i, a]).then(([t, n]) => t$(e, t, n))
                    : t$(e, i, a);
            }));
    });
function t$(e, t, n) {
    let r,
        i = new Map(),
        a = new Map(),
        o = (e, t) => {
            let n;
            if ("unrecognized_keys" !== e.code || e.path?.length)
                if ("invalid_key" !== e.code || "record" !== e.origin || e.path?.length !== 1) return !1;
                else {
                    let t = String(e.path[0]);
                    (a.has(t) || a.set(t, e), (n = [t]));
                }
            else (r ?? (r = e), (n = e.keys));
            for (let e of n) (i.has(e) || i.set(e, {}), (i.get(e)[t] = !0));
            return !0;
        };
    for (let n of t.issues) o(n, "l") || e.issues.push(n);
    for (let t of n.issues) o(t, "r") || e.issues.push(t);
    let u = [...i].filter(([, e]) => e.l && e.r).map(([e]) => e);
    if (u.length) {
        let t = r ? u.filter((e) => r.keys.includes(e)) : [];
        for (let n of (t.length && e.issues.push({ ...r, keys: t }), u))
            !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
    }
    let s = (function e(t, n) {
        if (t === n || (t instanceof Date && n instanceof Date && +t == +n)) return { valid: !0, data: t };
        if (C(t) && C(n)) {
            let r = Object.keys(n),
                i = Object.keys(t).filter((e) => -1 !== r.indexOf(e)),
                a = { ...t, ...n };
            for (let r of (Object.prototype.hasOwnProperty.call(a, "__proto__") && delete a.__proto__, i)) {
                if ("__proto__" === r) continue;
                let i = e(t[r], n[r]);
                if (!i.valid) return { valid: !1, mergeErrorPath: [r, ...i.mergeErrorPath] };
                a[r] = i.data;
            }
            return { valid: !0, data: a };
        }
        if (Array.isArray(t) && Array.isArray(n)) {
            if (t.length !== n.length) return { valid: !1, mergeErrorPath: [] };
            let r = [];
            for (let i = 0; i < t.length; i++) {
                let a = e(t[i], n[i]);
                if (!a.valid) return { valid: !1, mergeErrorPath: [i, ...a.mergeErrorPath] };
                r.push(a.data);
            }
            return { valid: !0, data: r };
        }
        return { valid: !1, mergeErrorPath: [] };
    })(t.value, n.value);
    if (!s.valid) {
        if ($(e)) return e;
        throw Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
    }
    return ((e.value = s.data), e);
}
let tZ = ei("$ZodRecord", (e, t) => {
        e2.init(e, t);
        let n = eu.memoizer;
        (n?.attach(e),
            (e._zod.parse = (r, i) => {
                let a = r.value;
                if (!C(a)) return (r.issues.push({ expected: "record", code: "invalid_type", input: a, inst: e }), r);
                let o = [],
                    u = t.keyType._zod.values;
                if (u && !t.partial) {
                    let s;
                    r.value = n ? n.alloc(e, r, {}, i) : {};
                    let l = new Set();
                    for (let n of u)
                        if ("string" == typeof n || "number" == typeof n || "symbol" == typeof n) {
                            if ((l.add("number" == typeof n ? n.toString() : n), "__proto__" === n)) continue;
                            let u = t.keyType._zod.run({ value: n, issues: [] }, i);
                            if (u instanceof Promise)
                                throw Error("Async schemas not supported in object keys currently");
                            if (u.issues.length) {
                                r.issues.push({
                                    code: "invalid_key",
                                    origin: "record",
                                    issues: u.issues.map((e) => q(e, i, es())),
                                    input: n,
                                    path: [n],
                                    inst: e,
                                });
                                continue;
                            }
                            let s = u.value;
                            if ("__proto__" === s) continue;
                            let c = t.valueType._zod.run({ value: a[n], issues: [] }, i);
                            c instanceof Promise
                                ? o.push(
                                      c.then((e) => {
                                          (e.issues.length && r.issues.push(...Z(n, e.issues)), (r.value[s] = e.value));
                                      }),
                                  )
                                : (c.issues.length && r.issues.push(...Z(n, c.issues)), (r.value[s] = c.value));
                        }
                    for (let e in a)
                        if (!l.has(e))
                            if ("loose" === t.mode) {
                                if ("__proto__" === e) continue;
                                r.value[e] = a[e];
                            } else (s = s ?? []).push(e);
                    s &&
                        s.length > 0 &&
                        r.issues.push({ code: "unrecognized_keys", input: a, inst: e, keys: s, continue: !0 });
                } else {
                    let s;
                    for (let l of ((r.value = n ? n.alloc(e, r, {}, i) : {}), Reflect.ownKeys(a))) {
                        if ("__proto__" === l || !Object.prototype.propertyIsEnumerable.call(a, l)) continue;
                        let n = t.keyType._zod.run({ value: l, issues: [] }, i);
                        if (n instanceof Promise) throw Error("Async schemas not supported in object keys currently");
                        if ("string" == typeof l && eI.test(l) && n.issues.length) {
                            let e = t.keyType._zod.run({ value: Number(l), issues: [] }, i);
                            if (e instanceof Promise)
                                throw Error("Async schemas not supported in object keys currently");
                            0 === e.issues.length && (n = e);
                        }
                        if (n.issues.length) {
                            "loose" === t.mode
                                ? (r.value[l] = a[l])
                                : u
                                  ? (s = s ?? []).push(l)
                                  : r.issues.push({
                                        code: "invalid_key",
                                        origin: "record",
                                        issues: n.issues.map((e) => q(e, i, es())),
                                        input: l,
                                        path: [l],
                                        inst: e,
                                    });
                            continue;
                        }
                        let c = n.value;
                        if ("__proto__" === c) continue;
                        let f = t.valueType._zod.run({ value: a[l], issues: [] }, i);
                        f instanceof Promise
                            ? o.push(
                                  f.then((e) => {
                                      (e.issues.length && r.issues.push(...Z(l, e.issues)), (r.value[c] = e.value));
                                  }),
                              )
                            : (f.issues.length && r.issues.push(...Z(l, f.issues)), (r.value[c] = f.value));
                    }
                    s &&
                        s.length > 0 &&
                        r.issues.push({ code: "unrecognized_keys", input: a, inst: e, keys: s, continue: !0 });
                }
                return o.length ? Promise.all(o).then(() => r) : r;
            }));
    }),
    tW = ei("$ZodEnum", (e, t) => {
        e2.init(e, t);
        let n = m(t.entries),
            r = new Set(n);
        ((e._zod.values = r),
            et(e, "pattern", (e) => {
                let t = m(e.def.entries).filter((e) => j.has(typeof e));
                return new RegExp(t.length ? `^(${t.map((e) => D(e.toString())).join("|")})$` : "^[^\\s\\S]$");
            }),
            (e._zod.parse = (t, i) => {
                let a = t.value;
                return (r.has(a) || t.issues.push({ code: "invalid_value", values: n, input: a, inst: e }), t);
            }));
    }),
    tB = ei("$ZodTransform", (e, t) => {
        (e2.init(e, t),
            (e._zod.optin = "optional"),
            eu.memoizer?.guard(e),
            (e._zod.parse = (n, r) => {
                if ("backward" === r.direction) throw new eo(e.constructor.name);
                let i = t.transform(n.value, n);
                if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => ((n.value = e), n));
                if (i instanceof Promise) throw new ea();
                return ((n.value = i), n);
            }));
    });
function tH(e, t) {
    return ((e.value = t.issues.length ? void 0 : t.value), e);
}
let tq = ei("$ZodOptional", (e, t) => {
        (e2.init(e, t),
            et(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
            (e._zod.optout = "optional"),
            et(e, "values", (e) => {
                let t = e.def.innerType._zod.values;
                return t ? new Set([...t, void 0]) : void 0;
            }),
            et(e, "pattern", (e) => {
                let t = e.def.innerType._zod.pattern;
                return t ? RegExp(`^(${b(t.source)})?$`) : void 0;
            }),
            (e._zod.parse = (e, n) => {
                if (void 0 === e.value) {
                    if ("defaulted" !== t.innerType._zod.optin) return e;
                    let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
                    return r instanceof Promise ? r.then((t) => tH(e, t)) : tH(e, r);
                }
                return t.innerType._zod.run(e, n);
            }));
    }),
    tV = ei("$ZodExactOptional", (e, t) => {
        (tq.init(e, t),
            et(e, "values", (e) => e.def.innerType._zod.values),
            et(e, "pattern", (e) => e.def.innerType._zod.pattern),
            (e._zod.parse = (e, n) => t.innerType._zod.run(e, n)));
    }),
    tG = ei("$ZodNullable", (e, t) => {
        (e2.init(e, t),
            et(e, "optin", (e) => e.def.innerType._zod.optin),
            et(e, "optout", (e) => e.def.innerType._zod.optout),
            et(e, "pattern", (e) => {
                let t = e.def.innerType._zod.pattern;
                return t ? RegExp(`^(${b(t.source)}|null)$`) : void 0;
            }),
            et(e, "values", (e) =>
                e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0,
            ),
            (e._zod.parse = (e, n) => (null === e.value ? e : t.innerType._zod.run(e, n))));
    }),
    tX = ei("$ZodDefault", (e, t) => {
        (e2.init(e, t),
            (e._zod.optin = "defaulted"),
            et(e, "values", (e) => e.def.innerType._zod.values),
            (e._zod.parse = (e, n) => {
                if ("backward" === n.direction) return t.innerType._zod.run(e, n);
                if (void 0 === e.value) return ((e.value = t.defaultValue), e);
                let r = t.innerType._zod.run(e, n);
                return r instanceof Promise ? r.then((e) => tK(e, t)) : tK(r, t);
            }));
    });
function tK(e, t) {
    return (void 0 === e.value && (e.value = t.defaultValue), e);
}
let tQ = ei("$ZodPrefault", (e, t) => {
        (e2.init(e, t),
            (e._zod.optin = "defaulted"),
            et(e, "values", (e) => e.def.innerType._zod.values),
            (e._zod.parse = (e, n) => (
                "backward" === n.direction || (void 0 === e.value && (e.value = t.defaultValue)),
                t.innerType._zod.run(e, n)
            )));
    }),
    tJ = ei("$ZodNonOptional", (e, t) => {
        (e2.init(e, t),
            et(e, "values", (e) => {
                let t = e.def.innerType._zod.values;
                return t ? new Set([...t].filter((e) => void 0 !== e)) : void 0;
            }),
            (e._zod.parse = (n, r) => {
                let i = t.innerType._zod.run(n, r);
                return i instanceof Promise ? i.then((t) => t0(t, e)) : t0(i, e);
            }));
    });
function t0(e, t) {
    return (
        e.issues.length ||
            void 0 !== e.value ||
            e.issues.push({ code: "invalid_type", expected: "nonoptional", input: e.value, inst: t }),
        e
    );
}
function t1(e, t, n, r) {
    return (
        t.issues.length
            ? (e.value = n.catchValue({
                  ...t,
                  value: e.value,
                  error: { issues: t.issues.map((e) => q(e, r, es())) },
                  input: e.value,
              }))
            : ((e.value = t.value), t.memo && (e.memo = !0)),
        e
    );
}
let t2 = ei("$ZodCatch", (e, t) => {
        (e2.init(e, t),
            et(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
            et(e, "optout", (e) => e.def.innerType._zod.optout),
            et(e, "values", (e) => e.def.innerType._zod.values),
            (e._zod.parse = (e, n) => {
                if ("backward" === n.direction) return t.innerType._zod.run(e, n);
                let r = t.innerType._zod.run({ value: e.value, issues: [] }, n);
                return r instanceof Promise ? r.then((r) => t1(e, r, t, n)) : t1(e, r, t, n);
            }));
    }),
    t3 = ei("$ZodPipe", (e, t) => {
        (e2.init(e, t),
            et(e, "values", (e) => e.def.in._zod.values),
            et(e, "optin", (e) => e.def.in._zod.optin),
            et(e, "optout", (e) => e.def.out._zod.optout),
            et(e, "propValues", (e) => e.def.in._zod.propValues),
            (e._zod.parse = (e, n) => {
                if ("backward" === n.direction) {
                    let r = t.out._zod.run(e, n);
                    return r instanceof Promise ? r.then((e) => t5(e, t.in, n)) : t5(r, t.in, n);
                }
                let r = t.in._zod.run(e, n);
                return r instanceof Promise ? r.then((e) => t5(e, t.out, n)) : t5(r, t.out, n);
            }));
    });
function t5(e, t, n) {
    return e.issues.some((e) => "unrecognized_keys" !== e.code)
        ? ((e.aborted = !0), e)
        : t._zod.run({ value: e.value, issues: e.issues }, n);
}
let t4 = ei("$ZodReadonly", (e, t) => {
    (e2.init(e, t),
        et(e, "propValues", (e) => e.def.innerType._zod.propValues),
        et(e, "values", (e) => e.def.innerType._zod.values),
        et(e, "optin", (e) => e.def.innerType?._zod?.optin),
        et(e, "optout", (e) => e.def.innerType?._zod?.optout),
        (e._zod.parse = (e, n) => {
            if ("backward" === n.direction) return t.innerType._zod.run(e, n);
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then(t6) : t6(r);
        }));
});
function t6(e) {
    return (e.memo || (e.value = Object.freeze(e.value)), e);
}
let t8 = ei("$ZodCustom", (e, t) => {
    (eY.init(e, t),
        e2.init(e, t),
        (e._zod.parse = (e, t) => e),
        (e._zod.check = (n) => {
            let r = n.value,
                i = t.fn(r);
            if (i instanceof Promise) return i.then((t) => t9(t, n, r, e));
            t9(i, n, r, e);
        }));
});
function t9(e, t, n, r) {
    if (!e) {
        let e = { code: "custom", input: n, inst: r, path: [...(r._zod.def.path ?? [])], continue: !r._zod.def.abort };
        (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(K(e)));
    }
}
(i = globalThis).__zod_globalRegistry ??
    (i.__zod_globalRegistry = new (class e {
        constructor() {
            ((this._map = new WeakMap()), (this._idmap = new Map()));
        }
        add(e, ...t) {
            let n = t[0];
            return (this._map.set(e, n), n && "object" == typeof n && "id" in n && this._idmap.set(n.id, e), this);
        }
        clear() {
            return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
        }
        remove(e) {
            let t = this._map.get(e);
            return (t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this);
        }
        get(e) {
            let t = e._zod.parent;
            if (t) {
                let n = { ...(this.get(t) ?? {}) };
                delete n.id;
                let r = { ...n, ...this._map.get(e) };
                return Object.keys(r).length ? r : void 0;
            }
            return this._map.get(e);
        }
        has(e) {
            return this._map.has(e);
        }
    })());
let t7 = globalThis.__zod_globalRegistry;
function ne(e, t) {
    return new eZ({ check: "max_length", ...z(t), maximum: e });
}
function nt(e, t) {
    return new eW({ check: "min_length", ...z(t), minimum: e });
}
function nn(e, t) {
    return new eB({ check: "length_equals", ...z(t), length: e });
}
function nr(e) {
    return new eJ({ check: "overwrite", tx: e });
}
function ni(e, ...t) {
    for (let n of t)
        for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && _(e, t, n[t]);
    return e;
}
function na(e) {
    let t = e?.target ?? "draft-2020-12";
    return (
        "draft-4" === t && (t = "draft-04"),
        "draft-7" === t && (t = "draft-07"),
        {
            processors: e.processors ?? {},
            metadataRegistry: e?.metadata ?? t7,
            target: t,
            unrepresentable: e?.unrepresentable ?? "throw",
            override: e?.override ?? (() => {}),
            io: e?.io ?? "output",
            counter: 0,
            seen: new Map(),
            sharedDefsExtractedFor: void 0,
            sharedEmitDoneFor: void 0,
            cycles: e?.cycles ?? "ref",
            reused: e?.reused ?? "inline",
            intersections: [],
            deferred: [],
            external: e?.external ?? void 0,
        }
    );
}
function no(e, t, n, r, i) {
    let a =
        "function" == typeof t.unrepresentable
            ? t.unrepresentable({ zodSchema: e, path: r.path, message: i })
            : t.unrepresentable;
    if ("any" === a) return !1;
    if (void 0 === a || "throw" === a) throw Error(i);
    return (Object.assign(n, a), !0);
}
function nu(e, t, n = { path: [], schemaPath: [] }) {
    var r;
    let i = e._zod.def,
        a = t.seen.get(e);
    if (a) return (a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema);
    let o = { schema: {}, count: 1, cycle: void 0, path: n.path };
    (t.seen.set(e, o), (t.sharedDefsExtractedFor = void 0), (t.sharedEmitDoneFor = void 0));
    let u = e._zod.toJSONSchema?.();
    if (u) o.schema = u;
    else {
        let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
        if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
        else {
            let n = o.schema,
                a = t.processors[i.type];
            if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
            a(e, t, n, r);
        }
        let a = e._zod.parent;
        a && (o.ref || (o.ref = a), nu(a, t, r), (t.seen.get(a).isParent = !0));
    }
    let s = t.metadataRegistry.get(e);
    return (
        s && ni(o.schema, s),
        "input" === t.io &&
            (function e(t, n) {
                let r = n ?? { seen: new Set() };
                if (r.seen.has(t)) return !1;
                r.seen.add(t);
                let i = t._zod.def;
                if ("transform" === i.type) return !0;
                if ("array" === i.type) return e(i.element, r);
                if ("set" === i.type) return e(i.valueType, r);
                if ("lazy" === i.type) return e(i.getter(), r);
                if (
                    "promise" === i.type ||
                    "optional" === i.type ||
                    "nonoptional" === i.type ||
                    "nullable" === i.type ||
                    "readonly" === i.type ||
                    "default" === i.type ||
                    "prefault" === i.type ||
                    "catch" === i.type
                )
                    return e(i.innerType, r);
                if ("intersection" === i.type) return e(i.left, r) || e(i.right, r);
                if ("record" === i.type || "map" === i.type) return e(i.keyType, r) || e(i.valueType, r);
                if ("pipe" === i.type) return !!t._zod.traits.has("$ZodCodec") || e(i.in, r) || e(i.out, r);
                if ("object" === i.type) {
                    for (let t in i.shape) if (e(i.shape[t], r)) return !0;
                    return !1;
                }
                if ("union" === i.type) {
                    for (let t of i.options) if (e(t, r)) return !0;
                    return !1;
                }
                if ("tuple" === i.type) {
                    for (let t of i.items) if (e(t, r)) return !0;
                    if (i.rest && e(i.rest, r)) return !0;
                }
                return !1;
            })(e) &&
            (delete o.schema.examples, delete o.schema.default),
        "input" === t.io && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)),
        delete o.schema._prefault,
        t.seen.get(e).schema
    );
}
function ns(e) {
    return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function nl(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    if (e.external && e.sharedDefsExtractedFor === e.external) return;
    let r = new Map();
    for (let t of e.seen.entries()) {
        let n = e.metadataRegistry.get(t[0])?.id;
        if (n) {
            let e = r.get(n);
            if (e && e !== t[0])
                throw Error(
                    `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
                );
            r.set(n, t[0]);
        }
    }
    let i = (t) => {
        if (t[1].schema.$ref) return;
        let r = t[1],
            { ref: i, defId: a } = ((t) => {
                let r = "draft-2020-12" === e.target ? "$defs" : "definitions";
                if (e.external) {
                    let n = e.external.registry.get(t[0])?.id,
                        i = e.external.uri ?? ((e) => e);
                    if (n) return { ref: i(n) };
                    let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
                    return ((t[1].defId = a), { defId: a, ref: `${i("__shared")}#/${r}/${ns(a)}` });
                }
                let i = `#/${r}/`;
                if (t[1] === n && !t[1].schema.id) return { ref: "#" };
                let a = t[1].schema.id ?? `__schema${e.counter++}`;
                return { defId: a, ref: i + ns(a) };
            })(t);
        ((r.def = { ...r.schema }), a && (r.defId = a));
        let o = r.schema;
        for (let e in o) delete o[e];
        o.$ref = i;
    };
    if ("throw" === e.cycles)
        for (let t of e.seen.entries()) {
            let e = t[1];
            if (e.cycle)
                throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
        }
    for (let n of e.seen.entries()) {
        let r = n[1];
        if (t === n[0]) {
            i(n);
            continue;
        }
        if (e.external) {
            let r = e.external.registry.get(n[0])?.id;
            if (t !== n[0] && r) {
                i(n);
                continue;
            }
        }
        if (e.metadataRegistry.get(n[0])?.id || r.cycle) {
            i(n);
            continue;
        }
        r.count > 1 && "ref" === e.reused && i(n);
    }
    e.external && (e.sharedDefsExtractedFor = e.external);
}
let nc = new Set(["type", "properties", "required", "additionalProperties"]),
    nf = ["oneOf", "anyOf"];
function nd(e) {
    let t = e.additionalProperties;
    return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null;
}
function nh(e) {
    let t = [];
    for (let n of e) {
        if ("object" != typeof n || "object" !== n.type) return null;
        for (let e in n) if (!nc.has(e)) return null;
        t.push(n);
    }
    let n = {},
        r = new Set();
    for (let e of t) {
        for (let r in e.properties) {
            if (Object.prototype.hasOwnProperty.call(n, r)) continue;
            let e = [];
            for (let n of t) {
                let t = n.properties?.[r] ?? nd(n);
                null != t && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
            }
            _(n, r, 1 === e.length ? e[0] : (nh(e) ?? { allOf: e }));
        }
        for (let t of e.required ?? []) r.add(t);
    }
    let i = { type: "object", properties: n };
    if ((r.size && (i.required = [...r]), t.every((e) => !1 === e.additionalProperties))) i.additionalProperties = !1;
    else {
        let e = [];
        for (let n of t) {
            let t = nd(n);
            t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
        }
        1 === e.length ? (i.additionalProperties = e[0]) : e.length > 1 && (i.additionalProperties = { allOf: e });
    }
    return i;
}
function np(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r = (t) => {
        let n = e.seen.get(t);
        if (null === n.ref) return;
        let i = n.def ?? n.schema,
            a = { ...i },
            o = n.ref;
        if (((n.ref = null), o)) {
            r(o);
            let n = e.seen.get(o),
                u = n.schema;
            if (
                (u.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target)
                    ? ((i.allOf = i.allOf ?? []), i.allOf.push(u))
                    : ni(i, u),
                ni(i, a),
                t._zod.parent === o)
            )
                for (let e in i) "$ref" !== e && "allOf" !== e && (e in a || delete i[e]);
            if (u.$ref && n.def)
                for (let e in i)
                    "$ref" !== e &&
                        "allOf" !== e &&
                        e in n.def &&
                        JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
                        delete i[e];
        }
        let u = t._zod.parent;
        if (u && u !== o) {
            r(u);
            let t = e.seen.get(u);
            if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
                for (let e in i)
                    "$ref" !== e &&
                        "allOf" !== e &&
                        e in t.def &&
                        JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
                        delete i[e];
        }
        e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
    };
    if (!e.external || e.sharedEmitDoneFor !== e.external) {
        for (let t of [...e.seen.entries()].reverse()) r(t[0]);
        if ("openapi-3.0" !== e.target)
            for (let t of e.seen.entries())
                !(function e(t) {
                    let n = t.anyOf;
                    if (!Array.isArray(n) || 0 === n.length || void 0 !== t.type) return;
                    let r = [];
                    for (let t of n) {
                        if (!t || "object" != typeof t) return;
                        e(t);
                        let n = Object.keys(t);
                        if (1 !== n.length || "type" !== n[0]) return;
                        let i = t.type;
                        for (let e of Array.isArray(i) ? i : [i]) {
                            if ("string" != typeof e) return;
                            r.includes(e) || r.push(e);
                        }
                    }
                    (delete t.anyOf, (t.type = 1 === r.length ? r[0] : r));
                })(t[1].def ?? t[1].schema);
        for (let t of e.deferred) t();
        if (e.intersections.length) {
            let t = new Map();
            for (let n of e.seen.values())
                for (let e of [n.schema, n.def]) {
                    let n = e?.allOf;
                    if (!Array.isArray(n)) continue;
                    let r = t.get(n);
                    r ? r.push(e) : t.set(n, [e]);
                }
            for (let n of e.intersections)
                for (let e of t.get(n) ?? [])
                    !(function (e) {
                        let t = e.allOf;
                        if (!Array.isArray(t) || t.length < 2) return;
                        for (let t of nc) if (t in e) return;
                        let n = t.filter((e) => nf.some((t) => Array.isArray(e[t]))),
                            r = null;
                        if (n.length) {
                            let e = n[0],
                                i = nf.find((t) => Array.isArray(e[t]));
                            if (1 !== Object.keys(e).length) return;
                            let a = t.filter((t) => t !== e),
                                o = e[i].map((e) => nh([...a, e]));
                            if (o.some((e) => !e)) return;
                            r = { [i]: o };
                        } else r = nh(t);
                        r && (delete e.allOf, ni(e, r));
                    })(e);
        }
    }
    let i = {};
    if (
        ("draft-2020-12" === e.target
            ? (i.$schema = "https://json-schema.org/draft/2020-12/schema")
            : "draft-07" === e.target
              ? (i.$schema = "http://json-schema.org/draft-07/schema#")
              : "draft-04" === e.target
                ? (i.$schema = "http://json-schema.org/draft-04/schema#")
                : e.target,
        e.external?.uri)
    ) {
        let n = e.external.registry.get(t)?.id;
        if (!n) throw Error("Schema is missing an `id` property");
        i.$id = e.external.uri(n);
    }
    ni(i, n.defId ? n.schema : (n.def ?? n.schema));
    let a = e.metadataRegistry.get(t)?.id;
    void 0 !== a && i.id === a && delete i.id;
    let o = e.external?.defs ?? {};
    if (!e.external || e.sharedEmitDoneFor !== e.external)
        for (let t of e.seen.entries()) {
            let e = t[1];
            e.def && e.defId && (e.def.id === e.defId && delete e.def.id, _(o, e.defId, e.def));
        }
    (e.external && (e.sharedEmitDoneFor = e.external),
        e.external ||
            (Object.keys(o).length > 0 && ("draft-2020-12" === e.target ? (i.$defs = o) : (i.definitions = o))));
    try {
        let n = JSON.parse(JSON.stringify(i));
        return (
            Object.defineProperty(n, "~standard", {
                value: {
                    ...t["~standard"],
                    jsonSchema: { input: nm(t, "input", e.processors), output: nm(t, "output", e.processors) },
                },
                enumerable: !1,
                writable: !1,
            }),
            n
        );
    } catch (e) {
        throw Error("Error converting schema to JSON.");
    }
}
let nm =
        (e, t, n = {}) =>
        (r) => {
            let { libraryOptions: i, target: a } = r ?? {},
                o = na({ ...(i ?? {}), target: a, io: t, processors: n });
            return (nu(e, o), nl(o, e), np(o, e));
        },
    ny = (e, t, n) => {
        (void 0 === e[t] || n > e[t]) && (e[t] = n);
    },
    nv = (e, t, n) => {
        (void 0 === e[t] || n < e[t]) && (e[t] = n);
    },
    ng = (e, t) => {
        (ny(e, "minimum", t), nv(e, "maximum", t));
    },
    nb = (e, t) => {
        (e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t));
    },
    n_ = (e, t) => {
        (e.patterns ?? (e.patterns = new Set()), e.patterns.add(t));
    },
    nw = (e, t) => {
        e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
    },
    nk = (e, t) => {
        ((e.format = t), t.includes("int") && (e.isInt = !0));
    },
    nx = (e, t) => ny(e, "minimum", t.minimum),
    nS = (e, t) => nv(e, "maximum", t.maximum),
    nO = (e) => (t, n) => {
        nk(t, n.format);
        let [r, i] = e[n.format];
        (ny(t, "minimum", r), nv(t, "maximum", i));
    },
    nE = {
        greater_than: (e, t) => ny(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
        less_than: (e, t) => nv(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
        multiple_of: (e, t) => nb(e, t.value),
        number_format: nO(L),
        bigint_format: nO(I),
        min_length: nx,
        max_length: nS,
        length_equals: (e, t) => ng(e, t.length),
        min_size: nx,
        max_size: nS,
        size_equals: (e, t) => ng(e, t.size),
        string_format: (e, t) => {
            (nk(e, t.format),
                t.pattern && n_(e, t.pattern),
                ("base64" === t.format || "base64url" === t.format) && (e.contentEncoding = t.format),
                (t.local || -1 === t.precision) && (e.laxFormat = !0));
        },
        mime_type: (e, t) => nw(e, t.mime),
    };
function nT(e) {
    let t = {},
        n = e._zod.def;
    for (let r of e._zod.traits.has("$ZodCheck") ? [e, ...(n.checks ?? [])] : (n.checks ?? []))
        nE[r._zod.def.check]?.(t, r._zod.def);
    let r = e._zod.bag;
    for (let e of (void 0 !== r.minimum && ny(t, "minimum", r.minimum),
    void 0 !== r.exclusiveMinimum && ny(t, "exclusiveMinimum", r.exclusiveMinimum),
    void 0 !== r.maximum && nv(t, "maximum", r.maximum),
    void 0 !== r.exclusiveMaximum && nv(t, "exclusiveMaximum", r.exclusiveMaximum),
    void 0 !== r.multipleOf && nb(t, r.multipleOf),
    void 0 !== r.format && (t.format ?? (t.format = r.format), r.format.includes("int") && (t.isInt = !0)),
    r.mime && nw(t, r.mime),
    r.patterns ?? []))
        n_(t, e);
    return t;
}
let nA = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" },
    nP = new Map([
        [tk, /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/],
        [tS, /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/],
    ]),
    nC = (e) => nP.get(e) ?? e;
function nR(e) {
    let t = e._zod.def;
    return "pipe" === t.type && t.in._zod.traits.has("$ZodTransform")
        ? nR(t.out)
        : "catch" === t.type
          ? nR(t.innerType)
          : e._zod.optin;
}
let nj = new WeakMap(),
    nD = Symbol();
function nM(e, t, n, r, i) {
    let a = !1,
        o = JSON.stringify(e, (e, t) => ("bigint" != typeof t ? t : ((a = !0), null)));
    return a ? (no(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), nD) : JSON.parse(o);
}
let nz = (e, t, n, r) => {
        let i = e._zod.def;
        (nu(i.innerType, t, r), (t.seen.get(e).ref = i.innerType));
    },
    nN = {
        get: function () {
            let e = this._zod;
            return (e.message ?? (e.message = JSON.stringify(e.def, v, 2)), e.message);
        },
        set: function (e) {
            this._zod.message = e;
        },
        enumerable: !0,
        configurable: !0,
    },
    nL = { value: void 0, enumerable: !1 },
    nI = new WeakSet([Object.prototype, Error.prototype]),
    nU = (e, t) => {
        ((e.name = "$ZodError"),
            (nL.value = t),
            Object.defineProperty(e, "issues", nL),
            (nL.value = void 0),
            Object.defineProperty(e, "message", nN));
        let n = Object.getPrototypeOf(e);
        nI.has(n) ||
            (nI.add(n),
            Object.defineProperty(n, "toString", {
                configurable: !0,
                enumerable: !1,
                get() {
                    let e = () => this.message;
                    return (Object.defineProperty(this, "toString", { value: e, configurable: !0, writable: !0 }), e);
                },
                set(e) {
                    Object.defineProperty(this, "toString", { value: e, configurable: !0, writable: !0 });
                },
            }));
    },
    nF = ei("$ZodError", nU);
function nY(e, t) {
    return { callee: t?.callee ?? e, Err: t?.Err };
}
ei("$ZodError", nU, void 0, { Parent: Error });
let n$ = (e) => {
        let t = (n, r, i, a) => {
            let o = i ? { ...i, async: !1 } : { async: !1 },
                u = n._zod.run({ value: r, issues: [] }, o);
            if (u instanceof Promise) throw new ea();
            if (u.issues.length) {
                let n = new (a?.Err ?? e)(u.issues.map((e) => q(e, o, es())));
                throw (T(n, a?.callee ?? t), n);
            }
            return u.value;
        };
        return t;
    },
    nZ = (e) => {
        let t = async (n, r, i, a) => {
            let o = i ? { ...i, async: !0 } : { async: !0 },
                u = n._zod.run({ value: r, issues: [] }, o);
            if ((u instanceof Promise && (u = await u), u.issues.length)) {
                let n = new (a?.Err ?? e)(u.issues.map((e) => q(e, o, es())));
                throw (T(n, a?.callee ?? t), n);
            }
            return u.value;
        };
        return t;
    },
    nW = (e) => (t, n, r) => {
        let i = r ? { ...r, async: !1 } : { async: !1 },
            a = t._zod.run({ value: n, issues: [] }, i);
        if (a instanceof Promise) throw new ea();
        return a.issues.length ? nB(e, a.issues, i) : { success: !0, data: a.value };
    };
function nB(e, t, n) {
    let r;
    return {
        success: !1,
        get error() {
            return (r || ((r = new e(t.map((e) => q(e, n, es())))), (t = void 0), (n = void 0)), r);
        },
        set error(e) {
            ((r = e), (t = void 0), (n = void 0));
        },
    };
}
let nH = (e) => async (t, n, r) => {
        let i = r ? { ...r, async: !0 } : { async: !0 },
            a = t._zod.run({ value: n, issues: [] }, i);
        return (
            a instanceof Promise && (a = await a), a.issues.length ? nB(e, a.issues, i) : { success: !0, data: a.value }
        );
    },
    nq = Symbol.for("zod.compile.invalid"),
    nV = Symbol.for("zod.compile.fallback"),
    nG = new WeakSet([Object.prototype, Error.prototype]);
function nX(e, t, n) {
    Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !1,
        get() {
            let e = n(this);
            return (Object.defineProperty(this, t, { value: e, configurable: !0, writable: !0 }), e);
        },
        set(e) {
            Object.defineProperty(this, t, { value: e, configurable: !0, writable: !0 });
        },
    });
}
let nK = ei(
        "ZodError",
        (e, t) => {
            (nF.init(e, t), (e.name = "ZodError"));
            let n = Object.getPrototypeOf(e);
            nG.has(n) ||
                (nG.add(n),
                nX(
                    n,
                    "format",
                    (e) => (t) =>
                        (function (e, t = (e) => e.message) {
                            let n = { _errors: [] },
                                r = (e, i = []) => {
                                    for (let a of e.issues)
                                        if ("invalid_union" === a.code && a.errors.length)
                                            a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
                                        else if ("invalid_key" === a.code) r({ issues: a.issues }, [...i, ...a.path]);
                                        else if ("invalid_element" === a.code)
                                            r({ issues: a.issues }, [...i, ...a.path]);
                                        else {
                                            let e = [...i, ...a.path];
                                            if (0 === e.length) n._errors.push(t(a));
                                            else {
                                                let r = n,
                                                    i = 0;
                                                for (; i < e.length;) {
                                                    let n = e[i],
                                                        o = i === e.length - 1;
                                                    if ("_errors" === n) {
                                                        (o && r._errors.push(t(a)), i++);
                                                        continue;
                                                    }
                                                    Object.prototype.hasOwnProperty.call(r, n) ||
                                                        Object.defineProperty(r, n, {
                                                            value: { _errors: [] },
                                                            enumerable: !0,
                                                            writable: !0,
                                                            configurable: !0,
                                                        });
                                                    let u = r[n];
                                                    (o && u._errors.push(t(a)), (r = u), i++);
                                                }
                                            }
                                        }
                                };
                            return (r(e), n);
                        })(e, t),
                ),
                nX(
                    n,
                    "flatten",
                    (e) => (t) =>
                        (function (e, t = (e) => e.message) {
                            let n = {},
                                r = [];
                            for (let o of e.issues)
                                if (o.path.length > 0) {
                                    var i, a;
                                    ((i = o.path[0]),
                                    (a = () => []),
                                    !Object.prototype.hasOwnProperty.call(n, i) &&
                                        ("__proto__" === i
                                            ? Object.defineProperty(n, i, {
                                                  value: a(),
                                                  writable: !0,
                                                  enumerable: !0,
                                                  configurable: !0,
                                              })
                                            : (n[i] = a())),
                                    n[i]).push(t(o));
                                } else r.push(t(o));
                            return { formErrors: r, fieldErrors: n };
                        })(e, t),
                ),
                nX(n, "addIssue", (e) => (t) => {
                    (e.issues.push(t), (e.message = JSON.stringify(e.issues, v, 2)));
                }),
                nX(n, "addIssues", (e) => (t) => {
                    (e.issues.push(...t), (e.message = JSON.stringify(e.issues, v, 2)));
                }),
                Object.defineProperty(n, "isEmpty", {
                    configurable: !0,
                    enumerable: !1,
                    get() {
                        return 0 === this.issues.length;
                    },
                }));
        },
        void 0,
        { Parent: Error },
    ),
    nQ = n$(nK),
    nJ = nZ(nK),
    n0 = nW(nK),
    n1 = nH(nK),
    n2 =
        ((u = n$(nK)),
        (s = (e, t, n, r) => u(e, t, n ? { ...n, direction: "backward" } : { direction: "backward" }, nY(s, r)))),
    n3 = ((l = n$(nK)), (c = (e, t, n, r) => l(e, t, n, nY(c, r)))),
    n5 =
        ((f = nZ(nK)),
        (d = async (e, t, n, r) => {
            let i = n ? { ...n, direction: "backward" } : { direction: "backward" };
            return await f(e, t, i, nY(d, r));
        })),
    n4 = ((h = nZ(nK)), (p = async (e, t, n, r) => await h(e, t, n, nY(p, r)))),
    n6 = (e, t, n) => {
        let r = n ? { ...n, direction: "backward" } : { direction: "backward" };
        return nW(nK)(e, t, r);
    },
    n8 = (e, t, n) => nW(nK)(e, t, n),
    n9 = async (e, t, n) => {
        let r = n ? { ...n, direction: "backward" } : { direction: "backward" };
        return nH(nK)(e, t, r);
    },
    n7 = async (e, t, n) => nH(nK)(e, t, n);
function re() {
    eu.memoizer || es({ memoizer: ey });
}
let rt = ei(
        "ZodType",
        (e, t) => (
            eu.localeError ||
                es({
                    localeError: (() => {
                        let e = {
                                string: { unit: "characters", verb: "to have" },
                                file: { unit: "bytes", verb: "to have" },
                                array: { unit: "items", verb: "to have" },
                                set: { unit: "items", verb: "to have" },
                                map: { unit: "entries", verb: "to have" },
                            },
                            t = {
                                regex: "input",
                                email: "email address",
                                url: "URL",
                                emoji: "emoji",
                                uuid: "UUID",
                                uuidv4: "UUIDv4",
                                uuidv6: "UUIDv6",
                                nanoid: "nanoid",
                                guid: "GUID",
                                cuid: "cuid",
                                cuid2: "cuid2",
                                ulid: "ULID",
                                xid: "XID",
                                ksuid: "KSUID",
                                datetime: "ISO datetime",
                                date: "ISO date",
                                time: "ISO time",
                                duration: "ISO duration",
                                ipv4: "IPv4 address",
                                ipv6: "IPv6 address",
                                mac: "MAC address",
                                cidrv4: "IPv4 range",
                                cidrv6: "IPv6 range",
                                base64: "base64-encoded string",
                                base64url: "base64url-encoded string",
                                json_string: "JSON string",
                                e164: "E.164 number",
                                currency_code: "currency code",
                                credit_card: "credit card number",
                                iban: "IBAN",
                                jwt: "JWT",
                                template_literal: "input",
                            },
                            n = { nan: "NaN" };
                        function r(e, t) {
                            return "number" !== e || "number" != typeof t || Number.isFinite(t)
                                ? (n[e] ?? e)
                                : String(t);
                        }
                        return (n) => {
                            switch (n.code) {
                                case "invalid_type": {
                                    let e = r(n.expected),
                                        t = r(
                                            (function (e) {
                                                let t = typeof e;
                                                switch (t) {
                                                    case "number":
                                                        return Number.isNaN(e) ? "nan" : "number";
                                                    case "object":
                                                        if (null === e) return "null";
                                                        if (Array.isArray(e)) return "array";
                                                        if (
                                                            e &&
                                                            Object.getPrototypeOf(e) !== Object.prototype &&
                                                            "constructor" in e &&
                                                            e.constructor
                                                        )
                                                            return e.constructor.name;
                                                }
                                                return t;
                                            })(n.input),
                                            n.input,
                                        );
                                    return `Invalid input: expected ${e}, received ${t}`;
                                }
                                case "invalid_value":
                                    if (1 === n.values.length) return `Invalid input: expected ${N(n.values[0])}`;
                                    return `Invalid option: expected one of ${y(n.values, "|")}`;
                                case "too_big": {
                                    let t = n.exact ? "exactly " : n.inclusive ? "<=" : "<",
                                        r = e[n.origin] ?? null;
                                    if (r)
                                        return `Too big: expected ${n.origin ?? "value"} to have ${t}${n.maximum.toString()} ${r.unit ?? "elements"}`;
                                    return `Too big: expected ${n.origin ?? "value"} to be ${t}${n.maximum.toString()}`;
                                }
                                case "too_small": {
                                    let t = n.exact ? "exactly " : n.inclusive ? ">=" : ">",
                                        r = e[n.origin] ?? null;
                                    if (r)
                                        return `Too small: expected ${n.origin} to have ${t}${n.minimum.toString()} ${r.unit}`;
                                    return `Too small: expected ${n.origin} to be ${t}${n.minimum.toString()}`;
                                }
                                case "invalid_format":
                                    if ("starts_with" === n.format)
                                        return `Invalid string: must start with "${n.prefix}"`;
                                    if ("ends_with" === n.format) return `Invalid string: must end with "${n.suffix}"`;
                                    if ("includes" === n.format) return `Invalid string: must include "${n.includes}"`;
                                    if ("regex" === n.format) return `Invalid string: must match pattern ${n.pattern}`;
                                    return `Invalid ${t[n.format] ?? n.format}`;
                                case "not_multiple_of":
                                    return `Invalid number: must be a multiple of ${n.divisor}`;
                                case "unrecognized_keys":
                                    return `Unrecognized key${n.keys.length > 1 ? "s" : ""}: ${y(n.keys, ", ")}`;
                                case "invalid_key":
                                    return `Invalid key in ${n.origin}`;
                                case "invalid_union":
                                    if (n.options && Array.isArray(n.options) && n.options.length > 0) {
                                        let e = n.options.map((e) => `'${e}'`).join(" | ");
                                        return `Invalid discriminator value. Expected ${e}`;
                                    }
                                    if (!1 === n.inclusive) return "Invalid input: more than one option matched";
                                    return "Invalid input";
                                case "invalid_element":
                                    return `Invalid value in ${n.origin}`;
                                default:
                                    return "Invalid input";
                            }
                        };
                    })(),
                }),
            e2.init(e, t),
            (e.def = t),
            (e.type = t.type),
            e
        ),
        {
            check(...e) {
                let t = this.def;
                return this.clone(
                    E(t, {
                        checks: [
                            ...(t.checks ?? []),
                            ...e.map((e) =>
                                "function" == typeof e
                                    ? { _zod: { check: e, def: { check: "custom" }, onattach: [] } }
                                    : e,
                            ),
                        ],
                    }),
                    { parent: !0 },
                );
            },
            with(...e) {
                return this.check(...e);
            },
            clone(e, t) {
                return M(this, e, t);
            },
            brand() {
                return this;
            },
            register(e, t) {
                return (e.add(this, t), this);
            },
            refine(e, t) {
                return this.check(
                    (function (e, t = {}) {
                        return new r0({ type: "custom", check: "custom", fn: e, ...z(t) });
                    })(e, t),
                );
            },
            superRefine(e, t) {
                return this.check(
                    (function (e, t) {
                        var n;
                        let r, i;
                        return (
                            (n = (t) => (
                                (t.addIssue = (e) => {
                                    "string" == typeof e
                                        ? t.issues.push(K(e, t.value, r._zod.def))
                                        : (e.fatal && (e.continue = !1),
                                          e.code ?? (e.code = "custom"),
                                          "input" in e || (e.input = t.value),
                                          e.inst ?? (e.inst = r),
                                          e.continue ?? (e.continue = !r._zod.def.abort),
                                          t.issues.push(K(e)));
                                }),
                                e(t.value, t)
                            )),
                            ((i = new eY({ check: "custom", ...z(t) }))._zod.check = n),
                            (r = i)
                        );
                    })(e, t),
                );
            },
            overwrite(e) {
                return this.check(nr(e));
            },
            optional() {
                return rZ(this);
            },
            exactOptional() {
                var e;
                return ((e = this), new rW({ type: "optional", innerType: e }));
            },
            nullable() {
                return rH(this);
            },
            nullish() {
                return rZ(rH(this));
            },
            nonoptional(e) {
                var t;
                return ((t = this), new rG({ type: "nonoptional", innerType: t, ...z(e) }));
            },
            array() {
                return (function (e) {
                    return new rj({ type: "array", element: e, ...z(void 0) });
                })(this);
            },
            or(e) {
                return new rz({ type: "union", options: [this, e], ...z(void 0) });
            },
            and(e) {
                var t;
                return ((t = this), new rN({ type: "intersection", left: t, right: e }));
            },
            transform(e) {
                return rQ(this, new rY({ type: "transform", transform: e }));
            },
            default(e) {
                var t, n;
                return (
                    (t = this),
                    (n = e),
                    new rq({
                        type: "default",
                        innerType: t,
                        get defaultValue() {
                            return "function" == typeof n ? n() : R(n);
                        },
                    })
                );
            },
            prefault(e) {
                var t, n;
                return (
                    (t = this),
                    (n = e),
                    new rV({
                        type: "prefault",
                        innerType: t,
                        get defaultValue() {
                            return "function" == typeof n ? n() : R(n);
                        },
                    })
                );
            },
            catch(e) {
                return (function (e, t) {
                    let n;
                    return new rX({
                        type: "catch",
                        innerType: e,
                        catchValue: "function" == typeof t ? t : (((n = () => t)["~constantCatch"] = !0), n),
                    });
                })(this, e);
            },
            pipe(e) {
                return rQ(this, e);
            },
            readonly() {
                var e;
                return ((e = this), new rJ({ type: "readonly", innerType: e }));
            },
            describe(e) {
                let t = this.clone();
                return (t7.add(t, { description: e }), t);
            },
            meta(...e) {
                if (0 === e.length) return t7.get(this);
                let t = this.clone();
                return (t7.add(t, e[0]), t);
            },
            isOptional() {
                return this.safeParse(void 0).success;
            },
            isNullable() {
                return this.safeParse(null).success;
            },
            apply(e, ...t) {
                return 0 === t.length ? e(this) : e(this, ...t);
            },
            get "~standard"() {
                return Q(
                    this,
                    "~standard",
                    { ...e5(this), jsonSchema: { input: nm(this, "input"), output: nm(this, "output") } },
                    !1,
                );
            },
            set "~standard"(e) {
                Q(this, "~standard", e);
            },
            parse: function e(t, n) {
                return nQ(this, t, n, { callee: e });
            },
            parseAsync: async function e(t, n) {
                return await nJ(this, t, n, { callee: e });
            },
            safeParse(e, t) {
                return n0(this, e, t);
            },
            async safeParseAsync(e, t) {
                return n1(this, e, t);
            },
            get spa() {
                return this?.safeParseAsync;
            },
            set spa(e) {
                Q(this, "spa", e);
            },
            validate(e, t) {
                let n = this._zod.bag.validator;
                if (void 0 !== n) {
                    if (n(e) !== nq) return !0;
                    if (!0 === n.definite && void 0 === t) return !1;
                }
                return (function (e, t, n) {
                    let r,
                        i = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 },
                        a = e._zod.bag.fallbackRun;
                    if (
                        (a
                            ? ((i[nV] = !0), (r = a({ value: t, issues: [] }, i)))
                            : (r = e._zod.run({ value: t, issues: [] }, i)),
                        r instanceof Promise)
                    )
                        throw new ea();
                    return 0 === r.issues.length;
                })(this, e, t);
            },
            validateAsync(e, t) {
                return (async (e, t, n) => {
                    let r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 },
                        i = e._zod.run({ value: t, issues: [] }, r);
                    return (i instanceof Promise && (i = await i), 0 === i.issues.length);
                })(this, e, t);
            },
            encode: function e(t, n) {
                return n2(this, t, n, { callee: e });
            },
            decode: function e(t, n) {
                return n3(this, t, n, { callee: e });
            },
            encodeAsync: async function e(t, n) {
                return await n5(this, t, n, { callee: e });
            },
            decodeAsync: async function e(t, n) {
                return await n4(this, t, n, { callee: e });
            },
            safeEncode(e, t) {
                return n6(this, e, t);
            },
            safeDecode(e, t) {
                return n8(this, e, t);
            },
            async safeEncodeAsync(e, t) {
                return n9(this, e, t);
            },
            async safeDecodeAsync(e, t) {
                return n7(this, e, t);
            },
            toJSONSchema(e) {
                return (
                    (e, t = {}) =>
                    (n) => {
                        let r = na({ ...n, processors: t });
                        return (nu(e, r), nl(r, e), np(r, e));
                    }
                )(
                    this,
                    {},
                )(e);
            },
            get description() {
                return t7.get(this)?.description;
            },
            get _def() {
                return this._zod.def;
            },
        },
    ),
    rn = ei(
        "_ZodString",
        (e, t) => {
            (e4.init(e, t),
                rt.init(e, t),
                (e._zod.processJSONSchema = (t, n, r) =>
                    ((e, t, n) => {
                        n.type = "string";
                        let {
                            minimum: r,
                            maximum: i,
                            format: a,
                            patterns: o,
                            contentEncoding: u,
                            laxFormat: s,
                        } = nT(e);
                        if (
                            ("number" == typeof r && (n.minLength = r),
                            "number" == typeof i && (n.maxLength = i),
                            a &&
                                ((n.format = nA[a] ?? a),
                                "" === n.format && delete n.format,
                                ("time" === a || s) && delete n.format),
                            u && (n.contentEncoding = u),
                            o && o.size > 0)
                        ) {
                            let e = [...o].map(nC);
                            1 === e.length
                                ? (n.pattern = e[0].source)
                                : e.length > 1 &&
                                  (n.allOf = [
                                      ...e.map((e) => ({
                                          ...("draft-07" === t.target ||
                                          "draft-04" === t.target ||
                                          "openapi-3.0" === t.target
                                              ? { type: "string" }
                                              : {}),
                                          pattern: e.source,
                                      })),
                                  ]);
                        }
                    })(e, t, n)));
        },
        (function (e, t) {
            for (let n in e) {
                let r = e[n];
                Object.defineProperty(t, n, {
                    configurable: !0,
                    enumerable: !0,
                    get() {
                        return Q(this, n, r(this));
                    },
                    set(e) {
                        Q(this, n, e);
                    },
                });
            }
            return t;
        })(
            {
                format: (e) => nT(e).format ?? null,
                minLength: (e) => nT(e).minimum ?? null,
                maxLength: (e) => nT(e).maximum ?? null,
            },
            {
                regex(...e) {
                    return this.check(
                        (function (e, t) {
                            return new eq({ check: "string_format", format: "regex", ...z(t), pattern: e });
                        })(...e),
                    );
                },
                includes(...e) {
                    return this.check(
                        (function (e, t) {
                            return new eX({ check: "string_format", format: "includes", ...z(t), includes: e });
                        })(...e),
                    );
                },
                startsWith(...e) {
                    return this.check(
                        (function (e, t) {
                            return new eK({ check: "string_format", format: "starts_with", ...z(t), prefix: e });
                        })(...e),
                    );
                },
                endsWith(...e) {
                    return this.check(
                        (function (e, t) {
                            return new eQ({ check: "string_format", format: "ends_with", ...z(t), suffix: e });
                        })(...e),
                    );
                },
                min(...e) {
                    return this.check(nt(...e));
                },
                max(...e) {
                    return this.check(ne(...e));
                },
                length(...e) {
                    return this.check(nn(...e));
                },
                nonempty(...e) {
                    return this.check(nt(1, ...e));
                },
                lowercase(e) {
                    return this.check(new eV({ check: "string_format", format: "lowercase", ...z(e) }));
                },
                uppercase(e) {
                    return this.check(new eG({ check: "string_format", format: "uppercase", ...z(e) }));
                },
                trim() {
                    return this.check(nr((e) => e.trim()));
                },
                normalize(...e) {
                    return this.check(
                        (function (e) {
                            return nr((t) => t.normalize(e));
                        })(...e),
                    );
                },
                toLowerCase() {
                    return this.check(nr((e) => e.toLowerCase()));
                },
                toUpperCase() {
                    return this.check(nr((e) => e.toUpperCase()));
                },
                slugify() {
                    return this.check(
                        nr((e) =>
                            e
                                .toLowerCase()
                                .trim()
                                .replace(/[^\w\s-]/g, "")
                                .replace(/[\s_-]+/g, "-")
                                .replace(/^-+|-+$/g, ""),
                        ),
                    );
                },
            },
        ),
    ),
    rr = ei(
        "ZodString",
        (e, t) => {
            (e4.init(e, t), rn.init(e, t));
        },
        {
            email(e) {
                return this.check(
                    new rc({ type: "string", format: "email", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            url(e) {
                return this.check(
                    new rh({ type: "string", format: "url", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            jwt(e) {
                return this.check(
                    new rA({ type: "string", format: "jwt", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            emoji(e) {
                return this.check(
                    new rp({ type: "string", format: "emoji", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            guid(e) {
                return this.check(
                    new rf({ type: "string", format: "guid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            uuid(e) {
                return this.check(
                    new rd({ type: "string", format: "uuid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            uuidv4(e) {
                return this.check(
                    new rd({
                        type: "string",
                        format: "uuid",
                        check: "string_format",
                        abort: !1,
                        version: "v4",
                        ...z(e),
                    }),
                );
            },
            uuidv6(e) {
                return this.check(
                    new rd({
                        type: "string",
                        format: "uuid",
                        check: "string_format",
                        abort: !1,
                        version: "v6",
                        ...z(e),
                    }),
                );
            },
            uuidv7(e) {
                return this.check(
                    new rd({
                        type: "string",
                        format: "uuid",
                        check: "string_format",
                        abort: !1,
                        version: "v7",
                        ...z(e),
                    }),
                );
            },
            nanoid(e) {
                return this.check(
                    new rm({ type: "string", format: "nanoid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            cuid(e) {
                return this.check(
                    new ry({ type: "string", format: "cuid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            cuid2(e) {
                return this.check(
                    new rv({ type: "string", format: "cuid2", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            ulid(e) {
                return this.check(
                    new rg({ type: "string", format: "ulid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            base64(e) {
                return this.check(
                    new rO({ type: "string", format: "base64", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            base64url(e) {
                return this.check(
                    new rE({ type: "string", format: "base64url", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            xid(e) {
                return this.check(
                    new rb({ type: "string", format: "xid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            ksuid(e) {
                return this.check(
                    new r_({ type: "string", format: "ksuid", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            ipv4(e) {
                return this.check(
                    new rw({ type: "string", format: "ipv4", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            ipv6(e) {
                return this.check(
                    new rk({ type: "string", format: "ipv6", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            cidrv4(e) {
                return this.check(
                    new rx({ type: "string", format: "cidrv4", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            cidrv6(e) {
                return this.check(
                    new rS({ type: "string", format: "cidrv6", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            e164(e) {
                return this.check(
                    new rT({ type: "string", format: "e164", check: "string_format", abort: !1, ...z(e) }),
                );
            },
            datetime(e) {
                return this.check(
                    new ro({
                        type: "string",
                        format: "datetime",
                        check: "string_format",
                        offset: !1,
                        local: !1,
                        precision: null,
                        ...z(e),
                    }),
                );
            },
            date(e) {
                return this.check(new ru({ type: "string", format: "date", check: "string_format", ...z(e) }));
            },
            time(e) {
                return this.check(
                    new rs({ type: "string", format: "time", check: "string_format", precision: null, ...z(e) }),
                );
            },
            duration(e) {
                return this.check(new rl({ type: "string", format: "duration", check: "string_format", ...z(e) }));
            },
        },
    );
function ri(e) {
    var t;
    return new rr(((t = { type: "string", ...z(e) }).checks && (t.checks = [...t.checks]), t));
}
let ra = ei("ZodStringFormat", (e, t) => {
        (e6.init(e, t), rn.init(e, t));
    }),
    ro = ei("ZodISODateTime", (e, t) => {
        (tf.init(e, t), ra.init(e, t));
    }),
    ru = ei("ZodISODate", (e, t) => {
        (td.init(e, t), ra.init(e, t));
    }),
    rs = ei("ZodISOTime", (e, t) => {
        (th.init(e, t), ra.init(e, t));
    }),
    rl = ei("ZodISODuration", (e, t) => {
        (tp.init(e, t), ra.init(e, t));
    }),
    rc = ei("ZodEmail", (e, t) => {
        (e7.init(e, t), ra.init(e, t));
    }),
    rf = ei("ZodGUID", (e, t) => {
        (e8.init(e, t), ra.init(e, t));
    }),
    rd = ei("ZodUUID", (e, t) => {
        (e9.init(e, t), ra.init(e, t));
    }),
    rh = ei("ZodURL", (e, t) => {
        (tr.init(e, t), ra.init(e, t));
    }),
    rp = ei("ZodEmoji", (e, t) => {
        (ti.init(e, t), ra.init(e, t));
    }),
    rm = ei("ZodNanoID", (e, t) => {
        (ta.init(e, t), ra.init(e, t));
    }),
    ry = ei("ZodCUID", (e, t) => {
        (to.init(e, t), ra.init(e, t));
    }),
    rv = ei("ZodCUID2", (e, t) => {
        (tu.init(e, t), ra.init(e, t));
    }),
    rg = ei("ZodULID", (e, t) => {
        (ts.init(e, t), ra.init(e, t));
    }),
    rb = ei("ZodXID", (e, t) => {
        (tl.init(e, t), ra.init(e, t));
    }),
    r_ = ei("ZodKSUID", (e, t) => {
        (tc.init(e, t), ra.init(e, t));
    }),
    rw = ei("ZodIPv4", (e, t) => {
        (tm.init(e, t), ra.init(e, t));
    }),
    rk = ei("ZodIPv6", (e, t) => {
        (tg.init(e, t), ra.init(e, t));
    }),
    rx = ei("ZodCIDRv4", (e, t) => {
        (tb.init(e, t), ra.init(e, t));
    }),
    rS = ei("ZodCIDRv6", (e, t) => {
        (t_.init(e, t), ra.init(e, t));
    }),
    rO = ei("ZodBase64", (e, t) => {
        (tx.init(e, t), ra.init(e, t));
    }),
    rE = ei("ZodBase64URL", (e, t) => {
        (tO.init(e, t), ra.init(e, t));
    }),
    rT = ei("ZodE164", (e, t) => {
        (tE.init(e, t), ra.init(e, t));
    }),
    rA = ei("ZodJWT", (e, t) => {
        (tT.init(e, t), ra.init(e, t));
    }),
    rP = ei("ZodUnknown", (e, t) => {
        (tA.init(e, t), rt.init(e, t), (e._zod.processJSONSchema = (e, t, n) => void 0));
    });
function rC() {
    return new rP({ type: "unknown" });
}
let rR = ei("ZodNever", (e, t) => {
        (tP.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (e, t, n) => {
                t.not = {};
            }));
    }),
    rj = ei(
        "ZodArray",
        (e, t) => {
            (re(),
                tj.init(e, t),
                rt.init(e, t),
                (e._zod.processJSONSchema = (t, n, r) =>
                    ((e, t, n, r) => {
                        let i = e._zod.def,
                            { minimum: a, maximum: o } = nT(e);
                        ("number" == typeof a && (n.minItems = a),
                            "number" == typeof o && (n.maxItems = o),
                            (n.type = "array"),
                            (n.items = nu(i.element, t, { ...r, path: [...r.path, "items"] })));
                    })(e, t, n, r)),
                (e.element = t.element));
        },
        {
            min(e, t) {
                return this.check(nt(e, t));
            },
            nonempty(e) {
                return this.check(nt(1, e));
            },
            max(e, t) {
                return this.check(ne(e, t));
            },
            length(e, t) {
                return this.check(nn(e, t));
            },
            unwrap() {
                return this.element;
            },
        },
    ),
    rD = ei(
        "ZodObject",
        (e, t) => {
            var n;
            let r, i;
            (re(),
                tI.init(e, t),
                rt.init(e, t),
                (e._zod.processJSONSchema = (t, n, r) =>
                    ((e, t, n, r) => {
                        let i = e._zod.def,
                            a = i.shape;
                        if (
                            Object.getOwnPropertySymbols(a).length &&
                            no(e, t, n, r, "Symbol keys cannot be represented in JSON Schema")
                        )
                            return;
                        for (let e in ((n.type = "object"), (n.properties = {}), a))
                            _(n.properties, e, nu(a[e], t, { ...r, path: [...r.path, "properties", e] }));
                        let o = [];
                        for (let e of Object.keys(a)) {
                            let n = i.shape[e];
                            ("input" === t.io ? void 0 === nR(n) : void 0 === n._zod.optout) && o.push(e);
                        }
                        (o.length > 0 && (n.required = o),
                            i.catchall?._zod.def.type === "never"
                                ? (n.additionalProperties = !1)
                                : i.catchall
                                  ? i.catchall &&
                                    (n.additionalProperties = nu(i.catchall, t, {
                                        ...r,
                                        path: [...r.path, "additionalProperties"],
                                    }))
                                  : "output" === t.io && (n.additionalProperties = !1));
                    })(e, t, n, r)),
                (n = "shape"),
                (i = n in (r = Object.getPrototypeOf(e)) ? void 0 : r) &&
                    Object.defineProperty(i, n, {
                        configurable: !0,
                        get() {
                            let e = { configurable: !0, writable: !0, enumerable: !1, value: void 0 };
                            return (
                                Object.defineProperty(this, n, e),
                                (e.value = ((e) => e._zod.def.shape)(this)),
                                Object.defineProperty(this, n, e),
                                e.value
                            );
                        },
                        set(e) {
                            Object.defineProperty(this, n, {
                                configurable: !0,
                                writable: !0,
                                enumerable: !1,
                                value: e,
                            });
                        },
                    }));
        },
        {
            keyof() {
                return rF(Object.keys(this._zod.def.shape));
            },
            catchall(e) {
                return this.clone(E(this._zod.def, { catchall: e }));
            },
            passthrough() {
                return this.clone(E(this._zod.def, { catchall: rC() }));
            },
            loose() {
                return this.clone(E(this._zod.def, { catchall: rC() }));
            },
            strict() {
                return this.clone(E(this._zod.def, { catchall: new rR({ type: "never", ...z(void 0) }) }));
            },
            strip() {
                return this.clone(E(this._zod.def, { catchall: void 0 }));
            },
            extend(e) {
                if (!C(e)) throw Error("Invalid input to extend: expected a plain object");
                let t = this._zod.def.checks;
                if (t && t.length > 0) {
                    let t = k(this);
                    for (let n of Reflect.ownKeys(e))
                        if (void 0 !== Object.getOwnPropertyDescriptor(t, n))
                            throw Error(
                                "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
                            );
                }
                return M(this, E(this._zod.def, { shape: F(this, e) }));
            },
            safeExtend(e) {
                if (!C(e)) throw Error("Invalid input to safeExtend: expected a plain object");
                return M(this, E(this._zod.def, { shape: F(this, e) }));
            },
            merge(e) {
                if (!e?._zod?.def)
                    throw Error(
                        "Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.",
                    );
                if (this._zod.def.checks?.length)
                    throw Error(
                        ".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.",
                    );
                let t = {};
                return (
                    O(t, this, Reflect.ownKeys(k(this))),
                    O(t, e, Reflect.ownKeys(k(e))),
                    M(
                        this,
                        E(this._zod.def, {
                            shape: t,
                            get catchall() {
                                return e._zod.def.catchall;
                            },
                            checks: e._zod.def.checks ?? [],
                        }),
                    )
                );
            },
            pick(e) {
                return (function (e, t) {
                    let n = e._zod.def,
                        r = n.checks;
                    if (r && r.length > 0)
                        throw Error(".pick() cannot be used on object schemas containing refinements");
                    let i = {};
                    return (O(i, e, U(e, t)), M(e, E(n, { shape: i, checks: [] })));
                })(this, e);
            },
            omit(e) {
                return (function (e, t) {
                    let n = e._zod.def,
                        r = n.checks;
                    if (r && r.length > 0)
                        throw Error(".omit() cannot be used on object schemas containing refinements");
                    let i = new Set(U(e, t)),
                        a = {};
                    return (
                        O(
                            a,
                            e,
                            Reflect.ownKeys(k(e)).filter((e) => !i.has(e)),
                        ),
                        M(e, E(n, { shape: a, checks: [] }))
                    );
                })(this, e);
            },
            partial(...e) {
                return Y(r$, this, e[0]);
            },
            exactPartial(...e) {
                return Y(rW, this, e[0], "exactPartial");
            },
            required(...e) {
                var t;
                let n, r;
                return (
                    (n = (t = e[0]) ? new Set(U(this, t)) : void 0),
                    O((r = {}), this, Reflect.ownKeys(k(this)), (e, t) =>
                        n && !n.has(t) ? e : new rG({ type: "nonoptional", innerType: e }),
                    ),
                    M(this, E(this._zod.def, { shape: r }))
                );
            },
        },
    );
function rM(e, t) {
    return new rD({ type: "object", shape: e ?? {}, ...z(t) });
}
let rz = ei("ZodUnion", (e, t) => {
        (tF.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i, a, o;
                return (
                    (a = !1 === (i = e._zod.def).inclusive),
                    (o = i.options.map((e, n) => nu(e, t, { ...r, path: [...r.path, a ? "oneOf" : "anyOf", n] }))),
                    void (a ? (n.oneOf = o) : (n.anyOf = o))
                );
            }),
            (e.options = t.options));
    }),
    rN = ei("ZodIntersection", (e, t) => {
        (tY.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i, a, o, u, s;
                return (
                    (a = nu((i = e._zod.def).left, t, { ...r, path: [...r.path, "allOf", 0] })),
                    (o = nu(i.right, t, { ...r, path: [...r.path, "allOf", 1] })),
                    void ((n.allOf = s =
                        [
                            ...((u = (e) => "allOf" in e && 1 === Object.keys(e).length)(a) ? a.allOf : [a]),
                            ...(u(o) ? o.allOf : [o]),
                        ]),
                    t.intersections.push(s))
                );
            }));
    }),
    rL = ei("ZodRecord", (e, t) => {
        (re(),
            tZ.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) =>
                ((e, t, n, r) => {
                    let i = e._zod.def;
                    n.type = "object";
                    let a = i.keyType,
                        o = nT(a).patterns;
                    if ("loose" === i.mode && o && o.size > 0) {
                        let e = nu(i.valueType, t, { ...r, path: [...r.path, "patternProperties", "*"] });
                        for (let t of ((n.patternProperties = {}), o)) _(n.patternProperties, nC(t).source, e);
                    } else {
                        if ("draft-07" === t.target || "draft-2020-12" === t.target) {
                            n.propertyNames = nu(i.keyType, t, { ...r, path: [...r.path, "propertyNames"] });
                            let a = nj.get(t);
                            (a ||
                                ((a = []),
                                nj.set(t, a),
                                t.deferred.push(() =>
                                    (function (e) {
                                        let t = new Map();
                                        for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
                                        let n = new Map();
                                        for (let r of nj.get(e) ?? []) {
                                            let i = e.seen.get(r),
                                                a = (i?.def ?? i?.schema)?.propertyNames;
                                            if (!a || !0 === a || n.has(a)) continue;
                                            let o = (function e(t, n, r) {
                                                if (n.$ref) {
                                                    if (r.has(n)) return n;
                                                    r.add(n);
                                                    let i = t.get(n)?.def;
                                                    if (!i) return n;
                                                    let a = e(t, i, r);
                                                    return a === i ? n : a;
                                                }
                                                for (let i of ["anyOf", "oneOf"]) {
                                                    let a = n[i];
                                                    if (!Array.isArray(a)) continue;
                                                    let o = a.map((n) => e(t, n, r));
                                                    o.some((e, t) => e !== a[t]) && (n = { ...n, [i]: o });
                                                }
                                                let i = Array.isArray(n.type) ? n.type : [n.type],
                                                    a =
                                                        !i.includes("string") &&
                                                        i.some((e) => "number" === e || "integer" === e),
                                                    o = n.enum ?? (void 0 !== n.const ? [n.const] : void 0);
                                                if (!a && !o?.some((e) => "number" == typeof e)) return n;
                                                let {
                                                    minimum: u,
                                                    maximum: s,
                                                    exclusiveMinimum: l,
                                                    exclusiveMaximum: c,
                                                    multipleOf: f,
                                                    format: d,
                                                    id: h,
                                                    ...p
                                                } = n;
                                                return (
                                                    p.enum
                                                        ? (p.enum = p.enum.map((e) =>
                                                              "number" == typeof e ? String(e) : e,
                                                          ))
                                                        : "number" == typeof p.const && (p.const = String(p.const)),
                                                    a &&
                                                        ((p.type = "string"),
                                                        o || (p.pattern = (i.includes("number") ? eI : eL).source)),
                                                    p
                                                );
                                            })(t, a, new Set());
                                            o !== a && n.set(a, o);
                                        }
                                        if (n.size)
                                            for (let t of e.seen.values())
                                                for (let e of [t.schema, t.def]) {
                                                    let t = e && n.get(e.propertyNames);
                                                    t && (e.propertyNames = t);
                                                }
                                    })(t),
                                )),
                                a.push(e));
                        }
                        n.additionalProperties = nu(i.valueType, t, {
                            ...r,
                            path: [...r.path, "additionalProperties"],
                        });
                    }
                    let u = a._zod.values,
                        s = "input" === t.io && void 0 !== nR(i.valueType);
                    if (u && !i.partial && !s) {
                        let e = [...u].filter((e) => "string" == typeof e || "number" == typeof e);
                        e.length > 0 && (n.required = e.map(String));
                    }
                })(e, t, n, r)),
            (e.keyType = t.keyType),
            (e.valueType = t.valueType));
    });
function rI(e, t, n) {
    return new rL({ type: "record", keyType: e, valueType: t, ...z(n), partial: !0 });
}
let rU = ei("ZodEnum", (e, t) => {
    (tW.init(e, t),
        rt.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
            ((e, t) => {
                let n = m(e._zod.def.entries);
                if (0 === n.length) {
                    t.not = {};
                    return;
                }
                (n.every((e) => "number" == typeof e) && (t.type = "number"),
                    n.every((e) => "string" == typeof e) && (t.type = "string"),
                    (t.enum = n));
            })(e, n)),
        (e.enum = t.entries),
        (e.options = [...e._zod.values]));
    let n = new Set(Object.keys(t.entries));
    ((e.extract = (e, r) => {
        let i = {};
        for (let r of e)
            if (n.has(r)) i[r] = t.entries[r];
            else throw Error(`Key ${r} not found in enum`);
        return new rU({ ...t, checks: [], ...z(r), entries: i });
    }),
        (e.exclude = (e, r) => {
            let i = { ...t.entries };
            for (let t of e)
                if (n.has(t)) delete i[t];
                else throw Error(`Key ${t} not found in enum`);
            return new rU({ ...t, checks: [], ...z(r), entries: i });
        }));
});
function rF(e, t) {
    return new rU({ type: "enum", entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e, ...z(t) });
}
let rY = ei("ZodTransform", (e, t) => {
        (re(),
            tB.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                no(e, t, n, r, "Transforms cannot be represented in JSON Schema");
            }),
            (e._zod.parse = (n, r) => {
                if ("backward" === r.direction) throw new eo(e.constructor.name);
                n.addIssue = (r) => {
                    "string" == typeof r
                        ? n.issues.push(K(r, n.value, t))
                        : (r.fatal && (r.continue = !1),
                          r.code ?? (r.code = "custom"),
                          "input" in r || (r.input = n.value),
                          r.inst ?? (r.inst = e),
                          n.issues.push(K(r)));
                };
                let i = t.transform(n.value, n);
                return i instanceof Promise ? i.then((e) => ((n.value = e), n)) : ((n.value = i), n);
            }));
    }),
    r$ = ei("ZodOptional", (e, t) => {
        (tq.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => nz(e, t, n, r)),
            (e.unwrap = () => e._zod.def.innerType));
    });
function rZ(e) {
    return new r$({ type: "optional", innerType: e });
}
let rW = ei("ZodExactOptional", (e, t) => {
        (tV.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => nz(e, t, n, r)),
            (e.unwrap = () => e._zod.def.innerType));
    }),
    rB = ei("ZodNullable", (e, t) => {
        (tG.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i, a, o;
                return (
                    (a = nu((i = e._zod.def).innerType, t, r)),
                    (o = t.seen.get(e)),
                    void ("openapi-3.0" === t.target
                        ? ((o.ref = i.innerType), (n.nullable = !0))
                        : (n.anyOf = [a, { type: "null" }]))
                );
            }),
            (e.unwrap = () => e._zod.def.innerType));
    });
function rH(e) {
    return new rB({ type: "nullable", innerType: e });
}
let rq = ei("ZodDefault", (e, t) => {
        (tX.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i, a;
                return (
                    nu((i = e._zod.def).innerType, t, r),
                    (t.seen.get(e).ref = i.innerType),
                    void ((a = nM(i.defaultValue, e, t, n, r)) !== nD && (n.default = a))
                );
            }),
            (e.unwrap = () => e._zod.def.innerType),
            (e.removeDefault = e.unwrap));
    }),
    rV = ei("ZodPrefault", (e, t) => {
        (tQ.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) =>
                ((e, t, n, r) => {
                    let i = e._zod.def;
                    if ((nu(i.innerType, t, r), (t.seen.get(e).ref = i.innerType), "input" !== t.io)) return;
                    let a = nM(i.defaultValue, e, t, n, r);
                    a !== nD && (n._prefault = a);
                })(e, t, n, r)),
            (e.unwrap = () => e._zod.def.innerType));
    }),
    rG = ei("ZodNonOptional", (e, t) => {
        (tJ.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i;
                (nu((i = e._zod.def).innerType, t, r), (t.seen.get(e).ref = i.innerType));
            }),
            (e.unwrap = () => e._zod.def.innerType));
    }),
    rX = ei("ZodCatch", (e, t) => {
        (t2.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) =>
                ((e, t, n, r) => {
                    let i,
                        a = e._zod.def;
                    (nu(a.innerType, t, r), (t.seen.get(e).ref = a.innerType));
                    try {
                        i = a.catchValue(void 0);
                    } catch {
                        no(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
                        return;
                    }
                    n.default = i;
                })(e, t, n, r)),
            (e.unwrap = () => e._zod.def.innerType),
            (e.removeCatch = e.unwrap));
    }),
    rK = ei("ZodPipe", (e, t) => {
        (t3.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i, a, o;
                return (
                    (a = (i = e._zod.def).in._zod.traits.has("$ZodTransform")),
                    void (nu((o = "input" === t.io ? (a ? i.out : i.in) : i.out), t, r), (t.seen.get(e).ref = o))
                );
            }),
            (e.in = t.in),
            (e.out = t.out));
    });
function rQ(e, t) {
    return new rK({ type: "pipe", in: e, out: t });
}
let rJ = ei("ZodReadonly", (e, t) => {
        (t4.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                let i;
                (nu((i = e._zod.def).innerType, t, r), (t.seen.get(e).ref = i.innerType), (n.readOnly = !0));
            }),
            (e.unwrap = () => e._zod.def.innerType));
    }),
    r0 = ei("ZodCustom", (e, t) => {
        (t8.init(e, t),
            rt.init(e, t),
            (e._zod.processJSONSchema = (t, n, r) => {
                no(e, t, n, r, "Custom types cannot be represented in JSON Schema");
            }));
    });
