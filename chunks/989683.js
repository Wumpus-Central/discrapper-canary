var i = t(855986),
    r = t(696451),
    l = t(317525),
    a = t(576705),
    u = t(372058),
    o = t(652215);
function A(e, n, t, i) {
    var r;
    if (null == e.linkedGameOrganization || !n.can(o.xBc.CREATE_INSTANT_INVITE, e)) return !1;
    let l = t.getSelfMember(e.id);
    return null != l && ((r = e.id), l.roles.some((e) => i.getRole(r, e)?.tags.game_organization_can_invite === null));
}
t.d(
    n,
    {},
    {
        Ay: function (e, n) {
            let t = (0, u.E9)(n);
            return (0, i.bG)([r.Ay, l.A, a.A], () => t && A(e, a.A, r.Ay, l.A), [t, e]);
        },
        Dr: A,
    },
);
