var i = n(477900);
n(582128);
var l = n(855986),
    a = n(646514),
    s = n(534514),
    r = n(831544),
    o = n(834730),
    c = n(177953),
    d = n(367513),
    u = n(793574),
    p = n(688810),
    h = n(628983),
    A = n(384059),
    m = n(715989),
    g = n(693409),
    x = n(129095),
    C = n(113783),
    f = n(597886),
    I = n(776781),
    N = n(446600),
    E = n(571909),
    y = n(623413),
    j = n(717965),
    T = n(895903),
    _ = n(458721),
    v = n(146587),
    S = n(925556),
    P = n(853325);
n.d(
    t,
    {},
    {
        Pb: function (e) {
            let { channel: t } = e,
                n = (0, C.uy)(t.id),
                l = (0, C.zy)(t.id, f.ip.AUDIENCE);
            return (0, i.jsxs)("div", {
                className: S.Qf,
                children: [
                    (0, i.jsx)(r.MicrophoneIcon, { size: "xs", color: a.A.colors.TEXT_MUTED }),
                    (0, i.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: v.intl.format(v.t.chmM9N, { count: n }),
                    }),
                    (0, i.jsx)(c.GroupIcon, { size: "xs", color: a.A.colors.TEXT_MUTED }),
                    (0, i.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: v.intl.format(v.t["+v2pN2"], { count: l }),
                    }),
                ],
            });
        },
        Ti: function (e) {
            let { channel: t } = e,
                { analyticsLocations: n } = (0, p.Ay)(u.A.VOICE_CONTROL_TRAY),
                { isOnStartStageScreen: l } = (0, E.Ay)();
            return (0, i.jsx)(p.f5, { value: n, children: (0, i.jsx)(j.A, { channel: t, isOnStartStageScreen: l }) });
        },
        di: function (e) {
            let { channel: t, className: n } = e,
                { parentAnalyticsLocation: a } = (0, p.Ay)(),
                s = (0, l.bG)([h.A], () => h.A.getStageAudienceSidebarOpen(t.id), [t.id]),
                r = (0, I.Ni)(t.id),
                u = (0, C.zy)(t.id, f.ip.REQUESTED_TO_SPEAK_ONLY),
                m = r ? u : 0,
                x = v.intl.string(_.default.Ds8IST);
            return (
                s
                    ? (x = v.intl.string(_.default["ZSmz+r"]))
                    : m > 0 && (x = v.intl.formatToPlainString(_.default.IQmRBE, { count: m })),
                (0, i.jsx)(g.A, {
                    className: n,
                    label: x,
                    isActive: s,
                    tooltipPosition: "bottom",
                    iconComponent: (e) => {
                        let { className: t } = e;
                        return (0, i.jsxs)("div", {
                            className: S.Sl,
                            children: [
                                (0, i.jsx)(c.GroupIcon, { className: t, color: "currentColor" }),
                                m > 0
                                    ? (0, i.jsx)(o.E, {
                                          className: S.gC,
                                          variant: "body-xs/semibold",
                                          color: "none",
                                          children: m > 99 ? "99+" : m,
                                      })
                                    : null,
                            ],
                        });
                    },
                    onClick: () => {
                        ((0, A.XJ)(a, A.OP.OPEN_REQUEST_TO_SPEAK_SIDEBAR, !s),
                            d.A.updateStageAudienceSidebarOpen(t.id, !s));
                    },
                })
            );
        },
        nM: function (e) {
            let { channel: t, inCall: n, hasConnectPermission: l, hasSpeakers: a, children: r } = e,
                { isOnStartStageScreen: o } = (0, E.Ay)();
            (0, E.vI)(t);
            let c = (0, C.E5)(t.id, f.ip.SPEAKER);
            return o
                ? (0, i.jsx)(T.A, {
                      channel: t,
                      onContinueClick: () => {
                          ((0, E.ek)(!1), n || (0, x.cy)(t));
                      },
                  })
                : n
                  ? a
                      ? r
                      : (0, i.jsxs)("div", {
                            className: P.kL,
                            children: [
                                (0, i.jsx)(m.A, {}),
                                (0, i.jsx)(s.D, {
                                    className: S.uQ,
                                    variant: "heading-lg/medium",
                                    children: v.intl.string(_.default["P63Z/o"]),
                                }),
                            ],
                        })
                  : (0, i.jsx)(y.A, { participants: c, channel: t, hasConnectPermission: l });
        },
        nd: function (e) {
            return (0, l.bG)(
                [N.A],
                () => (e.isGuildStageVoice() ? N.A.getStageInstanceByChannel(e.id)?.topic : void 0),
                [e],
            );
        },
    },
);
