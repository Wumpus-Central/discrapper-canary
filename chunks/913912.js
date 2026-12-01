(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.default = class {
        refine(e, t) {
            if (t.length < 2) return t;
            let r = [],
                n = t[0];
            for (let i = 1; i < t.length; i++) {
                let a = t[i];
                if (a.index >= n.index + n.text.length) {
                    (r.push(n), (n = a));
                    continue;
                }
                let o = null,
                    s = null;
                (a.text.length > n.text.length ? ((o = a), (s = n)) : ((o = n), (s = a)),
                    e.debug(() => {
                        console.log(`${this.constructor.name} remove ${s} by ${o}`);
                    }),
                    (n = o));
            }
            return (null != n && r.push(n), r);
        }
    }));
