var t = e(855986),
    i = e(696451),
    u = e(71393),
    c = e(576705),
    r = e(661191),
    o = e(260498),
    a = e(951178),
    d = e(246338),
    s = e(652215);
e.d(
    n,
    {},
    {
        A: function (l) {
            let n = (0, d.us)(l),
                e = l?.guild_id ?? null,
                A = (0, t.bG)(
                    [u.A, c.A],
                    () => {
                        let l = null != e ? u.A.getGuild(e) : null;
                        return null != l && c.A.can(s.xBc.MANAGE_GUILD, l);
                    },
                    [e],
                ),
                g = (0, t.yK)([i.Ay], () => (null != e ? (i.Ay.getSelfMember(e)?.roles ?? []) : []), [e]);
            return (0, t.bG)(
                [o.Ay],
                () => {
                    if (null == n) return null;
                    let l = o.Ay.findProjectByApplicationId(n);
                    if (null == l || (0, o.PV)(l)) return l;
                    let t = null != e ? r.default.castGuildIdAsEveryoneGuildRoleId(e) : null,
                        i = (l.collaborator_role_ids ?? []).some((l) => l === t || g.includes(l));
                    return l.guild_id === e && (0, a.pL)(l) && (A || i) ? l : null;
                },
                [n, A, g, e],
            );
        },
    },
);
