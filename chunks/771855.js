var i = t(855986),
    l = t(177640),
    r = t(48726),
    a = t(204776),
    o = t(474047),
    d = t(734057),
    u = t(309010),
    c = t(851767);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, i.bG)([c.A], () => c.A.getUserProfile(e.id)?.application),
                t = (0, i.bG)([u.Ay, d.A], () => d.A.getChannel(u.Ay.getChannelId())),
                s = (0, l.A)(t);
            (0, o.A)(e, "BotUserProfileAddOrOpenAppButton");
            let A = (0, r.A)(n),
                p = null != n && (s ? (0, a.Aj)(n) : A);
            return { application: n, selectedChannel: t, showOpenAppButton: s, isVisible: p };
        },
    },
);
