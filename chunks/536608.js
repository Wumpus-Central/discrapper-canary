var n = l(582128);
let i = null,
    a = new Set();
function r(e) {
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
            for (let l of ((i = { projectId: e, text: t }), a)) l();
        },
        hC: function (e, t) {
            let l = e.trimEnd();
            return "" === l
                ? t
                : `${l}
${t}`;
        },
        mL: function (e, t, l) {
            let a = n.useSyncExternalStore(r, () => i),
                u = n.useRef(l);
            (n.useLayoutEffect(() => {
                u.current = l;
            }),
                n.useEffect(() => {
                    t && null != a && a === i && a.projectId === e && ((i = null), u.current(a.text));
                }, [a, e, t]));
        },
    },
);
