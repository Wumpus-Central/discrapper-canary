((t.MergingRefiner = t.Filter = void 0),
    (t.Filter = class {
        refine(e, t) {
            return t.filter((t) => this.isValid(e, t));
        }
    }),
    (t.MergingRefiner = class {
        refine(e, t) {
            if (t.length < 2) return t;
            let r = [],
                n = t[0],
                i = null;
            for (let a = 1; a < t.length; a++) {
                i = t[a];
                let o = e.text.substring(n.index + n.text.length, i.index);
                if (this.shouldMergeResults(o, n, i, e)) {
                    let t = n,
                        r = i,
                        a = this.mergeResults(o, t, r, e);
                    (e.debug(() => {
                        console.log(`${this.constructor.name} merged ${t} and ${r} into ${a}`);
                    }),
                        (n = a));
                } else (r.push(n), (n = i));
            }
            return (null != n && r.push(n), r);
        }
    }));
