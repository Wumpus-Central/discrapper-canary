let n = Symbol.for("@ts-pattern/matcher"),
    i = Symbol.for("@ts-pattern/isVariadic"),
    a = "@ts-pattern/anonymous-select-key",
    o = (e) => !!(e && "object" == typeof e),
    s = (e) => e && !!e[n],
    l = (e, t, r) => {
        if (s(e)) {
            let { matched: i, selections: a } = e[n]().match(t);
            return (i && a && Object.keys(a).forEach((e) => r(e, a[e])), i);
        }
        if (o(e)) {
            if (!o(t)) return !1;
            if (Array.isArray(e)) {
                if (!Array.isArray(t)) return !1;
                let n = [],
                    a = [],
                    o = [];
                for (let t of e.keys()) {
                    let r = e[t];
                    s(r) && r[i] ? o.push(r) : o.length ? a.push(r) : n.push(r);
                }
                if (o.length) {
                    if (o.length > 1)
                        throw Error(
                            "Pattern error: Using `...P.array(...)` several times in a single pattern is not allowed.",
                        );
                    if (t.length < n.length + a.length) return !1;
                    let e = t.slice(0, n.length),
                        i = 0 === a.length ? [] : t.slice(-a.length),
                        s = t.slice(n.length, 0 === a.length ? 1 / 0 : -a.length);
                    return (
                        n.every((t, n) => l(t, e[n], r)) &&
                        a.every((e, t) => l(e, i[t], r)) &&
                        (0 === o.length || l(o[0], s, r))
                    );
                }
                return e.length === t.length && e.every((e, n) => l(e, t[n], r));
            }
            return Object.keys(e).every((i) => {
                let a = e[i];
                return (i in t || (s(a) && "optional" === a[n]().matcherType)) && l(a, t[i], r);
            });
        }
        return Object.is(t, e);
    },
    u = (e) => {
        var t, r, i;
        return o(e)
            ? s(e)
                ? null != (t = null == (r = (i = e[n]()).getSelectionKeys) ? void 0 : r.call(i))
                    ? t
                    : []
                : Array.isArray(e)
                  ? c(e, u)
                  : c(Object.values(e), u)
            : [];
    },
    c = (e, t) => e.reduce((e, r) => e.concat(t(r)), []);
function d(e) {
    return Object.assign(e, {
        optional: () => f(e),
        and: (t) => h(e, t),
        or: (t) => p(e, t),
        select: (t) => (void 0 === t ? g(e) : g(t, e)),
    });
}
function f(e) {
    return d({
        [n]: () => ({
            match: (t) => {
                let r = {},
                    n = (e, t) => {
                        r[e] = t;
                    };
                return void 0 === t
                    ? (u(e).forEach((e) => n(e, void 0)), { matched: !0, selections: r })
                    : { matched: l(e, t, n), selections: r };
            },
            getSelectionKeys: () => u(e),
            matcherType: "optional",
        }),
    });
}
function h(...e) {
    return d({
        [n]: () => ({
            match: (t) => {
                let r = {},
                    n = (e, t) => {
                        r[e] = t;
                    };
                return { matched: e.every((e) => l(e, t, n)), selections: r };
            },
            getSelectionKeys: () => c(e, u),
            matcherType: "and",
        }),
    });
}
function p(...e) {
    return d({
        [n]: () => ({
            match: (t) => {
                let r = {},
                    n = (e, t) => {
                        r[e] = t;
                    };
                return (c(e, u).forEach((e) => n(e, void 0)), { matched: e.some((e) => l(e, t, n)), selections: r });
            },
            getSelectionKeys: () => c(e, u),
            matcherType: "or",
        }),
    });
}
function m(e) {
    return { [n]: () => ({ match: (t) => ({ matched: !!e(t) }) }) };
}
function g(...e) {
    let t = "string" == typeof e[0] ? e[0] : void 0,
        r = 2 === e.length ? e[1] : "string" == typeof e[0] ? void 0 : e[0];
    return d({
        [n]: () => ({
            match: (e) => {
                let n = { [null != t ? t : a]: e };
                return {
                    matched:
                        void 0 === r ||
                        l(r, e, (e, t) => {
                            n[e] = t;
                        }),
                    selections: n,
                };
            },
            getSelectionKeys: () => [null != t ? t : a].concat(void 0 === r ? [] : u(r)),
        }),
    });
}
function y(e) {
    return "number" == typeof e;
}
function v(e) {
    return "string" == typeof e;
}
function b(e) {
    return "bigint" == typeof e;
}
let _ = d(
        m(function (e) {
            return !0;
        }),
    ),
    w = (e) =>
        Object.assign(d(e), {
            startsWith: (t) =>
                w(
                    h(
                        e,
                        m((e) => v(e) && e.startsWith(t)),
                    ),
                ),
            endsWith: (t) =>
                w(
                    h(
                        e,
                        m((e) => v(e) && e.endsWith(t)),
                    ),
                ),
            minLength: (t) =>
                w(
                    h(
                        e,
                        m((e) => v(e) && e.length >= t),
                    ),
                ),
            maxLength: (t) =>
                w(
                    h(
                        e,
                        m((e) => v(e) && e.length <= t),
                    ),
                ),
            includes: (t) =>
                w(
                    h(
                        e,
                        m((e) => v(e) && e.includes(t)),
                    ),
                ),
            regex: (t) =>
                w(
                    h(
                        e,
                        m((e) => v(e) && !!e.match(t)),
                    ),
                ),
        }),
    E = w(m(v)),
    x = (e, t) => m((r) => y(r) && e <= r && t >= r),
    T = (e) => m((t) => y(t) && t < e),
    C = (e) => m((t) => y(t) && t > e),
    P = (e) => m((t) => y(t) && t <= e),
    S = (e) => m((t) => y(t) && t >= e),
    k = () => m((e) => y(e) && Number.isInteger(e)),
    A = () => m((e) => y(e) && Number.isFinite(e)),
    M = () => m((e) => y(e) && e > 0),
    R = () => m((e) => y(e) && e < 0),
    O = (e) =>
        Object.assign(d(e), {
            between: (t, r) => O(h(e, x(t, r))),
            lt: (t) => O(h(e, T(t))),
            gt: (t) => O(h(e, C(t))),
            lte: (t) => O(h(e, P(t))),
            gte: (t) => O(h(e, S(t))),
            int: () => O(h(e, k())),
            finite: () => O(h(e, A())),
            positive: () => O(h(e, M())),
            negative: () => O(h(e, R())),
        }),
    I = O(m(y)),
    D = (e, t) => m((r) => b(r) && e <= r && t >= r),
    L = (e) => m((t) => b(t) && t < e),
    N = (e) => m((t) => b(t) && t > e),
    F = (e) => m((t) => b(t) && t <= e),
    j = (e) => m((t) => b(t) && t >= e),
    V = () => m((e) => b(e) && e > 0),
    B = () => m((e) => b(e) && e < 0),
    U = (e) =>
        Object.assign(d(e), {
            between: (t, r) => U(h(e, D(t, r))),
            lt: (t) => U(h(e, L(t))),
            gt: (t) => U(h(e, N(t))),
            lte: (t) => U(h(e, F(t))),
            gte: (t) => U(h(e, j(t))),
            positive: () => U(h(e, V())),
            negative: () => U(h(e, B())),
        }),
    $ = U(m(b)),
    W = d(
        m(function (e) {
            return "boolean" == typeof e;
        }),
    ),
    H = d(
        m(function (e) {
            return "symbol" == typeof e;
        }),
    ),
    z = d(
        m(function (e) {
            return null == e;
        }),
    ),
    K = { matched: !1, value: void 0 };
class G {
    constructor(e, t) {
        ((this.input = void 0), (this.state = void 0), (this.input = e), (this.state = t));
    }
    with(...e) {
        let t;
        if (this.state.matched) return this;
        let r = e[e.length - 1],
            n = [e[0]];
        3 === e.length && "function" == typeof e[1]
            ? (n.push(e[0]), (t = e[1]))
            : e.length > 2 && n.push(...e.slice(1, e.length - 1));
        let i = !1,
            o = {},
            s = (e, t) => {
                ((i = !0), (o[e] = t));
            },
            u =
                n.some((e) => l(e, this.input, s)) && (!t || t(this.input))
                    ? { matched: !0, value: r(i ? (a in o ? o[a] : o) : this.input, this.input) }
                    : K;
        return new G(this.input, u);
    }
    when(e, t) {
        if (this.state.matched) return this;
        let r = !!e(this.input);
        return new G(this.input, r ? { matched: !0, value: t(this.input, this.input) } : K);
    }
    otherwise(e) {
        return this.state.matched ? this.state.value : e(this.input);
    }
    exhaustive() {
        return this.run();
    }
    run() {
        let e;
        if (this.state.matched) return this.state.value;
        try {
            e = JSON.stringify(this.input);
        } catch (t) {
            e = this.input;
        }
        throw Error(`Pattern matching error: no pattern matches value ${e}`);
    }
    returnType() {
        return this;
    }
}
r.d(
    t,
    {},
    {
        P: {
            __proto__: null,
            matcher: n,
            optional: f,
            array: function (...e) {
                return (function e(t) {
                    return Object.assign(
                        Object.assign(t, {
                            *[Symbol.iterator]() {
                                yield Object.assign(t, { [i]: !0 });
                            },
                        }),
                        { optional: () => e(f(t)), select: (r) => e(void 0 === r ? g(t) : g(r, t)) },
                    );
                })({
                    [n]: () => ({
                        match: (t) => {
                            if (!Array.isArray(t)) return { matched: !1 };
                            if (0 === e.length) return { matched: !0 };
                            let r = e[0],
                                n = {};
                            if (0 === t.length)
                                return (
                                    u(r).forEach((e) => {
                                        n[e] = [];
                                    }),
                                    { matched: !0, selections: n }
                                );
                            let i = (e, t) => {
                                n[e] = (n[e] || []).concat([t]);
                            };
                            return { matched: t.every((e) => l(r, e, i)), selections: n };
                        },
                        getSelectionKeys: () => (0 === e.length ? [] : u(e[0])),
                    }),
                });
            },
            set: function (...e) {
                return d({
                    [n]: () => ({
                        match: (t) => {
                            if (!(t instanceof Set)) return { matched: !1 };
                            let r = {};
                            if (0 === t.size) return { matched: !0, selections: r };
                            if (0 === e.length) return { matched: !0 };
                            let n = (e, t) => {
                                    r[e] = (r[e] || []).concat([t]);
                                },
                                i = e[0];
                            return {
                                matched: ((e, t) => {
                                    for (let r of e) if (!t(r)) return !1;
                                    return !0;
                                })(t, (e) => l(i, e, n)),
                                selections: r,
                            };
                        },
                        getSelectionKeys: () => (0 === e.length ? [] : u(e[0])),
                    }),
                });
            },
            map: function (...e) {
                return d({
                    [n]: () => ({
                        match: (t) => {
                            var r;
                            if (!(t instanceof Map)) return { matched: !1 };
                            let n = {};
                            if (0 === t.size) return { matched: !0, selections: n };
                            let i = (e, t) => {
                                n[e] = (n[e] || []).concat([t]);
                            };
                            if (0 === e.length) return { matched: !0 };
                            if (1 === e.length)
                                throw Error(
                                    `\`P.map\` wasn't given enough arguments. Expected (key, value), received ${null == (r = e[0]) ? void 0 : r.toString()}`,
                                );
                            let [a, o] = e;
                            return {
                                matched: ((e, t) => {
                                    for (let [r, n] of e.entries()) if (!t(n, r)) return !1;
                                    return !0;
                                })(t, (e, t) => {
                                    let r = l(a, t, i),
                                        n = l(o, e, i);
                                    return r && n;
                                }),
                                selections: n,
                            };
                        },
                        getSelectionKeys: () => (0 === e.length ? [] : [...u(e[0]), ...u(e[1])]),
                    }),
                });
            },
            intersection: h,
            union: p,
            not: function (e) {
                return d({
                    [n]: () => ({
                        match: (t) => ({ matched: !l(e, t, () => {}) }),
                        getSelectionKeys: () => [],
                        matcherType: "not",
                    }),
                });
            },
            when: m,
            select: g,
            any: _,
            _: _,
            string: E,
            between: x,
            lt: T,
            gt: C,
            lte: P,
            gte: S,
            int: k,
            finite: A,
            positive: M,
            negative: R,
            number: I,
            betweenBigInt: D,
            ltBigInt: L,
            gtBigInt: N,
            lteBigInt: F,
            gteBigInt: j,
            positiveBigInt: V,
            negativeBigInt: B,
            bigint: $,
            boolean: W,
            symbol: H,
            nullish: z,
            instanceOf: function (e) {
                return d(m((t) => t instanceof e));
            },
            shape: function (e) {
                return d(
                    m(
                        (function (...e) {
                            if (1 === e.length) {
                                let [t] = e;
                                return (e) => l(t, e, () => {});
                            }
                            if (2 === e.length) {
                                let [t, r] = e;
                                return l(t, r, () => {});
                            }
                            throw Error(
                                `isMatching wasn't given the right number of arguments: expected 1 or 2, received ${e.length}.`,
                            );
                        })(e),
                    ),
                );
            },
        },
        YW: function (e) {
            return new G(e, K);
        },
    },
);
