var n = t(582128);
let r = null,
    i = new Set();
function a(e) {
    return (
        i.add(e),
        () => {
            i.delete(e);
        }
    );
}
t.d(
    l,
    {},
    {
        MP: function (e, l) {
            for (let t of ((r = { projectId: e, text: l }), i)) t();
        },
        hC: function (e, l) {
            let t = e.trimEnd();
            return "" === t
                ? l
                : `${t}
${l}`;
        },
        mL: function (e, l, t) {
            let i = n.useSyncExternalStore(a, () => r),
                s = n.useRef(t);
            (n.useLayoutEffect(() => {
                s.current = t;
            }),
                n.useEffect(() => {
                    l && null != i && i === r && i.projectId === e && ((r = null), s.current(i.text));
                }, [i, e, l]));
        },
    },
);
