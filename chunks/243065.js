l(321073);
var s = l(277867),
    t = l(313537);
l.d(
    n,
    {},
    {
        u: function (e, n, l) {
            let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : s.Hz,
                i = arguments.length > 4 ? arguments[4] : void 0,
                a = [],
                u = [],
                d = new Map(),
                o = new Map(n.map((e, n) => [e, n]));
            for (let n of e) {
                let e = (0, t.fL)(n);
                if (null == e) {
                    (n.owner_user_id === l ? a : u).push(n);
                    continue;
                }
                let s = d.get(e);
                null != s ? s.push(n) : d.set(e, [n]);
            }
            function c(e) {
                return o.get(e) ?? n.length;
            }
            let x = new Map();
            for (let [e, n] of d) {
                let l = i?.get(e) ?? 0;
                for (let e of n) {
                    let n = r(e);
                    n > l && (l = n);
                }
                x.set(e, l);
            }
            let j = Array.from(d, (e) => {
                let [n, l] = e;
                return { guildId: n, projects: l };
            });
            return (
                j.sort((e, n) => {
                    let l = (x.get(n.guildId) ?? 0) - (x.get(e.guildId) ?? 0);
                    return 0 !== l ? l : c(e.guildId) - c(n.guildId);
                }),
                { personal: a, collaborating: u, servers: j }
            );
        },
    },
);
