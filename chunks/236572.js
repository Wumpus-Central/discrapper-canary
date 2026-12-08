let r;
var s = l(81143),
    n = l(225004);
let a = new Map(),
    o = new Map(),
    i = new Set(),
    c = Promise.resolve(),
    p = 0;
function h(e) {
    let t = a.get(e);
    if (null != t) return t;
    if (!(e in s.pb)) {
        let t = Promise.resolve(null);
        return (a.set(e, t), t);
    }
    let l = p;
    return (
        (c = (t = c
            .then(async () => {
                let t = await (null == r &&
                    (r = Promise.resolve()
                        .then(() => (0, n.o)(() => (0, s.A)()))
                        .catch(() => null)
                        .then((e) => (null == e && (r = void 0), e))),
                r);
                return null == t ? null : (0, n.o)(() => t.loadGrammar(s.pb[e]));
            })
            .then((t) => {
                if (l !== p) return null;
                if (null == t) return (a.delete(e), o.delete(e), null);
                for (let l of (o.set(e, t), i)) l(e);
                return t;
            })
            .catch(() => (l !== p || (a.delete(e), o.delete(e)), null))).then(
            () => {},
            () => {},
        )),
        a.set(e, t),
        t
    );
}
l.d(
    t,
    {},
    {
        W6: function () {
            (p++, (r = void 0), a.clear(), o.clear());
        },
        gf: function (e) {
            return (i.add(e), () => i.delete(e));
        },
        k3: function (e) {
            return h(e);
        },
        vo: function (e) {
            return o.has(e) ? (o.get(e) ?? null) : (h(e), null);
        },
    },
);
