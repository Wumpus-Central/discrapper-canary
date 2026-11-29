r(321073);
var l = r(313537);
r.d(
    t,
    {},
    {
        u: function (e, t, r) {
            let n = [],
                s = [],
                a = new Map(),
                i = new Map(t.map((e, t) => [e, t]));
            for (let t of e) {
                let e = (0, l.fL)(t);
                if (null == e) {
                    (t.owner_user_id === r ? n : s).push(t);
                    continue;
                }
                let i = a.get(e);
                null != i ? i.push(t) : a.set(e, [t]);
            }
            function u(e) {
                return i.get(e) ?? t.length;
            }
            let o = Array.from(a, (e) => {
                let [t, r] = e;
                return { guildId: t, projects: r };
            });
            return (o.sort((e, t) => u(e.guildId) - u(t.guildId)), { personal: n, collaborating: s, servers: o });
        },
    },
);
