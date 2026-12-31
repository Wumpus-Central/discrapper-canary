n(321073);
var i = n(582128),
    a = n(855986),
    l = n(587895),
    r = n(945810),
    u = n(851767),
    o = n(808728),
    s = n(71393),
    c = n(576705),
    d = n(967198),
    p = n(179509),
    f = n(499466),
    g = n(246338),
    h = n(434279),
    m = n(260498);
function A(t, e) {
    return (
        t.nextExpiry === e.nextExpiry &&
        t.entries.length === e.entries.length &&
        t.entries.every((t, n) => {
            let i = e.entries[n];
            return (
                null != i &&
                t.projectId === i.projectId &&
                t.activity === i.activity &&
                t.name === i.name &&
                t.project.updated_at === i.project.updated_at &&
                t.guildId === i.guildId &&
                t.guildName === i.guildName &&
                t.owned === i.owned &&
                t.guild === i.guild
            );
        })
    );
}
function w(t, e) {
    return t.length === e.length && t.every((t, n) => t === e[n]);
}
n.d(
    e,
    {},
    {
        qh: function (t) {
            let [e, n] = i.useState(0),
                { entries: c, nextExpiry: d } = (0, a.bG)(
                    [m.Ay, p.A, s.A, o.A, u.A, l.A, r.Bt],
                    () =>
                        (function (t) {
                            let e = Date.now(),
                                n = new Map();
                            function i(e) {
                                let i = n.get(e);
                                if (null != i) return i;
                                let a = (0, f.L0)({ guildId: e, location: t });
                                return (n.set(e, a), a);
                            }
                            let a = new Set(),
                                l = [],
                                r = null;
                            function u(t, n) {
                                if (a.has(t.id)) return;
                                let u = (0, h.wu)(t);
                                if (null != u && !i(u)) return;
                                a.add(t.id);
                                let o = p.A.isThinking(t.id),
                                    c = p.A.getFinishedAt(t.id),
                                    d = (0, h.Uk)({ thinking: o, finishedAt: c, now: e });
                                if ("done" === d && null != c) {
                                    let t = c + 6e4;
                                    r = null == r ? t : Math.min(r, t);
                                }
                                let f = (null == u ? null : s.A.getGuild(u)) ?? null;
                                l.push({
                                    project: t,
                                    projectId: t.id,
                                    name: t.name,
                                    guildId: u,
                                    guild: f,
                                    guildName: f?.name ?? null,
                                    owned: n,
                                    activity: d,
                                    sortTime: (function (t, e) {
                                        if (null != e) return e;
                                        if (null == t.updated_at) return 0;
                                        let n = Date.parse(t.updated_at);
                                        return Number.isNaN(n) ? 0 : n;
                                    })(t, c),
                                });
                            }
                            for (let t of m.Ay.getOwnedProjects()) u(t, !0);
                            for (let t of Object.values(s.A.getGuilds()))
                                if (m.Ay.hasFetchedGuildProjects(t.id) && i(t.id))
                                    for (let e of m.Ay.getSharedProjects(t.id)) u(e, !1);
                            return { entries: (0, h.Ng)(l), nextExpiry: r };
                        })(t),
                    [t, e],
                    A,
                );
            return (
                i.useEffect(() => {
                    if (null == d) return;
                    let t = setTimeout(() => n((t) => t + 1), Math.max(0, d - Date.now()));
                    return () => clearTimeout(t);
                }, [d, n]),
                c
            );
        },
        rX: function (t) {
            return (0, a.bG)(
                [s.A, d.A, r.Bt],
                () => {
                    let e = s.A.getGuild(d.A.getGuildId());
                    return null != e && (0, g.N)(e, t)
                        ? e.id
                        : (Object.values(s.A.getGuilds())
                              .sort((t, e) => t.name.localeCompare(e.name))
                              .find((e) => (0, g.N)(e, t))?.id ?? null);
                },
                [t],
            );
        },
        z9: function (t) {
            return (0, a.bG)(
                [s.A, r.Bt, c.A],
                () =>
                    Object.values(s.A.getGuilds())
                        .filter((e) => (0, g.sM)(e, t))
                        .sort((t, e) => t.name.localeCompare(e.name)),
                [t],
                w,
            );
        },
    },
);
