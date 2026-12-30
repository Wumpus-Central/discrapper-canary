var t = n(582128),
    i = n(855986),
    a = n(47294),
    r = n(16961),
    o = n(869146),
    s = n(91242),
    c = n(241696),
    d = n(567245),
    u = n(652215);
n.d(
    l,
    {},
    {
        A: function (e) {
            let l = (0, r.G)(),
                n = (0, i.bG)(
                    [o.A, s.A],
                    () => o.A.getWindowOpen(u.MLl.ACTIVITY_POPOUT) && null != e && s.A.getMainFrame()?.id === e.id,
                    [e],
                );
            return {
                canPopout: l,
                isPoppedOut: n,
                popOut: t.useCallback(() => {
                    null != e && (0, a.A)({ onConfirm: () => (0, c.A)(e.id) });
                }, [e]),
                popIn: t.useCallback(() => {
                    (0, a.A)({ onConfirm: () => (0, d.E)() });
                }, []),
            };
        },
    },
);
