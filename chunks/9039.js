var i = n(582128),
    r = n(260498),
    a = n(811587);
let l = i.createContext(null);
n.d(
    t,
    {},
    {
        Sl: function () {
            let e = i.useContext(l);
            return (
                i.useLayoutEffect(() => {
                    e?.();
                }, [e]),
                null
            );
        },
        Sr: function (e, t, n) {
            let [l, u] = i.useState(null);
            if (null == l && null != e) {
                let i =
                    t?.preview_ready === !0 ||
                    (0, a.uy)(e, null) ||
                    n?.surface != null ||
                    (null != n && (0, a.lE)(n.publishState));
                (i || null != t || null != n || r.Ay.isCreatedProjectPendingList(e.id)) && u(i);
            }
            let o = i.useCallback(() => u(!0), []);
            return { showControls: !0 === l, onPreviewShown: !0 === l ? null : o };
        },
        gH: l,
    },
);
