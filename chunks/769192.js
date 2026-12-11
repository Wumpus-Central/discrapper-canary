var t = n(477900);
n(582128);
var a = n(855986),
    r = n(165862),
    s = n(477782),
    l = n(442433),
    c = n(847767),
    d = n(358367),
    o = n(793574),
    A = n(886393),
    h = n(475777),
    C = n(511904),
    E = n(995102),
    N = n(288104),
    p = n(836887),
    u = n(304694),
    g = n(671483),
    v = n(217563),
    x = n(50268),
    _ = n(446600),
    I = n(914853),
    X = n(708653),
    j = n(297460),
    b = n(652215),
    k = n(146587);
let L = (0, d.A)(
    (0, c.A)(
        function (e) {
            let { channel: i, guild: n, onSelect: c, widgetType: d } = e,
                o = i.isGuildStageVoice(),
                b = (0, a.bG)([_.A], () => (o ? _.A.getStageInstanceByChannel(i.id) : void 0), [o, i.id]),
                L = (0, C.A)(i),
                O = (0, A.A)(i),
                { toggleFavoriteItem: V } = (0, X.Ay)(I.x.VOICE, i, d),
                y = (0, E.A)(i),
                S = (0, h.A)(i, n, b),
                T = (0, j.A)({ kind: "CHANNEL", channel: i, guildId: n.id }, d),
                H = (0, x.A)({ id: i.id, label: k.intl.string(k.t.gFHI3k) }),
                M = (0, u.A)(i),
                U = (0, p.A)(i, "OverlayChannelListVoiceChannelContextMenu"),
                f = (0, g.A)(i, n),
                m = (0, v.A)(i, n.id),
                w = (0, N.A)(i);
            return (0, t.jsxs)(r.W, {
                navId: "overlay-channel-context",
                onClose: l.Z_,
                "aria-label": k.intl.string(k.t.Xm41aV),
                onSelect: c,
                children: [
                    (0, t.jsxs)(s.rX, { children: [T, V, S, O] }, "primary-actions"),
                    (0, t.jsxs)(s.rX, { children: [m, L, f, M] }, "voice-actions"),
                    (0, t.jsxs)(s.rX, { children: [y, w] }, "notifications"),
                    (0, t.jsx)(s.rX, { children: U }, "report-actions"),
                    (0, t.jsx)(s.rX, { children: H }, "developer-actions"),
                ],
            });
        },
        { object: b.ZSU.CONTEXT_MENU },
    ),
    [o.A.CONTEXT_MENU, o.A.OVERLAY, o.A.CHANNEL_LIST_VOICE_CHANNEL_MENU],
);
n.d(i, {}, { default: L });
