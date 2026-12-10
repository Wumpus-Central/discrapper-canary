var l = n(582128);
let i = new Set(),
    r = null;
n.d(
    t,
    {},
    {
        N: function (e) {
            for (let t of ((r = e), [...i])) t(e);
            return r !== e;
        },
        z: function (e, t) {
            let n = l.useRef(t);
            (l.useLayoutEffect(() => {
                n.current = t;
            }),
                l.useEffect(() => {
                    if (null == e) return;
                    function t() {
                        r === e && ((r = null), n.current());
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
