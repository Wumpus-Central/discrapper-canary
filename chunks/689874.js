var l = n(477900),
    s = n(855986),
    r = n(866665),
    i = n(805251),
    a = n(176781),
    o = n(628983),
    c = n(787763),
    u = n(616356),
    d = n(734057),
    A = n(312809),
    g = n(419490),
    f = n(572164),
    h = n(88519),
    p = n(806931),
    x = n(146587),
    m = n(874566);
function C(e) {
    let { channelId: t } = e,
        { marketingEnabled: n } = A.A.useConfig({ location: "autoclips_ea:in_call_clips_chip" });
    return n ? (0, l.jsx)(h.A, { channelId: t }, `clips-in-call-chip-${t}`) : (0, l.jsx)(E, {});
}
function E() {
    return (0, l.jsx)(r.m, {
        text: x.intl.string(x.t.DJXW3G),
        children: (0, l.jsx)("div", {
            className: m.g,
            children: (0, l.jsx)(i.E, {
                type: { text: x.intl.string(x.t.pCMkDb) },
                variant: "secondary",
                icon: a.ClipsIcon,
            }),
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t } = e,
                n = (0, s.bG)([d.A], () => d.A.getChannel(t)?.isGuildStageVoice() ?? !1, [t]),
                r = (0, s.bG)([u.A, o.A, g.Ay, c.Ay], () => {
                    if (null == t) return !1;
                    let e = u.A.getCurrentUserActiveStream(),
                        n = c.Ay.getVisibleGame()?.windowHandle;
                    return (
                        (!!(0, f.T)() && (null != e || null != n)) ||
                        o.A.getParticipants(t).some(
                            (e) => e.type === p.lp.USER && g.Ay.isClipsEnabledForUser(e.user.id),
                        )
                    );
                }),
                i = (0, h.y)(t);
            return n ? null : i && null != t ? (0, l.jsx)(C, { channelId: t }) : r ? (0, l.jsx)(E, {}) : null;
        },
    },
);
