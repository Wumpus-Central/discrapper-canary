var i = n(855986),
    r = n(321784),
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
            return null != t && t.containsChannel(e) ? t.id : e.getGuildId();
        },
    },
);
