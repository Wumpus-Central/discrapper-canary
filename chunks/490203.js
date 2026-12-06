n.d(
    t,
    {},
    {
        EC: function (e, t) {
            return null == t || t <= e.version ? null : { ownerId: null, client: null, version: t };
        },
        Ko: function (e, t, n, i) {
            return e.ownerId === t ? e.client !== n : null == e.ownerId || i(e.ownerId, t);
        },
    },
);
