var t = e(582128),
    a = e(233470);
async function u(l, n) {
    try {
        let e = await (0, a.U1)(l, n, (0, a.gg)());
        return e.ok ? !0 === e.body.share_links_enabled : null;
    } catch {
        return null;
    }
}
e.d(
    n,
    {},
    {
        A: function (l) {
            let [n, e] = t.useState(null),
                [a, r] = t.useState(!1),
                s = t.useCallback((l) => {
                    (e(l), r(!1));
                }, []);
            t.useEffect(() => {
                let n = new AbortController();
                return (
                    !(async function () {
                        let e = await u(l, n.signal);
                        n.signal.aborted || (null == e ? r(!0) : s(e));
                    })(),
                    () => n.abort()
                );
            }, [l, s]);
            let i = t.useCallback(async () => {
                let n = await u(l);
                null == n ? r(!0) : s(n);
            }, [l, s]);
            return { shareLinksEnabled: n, loadFailed: a, setShareLinksEnabled: s, reload: i };
        },
    },
);
