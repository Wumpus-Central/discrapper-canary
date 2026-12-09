var l = t(582128);
let i = new Set(),
    u = null;
t.d(
    n,
    {},
    {
        N: function (e) {
            for (let n of ((u = e), [...i])) n(e);
            return u !== e;
        },
        z: function (e, n) {
            let t = l.useRef(n);
            (l.useLayoutEffect(() => {
                t.current = n;
            }),
                l.useEffect(() => {
                    if (null == e) return;
                    function n() {
                        u === e && ((u = null), t.current());
                    }
                    n();
                    let l = (t) => {
                        t === e && n();
                    };
                    return (
                        i.add(l),
                        () => {
                            i.delete(l);
                        }
                    );
                }, [e]));
        },
    },
);
