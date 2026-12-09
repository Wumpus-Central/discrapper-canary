var l = t(192308),
    n = t(21974);
let i = new Map();
(l.re.subscribe((e) => {
    for (let [a, t] of i) {
        for (let l of t) e[a]?.some((e) => e.key === l) || t.delete(l);
        0 === t.size && i.delete(a);
    }
}),
    t.d(
        a,
        {},
        {
            p: function (e, a, t) {
                if (!l.re.getState()[t]?.some((e) => e.key === a)) return;
                let s = i.get(t);
                (null == s && ((s = new Set()), i.set(t, s)), s.has(a) || (s.add(a), (0, n.Q)(e)));
            },
        },
    ));
