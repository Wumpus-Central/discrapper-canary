var l = n(582128),
    r = n(855986),
    i = n(121681),
    o = n(492494);
let a = [];
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.bG)([i.Ay], () => i.Ay.getGuildEmoji(e), [e]);
            return l.useMemo(() => (null == t ? a : t.filter((t) => (0, o.Eg)(t, e))), [t, e]);
        },
    },
);
