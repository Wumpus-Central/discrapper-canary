let r, a, l;
(e.d(n, { loadGrammarInventory: () => p, loadHighlighter: () => b }), e(205816));
var i = e(237996),
    s = e.n(i);
(e(393431), e(532706), e(42231), e(232424), e(949626), e(767709), e(65162), e(321073));
let o = [
        "comment",
        "string",
        "string.escape",
        "number",
        "keyword",
        "operator",
        "punctuation",
        "function",
        "function.call",
        "type",
        "constant",
        "parameter",
        "property",
        "tag",
        "attribute",
        "macro",
        "meta",
        "namespace",
        "builtin",
        "error",
    ],
    h = ["unknown-language", "too-large", "invalid-utf8"];
function u(t) {
    return (r ??= new TextEncoder()).encode(t);
}
class c {
    exports;
    constructor(t) {
        this.exports = t;
    }
    static async load(t) {
        return new c(
            (t instanceof WebAssembly.Module
                ? await WebAssembly.instantiate(t)
                : (await WebAssembly.instantiate(t)).instance
            ).exports,
        );
    }
    loadGrammar(t) {
        let n = t instanceof Uint8Array ? t : new Uint8Array(t);
        g(this.call(n, (t, n) => this.exports.hl_load_grammar(t, n)));
    }
    setLoadable(t) {
        let n = u([...t].join("\n"));
        g(this.call(n, (t, n) => this.exports.hl_set_loadable(t, n)));
    }
    call(t, n) {
        let { exports: e } = this,
            r = e.hl_alloc(t.length);
        try {
            return (new Uint8Array(e.memory.buffer, r, t.length).set(t), n(r, t.length));
        } finally {
            e.hl_free(r, t.length);
        }
    }
    highlight(t, n) {
        let e,
            r,
            { exports: l } = this,
            i = u(t),
            s = u(n),
            c = l.hl_alloc(i.length);
        try {
            ((e = l.hl_alloc(s.length)),
                new Uint8Array(l.memory.buffer, c, i.length).set(i),
                new Uint8Array(l.memory.buffer, e, s.length).set(s),
                (r = l.hl_highlight(c, i.length, e, s.length)));
        } finally {
            (l.hl_free(c, i.length), null != e && l.hl_free(e, s.length));
        }
        return (function (t, n) {
            function e(e) {
                return t.getUint32(n + 4 * e, !0);
            }
            let r = e(0);
            if (0 !== r) {
                let t = h[r - 1];
                if (null == t) throw Error(`syntax-highlighting: unknown status ${r}`);
                return { status: t };
            }
            let l = e(1),
                i = Array(l);
            for (let t = 0; t < l; t++) {
                let n = 6 + 3 * t,
                    r = o[e(n + 2)];
                if (null == r) throw Error(`syntax-highlighting: unknown class ${e(n + 2)}`);
                i[t] = { start: e(n), end: e(n + 1), className: r };
            }
            let s = e(5),
                u = Array(s),
                c = 6 + 3 * l;
            for (let r = 0; r < s; r++) {
                var g;
                let l = e(c);
                ((u[r] = ((g = new Uint8Array(t.buffer, n + (c + 1) * 4, l)), (a ??= new TextDecoder()).decode(g))),
                    (c += 1 + Math.ceil(l / 4)));
            }
            return { status: "ok", spans: i, stats: { bytes: e(2), ops: e(3) + 0x100000000 * e(4) }, missing: u };
        })(new DataView(l.memory.buffer), r);
    }
}
function g(t) {
    if (4 === t) throw Error("syntax-highlighting: invalid grammar");
    if (3 === t) throw Error("syntax-highlighting: invalid UTF-8");
    if (5 === t) throw Error("syntax-highlighting: too many grammars");
    if (0 !== t) throw Error(`syntax-highlighting: unknown status ${t}`);
}
var f = e(225004);
let m = {
    comment: "c",
    string: "s",
    "string.escape": "se",
    number: "n",
    keyword: "k",
    operator: "o",
    punctuation: null,
    function: "f",
    "function.call": "fc",
    type: "t",
    constant: null,
    parameter: null,
    property: "pr",
    tag: "t",
    attribute: "at",
    macro: "ns",
    meta: "at",
    namespace: "ns",
    builtin: "fb",
    error: "er",
};
function y(t) {
    return (0, f.o)(() =>
        (async function (t) {
            let n = await fetch(t);
            if (!n.ok) throw Error(`Syntax highlighting asset request failed: ${n.status}`);
            return n.arrayBuffer();
        })(t),
    );
}
async function p() {
    let { grammarUrls: t } = await e.e(898970).then(e.bind(e, 265953));
    return new Set(Object.keys(t));
}
let w = 0;
function d(t, n, e) {
    t instanceof WebAssembly.RuntimeError && l === n && ((l = void 0), e());
}
async function b(t, n) {
    let r = (function () {
            if (null == l) {
                let t = ++w;
                l = (async () => {
                    try {
                        return await (async function () {
                            let { runtimeUrl: t, grammarUrls: n } = await e.e(898970).then(e.bind(e, 265953)),
                                r = await c.load(await y(t));
                            return (r.setLoadable(Object.keys(n)), { runtime: r, grammarUrls: n });
                        })();
                    } catch (n) {
                        throw (t === w && (l = void 0), n);
                    }
                })();
            }
            return l;
        })(),
        { runtime: a, grammarUrls: i } = await r;
    if (!Object.hasOwn(i, t)) return null;
    let o = await y(i[t]);
    try {
        a.loadGrammar(o);
    } catch (t) {
        throw (d(t, r, n), t);
    }
    function h(e) {
        return (l) => {
            let i;
            try {
                i = a.highlight(t, l);
            } catch (t) {
                throw (d(t, r, n), t);
            }
            return "ok" === i.status ? e(l, i.spans, i.missing) : null;
        };
    }
    return {
        highlightToHtml: h((t, n, e) => ({
            html: (function (t, n) {
                let e = [],
                    r = 0;
                for (let a of n)
                    a.start < r ||
                        (a.start > r && e.push({ text: t.slice(r, a.start), className: null }),
                        e.push({ text: t.slice(a.start, a.end), className: a.className }),
                        (r = a.end));
                return (r < t.length && e.push({ text: t.slice(r), className: null }), e);
            })(t, n)
                .map((t) => {
                    let { text: n, className: e } = t,
                        r = null == e ? null : m[e];
                    return null == r
                        ? s()(n)
                        : n
                              .split("\n")
                              .map((t) => (0 === t.length ? "" : `<a-${r}>${s()(t)}</a-${r}>`))
                              .join("\n");
                })
                .join(""),
            missingInjections: e,
        })),
        highlightToSpans: h((t, n, e) => ({
            spans: n.flatMap((t) => {
                let { start: n, end: e, className: r } = t,
                    a = m[r];
                return null == a ? [] : [{ start: n, end: e, tag: a }];
            }),
            missingInjections: e,
        })),
    };
}
