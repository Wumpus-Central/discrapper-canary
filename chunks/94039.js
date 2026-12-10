l.d(n, { A: () => a });
var t = l(582128),
    i = l(435558),
    r = l.n(i);
function a(e) {
    let { enabled: n, isInteracting: l, items: i, preload: a } = e,
        [s, u] = t.useState(null),
        o = t.useRef(null),
        d = t.useRef(a);
    return (
        t.useEffect(() => {
            d.current = a;
        }, [a]),
        t.useEffect(() => {
            if (!n || 0 === i.length || null != o.current) return;
            let e = (function (e) {
                let { shuffle: n = r().shuffle, maxSize: l = 25 } =
                        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    t = n(e).slice(0, l),
                    i = 0;
                return {
                    current: () => (0 === t.length ? null : t[i % t.length]),
                    advance: () => {
                        0 !== t.length && (i = (i + 1) % t.length);
                    },
                    get size() {
                        return t.length;
                    },
                };
            })(i);
            o.current = e;
            let l = e.current();
            null != l && d.current?.(l);
        }, [n, i]),
        t.useEffect(() => {
            let e = o.current;
            if (!n || !l || null == e) return void u(null);
            (u(e.current()), e.advance());
            let t = e.current();
            null != t && d.current?.(t);
        }, [l]),
        n && l ? s : null
    );
}
