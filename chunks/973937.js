var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(477782),
    r = t(367513),
    o = t(628983),
    c = t(806931),
    u = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, s.bG)([o.A], () => o.A.getSelectedParticipant(e), [e]),
                t = l.useCallback(() => {
                    null != n ? r.A.selectParticipant(e, null) : r.A.selectParticipant(e, c.jd.AUTO);
                }, [n, e]);
            return (0, i.jsx)(a.sL, {
                id: "call-grid-view",
                label: u.intl.string(u.t["3jrUBj"]),
                checked: null == n,
                action: t,
            });
        },
    },
);
