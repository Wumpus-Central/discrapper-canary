var l = a(582128),
    n = a(855986),
    r = a(121681),
    i = a(492494);
let s = [];
a.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, n.bG)([r.Ay], () => r.Ay.getGuildEmoji(e), [e]);
            return l.useMemo(() => (null == t ? s : t.filter((t) => (0, i.Eg)(t, e))), [t, e]);
        },
    },
);
