var a = n(477900);
n(582128);
var s = n(855986),
    t = n(688810),
    r = n(46653),
    c = n(994500),
    d = n(508882),
    u = n(102951),
    o = n(652215);
n.d(
    i,
    {},
    {
        A: function (e) {
            let { user: i } = e,
                { newestAnalyticsLocation: n } = (0, t.Ay)(),
                l = (0, s.bG)([r.default], () => r.default.getId() === i.id),
                h = (0, s.bG)([c.A], () => c.A.getRelationshipType(i.id)),
                {
                    gameFriends: p,
                    hasOutgoingPendingGameFriends: I,
                    hasIncomingPendingGameFriends: A,
                } = (0, u.J)({ userId: i.id }),
                N = p.length > 0 || I || A;
            if (null == i || i.bot || l || h === o.eA$.BLOCKED) return null;
            if (h === o.eA$.NONE && N)
                return (0, a.jsx)(d.VI, {
                    user: i,
                    gameFriends: p,
                    hasOutgoingPendingGameFriends: I,
                    hasIncomingPendingGameFriends: A,
                    analyticsLocation: n,
                });
            switch (h) {
                case o.eA$.FRIEND:
                case o.eA$.PENDING_INCOMING:
                case o.eA$.PENDING_OUTGOING:
                    return (0, a.jsx)(d.bc, { user: i, relationshipType: h, analyticsLocation: n });
                default:
                    return (0, a.jsx)(d.SE, { userId: i.id, analyticsLocation: n });
            }
        },
    },
);
