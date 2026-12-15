var i = n(582128),
    r = n(260498),
    l = n(811587);
let a = 221552 == n.j ? i.createContext(null) : null;
n.d(
    t,
    {},
    {
        Sl: function () {
            let e = i.useContext(a);
            return (
                i.useLayoutEffect(() => {
                    e?.();
                }, [e]),
                null
            );
        },
        Sr: function (e, t, n) {
            let [a, u] = i.useState(null);
            if (null == a && null != e) {
                let i =
                    t?.preview_ready === !0 ||
                    (0, l.uy)(e, null) ||
                    n?.surface != null ||
                    (null != n && (0, l.lE)(n.publishState));
                (i || null != t || null != n || r.Ay.isCreatedProjectPendingList(e.id)) && u(i);
            }
            let o = i.useCallback(() => u(!0), []);
            return { showControls: !0 === a, onPreviewShown: !0 === a ? null : o };
        },
        gH: a,
    },
);
