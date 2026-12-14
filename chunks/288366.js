var a = i(926675),
    t = i(409067),
    c = i(735321);
i.d(
    p,
    {},
    {
        A: function (n, p, i) {
            return !(
                null == n.applicationId ||
                !0 === n.pending ||
                0 === n.length ||
                a.Z.has(n.applicationId) ||
                (null != p && !(0, c.XX)(p)) ||
                (!i && (0, t.kD)(n))
            );
        },
    },
);
