var e = n(582128),
    i = n(855986),
    a = n(803306),
    r = n(587895),
    u = n(851767),
    c = n(808728),
    o = n(71393),
    s = n(576705),
    d = n(287809),
    f = n(260498),
    g = n(426035),
    p = n(733791);
n.d(
    l,
    {},
    {
        UC: function (t) {
            let l;
            ((l = (0, i.bG)(
                [f.Ay, d.default, o.A, c.A, r.A, u.A, s.A],
                () =>
                    (function (t) {
                        let l = t?.guild_id == null ? null : o.A.getGuild(t.guild_id);
                        if (
                            null == t ||
                            null == l ||
                            (0, f.PV)(t) ||
                            (t.supported_surfaces?.length ?? 0) === 0 ||
                            "in_server" === (0, g.kF)(t)
                        )
                            return null;
                        let n = (0, g.Du)(t);
                        return null != u.A.getMutualGuilds(n) ? null : (0, g.wv)(l, n) ? n : null;
                    })(null == t ? null : f.Ay.getProject(t)),
                [t],
            )),
                e.useEffect(() => {
                    null != l &&
                        (async function (t) {
                            try {
                                await (0, a.eO)(t, { withMutualGuilds: !0 });
                            } catch {}
                        })(l);
                }, [l]));
            let n = (0, p.Bs)(t);
            return (0, i.bG)(
                [f.Ay],
                () => {
                    let l = null == t ? null : f.Ay.getProject(t);
                    return null == l ? null : null != n && n.canRemoveBot && !(0, f.PV)(l) ? n : null;
                },
                [t, n],
            );
        },
    },
);
