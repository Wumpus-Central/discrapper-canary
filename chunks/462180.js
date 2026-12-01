let n = (e, t) => {
    let r = e instanceof Map ? e : new Map(e.entries()),
        n = t instanceof Map ? t : new Map(t.entries());
    if (r.size !== n.size) return !1;
    for (let [e, t] of r) if (!n.has(e) || !Object.is(t, n.get(e))) return !1;
    return !0;
};
r.d(
    t,
    {},
    {
        x: function (e, t) {
            if (Object.is(e, t)) return !0;
            if (
                "object" != typeof e ||
                null === e ||
                "object" != typeof t ||
                null === t ||
                Object.getPrototypeOf(e) !== Object.getPrototypeOf(t)
            )
                return !1;
            if (Symbol.iterator in e && Symbol.iterator in t) {
                if ("entries" in e && "entries" in t) return n(e, t);
                let r = e[Symbol.iterator](),
                    i = t[Symbol.iterator](),
                    a = r.next(),
                    o = i.next();
                for (; !a.done && !o.done;) {
                    if (!Object.is(a.value, o.value)) return !1;
                    ((a = r.next()), (o = i.next()));
                }
                return !!a.done && !!o.done;
            }
            return n({ entries: () => Object.entries(e) }, { entries: () => Object.entries(t) });
        },
    },
);
