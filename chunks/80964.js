var r = t(390474);
let l = /^[a-z0-9_+\-.#]+$/,
    i = r.K,
    u = r.s,
    o = new Set([...u, ...Object.keys(i)]);
t.d(
    n,
    {},
    {
        No: o,
        py: function (e) {
            if (null == e) return;
            let n = e.toLowerCase();
            if (!l.test(n)) return;
            if (u.has(n)) return n;
            let t = i[n];
            if (null != t && u.has(t)) return t;
        },
    },
);
