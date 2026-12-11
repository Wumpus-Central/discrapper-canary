var i = n(855986),
    r = n(994500),
    a = n(800828),
    l = n(652215),
    s = n(146587);
n.d(
    e,
    {},
    {
        D: function (t, e) {
            return (0, i.bG)(
                [a.A, r.A],
                () =>
                    r.A.getRelationshipType(t) === l.eA$.PENDING_INCOMING
                        ? s.intl.string(s.t.wPI56w)
                        : a.A.getGameRelationshipsForUser(t).length > 0
                          ? s.intl.string(s.t.LAcY7m)
                          : (e ?? s.intl.string(s.t.w5uwoI)),
                [t, e],
            );
        },
    },
);
