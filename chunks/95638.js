var n = r(677654),
    i = r(559550),
    a = r(60808),
    o = r(582128);
let s = new WeakMap();
function l(e, t) {
    let r;
    return (t && i.B.getGlobalDictionaryForPackage(t)) || ((r = s.get(e)) || ((r = new (0, i.B)(e)), s.set(e, r)), r);
}
r.d(
    t,
    {},
    {
        e: l,
        o: function (e, t) {
            let { locale: r } = (0, n.Y)(),
                i = l(e, t);
            return (0, o.useMemo)(() => new (0, a.J)(r, i), [r, i]);
        },
    },
);
