var n = l(582128),
    a = l(855986),
    s = l(253932),
    r = l(225186),
    i = l(330568),
    c = l(845300);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = s.Q_.useSetting(),
                o = (0, a.bG)([i.A], () => i.A.getFetchState()),
                u = (0, a.bG)([i.A], () => i.A.isDeveloperOfApplication(e)),
                A = l || (t ?? !1);
            return (
                n.useEffect(() => {
                    null != e && A && o === c.Z.INITIALIZED && (0, r.S)();
                }, [e, A, o]),
                u
            );
        },
    },
);
