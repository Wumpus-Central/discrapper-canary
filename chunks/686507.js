var l = n(582128);
let i = new Set(),
    a = null;
n.d(
    t,
    {},
    {
        N: function (e) {
            for (let t of ((a = e), [...i])) t(e);
            return a !== e;
        },
        z: function (e, t) {
            let n = l.useRef(t);
            (l.useLayoutEffect(() => {
                n.current = t;
            }),
                l.useEffect(() => {
                    if (null == e) return;
                    function t() {
                        a === e && ((a = null), n.current());
                    }
                    t();
                    let l = (n) => {
                        n === e && t();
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
