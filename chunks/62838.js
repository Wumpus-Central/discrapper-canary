let r;
(((tr = ti || (ti = {})).assertEqual = (e) => e),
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
let a = ti.arrayToEnum([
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
    o = (e) => {
        switch (typeof e) {
            case "undefined":
                return a.undefined;
            case "string":
                return a.string;
            case "number":
                return isNaN(e) ? a.nan : a.number;
            case "boolean":
                return a.boolean;
            case "function":
                return a.function;
            case "bigint":
                return a.bigint;
            case "symbol":
                return a.symbol;
            case "object":
                if (Array.isArray(e)) return a.array;
                if (null === e) return a.null;
                if (e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch) return a.promise;
                if ("u" > typeof Map && e instanceof Map) return a.map;
                if ("u" > typeof Set && e instanceof Set) return a.set;
                if ("u" > typeof Date && e instanceof Date) return a.date;
                return a.object;
            default:
                return a.unknown;
        }
    },
    i = ti.arrayToEnum([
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
                for (let a of e.issues)
                    if ("invalid_union" === a.code) a.unionErrors.map(r);
                    else if ("invalid_return_type" === a.code) r(a.returnTypeError);
                    else if ("invalid_arguments" === a.code) r(a.argumentsError);
                    else if (0 === a.path.length) n._errors.push(t(a));
                    else {
                        let e = n,
                            r = 0;
                        for (; r < a.path.length;) {
                            let n = a.path[r];
                            (r === a.path.length - 1
                                ? ((e[n] = e[n] || { _errors: [] }), e[n]._errors.push(t(a)))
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
        return JSON.stringify(this.issues, ti.jsonStringifyReplacer, 2);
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
let l = (e, t) => {
        let n;
        switch (e.code) {
            case i.invalid_type:
                n = e.received === a.undefined ? "Required" : `Expected ${e.expected}, received ${e.received}`;
                break;
            case i.invalid_literal:
                n = `Invalid literal value, expected ${JSON.stringify(e.expected, ti.jsonStringifyReplacer)}`;
                break;
            case i.unrecognized_keys:
                n = `Unrecognized key(s) in object: ${ti.joinValues(e.keys, ", ")}`;
                break;
            case i.invalid_union:
                n = "Invalid input";
                break;
            case i.invalid_union_discriminator:
                n = `Invalid discriminator value. Expected ${ti.joinValues(e.options)}`;
                break;
            case i.invalid_enum_value:
                n = `Invalid enum value. Expected ${ti.joinValues(e.options)}, received '${e.received}'`;
                break;
            case i.invalid_arguments:
                n = "Invalid function arguments";
                break;
            case i.invalid_return_type:
                n = "Invalid function return type";
                break;
            case i.invalid_date:
                n = "Invalid date";
                break;
            case i.invalid_string:
                "object" == typeof e.validation
                    ? "includes" in e.validation
                        ? ((n = `Invalid input: must include "${e.validation.includes}"`),
                          "number" == typeof e.validation.position &&
                              (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
                        : "startsWith" in e.validation
                          ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
                          : "endsWith" in e.validation
                            ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
                            : ti.assertNever(e.validation)
                    : (n = "regex" !== e.validation ? `Invalid ${e.validation}` : "Invalid");
                break;
            case i.too_small:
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
            case i.too_big:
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
            case i.custom:
                n = "Invalid input";
                break;
            case i.invalid_intersection_types:
                n = "Intersection results could not be merged";
                break;
            case i.not_multiple_of:
                n = `Number must be a multiple of ${e.multipleOf}`;
                break;
            case i.not_finite:
                n = "Number must be finite";
                break;
            default:
                ((n = t.defaultError), ti.assertNever(e));
        }
        return { message: n };
    },
    s = l;
function c() {
    return s;
}
let f = (e) => {
    let { data: t, path: n, errorMaps: r, issueData: a } = e,
        o = [...n, ...(a.path || [])],
        i = { ...a, path: o };
    if (void 0 !== a.message) return { ...a, path: o, message: a.message };
    let u = "";
    for (let e of r
        .filter((e) => !!e)
        .slice()
        .reverse())
        u = e(i, { data: t, defaultError: u }).message;
    return { ...a, path: o, message: u };
};
function d(e, t) {
    let n = c(),
        r = f({
            issueData: t,
            data: e.data,
            path: e.path,
            errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, n, n === l ? void 0 : l].filter((e) => !!e),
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
            let { key: t, value: a } = r;
            if ("aborted" === t.status || "aborted" === a.status) return p;
            ("dirty" === t.status && e.dirty(),
                "dirty" === a.status && e.dirty(),
                "__proto__" !== t.value && (void 0 !== a.value || r.alwaysSet) && (n[t.value] = a.value));
        }
        return { status: e.value, value: n };
    }
}
let p = Object.freeze({ status: "aborted" }),
    y = (e) => ({ status: "dirty", value: e }),
    m = (e) => ({ status: "valid", value: e }),
    v = (e) => "aborted" === e.status,
    g = (e) => "dirty" === e.status,
    b = (e) => "valid" === e.status,
    w = (e) => "u" > typeof Promise && e instanceof Promise;
function _(e, t, n, r) {
    if ("a" === n && !r) throw TypeError("Private accessor was defined without a getter");
    if ("function" == typeof t ? e !== t || !r : !t.has(e))
        throw TypeError("Cannot read private member from an object whose class did not declare it");
    return "m" === n ? r : "a" === n ? r.call(e) : r ? r.value : t.get(e);
}
function k(e, t, n, r, a) {
    if ("m" === r) throw TypeError("Private method is not writable");
    if ("a" === r && !a) throw TypeError("Private accessor was defined without a setter");
    if ("function" == typeof t ? e !== t || !a : !t.has(e))
        throw TypeError("Cannot write private member to an object whose class did not declare it");
    return ("a" === r ? a.call(e, n) : a ? (a.value = n) : t.set(e, n), n);
}
("function" == typeof SuppressedError && SuppressedError,
    ((ta = tl || (tl = {})).errToObj = (e) => ("string" == typeof e ? { message: e } : e || {})),
    (ta.toString = (e) => ("string" == typeof e ? e : null == e ? void 0 : e.message)));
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
    let { errorMap: t, invalid_type_error: n, required_error: r, description: a } = e;
    if (t && (n || r))
        throw Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
    return t
        ? { errorMap: t, description: a }
        : {
              errorMap: (t, a) => {
                  var o, i;
                  let { message: u } = e;
                  return "invalid_enum_value" === t.code
                      ? { message: null != u ? u : a.defaultError }
                      : void 0 === a.data
                        ? { message: null != (o = null != u ? u : r) ? o : a.defaultError }
                        : "invalid_type" !== t.code
                          ? { message: a.defaultError }
                          : { message: null != (i = null != u ? u : n) ? i : a.defaultError };
              },
              description: a,
          };
}
class E {
    get description() {
        return this._def.description;
    }
    _getType(e) {
        return o(e.data);
    }
    _getOrReturnCtx(e, t) {
        return (
            t || {
                common: e.parent.common,
                data: e.data,
                parsedType: o(e.data),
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
                parsedType: o(e.data),
                schemaErrorMap: this._def.errorMap,
                path: e.path,
                parent: e.parent,
            },
        };
    }
    _parseSync(e) {
        let t = this._parse(e);
        if (w(t)) throw Error("Synchronous parse encountered promise.");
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
                parsedType: o(e),
            },
            a = this._parseSync({ data: e, path: r.path, parent: r });
        return S(r, a);
    }
    "~validate"(e) {
        var t, n;
        let r = {
            common: { issues: [], async: !!this["~standard"].async },
            path: [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: o(e),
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
                parsedType: o(e),
            },
            r = this._parse({ data: e, path: n.path, parent: n });
        return S(n, await (w(r) ? r : Promise.resolve(r)));
    }
    refine(e, t) {
        return this._refinement((n, r) => {
            let a = e(n),
                o = () =>
                    r.addIssue({
                        code: i.custom,
                        ...("string" == typeof t || void 0 === t ? { message: t } : "function" == typeof t ? t(n) : t),
                    });
            return "u" > typeof Promise && a instanceof Promise ? a.then((e) => !!e || (o(), !1)) : !!a || (o(), !1);
        });
    }
    refinement(e, t) {
        return this._refinement((n, r) => !!e(n) || (r.addIssue("function" == typeof t ? t(n, r) : t), !1));
    }
    _refinement(e) {
        return new ew({ schema: this, typeName: tf.ZodEffects, effect: { type: "refinement", refinement: e } });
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
        return e_.create(this, this._def);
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
        return eo.create([this, e], this._def);
    }
    and(e) {
        return el.create(this, e, this._def);
    }
    transform(e) {
        return new ew({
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
        return eC.create(this, e);
    }
    readonly() {
        return eR.create(this);
    }
    isOptional() {
        return this.safeParse(void 0).success;
    }
    isNullable() {
        return this.safeParse(null).success;
    }
}
let T = /^c[^\s-]{8,}$/i,
    C = /^[0-9a-z]+$/,
    R = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
    A = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
    M = /^[a-z0-9_-]{21}$/i,
    P = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
    D =
        /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
    j = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
    N =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    L =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
    z =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
    U =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
    I = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
    Y = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
    F =
        "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
    W = RegExp(`^${F}$`);
function B(e) {
    let t = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
    return (e.precision ? (t = `${t}\\.\\d{${e.precision}}`) : null == e.precision && (t = `${t}(\\.\\d+)?`), t);
}
function H(e) {
    let t = `${F}T${B(e)}`,
        n = [];
    return (
        n.push(e.local ? "Z?" : "Z"),
        e.offset && n.push("([+-]\\d{2}:?\\d{2})"),
        (t = `${t}(${n.join("|")})`),
        RegExp(`^${t}$`)
    );
}
class Z extends E {
    _parse(e) {
        var t, n, o, u;
        let l;
        if ((this._def.coerce && (e.data = String(e.data)), this._getType(e) !== a.string)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.string, received: t.parsedType }), p);
        }
        let s = new h();
        for (let a of this._def.checks)
            if ("min" === a.kind)
                e.data.length < a.value &&
                    (d((l = this._getOrReturnCtx(e, l)), {
                        code: i.too_small,
                        minimum: a.value,
                        type: "string",
                        inclusive: !0,
                        exact: !1,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("max" === a.kind)
                e.data.length > a.value &&
                    (d((l = this._getOrReturnCtx(e, l)), {
                        code: i.too_big,
                        maximum: a.value,
                        type: "string",
                        inclusive: !0,
                        exact: !1,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("length" === a.kind) {
                let t = e.data.length > a.value,
                    n = e.data.length < a.value;
                (t || n) &&
                    ((l = this._getOrReturnCtx(e, l)),
                    t
                        ? d(l, {
                              code: i.too_big,
                              maximum: a.value,
                              type: "string",
                              inclusive: !0,
                              exact: !0,
                              message: a.message,
                          })
                        : n &&
                          d(l, {
                              code: i.too_small,
                              minimum: a.value,
                              type: "string",
                              inclusive: !0,
                              exact: !0,
                              message: a.message,
                          }),
                    s.dirty());
            } else if ("email" === a.kind)
                j.test(e.data) ||
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "email",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("emoji" === a.kind)
                (r || (r = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")),
                    r.test(e.data) ||
                        (d((l = this._getOrReturnCtx(e, l)), {
                            validation: "emoji",
                            code: i.invalid_string,
                            message: a.message,
                        }),
                        s.dirty()));
            else if ("uuid" === a.kind)
                A.test(e.data) ||
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "uuid",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("nanoid" === a.kind)
                M.test(e.data) ||
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "nanoid",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("cuid" === a.kind)
                T.test(e.data) ||
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "cuid",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("cuid2" === a.kind)
                C.test(e.data) ||
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "cuid2",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("ulid" === a.kind)
                R.test(e.data) ||
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "ulid",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                    s.dirty());
            else if ("url" === a.kind)
                try {
                    new URL(e.data);
                } catch (t) {
                    (d((l = this._getOrReturnCtx(e, l)), {
                        validation: "url",
                        code: i.invalid_string,
                        message: a.message,
                    }),
                        s.dirty());
                }
            else
                "regex" === a.kind
                    ? ((a.regex.lastIndex = 0),
                      a.regex.test(e.data) ||
                          (d((l = this._getOrReturnCtx(e, l)), {
                              validation: "regex",
                              code: i.invalid_string,
                              message: a.message,
                          }),
                          s.dirty()))
                    : "trim" === a.kind
                      ? (e.data = e.data.trim())
                      : "includes" === a.kind
                        ? e.data.includes(a.value, a.position) ||
                          (d((l = this._getOrReturnCtx(e, l)), {
                              code: i.invalid_string,
                              validation: { includes: a.value, position: a.position },
                              message: a.message,
                          }),
                          s.dirty())
                        : "toLowerCase" === a.kind
                          ? (e.data = e.data.toLowerCase())
                          : "toUpperCase" === a.kind
                            ? (e.data = e.data.toUpperCase())
                            : "startsWith" === a.kind
                              ? e.data.startsWith(a.value) ||
                                (d((l = this._getOrReturnCtx(e, l)), {
                                    code: i.invalid_string,
                                    validation: { startsWith: a.value },
                                    message: a.message,
                                }),
                                s.dirty())
                              : "endsWith" === a.kind
                                ? e.data.endsWith(a.value) ||
                                  (d((l = this._getOrReturnCtx(e, l)), {
                                      code: i.invalid_string,
                                      validation: { endsWith: a.value },
                                      message: a.message,
                                  }),
                                  s.dirty())
                                : "datetime" === a.kind
                                  ? H(a).test(e.data) ||
                                    (d((l = this._getOrReturnCtx(e, l)), {
                                        code: i.invalid_string,
                                        validation: "datetime",
                                        message: a.message,
                                    }),
                                    s.dirty())
                                  : "date" === a.kind
                                    ? W.test(e.data) ||
                                      (d((l = this._getOrReturnCtx(e, l)), {
                                          code: i.invalid_string,
                                          validation: "date",
                                          message: a.message,
                                      }),
                                      s.dirty())
                                    : "time" === a.kind
                                      ? RegExp(`^${B(a)}$`).test(e.data) ||
                                        (d((l = this._getOrReturnCtx(e, l)), {
                                            code: i.invalid_string,
                                            validation: "time",
                                            message: a.message,
                                        }),
                                        s.dirty())
                                      : "duration" === a.kind
                                        ? D.test(e.data) ||
                                          (d((l = this._getOrReturnCtx(e, l)), {
                                              validation: "duration",
                                              code: i.invalid_string,
                                              message: a.message,
                                          }),
                                          s.dirty())
                                        : "ip" === a.kind
                                          ? ((t = e.data),
                                            !(
                                                (("v4" === (n = a.version) || !n) && N.test(t)) ||
                                                (("v6" === n || !n) && z.test(t))
                                            ) &&
                                                1 &&
                                                (d((l = this._getOrReturnCtx(e, l)), {
                                                    validation: "ip",
                                                    code: i.invalid_string,
                                                    message: a.message,
                                                }),
                                                s.dirty()))
                                          : "jwt" === a.kind
                                            ? !(function (e, t) {
                                                  if (!P.test(e)) return !1;
                                                  try {
                                                      let [n] = e.split("."),
                                                          r = n
                                                              .replace(/-/g, "+")
                                                              .replace(/_/g, "/")
                                                              .padEnd(n.length + ((4 - (n.length % 4)) % 4), "="),
                                                          a = JSON.parse(atob(r));
                                                      if (
                                                          "object" != typeof a ||
                                                          null === a ||
                                                          !a.typ ||
                                                          !a.alg ||
                                                          (t && a.alg !== t)
                                                      )
                                                          return !1;
                                                      return !0;
                                                  } catch (e) {
                                                      return !1;
                                                  }
                                              })(e.data, a.alg) &&
                                              (d((l = this._getOrReturnCtx(e, l)), {
                                                  validation: "jwt",
                                                  code: i.invalid_string,
                                                  message: a.message,
                                              }),
                                              s.dirty())
                                            : "cidr" === a.kind
                                              ? ((o = e.data),
                                                !(
                                                    (("v4" === (u = a.version) || !u) && L.test(o)) ||
                                                    (("v6" === u || !u) && U.test(o))
                                                ) &&
                                                    1 &&
                                                    (d((l = this._getOrReturnCtx(e, l)), {
                                                        validation: "cidr",
                                                        code: i.invalid_string,
                                                        message: a.message,
                                                    }),
                                                    s.dirty()))
                                              : "base64" === a.kind
                                                ? I.test(e.data) ||
                                                  (d((l = this._getOrReturnCtx(e, l)), {
                                                      validation: "base64",
                                                      code: i.invalid_string,
                                                      message: a.message,
                                                  }),
                                                  s.dirty())
                                                : "base64url" === a.kind
                                                  ? Y.test(e.data) ||
                                                    (d((l = this._getOrReturnCtx(e, l)), {
                                                        validation: "base64url",
                                                        code: i.invalid_string,
                                                        message: a.message,
                                                    }),
                                                    s.dirty())
                                                  : ti.assertNever(a);
        return { status: s.value, value: e.data };
    }
    _regex(e, t, n) {
        return this.refinement((t) => e.test(t), { validation: t, code: i.invalid_string, ...tl.errToObj(n) });
    }
    _addCheck(e) {
        return new Z({ ...this._def, checks: [...this._def.checks, e] });
    }
    email(e) {
        return this._addCheck({ kind: "email", ...tl.errToObj(e) });
    }
    url(e) {
        return this._addCheck({ kind: "url", ...tl.errToObj(e) });
    }
    emoji(e) {
        return this._addCheck({ kind: "emoji", ...tl.errToObj(e) });
    }
    uuid(e) {
        return this._addCheck({ kind: "uuid", ...tl.errToObj(e) });
    }
    nanoid(e) {
        return this._addCheck({ kind: "nanoid", ...tl.errToObj(e) });
    }
    cuid(e) {
        return this._addCheck({ kind: "cuid", ...tl.errToObj(e) });
    }
    cuid2(e) {
        return this._addCheck({ kind: "cuid2", ...tl.errToObj(e) });
    }
    ulid(e) {
        return this._addCheck({ kind: "ulid", ...tl.errToObj(e) });
    }
    base64(e) {
        return this._addCheck({ kind: "base64", ...tl.errToObj(e) });
    }
    base64url(e) {
        return this._addCheck({ kind: "base64url", ...tl.errToObj(e) });
    }
    jwt(e) {
        return this._addCheck({ kind: "jwt", ...tl.errToObj(e) });
    }
    ip(e) {
        return this._addCheck({ kind: "ip", ...tl.errToObj(e) });
    }
    cidr(e) {
        return this._addCheck({ kind: "cidr", ...tl.errToObj(e) });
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
                  ...tl.errToObj(null == e ? void 0 : e.message),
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
                  ...tl.errToObj(null == e ? void 0 : e.message),
              });
    }
    duration(e) {
        return this._addCheck({ kind: "duration", ...tl.errToObj(e) });
    }
    regex(e, t) {
        return this._addCheck({ kind: "regex", regex: e, ...tl.errToObj(t) });
    }
    includes(e, t) {
        return this._addCheck({
            kind: "includes",
            value: e,
            position: null == t ? void 0 : t.position,
            ...tl.errToObj(null == t ? void 0 : t.message),
        });
    }
    startsWith(e, t) {
        return this._addCheck({ kind: "startsWith", value: e, ...tl.errToObj(t) });
    }
    endsWith(e, t) {
        return this._addCheck({ kind: "endsWith", value: e, ...tl.errToObj(t) });
    }
    min(e, t) {
        return this._addCheck({ kind: "min", value: e, ...tl.errToObj(t) });
    }
    max(e, t) {
        return this._addCheck({ kind: "max", value: e, ...tl.errToObj(t) });
    }
    length(e, t) {
        return this._addCheck({ kind: "length", value: e, ...tl.errToObj(t) });
    }
    nonempty(e) {
        return this.min(1, tl.errToObj(e));
    }
    trim() {
        return new Z({ ...this._def, checks: [...this._def.checks, { kind: "trim" }] });
    }
    toLowerCase() {
        return new Z({ ...this._def, checks: [...this._def.checks, { kind: "toLowerCase" }] });
    }
    toUpperCase() {
        return new Z({ ...this._def, checks: [...this._def.checks, { kind: "toUpperCase" }] });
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
Z.create = (e) => {
    var t;
    return new Z({
        checks: [],
        typeName: tf.ZodString,
        coerce: null != (t = null == e ? void 0 : e.coerce) && t,
        ...O(e),
    });
};
class q extends E {
    constructor() {
        (super(...arguments), (this.min = this.gte), (this.max = this.lte), (this.step = this.multipleOf));
    }
    _parse(e) {
        let t;
        if ((this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== a.number)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.number, received: t.parsedType }), p);
        }
        let n = new h();
        for (let r of this._def.checks)
            "int" === r.kind
                ? ti.isInteger(e.data) ||
                  (d((t = this._getOrReturnCtx(e, t)), {
                      code: i.invalid_type,
                      expected: "integer",
                      received: "float",
                      message: r.message,
                  }),
                  n.dirty())
                : "min" === r.kind
                  ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
                    (d((t = this._getOrReturnCtx(e, t)), {
                        code: i.too_small,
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
                          code: i.too_big,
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
                                    a = n > r ? n : r;
                                return (
                                    (parseInt(e.toFixed(a).replace(".", "")) %
                                        parseInt(t.toFixed(a).replace(".", ""))) /
                                    Math.pow(10, a)
                                );
                            })(e.data, r.value) &&
                        (d((t = this._getOrReturnCtx(e, t)), {
                            code: i.not_multiple_of,
                            multipleOf: r.value,
                            message: r.message,
                        }),
                        n.dirty())
                      : "finite" === r.kind
                        ? Number.isFinite(e.data) ||
                          (d((t = this._getOrReturnCtx(e, t)), { code: i.not_finite, message: r.message }), n.dirty())
                        : ti.assertNever(r);
        return { status: n.value, value: e.data };
    }
    gte(e, t) {
        return this.setLimit("min", e, !0, tl.toString(t));
    }
    gt(e, t) {
        return this.setLimit("min", e, !1, tl.toString(t));
    }
    lte(e, t) {
        return this.setLimit("max", e, !0, tl.toString(t));
    }
    lt(e, t) {
        return this.setLimit("max", e, !1, tl.toString(t));
    }
    setLimit(e, t, n, r) {
        return new q({
            ...this._def,
            checks: [...this._def.checks, { kind: e, value: t, inclusive: n, message: tl.toString(r) }],
        });
    }
    _addCheck(e) {
        return new q({ ...this._def, checks: [...this._def.checks, e] });
    }
    int(e) {
        return this._addCheck({ kind: "int", message: tl.toString(e) });
    }
    positive(e) {
        return this._addCheck({ kind: "min", value: 0, inclusive: !1, message: tl.toString(e) });
    }
    negative(e) {
        return this._addCheck({ kind: "max", value: 0, inclusive: !1, message: tl.toString(e) });
    }
    nonpositive(e) {
        return this._addCheck({ kind: "max", value: 0, inclusive: !0, message: tl.toString(e) });
    }
    nonnegative(e) {
        return this._addCheck({ kind: "min", value: 0, inclusive: !0, message: tl.toString(e) });
    }
    multipleOf(e, t) {
        return this._addCheck({ kind: "multipleOf", value: e, message: tl.toString(t) });
    }
    finite(e) {
        return this._addCheck({ kind: "finite", message: tl.toString(e) });
    }
    safe(e) {
        return this._addCheck({
            kind: "min",
            inclusive: !0,
            value: Number.MIN_SAFE_INTEGER,
            message: tl.toString(e),
        })._addCheck({ kind: "max", inclusive: !0, value: Number.MAX_SAFE_INTEGER, message: tl.toString(e) });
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
        return !!this._def.checks.find((e) => "int" === e.kind || ("multipleOf" === e.kind && ti.isInteger(e.value)));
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
q.create = (e) => new q({ checks: [], typeName: tf.ZodNumber, coerce: (null == e ? void 0 : e.coerce) || !1, ...O(e) });
class $ extends E {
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
        if (this._getType(e) !== a.bigint) return this._getInvalidInput(e);
        let n = new h();
        for (let r of this._def.checks)
            "min" === r.kind
                ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
                  (d((t = this._getOrReturnCtx(e, t)), {
                      code: i.too_small,
                      type: "bigint",
                      minimum: r.value,
                      inclusive: r.inclusive,
                      message: r.message,
                  }),
                  n.dirty())
                : "max" === r.kind
                  ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
                    (d((t = this._getOrReturnCtx(e, t)), {
                        code: i.too_big,
                        type: "bigint",
                        maximum: r.value,
                        inclusive: r.inclusive,
                        message: r.message,
                    }),
                    n.dirty())
                  : "multipleOf" === r.kind
                    ? e.data % r.value !== BigInt(0) &&
                      (d((t = this._getOrReturnCtx(e, t)), {
                          code: i.not_multiple_of,
                          multipleOf: r.value,
                          message: r.message,
                      }),
                      n.dirty())
                    : ti.assertNever(r);
        return { status: n.value, value: e.data };
    }
    _getInvalidInput(e) {
        let t = this._getOrReturnCtx(e);
        return (d(t, { code: i.invalid_type, expected: a.bigint, received: t.parsedType }), p);
    }
    gte(e, t) {
        return this.setLimit("min", e, !0, tl.toString(t));
    }
    gt(e, t) {
        return this.setLimit("min", e, !1, tl.toString(t));
    }
    lte(e, t) {
        return this.setLimit("max", e, !0, tl.toString(t));
    }
    lt(e, t) {
        return this.setLimit("max", e, !1, tl.toString(t));
    }
    setLimit(e, t, n, r) {
        return new $({
            ...this._def,
            checks: [...this._def.checks, { kind: e, value: t, inclusive: n, message: tl.toString(r) }],
        });
    }
    _addCheck(e) {
        return new $({ ...this._def, checks: [...this._def.checks, e] });
    }
    positive(e) {
        return this._addCheck({ kind: "min", value: BigInt(0), inclusive: !1, message: tl.toString(e) });
    }
    negative(e) {
        return this._addCheck({ kind: "max", value: BigInt(0), inclusive: !1, message: tl.toString(e) });
    }
    nonpositive(e) {
        return this._addCheck({ kind: "max", value: BigInt(0), inclusive: !0, message: tl.toString(e) });
    }
    nonnegative(e) {
        return this._addCheck({ kind: "min", value: BigInt(0), inclusive: !0, message: tl.toString(e) });
    }
    multipleOf(e, t) {
        return this._addCheck({ kind: "multipleOf", value: e, message: tl.toString(t) });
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
$.create = (e) => {
    var t;
    return new $({
        checks: [],
        typeName: tf.ZodBigInt,
        coerce: null != (t = null == e ? void 0 : e.coerce) && t,
        ...O(e),
    });
};
class V extends E {
    _parse(e) {
        if ((this._def.coerce && (e.data = !!e.data), this._getType(e) !== a.boolean)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.boolean, received: t.parsedType }), p);
        }
        return m(e.data);
    }
}
V.create = (e) => new V({ typeName: tf.ZodBoolean, coerce: (null == e ? void 0 : e.coerce) || !1, ...O(e) });
class G extends E {
    _parse(e) {
        let t;
        if ((this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== a.date)) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.date, received: t.parsedType }), p);
        }
        if (isNaN(e.data.getTime())) return (d(this._getOrReturnCtx(e), { code: i.invalid_date }), p);
        let n = new h();
        for (let r of this._def.checks)
            "min" === r.kind
                ? e.data.getTime() < r.value &&
                  (d((t = this._getOrReturnCtx(e, t)), {
                      code: i.too_small,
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
                        code: i.too_big,
                        message: r.message,
                        inclusive: !0,
                        exact: !1,
                        maximum: r.value,
                        type: "date",
                    }),
                    n.dirty())
                  : ti.assertNever(r);
        return { status: n.value, value: new Date(e.data.getTime()) };
    }
    _addCheck(e) {
        return new G({ ...this._def, checks: [...this._def.checks, e] });
    }
    min(e, t) {
        return this._addCheck({ kind: "min", value: e.getTime(), message: tl.toString(t) });
    }
    max(e, t) {
        return this._addCheck({ kind: "max", value: e.getTime(), message: tl.toString(t) });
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
        if (this._getType(e) !== a.symbol) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.symbol, received: t.parsedType }), p);
        }
        return m(e.data);
    }
}
X.create = (e) => new X({ typeName: tf.ZodSymbol, ...O(e) });
class Q extends E {
    _parse(e) {
        if (this._getType(e) !== a.undefined) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.undefined, received: t.parsedType }), p);
        }
        return m(e.data);
    }
}
Q.create = (e) => new Q({ typeName: tf.ZodUndefined, ...O(e) });
class K extends E {
    _parse(e) {
        if (this._getType(e) !== a.null) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.null, received: t.parsedType }), p);
        }
        return m(e.data);
    }
}
K.create = (e) => new K({ typeName: tf.ZodNull, ...O(e) });
class J extends E {
    constructor() {
        (super(...arguments), (this._any = !0));
    }
    _parse(e) {
        return m(e.data);
    }
}
J.create = (e) => new J({ typeName: tf.ZodAny, ...O(e) });
class ee extends E {
    constructor() {
        (super(...arguments), (this._unknown = !0));
    }
    _parse(e) {
        return m(e.data);
    }
}
ee.create = (e) => new ee({ typeName: tf.ZodUnknown, ...O(e) });
class et extends E {
    _parse(e) {
        let t = this._getOrReturnCtx(e);
        return (d(t, { code: i.invalid_type, expected: a.never, received: t.parsedType }), p);
    }
}
et.create = (e) => new et({ typeName: tf.ZodNever, ...O(e) });
class en extends E {
    _parse(e) {
        if (this._getType(e) !== a.undefined) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.void, received: t.parsedType }), p);
        }
        return m(e.data);
    }
}
en.create = (e) => new en({ typeName: tf.ZodVoid, ...O(e) });
class er extends E {
    _parse(e) {
        let { ctx: t, status: n } = this._processInputParams(e),
            r = this._def;
        if (t.parsedType !== a.array)
            return (d(t, { code: i.invalid_type, expected: a.array, received: t.parsedType }), p);
        if (null !== r.exactLength) {
            let e = t.data.length > r.exactLength.value,
                a = t.data.length < r.exactLength.value;
            (e || a) &&
                (d(t, {
                    code: e ? i.too_big : i.too_small,
                    minimum: a ? r.exactLength.value : void 0,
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
                    code: i.too_small,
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
                    code: i.too_big,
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
        let o = [...t.data].map((e, n) => r.type._parseSync(new x(t, e, t.path, n)));
        return h.mergeArray(n, o);
    }
    get element() {
        return this._def.type;
    }
    min(e, t) {
        return new er({ ...this._def, minLength: { value: e, message: tl.toString(t) } });
    }
    max(e, t) {
        return new er({ ...this._def, maxLength: { value: e, message: tl.toString(t) } });
    }
    length(e, t) {
        return new er({ ...this._def, exactLength: { value: e, message: tl.toString(t) } });
    }
    nonempty(e) {
        return this.min(1, e);
    }
}
er.create = (e, t) =>
    new er({ type: e, minLength: null, maxLength: null, exactLength: null, typeName: tf.ZodArray, ...O(t) });
class ea extends E {
    constructor() {
        (super(...arguments), (this._cached = null), (this.nonstrict = this.passthrough), (this.augment = this.extend));
    }
    _getCached() {
        if (null !== this._cached) return this._cached;
        let e = this._def.shape(),
            t = ti.objectKeys(e);
        return (this._cached = { shape: e, keys: t });
    }
    _parse(e) {
        if (this._getType(e) !== a.object) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.object, received: t.parsedType }), p);
        }
        let { status: t, ctx: n } = this._processInputParams(e),
            { shape: r, keys: o } = this._getCached(),
            u = [];
        if (!(this._def.catchall instanceof et && "strip" === this._def.unknownKeys))
            for (let e in n.data) o.includes(e) || u.push(e);
        let l = [];
        for (let e of o) {
            let t = r[e],
                a = n.data[e];
            l.push({
                key: { status: "valid", value: e },
                value: t._parse(new x(n, a, n.path, e)),
                alwaysSet: e in n.data,
            });
        }
        if (this._def.catchall instanceof et) {
            let e = this._def.unknownKeys;
            if ("passthrough" === e)
                for (let e of u)
                    l.push({ key: { status: "valid", value: e }, value: { status: "valid", value: n.data[e] } });
            else if ("strict" === e) u.length > 0 && (d(n, { code: i.unrecognized_keys, keys: u }), t.dirty());
            else if ("strip" === e);
            else throw Error("Internal ZodObject error: invalid unknownKeys value.");
        } else {
            let e = this._def.catchall;
            for (let t of u) {
                let r = n.data[t];
                l.push({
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
                      for (let t of l) {
                          let n = await t.key,
                              r = await t.value;
                          e.push({ key: n, value: r, alwaysSet: t.alwaysSet });
                      }
                      return e;
                  })
                  .then((e) => h.mergeObjectSync(t, e))
            : h.mergeObjectSync(t, l);
    }
    get shape() {
        return this._def.shape();
    }
    strict(e) {
        return (
            tl.errToObj,
            new ea({
                ...this._def,
                unknownKeys: "strict",
                ...(void 0 !== e
                    ? {
                          errorMap: (t, n) => {
                              var r, a, o, i;
                              let u =
                                  null !=
                                  (o = null == (a = (r = this._def).errorMap) ? void 0 : a.call(r, t, n).message)
                                      ? o
                                      : n.defaultError;
                              return "unrecognized_keys" === t.code
                                  ? { message: null != (i = tl.errToObj(e).message) ? i : u }
                                  : { message: u };
                          },
                      }
                    : {}),
            })
        );
    }
    strip() {
        return new ea({ ...this._def, unknownKeys: "strip" });
    }
    passthrough() {
        return new ea({ ...this._def, unknownKeys: "passthrough" });
    }
    extend(e) {
        return new ea({ ...this._def, shape: () => ({ ...this._def.shape(), ...e }) });
    }
    merge(e) {
        return new ea({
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
        return new ea({ ...this._def, catchall: e });
    }
    pick(e) {
        let t = {};
        return (
            ti.objectKeys(e).forEach((n) => {
                e[n] && this.shape[n] && (t[n] = this.shape[n]);
            }),
            new ea({ ...this._def, shape: () => t })
        );
    }
    omit(e) {
        let t = {};
        return (
            ti.objectKeys(this.shape).forEach((n) => {
                e[n] || (t[n] = this.shape[n]);
            }),
            new ea({ ...this._def, shape: () => t })
        );
    }
    deepPartial() {
        return (function e(t) {
            if (t instanceof ea) {
                let n = {};
                for (let r in t.shape) {
                    let a = t.shape[r];
                    n[r] = e_.create(e(a));
                }
                return new ea({ ...t._def, shape: () => n });
            }
            if (t instanceof er) return new er({ ...t._def, type: e(t.element) });
            if (t instanceof e_) return e_.create(e(t.unwrap()));
            if (t instanceof ek) return ek.create(e(t.unwrap()));
            if (t instanceof es) return es.create(t.items.map((t) => e(t)));
            else return t;
        })(this);
    }
    partial(e) {
        let t = {};
        return (
            ti.objectKeys(this.shape).forEach((n) => {
                let r = this.shape[n];
                e && !e[n] ? (t[n] = r) : (t[n] = r.optional());
            }),
            new ea({ ...this._def, shape: () => t })
        );
    }
    required(e) {
        let t = {};
        return (
            ti.objectKeys(this.shape).forEach((n) => {
                if (e && !e[n]) t[n] = this.shape[n];
                else {
                    let e = this.shape[n];
                    for (; e instanceof e_;) e = e._def.innerType;
                    t[n] = e;
                }
            }),
            new ea({ ...this._def, shape: () => t })
        );
    }
    keyof() {
        return em(ti.objectKeys(this.shape));
    }
}
((ea.create = (e, t) =>
    new ea({ shape: () => e, unknownKeys: "strip", catchall: et.create(), typeName: tf.ZodObject, ...O(t) })),
    (ea.strictCreate = (e, t) =>
        new ea({ shape: () => e, unknownKeys: "strict", catchall: et.create(), typeName: tf.ZodObject, ...O(t) })),
    (ea.lazycreate = (e, t) =>
        new ea({ shape: e, unknownKeys: "strip", catchall: et.create(), typeName: tf.ZodObject, ...O(t) })));
class eo extends E {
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
                return (d(t, { code: i.invalid_union, unionErrors: n }), p);
            });
        {
            let e,
                r = [];
            for (let a of n) {
                let n = { ...t, common: { ...t.common, issues: [] }, parent: null },
                    o = a._parseSync({ data: t.data, path: t.path, parent: n });
                if ("valid" === o.status) return o;
                ("dirty" !== o.status || e || (e = { result: o, ctx: n }),
                    n.common.issues.length && r.push(n.common.issues));
            }
            if (e) return (t.common.issues.push(...e.ctx.common.issues), e.result);
            let a = r.map((e) => new u(e));
            return (d(t, { code: i.invalid_union, unionErrors: a }), p);
        }
    }
    get options() {
        return this._def.options;
    }
}
eo.create = (e, t) => new eo({ options: e, typeName: tf.ZodUnion, ...O(t) });
let ei = (e) => {
    if (e instanceof ep) return ei(e.schema);
    if (e instanceof ew) return ei(e.innerType());
    if (e instanceof ey) return [e.value];
    if (e instanceof ev) return e.options;
    if (e instanceof eg) return ti.objectValues(e.enum);
    else if (e instanceof ex) return ei(e._def.innerType);
    else if (e instanceof Q) return [void 0];
    else if (e instanceof K) return [null];
    else if (e instanceof e_) return [void 0, ...ei(e.unwrap())];
    else if (e instanceof ek) return [null, ...ei(e.unwrap())];
    else if (e instanceof eT) return ei(e.unwrap());
    else if (e instanceof eR) return ei(e.unwrap());
    else if (e instanceof eS) return ei(e._def.innerType);
    else return [];
};
class eu extends E {
    _parse(e) {
        let { ctx: t } = this._processInputParams(e);
        if (t.parsedType !== a.object)
            return (d(t, { code: i.invalid_type, expected: a.object, received: t.parsedType }), p);
        let n = this.discriminator,
            r = t.data[n],
            o = this.optionsMap.get(r);
        return o
            ? t.common.async
                ? o._parseAsync({ data: t.data, path: t.path, parent: t })
                : o._parseSync({ data: t.data, path: t.path, parent: t })
            : (d(t, { code: i.invalid_union_discriminator, options: Array.from(this.optionsMap.keys()), path: [n] }),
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
            let t = ei(n.shape[e]);
            if (!t.length)
                throw Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
            for (let a of t) {
                if (r.has(a)) throw Error(`Discriminator property ${String(e)} has duplicate value ${String(a)}`);
                r.set(a, n);
            }
        }
        return new eu({ typeName: tf.ZodDiscriminatedUnion, discriminator: e, options: t, optionsMap: r, ...O(n) });
    }
}
class el extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e),
            r = (e, r) => {
                if (v(e) || v(r)) return p;
                let u = (function e(t, n) {
                    let r = o(t),
                        i = o(n);
                    if (t === n) return { valid: !0, data: t };
                    if (r === a.object && i === a.object) {
                        let r = ti.objectKeys(n),
                            a = ti.objectKeys(t).filter((e) => -1 !== r.indexOf(e)),
                            o = { ...t, ...n };
                        for (let r of a) {
                            let a = e(t[r], n[r]);
                            if (!a.valid) return { valid: !1 };
                            o[r] = a.data;
                        }
                        return { valid: !0, data: o };
                    }
                    if (r === a.array && i === a.array) {
                        if (t.length !== n.length) return { valid: !1 };
                        let r = [];
                        for (let a = 0; a < t.length; a++) {
                            let o = e(t[a], n[a]);
                            if (!o.valid) return { valid: !1 };
                            r.push(o.data);
                        }
                        return { valid: !0, data: r };
                    }
                    if (r === a.date && i === a.date && +t == +n) return { valid: !0, data: t };
                    return { valid: !1 };
                })(e.value, r.value);
                return u.valid
                    ? ((g(e) || g(r)) && t.dirty(), { status: t.value, value: u.data })
                    : (d(n, { code: i.invalid_intersection_types }), p);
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
el.create = (e, t, n) => new el({ left: e, right: t, typeName: tf.ZodIntersection, ...O(n) });
class es extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.parsedType !== a.array)
            return (d(n, { code: i.invalid_type, expected: a.array, received: n.parsedType }), p);
        if (n.data.length < this._def.items.length)
            return (
                d(n, { code: i.too_small, minimum: this._def.items.length, inclusive: !0, exact: !1, type: "array" }), p
            );
        !this._def.rest &&
            n.data.length > this._def.items.length &&
            (d(n, { code: i.too_big, maximum: this._def.items.length, inclusive: !0, exact: !1, type: "array" }),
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
        return new es({ ...this._def, rest: e });
    }
}
es.create = (e, t) => {
    if (!Array.isArray(e)) throw Error("You must pass an array of schemas to z.tuple([ ... ])");
    return new es({ items: e, typeName: tf.ZodTuple, rest: null, ...O(t) });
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
        if (n.parsedType !== a.object)
            return (d(n, { code: i.invalid_type, expected: a.object, received: n.parsedType }), p);
        let r = [],
            o = this._def.keyType,
            u = this._def.valueType;
        for (let e in n.data)
            r.push({
                key: o._parse(new x(n, e, n.path, e)),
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
                : { keyType: Z.create(), valueType: e, typeName: tf.ZodRecord, ...O(t) },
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
        if (n.parsedType !== a.map) return (d(n, { code: i.invalid_type, expected: a.map, received: n.parsedType }), p);
        let r = this._def.keyType,
            o = this._def.valueType,
            u = [...n.data.entries()].map(([e, t], a) => ({
                key: r._parse(new x(n, e, n.path, [a, "key"])),
                value: o._parse(new x(n, t, n.path, [a, "value"])),
            }));
        if (n.common.async) {
            let e = new Map();
            return Promise.resolve().then(async () => {
                for (let n of u) {
                    let r = await n.key,
                        a = await n.value;
                    if ("aborted" === r.status || "aborted" === a.status) return p;
                    (("dirty" === r.status || "dirty" === a.status) && t.dirty(), e.set(r.value, a.value));
                }
                return { status: t.value, value: e };
            });
        }
        {
            let e = new Map();
            for (let n of u) {
                let r = n.key,
                    a = n.value;
                if ("aborted" === r.status || "aborted" === a.status) return p;
                (("dirty" === r.status || "dirty" === a.status) && t.dirty(), e.set(r.value, a.value));
            }
            return { status: t.value, value: e };
        }
    }
}
ef.create = (e, t, n) => new ef({ valueType: t, keyType: e, typeName: tf.ZodMap, ...O(n) });
class ed extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.parsedType !== a.set) return (d(n, { code: i.invalid_type, expected: a.set, received: n.parsedType }), p);
        let r = this._def;
        (null !== r.minSize &&
            n.data.size < r.minSize.value &&
            (d(n, {
                code: i.too_small,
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
                    code: i.too_big,
                    maximum: r.maxSize.value,
                    type: "set",
                    inclusive: !0,
                    exact: !1,
                    message: r.maxSize.message,
                }),
                t.dirty()));
        let o = this._def.valueType;
        function u(e) {
            let n = new Set();
            for (let r of e) {
                if ("aborted" === r.status) return p;
                ("dirty" === r.status && t.dirty(), n.add(r.value));
            }
            return { status: t.value, value: n };
        }
        let l = [...n.data.values()].map((e, t) => o._parse(new x(n, e, n.path, t)));
        return n.common.async ? Promise.all(l).then((e) => u(e)) : u(l);
    }
    min(e, t) {
        return new ed({ ...this._def, minSize: { value: e, message: tl.toString(t) } });
    }
    max(e, t) {
        return new ed({ ...this._def, maxSize: { value: e, message: tl.toString(t) } });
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
        if (t.parsedType !== a.function)
            return (d(t, { code: i.invalid_type, expected: a.function, received: t.parsedType }), p);
        function n(e, n) {
            return f({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, c(), l].filter((e) => !!e),
                issueData: { code: i.invalid_arguments, argumentsError: n },
            });
        }
        function r(e, n) {
            return f({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, c(), l].filter((e) => !!e),
                issueData: { code: i.invalid_return_type, returnTypeError: n },
            });
        }
        let o = { errorMap: t.common.contextualErrorMap },
            s = t.data;
        if (this._def.returns instanceof eb) {
            let e = this;
            return m(async function (...t) {
                let a = new u([]),
                    i = await e._def.args.parseAsync(t, o).catch((e) => {
                        throw (a.addIssue(n(t, e)), a);
                    }),
                    l = await Reflect.apply(s, this, i);
                return await e._def.returns._def.type.parseAsync(l, o).catch((e) => {
                    throw (a.addIssue(r(l, e)), a);
                });
            });
        }
        {
            let e = this;
            return m(function (...t) {
                let a = e._def.args.safeParse(t, o);
                if (!a.success) throw new u([n(t, a.error)]);
                let i = Reflect.apply(s, this, a.data),
                    l = e._def.returns.safeParse(i, o);
                if (!l.success) throw new u([r(i, l.error)]);
                return l.data;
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
        return new eh({ ...this._def, args: es.create(e).rest(ee.create()) });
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
            args: e || es.create([]).rest(ee.create()),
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
class ey extends E {
    _parse(e) {
        if (e.data !== this._def.value) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { received: t.data, code: i.invalid_literal, expected: this._def.value }), p);
        }
        return { status: "valid", value: e.data };
    }
    get value() {
        return this._def.value;
    }
}
function em(e, t) {
    return new ev({ values: e, typeName: tf.ZodEnum, ...O(t) });
}
ey.create = (e, t) => new ey({ value: e, typeName: tf.ZodLiteral, ...O(t) });
class ev extends E {
    constructor() {
        (super(...arguments), ts.set(this, void 0));
    }
    _parse(e) {
        if ("string" != typeof e.data) {
            let t = this._getOrReturnCtx(e),
                n = this._def.values;
            return (d(t, { expected: ti.joinValues(n), received: t.parsedType, code: i.invalid_type }), p);
        }
        if ((_(this, ts, "f") || k(this, ts, new Set(this._def.values), "f"), !_(this, ts, "f").has(e.data))) {
            let t = this._getOrReturnCtx(e),
                n = this._def.values;
            return (d(t, { received: t.data, code: i.invalid_enum_value, options: n }), p);
        }
        return m(e.data);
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
((ts = new WeakMap()), (ev.create = em));
class eg extends E {
    constructor() {
        (super(...arguments), tc.set(this, void 0));
    }
    _parse(e) {
        let t = ti.getValidEnumValues(this._def.values),
            n = this._getOrReturnCtx(e);
        if (n.parsedType !== a.string && n.parsedType !== a.number) {
            let e = ti.objectValues(t);
            return (d(n, { expected: ti.joinValues(e), received: n.parsedType, code: i.invalid_type }), p);
        }
        if (
            (_(this, tc, "f") || k(this, tc, new Set(ti.getValidEnumValues(this._def.values)), "f"),
            !_(this, tc, "f").has(e.data))
        ) {
            let e = ti.objectValues(t);
            return (d(n, { received: n.data, code: i.invalid_enum_value, options: e }), p);
        }
        return m(e.data);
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
        return t.parsedType !== a.promise && !1 === t.common.async
            ? (d(t, { code: i.invalid_type, expected: a.promise, received: t.parsedType }), p)
            : m(
                  (t.parsedType === a.promise ? t.data : Promise.resolve(t.data)).then((e) =>
                      this._def.type.parseAsync(e, { path: t.path, errorMap: t.common.contextualErrorMap }),
                  ),
              );
    }
}
eb.create = (e, t) => new eb({ type: e, typeName: tf.ZodPromise, ...O(t) });
class ew extends E {
    innerType() {
        return this._def.schema;
    }
    sourceType() {
        return this._def.schema._def.typeName === tf.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
    }
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e),
            r = this._def.effect || null,
            a = {
                addIssue: (e) => {
                    (d(n, e), e.fatal ? t.abort() : t.dirty());
                },
                get path() {
                    return n.path;
                },
            };
        if (((a.addIssue = a.addIssue.bind(a)), "preprocess" === r.type)) {
            let e = r.transform(n.data, a);
            if (n.common.async)
                return Promise.resolve(e).then(async (e) => {
                    if ("aborted" === t.value) return p;
                    let r = await this._def.schema._parseAsync({ data: e, path: n.path, parent: n });
                    return "aborted" === r.status ? p : "dirty" === r.status || "dirty" === t.value ? y(r.value) : r;
                });
            {
                if ("aborted" === t.value) return p;
                let r = this._def.schema._parseSync({ data: e, path: n.path, parent: n });
                return "aborted" === r.status ? p : "dirty" === r.status || "dirty" === t.value ? y(r.value) : r;
            }
        }
        if ("refinement" === r.type) {
            let e = (e) => {
                let t = r.refinement(e, a);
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
                            ? Promise.resolve(r.transform(e.value, a)).then((e) => ({ status: t.value, value: e }))
                            : e,
                    );
            else {
                let e = this._def.schema._parseSync({ data: n.data, path: n.path, parent: n });
                if (!b(e)) return e;
                let o = r.transform(e.value, a);
                if (o instanceof Promise)
                    throw Error(
                        "Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.",
                    );
                return { status: t.value, value: o };
            }
        ti.assertNever(r);
    }
}
((ew.create = (e, t, n) => new ew({ schema: e, typeName: tf.ZodEffects, effect: t, ...O(n) })),
    (ew.createWithPreprocess = (e, t, n) =>
        new ew({ schema: t, effect: { type: "preprocess", transform: e }, typeName: tf.ZodEffects, ...O(n) })));
class e_ extends E {
    _parse(e) {
        return this._getType(e) === a.undefined ? m(void 0) : this._def.innerType._parse(e);
    }
    unwrap() {
        return this._def.innerType;
    }
}
e_.create = (e, t) => new e_({ innerType: e, typeName: tf.ZodOptional, ...O(t) });
class ek extends E {
    _parse(e) {
        return this._getType(e) === a.null ? m(null) : this._def.innerType._parse(e);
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
            t.parsedType === a.undefined && (n = this._def.defaultValue()),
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
        return w(r)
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
        if (this._getType(e) !== a.nan) {
            let t = this._getOrReturnCtx(e);
            return (d(t, { code: i.invalid_type, expected: a.nan, received: t.parsedType }), p);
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
class eC extends E {
    _parse(e) {
        let { status: t, ctx: n } = this._processInputParams(e);
        if (n.common.async)
            return (async () => {
                let e = await this._def.in._parseAsync({ data: n.data, path: n.path, parent: n });
                return "aborted" === e.status
                    ? p
                    : "dirty" === e.status
                      ? (t.dirty(), y(e.value))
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
        return new eC({ in: e, out: t, typeName: tf.ZodPipeline });
    }
}
class eR extends E {
    _parse(e) {
        let t = this._def.innerType._parse(e),
            n = (e) => (b(e) && (e.value = Object.freeze(e.value)), e);
        return w(t) ? t.then((e) => n(e)) : n(t);
    }
    unwrap() {
        return this._def.innerType;
    }
}
function eA(e, t) {
    let n = "function" == typeof e ? e(t) : "string" == typeof e ? { message: e } : e;
    return "string" == typeof n ? { message: n } : n;
}
function eM(e, t = {}, n) {
    return e
        ? J.create().superRefine((r, a) => {
              var o, i;
              let u = e(r);
              if (u instanceof Promise)
                  return u.then((e) => {
                      var o, i;
                      if (!e) {
                          let e = eA(t, r),
                              u = null == (i = null != (o = e.fatal) ? o : n) || i;
                          a.addIssue({ code: "custom", ...e, fatal: u });
                      }
                  });
              if (!u) {
                  let e = eA(t, r),
                      u = null == (i = null != (o = e.fatal) ? o : n) || i;
                  a.addIssue({ code: "custom", ...e, fatal: u });
              }
          })
        : J.create();
}
eR.create = (e, t) => new eR({ innerType: e, typeName: tf.ZodReadonly, ...O(t) });
let eP = { object: ea.lazycreate };
(((to = tf || (tf = {})).ZodString = "ZodString"),
    (to.ZodNumber = "ZodNumber"),
    (to.ZodNaN = "ZodNaN"),
    (to.ZodBigInt = "ZodBigInt"),
    (to.ZodBoolean = "ZodBoolean"),
    (to.ZodDate = "ZodDate"),
    (to.ZodSymbol = "ZodSymbol"),
    (to.ZodUndefined = "ZodUndefined"),
    (to.ZodNull = "ZodNull"),
    (to.ZodAny = "ZodAny"),
    (to.ZodUnknown = "ZodUnknown"),
    (to.ZodNever = "ZodNever"),
    (to.ZodVoid = "ZodVoid"),
    (to.ZodArray = "ZodArray"),
    (to.ZodObject = "ZodObject"),
    (to.ZodUnion = "ZodUnion"),
    (to.ZodDiscriminatedUnion = "ZodDiscriminatedUnion"),
    (to.ZodIntersection = "ZodIntersection"),
    (to.ZodTuple = "ZodTuple"),
    (to.ZodRecord = "ZodRecord"),
    (to.ZodMap = "ZodMap"),
    (to.ZodSet = "ZodSet"),
    (to.ZodFunction = "ZodFunction"),
    (to.ZodLazy = "ZodLazy"),
    (to.ZodLiteral = "ZodLiteral"),
    (to.ZodEnum = "ZodEnum"),
    (to.ZodEffects = "ZodEffects"),
    (to.ZodNativeEnum = "ZodNativeEnum"),
    (to.ZodOptional = "ZodOptional"),
    (to.ZodNullable = "ZodNullable"),
    (to.ZodDefault = "ZodDefault"),
    (to.ZodCatch = "ZodCatch"),
    (to.ZodPromise = "ZodPromise"),
    (to.ZodBranded = "ZodBranded"),
    (to.ZodPipeline = "ZodPipeline"),
    (to.ZodReadonly = "ZodReadonly"));
let eD = Z.create,
    ej = q.create,
    eN = eO.create,
    eL = $.create,
    ez = V.create,
    eU = G.create,
    eI = X.create,
    eY = Q.create,
    eF = K.create,
    eW = J.create,
    eB = ee.create,
    eH = et.create,
    eZ = en.create,
    eq = er.create,
    e$ = ea.create,
    eV = ea.strictCreate,
    eG = eo.create,
    eX = eu.create,
    eQ = el.create,
    eK = es.create,
    eJ = ec.create,
    e0 = ef.create,
    e1 = ed.create,
    e2 = eh.create,
    e3 = ep.create,
    e5 = ey.create,
    e4 = ev.create,
    e6 = eg.create,
    e8 = eb.create,
    e9 = ew.create,
    e7 = e_.create,
    te = ek.create,
    tt = ew.createWithPreprocess,
    tn = eC.create;
var tr,
    ta,
    to,
    ti,
    tu,
    tl,
    ts,
    tc,
    tf,
    td = Object.freeze({
        __proto__: null,
        defaultErrorMap: l,
        setErrorMap: function (e) {
            s = e;
        },
        getErrorMap: c,
        makeIssue: f,
        EMPTY_PATH: [],
        addIssueToContext: d,
        ParseStatus: h,
        INVALID: p,
        DIRTY: y,
        OK: m,
        isAborted: v,
        isDirty: g,
        isValid: b,
        isAsync: w,
        get util() {
            return ti;
        },
        get objectUtil() {
            return tu;
        },
        ZodParsedType: a,
        getParsedType: o,
        ZodType: E,
        datetimeRegex: H,
        ZodString: Z,
        ZodNumber: q,
        ZodBigInt: $,
        ZodBoolean: V,
        ZodDate: G,
        ZodSymbol: X,
        ZodUndefined: Q,
        ZodNull: K,
        ZodAny: J,
        ZodUnknown: ee,
        ZodNever: et,
        ZodVoid: en,
        ZodArray: er,
        ZodObject: ea,
        ZodUnion: eo,
        ZodDiscriminatedUnion: eu,
        ZodIntersection: el,
        ZodTuple: es,
        ZodRecord: ec,
        ZodMap: ef,
        ZodSet: ed,
        ZodFunction: eh,
        ZodLazy: ep,
        ZodLiteral: ey,
        ZodEnum: ev,
        ZodNativeEnum: eg,
        ZodPromise: eb,
        ZodEffects: ew,
        ZodTransformer: ew,
        ZodOptional: e_,
        ZodNullable: ek,
        ZodDefault: ex,
        ZodCatch: eS,
        ZodNaN: eO,
        BRAND: eE,
        ZodBranded: eT,
        ZodPipeline: eC,
        ZodReadonly: eR,
        custom: eM,
        Schema: E,
        ZodSchema: E,
        late: eP,
        get ZodFirstPartyTypeKind() {
            return tf;
        },
        coerce: {
            string: (e) => Z.create({ ...e, coerce: !0 }),
            number: (e) => q.create({ ...e, coerce: !0 }),
            boolean: (e) => V.create({ ...e, coerce: !0 }),
            bigint: (e) => $.create({ ...e, coerce: !0 }),
            date: (e) => G.create({ ...e, coerce: !0 }),
        },
        any: eW,
        array: eq,
        bigint: eL,
        boolean: ez,
        date: eU,
        discriminatedUnion: eX,
        effect: e9,
        enum: e4,
        function: e2,
        instanceof: (e, t = { message: `Input not instance of ${e.name}` }) => eM((t) => t instanceof e, t),
        intersection: eQ,
        lazy: e3,
        literal: e5,
        map: e0,
        nan: eN,
        nativeEnum: e6,
        never: eH,
        null: eF,
        nullable: te,
        number: ej,
        object: e$,
        oboolean: () => ez().optional(),
        onumber: () => ej().optional(),
        optional: e7,
        ostring: () => eD().optional(),
        pipeline: tn,
        preprocess: tt,
        promise: e8,
        record: eJ,
        set: e1,
        strictObject: eV,
        string: eD,
        symbol: eI,
        transformer: e9,
        tuple: eK,
        undefined: eY,
        union: eG,
        unknown: eB,
        void: eZ,
        NEVER: p,
        ZodIssueCode: i,
        quotelessJson: (e) => JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:"),
        ZodError: u,
    });
n.d(t, {}, { z: td });
