var l = n(582128),
    r = n(174947);
function i(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        [, n] = l.useReducer((e) => e + 1, 0),
        i = e?.getTime();
    return (
        l.useEffect(() => {
            let e;
            if (null == i) return;
            let l = i - r.G3,
                u = () => {
                    let r = Date.now();
                    if (r < l) {
                        e = setTimeout(u, Math.min(l - r, 0x7fffffff));
                        return;
                    }
                    (n(), r < i && (e = setTimeout(u, Math.min(t ? 6e4 : 0x7fffffff, i - r))));
                };
            return (u(), () => clearTimeout(e));
        }, [i, t]),
        (0, r._z)(e)
    );
}
n.d(
    t,
    {},
    {
        A: i,
        N: function (e) {
            return null != i((0, r.fH)(e), !1);
        },
    },
);
