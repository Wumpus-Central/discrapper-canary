n(321073);
var l = n(582128),
    i = n(855986),
    r = n(587895),
    a = n(945810),
    u = n(851767),
    o = n(808728),
    d = n(71393),
    c = n(576705),
    s = n(967198),
    f = n(179509),
    p = n(499466),
    g = n(246338),
    m = n(434279),
    h = n(260498);
function x(t, e) {
    return (
        t.nextExpiry === e.nextExpiry &&
        t.entries.length === e.entries.length &&
        t.entries.every((t, n) => {
            let l = e.entries[n];
            return (
                null != l &&
                t.projectId === l.projectId &&
                t.activity === l.activity &&
                t.name === l.name &&
                t.project.updated_at === l.project.updated_at &&
                t.guildId === l.guildId &&
                t.guildName === l.guildName &&
                t.owned === l.owned &&
                t.guild === l.guild
            );
        })
    );
}
function A(t, e) {
    return t.length === e.length && t.every((t, n) => t === e[n]);
}
n.d(
    e,
    {},
    {
        qh: function (t) {
            let [e, n] = l.useState(0),
                { entries: c, nextExpiry: s } = (0, i.bG)(
                    [h.Ay, f.A, d.A, o.A, u.A, r.A, a.Bt],
                    () =>
                        (function (t) {
                            let e = Date.now(),
                                n = new Map();
                            function l(e) {
                                let l = n.get(e);
                                if (null != l) return l;
                                let i = (0, p.L0)({ guildId: e, location: t });
                                return (n.set(e, i), i);
                            }
                            let i = new Set(),
                                r = [],
                                a = null;
                            function u(t, n) {
                                if (i.has(t.id)) return;
                                let u = (0, m.wu)(t);
                                if (null != u && !l(u)) return;
                                i.add(t.id);
                                let o = f.A.isThinking(t.id),
                                    c = f.A.getFinishedAt(t.id),
                                    s = (0, m.Uk)({ thinking: o, finishedAt: c, now: e });
                                if ("done" === s && null != c) {
                                    let t = c + 6e4;
                                    a = null == a ? t : Math.min(a, t);
                                }
                                let p = (null == u ? null : d.A.getGuild(u)) ?? null;
                                r.push({
                                    project: t,
                                    projectId: t.id,
                                    name: t.name,
                                    guildId: u,
                                    guild: p,
                                    guildName: p?.name ?? null,
                                    owned: n,
                                    activity: s,
                                    sortTime: (function (t, e) {
                                        if (null != e) return e;
                                        if (null == t.updated_at) return 0;
                                        let n = Date.parse(t.updated_at);
                                        return Number.isNaN(n) ? 0 : n;
                                    })(t, c),
                                });
                            }
                            for (let t of h.Ay.getOwnedProjects()) u(t, !0);
                            for (let t of Object.values(d.A.getGuilds()))
                                if (h.Ay.hasFetchedGuildProjects(t.id) && l(t.id))
                                    for (let e of h.Ay.getSharedProjects(t.id)) u(e, !1);
                            return { entries: (0, m.Ng)(r), nextExpiry: a };
                        })(t),
                    [t, e],
                    x,
                );
            return (
                l.useEffect(() => {
                    if (null == s) return;
                    let t = setTimeout(() => n((t) => t + 1), Math.max(0, s - Date.now()));
                    return () => clearTimeout(t);
                }, [s, n]),
                c
            );
        },
        rX: function (t) {
            return (0, i.bG)(
                [d.A, s.A, a.Bt],
                () => {
                    let e = d.A.getGuild(s.A.getGuildId());
                    return null != e && (0, g.N)(e, t)
                        ? e.id
                        : (Object.values(d.A.getGuilds())
                              .sort((t, e) => t.name.localeCompare(e.name))
                              .find((e) => (0, g.N)(e, t))?.id ?? null);
                },
                [t],
            );
        },
        z9: function (t) {
            return (0, i.bG)(
                [d.A, a.Bt, c.A],
                () =>
                    Object.values(d.A.getGuilds())
                        .filter((e) => (0, g.sM)(e, t))
                        .sort((t, e) => t.name.localeCompare(e.name)),
                [t],
                A,
            );
        },
    },
);
