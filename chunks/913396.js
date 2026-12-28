var e = t(855986),
    i = t(945810),
    u = t(696451),
    c = t(71393),
    r = t(576705),
    a = t(287809),
    o = t(260498),
    d = t(490342),
    s = t(246338);
t.d(
    l,
    {},
    {
        A: function (n) {
            let l = (0, s.us)(n),
                t = n?.guild_id ?? null;
            return (0, e.bG)(
                [o.Ay, c.A, u.Ay, r.A, a.default, i.Bt],
                () => {
                    if (null == l) return null;
                    let n = o.Ay.findProjectByApplicationId(l);
                    return null == n || (0, o.PV)(n) || (n.guild_id === t && (0, d.A)(n, "useConjureChannelProject"))
                        ? n
                        : null;
                },
                [l, t],
            );
        },
    },
);
