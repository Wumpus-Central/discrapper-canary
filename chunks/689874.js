var i = t(477900),
    l = t(855986),
    s = t(866665),
    r = t(805251),
    o = t(176781),
    a = t(628983),
    c = t(787763),
    u = t(616356),
    d = t(734057),
    g = t(312809),
    x = t(419490),
    p = t(572164),
    h = t(88519),
    A = t(806931),
    f = t(146587),
    C = t(874566);
function j(e) {
    let { channelId: n } = e,
        { marketingEnabled: t } = g.A.useConfig({ location: "autoclips_ea:in_call_clips_chip" });
    return t ? (0, i.jsx)(h.A, { channelId: n }, `clips-in-call-chip-${n}`) : (0, i.jsx)(m, {});
}
function m() {
    return (0, i.jsx)(s.m, {
        text: f.intl.string(f.t.DJXW3G),
        children: (0, i.jsx)("div", {
            className: C.g,
            children: (0, i.jsx)(r.E, {
                type: { text: f.intl.string(f.t.pCMkDb) },
                variant: "secondary",
                icon: o.ClipsIcon,
            }),
        }),
    });
}
t.d(
    n,
    {},
    {
        A: function (e) {
            let { channelId: n } = e,
                t = (0, l.bG)([d.A], () => d.A.getChannel(n)?.isGuildStageVoice() ?? !1, [n]),
                s = (0, l.bG)([u.A, a.A, x.Ay, c.Ay], () => {
                    if (null == n) return !1;
                    let e = u.A.getCurrentUserActiveStream(),
                        t = c.Ay.getVisibleGame()?.windowHandle;
                    return (
                        (!!(0, p.T)() && (null != e || null != t)) ||
                        a.A.getParticipants(n).some(
                            (e) => e.type === A.lp.USER && x.Ay.isClipsEnabledForUser(e.user.id),
                        )
                    );
                }),
                r = (0, h.y)(n);
            return t ? null : r && null != n ? (0, i.jsx)(j, { channelId: n }) : s ? (0, i.jsx)(m, {}) : null;
        },
    },
);
