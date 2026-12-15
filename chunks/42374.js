var l = n(192308),
    a = n(21974);
let s = new Map();
(l.re.subscribe((e) => {
    for (let [t, n] of s) {
        for (let l of n) e[t]?.some((e) => e.key === l) || n.delete(l);
        0 === n.size && s.delete(t);
    }
}),
    n.d(
        t,
        {},
        {
            p: function (e, t, n) {
                if (!l.re.getState()[n]?.some((e) => e.key === t)) return;
                let o = s.get(n);
                (null == o && ((o = new Set()), s.set(n, o)), o.has(t) || (o.add(t), (0, a.Qe)(e)));
            },
        },
    ));
