var i = t(855986),
    l = t(696451),
    r = t(317525),
    a = t(576705),
    u = t(372058),
    o = t(652215);
function A(e, n, t, i) {
    var l;
    if (null == e.linkedGameOrganization || !n.can(o.xBc.CREATE_INSTANT_INVITE, e)) return !1;
    let r = t.getSelfMember(e.id);
    return null != r && ((l = e.id), r.roles.some((e) => i.getRole(l, e)?.tags.game_organization_can_invite === null));
}
t.d(
    n,
    {},
    {
        Ay: function (e, n) {
            let t = (0, u.E9)(n);
            return (0, i.bG)([l.Ay, r.A, a.A], () => t && A(e, a.A, l.Ay, r.A), [t, e]);
        },
        Dr: A,
    },
);
