var i = n(329308),
    r = n(71393),
    a = n(499466),
    s = n(313537),
    l = n(260498),
    o = n(926140);
let d = "QuickSwitcher";
function u(e) {
    if (null == e || l.Ay.isProjectDeleting(e.id) || !(0, l.jf)(e)) return !1;
    let t = (0, s.fL)(e);
    return null == t || (null != r.A.getGuild(t) && (0, a.cx)(t, d));
}
function c(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return {
        type: o.rD.IN_APP_NAVIGATION,
        record: i.SV.fromConjureProject(e.id, (0, s.z$)(e.id), e.name),
        score: t,
        comparator: e.name,
        sortable: e.name.toLocaleLowerCase(),
    };
}
n.d(
    t,
    {},
    {
        b: function (e) {
            if (!(0, a.zN)(d)) return null;
            let t = l.Ay.getProject(e);
            return u(t) ? c(t, 0) : null;
        },
        n8: function () {
            return (0, a.zN)(d) ? [...l.Ay.getOwnedProjects(), ...l.Ay.getSharedWithMeProjects()].filter(u) : [];
        },
        p1: c,
    },
);
