var t = l(855986),
    i = l(177640),
    r = l(48726),
    o = l(204776),
    a = l(474047),
    u = l(734057),
    d = l(309010),
    c = l(851767);
l.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, t.bG)([c.A], () => c.A.getUserProfile(e.id)?.application),
                l = (0, t.bG)([d.Ay, u.A], () => u.A.getChannel(d.Ay.getChannelId())),
                s = (0, i.A)(l);
            (0, a.A)(e, "BotUserProfileAddOrOpenAppButton");
            let p = (0, r.A)(n),
                A = null != n && (s ? (0, o.Aj)(n) : p);
            return { application: n, selectedChannel: l, showOpenAppButton: s, isVisible: A };
        },
    },
);
