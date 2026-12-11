t.d(l, { A: () => K });
var e = t(477900),
    n = t(582128),
    s = t(503698),
    a = t.n(s),
    o = t(855986),
    d = t(866665),
    r = t(885574),
    c = t(140735),
    u = t(707554),
    h = t(793574),
    A = t(688810),
    x = t(47167),
    g = t(71393),
    m = t(575731),
    C = t(92240),
    j = t(257367),
    p = t(939496),
    N = t(584904),
    v = t(351638),
    _ = t(316770),
    f = t(435558),
    y = t(3026),
    I = t(834730),
    E = t(778712),
    b = t(562153),
    S = t(996988),
    O = t(378502);
let V = [
        [{ top: 15, left: 15, width: 28, height: 28 }],
        [
            { top: 7, left: 7, width: 20, height: 20 },
            { top: 25, left: 25, width: 26, height: 26 },
        ],
        [
            { top: 5, left: 10, width: 18, height: 18 },
            { top: 15, left: 31, width: 22, height: 22 },
            { top: 29, left: 5, width: 24, height: 24 },
        ],
        [
            { top: 5, left: 5, width: 22, height: 22 },
            { top: 7, left: 33, width: 18, height: 18 },
            { top: 33, left: 7, width: 18, height: 18 },
            { top: 31, left: 31, width: 22, height: 22 },
        ],
    ],
    T = [
        [{ top: 23, left: 23, width: 52, height: 52 }],
        [
            { top: 13, left: 13, width: 32, height: 32 },
            { top: 41, left: 41, width: 44, height: 44 },
        ],
        [
            { top: 9, left: 14, width: 31, height: 31 },
            { top: 27, left: 53, width: 34, height: 34 },
            { top: 52, left: 11, width: 36, height: 36 },
        ],
        [
            { top: 10, left: 10, width: 36, height: 36 },
            { top: 10, left: 57, width: 31, height: 31 },
            { top: 57, left: 10, width: 31, height: 31 },
            { top: 52, left: 52, width: 36, height: 36 },
        ],
    ];
function P(i) {
    let { users: l, channel: t } = i,
        { themeType: n } = (0, p.E)(),
        s = n === S.d.MODAL_V2 ? T : V,
        a = l.length > 4,
        o = l.length - 4 + 1,
        r = o >= 10 ? 3 : 1;
    return (0, e.jsx)("div", {
        className: O.kL,
        children: s[(0, f.clamp)(l.length - 1, 0, s.length - 1)].map((i, n) => {
            let s = l[n];
            return null == s
                ? null
                : (0, e.jsx)(
                      "div",
                      {
                          className: O.n1,
                          style: i,
                          children:
                              a && n === r
                                  ? (0, e.jsx)("div", {
                                        className: O.mB,
                                        children: (0, e.jsx)(I.E, {
                                            variant: "footnote/semibold",
                                            lineClamp: 1,
                                            children: (0, e.jsx)(y.A, { children: o > 99 ? ">99" : `+${o}` }),
                                        }),
                                    })
                                  : (0, e.jsx)(d.m, {
                                        text: b.Ay.getName(t.guild_id, t.id, s),
                                        children: (0, e.jsx)("img", {
                                            className: O.my,
                                            src: s.getAvatarURL(t.guild_id, (0, E.FT)(E._3.SIZE_80)),
                                            alt: "",
                                        }),
                                    }),
                      },
                      s.id,
                  );
        }),
    });
}
var w = t(939249),
    D = t(22231),
    L = t(532622),
    M = t(271683),
    G = t(882840),
    U = t(208971),
    k = t(46054),
    F = t(345640),
    R = t(129230),
    B = t(531648),
    H = t(652215),
    z = t(146587),
    Q = t(105065);
function Y(i) {
    let { voiceChannel: l, onAction: t, onClose: s } = i,
        { themeType: o } = (0, p.E)(),
        { analyticsLocations: d } = (0, A.Ay)(),
        r = (0, F.b)(l),
        c = (0, L.Ay)(l, !0),
        u = (0, U.G)((0, G.l)(l)),
        h = n.useMemo(
            () => (null == u || "" === u ? null : k.A.parseVoiceChannelStatus(u, !0, { channelId: l.id })),
            [u, l.id],
        );
    return (n.useEffect(() => {
        null != h &&
            R.default.track(H.HAw.VOICE_CHANNEL_TOPIC_VIEWED, {
                channel_id: l.id,
                guild_id: l.guild_id,
                location_stack: d,
            });
    }, [h, l.id, l.guild_id, d]),
    c && r)
        ? (0, e.jsxs)(w.D, {
              className: Q.vk,
              onClick: (i) => {
                  (i.stopPropagation(),
                      t({ action: "PRESS_VOICE_CHANNEL_STATUS" }),
                      o === S.d.POPOUT && s?.(),
                      (0, M.A)({ channel: l, sourceAnalyticsLocations: d }));
              },
              children: [
                  (0, e.jsx)(B.A, {
                      text: h ?? z.intl.string(z.t.Mgpxiw),
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      className: Q.Qq,
                  }),
                  (0, e.jsx)(D.PencilIcon, {
                      color: "currentColor",
                      size: "xxs",
                      className: a()(Q.rD, null != h ? Q.R : void 0),
                      "aria-label": z.intl.string(z.t.bt75uw),
                  }),
              ],
          })
        : null != h
          ? (0, e.jsx)(B.A, { text: h, variant: "body-xs/normal", color: "text-subtle", className: Q.Qq })
          : null;
}
var $ = t(70963),
    Z = t(285909),
    q = t(260155);
function K(i) {
    let { user: l, currentUser: t, voiceChannel: s, className: f, onClose: y } = i,
        { themeType: I } = (0, p.E)(),
        { analyticsLocations: E } = (0, A.Ay)(h.A.USER_PROFILE_VOICE_ACTIVITY_CARD),
        b = (0, C.A)({
            display: "voice",
            activity: { type: "VOICE" },
            voiceChannelId: s.id,
            user: l,
            analyticsLocations: E,
        }),
        O = (0, j.A)({ userId: l.id, onAction: b }),
        V = (0, o.bG)([g.A], () => g.A.getGuild(s.guild_id)),
        T = (0, m.A)(s),
        w = (0, x.Ay)(s),
        D = n.useId();
    function L() {
        return (0, e.jsx)("div", {
            className: q.o1,
            children: (0, e.jsx)($.Ay, { channel: s, onAction: b, onClose: y }),
        });
    }
    let M =
        s.isDM() || s.isGroupDM()
            ? z.intl.string(z.t["9FaEzi"])
            : s.isGuildStageVoice()
              ? z.intl.string(z.t.QygGCN)
              : z.intl.string(z.t.msxteM);
    return (0, e.jsx)(A.f5, {
        value: E,
        children: (0, e.jsxs)(N.A, {
            ref: O,
            className: a()(q.Nr, f),
            onAction: b,
            onClose: y,
            "aria-labelledby": D,
            children: [
                (0, e.jsx)(v.A, {
                    text: M,
                    tags: (function () {
                        if (l.id !== t.id) return null;
                        let i = s.isDM() || s.isGroupDM() ? z.intl.string(z.t["+DsWbX"]) : z.intl.string(z.t.xOVEjc);
                        return (0, e.jsx)(d.m, {
                            text: i,
                            children: (0, e.jsx)(r.CircleInformationIcon, { size: "xxs" }),
                        });
                    })(),
                    contextMenu: (0, e.jsx)(Z.A, { display: "voice", user: l, onClose: y }),
                }),
                (0, e.jsx)(c.A, { children: (0, e.jsx)(u.H, { id: D, children: `${M}, ${w}` }) }),
                (0, e.jsx)("div", {
                    className: q.rf,
                    children: (0, e.jsxs)("div", {
                        className: q.Qs,
                        children: [
                            (0, e.jsx)(P, { users: T, channel: s }),
                            (0, e.jsxs)("div", {
                                className: q.zH,
                                children: [
                                    (0, e.jsx)(_.A, { channel: s, guild: V, onAction: b, onClose: y }),
                                    s.isGuildVoice() && (0, e.jsx)(Y, { voiceChannel: s, onAction: b, onClose: y }),
                                    I === S.d.MODAL_V2 && L(),
                                ],
                            }),
                        ],
                    }),
                }),
                I !== S.d.MODAL_V2 && L(),
            ],
        }),
    });
}
