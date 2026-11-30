s(321073);
var a = s(313537);
s.d(
    l,
    {},
    {
        u: function (e, l, s) {
            let n = [],
                r = [],
                t = new Map(),
                i = new Map(l.map((e, l) => [e, l]));
            for (let l of e) {
                let e = (0, a.fL)(l);
                if (null == e) {
                    (l.owner_user_id === s ? n : r).push(l);
                    continue;
                }
                let i = t.get(e);
                null != i ? i.push(l) : t.set(e, [l]);
            }
            function c(e) {
                return i.get(e) ?? l.length;
            }
            let o = Array.from(t, (e) => {
                let [l, s] = e;
                return { guildId: l, projects: s };
            });
            return (o.sort((e, l) => c(e.guildId) - c(l.guildId)), { personal: n, collaborating: r, servers: o });
        },
    },
);
