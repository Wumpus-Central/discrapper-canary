var l = r(582128),
    n = r(855986),
    s = r(711014),
    a = r(287809),
    i = r(615890),
    u = r(260498),
    o = r(996485),
    d = r(243065);
function c() {
    return u.Ay.getRailProjects();
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, i.U)(c),
                r = (0, n.yK)([s.Ay], () => s.Ay.getFlattenedGuildIds()),
                u = (0, n.bG)([a.default], () => a.default.getCurrentUser()?.id);
            return l.useMemo(() => ({ ...(0, d.u)((0, o.Z)(t, e), r, u), hasProjects: t.length > 0 }), [t, r, u, e]);
        },
        _: c,
    },
);
