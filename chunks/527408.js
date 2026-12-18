var s = r(941128),
    n = r(64732);
r.d(
    t,
    {},
    {
        $: class {
            names;
            membersByName = new Map();
            namesByMember = new Map();
            update(e) {
                let t = new Set();
                if (e === this.names) return t;
                for (let r of new Set([...Object.keys(this.names ?? {}), ...Object.keys(e ?? {})])) {
                    let a = this.names?.[r],
                        l = e?.[r];
                    if (a === l) continue;
                    for (let e of (t.add(r), this.membersByName.get(r) ?? [])) {
                        t.add(e);
                        let s = this.namesByMember.get(e);
                        (s?.delete(r), s?.size === 0 && this.namesByMember.delete(e));
                    }
                    if ((this.membersByName.delete(r), null == l)) continue;
                    let i = l.memberKeys ?? (0, n.o)(r, l.signature);
                    for (let e of (this.membersByName.set(r, i), i)) {
                        if ((t.add(e), !(0, s.dM)(l))) continue;
                        let n = this.namesByMember.get(e);
                        (null == n && ((n = new Set()), this.namesByMember.set(e, n)), n.add(r));
                    }
                }
                return ((this.names = e), t);
            }
            hasHistory(e) {
                return (0, s.dM)(this.names?.[e]) || this.namesByMember.has(e);
            }
            resolve(e) {
                let t = (0, s.RU)(e),
                    r = t.find((e) => (0, s.dM)(this.names?.[e]));
                if (null != r) return r;
                let n = new Map();
                for (let e of t) for (let t of this.namesByMember.get(e) ?? []) n.set(t, (n.get(t) ?? 0) + 1);
                let a = [...n].sort((e, t) => {
                    let [r, s] = e,
                        [n, a] = t,
                        l = a - s;
                    return 0 !== l ? l : r.localeCompare(n);
                });
                return a[0]?.[0] ?? t.find((e) => this.names?.[e] != null) ?? t[0] ?? e.id;
            }
        },
    },
);
