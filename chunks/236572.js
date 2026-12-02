let r;
var s = t(476767);
let n = new Map(),
    a = new Map(),
    o = new Set(),
    i = Promise.resolve(),
    c = 0;
function p(e) {
    let l = n.get(e);
    if (null != l) return l;
    if (!(e in s.pb)) {
        let l = Promise.resolve(null);
        return (n.set(e, l), l);
    }
    let t = c;
    return (
        (i = (l = i
            .then(async () => {
                let l = await (null == r &&
                    (r = Promise.resolve()
                        .then(() => (0, s.A)())
                        .catch(() => null)
                        .then((e) => (null == e && (r = void 0), e))),
                r);
                return null == l ? null : l.loadGrammar(s.pb[e]);
            })
            .then((l) => {
                if (t !== c) return null;
                if (null == l) return (n.delete(e), a.delete(e), null);
                for (let t of (a.set(e, l), o)) t(e);
                return l;
            })
            .catch(() => (t !== c || (n.delete(e), a.delete(e)), null))).then(
            () => {},
            () => {},
        )),
        n.set(e, l),
        l
    );
}
t.d(
    l,
    {},
    {
        W6: function () {
            (c++, (r = void 0), n.clear(), a.clear());
        },
        gf: function (e) {
            return (o.add(e), () => o.delete(e));
        },
        k3: function (e) {
            return p(e);
        },
        vo: function (e) {
            return a.has(e) ? (a.get(e) ?? null) : (p(e), null);
        },
    },
);
