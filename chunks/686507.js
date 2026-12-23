var l = t(582128);
let i = new Set(),
    a = null;
t.d(
    n,
    {},
    {
        N: function (e) {
            for (let n of ((a = e), [...i])) n(e);
            return a !== e;
        },
        z: function (e, n) {
            let t = l.useRef(n);
            (l.useLayoutEffect(() => {
                t.current = n;
            }),
                l.useEffect(() => {
                    if (null == e) return;
                    function n() {
                        a === e && ((a = null), t.current());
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
