var i = n(477900),
    r = n(582128),
    a = n(442433);
function s(e, t) {
    (0, a.L3)(e, async () => {
        let { default: e } = await Promise.all([n.e(146652), n.e(489749), n.e(57729), n.e(972257), n.e(208113)]).then(
            n.bind(n, 806280),
        );
        return (n) => (0, i.jsx)(e, { ...n, navId: t });
    });
}
n.d(
    t,
    {},
    {
        $: function (e) {
            return r.useCallback(
                (t) => {
                    s(t, e);
                },
                [e],
            );
        },
        i: s,
    },
);
