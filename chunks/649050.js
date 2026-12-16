n.d(
    t,
    {},
    {
        Ak: function (e) {
            return "illocon" === e.asset.kind;
        },
        kT: function (e) {
            if ("illocon" !== e.asset.kind) return e.asset.width / e.asset.height;
        },
        pu: function (e) {
            return e.asset.width / e.asset.height;
        },
    },
);
