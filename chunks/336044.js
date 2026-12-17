let r = (0, n(196765).v)(() => ({ isApplying: !1 }));
n.d(
    t,
    {},
    {
        Rj: function (e) {
            r.setState({ isApplying: e });
        },
        i: function () {
            return r((e) => e.isApplying);
        },
        rs: function () {
            return r.getState().isApplying;
        },
    },
);
