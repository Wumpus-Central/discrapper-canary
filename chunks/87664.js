var i = n(855986),
    r = n(616356),
    a = n(994500),
    s = n(652215);
function l(e) {
    let [t, n] = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [r.A, a.A],
        i = null != e ? n.getRelationshipType(e) : s.eA$.NONE,
        l = null != e ? t.getAnyDiscoverableStreamForUser(e) : null;
    return i === s.eA$.BLOCKED || null == e ? null : l;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            return (0, i.bG)([r.A, a.A], () => l(e, [r.A, a.A]), [e]);
        },
        M: l,
    },
);
