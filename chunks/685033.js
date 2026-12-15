var t = e(582128),
    r = e(233470);
async function a(l, n) {
    try {
        let e = await (0, r.U1)(l, n, (0, r.gg)());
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
            let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                [e, r] = t.useState(null),
                [u, s] = t.useState(!1),
                c = t.useRef(0),
                i = t.useCallback((l) => {
                    ((c.current += 1), r(l), s(!1));
                }, []);
            return (
                t.useEffect(() => {
                    if (!n) return;
                    let e = new AbortController(),
                        t = ++c.current;
                    return (
                        !(async function () {
                            let n = await a(l, e.signal);
                            e.signal.aborted || c.current !== t || (null == n ? s(!0) : (r(n), s(!1)));
                        })(),
                        () => e.abort()
                    );
                }, [l, n]),
                {
                    shareLinksEnabled: e,
                    loadFailed: u,
                    setShareLinksEnabled: i,
                    reload: t.useCallback(async () => {
                        let n = ++c.current,
                            e = await a(l);
                        c.current === n && (null == e ? s(!0) : (r(e), s(!1)));
                    }, [l]),
                }
            );
        },
    },
);
