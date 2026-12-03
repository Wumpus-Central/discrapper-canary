var r = t(635377),
    l = t.n(r),
    i = t(236572);
function u(e) {
    return (n) => {
        try {
            return e(n);
        } catch (e) {
            throw (e instanceof WebAssembly.RuntimeError && (a.clear(), (0, i.W6)()), e);
        }
    };
}
function o(e) {
    return {
        highlightToSpans: u((n) => {
            let t = e.createSession();
            try {
                t.setText(
                    n.endsWith("\n")
                        ? n
                        : `${n}
`,
                );
                let { spans: e, missingInjections: r } = t.highlightToSpans();
                return { spans: e, missingInjections: r.sort() };
            } finally {
                t.free();
            }
        }),
        highlightToHtml: u((n) => {
            let t = e.createSession();
            try {
                t.setText(
                    n.endsWith("\n")
                        ? n
                        : `${n}
`,
                );
                let { html: e, missingInjections: r } = t.highlightToHtml();
                return { html: e, missingInjections: r.sort() };
            } finally {
                t.free();
            }
        }),
    };
}
let a = new Map();
function s(e) {
    let n = a.get(e);
    return (
        null == n &&
            ((n = (async function (e) {
                try {
                    let n = await (0, i.k3)(e);
                    return null == n ? null : o(n);
                } catch {
                    return null;
                }
            })(e)),
            a.set(e, n)),
        n
    );
}
t.d(
    n,
    {},
    {
        $z: function (e) {
            return Promise.all(Array.from(e, s)).then((e) => e.some((e) => null != e));
        },
        F: function (e) {
            let n = (0, i.vo)(e);
            return null != n ? o(n) : null;
        },
        Gn: function () {
            let e = new (l())({ max: 256 });
            return (n) => {
                let t = e.get(n) ?? 0;
                return !(t >= 3) && (e.set(n, t + 1), !0);
            };
        },
        Q4: function (e) {
            return (0, i.gf)(e);
        },
        W9: s,
    },
);
