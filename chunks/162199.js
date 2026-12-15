var i = n(855986),
    r = n(648787),
    a = n(967198);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, i.bG)([a.A], () => a.A.getGuildId());
            return null != t ? t : e.getGuildId();
        },
        j: function (e) {
            let t = (0, r.Qp)(a.A.getGuildId());
            return null != t && t.channels.containsChannel(e) ? t.identity.id : e.getGuildId();
        },
    },
);
