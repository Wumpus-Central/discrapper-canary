var i = n(582128),
    r = n(855986),
    a = n(376304),
    s = n(317525),
    l = n(71393);
function o(e, t) {
    if (null == e) return;
    let n = (0, a.sE)(e, t);
    if (null != n) return { src: n.customIconSrc, name: e.name, roleId: e.id, size: t, unicodeEmoji: n.unicodeEmoji };
}
function d(e) {
    let { guildId: t, roleId: n, role: i, guild: r } = e,
        o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.A,
        d = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s.A,
        u = r ?? o.getGuild(t),
        c = i ?? (null != t && null != n ? d.getRole(t, n) : void 0);
    if (null != u && null != c && (0, a.fm)(u, c)) return c;
}
n.d(
    t,
    {},
    {
        Ib: function (e, t) {
            let n = (0, r.bG)([l.A, s.A], () => d({ guildId: e, role: t }, l.A, s.A), [e, t]);
            return i.useMemo(() => o(n), [n]);
        },
        Xx: function (e) {
            let { guildId: t, roleId: n, size: a = 20, role: u, guild: c } = e,
                _ = (0, r.bG)([l.A, s.A], () => d({ guildId: t, roleId: n, role: u, guild: c }, l.A, s.A), [
                    t,
                    n,
                    u,
                    c,
                ]);
            return i.useMemo(() => o(_, a), [_, a]);
        },
        ox: o,
    },
);
