var i = n(855986),
    r = n(260509),
    a = n(71393),
    s = n(576705),
    l = n(287809),
    o = n(488926),
    d = n(652215);
function u(e, t) {
    let [n, i, u] = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [l.default, a.A, s.A],
        c = i.getGuild(e),
        _ = n.getUser(t);
    return (
        !(
            null == c ||
            null == _ ||
            _.isNonUserBot() ||
            (0, r.bM)(c, _) ||
            o.$3({ permission: d.xBc.ADMINISTRATOR, user: _, context: c })
        ) && u.canManageUser(d.xBc.MODERATE_MEMBERS, _, c)
    );
}
n.d(
    t,
    {},
    {
        A: function (e, t) {
            return (0, i.bG)([l.default, a.A, s.A], () => u(e, t, [l.default, a.A, s.A]), [e, t]);
        },
        b: u,
    },
);
