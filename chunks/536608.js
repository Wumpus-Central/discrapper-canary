var n = t(582128);
let r = null,
    a = new Set();
function i(e) {
    return (
        a.add(e),
        () => {
            a.delete(e);
        }
    );
}
t.d(
    l,
    {},
    {
        MP: function (e, l) {
            for (let t of ((r = { projectId: e, text: l }), a)) t();
        },
        hC: function (e, l) {
            let t = e.trimEnd();
            return "" === t
                ? l
                : `${t}
${l}`;
        },
        mL: function (e, l, t) {
            let a = n.useSyncExternalStore(i, () => r),
                s = n.useRef(t);
            (n.useLayoutEffect(() => {
                s.current = t;
            }),
                n.useEffect(() => {
                    l && null != a && a === r && a.projectId === e && ((r = null), s.current(a.text));
                }, [a, e, l]));
        },
    },
);
