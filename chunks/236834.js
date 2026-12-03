var r = n(582128),
    l = n(855986),
    i = n(619019),
    a = n(994500),
    s = n(241572),
    o = n(378135),
    c = n(682901);
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, o.k)(c.Dw),
                t = (0, l.bG)([s.A], () => s.A.getReferrer(e?.trialId)),
                n = (0, l.bG)([a.A], () => null == t || a.A.isBlockedOrIgnored(t.id));
            return r.useMemo(() => (n || null == t ? null : new i.A(t)), [t, n]);
        },
    },
);
