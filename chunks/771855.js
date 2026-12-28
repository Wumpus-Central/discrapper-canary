var t = n(855986),
    i = n(177640),
    r = n(48726),
    o = n(204776),
    a = n(474047),
    u = n(734057),
    d = n(309010),
    c = n(851767);
n.d(
    l,
    {},
    {
        A: function (e) {
            let l = (0, t.bG)([c.A], () => c.A.getUserProfile(e.id)?.application),
                n = (0, t.bG)([d.Ay, u.A], () => u.A.getChannel(d.Ay.getChannelId())),
                s = (0, i.A)(n);
            (0, a.A)(e, "BotUserProfileAddOrOpenAppButton");
            let A = (0, r.A)(l),
                p = null != l && (s ? (0, o.Aj)(l) : A);
            return { application: l, selectedChannel: n, showOpenAppButton: s, isVisible: p };
        },
    },
);
