var t = l(582128);
let i = new Set(),
    a = null;
l.d(
    n,
    {},
    {
        N: function (e) {
            for (let n of ((a = e), [...i])) n(e);
            return a !== e;
        },
        z: function (e, n) {
            let l = t.useRef(n);
            (t.useLayoutEffect(() => {
                l.current = n;
            }),
                t.useEffect(() => {
                    if (null == e) return;
                    function n() {
                        a === e && ((a = null), l.current());
                    }
                    n();
                    let t = (l) => {
                        l === e && n();
                    };
                    return (
                        i.add(t),
                        () => {
                            i.delete(t);
                        }
                    );
                }, [e]));
        },
    },
);
