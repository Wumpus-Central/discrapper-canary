var i = n(477900);
n(582128);
var r = n(284009),
    a = n.n(r),
    s = n(855986),
    l = n(192308),
    o = n(231723),
    d = n(768451),
    u = n(241541),
    c = n(298990),
    _ = n(688810),
    E = n(384059),
    f = n(267102),
    A = n(71393),
    h = n(491009),
    I = n(576705),
    p = n(693409),
    m = n(652215),
    g = n(146587);
function T(e) {
    let {
        guild: t,
        channel: r,
        streamUserId: a,
        applicationId: s,
        appContext: d,
        exitFullScreen: u,
        analyticsLocation: c,
        guildScheduledEvent: _,
        source: E,
    } = e;
    (u?.(),
        (0, l.mM)(
            async () => {
                let { default: e } = await Promise.all([
                    n.e(683621),
                    n.e(711162),
                    n.e(684119),
                    n.e(919170),
                    n.e(258398),
                    n.e(658216),
                    n.e(159957),
                    n.e(728136),
                    n.e(680029),
                    n.e(119454),
                    n.e(635864),
                    n.e(447864),
                    n.e(794704),
                ]).then(n.bind(n, 137811));
                return (n) =>
                    (0, i.jsx)(e, {
                        ...n,
                        guild: t,
                        channel: r,
                        streamUserId: a,
                        applicationId: s,
                        analyticsLocation: c,
                        source: E,
                        guildScheduledEvent: _,
                    });
            },
            { modalKey: "stream-invite-modal", contextKey: d === m.BRT.POPOUT ? "popout" : o.SY },
        ));
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    applicationId: t,
                    stream: n,
                    channel: r,
                    exitFullScreen: l,
                    appContext: o,
                    analyticsLocation: S,
                    guildScheduledEvent: N,
                    shouldPrioritizeGroupPlusIcon: C = !1,
                    isRichPresenceInvite: O = !1,
                    iconClassName: R,
                    look: y,
                    size: L,
                    buttonText: b,
                    color: D,
                    ...v
                } = e,
                P = (0, f.Us)(),
                { parentAnalyticsLocation: M } = (0, _.Ay)(),
                U = r?.getGuildId(),
                w = (0, s.bG)([A.A], () => (null != U ? A.A.getGuild(U) : null), [U]),
                G = (0, s.bG)([h.A], () => (null != t ? h.A.getApplicationActivity(t) : void 0)),
                x = null == t || C ? u.GroupPlusIcon : d.ActivitiesPlusIcon,
                k = g.intl.string(g.t["6F9ivu"]);
            return (null != t && (k = g.intl.string(g.t["OzOM/q"])),
            null != n && (k = g.intl.string(g.t["6VQaqd"])),
            null != G && O)
                ? (0, i.jsx)(p.A, {
                      onClick: function () {
                          null != G && (null != M && (0, E.XJ)(M, E.OP.INVITE), c.qf(G, !1, P));
                      },
                      iconComponent: x,
                      label: k,
                      iconClassName: R,
                      look: y,
                      size: L,
                      buttonText: b,
                      color: D ?? void 0,
                  })
                : null != w && null != r && I.A.can(m.xBc.CREATE_INSTANT_INVITE, r)
                  ? (0, i.jsx)(p.A, {
                        onClick: () => {
                            (a()(null != w, "guild cannot be null"),
                                a()(null != r, "channel cannot be null"),
                                null != M && (0, E.XJ)(M, E.OP.INVITE),
                                T({
                                    guild: w,
                                    channel: r,
                                    streamUserId: n?.ownerId,
                                    applicationId: t,
                                    appContext: o ?? P,
                                    exitFullScreen: l,
                                    analyticsLocation: S,
                                    guildScheduledEvent: N,
                                    source: r.isGuildStageVoice() ? m.PE1.STAGE_CHANNEL : m.PE1.STREAM_INVITE,
                                }));
                        },
                        iconComponent: x,
                        label: k,
                        iconClassName: R,
                        look: y,
                        size: L,
                        color: D,
                        buttonText: b,
                        ...v,
                    })
                  : null;
        },
        X: T,
    },
);
