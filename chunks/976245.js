let n = (e) => {
    let t,
        r = new Set(),
        n = (e, n) => {
            let i = "function" == typeof e ? e(t) : e;
            if (!Object.is(i, t)) {
                let e = t;
                ((t = (null != n ? n : "object" != typeof i || null === i) ? i : Object.assign({}, t, i)),
                    r.forEach((r) => r(t, e)));
            }
        },
        i = () => t,
        a = { setState: n, getState: i, getInitialState: () => o, subscribe: (e) => (r.add(e), () => r.delete(e)) },
        o = (t = e(n, i, a));
    return a;
};
r.d(t, {}, { y: (e) => (e ? n(e) : n) });
