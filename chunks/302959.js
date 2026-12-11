var i = n(477900);
n(582128);
var r = n(350835),
    a = n(855986),
    s = n(55730),
    l = n(663249),
    o = n(961272),
    d = n(587895),
    c = n(172710),
    u = n(616356),
    _ = n(734057),
    E = n(71393),
    A = n(977997),
    f = n(821589),
    h = n(652215),
    I = n(349789);
function p(e) {
    let { type: t, source: n, activity: r, applicationStream: a, user: s, guildId: l, channelId: d, onAction: c } = e;
    return (0, i.jsx)(o.A, {
        className: (0, f.t)(I, "actions", t),
        type: t,
        source: n,
        activity: r,
        applicationStream: a,
        user: s,
        guildId: l,
        buttonVariant: "primary",
        channelId: d,
        onAction: c,
    });
}
let m = l.A.Types;
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    activity: t,
                    user: n,
                    useStoreStream: o = !0,
                    showActions: f = !0,
                    hideHeader: I = !1,
                    showChannelDetails: m = !1,
                    ...g
                } = e,
                T = (0, a.bG)([A.A, _.A], () => _.A.getChannel(A.A.getVoiceStateForUser(n.id)?.channelId)),
                S = (0, a.bG)([u.A], () => (o ? u.A.getAnyStreamForUser(n.id) : null)),
                N = (0, a.bG)([E.A, A.A, _.A], () =>
                    (0, s.A)(t, h.jUm.EMBEDDED)
                        ? E.A.getGuild(
                              _.A.getChannel(A.A.getVoiceStateForSession(n.id, t?.session_id)?.channelId)?.getGuildId(),
                          )
                        : null,
                ),
                C = (0, a.bG)([E.A], () => (null != S ? E.A.getGuild(S.guildId) : null)),
                O = (0, a.bG)([d.A], () => {
                    if (null != t)
                        if (null != t.application_id) return d.A.getApplication(t.application_id);
                        else return d.A.getApplicationByName(t.name);
                    return null;
                });
            return t?.type === r.$.HANG_STATUS
                ? null
                : (0, i.jsx)(l.A, {
                      ...g,
                      activity: t,
                      user: n,
                      application: O,
                      hideHeader: I,
                      activityGuild: N ?? C,
                      showChannelDetails: m,
                      channel: m ? T : void 0,
                      renderActions: f
                          ? () => (0, i.jsx)(p, { ...g, applicationStream: S, activity: t, user: n })
                          : null,
                      onOpenSpotifyTrack: c.Mp,
                      onOpenSpotifyArtist: c.mN,
                      onOpenSpotifyAlbum: c.QX,
                  });
        },
        M: m,
    },
);
