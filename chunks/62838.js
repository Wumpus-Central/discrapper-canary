let r;
(((tr = to || (to = {})).assertEqual = (e) => e),
    (tr.assertIs = function (e) {}),
    (tr.assertNever = function (e) {
        throw Error();
    }),
    (tr.arrayToEnum = (e) => {
        let t = {};
        for (let n of e) t[n] = n;
        return t;
    }),
    (tr.getValidEnumValues = (e) => {
        let t = tr.objectKeys(e).filter((t) => "number" != typeof e[e[t]]),
            n = {};
        for (let r of t) n[r] = e[r];
        return tr.objectValues(n);
    }),
    (tr.objectValues = (e) =>
        tr.objectKeys(e).map(function (t) {
            return e[t];
        })),
    (tr.objectKeys =
        "function" == typeof Object.keys
            ? (e) => Object.keys(e)
            : (e) => {
                  let t = [];
                  for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
                  return t;
              }),
    (tr.find = (e, t) => {
        for (let n of e) if (t(n)) return n;
    }),
    (tr.isInteger =
        "function" == typeof Number.isInteger
            ? (e) => Number.isInteger(e)
            : (e) => "number" == typeof e && isFinite(e) && Math.floor(e) === e),
    (tr.joinValues = function (e, t = " | ") {
        return e.map((e) => ("string" == typeof e ? `'${e}'` : e)).join(t);
    }),
    (tr.jsonStringifyReplacer = (e, t) => ("bigint" == typeof t ? t.toString() : t)),
    ((tu || (tu = {})).mergeShapes = (e, t) => ({ ...e, ...t })));
let i = to.arrayToEnum([
        "string",
        "nan",
        "number",
        "integer",
        "float",
        "boolean",
        "date",
        "bigint",
        "symbol",
        "function",
        "undefined",
        "null",
        "array",
        "object",
        "unknown",
        "promise",
        "void",
        "never",
        "map",
        "set",
    ]),
    a = (e) => {
        switch (typeof e) {
            case "undefined":
                return i.undefined;
            case "string":
                return i.string;
            case "number":
                return isNaN(e) ? i.nan : i.number;
            case "boolean":
                return i.boolean;
            case "function":
                return i.function;
            case "bigint":
                return i.bigint;
            case "symbol":
                return i.symbol;
            case "object":
                if (Array.isArray(e)) return i.array;
                if (null === e) return i.null;
                if (e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch) return i.promise;
                if ("u" > typeof Map && e instanceof Map) return i.map;
                if ("u" > typeof Set && e instanceof Set) return i.set;
                if ("u" > typeof Date && e instanceof Date) return i.date;
                return i.object;
            default:
                return i.unknown;
        }
    },
    o = to.arrayToEnum([
        "invalid_type",
        "invalid_literal",
        "custom",
        "invalid_union",
        "invalid_union_discriminator",
        "invalid_enum_value",
        "unrecognized_keys",
        "invalid_arguments",
        "invalid_return_type",
        "invalid_date",
        "invalid_string",
        "too_small",
        "too_big",
        "invalid_intersection_types",
        "not_multiple_of",
        "not_finite",
    ]);
class u extends Error {
    get errors() {
        return this.issues;
    }
    constructor(e) {
        (super(),
            (this.issues = []),
            (this.addIssue = (e) => {
                this.issues = [...this.issues, e];
            }),
            (this.addIssues = (e = []) => {
                this.issues = [...this.issues, ...e];
            }));
        let t = new.target.prototype;
        (Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : (this.__proto__ = t),
            (this.name = "ZodError"),
            (this.issues = e));
    }
    format(e) {
        let t =
                e ||
                function (e) {
                    return e.message;
                },
            n = { _errors: [] },
            r = (e) => {
                for (let i of e.issues)
                    if ("invalid_union" === i.code) i.unionErrors.map(r);
                    else if ("invalid_return_type" === i.code) r(i.returnTypeError);
                    else if ("invalid_arguments" === i.code) r(i.argumentsError);
                    else if (0 === i.path.length) n._errors.push(t(i));
                    else {
                        let e = n,
                            r = 0;
                        for (; r < i.path.length;) {
                            let n = i.path[r];
                            (r === i.path.length - 1
                                ? ((e[n] = e[n] || { _errors: [] }), e[n]._errors.push(t(i)))
                                : (e[n] = e[n] || { _errors: [] }),
                                (e = e[n]),
                                r++);
                        }
                    }
            };
        return (r(this), n);
    }
    static assert(e) {
        if (!(e instanceof u)) throw Error(`Not a ZodError: ${e}`);
    }
    toString() {
        return this.message;
    }
    get message() {
        return JSON.stringify(this.issues, to.jsonStringifyReplacer, 2);
    }
    get isEmpty() {
        return 0 === this.issues.length;
    }
    flatten(e = (e) => e.message) {
        let t = {},
            n = [];
        for (let r of this.issues)
            r.path.length > 0 ? ((t[r.path[0]] = t[r.path[0]] || []), t[r.path[0]].push(e(r))) : n.push(e(r));
        return { formErrors: n, fieldErrors: t };
    }
    get formErrors() {
        return this.flatten();
    }
}
u.create = (e) => new u(e);
let s = (e, t) => {
        let n;
        switch (e.code) {
            case o.invalid_type:
                n = e.received === i.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
                break;
            case o.invalid_literal:
                n = `Invalid literal value, expected ${JSON.stringify(e.expected, to.jsonStringifyReplacer)}`;
                break;
            case o.unrecognized_keys:
                n = `Unrecognized key(s) in object: ${to.joinValues(e.keys, ", ")}`;
                break;
            case o.invalid_union:
                n = "Invalid input";
                break;
            case o.invalid_union_discriminator:
                n = `Invalid discriminator value. Expected ${to.joinValues(e.options)}`;
                break;
            case o.invalid_enum_value:
                n = `Invalid enum value. Expected ${to.joinValues(e.options)}, received '${e.received}'`;
                break;
            case o.invalid_arguments:
                n = "Invalid function arguments";
                break;
            case o.invalid_return_type:
                n = "Invalid function return type";
                break;
            case o.invalid_date:
                n = "Invalid date";
                break;
            case o.invalid_string:
                "object" == typeof e.validation
                    ? "includes" in e.validation
                        ? ((n = `Invalid input: must include "${e.validation.includes}"`),
                          "number" == typeof e.validation.position &&
                              (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
                        : "startsWith" in e.validation
                          ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
                          : "endsWith" in e.validation
                            ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
                            : to.assertNever(e.validation)
                    : (n = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid");
                break;
            case o.too_small:
                n =
                    "array" === e.type
                        ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)`
                        : "string" === e.type
                          ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)`
                          : "number" === e.type
                            ? `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}`
                            : "date" === e.type
                              ? `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}`
                              : "Invalid input";
                break;
            case o.too_big:
                n =
                    "array" === e.type
                        ? `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)`
                        : "string" === e.type
                          ? `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)`
                          : "number" === e.type
                            ? `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}`
                            : "bigint" === e.type
                              ? `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}`
                              : "date" === e.type
                                ? `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}`
                                : "Invalid input";
                break;
            case o.custom:
                n = "Invalid input";
                break;
            case o.invalid_intersection_types:
                n = "Intersection results could not be merged";
                break;
            case o.not_multiple_of:
                n = `Number must be a multiple of ${e.multipleOf}`;
                break;
            case o.not_finite:
                n = "Number must be finite";
                break;
            default:
                ((n = t.defaultError), to.assertNever(e));
        }
        return { message: n };
    },
    l = s;
function c() {
    return l;
}
let f = (e) => {
    let { data: t, path: n, errorMaps: r, issueData: i } = e,
        a = [...n, ...(i.path || [])],
        o = { ...i, path: a };
    if (void 0 !== i.message) return { ...i, path: a, message: i.message };
    let u = "";
    for (let e of r
        .filter((e) => !!e)
        .slice()
        .reverse())
        u = e(o, { data: t, defaultError: u }).message;
    return { ...i, path: a, message: u };
};
function d(e, t) {
    let n = c(),
        r = f({
            issueData: t,
            data: e.data,
            path: e.path,
            errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, n, n === s ? void 0 : s].filter((e) => !!e),
        });
    e.common.issues.push(r);
}
class h {
    constructor() {
        this.value = "valid";
    }
    dirty() {
        "valid" === this.value && (this.value = "dirty");
    }
    abort() {
        "aborted" !== this.value && (this.value = "aborted");
    }
    static mergeArray(e, t) {
        let n = [];
        for (let r of t) {
            if ("aborted" === r.status) return p;
            ("dirty" === r.status && e.dirty(), n.push(r.value));
        }
        return { status: e.value, value: n };
    }
    static async mergeObjectAsync(e, t) {
        let n = [];
        for (let e of t) {
            let t = await e.key,
                r = await e.value;
            n.push({ key: t, value: r });
        }
        return h.mergeObjectSync(e, n);
    }
    static mergeObjectSync(e, t) {
        let n = {};
        for (let r of t) {
            let { key: t, value: i } = r;
            if ("aborted" === t.status || "aborted" === i.status) return p;
            ("dirty" === t.status && e.dirty(),
                "dirty" === i.status && e.dirty(),
                "__proto__" !== t.value && (void 0 !== i.value || r.alwaysSet) && (n[t.value] = i.value));
        }
        return { status: e.value, value: n };
    }
}
let p = Object.freeze({ status: "aborted" }),
    m = (e) => ({ status: "dirty", value: e }),
    y = (e) => ({ status: "valid", value: e }),
    v = (e) => "aborted" === e.status,
    g = (e) => "dirty" === e.status,
    b = (e) => "valid" === e.status,
    _ = (e) => "u" > typeof Promise && e instanceof Promise;
function w(e, t, n, r) {
    if ("a" === n && !r) throw TypeError("Private accessor was defined without a getter");
    if ("function" == typeof t ? e !== t || !r : !t.has(e))
        throw TypeError("Cannot read private member from an object whose class did not declare it");
    return "m" === n ? r : "a" === n ? r.call(e) : r ? r.value : t.get(e);
}
function k(e, t, n, r, i) {
    if ("m" === r) throw TypeError("Private method is not writable");
    if ("a" === r && !i) throw TypeError("Private accessor was defined without a setter");
    if ("function" == typeof t ? e !== t || !i : !t.has(e))
        throw TypeError("Cannot write private member to an object whose class did not declare it");
    return ("a" === r ? i.call(e, n) : i ? (i.value = n) : t.set(e, n), n);
}
("function" == typeof SuppressedError && SuppressedError,
    ((ti = ts || (ts = {})).errToObj = (e) => ("string" == typeof e ? { message: e } : e || {})),
    (ti.toString = (e) => ("string" == typeof e ? e : null == e ? void 0 : e.message)));
class x {
    constructor(e, t, n, r) {
        ((this._cachedPath = []), (this.parent = e), (this.data = t), (this._path = n), (this._key = r));
    }
    get path() {
        return (
            this._cachedPath.length ||
                (this._key instanceof Array
                    ? this._cachedPath.push(...this._path, ...this._key)
                    : this._cachedPath.push(...this._path, this._key)),
            this._cachedPath
        );
    }
}
let S = (e, t) => {
    if (b(t)) return { success: !0, data: t.value };
    if (!e.common.issues.length) throw Error("Validation failed but no issues detected.");
    return {
        success: !1,
        get error() {
            if (this._error) return this._error;
            let t = new u(e.common.issues);
            return ((this._error = t), this._error);
        },
    };
};
function O(e) {
    if (!e) return {};
    let { errorMap: t, invalid_type_error: n, required_error: r, description: i } = e;
    if (t && (n || r))
        throw Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
    return t
        ? { errorMap: t, description: i }
        : {
              errorMap: (t, i) => {
                  var a, o;
                  let { message: u } = e;
                  return "invalid_enum_value" === t.code
                      ? { message: null != u ? u : i.defaultError }
                      : void 0 === i.data
                        ? { message: null != (a = null != u ? u : r) ? a : i.defaultError }
                        : "invalid_type" !== t.code
                          ? { message: i.defaultError }
                          : { message: null != (o = null != u ? u : n) ? o : i.defaultError };
              },
              description: i,
          };
}
class E {
    get description() {
        return this._def.description;
    }
    _getType(e) {
        return a(e.data);
    }
    _getOrReturnCtx(e, t) {
        return (
            t || {
                common: e.parent.common,
                data: e.data,
                parsedType: a(e.data),
                schemaErrorMap: this._def.errorMap,
                path: e.path,
                parent: e.parent,
            }
        );
    }
    _processInputParams(e) {
        return {
            status: new h(),
            ctx: {
                common: e.parent.common,
                data: e.data,
                parsedType: a(e.data),
                schemaErrorMap: this._def.errorMap,
                path: e.path,
                parent: e.parent,
            },
        };
    }
    _parseSync(e) {
        let t = this._parse(e);
        if (_(t)) throw Error("Synchronous parse encountered promise.");
        return t;
    }
    _parseAsync(e) {
        return Promise.resolve(this._parse(e));
    }
    parse(e, t) {
        let n = this.safeParse(e, t);
        if (n.success) return n.data;
        throw n.error;
    }
    safeParse(e, t) {
        var n;
        let r = {
                common: {
                    issues: [],
                    async: null != (n = null == t ? void 0 : t.async) && n,
                    contextualErrorMap: null == t ? void 0 : t.errorMap,
                },
                path: (null == t ? void 0 : t.path) || [],
                schemaErrorMap: this._def.errorMap,
                parent: null,
                data: e,
                parsedType: a(e),
            },
            i = this._parseSync({ data: e, path: r.path, parent: r });
        return S(r, i);
    }
    "~validate"(e) {
        var t, n;
        let r = {
            common: { issues: [], async: !!this["~standard"].async },
            path: [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: a(e),
        };
        if (!this["~standard"].async)
            try {
                let t = this._parseSync({ data: e, path: [], parent: r });
                return b(t) ? { value: t.value } : { issues: r.common.issues };
            } catch (e) {
                ((null == (n = null == (t = null == e ? void 0 : e.message) ? void 0 : t.toLowerCase())
                    ? void 0
                    : n.includes("encountered")) && (this["~standard"].async = !0),
                    (r.common = { issues: [], async: !0 }));
            }
        return this._parseAsync({ data: e, path: [], parent: r }).then((e) =>
            b(e) ? { value: e.value } : { issues: r.common.issues },
        );
    }
    async parseAsync(e, t) {
        let n = await this.safeParseAsync(e, t);
        if (n.success) return n.data;
        throw n.error;
    }
    async safeParseAsync(e, t) {
        let n = {
                common: { issues: [], contextualErrorMap: null == t ? void 0 : t.errorMap, async: !0 },
                path: (null == t ? void 0 : t.path) || [],
                schemaErrorMap: this._def.errorMap,
                parent: null,
                data: e,
                parsedType: a(e),
            },
            r = this._parse({ data: e, path: n.path, parent: n });
        return S(n, await (_(r) ? r : Promise.resolve(r)));
    }
    refine(e, t) {
        return this._refinement((n, r) => {
            let i = e(n),
                a = () =>
                    r.addIssue({
                        code: o.custom,
                        ...("string" == typeof t || void 0 === t ? { message: t } : "function" == typeof t ? t(n) : t),
                    });
            return "u" > typeof Promise && i instanceof Promise ? i.then((e) => !!e || (a(), !1)) : !!i || (a(), !1);
        });
    }
    refinement(e, t) {
        return this._refinement((n, r) => !!e(n) || (r.addIssue("function" == typeof t ? t(n, r) : t), !1));
    }
    _refinement(e) {
        return new e_({ schema: this, typeName: tf.ZodEffects, effect: { type: "refinement", refinement: e } });
    }
    superRefine(e) {
        return this._refinement(e);
    }
    constructor(e) {
        ((this.spa = this.safeParseAsync),
            (this._def = e),
            (this.parse = this.parse.bind(this)),
            (this.safeParse = this.safeParse.bind(this)),
            (this.parseAsync = this.parseAsync.bind(this)),
            (this.safeParseAsync = this.safeParseAsync.bind(this)),
            (this.spa = this.spa.bind(this)),
            (this.refine = this.refine.bind(this)),
            (this.refinement = this.refinement.bind(this)),
            (this.superRefine = this.superRefine.bind(this)),
            (this.optional = this.optional.bind(this)),
            (this.nullable = this.nullable.bind(this)),
            (this.nullish = this.nullish.bind(this)),
            (this.array = this.array.bind(this)),
            (this.promise = this.promise.bind(this)),
            (this.or = this.or.bind(this)),
            (this.and = this.and.bind(this)),
            (this.transform = this.transform.bind(this)),
            (this.brand = this.brand.bind(this)),
            (this.default = this.default.bind(this)),
            (this.catch = this.catch.bind(this)),
            (this.describe = this.describe.bind(this)),
            (this.pipe = this.pipe.bind(this)),
            (this.readonly = this.readonly.bind(this)),
            (this.isNullable = this.isNullable.bind(this)),
            (this.isOptional = this.isOptional.bind(this)),
            (this["~standard"] = { version: 1, vendor: "zod", validate: (e) => this["~validate"](e) }));
    }
    optional() {
        return ew.create(this, this._def);
    }
    nullable() {
        return ek.create(this, this._def);
    }
    nullish() {
        return this.nullable().optional();
    }
    array() {
        return er.create(this);
    }
    promise() {
        return eb.create(this, this._def);
    }
    or(e) {
        return ea.create([this, e], this._def);
    }
    and(e) {
        return es.create(this, e, this._def);
    }
    transform(e) {
        return new e_({
            ...O(this._def),
            schema: this,
            typeName: tf.ZodEffects,
            effect: { type: "transform", transform: e },
        });
    }
    default(e) {
        return new ex({
            ...O(this._def),
            innerType: this,
            defaultValue: "function" == typeof e ? e : () => e,
            typeName: tf.ZodDefault,
        });
    }
    brand() {
        return new eT({ typeName: tf.ZodBranded, type: this, ...O(this._def) });
    }
    catch(e) {
        return new eS({
            ...O(this._def),
            innerType: this,
            catchValue: "function" == typeof e ? e : () => e,
            typeName: tf.ZodCatch,
        });
    }
    describe(e) {
        return new this.constructor({ ...this._def, description: e });
    }
    pipe(e) {
        return eA.create(this, e);
    }
    readonly() {
        return eP.create(this);
    }
    isOptional() {
        return this.safeParse(void 0).success;
    }
    isNullable() {
        return this.safeParse(null).success;
    }
}
let T = /^c[^\s-]{8,}$/i,
    A = /^[0-9a-z]+$/,
    P = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
    C = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
    R = /^[a-z0-9_-]{21}$/i,
    j = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
    D =
        /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
    M = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
    z =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    N =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
    L =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
    I =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
    U = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
    F = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
    Y =
        "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
    $ = RegExp(`^${Y}$`);
function Z(e) {
    let t = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
    return (e.precision ? (t = `${t}\\.\\d{${e.precision}}`) : null == e.precision && (t = `${t}(\\.\\d+)?`), t);
}
function W(e) {
    let t = `${Y}T${Z(e)}`,
        n = [];
    return (
        n.push(e.local ? "Z?" : "Z"),
        e.offset && n.push("([+-]\\d{2}:?\\d{2})"),
        (t = `${t}(${n.join("|")})`),
        RegExp(`^${t}$`)
    );
}
class B extends E {
    _parse(e) {
        var t, n, a, u;
        let s;
        if ((this._def.coerce && (e.data = String(e.data)), this._getType(e) !== i.string)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.string, received: t.parsedType }), p);
        }
        let l = new h();
        for (let i of this._def.checks)
            if ("min" === i.kind)
                e.data.length < i.value &&
                    (d((s = this._getOrReturnCtx(e, s)), {
                        code: o.too_small,
                        minimum: i.value,
                        type: "string",
                        inclusive: !0,
                        exact: !1,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("max" === i.kind)
                e.data.length > i.value &&
                    (d((s = this._getOrReturnCtx(e, s)), {
                        code: o.too_big,
                        maximum: i.value,
                        type: "string",
                        inclusive: !0,
                        exact: !1,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("length" === i.kind) {
                let t = e.data.length > i.value,
                    n = e.data.length < i.value;
                (t || n) &&
                    ((s = this._getOrReturnCtx(e, s)),
                    t
                        ? d(s, {
                              code: o.too_big,
                              maximum: i.value,
                              type: "string",
                              inclusive: !0,
                              exact: !0,
                              message: i.message,
                          })
                        : n &&
                          d(s, {
                              code: o.too_small,
                              minimum: i.value,
                              type: "string",
                              inclusive: !0,
                              exact: !0,
                              message: i.message,
                          }),
                    l.dirty());
            } else if ("email" === i.kind)
                M.test(e.data) ||
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "email",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("emoji" === i.kind)
                (r || (r = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")),
                    r.test(e.data) ||
                        (d((s = this._getOrReturnCtx(e, s)), {
                            validation: "emoji",
                            code: o.invalid_string,
                            message: i.message,
                        }),
                        l.dirty()));
            else if ("uuid" === i.kind)
                C.test(e.data) ||
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "uuid",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("nanoid" === i.kind)
                R.test(e.data) ||
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "nanoid",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("cuid" === i.kind)
                T.test(e.data) ||
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "cuid",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("cuid2" === i.kind)
                A.test(e.data) ||
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "cuid2",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("ulid" === i.kind)
                P.test(e.data) ||
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "ulid",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                    l.dirty());
            else if ("url" === i.kind)
                try {
                    new URL(e.data);
                } catch (t) {
                    (d((s = this._getOrReturnCtx(e, s)), {
                        validation: "url",
                        code: o.invalid_string,
                        message: i.message,
                    }),
                        l.dirty());
                }
            else
                "regex" === i.kind
                    ? ((i.regex.lastIndex = 0),
                      i.regex.test(e.data) ||
                          (d((s = this._getOrReturnCtx(e, s)), {
                              validation: "regex",
                              code: o.invalid_string,
                              message: i.message,
                          }),
                          l.dirty()))
                    : "trim" === i.kind
                      ? (e.data = e.data.trim())
                      : "includes" === i.kind
                        ? e.data.includes(i.value, i.position) ||
                          (d((s = this._getOrReturnCtx(e, s)), {
                              code: o.invalid_string,
                              validation: { includes: i.value, position: i.position },
                              message: i.message,
                          }),
                          l.dirty())
                        : "toLowerCase" === i.kind
                          ? (e.data = e.data.toLowerCase())
                          : "toUpperCase" === i.kind
                            ? (e.data = e.data.toUpperCase())
                            : "startsWith" === i.kind
                              ? e.data.startsWith(i.value) ||
                                (d((s = this._getOrReturnCtx(e, s)), {
                                    code: o.invalid_string,
                                    validation: { startsWith: i.value },
                                    message: i.message,
                                }),
                                l.dirty())
                              : "endsWith" === i.kind
                                ? e.data.endsWith(i.value) ||
                                  (d((s = this._getOrReturnCtx(e, s)), {
                                      code: o.invalid_string,
                                      validation: { endsWith: i.value },
                                      message: i.message,
                                  }),
                                  l.dirty())
                                : "datetime" === i.kind
                                  ? W(i).test(e.data) ||
                                    (d((s = this._getOrReturnCtx(e, s)), {
                                        code: o.invalid_string,
                                        validation: "datetime",
                                        message: i.message,
                                    }),
                                    l.dirty())
                                  : "date" === i.kind
                                    ? $.test(e.data) ||
                                      (d((s = this._getOrReturnCtx(e, s)), {
                                          code: o.invalid_string,
                                          validation: "date",
                                          message: i.message,
                                      }),
                                      l.dirty())
                                    : "time" === i.kind
                                      ? RegExp(`^${Z(i)}$`).test(e.data) ||
                                        (d((s = this._getOrReturnCtx(e, s)), {
                                            code: o.invalid_string,
                                            validation: "time",
                                            message: i.message,
                                        }),
                                        l.dirty())
                                      : "duration" === i.kind
                                        ? D.test(e.data) ||
                                          (d((s = this._getOrReturnCtx(e, s)), {
                                              validation: "duration",
                                              code: o.invalid_string,
                                              message: i.message,
                                          }),
                                          l.dirty())
                                        : "ip" === i.kind
                                          ? ((t = e.data),
                                            !(
                                                (("v4" === (n = i.version) || !n) && z.test(t)) ||
                                                (("v6" === n || !n) && L.test(t))
                                            ) &&
                                                1 &&
                                                (d((s = this._getOrReturnCtx(e, s)), {
                                                    validation: "ip",
                                                    code: o.invalid_string,
                                                    message: i.message,
                                                }),
                                                l.dirty()))
                                          : "jwt" === i.kind
                                            ? !(function (e, t) {
                                                  if (!j.test(e)) return !1;
                                                  try {
                                                      let [n] = e.split("."),
                                                          r = n
                                                              .replace(/-/g, "+")
                                                              .replace(/_/g, "/")
                                                              .padEnd(n.length + ((4 - (n.length % 4)) % 4), "="),
                                                          i = JSON.parse(atob(r));
                                                      if (
                                                          "object" != typeof i ||
                                                          null === i ||
                                                          !i.typ ||
                                                          !i.alg ||
                                                          (t && i.alg !== t)
                                                      )
                                                          return !1;
                                                      return !0;
                                                  } catch (e) {
                                                      return !1;
                                                  }
                                              })(e.data, i.alg) &&
                                              (d((s = this._getOrReturnCtx(e, s)), {
                                                  validation: "jwt",
                                                  code: o.invalid_string,
                                                  message: i.message,
                                              }),
                                              l.dirty())
                                            : "cidr" === i.kind
                                              ? ((a = e.data),
                                                !(
                                                    (("v4" === (u = i.version) || !u) && N.test(a)) ||
                                                    (("v6" === u || !u) && I.test(a))
                                                ) &&
                                                    1 &&
                                                    (d((s = this._getOrReturnCtx(e, s)), {
                                                        validation: "cidr",
                                                        code: o.invalid_string,
                                                        message: i.message,
                                                    }),
                                                    l.dirty()))
                                              : "base64" === i.kind
                                                ? U.test(e.data) ||
                                                  (d((s = this._getOrReturnCtx(e, s)), {
                                                      validation: "base64",
                                                      code: o.invalid_string,
                                                      message: i.message,
                                                  }),
                                                  l.dirty())
                                                : "base64url" === i.kind
                                                  ? F.test(e.data) ||
                                                    (d((s = this._getOrReturnCtx(e, s)), {
                                                        validation: "base64url",
                                                        code: o.invalid_string,
                                                        message: i.message,
                                                    }),
                                                    l.dirty())
                                                  : to.assertNever(i);
        return { status: l.value, value: e.data };
    }
    _regex(e, t, n) {
        return this.refinement((t) => e.test(t), { validation: t, code: o.invalid_string, ...ts.errToObj(n) });
    }
    _addCheck(e) {
        return new B({ ...this._def, checks: [...this._def.checks, e] });
    }
    email(e) {
        return this._addCheck({ kind: "email", ...ts.errToObj(e) });
    }
    url(e) {
        return this._addCheck({ kind: "url", ...ts.errToObj(e) });
    }
    emoji(e) {
        return this._addCheck({ kind: "emoji", ...ts.errToObj(e) });
    }
    uuid(e) {
        return this._addCheck({ kind: "uuid", ...ts.errToObj(e) });
    }
    nanoid(e) {
        return this._addCheck({ kind: "nanoid", ...ts.errToObj(e) });
    }
    cuid(e) {
        return this._addCheck({ kind: "cuid", ...ts.errToObj(e) });
    }
    cuid2(e) {
        return this._addCheck({ kind: "cuid2", ...ts.errToObj(e) });
    }
    ulid(e) {
        return this._addCheck({ kind: "ulid", ...ts.errToObj(e) });
    }
    base64(e) {
        return this._addCheck({ kind: "base64", ...ts.errToObj(e) });
    }
    base64url(e) {
        return this._addCheck({ kind: "base64url", ...ts.errToObj(e) });
    }
    jwt(e) {
        return this._addCheck({ kind: "jwt", ...ts.errToObj(e) });
    }
    ip(e) {
        return this._addCheck({ kind: "ip", ...ts.errToObj(e) });
    }
    cidr(e) {
        return this._addCheck({ kind: "cidr", ...ts.errToObj(e) });
    }
    datetime(e) {
        var t, n;
        return "string" == typeof e
            ? this._addCheck({ kind: "datetime", precision: null, offset: !1, local: !1, message: e })
            : this._addCheck({
                  kind: "datetime",
                  precision: void 0 === (null == e ? void 0 : e.precision) ? null : null == e ? void 0 : e.precision,
                  offset: null != (t = null == e ? void 0 : e.offset) && t,
                  local: null != (n = null == e ? void 0 : e.local) && n,
                  ...ts.errToObj(null == e ? void 0 : e.message),
              });
    }
    date(e) {
        return this._addCheck({ kind: "date", message: e });
    }
    time(e) {
        return "string" == typeof e
            ? this._addCheck({ kind: "time", precision: null, message: e })
            : this._addCheck({
                  kind: "time",
                  precision: void 0 === (null == e ? void 0 : e.precision) ? null : null == e ? void 0 : e.precision,
                  ...ts.errToObj(null == e ? void 0 : e.message),
              });
    }
    duration(e) {
        return this._addCheck({ kind: "duration", ...ts.errToObj(e) });
    }
    regex(e, t) {
        return this._addCheck({ kind: "regex", regex: e, ...ts.errToObj(t) });
    }
    includes(e, t) {
        return this._addCheck({
            kind: "includes",
            value: e,
            position: null == t ? void 0 : t.position,
            ...ts.errToObj(null == t ? void 0 : t.message),
        });
    }
    startsWith(e, t) {
        return this._addCheck({ kind: "startsWith", value: e, ...ts.errToObj(t) });
    }
    endsWith(e, t) {
        return this._addCheck({ kind: "endsWith", value: e, ...ts.errToObj(t) });
    }
    min(e, t) {
        return this._addCheck({ kind: "min", value: e, ...ts.errToObj(t) });
    }
    max(e, t) {
        return this._addCheck({ kind: "max", value: e, ...ts.errToObj(t) });
    }
    length(e, t) {
        return this._addCheck({ kind: "length", value: e, ...ts.errToObj(t) });
    }
    nonempty(e) {
        return this.min(1, ts.errToObj(e));
    }
    trim() {
        return new B({ ...this._def, checks: [...this._def.checks, { kind: "trim" }] });
    }
    toLowerCase() {
        return new B({ ...this._def, checks: [...this._def.checks, { kind: "toLowerCase" }] });
    }
    toUpperCase() {
        return new B({ ...this._def, checks: [...this._def.checks, { kind: "toUpperCase" }] });
    }
    get isDatetime() {
        return !!this._def.checks.find((e) => "datetime" === e.kind);
    }
    get isDate() {
        return !!this._def.checks.find((e) => "date" === e.kind);
    }
    get isTime() {
        return !!this._def.checks.find((e) => "time" === e.kind);
    }
    get isDuration() {
        return !!this._def.checks.find((e) => "duration" === e.kind);
    }
    get isEmail() {
        return !!this._def.checks.find((e) => "email" === e.kind);
    }
    get isURL() {
        return !!this._def.checks.find((e) => "url" === e.kind);
    }
    get isEmoji() {
        return !!this._def.checks.find((e) => "emoji" === e.kind);
    }
    get isUUID() {
        return !!this._def.checks.find((e) => "uuid" === e.kind);
    }
    get isNANOID() {
        return !!this._def.checks.find((e) => "nanoid" === e.kind);
    }
    get isCUID() {
        return !!this._def.checks.find((e) => "cuid" === e.kind);
    }
    get isCUID2() {
        return !!this._def.checks.find((e) => "cuid2" === e.kind);
    }
    get isULID() {
        return !!this._def.checks.find((e) => "ulid" === e.kind);
    }
    get isIP() {
        return !!this._def.checks.find((e) => "ip" === e.kind);
    }
    get isCIDR() {
        return !!this._def.checks.find((e) => "cidr" === e.kind);
    }
    get isBase64() {
        return !!this._def.checks.find((e) => "base64" === e.kind);
    }
    get isBase64url() {
        return !!this._def.checks.find((e) => "base64url" === e.kind);
    }
    get minLength() {
        let e = null;
        for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e;
    }
    get maxLength() {
        let e = null;
        for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e;
    }
}
B.create = (e) => {
    var t;
    return new B({
        checks: [],
        typeName: tf.ZodString,
        coerce: null != (t = null == e ? void 0 : e.coerce) && t,
        ...O(e),
    });
};
class H extends E {
    constructor() {
        (super(...arguments), (this.min = this.gte), (this.max = this.lte), (this.step = this.multipleOf));
    }
    _parse(e) {
        let t;
        if ((this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== i.number)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.number, received: t.parsedType }), p);
        }
        let n = new h();
        for (let r of this._def.checks)
            "int" === r.kind
                ? to.isInteger(e.data) ||
                  (d((t = this._getOrReturnCtx(e, t)), {
                      code: o.invalid_type,
                      expected: "integer",
                      received: "float",
                      message: r.message,
                  }),
                  n.dirty())
                : "min" === r.kind
                  ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
                    (d((t = this._getOrReturnCtx(e, t)), {
                        code: o.too_small,
                        minimum: r.value,
                        type: "number",
                        inclusive: r.inclusive,
                        exact: !1,
                        message: r.message,
                    }),
                    n.dirty())
                  : "max" === r.kind
                    ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
                      (d((t = this._getOrReturnCtx(e, t)), {
                          code: o.too_big,
                          maximum: r.value,
                          type: "number",
                          inclusive: r.inclusive,
                          exact: !1,
                          message: r.message,
                      }),
                      n.dirty())
                    : "multipleOf" === r.kind
                      ? 0 !==
                            (function (e, t) {
                                let n = (e.toString().split(".")[1] || "").length,
                                    r = (t.toString().split(".")[1] || "").length,
                                    i = n > r ? n : r;
                                return (
                                    (parseInt(e.toFixed(i).replace(".", "")) %
                                        parseInt(t.toFixed(i).replace(".", ""))) /
                                    Math.pow(10, i)
                                );
                            })(e.data, r.value) &&
                        (d((t = this._getOrReturnCtx(e, t)), {
                            code: o.not_multiple_of,
                            multipleOf: r.value,
                            message: r.message,
                        }),
                        n.dirty())
                      : "finite" === r.kind
                        ? Number.isFinite(e.data) ||
                          (d((t = this._getOrReturnCtx(e, t)), { code: o.not_finite, message: r.message }), n.dirty())
                        : to.assertNever(r);
        return { status: n.value, value: e.data };
    }
    gte(e, t) {
        return this.setLimit("min", e, !0, ts.toString(t));
    }
    gt(e, t) {
        return this.setLimit("min", e, !1, ts.toString(t));
    }
    lte(e, t) {
        return this.setLimit("max", e, !0, ts.toString(t));
    }
    lt(e, t) {
        return this.setLimit("max", e, !1, ts.toString(t));
    }
    setLimit(e, t, n, r) {
        return new H({
            ...this._def,
            checks: [...this._def.checks, { kind: e, value: t, inclusive: n, message: ts.toString(r) }],
        });
    }
    _addCheck(e) {
        return new H({ ...this._def, checks: [...this._def.checks, e] });
    }
    int(e) {
        return this._addCheck({ kind: "int", message: ts.toString(e) });
    }
    positive(e) {
        return this._addCheck({ kind: "min", value: 0, inclusive: !1, message: ts.toString(e) });
    }
    negative(e) {
        return this._addCheck({ kind: "max", value: 0, inclusive: !1, message: ts.toString(e) });
    }
    nonpositive(e) {
        return this._addCheck({ kind: "max", value: 0, inclusive: !0, message: ts.toString(e) });
    }
    nonnegative(e) {
        return this._addCheck({ kind: "min", value: 0, inclusive: !0, message: ts.toString(e) });
    }
    multipleOf(e, t) {
        return this._addCheck({ kind: "multipleOf", value: e, message: ts.toString(t) });
    }
    finite(e) {
        return this._addCheck({ kind: "finite", message: ts.toString(e) });
    }
    safe(e) {
        return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: ts.toString(e),
        })._addCheck({ kind: "max", inclusive: !0, value: Number.MAX_SAFE_INTEGER, message: ts.toString(e) });
    }
    get minValue() {
        let e = null;
        for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e;
    }
    get maxValue() {
        let e = null;
        for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e;
    }
    get isInt() {
        return !!this._def.checks.find((e) => "int" === e.kind || ("multipleOf" === e.kind && to.isInteger(e.value)));
    }
    get isFinite() {
        let e = null,
            t = null;
        for (let n of this._def.checks)
            if ("finite" === n.kind || "int" === n.kind || "multipleOf" === n.kind) return !0;
            else
                "min" === n.kind
                    ? (null === t || n.value > t) && (t = n.value)
                    : "max" === n.kind && (null === e || n.value < e) && (e = n.value);
        return Number.isFinite(t) && Number.isFinite(e);
    }
}
H.create = (e) => new H({ checks: [], typeName: tf.ZodNumber, coerce: (null == e ? void 0 : e.coerce) || !1, ...O(e) });
class q extends E {
    constructor() {
        (super(...arguments), (this.min = this.gte), (this.max = this.lte));
    }
    _parse(e) {
        let t;
        if (this._def.coerce)
            try {
                e.data = BigInt(e.data);
            } catch (t) {
                return this._getInvalidInput(e);
            }
        if (this._getType(e) !== i.bigint) return this._getInvalidInput(e);
        let n = new h();
        for (let r of this._def.checks)
            "min" === r.kind
                ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
                  (d((t = this._getOrReturnCtx(e, t)), {
                      code: o.too_small,
                      type: "bigint",
                      minimum: r.value,
                      inclusive: r.inclusive,
                      message: r.message,
                  }),
                  n.dirty())
                : "max" === r.kind
                  ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
                    (d((t = this._getOrReturnCtx(e, t)), {
                        code: o.too_big,
                        type: "bigint",
                        maximum: r.value,
                        inclusive: r.inclusive,
                        message: r.message,
                    }),
                    n.dirty())
                  : "multipleOf" === r.kind
                    ? e.data % r.value !== BigInt(0) &&
                      (d((t = this._getOrReturnCtx(e, t)), {
                          code: o.not_multiple_of,
                          multipleOf: r.value,
                          message: r.message,
                      }),
                      n.dirty())
                    : to.assertNever(r);
        return { status: n.value, value: e.data };
    }
    _getInvalidInput(e) {
        let t = this._getOrReturnCtx(e);
        return (d(t, { code: o.invalid_type, expected: i.bigint, received: t.parsedType }), p);
    }
    gte(e, t) {
        return this.setLimit("min", e, !0, ts.toString(t));
    }
    gt(e, t) {
        return this.setLimit("min", e, !1, ts.toString(t));
    }
    lte(e, t) {
        return this.setLimit("max", e, !0, ts.toString(t));
    }
    lt(e, t) {
        return this.setLimit("max", e, !1, ts.toString(t));
    }
    setLimit(e, t, n, r) {
        return new q({
            ...this._def,
            checks: [...this._def.checks, { kind: e, value: t, inclusive: n, message: ts.toString(r) }],
        });
    }
    _addCheck(e) {
        return new q({ ...this._def, checks: [...this._def.checks, e] });
    }
    positive(e) {
        return this._addCheck({ kind: "min", value: BigInt(0), inclusive: !1, message: ts.toString(e) });
    }
    negative(e) {
        return this._addCheck({ kind: "max", value: BigInt(0), inclusive: !1, message: ts.toString(e) });
    }
    nonpositive(e) {
        return this._addCheck({ kind: "max", value: BigInt(0), inclusive: !0, message: ts.toString(e) });
    }
    nonnegative(e) {
        return this._addCheck({ kind: "min", value: BigInt(0), inclusive: !0, message: ts.toString(e) });
    }
    multipleOf(e, t) {
        return this._addCheck({ kind: "multipleOf", value: e, message: ts.toString(t) });
    }
    get minValue() {
        let e = null;
        for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return e;
    }
    get maxValue() {
        let e = null;
        for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return e;
    }
}
q.create = (e) => {
    var t;
    return new q({
        checks: [],
        typeName: tf.ZodBigInt,
        coerce: null != (t = null == e ? void 0 : e.coerce) && t,
        ...O(e),
    });
};
class V extends E {
    _parse(e) {
        if ((this._def.coerce && (e.data = !!e.data), this._getType(e) !== i.boolean)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.boolean, received: t.parsedType }), p);
        }
        return y(e.data);
    }
}
V.create = (e) => new V({ typeName: tf.ZodBoolean, coerce: (null == e ? void 0 : e.coerce) || !1, ...O(e) });
class G extends E {
    _parse(e) {
        let t;
        if ((this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== i.date)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.date, received: t.parsedType }), p);
        }
        if (isNaN(e.data.getTime())) return (d(this._getOrReturnCtx(e), { code: o.invalid_date }), p);
        let n = new h();
        for (let r of this._def.checks)
            "min" === r.kind
                ? e.data.getTime() < r.value &&
                  (d((t = this._getOrReturnCtx(e, t)), {
                      code: o.too_small,
                      message: r.message,
                      inclusive: !0,
                      exact: !1,
                      minimum: r.value,
                      type: "date",
                  }),
                  n.dirty())
                : "max" === r.kind
                  ? e.data.getTime() > r.value &&
                    (d((t = this._getOrReturnCtx(e, t)), {
                        code: o.too_big,
                        message: r.message,
                        inclusive: !0,
                        exact: !1,
                        maximum: r.value,
                        type: "date",
                    }),
                    n.dirty())
                  : to.assertNever(r);
        return { status: n.value, value: new Date(e.data.getTime()) };
    }
    _addCheck(e) {
        return new G({ ...this._def, checks: [...this._def.checks, e] });
    }
    min(e, t) {
        return this._addCheck({ kind: "min", value: e.getTime(), message: ts.toString(t) });
    }
    max(e, t) {
        return this._addCheck({ kind: "max", value: e.getTime(), message: ts.toString(t) });
    }
    get minDate() {
        let e = null;
        for (let t of this._def.checks) "min" === t.kind && (null === e || t.value > e) && (e = t.value);
        return null != e ? new Date(e) : null;
    }
    get maxDate() {
        let e = null;
        for (let t of this._def.checks) "max" === t.kind && (null === e || t.value < e) && (e = t.value);
        return null != e ? new Date(e) : null;
    }
}
G.create = (e) => new G({ checks: [], coerce: (null == e ? void 0 : e.coerce) || !1, typeName: tf.ZodDate, ...O(e) });
class X extends E {
    _parse(e) {
        if (this._getType(e) !== i.symbol) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.symbol, received: t.parsedType }), p);
        }
        return y(e.data);
    }
}
X.create = (e) => new X({ typeName: tf.ZodSymbol, ...O(e) });
class K extends E {
    _parse(e) {
        if (this._getType(e) !== i.undefined) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.undefined, received: t.parsedType }), p);
        }
        return y(e.data);
    }
}
K.create = (e) => new K({ typeName: tf.ZodUndefined, ...O(e) });
class Q extends E {
    _parse(e) {
        if (this._getType(e) !== i.null) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.null, received: t.parsedType }), p);
        }
        return y(e.data);
    }
}
Q.create = (e) => new Q({ typeName: tf.ZodNull, ...O(e) });
class J extends E {
    constructor() {
        (super(...arguments), (this._any = !0));
    }
    _parse(e) {
        return y(e.data);
    }
}
J.create = (e) => new J({ typeName: tf.ZodAny, ...O(e) });
class ee extends E {
    constructor() {
        (super(...arguments), (this._unknown = !0));
    }
    _parse(e) {
        return y(e.data);
    }
}
ee.create = (e) => new ee({ typeName: tf.ZodUnknown, ...O(e) });
class et extends E {
    _parse(e) {
        let t = this._getOrReturnCtx(e);
        return (d(t, { code: o.invalid_type, expected: i.never, received: t.parsedType }), p);
    }
}
et.create = (e) => new et({ typeName: tf.ZodNever, ...O(e) });
class en extends E {
    _parse(e) {
        if (this._getType(e) !== i.undefined) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.void, received: t.parsedType }), p);
        }
        return y(e.data);
    }
}
en.create = (e) => new en({ typeName: tf.ZodVoid, ...O(e) });
class er extends E {
    _parse(e) {
        let { ctx: t, status: n } = this._processInputParams(e),
            r = this._def;
        if (t.parsedType !== i.array)
            return (d(t, { code: o.invalid_type, expected: i.array, received: t.parsedType }), p);
        if (null !== r.exactLength) {
            let e = t.data.length > r.exactLength.value,
                i = t.data.length < r.exactLength.value;
            (e || i) &&
                (d(t, {
                    code: e ? o.too_big : o.too_small,
                    minimum: i ? r.exactLength.value : void 0,
                    maximum: e ? r.exactLength.value : void 0,
                    type: "array",
                    inclusive: !0,
                    exact: !0,
                    message: r.exactLength.message,
                }),
                n.dirty());
        }
        if (
            (null !== r.minLength &&
                t.data.length < r.minLength.value &&
                (d(t, {
                    code: o.too_small,
                    minimum: r.minLength.value,
                    type: "array",
                    inclusive: !0,
                    exact: !1,
                    message: r.minLength.message,
                }),
                n.dirty()),
            null !== r.maxLength &&
                t.data.length > r.maxLength.value &&
                (d(t, {
                    code: o.too_big,
                    maximum: r.maxLength.value,
                    type: "array",
                    inclusive: !0,
                    exact: !1,
                    message: r.maxLength.message,
                }),
                n.dirty()),
            t.common.async)
        )
            return Promise.all([...t.data].map((e, n) => r.type._parseAsync(new x(t, e, t.path, n)))).then((e) =>
                h.mergeArray(n, e),
            );
        let a = [...t.data].map((e, n) => r.type._parseSync(new x(t, e, t.path, n)));
        return h.mergeArray(n, a);
    }
    get element() {
        return this._def.type;
    }
    min(e, t) {
        return new er({ ...this._def, minLength: { value: e, message: ts.toString(t) } });
    }
    max(e, t) {
        return new er({ ...this._def, maxLength: { value: e, message: ts.toString(t) } });
    }
    length(e, t) {
        return new er({ ...this._def, exactLength: { value: e, message: ts.toString(t) } });
    }
    nonempty(e) {
        return this.min(1, e);
    }
}
er.create = (e, t) =>
    new er({ type: e, minLength: null, maxLength: null, exactLength: null, typeName: tf.ZodArray, ...O(t) });
class ei extends E {
    constructor() {
        (super(...arguments), (this._cached = null), (this.nonstrict = this.passthrough), (this.augment = this.extend));
    }
    _getCached() {
        if (null !== this._cached) return this._cached;
        let e = this._def.shape(),
            t = to.objectKeys(e);
        return (this._cached = { shape: e, keys: t });
    }
    _parse(e) {
        if (this._getType(e) !== i.object) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.object, received: t.parsedType }), p);
        }
        let { status: t, ctx: n } = this._processInputParams(e),
            { shape: r, keys: a } = this._getCached(),
            u = [];
        if (!(this._def.catchall instanceof et && "strip" === this._def.unknownKeys))
            for (let e in n.data) a.includes(e) || u.push(e);
        let s = [];
        for (let e of a) {
            let t = r[e],
                i = n.data[e];
            s.push({
                key: { status: "valid", value: e },
                value: t._parse(new x(n, i, n.path, e)),
                alwaysSet: e in n.data,
            });
        }
        if (this._def.catchall instanceof et) {
            let e = this._def.unknownKeys;
            if ("passthrough" === e)
                for (let e of u)
                    s.push({ key: { status: "valid", value: e }, value: { status: "valid", value: n.data[e] } });
            else if ("strict" === e) u.length > 0 && (d(n, { code: o.unrecognized_keys, keys: u }), t.dirty());
            else if ("strip" === e);
            else throw Error("Internal ZodObject error: invalid unknownKeys value.");
        } else {
            let e = this._def.catchall;
            for (let t of u) {
                let r = n.data[t];
                s.push({
                    key: { status: "valid", value: t },
                    value: e._parse(new x(n, r, n.path, t)),
                    alwaysSet: t in n.data,
                });
            }
        }
        return n.common.async
            ? Promise.resolve()
                  .then(async () => {
                      let e = [];
                      for (let t of s) {
                          let n = await t.key,
                              r = await t.value;
                          e.push({ key: n, value: r, alwaysSet: t.alwaysSet });
                      }
                      return e;
                  })
                  .then((e) => h.mergeObjectSync(t, e))
            : h.mergeObjectSync(t, s);
    }
    get shape() {
        return this._def.shape();
    }
    strict(e) {
        return (
            ts.errToObj,
            new ei({
                ...this._def,
                unknownKeys: "strict",
                ...(void 0 !== e
                    ? {
                          errorMap: (t, n) => {
                              var r, i, a, o;
                              let u =
                                  null !=
                                  (a = null == (i = (r = this._def).errorMap) ? void 0 : i.call(r, t, n).message)
                                      ? a
                                      : n.defaultError;
                              return "unrecognized_keys" === t.code
                                  ? { message: null != (o = ts.errToObj(e).message) ? o : u }
                                  : { message: u };
                          },
                      }
                    : {}),
            })
        );
    }
    strip() {
        return new ei({ ...this._def, unknownKeys: "strip" });
    }
    passthrough() {
        return new ei({ ...this._def, unknownKeys: "passthrough" });
    }
    extend(e) {
        return new ei({ ...this._def, shape: () => ({ ...this._def.shape(), ...e }) });
    }
    merge(e) {
        return new ei({
            unknownKeys: e._def.unknownKeys,
            catchall: e._def.catchall,
            shape: () => ({ ...this._def.shape(), ...e._def.shape() }),
            typeName: tf.ZodObject,
        });
    }
    setKey(e, t) {
        return this.augment({ [e]: t });
    }
    catchall(e) {
        return new ei({ ...this._def, catchall: e });
    }
    pick(e) {
        let t = {};
        return (
            to.objectKeys(e).forEach((n) => {
                e[n] && this.shape[n] && (t[n] = this.shape[n]);
            }),
            new ei({ ...this._def, shape: () => t })
        );
    }
    omit(e) {
        let t = {};
        return (
            to.objectKeys(this.shape).forEach((n) => {
                e[n] || (t[n] = this.shape[n]);
            }),
            new ei({ ...this._def, shape: () => t })
        );
    }
    deepPartial() {
        return (function e(t) {
            if (t instanceof ei) {
                let n = {};
                for (let r in t.shape) {
                    let i = t.shape[r];
                    n[r] = ew.create(e(i));
                }
                return new ei({ ...t._def, shape: () => n });
            }
            if (t instanceof er) return new er({ ...t._def, type: e(t.element) });
            if (t instanceof ew) return ew.create(e(t.unwrap()));
            if (t instanceof ek) return ek.create(e(t.unwrap()));
            if (t instanceof el) return el.create(t.items.map((t) => e(t)));
            else return t;
        })(this);
    }
    partial(e) {
        let t = {};
        return (
            to.objectKeys(this.shape).forEach((n) => {
                let r = this.shape[n];
                e && !e[n] ? (t[n] = r) : (t[n] = r.optional());
            }),
            new ei({ ...this._def, shape: () => t })
        );
    }
    required(e) {
        let t = {};
        return (
            to.objectKeys(this.shape).forEach((n) => {
                if (e && !e[n]) t[n] = this.shape[n];
                else {
                    let e = this.shape[n];
                    for (; e instanceof ew;) e = e._def.innerType;
                    t[n] = e;
                }
            }),
            new ei({ ...this._def, shape: () => t })
        );
    }
    keyof() {
        return ey(to.objectKeys(this.shape));
    }
}
((ei.create = (e, t) =>
    new ei({ shape: () => e, unknownKeys: "strip", catchall: et.create(), typeName: tf.ZodObject, ...O(t) })),
    (ei.strictCreate = (e, t) =>
        new ei({ shape: () => e, unknownKeys: "strict", catchall: et.create(), typeName: tf.ZodObject, ...O(t) })),
    (ei.lazycreate = (e, t) =>
        new ei({ shape: e, unknownKeys: "strip", catchall: et.create(), typeName: tf.ZodObject, ...O(t) })));
class ea extends E {
    _parse(e) {
        let { ctx: t } = this._processInputParams(e),
            n = this._def.options;
        if (t.common.async)
            return Promise.all(
                n.map(async (e) => {
                    let n = { ...t, common: { ...t.common, issues: [] }, parent: null };
                    return { result: await e._parseAsync({ data: t.data, path: t.path, parent: n }), ctx: n };
                }),
            ).then(function (e) {
                for (let t of e) if ("valid" === t.result.status) return t.result;
                for (let n of e)
                    if ("dirty" === n.result.status) return (t.common.issues.push(...n.ctx.common.issues), n.result);
                let n = e.map((e) => new u(e.ctx.common.issues));
                return (d(t, { code: o.invalid_union, unionErrors: n }), p);
            });
        {
            let e,
                r = [];
            for (let i of n) {
                let n = { ...t, common: { ...t.common, issues: [] }, parent: null },
                    a = i._parseSync({ data: t.data, path: t.path, parent: n });
                if ("valid" === a.status) return a;
                ("dirty" !== a.status || e || (e = { result: a, ctx: n }),
                    n.common.issues.length && r.push(n.common.issues));
            }
            if (e) return (t.common.issues.push(...e.ctx.common.issues), e.result);
            let i = r.map((e) => new u(e));
            return (d(t, { code: o.invalid_union, unionErrors: i }), p);
        }
    }
    get options() {
        return this._def.options;
    }
}
ea.create = (e, t) => new ea({ options: e, typeName: tf.ZodUnion, ...O(t) });
let eo = (e) => {
    if (e instanceof ep) return eo(e.schema);
    if (e instanceof e_) return eo(e.innerType());
    if (e instanceof em) return [e.value];
    if (e instanceof ev) return e.options;
    if (e instanceof eg) return to.objectValues(e.enum);
    else if (e instanceof ex) return eo(e._def.innerType);
    else if (e instanceof K) return [void 0];
    else if (e instanceof Q) return [null];
    else if (e instanceof ew) return [void 0, ...eo(e.unwrap())];
    else if (e instanceof ek) return [null, ...eo(e.unwrap())];
    else if (e instanceof eT) return eo(e.unwrap());
    else if (e instanceof eP) return eo(e.unwrap());
    else if (e instanceof eS) return eo(e._def.innerType);
    else return [];
};
class eu extends E {
    _parse(e) {
        let { ctx: t } = this._processInputParams(e);
        if (t.parsedType !== i.object)
            return (d(t, { code: o.invalid_type, expected: i.object, received: t.parsedType }), p);
        let n = this.discriminator,
            r = t.data[n],
            a = this.optionsMap.get(r);
        return a
            ? t.common.async
                ? a._parseAsync({ data: t.data, path: t.path, parent: t })
                : a._parseSync({ data: t.data, path: t.path, parent: t })
            : (d(t, { code: o.invalid_union_discriminator, options: Array.from(this.optionsMap.keys()), path: [n] }),
              p);
    }
    get discriminator() {
        return this._def.discriminator;
    }
    get options() {
        return this._def.options;
    }
    get optionsMap() {
        return this._def.optionsMap;
    }
    static create(e, t, n) {
        let r = new Map();
        for (let n of t) {
            let t = eo(n.shape[e]);
            if (!t.length)
                throw Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
            for (let i of t) {
                if (r.has(i)) throw Error(`Discriminator property ${String(e)} has duplicate value ${String(i)}`);
                r.set(i, n);
            }
        }
        return new eu({ typeName: tf.ZodDiscriminatedUnion, discriminator: e, options: t, optionsMap: r, ...O(n) });
    }
}
class es extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e),
            r = (e, r) => {
                if (v(e) || v(r)) return p;
                let u = (function e(t, n) {
                    let r = a(t),
                        o = a(n);
                    if (t === n) return { valid: !0, data: t };
                    if (r === i.object && o === i.object) {
                        let r = to.objectKeys(n),
                            i = to.objectKeys(t).filter((e) => -1 !== r.indexOf(e)),
                            a = { ...t, ...n };
                        for (let r of i) {
                            let i = e(t[r], n[r]);
                            if (!i.valid) return { valid: !1 };
                            a[r] = i.data;
                        }
                        return { valid: !0, data: a };
                    }
                    if (r === i.array && o === i.array) {
                        if (t.length !== n.length) return { valid: !1 };
                        let r = [];
                        for (let i = 0; i < t.length; i++) {
                            let a = e(t[i], n[i]);
                            if (!a.valid) return { valid: !1 };
                            r.push(a.data);
                        }
                        return { valid: !0, data: r };
                    }
                    if (r === i.date && o === i.date && +t == +n) return { valid: !0, data: t };
                    return { valid: !1 };
                })(e.value, r.value);
                return u.valid
                    ? ((g(e) || g(r)) && t.dirty(), { status: t.value, value: u.data })
                    : (d(n, { code: o.invalid_intersection_types }), p);
            };
        return n.common.async
            ? Promise.all([
                  this._def.left._parseAsync({ data: n.data, path: n.path, parent: n }),
                  this._def.right._parseAsync({ data: n.data, path: n.path, parent: n }),
              ]).then(([e, t]) => r(e, t))
            : r(
                  this._def.left._parseSync({ data: n.data, path: n.path, parent: n }),
                  this._def.right._parseSync({ data: n.data, path: n.path, parent: n }),
              );
    }
}
es.create = (e, t, n) => new es({ left: e, right: t, typeName: tf.ZodIntersection, ...O(n) });
class el extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.parsedType !== i.array)
            return (d(n, { code: o.invalid_type, expected: i.array, received: n.parsedType }), p);
        if (n.data.length < this._def.items.length)
            return (
                d(n, { code: o.too_small, minimum: this._def.items.length, inclusive: !0, exact: !1, type: "array" }), p
            );
        !this._def.rest &&
            n.data.length > this._def.items.length &&
            (d(n, { code: o.too_big, maximum: this._def.items.length, inclusive: !0, exact: !1, type: "array" }),
            t.dirty());
        let r = [...n.data]
            .map((e, t) => {
                let r = this._def.items[t] || this._def.rest;
                return r ? r._parse(new x(n, e, n.path, t)) : null;
            })
            .filter((e) => !!e);
        return n.common.async ? Promise.all(r).then((e) => h.mergeArray(t, e)) : h.mergeArray(t, r);
    }
    get items() {
        return this._def.items;
    }
    rest(e) {
        return new el({ ...this._def, rest: e });
    }
}
el.create = (e, t) => {
    if (!Array.isArray(e)) throw Error("You must pass an array of schemas to z.tuple([ ... ])");
    return new el({ items: e, typeName: tf.ZodTuple, rest: null, ...O(t) });
};
class ec extends E {
    get keySchema() {
        return this._def.keyType;
    }
    get valueSchema() {
        return this._def.valueType;
    }
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.parsedType !== i.object)
            return (d(n, { code: o.invalid_type, expected: i.object, received: n.parsedType }), p);
        let r = [],
            a = this._def.keyType,
            u = this._def.valueType;
        for (let e in n.data)
            r.push({
                key: a._parse(new x(n, e, n.path, e)),
                value: u._parse(new x(n, n.data[e], n.path, e)),
                alwaysSet: e in n.data,
            });
        return n.common.async ? h.mergeObjectAsync(t, r) : h.mergeObjectSync(t, r);
    }
    get element() {
        return this._def.valueType;
    }
    static create(e, t, n) {
        return new ec(
            t instanceof E
                ? { keyType: e, valueType: t, typeName: tf.ZodRecord, ...O(n) }
                : { keyType: B.create(), valueType: e, typeName: tf.ZodRecord, ...O(t) },
        );
    }
}
class ef extends E {
    get keySchema() {
        return this._def.keyType;
    }
    get valueSchema() {
        return this._def.valueType;
    }
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.parsedType !== i.map) return (d(n, { code: o.invalid_type, expected: i.map, received: n.parsedType }), p);
        let r = this._def.keyType,
            a = this._def.valueType,
            u = [...n.data.entries()].map(([e, t], i) => ({
                key: r._parse(new x(n, e, n.path, [i, "key"])),
                value: a._parse(new x(n, t, n.path, [i, "value"])),
            }));
        if (n.common.async) {
            let e = new Map();
            return Promise.resolve().then(async () => {
                for (let n of u) {
                    let r = await n.key,
                        i = await n.value;
                    if ("aborted" === r.status || "aborted" === i.status) return p;
                    (("dirty" === r.status || "dirty" === i.status) && t.dirty(), e.set(r.value, i.value));
                }
                return { status: t.value, value: e };
            });
        }
        {
            let e = new Map();
            for (let n of u) {
                let r = n.key,
                    i = n.value;
                if ("aborted" === r.status || "aborted" === i.status) return p;
                (("dirty" === r.status || "dirty" === i.status) && t.dirty(), e.set(r.value, i.value));
            }
            return { status: t.value, value: e };
        }
    }
}
ef.create = (e, t, n) => new ef({ valueType: t, keyType: e, typeName: tf.ZodMap, ...O(n) });
class ed extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.parsedType !== i.set) return (d(n, { code: o.invalid_type, expected: i.set, received: n.parsedType }), p);
        let r = this._def;
        (null !== r.minSize &&
            n.data.size < r.minSize.value &&
            (d(n, {
                code: o.too_small,
                minimum: r.minSize.value,
                type: "set",
                inclusive: !0,
                exact: !1,
                message: r.minSize.message,
            }),
            t.dirty()),
            null !== r.maxSize &&
                n.data.size > r.maxSize.value &&
                (d(n, {
                    code: o.too_big,
                    maximum: r.maxSize.value,
                    type: "set",
                    inclusive: !0,
                    exact: !1,
                    message: r.maxSize.message,
                }),
                t.dirty()));
        let a = this._def.valueType;
        function u(e) {
            let n = new Set();
            for (let r of e) {
                if ("aborted" === r.status) return p;
                ("dirty" === r.status && t.dirty(), n.add(r.value));
            }
            return { status: t.value, value: n };
        }
        let s = [...n.data.values()].map((e, t) => a._parse(new x(n, e, n.path, t)));
        return n.common.async ? Promise.all(s).then((e) => u(e)) : u(s);
    }
    min(e, t) {
        return new ed({ ...this._def, minSize: { value: e, message: ts.toString(t) } });
    }
    max(e, t) {
        return new ed({ ...this._def, maxSize: { value: e, message: ts.toString(t) } });
    }
    size(e, t) {
        return this.min(e, t).max(e, t);
    }
    nonempty(e) {
        return this.min(1, e);
    }
}
ed.create = (e, t) => new ed({ valueType: e, minSize: null, maxSize: null, typeName: tf.ZodSet, ...O(t) });
class eh extends E {
    constructor() {
        (super(...arguments), (this.validate = this.implement));
    }
    _parse(e) {
        let { ctx: t } = this._processInputParams(e);
        if (t.parsedType !== i.function)
            return (d(t, { code: o.invalid_type, expected: i.function, received: t.parsedType }), p);
        function n(e, n) {
            return f({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, c(), s].filter((e) => !!e),
                issueData: { code: o.invalid_arguments, argumentsError: n },
            });
        }
        function r(e, n) {
            return f({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, c(), s].filter((e) => !!e),
                issueData: { code: o.invalid_return_type, returnTypeError: n },
            });
        }
        let a = { errorMap: t.common.contextualErrorMap },
            l = t.data;
        if (this._def.returns instanceof eb) {
            let e = this;
            return y(async function (...t) {
                let i = new u([]),
                    o = await e._def.args.parseAsync(t, a).catch((e) => {
                        throw (i.addIssue(n(t, e)), i);
                    }),
                    s = await Reflect.apply(l, this, o);
                return await e._def.returns._def.type.parseAsync(s, a).catch((e) => {
                    throw (i.addIssue(r(s, e)), i);
                });
            });
        }
        {
            let e = this;
            return y(function (...t) {
                let i = e._def.args.safeParse(t, a);
                if (!i.success) throw new u([n(t, i.error)]);
                let o = Reflect.apply(l, this, i.data),
                    s = e._def.returns.safeParse(o, a);
                if (!s.success) throw new u([r(o, s.error)]);
                return s.data;
            });
        }
    }
    parameters() {
        return this._def.args;
    }
    returnType() {
        return this._def.returns;
    }
    args(...e) {
        return new eh({ ...this._def, args: el.create(e).rest(ee.create()) });
    }
    returns(e) {
        return new eh({ ...this._def, returns: e });
    }
    implement(e) {
        return this.parse(e);
    }
    strictImplement(e) {
        return this.parse(e);
    }
    static create(e, t, n) {
        return new eh({
            args: e || el.create([]).rest(ee.create()),
            returns: t || ee.create(),
            typeName: tf.ZodFunction,
            ...O(n),
        });
    }
}
class ep extends E {
    get schema() {
        return this._def.getter();
    }
    _parse(e) {
        let { ctx: t } = this._processInputParams(e);
        return this._def.getter()._parse({ data: t.data, path: t.path, parent: t });
    }
}
ep.create = (e, t) => new ep({ getter: e, typeName: tf.ZodLazy, ...O(t) });
class em extends E {
    _parse(e) {
        if (e.data !== this._def.value) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { received: t.data, code: o.invalid_literal, expected: this._def.value }), p);
        }
        return { status: "valid", value: e.data };
    }
    get value() {
        return this._def.value;
    }
}
function ey(e, t) {
    return new ev({ values: e, typeName: tf.ZodEnum, ...O(t) });
}
em.create = (e, t) => new em({ value: e, typeName: tf.ZodLiteral, ...O(t) });
class ev extends E {
    constructor() {
        (super(...arguments), tl.set(this, void 0));
    }
    _parse(e) {
        if ("string" != typeof e.data) {
            let t = this._getOrReturnCtx(e),
                n = this._def.values;
            return (d(t, { expected: to.joinValues(n), received: t.parsedType, code: o.invalid_type }), p);
        }
        if ((w(this, tl, "f") || k(this, tl, new Set(this._def.values), "f"), !w(this, tl, "f").has(e.data))) {
            let t = this._getOrReturnCtx(e),
                n = this._def.values;
            return (d(t, { received: t.data, code: o.invalid_enum_value, options: n }), p);
        }
        return y(e.data);
    }
    get options() {
        return this._def.values;
    }
    get enum() {
        let e = {};
        for (let t of this._def.values) e[t] = t;
        return e;
    }
    get Values() {
        let e = {};
        for (let t of this._def.values) e[t] = t;
        return e;
    }
    get Enum() {
        let e = {};
        for (let t of this._def.values) e[t] = t;
        return e;
    }
    extract(e, t = this._def) {
        return ev.create(e, { ...this._def, ...t });
    }
    exclude(e, t = this._def) {
        return ev.create(
            this.options.filter((t) => !e.includes(t)),
            { ...this._def, ...t },
        );
    }
}
((tl = new WeakMap()), (ev.create = ey));
class eg extends E {
    constructor() {
        (super(...arguments), tc.set(this, void 0));
    }
    _parse(e) {
        let t = to.getValidEnumValues(this._def.values),
            n = this._getOrReturnCtx(e);
        if (n.parsedType !== i.string && n.parsedType !== i.number) {
            let e = to.objectValues(t);
            return (d(n, { expected: to.joinValues(e), received: n.parsedType, code: o.invalid_type }), p);
        }
        if (
            (w(this, tc, "f") || k(this, tc, new Set(to.getValidEnumValues(this._def.values)), "f"),
            !w(this, tc, "f").has(e.data))
        ) {
            let e = to.objectValues(t);
            return (d(n, { received: n.data, code: o.invalid_enum_value, options: e }), p);
        }
        return y(e.data);
    }
    get enum() {
        return this._def.values;
    }
}
((tc = new WeakMap()), (eg.create = (e, t) => new eg({ values: e, typeName: tf.ZodNativeEnum, ...O(t) })));
class eb extends E {
    unwrap() {
        return this._def.type;
    }
    _parse(e) {
        let { ctx: t } = this._processInputParams(e);
        return t.parsedType !== i.promise && !1 === t.common.async
            ? (d(t, { code: o.invalid_type, expected: i.promise, received: t.parsedType }), p)
            : y(
                  (t.parsedType === i.promise ? t.data : Promise.resolve(t.data)).then((e) =>
                      this._def.type.parseAsync(e, { path: t.path, errorMap: t.common.contextualErrorMap }),
                  ),
              );
    }
}
eb.create = (e, t) => new eb({ type: e, typeName: tf.ZodPromise, ...O(t) });
class e_ extends E {
    innerType() {
        return this._def.schema;
    }
    sourceType() {
        return this._def.schema._def.typeName === tf.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
    }
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e),
            r = this._def.effect || null,
            i = {
                addIssue: (e) => {
                    (d(n, e), e.fatal ? t.abort() : t.dirty());
                },
                get path() {
                    return n.path;
                },
            };
        if (((i.addIssue = i.addIssue.bind(i)), "preprocess" === r.type)) {
            let e = r.transform(n.data, i);
            if (n.common.async)
                return Promise.resolve(e).then(async (e) => {
                    if ("aborted" === t.value) return p;
                    let r = await this._def.schema._parseAsync({ data: e, path: n.path, parent: n });
                    return "aborted" === r.status ? p : "dirty" === r.status || "dirty" === t.value ? m(r.value) : r;
                });
            {
                if ("aborted" === t.value) return p;
                let r = this._def.schema._parseSync({ data: e, path: n.path, parent: n });
                return "aborted" === r.status ? p : "dirty" === r.status || "dirty" === t.value ? m(r.value) : r;
            }
        }
        if ("refinement" === r.type) {
            let e = (e) => {
                let t = r.refinement(e, i);
                if (n.common.async) return Promise.resolve(t);
                if (t instanceof Promise)
                    throw Error(
                        "Async refinement encountered during synchronous parse operation. Use .parseAsync instead.",
                    );
                return e;
            };
            if (!1 !== n.common.async)
                return this._def.schema
                    ._parseAsync({ data: n.data, path: n.path, parent: n })
                    .then((n) =>
                        "aborted" === n.status
                            ? p
                            : ("dirty" === n.status && t.dirty(),
                              e(n.value).then(() => ({ status: t.value, value: n.value }))),
                    );
            {
                let r = this._def.schema._parseSync({ data: n.data, path: n.path, parent: n });
                return "aborted" === r.status
                    ? p
                    : ("dirty" === r.status && t.dirty(), e(r.value), { status: t.value, value: r.value });
            }
        }
        if ("transform" === r.type)
            if (!1 !== n.common.async)
                return this._def.schema
                    ._parseAsync({ data: n.data, path: n.path, parent: n })
                    .then((e) =>
                        b(e)
                            ? Promise.resolve(r.transform(e.value, i)).then((e) => ({ status: t.value, value: e }))
                            : e,
                    );
            else {
                let e = this._def.schema._parseSync({ data: n.data, path: n.path, parent: n });
                if (!b(e)) return e;
                let a = r.transform(e.value, i);
                if (a instanceof Promise)
                    throw Error(
                        "Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.",
                    );
                return { status: t.value, value: a };
            }
        to.assertNever(r);
    }
}
((e_.create = (e, t, n) => new e_({ schema: e, typeName: tf.ZodEffects, effect: t, ...O(n) })),
    (e_.createWithPreprocess = (e, t, n) =>
        new e_({ schema: t, effect: { type: "preprocess", transform: e }, typeName: tf.ZodEffects, ...O(n) })));
class ew extends E {
    _parse(e) {
        return this._getType(e) === i.undefined ? y(void 0) : this._def.innerType._parse(e);
    }
    unwrap() {
        return this._def.innerType;
    }
}
ew.create = (e, t) => new ew({ innerType: e, typeName: tf.ZodOptional, ...O(t) });
class ek extends E {
    _parse(e) {
        return this._getType(e) === i.null ? y(null) : this._def.innerType._parse(e);
    }
    unwrap() {
        return this._def.innerType;
    }
}
ek.create = (e, t) => new ek({ innerType: e, typeName: tf.ZodNullable, ...O(t) });
class ex extends E {
    _parse(e) {
        let { ctx: t } = this._processInputParams(e),
            n = t.data;
        return (
            t.parsedType === i.undefined && (n = this._def.defaultValue()),
            this._def.innerType._parse({ data: n, path: t.path, parent: t })
        );
    }
    removeDefault() {
        return this._def.innerType;
    }
}
ex.create = (e, t) =>
    new ex({
        innerType: e,
        typeName: tf.ZodDefault,
        defaultValue: "function" == typeof t.default ? t.default : () => t.default,
        ...O(t),
    });
class eS extends E {
    _parse(e) {
        let { ctx: t } = this._processInputParams(e),
            n = { ...t, common: { ...t.common, issues: [] } },
            r = this._def.innerType._parse({ data: n.data, path: n.path, parent: { ...n } });
        return _(r)
            ? r.then((e) => ({
                  status: "valid",
                  value:
                      "valid" === e.status
                          ? e.value
                          : this._def.catchValue({
                                get error() {
                                    return new u(n.common.issues);
                                },
                                input: n.data,
                            }),
              }))
            : {
                  status: "valid",
                  value:
                      "valid" === r.status
                          ? r.value
                          : this._def.catchValue({
                                get error() {
                                    return new u(n.common.issues);
                                },
                                input: n.data,
                            }),
              };
    }
    removeCatch() {
        return this._def.innerType;
    }
}
eS.create = (e, t) =>
    new eS({
        innerType: e,
        typeName: tf.ZodCatch,
        catchValue: "function" == typeof t.catch ? t.catch : () => t.catch,
        ...O(t),
    });
class eO extends E {
    _parse(e) {
        if (this._getType(e) !== i.nan) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: o.invalid_type, expected: i.nan, received: t.parsedType }), p);
        }
        return { status: "valid", value: e.data };
    }
}
eO.create = (e) => new eO({ typeName: tf.ZodNaN, ...O(e) });
let eE = Symbol("zod_brand");
class eT extends E {
    _parse(e) {
        let { ctx: t } = this._processInputParams(e),
            n = t.data;
        return this._def.type._parse({ data: n, path: t.path, parent: t });
    }
    unwrap() {
        return this._def.type;
    }
}
class eA extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.common.async)
            return (async () => {
                let e = await this._def.in._parseAsync({ data: n.data, path: n.path, parent: n });
                return "aborted" === e.status
                    ? p
                    : "dirty" === e.status
                      ? (t.dirty(), m(e.value))
                      : this._def.out._parseAsync({ data: e.value, path: n.path, parent: n });
            })();
        {
            let e = this._def.in._parseSync({ data: n.data, path: n.path, parent: n });
            return "aborted" === e.status
                ? p
                : "dirty" === e.status
                  ? (t.dirty(), { status: "dirty", value: e.value })
                  : this._def.out._parseSync({ data: e.value, path: n.path, parent: n });
        }
    }
    static create(e, t) {
        return new eA({ in: e, out: t, typeName: tf.ZodPipeline });
    }
}
class eP extends E {
    _parse(e) {
        let t = this._def.innerType._parse(e),
            n = (e) => (b(e) && (e.value = Object.freeze(e.value)), e);
        return _(t) ? t.then((e) => n(e)) : n(t);
    }
    unwrap() {
        return this._def.innerType;
    }
}
function eC(e, t) {
    let n = "function" == typeof e ? e(t) : "string" == typeof e ? { message: e } : e;
    return "string" == typeof n ? { message: n } : n;
}
function eR(e, t = {}, n) {
    return e
        ? J.create().superRefine((r, i) => {
              var a, o;
              let u = e(r);
              if (u instanceof Promise)
                  return u.then((e) => {
                      var a, o;
                      if (!e) {
                          let e = eC(t, r),
                              u = null == (o = null != (a = e.fatal) ? a : n) || o;
                          i.addIssue({ code: "custom", ...e, fatal: u });
                      }
                  });
              if (!u) {
                  let e = eC(t, r),
                      u = null == (o = null != (a = e.fatal) ? a : n) || o;
                  i.addIssue({ code: "custom", ...e, fatal: u });
              }
          })
        : J.create();
}
eP.create = (e, t) => new eP({ innerType: e, typeName: tf.ZodReadonly, ...O(t) });
let ej = { object: ei.lazycreate };
(((ta = tf || (tf = {})).ZodString = "ZodString"),
    (ta.ZodNumber = "ZodNumber"),
    (ta.ZodNaN = "ZodNaN"),
    (ta.ZodBigInt = "ZodBigInt"),
    (ta.ZodBoolean = "ZodBoolean"),
    (ta.ZodDate = "ZodDate"),
    (ta.ZodSymbol = "ZodSymbol"),
    (ta.ZodUndefined = "ZodUndefined"),
    (ta.ZodNull = "ZodNull"),
    (ta.ZodAny = "ZodAny"),
    (ta.ZodUnknown = "ZodUnknown"),
    (ta.ZodNever = "ZodNever"),
    (ta.ZodVoid = "ZodVoid"),
    (ta.ZodArray = "ZodArray"),
    (ta.ZodObject = "ZodObject"),
    (ta.ZodUnion = "ZodUnion"),
    (ta.ZodDiscriminatedUnion = "ZodDiscriminatedUnion"),
    (ta.ZodIntersection = "ZodIntersection"),
    (ta.ZodTuple = "ZodTuple"),
    (ta.ZodRecord = "ZodRecord"),
    (ta.ZodMap = "ZodMap"),
    (ta.ZodSet = "ZodSet"),
    (ta.ZodFunction = "ZodFunction"),
    (ta.ZodLazy = "ZodLazy"),
    (ta.ZodLiteral = "ZodLiteral"),
    (ta.ZodEnum = "ZodEnum"),
    (ta.ZodEffects = "ZodEffects"),
    (ta.ZodNativeEnum = "ZodNativeEnum"),
    (ta.ZodOptional = "ZodOptional"),
    (ta.ZodNullable = "ZodNullable"),
    (ta.ZodDefault = "ZodDefault"),
    (ta.ZodCatch = "ZodCatch"),
    (ta.ZodPromise = "ZodPromise"),
    (ta.ZodBranded = "ZodBranded"),
    (ta.ZodPipeline = "ZodPipeline"),
    (ta.ZodReadonly = "ZodReadonly"));
let eD = B.create,
    eM = H.create,
    ez = eO.create,
    eN = q.create,
    eL = V.create,
    eI = G.create,
    eU = X.create,
    eF = K.create,
    eY = Q.create,
    e$ = J.create,
    eZ = ee.create,
    eW = et.create,
    eB = en.create,
    eH = er.create,
    eq = ei.create,
    eV = ei.strictCreate,
    eG = ea.create,
    eX = eu.create,
    eK = es.create,
    eQ = el.create,
    eJ = ec.create,
    e0 = ef.create,
    e1 = ed.create,
    e2 = eh.create,
    e3 = ep.create,
    e5 = em.create,
    e4 = ev.create,
    e6 = eg.create,
    e8 = eb.create,
    e9 = e_.create,
    e7 = ew.create,
    te = ek.create,
    tt = e_.createWithPreprocess,
    tn = eA.create;
var tr,
    ti,
    ta,
    to,
    tu,
    ts,
    tl,
    tc,
    tf,
    td = Object.freeze({
        __proto__: null,
        defaultErrorMap: s,
        setErrorMap: function (e) {
            l = e;
        },
        getErrorMap: c,
        makeIssue: f,
        EMPTY_PATH: [],
        addIssueToContext: d,
        ParseStatus: h,
        INVALID: p,
        DIRTY: m,
        OK: y,
        isAborted: v,
        isDirty: g,
        isValid: b,
        isAsync: _,
        get util() {
            return to;
        },
        get objectUtil() {
            return tu;
        },
        ZodParsedType: i,
        getParsedType: a,
        ZodType: E,
        datetimeRegex: W,
        ZodString: B,
        ZodNumber: H,
        ZodBigInt: q,
        ZodBoolean: V,
        ZodDate: G,
        ZodSymbol: X,
        ZodUndefined: K,
        ZodNull: Q,
        ZodAny: J,
        ZodUnknown: ee,
        ZodNever: et,
        ZodVoid: en,
        ZodArray: er,
        ZodObject: ei,
        ZodUnion: ea,
        ZodDiscriminatedUnion: eu,
        ZodIntersection: es,
        ZodTuple: el,
        ZodRecord: ec,
        ZodMap: ef,
        ZodSet: ed,
        ZodFunction: eh,
        ZodLazy: ep,
        ZodLiteral: em,
        ZodEnum: ev,
        ZodNativeEnum: eg,
        ZodPromise: eb,
        ZodEffects: e_,
        ZodTransformer: e_,
        ZodOptional: ew,
        ZodNullable: ek,
        ZodDefault: ex,
        ZodCatch: eS,
        ZodNaN: eO,
        BRAND: eE,
        ZodBranded: eT,
        ZodPipeline: eA,
        ZodReadonly: eP,
        custom: eR,
        Schema: E,
        ZodSchema: E,
        late: ej,
        get ZodFirstPartyTypeKind() {
            return tf;
        },
        coerce: {
            string: (e) => B.create({ ...e, coerce: !0 }),
            number: (e) => H.create({ ...e, coerce: !0 }),
            boolean: (e) => V.create({ ...e, coerce: !0 }),
            bigint: (e) => q.create({ ...e, coerce: !0 }),
            date: (e) => G.create({ ...e, coerce: !0 }),
        },
        any: e$,
        array: eH,
        bigint: eN,
        boolean: eL,
        date: eI,
        discriminatedUnion: eX,
        effect: e9,
        enum: e4,
        function: e2,
        instanceof: (e, t = { message: `Input not instance of ${e.name}` }) => eR((t) => t instanceof e, t),
        intersection: eK,
        lazy: e3,
        literal: e5,
        map: e0,
        nan: ez,
        nativeEnum: e6,
        never: eW,
        null: eY,
        nullable: te,
        number: eM,
        object: eq,
        oboolean: () => eL().optional(),
        onumber: () => eM().optional(),
        optional: e7,
        ostring: () => eD().optional(),
        pipeline: tn,
        preprocess: tt,
        promise: e8,
        record: eJ,
        set: e1,
        strictObject: eV,
        string: eD,
        symbol: eU,
        transformer: e9,
        tuple: eQ,
        undefined: eF,
        union: eG,
        unknown: eZ,
        void: eB,
        NEVER: p,
        ZodIssueCode: o,
        quotelessJson: (e) => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: u,
    });
n.d(t, {}, { z: td });
