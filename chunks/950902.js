var n = t(582128),
    a = t(435558),
    r = t(855986);
(t(47167), t(808728));
var i = t(71393);
(t(994500), t(351906), t(287809), t(562153), t(644968));
var s = t(260498),
    u = t(951178),
    o = t(246338),
    d = t(258576),
    c = t(792996);
function f(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
function m(e, l) {
    return (0, r.bG)([s.Ay], () => (0, o.Ux)(s.Ay.getProject(e), l), [l, e]);
}
let h = [];
t.d(
    l,
    {},
    {
        Sj: function (e, l, t) {
            let n = f(l);
            return 0 === n.length
                ? [...e]
                : [...n.map((l) => e.find((e) => e.id === l) ?? t(l)), ...e.filter((e) => !n.includes(e.id))];
        },
        TN: f,
        Tj: m,
        U5: function (e, l) {
            return l.length < 25 ? [...e] : e.map((e) => (l.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
        v4: function (e, l) {
            let t = (0, r.bG)(
                    [s.Ay, i.A],
                    () => {
                        let l = s.Ay.getProject(e);
                        return null == l
                            ? h
                            : (0, u.Jr)(l).map((e) => ({
                                  guildId: e,
                                  name: i.A.getGuild(e)?.name ?? c.intl.string(d.default["6bhivN"]),
                              }));
                    },
                    [e],
                    a.isEqual,
                ),
                o = m(e, l),
                [f, g] = n.useState(null),
                p = [f, o].find((e) => null != e && t.some((l) => l.guildId === e));
            return { servers: t, serverId: p ?? t[0]?.guildId ?? null, setServerId: g };
        },
    },
);
