var n = e(582128),
    i = e(855986),
    a = e(803306),
    r = e(587895),
    u = e(851767),
    c = e(808728),
    s = e(71393),
    o = e(576705),
    d = e(287809),
    f = e(260498),
    g = e(426035),
    A = e(733791);
e.d(
    l,
    {},
    {
        UC: function (t) {
            let l;
            ((l = (0, i.bG)(
                [f.Ay, d.default, s.A, c.A, r.A, u.A, o.A],
                () =>
                    (function (t) {
                        let l = t?.guild_id == null ? null : s.A.getGuild(t.guild_id);
                        if (
                            null == t ||
                            null == l ||
                            (0, f.PV)(t) ||
                            (t.supported_surfaces?.length ?? 0) === 0 ||
                            "in_server" === (0, g.kF)(t)
                        )
                            return null;
                        let e = (0, g.Du)(t);
                        return null != u.A.getMutualGuilds(e) ? null : (0, g.wv)(l, e) ? e : null;
                    })(null == t ? null : f.Ay.getProject(t)),
                [t],
            )),
                n.useEffect(() => {
                    null != l &&
                        (async function (t) {
                            try {
                                await (0, a.eO)(t, { withMutualGuilds: !0 });
                            } catch {}
                        })(l);
                }, [l]));
            let e = (0, A.Bs)(t);
            return (0, i.bG)(
                [f.Ay],
                () => {
                    let l = null == t ? null : f.Ay.getProject(t);
                    return null == l ? null : null != e && e.canRemoveBot && !(0, f.PV)(l) ? e : null;
                },
                [t, e],
            );
        },
    },
);
