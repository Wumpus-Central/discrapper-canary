let r;
var s = t(81143),
    n = t(225004);
let a = new Map(),
    o = new Map(),
    i = new Set(),
    c = Promise.resolve(),
    p = 0;
function h(e) {
    let l = a.get(e);
    if (null != l) return l;
    if (!(e in s.pb)) {
        let l = Promise.resolve(null);
        return (a.set(e, l), l);
    }
    let t = p;
    return (
        (c = (l = c
            .then(async () => {
                let l = await (null == r &&
                    (r = Promise.resolve()
                        .then(() => (0, n.o)(() => (0, s.A)()))
                        .catch(() => null)
                        .then((e) => (null == e && (r = void 0), e))),
                r);
                return null == l ? null : (0, n.o)(() => l.loadGrammar(s.pb[e]));
            })
            .then((l) => {
                if (t !== p) return null;
                if (null == l) return (a.delete(e), o.delete(e), null);
                for (let t of (o.set(e, l), i)) t(e);
                return l;
            })
            .catch(() => (t !== p || (a.delete(e), o.delete(e)), null))).then(
            () => {},
            () => {},
        )),
        a.set(e, l),
        l
    );
}
t.d(
    l,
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
