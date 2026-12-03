var i = n(582128),
    s = n(690521),
    l = n(85883);
function r(e) {
    return e.id ?? e.optionallyDiverseSequence ?? e.surrogates;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = null != e ? r(e) : null,
                n = i.useCallback(
                    () =>
                        null == e ? Promise.resolve([]) : (0, s.D_)({ id: e.id, name: null != e.id ? e.name : r(e) }),
                    [e],
                );
            return (0, l.A)(t, n);
        },
    },
);
