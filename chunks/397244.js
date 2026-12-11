var i = n(350835),
    r = n(818348);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { activities: t, status: n, applicationStream: a, voiceChannel: s } = e;
            if (n === r.cl.OFFLINE || n === r.cl.INVISIBLE) return !1;
            let l = t?.filter((e) => e.type !== i.$.HANG_STATUS);
            return null != a || null != s || (l?.length ?? 0) > 0;
        },
    },
);
