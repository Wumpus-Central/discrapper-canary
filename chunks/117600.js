var i = n(582128),
    r = n(196765),
    a = n(554146),
    s = n(771781),
    l = n(263775),
    o = n(652215),
    d = n(49999);
let u = [],
    c = (0, r.v)(() => ({ suggestions: u, dismiss: o.tEg }));
function _(e) {
    c.setState({ suggestions: e });
}
n.d(
    t,
    {},
    {
        CU: _,
        E9: u,
        Z0: function () {
            return c((e) => e.suggestions);
        },
        aj: function () {
            return c((e) => e.dismiss);
        },
        fj: function () {
            return c((e) => e.suggestions.length > 0);
        },
        lK: function () {
            let e = (0, s.Ay)((e) => e.postConnectionOpen),
                [t, n] = (0, l.kn)(e ? [a.M.FAVORITES_GUILD_SUGGESTIONS] : []),
                r = t === a.M.FAVORITES_GUILD_SUGGESTIONS;
            return (
                i.useLayoutEffect(() => {
                    c.setState({
                        dismiss: () => {
                            (n(d.i.USER_DISMISS), _(u));
                        },
                    });
                }, [n]),
                i.useLayoutEffect(() => () => c.setState({ dismiss: o.tEg }), []),
                { isEligible: e, isSelected: r }
            );
        },
    },
);
