n(321073);
var r = n(277867),
    u = n(313537);
n.d(
    t,
    {},
    {
        u: function (e, t, n) {
            let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : r.Hz,
                i = arguments.length > 4 ? arguments[4] : void 0,
                d = [],
                s = [],
                o = new Map(),
                a = new Map(t.map((e, t) => [e, t]));
            for (let t of e) {
                let e = (0, u.fL)(t);
                if (null == e) {
                    (t.owner_user_id === n ? d : s).push(t);
                    continue;
                }
                let r = o.get(e);
                null != r ? r.push(t) : o.set(e, [t]);
            }
            function g(e) {
                return a.get(e) ?? t.length;
            }
            let f = new Map();
            for (let [e, t] of o) {
                let n = i?.get(e) ?? 0;
                for (let e of t) {
                    let t = l(e);
                    t > n && (n = t);
                }
                f.set(e, n);
            }
            let p = Array.from(o, (e) => {
                let [t, n] = e;
                return { guildId: t, projects: n };
            });
            return (
                p.sort((e, t) => {
                    let n = (f.get(t.guildId) ?? 0) - (f.get(e.guildId) ?? 0);
                    return 0 !== n ? n : g(e.guildId) - g(t.guildId);
                }),
                { personal: d, collaborating: s, servers: p }
            );
        },
    },
);
