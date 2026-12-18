let i;
n.d(t, { Gn: () => m, W9: () => I, F: () => g, $z: () => p, Q4: () => T });
var r = n(635377),
    a = n.n(r),
    s = n(342811),
    l = n(225004);
let o = new Map(),
    d = new Map(),
    u = new Set(),
    c = Promise.resolve(),
    _ = 0;
function E(e) {
    let t = o.get(e);
    if (null != t) return t;
    if (!(e in s.pb)) {
        let t = Promise.resolve(null);
        return (o.set(e, t), t);
    }
    let n = _;
    return (
        (c = (t = c
            .then(async () => {
                let t = await (null == i &&
                    (i = Promise.resolve()
                        .then(() => (0, l.o)(() => (0, s.A)()))
                        .catch(() => null)
                        .then((e) => (null == e && (i = void 0), e))),
                i);
                return null == t ? null : (0, l.o)(() => t.loadGrammar(s.pb[e]));
            })
            .then((t) => {
                if (n !== _) return null;
                if (null == t) return (o.delete(e), d.delete(e), null);
                for (let n of (d.set(e, t), u)) n(e);
                return t;
            })
            .catch(() => (n !== _ || (o.delete(e), d.delete(e)), null))).then(
            () => {},
            () => {},
        )),
        o.set(e, t),
        t
    );
}
function f(e) {
    return (t) => {
        try {
            return e(t);
        } catch (e) {
            throw (e instanceof WebAssembly.RuntimeError && (h.clear(), _++, (i = void 0), o.clear(), d.clear()), e);
        }
    };
}
function A(e) {
    return {
        highlightToSpans: f((t) => {
            let n = e.createSession();
            try {
                n.setText(
                    t.endsWith("\n")
                        ? t
                        : `${t}
`,
                );
                let { spans: e, missingInjections: i } = n.highlightToSpans();
                return { spans: e, missingInjections: i.sort() };
            } finally {
                n.free();
            }
        }),
        highlightToHtml: f((t) => {
            let n = e.createSession();
            try {
                n.setText(
                    t.endsWith("\n")
                        ? t
                        : `${t}
`,
                );
                let { html: e, missingInjections: i } = n.highlightToHtml();
                return { html: e, missingInjections: i.sort() };
            } finally {
                n.free();
            }
        }),
    };
}
let h = new Map();
function I(e) {
    let t = h.get(e);
    return (
        null == t &&
            ((t = (async function (e) {
                try {
                    let t = await E(e);
                    return null == t ? null : A(t);
                } catch {
                    return null;
                }
            })(e)),
            h.set(e, t)),
        t
    );
}
function p(e) {
    return Promise.all(Array.from(e, I)).then((e) => e.some((e) => null != e));
}
function m() {
    let e = new (a())({ max: 256 });
    return (t) => {
        let n = e.get(t) ?? 0;
        return !(n >= 3) && (e.set(t, n + 1), !0);
    };
}
function g(e) {
    let t = d.has(e) ? (d.get(e) ?? null) : (E(e), null);
    return null != t ? A(t) : null;
}
function T(e) {
    return (u.add(e), () => u.delete(e));
}
