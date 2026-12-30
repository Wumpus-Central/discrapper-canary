var n = l(582128);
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
l.d(
    t,
    {},
    {
        MP: function (e, t) {
            for (let l of ((r = { projectId: e, text: t }), a)) l();
        },
        hC: function (e, t) {
            let l = e.trimEnd();
            return "" === l
                ? t
                : `${l}
${t}`;
        },
        mL: function (e, t, l) {
            let a = n.useSyncExternalStore(i, () => r),
                s = n.useRef(l);
            (n.useLayoutEffect(() => {
                s.current = l;
            }),
                n.useEffect(() => {
                    t && null != a && a === r && a.projectId === e && ((r = null), s.current(a.text));
                }, [a, e, t]));
        },
    },
);
