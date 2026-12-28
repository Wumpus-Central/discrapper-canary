var a = l(855986),
    n = l(517164),
    i = l(99753),
    r = l(424994);
l.d(
    e,
    {},
    {
        A: function (t) {
            let { activity: e, user: l } = t,
                s = (0, a.bG)(
                    [i.A],
                    () => i.A.getMatchingInboxEntry({ activity: e, userId: l.id, feedId: r.X1.GLOBAL_FEED }),
                    [e, l.id],
                ),
                o = (0, a.bG)([n.A], () => n.A.getMatchingOutboxEntry({ activity: e, userId: l.id }), [e, l.id]);
            return s ?? o;
        },
    },
);
