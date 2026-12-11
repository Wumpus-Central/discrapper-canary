var l = t(582128),
    s = t(855986),
    u = t(734057),
    a = t(576705),
    i = t(91242),
    o = t(457827),
    r = t(165610),
    c = t(652215);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = e?.id,
                t = l.useMemo(() => (null != e ? (0, r.HD)(e) : null), [e]),
                f = (0, s.bG)(
                    [u.A, a.A],
                    () => {
                        let e = u.A.getChannel(n);
                        return null != e && a.A.can(c.xBc.VIEW_CHANNEL, e);
                    },
                    [n],
                );
            l.useEffect(() => {
                if (null != t && !f) for (let e of i.A.getFramesForSurface(t)) (0, o.r)(e.id);
            }, [t, f]);
        },
    },
);
