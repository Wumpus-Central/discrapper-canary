r(321073);
var u = r(313537);
r.d(
    t,
    {},
    {
        u: function (e, t, r) {
            let n = [],
                l = [],
                s = new Map(),
                d = new Map(t.map((e, t) => [e, t]));
            for (let t of e) {
                let e = (0, u.fL)(t);
                if (null == e) {
                    (t.owner_user_id === r ? n : l).push(t);
                    continue;
                }
                let d = s.get(e);
                null != d ? d.push(t) : s.set(e, [t]);
            }
            function i(e) {
                return d.get(e) ?? t.length;
            }
            let o = Array.from(s, (e) => {
                let [t, r] = e;
                return { guildId: t, projects: r };
            });
            return (o.sort((e, t) => i(e.guildId) - i(t.guildId)), { personal: n, collaborating: l, servers: o });
        },
    },
);
