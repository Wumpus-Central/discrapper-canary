var u = s(582128),
    l = s(11044),
    n = s(606054),
    r = s(631030);
s.d(
    t,
    {},
    {
        A: function (e, t, s) {
            let {
                    project: c,
                    remixProject: d,
                    editProject: i,
                    isSettled: a,
                } = (0, n.A)(e?.conjureProjectId ?? null, t, s),
                { owner: o, isSettled: p } = (0, r.A)(c, s),
                h = o?.getAvatarURL(t, 32);
            return (
                u.useEffect(() => {
                    s && null != h && (0, l.N)(h);
                }, [s, h]),
                u.useMemo(
                    () => ({ creator: o, project: c, remixProject: d, editProject: i, isSettled: null != e && a && p }),
                    [o, c, d, i, e, a, p],
                )
            );
        },
    },
);
