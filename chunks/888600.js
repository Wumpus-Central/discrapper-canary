var l = n(582128),
    i = n(690521),
    s = n(85883);
function r(e) {
    return e.id ?? e.optionallyDiverseSequence ?? e.surrogates;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = null != e ? r(e) : null,
                n = l.useCallback(
                    () =>
                        null == e ? Promise.resolve([]) : (0, i.D_)({ id: e.id, name: null != e.id ? e.name : r(e) }),
                    [e],
                );
            return (0, s.A)(t, n);
        },
    },
);
