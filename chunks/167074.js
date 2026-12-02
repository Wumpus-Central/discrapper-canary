var l = n(136722),
    i = n(855986),
    r = n(406704),
    s = n(696451),
    a = n(576705),
    o = n(287809),
    u = n(652215);
function c(e, t, n, i) {
    let s = e.getGuildId(),
        a = n.getCurrentUser();
    if (null != s && null != a && t.getMember(s, a.id)?.isPending) return !1;
    if (!e.isPrivate()) {
        let t = i.computePermissions(e);
        if (!l.zy(t, u.xBc.SEND_MESSAGES)) return !1;
    }
    return !(0, r.UJ)(e);
}
n.d(
    t,
    {},
    {
        D: c,
        f: function (e) {
            return (0, i.bG)([s.Ay, o.default, a.A], () => c(e, s.Ay, o.default, a.A), [e]);
        },
    },
);
