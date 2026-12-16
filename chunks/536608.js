var n = l(582128);
let i = null,
    r = new Set();
function a(e) {
    return (
        r.add(e),
        () => {
            r.delete(e);
        }
    );
}
l.d(
    t,
    {},
    {
        MP: function (e, t) {
            for (let l of ((i = { projectId: e, text: t }), r)) l();
        },
        hC: function (e, t) {
            let l = e.trimEnd();
            return "" === l
                ? t
                : `${l}
${t}`;
        },
        mL: function (e, t, l) {
            let r = n.useSyncExternalStore(a, () => i),
                s = n.useRef(l);
            (n.useLayoutEffect(() => {
                s.current = l;
            }),
                n.useEffect(() => {
                    t && null != r && r === i && r.projectId === e && ((i = null), s.current(r.text));
                }, [r, e, t]));
        },
    },
);
