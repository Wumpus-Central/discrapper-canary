var n = l(582128);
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
l.d(
    t,
    {},
    {
        MP: function (e, t) {
            for (let l of ((r = { projectId: e, text: t }), i)) l();
        },
        hC: function (e, t) {
            let l = e.trimEnd();
            return "" === l
                ? t
                : `${l}
${t}`;
        },
        mL: function (e, t, l) {
            let i = n.useSyncExternalStore(a, () => r),
                s = n.useRef(l);
            (n.useLayoutEffect(() => {
                s.current = l;
            }),
                n.useEffect(() => {
                    t && null != i && i === r && i.projectId === e && ((r = null), s.current(i.text));
                }, [i, e, t]));
        },
    },
);
