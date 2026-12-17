var l = n(350835),
    r = n(855986),
    i = n(46653),
    a = n(290863),
    o = n(685396);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.bG)([i.default], () => i.default.getId() === e),
                n = (0, o.K)(),
                s = (0, r.bG)([a.A], () =>
                    a.A.findActivity(e, (e) => {
                        let { type: t } = e;
                        return t === l.$.CUSTOM_STATUS;
                    }),
                );
            return t ? n : s;
        },
    },
);
