var l = t(855986),
    i = t(696451),
    r = t(317525),
    a = t(576705),
    u = t(372058),
    o = t(652215);
function A(e, n, t, l) {
    var i;
    if (null == e.linkedGameOrganization || !n.can(o.xBc.CREATE_INSTANT_INVITE, e)) return !1;
    let r = t.getSelfMember(e.id);
    return null != r && ((i = e.id), r.roles.some((e) => l.getRole(i, e)?.tags.game_organization_can_invite === null));
}
t.d(
    n,
    {},
    {
        Ay: function (e, n) {
            let t = (0, u.E9)(n);
            return (0, l.bG)([i.Ay, r.A, a.A], () => t && A(e, a.A, i.Ay, r.A), [t, e]);
        },
        Dr: A,
    },
);
