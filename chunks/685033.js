var r = e(582128),
    t = e(233470);
async function a(l, n) {
    try {
        let e = await (0, t.U1)(l, n, (0, t.gg)());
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
                [e, t] = r.useState(null),
                [u, s] = r.useState(!1),
                i = r.useRef(0),
                c = r.useCallback((l) => {
                    ((i.current += 1), t(l), s(!1));
                }, []);
            return (
                r.useEffect(() => {
                    if (!n) return;
                    let e = new AbortController(),
                        r = ++i.current;
                    return (
                        !(async function () {
                            let n = await a(l, e.signal);
                            e.signal.aborted || i.current !== r || (null == n ? s(!0) : (t(n), s(!1)));
                        })(),
                        () => e.abort()
                    );
                }, [l, n]),
                {
                    shareLinksEnabled: e,
                    loadFailed: u,
                    setShareLinksEnabled: c,
                    reload: r.useCallback(async () => {
                        let n = ++i.current,
                            e = await a(l);
                        i.current === n && (null == e ? s(!0) : (t(e), s(!1)));
                    }, [l]),
                }
            );
        },
    },
);
