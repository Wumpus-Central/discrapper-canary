var u = r(582128),
    n = r(855986),
    l = r(711014),
    s = r(287809),
    d = r(615890),
    i = r(260498),
    o = r(218866),
    a = r(243065);
function c() {
    return i.Ay.getRailProjects();
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, d.U)(c),
                r = (0, n.yK)([l.Ay], () => l.Ay.getFlattenedGuildIds()),
                i = (0, n.bG)([s.default], () => s.default.getCurrentUser()?.id);
            return u.useMemo(() => ({ ...(0, a.u)((0, o.Z)(t, e), r, i), hasProjects: t.length > 0 }), [t, r, i, e]);
        },
        _: c,
    },
);
