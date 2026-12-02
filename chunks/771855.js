var i = n(855986),
    l = n(177640),
    r = n(48726),
    a = n(204776),
    o = n(474047),
    d = n(734057),
    u = n(309010),
    c = n(851767);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, i.bG)([c.A], () => c.A.getUserProfile(e.id)?.application),
                n = (0, i.bG)([u.Ay, d.A], () => d.A.getChannel(u.Ay.getChannelId())),
                s = (0, l.A)(n);
            (0, o.A)(e, "BotUserProfileAddOrOpenAppButton");
            let p = (0, r.A)(t),
                A = null != t && (s ? (0, a.Aj)(t) : p);
            return { application: t, selectedChannel: n, showOpenAppButton: s, isVisible: A };
        },
    },
);
