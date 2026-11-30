var l = n(582128),
    u = n(855986),
    a = n(47294),
    d = n(16961),
    i = n(869146),
    r = n(91242),
    p = n(241696),
    o = n(567245),
    s = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, d.G)(),
                n = (0, u.bG)(
                    [i.A, r.A],
                    () => i.A.getWindowOpen(s.MLl.ACTIVITY_POPOUT) && null != e && r.A.getMainFrame()?.id === e.id,
                    [e],
                );
            return {
                canPopout: t,
                isPoppedOut: n,
                popOut: l.useCallback(() => {
                    null != e && (0, a.A)({ onConfirm: () => (0, p.A)(e.id) });
                }, [e]),
                popIn: l.useCallback(() => {
                    (0, a.A)({ onConfirm: () => (0, o.E)() });
                }, []),
            };
        },
    },
);
