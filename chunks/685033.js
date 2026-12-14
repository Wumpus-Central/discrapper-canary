var e = t(582128),
    u = t(233470);
async function r(l, n) {
    try {
        let t = await (0, u.U1)(l, n, (0, u.gg)());
        return t.ok ? !0 === t.body.share_links_enabled : null;
    } catch {
        return null;
    }
}
t.d(
    n,
    {},
    {
        A: function (l) {
            let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                [t, u] = e.useState(null),
                [a, i] = e.useState(!1),
                s = e.useRef(0),
                c = e.useCallback((l) => {
                    ((s.current += 1), u(l), i(!1));
                }, []);
            return (
                e.useEffect(() => {
                    if (!n) return;
                    let t = new AbortController(),
                        e = ++s.current;
                    return (
                        !(async function () {
                            let n = await r(l, t.signal);
                            t.signal.aborted || s.current !== e || (null == n ? i(!0) : (u(n), i(!1)));
                        })(),
                        () => t.abort()
                    );
                }, [l, n]),
                {
                    shareLinksEnabled: t,
                    loadFailed: a,
                    setShareLinksEnabled: c,
                    reload: e.useCallback(async () => {
                        let n = ++s.current,
                            t = await r(l);
                        s.current === n && (null == t ? i(!0) : (u(t), i(!1)));
                    }, [l]),
                }
            );
        },
    },
);
