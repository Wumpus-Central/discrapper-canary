var i = n(95701),
    r = n(260509),
    a = n(576705),
    s = n(612244),
    l = n(484051),
    o = n(961943),
    d = n(652215);
function u(e) {
    let { guild: t, ageGroup: n, isAdmin: i } = e;
    return n !== s.P2.ADULT && i && (0, r.Ns)(t) && (0, l.x)(o.pp) ? n : null;
}
function c(e) {
    return null != e && (0, i.ke)(e.type);
}
n.d(
    t,
    {},
    {
        Mn: c,
        Tw: function (e, t) {
            return (
                null != e &&
                null != t &&
                t.guild_id === e.id &&
                !!c(t) &&
                null != e &&
                null != u({ guild: e, ageGroup: (0, s.DP)(), isAdmin: a.A.can(d.xBc.MANAGE_GUILD, e) })
            );
        },
        xG: u,
    },
);
