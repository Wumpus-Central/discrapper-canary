(t.d(i, { A: () => ig }), t(321073));
var n = t(477900),
    l = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(855986),
    d = t(451988),
    o = t(717558),
    u = t(933958),
    c = t(46653),
    m = t(290863),
    A = t(894768),
    h = t(778383);
let g = [];
var f = t(627363),
    p = t(429913),
    I = t(202163),
    v = t(550946),
    S = t(575675),
    y = t(404598),
    x = t(192308),
    N = t(717421),
    _ = t(954040),
    E = t(939249),
    C = t(283973),
    b = t(866665),
    j = t(834730),
    T = t(789645),
    G = t(320448),
    O = t(775602),
    P = t(793574),
    V = t(688810),
    k = t(139286),
    M = t(713517),
    R = t(71393),
    U = t(576705),
    w = t(129230),
    D = t(284009),
    L = t.n(D),
    F = t(350835),
    B = t(315710),
    z = t(177953),
    K = t(935154),
    Y = t(652215),
    q = t(778712),
    H = t(97808),
    $ = t(863610),
    W = t(287912),
    Z = t(774300),
    J = t(566903),
    X = t(714114),
    Q = t(864436),
    ee = t(835072),
    ei = t(47167),
    et = t(854627),
    en = t(10862),
    el = t(696451),
    es = t(958590),
    ea = t(427262),
    er = t(548036),
    ed = t(146587),
    eo = t(469640);
let eu = "VoiceInviteSuggestionsPopover";
function ec(e) {
    let { channel: i, forceOpen: s, onHover: r, setPopoutRef: d, closePopout: o } = e,
        u = l.useRef(null),
        c = (0, M.M)(u),
        m = (0, er.kt)({ channel: i }),
        { analyticsLocations: A } = (0, V.Ay)(P.A.VOICE_INVITE_SUGGESTIONS_POPOVER);
    (l.useEffect(() => {
        s && u.current?.focus();
    }, [s]),
        (0, k.A)({
            name: y.ImpressionNames.VOICE_INVITE_SUGGESTIONS_POPOVER,
            type: y.ImpressionTypes.POPOUT,
            properties: { voice_channel_id: i.id, voice_guild_id: i.guild_id, location_stack: A },
        }),
        l.useEffect(() => {
            d?.(u.current);
        }, [d]),
        l.useEffect(() => {
            r?.(c);
        }, [r, c]));
    let h = l.useCallback(() => {
        let e = R.A.getGuild(i.guild_id);
        (L()(null != e, "VoiceInviteSuggestionsPopover must be used in context of a guild"),
            (0, x.mM)(async () => {
                let { default: l } = await Promise.all([
                    t.e(683621),
                    t.e(711162),
                    t.e(919170),
                    t.e(159957),
                    t.e(728136),
                    t.e(680029),
                    t.e(635864),
                    t.e(447864),
                    t.e(794704),
                ]).then(t.bind(t, 137811));
                return (t) => (0, n.jsx)(l, { ...t, guild: e, channel: i, source: Y.PE1.VOICE_INVITE_SUGGESTIONS });
            }),
            o());
    }, [i, o]);
    return (
        (0, B.tj)(u, { disable: !s }),
        (0, n.jsx)("div", {
            role: "dialog",
            tabIndex: -1,
            ref: u,
            "aria-label": ed.intl.string(ed.t.o53CL2),
            className: eo.oO,
            children: (0, n.jsx)("div", {
                className: eo.vW,
                children: (0, n.jsxs)("ul", {
                    className: eo.p_,
                    children: [
                        m.map((e) => (0, n.jsx)(em, { channel: i, user: e }, e.id)),
                        (0, n.jsxs)(E.D, {
                            tag: "li",
                            onClick: h,
                            className: a()(eo.nM, eo.vk),
                            children: [
                                (0, n.jsx)("div", {
                                    className: eo.R4,
                                    children: (0, n.jsx)(z.GroupIcon, { size: "custom", className: eo.Kk }),
                                }),
                                (0, n.jsx)(j.E, {
                                    variant: "body-sm/medium",
                                    className: eo.UU,
                                    lineClamp: 1,
                                    children: ed.intl.string(ed.t.NOP3Ry),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        })
    );
}
function em(e) {
    let { channel: i, user: t } = e,
        s = i.guild_id,
        d = l.useRef(null),
        o = (0, r.bG)([el.Ay], () => el.Ay.getMember(s, t.id), [s, t.id]),
        { isHoveringOrFocusing: u } = (0, M.A)(d),
        [c, A] = l.useState(null),
        {
            status: h,
            isMobileOnline: g,
            activities: f,
        } = (0, r.cf)(
            [m.A],
            () => ({
                status: m.A.getStatus(t.id, s),
                isMobileOnline: m.A.isMobileOnline(t.id),
                activities: m.A.getActivities(t.id, s),
            }),
            [t.id, s],
        ),
        { activityStatusText: p, activityStatusIcon: I } = l.useMemo(() => {
            let e = f.find((e) => e.type !== F.$.CUSTOM_STATUS && e.type !== F.$.HANG_STATUS);
            return { activityStatusText: (0, J.A)(e, !1), activityStatusIcon: null == e ? void 0 : (0, ee.f)(e) };
        }, [f]),
        { voiceChannel: v } = (0, X.Ay)({ userId: t.id }),
        S = (0, ei.Ay)(v),
        y = (0, K.S3)(Y.clD.ONLINE),
        x = "success" === c || "sending" === c,
        N = l.useCallback(async () => {
            if (x) return;
            A("sending");
            let e = await (async function () {
                let e = es.A.getInvite(i.id, {}) ?? null;
                if (null == e) {
                    if (!U.A.can(Y.xBc.CREATE_INSTANT_INVITE, i)) return null;
                    try {
                        await W.Ay.createInvite(i.id, {}, eu);
                    } catch (e) {
                        return null;
                    }
                    e = es.A.getInvite(i.id, {}) ?? null;
                }
                return e?.code ?? null;
            })();
            null == e
                ? A(null)
                : Z.A.enqueue(
                      {
                          type: Z.F.USER,
                          user: t,
                          inviteKey: e,
                          location: eu,
                          inviteAnalyticsMetadata: { source: Y.PE1.VOICE_INVITE_SUGGESTIONS },
                      },
                      (e) => {
                          A(e ? "success" : null);
                      },
                  );
        }, [x, t, i]),
        {
            avatarDecorationSrc: _,
            avatarSrc: b,
            eventHandlers: T,
        } = (0, et.A)({ userId: t.id, size: q._3.SIZE_24, animateOnHover: !u, guildId: s });
    if (null == o) return null;
    let G = ea.Ay.getName(t),
        O = ed.intl.string(ed.t.jYnGPG),
        P = h !== Y.clD.OFFLINE ? h : void 0,
        V = null != p.text,
        k = null != v && null != S;
    return (0, n.jsxs)(E.D, {
        innerRef: d,
        tag: "li",
        className: a()(eo.nM, { [eo.vk]: !x }),
        "aria-disabled": x,
        onClick: N,
        "aria-label": O,
        children: [
            (0, n.jsx)(H.eu, {
                className: eo.my,
                "aria-label": G,
                size: q._3.SIZE_24,
                src: b,
                avatarDecoration: _,
                status: P,
                isMobile: g,
                ...T,
            }),
            (0, n.jsxs)("div", {
                className: eo.VW,
                children: [
                    (0, n.jsx)(j.E, { variant: "body-sm/medium", className: eo.UU, lineClamp: 1, children: G }),
                    (k || V) &&
                        (0, n.jsxs)("div", {
                            className: eo.J2,
                            children: [
                                k
                                    ? (0, n.jsx)(en.A, { size: "custom", color: y, channel: v, className: eo.RI })
                                    : null != I
                                      ? (0, n.jsx)(Q.A, { icon: I, className: eo.RI })
                                      : null,
                                (0, n.jsx)(j.E, {
                                    variant: "body-xs/medium",
                                    color: "text-status-online",
                                    lineClamp: 1,
                                    children: k ? S : p.text,
                                }),
                            ],
                        }),
                ],
            }),
            "sending" === c &&
                (0, n.jsx)("div", { className: eo.r$, children: (0, n.jsx)($.n, { dotRadius: 2, themed: !0 }) }),
            "success" === c &&
                (0, n.jsx)(j.E, {
                    variant: "body-xs/medium",
                    color: "text-muted",
                    className: eo.h5,
                    lineClamp: 1,
                    children: ed.intl.string(ed.t["8BEiNn"]),
                }),
            null == c &&
                (0, n.jsx)("div", {
                    className: eo.SB,
                    children: (0, n.jsx)(C.UserPlusIcon, { color: "currentColor", size: "sm", className: eo.Kk }),
                }),
        ],
    });
}
t(281405);
var eA = t(811041),
    eh = t(254849);
function eg(e) {
    return 1 - Math.pow(1 - e, 4);
}
function ef(e) {
    let { channel: i, onClose: s } = e,
        d = l.useRef(null),
        o = l.useRef(null),
        [u, c] = l.useState(!1),
        [m, A] = l.useState(0),
        { analyticsLocations: h } = (0, V.Ay)(P.A.VOICE_INVITE_SUGGESTIONS);
    (0, k.A)({
        name: y.ImpressionNames.VOICE_INVITE_SUGGESTIONS_ENTRYPOINT,
        type: y.ImpressionTypes.VIEW,
        properties: { voice_channel_id: i.id, voice_guild_id: i.guild_id, location_stack: h },
    });
    let g = (0, r.bG)([U.A], () => U.A.can(Y.xBc.CREATE_INSTANT_INVITE, i), [i]),
        f = (0, r.bG)([R.A], () => R.A.getGuild(i.guild_id)),
        p = (0, r.bG)([O.Ay], () => O.Ay.useReducedMotion),
        [I, v] = l.useState(!1),
        D = l.useRef(null),
        L = (0, M.M)(g ? d : D),
        [F, B] = l.useState(!1),
        { isFocusing: z } = (0, M.A)(o),
        [K, q] = l.useState(!1),
        H = L || F || K,
        $ = l.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "unknown";
                (w.default.track(Y.HAw.VOICE_INVITE_SUGGESTIONS_ENTRYPOINT_CLOSED, {
                    reason: e,
                    channel_id: i.id,
                    guild_id: i.guild_id,
                    location_stack: h,
                }),
                    c(!1),
                    s?.());
            },
            [i.id, i.guild_id, s, h],
        ),
        W = l.useCallback(() => {
            null != f &&
                (0, x.mM)(async () => {
                    let { default: e } = await Promise.all([
                        t.e(683621),
                        t.e(711162),
                        t.e(919170),
                        t.e(159957),
                        t.e(728136),
                        t.e(680029),
                        t.e(635864),
                        t.e(447864),
                        t.e(794704),
                    ]).then(t.bind(t, 137811));
                    return (t) => (0, n.jsx)(e, { ...t, guild: f, channel: i, source: Y.PE1.VOICE_INVITE_SUGGESTIONS });
                });
        }, [f, i]),
        [Z, J] = (0, N.z)(() => ({
            from: { height: "0px" },
            to: { height: "32px" },
            config: { duration: 200, easing: eg, clamp: !0 },
        })),
        X = l.useCallback(
            (e) => {
                (v(!0), J({ to: { height: "0px" }, onRest: () => $(e) }));
            },
            [J, $],
        );
    l.useEffect(() => {
        if (H) return void c(!0);
        let e = setTimeout(() => {
            c(!1);
        }, 150);
        return () => {
            clearTimeout(e);
        };
    }, [H]);
    let Q = l.useRef(null);
    l.useEffect(() => {
        if (H || p) {
            Q.current = null;
            return;
        }
        let e = setTimeout(() => X("timeout"), null != Q.current ? Math.max(1e4 - (Date.now() - Q.current), 0) : 1e4);
        return (
            null == Q.current && (A((e) => e + 1), (Q.current = Date.now())),
            () => {
                clearTimeout(e);
            }
        );
    }, [H, p, X]);
    let ee = l.useCallback(() => {
            c(!0);
        }, []),
        ei = l.useCallback(() => {
            (c(!1), B(!1), K && (q(!1), d.current?.focus()));
        }, [K]);
    return g
        ? (0, n.jsx)(_.Y, {
              targetElementRef: d,
              shouldShow: u,
              position: "right",
              align: "top",
              spacing: 17,
              popoutKey: "voice-invite-suggestions-button",
              renderPopout: (e) => (0, n.jsx)(ec, { channel: i, onHover: B, forceOpen: K, ...e }),
              onRequestOpen: ee,
              onRequestClose: ei,
              children: (e) => {
                  let { onClick: i, ...t } = e;
                  return (0, n.jsx)(S.animated.div, {
                      className: eA.lY,
                      style: Z,
                      children: (0, n.jsx)(E.D, {
                          innerRef: d,
                          className: a()({ [eA.vk]: !I }, eh.q7, eh.L9, eh.vk),
                          focusProps: { offset: { right: 4 } },
                          "aria-disabled": I,
                          "aria-label": ed.intl.string(ed.t.F3qiJr),
                          onClick: W,
                          ignoreKeyPress: z,
                          ...t,
                          children: (0, n.jsxs)("div", {
                              className: a()(eA.Qs, eh.Qs),
                              children: [
                                  (0, n.jsxs)("div", {
                                      className: eA.R4,
                                      style: { "--custom-voice-invite-suggestions-timer-size": 24 },
                                      children: [
                                          p
                                              ? null
                                              : (0, n.jsxs)(
                                                    "svg",
                                                    {
                                                        className: a()(eA.O1, { [eA.Ft]: H }),
                                                        viewBox: "0 0 24 24",
                                                        style: {
                                                            "--custom-voice-invite-suggestions-timer-duration": 1e4,
                                                        },
                                                        children: [
                                                            (0, n.jsx)("circle", { className: eA.qB }),
                                                            (0, n.jsx)("circle", { className: eA.hN }),
                                                        ],
                                                    },
                                                    `voice-invite-suggestions-timer-${m}`,
                                                ),
                                          (0, n.jsx)(C.UserPlusIcon, {
                                              size: "custom",
                                              width: 14,
                                              height: 14,
                                              color: "currentColor",
                                              className: a()(eA.Hk, eA.Kk),
                                          }),
                                      ],
                                  }),
                                  (0, n.jsx)(b.m, {
                                      text: ed.intl.string(ed.t["EE+P0H"]),
                                      overflowOnly: !0,
                                      children: (0, n.jsx)(j.E, {
                                          variant: "body-sm/medium",
                                          className: eA.Pf,
                                          lineClamp: 1,
                                          children: ed.intl.string(ed.t["EE+P0H"]),
                                      }),
                                  }),
                                  (0, n.jsx)("div", {
                                      ref: o,
                                      children: L
                                          ? (0, n.jsx)(E.D, {
                                                className: eA.VN,
                                                onClick: (e) => {
                                                    (e.stopPropagation(), X("user_explicit"));
                                                },
                                                "aria-label": ed.intl.string(ed.t.cpT0Cq),
                                                children: (0, n.jsx)(T.XSmallIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    className: eA.Kk,
                                                }),
                                            })
                                          : (0, n.jsx)(E.D, {
                                                onClick: (e) => {
                                                    (e.stopPropagation(), q(!0));
                                                },
                                                children: (0, n.jsx)(G.ChevronSmallRightIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                    className: eA.Kk,
                                                }),
                                            }),
                                  }),
                              ],
                          }),
                      }),
                  });
              },
          })
        : null;
}
var ep = t(551826),
    eI = t(209932),
    ev = t(541157),
    eS = t(530804),
    ey = t(955283),
    ex = t(481947),
    eN = t(616356),
    e_ = t(24898),
    eE = t(495867),
    eC = t(528767),
    eb = t(485296),
    ej = t(977997),
    eT = t(597601),
    eG = t(367513),
    eO = t(442433),
    eP = t(597798),
    eV = t(401843),
    ek = t(296216),
    eM = t(480890),
    eR = t(643501),
    eU = t(544105),
    ew = t(652896),
    eD = t(279250),
    eL = t(346846),
    eF = t(342296),
    eB = t(287809),
    ez = t(95362),
    eK = t(80682),
    eY = t(845056),
    eq = t(685399),
    eH = t(960076),
    e$ = t(323073),
    eW = t(597306),
    eZ = t(268218),
    eJ = t(609425),
    eX = t(16371),
    eQ = t(834757),
    e0 = t(727353),
    e1 = t(217356),
    e7 = t(208284),
    e2 = t(729829),
    e6 = t(25528),
    e5 = t(655724),
    e3 = t(832163),
    e8 = t(533562),
    e9 = t(329554),
    e4 = t(699976),
    ie = t(8936);
let ii = (0, eZ.Fe)({
    createPromise: () =>
        Promise.all([
            t.e(419121),
            t.e(489020),
            t.e(919789),
            t.e(669130),
            t.e(735042),
            t.e(802890),
            t.e(574858),
            t.e(74886),
            t.e(143882),
            t.e(656997),
            t.e(101105),
            t.e(263406),
            t.e(1955),
            t.e(341161),
            t.e(410526),
            t.e(202985),
            t.e(603619),
            t.e(175927),
            t.e(470126),
            t.e(227853),
            t.e(286615),
            t.e(311541),
            t.e(795854),
            t.e(870088),
            t.e(118995),
            t.e(571163),
            t.e(586662),
            t.e(831377),
            t.e(709976),
            t.e(672224),
            t.e(953343),
            t.e(279774),
            t.e(763945),
            t.e(261204),
            t.e(686731),
            t.e(807432),
            t.e(873532),
            t.e(590088),
            t.e(807003),
            t.e(46083),
            t.e(889957),
            t.e(244289),
            t.e(906470),
            t.e(736663),
            t.e(361243),
            t.e(82937),
            t.e(987221),
            t.e(157064),
            t.e(156957),
            t.e(918786),
            t.e(701335),
            t.e(257935),
            t.e(724086),
            t.e(358937),
            t.e(448738),
            t.e(206189),
            t.e(804439),
            t.e(795345),
            t.e(894292),
            t.e(153302),
            t.e(88683),
            t.e(239204),
            t.e(923981),
            t.e(619747),
            t.e(972281),
            t.e(307107),
            t.e(896622),
            t.e(466592),
            t.e(73946),
            t.e(228271),
            t.e(130708),
            t.e(847445),
            t.e(547510),
            t.e(966366),
            t.e(983513),
            t.e(76928),
            t.e(699250),
            t.e(528311),
            t.e(156422),
            t.e(665509),
            t.e(70379),
            t.e(417333),
            t.e(513677),
            t.e(863232),
            t.e(332447),
            t.e(11301),
            t.e(959880),
            t.e(77333),
            t.e(850947),
            t.e(910471),
            t.e(813451),
            t.e(430858),
            t.e(364827),
            t.e(16034),
            t.e(942374),
            t.e(827789),
            t.e(960235),
            t.e(486137),
            t.e(646284),
            t.e(733115),
            t.e(80421),
            t.e(206027),
            t.e(393471),
            t.e(637492),
            t.e(198329),
            t.e(752278),
            t.e(678157),
            t.e(755936),
            t.e(147662),
            t.e(990067),
            t.e(385154),
            t.e(130795),
            t.e(313537),
            t.e(397270),
            t.e(406222),
            t.e(761597),
            t.e(373122),
            t.e(221856),
            t.e(686367),
            t.e(971508),
            t.e(397451),
            t.e(920913),
            t.e(274501),
            t.e(965152),
            t.e(692990),
            t.e(305834),
            t.e(745959),
            t.e(858529),
            t.e(599411),
            t.e(481987),
            t.e(595653),
            t.e(958038),
            t.e(719466),
            t.e(832728),
            t.e(406174),
            t.e(27355),
            t.e(282833),
            t.e(77473),
            t.e(547801),
            t.e(538513),
            t.e(677420),
            t.e(186212),
            t.e(325047),
            t.e(919726),
            t.e(415545),
            t.e(374758),
            t.e(144179),
            t.e(401980),
            t.e(946430),
            t.e(949013),
            t.e(309763),
            t.e(820667),
        ]).then(t.bind(t, 128790)),
    webpackId: 128790,
});
function it(e) {
    let { user: i, channel: t, activity: l, activityApplicationId: s, withGiftingBreadcrumb: a, onAction: r } = e,
        d = (0, n.jsx)(e9.A, { presenceActivity: l, channel: t, userId: i.id, onAction: r });
    return a && null != s
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  d,
                  (0, n.jsx)(ii, {
                      className: ie.L,
                      applicationId: s,
                      userIds: [i.id],
                      location: "voice_channel",
                      guildId: t.guild_id,
                      channelId: t.id,
                      numWishlistItems: 2,
                      cardSpec: e4.Z.SIZE_110,
                  }),
              ],
          })
        : d;
}
function il(e) {
    let { user: i, guildId: t } = e,
        l = (0, r.bG)([el.Ay], () => el.Ay.getMember(t, i.id)),
        s = ea.Ay.useName(i),
        a = l?.nick ?? s,
        d = (0, eJ.A)({ userId: i.id, guildId: t }),
        { avatarDecorationSrc: o, avatarSrc: u } = (0, et.A)({ userId: i.id, size: q._3.SIZE_32, guildId: t }),
        {
            status: c,
            isMobileOnline: A,
            activities: h,
        } = (0, r.cf)([m.A], () => ({
            status: m.A.getStatus(i.id, t),
            isMobileOnline: m.A.isMobileOnline(i.id),
            activities: m.A.getActivities(i.id, t),
        }));
    return (0, n.jsxs)("div", {
        className: ie.N1,
        children: [
            (0, n.jsx)(H.eu, {
                src: u,
                size: q._3.SIZE_32,
                "aria-label": a,
                avatarDecoration: o,
                status: (0, eH.A)(h) ? Y.clD.STREAMING : c === Y.clD.OFFLINE ? void 0 : c,
                isMobile: A,
                className: ie.my,
            }),
            (0, n.jsx)("div", {
                className: ie.Qq,
                children: (0, n.jsx)(e1.default, {
                    primaryGuild: i.primaryGuild,
                    userId: i.id,
                    contextGuildId: t,
                    children: (0, n.jsx)(j.E, {
                        variant: "body-sm/medium",
                        lineClamp: 1,
                        children: (0, n.jsx)(eX.A, { userName: a, displayNameStyles: d }),
                    }),
                }),
            }),
        ],
    });
}
function is(e) {
    let i,
        t,
        { channel: s, user: a, onAction: d, excludeActivity: o, onWatchStream: u, setPopoutRef: c } = e,
        A = l.useMemo(() => ({ [s.guild_id]: [a.id] }), [s.guild_id, a.id]);
    (0, eK.Eq)(A, "VoiceUserActivities");
    let h = (0, r.bG)([eN.A], () => eN.A.getStreamForUser(a.id, s.getGuildId()), [s, a.id]),
        g = (0, r.bG)([m.A], () => (0, eQ.nr)(h, m.A), [h]),
        f = (0, eW.r)() && (0, e$.UK)(s.id),
        p =
            ((i = (0, eq.Ay)(s)),
            (t = l.useMemo(() => i.filter((e) => e.embeddedActivity.userIds.has(a.id)), [i, a.id])),
            [...(0, eq.Rz)(t).values()]),
        I = (0, e8.W)(),
        v = (0, r.bG)([e3.A], () => e3.A.getDetectableIdsToApplicationIds()),
        S = o ?? g,
        y = (0, eY.m)(a, S),
        { enabled: x } = e7.A.useConfig({ guildId: s.guild_id, location: "VoiceUserPopout" }),
        N = (0, e2.u)(a.id, s),
        _ = (0, e6.Ay)(a.id),
        E = x && null != N && 0 === _.length,
        C = null != h && null != u && !f,
        b = C || y.length > 0 || p.length > 0 || E;
    if (
        (l.useEffect(() => {
            b &&
                w.default.track(Y.HAw.OPEN_POPOUT, {
                    type: "Voice User Activities",
                    channel_id: s.id,
                    other_user_id: a.id,
                });
        }, [b, s.id, a.id]),
        !b)
    )
        return null;
    let j = (0, n.jsxs)(n.Fragment, {
        children: [
            C &&
                (0, n.jsx)(e0.P, {
                    stream: h,
                    streamActivity: g,
                    user: a,
                    onWatchStream: u,
                    onAction: d,
                    showHeader: !0,
                }),
            p.map((e) =>
                (0, n.jsx)(
                    e9.A,
                    {
                        userId: a.id,
                        embeddedApp: e,
                        presenceActivity: e.presenceActivity ?? void 0,
                        channel: s,
                        onAction: d,
                    },
                    e.application.id,
                ),
            ),
            y.map((e) => {
                let i = I ?? e.application_id;
                return (0, n.jsx)(
                    it,
                    {
                        user: a,
                        channel: s,
                        activityApplicationId: i,
                        activity: e,
                        withGiftingBreadcrumb: null != i && null != v[i],
                        onAction: d,
                    },
                    e.application_id,
                );
            }),
            E && (0, n.jsx)(e5.B, { userId: a.id, channel: s, onAction: d }),
        ],
    });
    return (0, n.jsxs)("div", {
        className: ie.kL,
        ref: c,
        children: [
            (0, n.jsx)(il, { user: a, guildId: s.guild_id }),
            (0, n.jsx)(ez.Ip, { className: ie.XG, children: j }),
        ],
    });
}
var ia = t(55010),
    ir = t(321313);
function id(e) {
    let { numUsers: i } = e;
    return (0, n.jsx)("div", {
        className: ir.BN,
        children: (0, n.jsxs)(j.E, { color: "text-muted", variant: "body-sm/medium", children: ["+", i] }),
    });
}
function io(e) {
    let { numAudience: i, collapsed: t } = e,
        l = t ? i : ed.intl.formatToPlainString(ed.t["+v2pN2"], { count: i });
    return (0, n.jsxs)("div", {
        className: a()(ir.yJ, { [ir.Nr]: t }),
        children: [
            (0, n.jsx)("div", {
                className: ir.$L,
                children: (0, n.jsx)(eT.HeadphonesIcon, { size: "md", color: "currentColor", className: ir.wG }),
            }),
            (0, n.jsx)(j.E, { color: "text-muted", variant: "body-sm/medium", children: l }),
        ],
    });
}
let iu = (0, ek.J)(function (e) {
    let {
            collapsed: i,
            user: s,
            channel: r,
            mute: d,
            localMute: o,
            localVideoDisabled: u,
            deaf: m,
            video: A,
            embeddedApplication: h,
            serverMute: g,
            serverDeaf: f,
            nick: p,
            ringing: I,
            speaking: v,
            playingSoundboard: S,
            disconnected: y,
            connecting: x,
            connectUserDragSource: N,
            canDrag: E,
            isStreaming: C,
            isWatching: j,
            isGuest: T,
            priority: G,
            showPreview: O,
            hidePreview: V,
            shouldShowHoverPopout: k,
            otherClientSessionType: M,
            voicePlatform: w,
            isSelfOnOtherClient: D = !1,
            tabIndex: L,
            isSelf: F,
            application: B,
            game: z,
            soundboardMuted: K,
        } = e,
        Y = (0, ei.Ay)(r),
        q = l.useRef(null),
        [H, $] = l.useState(!1),
        W = l.useRef(null);
    function Z() {
        $(!H);
    }
    function J(e) {
        X();
    }
    function X() {
        (clearTimeout(W.current), V?.(s.id));
    }
    let Q = E
        ? null
        : {
              draggable: !0,
              onDragStart: function (e) {
                  (e.preventDefault(), e.stopPropagation());
              },
          };
    function ee() {
        if (!C || !(0, eD.eo)(r, ej.A, R.A, U.A, eR.default)[0]) return;
        let e = { streamType: ia.U4.GUILD, ownerId: s.id, channelId: r.id, guildId: r.guild_id };
        (c.default.getId() !== s.id && eP.default.selectVoiceChannel(r.id),
            j ? ((0, eL.A)(e), eG.A.selectParticipant(e.channelId, (0, ew._z)(e))) : (0, eV.Nl)(e),
            V?.(s.id));
    }
    function et(e) {
        (0, eO.L3)(e, async () => {
            let { default: e } = await Promise.all([
                t.e(24312),
                t.e(622936),
                t.e(216947),
                t.e(463317),
                t.e(676081),
                t.e(723625),
                t.e(713708),
                t.e(893190),
                t.e(21921),
                t.e(676418),
                t.e(166495),
                t.e(571210),
                t.e(88342),
                t.e(189673),
                t.e(311802),
                t.e(698965),
                t.e(797558),
                t.e(576432),
                t.e(229787),
                t.e(451162),
                t.e(235313),
                t.e(576665),
                t.e(579245),
                t.e(715038),
                t.e(624198),
                t.e(939171),
                t.e(144472),
                t.e(245996),
                t.e(700792),
                t.e(242204),
                t.e(552172),
                t.e(529422),
                t.e(823427),
                t.e(495861),
                t.e(309291),
                t.e(825486),
                t.e(307059),
                t.e(343116),
                t.e(470314),
                t.e(70515),
                t.e(404524),
                t.e(654148),
                t.e(324240),
                t.e(666939),
                t.e(304866),
                t.e(281165),
                t.e(184841),
            ]).then(t.bind(t, 107632));
            return (i) =>
                (0, n.jsx)(e, {
                    ...i,
                    user: s,
                    guildId: r.guild_id,
                    channel: r,
                    showMediaItems: !0,
                    showStageChannelItems: r.isGuildStageVoice(),
                    onInteraction: (0, eM.s)("GuildChannelUserContextMenu", P.A.VOICE_USER, { targetUserId: s.id }),
                });
        });
    }
    l.useEffect(
        () => () => {
            clearTimeout(W.current);
        },
        [],
    );
    let en = (0, n.jsx)("div", {
        className: ir.kZ,
        "data-dnd-name": Y,
        ...Q,
        onMouseEnter: D
            ? void 0
            : function () {
                  H || (W.current = setTimeout(() => O?.(s.id), 100));
              },
        onMouseLeave: D ? void 0 : X,
        children: (0, n.jsx)(eF.A, {
            clickTrap: s?.id === eB.default.getCurrentUser()?.id && H,
            targetElementRef: q,
            user: s,
            guildId: r.guild_id,
            channelId: r.id,
            newAnalyticsLocations: [P.A.VOICE_USER],
            shouldShow: H,
            onRequestClose: () => $(!1),
            children: (e) => {
                let t, l;
                return (
                    (t = eU.hv.has(M ?? "")),
                    (l = {
                        user: s,
                        speaking: v,
                        playingSoundboard: S,
                        disconnected: y,
                        connecting: x,
                        mute: d,
                        localMute: o,
                        localVideoDisabled: u,
                        isStreaming: C,
                        isGuest: T,
                        video: A,
                        priority: G,
                        ringing: I,
                        deaf: m,
                        nick: p,
                        collapsed: i,
                        overlap: i,
                        serverMute: g,
                        serverDeaf: f,
                        tabIndex: L,
                        otherClientSessionType: M,
                        voicePlatform: w,
                        embeddedApplication: h,
                        avatarContainerClass: a()({ [ir.dj]: !0 }),
                        disabled: D && !t,
                        selected: H,
                        onClick: t ? void 0 : Z,
                        onDoubleClick: ee,
                        onContextMenu: et,
                        guildId: r.guild_id,
                        isSelf: F,
                        application: B,
                        game: z,
                        channelId: r.id,
                        soundboardMuted: K,
                    }),
                    D
                        ? (0, n.jsx)(b.m, {
                              text:
                                  (function (e) {
                                      switch (e) {
                                          case eU.f$.XBOX:
                                              return ed.intl.string(ed.t.T0uYK9);
                                          case eU.f$.PLAYSTATION:
                                              return ed.intl.string(ed.t.FWAzS6);
                                      }
                                  })(M) ?? ed.intl.string(ed.t.IyYqqY),
                              children: (0, n.jsx)(ex.Ay, { ref: q, ...l }),
                          })
                        : (0, n.jsx)(_.Y, {
                              targetElementRef: q,
                              position: "right",
                              renderPopout: (e) => {
                                  let { setPopoutRef: i } = e;
                                  return (0, n.jsx)(is, {
                                      channel: r,
                                      user: s,
                                      onAction: X,
                                      onWatchStream: C ? ee : void 0,
                                      setPopoutRef: i,
                                  });
                              },
                              shouldShow: k && !H,
                              onRequestClose: J,
                              spacing: 17,
                              children: () =>
                                  (0, n.jsx)(ex.Ay, {
                                      ...l,
                                      ref: q,
                                      onMouseDown: e.onMouseDown,
                                      onKeyDown: e.onKeyDown,
                                  }),
                          })
                );
            },
        }),
    });
    return E ? N(en) : en;
});
var ic = t(31408),
    im = t(616352);
let iA = l.memo((e) => {
    let { mute: i, deaf: t, user: s, channel: a, sessionId: d, nick: S } = e,
        y = s.id,
        x = (0, r.bG)([c.default], () => c.default.getId() === y, [y]),
        [N, _, E] = (0, r.yK)(
            [e_.Ay],
            () =>
                x
                    ? [
                          !e_.Ay.isSupported() || e_.Ay.isSelfMute() || e_.Ay.isSelfMutedTemporarily(),
                          e_.Ay.isSelfDeaf(),
                          !1,
                      ]
                    : [!e_.Ay.isSupported() || e_.Ay.isLocalMute(y), !1, e_.Ay.isLocalVideoDisabled(y)],
            [x, y],
        ),
        C = (0, r.bG)([eb.A], () => eb.A.isPrioritySpeaker(y)),
        b = (0, o.A)({ userId: y, checkSoundSharing: !0 }),
        j = (0, r.bG)([eI.A], () => eI.A.isUserPlayingSounds(y)),
        T = (0, v.A)(a.guild_id, y),
        G = (0, r.bG)([eI.A], () => eI.A.isLocalSoundboardMuted(y)),
        O = (0, r.bG)(
            [u.Ay],
            () =>
                u.Ay.getEmbeddedActivitiesForChannel(a.id).find((e) => {
                    let { userIds: i } = e;
                    return i.has(y);
                }),
            [y, a.id],
        ),
        P = (0, p.A)(null != O ? [O.applicationId] : []),
        V = (function (e, i) {
            let t = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                n = (0, r.bG)([A.A, m.A, c.default], () =>
                    t ? (c.default.getId() === e ? A.A.getActivities() : m.A.getActivities(e, i)) : g,
                );
            return l.useMemo(() => n.filter(h.A), [n]);
        })(y, a.guild_id)[0],
        k = (0, f.YY)(V?.application_id).data ?? void 0,
        { gameRecord: M } = (0, I.Ay)(V?.application_id),
        [R, U] = (0, r.yK)(
            [eN.A],
            () => [eN.A.getStreamForUser(y, a.getGuildId()), eN.A.getActiveStreamForUser(y, a.getGuildId())],
            [a, y],
        ),
        w = (0, r.bG)([eC.A], () => eC.A.getSessionById(d)),
        D = ea.Ay.useName(s),
        L = (0, r.bG)([ej.A], () => ej.A.getVoicePlatformForChannel(a.id, y), [a.id, y]),
        F = (0, eS.uy)(a.id, y),
        B = (0, r.bG)(
            [eE.A],
            () =>
                x &&
                eE.A.getChannelId() === a.id &&
                eE.A.getState() !== Y.S7L.RTC_CONNECTED &&
                ey.A.getConfig({ location: "ConnectedVoiceUser" }).showSelfConnectingUI,
            [x, a.id],
        );
    return (0, n.jsx)(ep.A, {
        shakeLocation: ic.uD.VOICE_USER,
        isShaking: b || j,
        children: (0, n.jsx)(iu, {
            ...e,
            nick: S ?? D,
            canDrag: e.canDrag && !T,
            disconnected: F,
            connecting: B,
            otherClientSessionType: w?.clientInfo?.os,
            voicePlatform: L,
            localMute: N && !x,
            localVideoDisabled: E,
            mute: i || N,
            deaf: t || _,
            speaking: b,
            playingSoundboard: j,
            priority: C,
            embeddedApplication: P[0],
            isStreaming: null != R && R.channelId === a.id,
            isWatching: null != U && U.state !== Y.XYD.ENDED,
            isGuest: T,
            isSelf: x,
            application: V?.session_id != null ? k : void 0,
            game: V?.session_id != null ? (M ?? void 0) : void 0,
            soundboardMuted: G,
        }),
    });
});
iA.displayName = "ConnectedVoiceUser";
let ih = [],
    ig = function (e) {
        let {
                allowPreviews: i = !0,
                allowDragging: t = !0,
                channel: s,
                voiceStates: o,
                collapsed: u,
                collapsedMax: A = 6,
                tabIndex: h,
                numAudience: g,
                withGuildIcon: f = !1,
                className: I,
                children: v,
                isThread: S = !1,
            } = e,
            [y, x] = l.useState(null),
            N = l.useRef(null),
            _ = (0, eS.$n)(s.id, o ?? ih),
            { shouldShow: E, dismiss: C } = (0, er.Z0)(s, { collapsed: u }),
            b = l.useRef(
                new d.J_(50, () => {
                    (x(N.current), (N.current = null));
                }),
            ),
            j = l.useRef(
                new d.J_(175, () => {
                    x(null);
                }),
            ),
            T = l.useCallback(
                (e) => {
                    i && (j.current.cancel(), (N.current = e), b.current.delay());
                },
                [i],
            ),
            G = l.useCallback(
                (e) => {
                    i && (b.current.cancel(), (N.current = null), j.current.delay());
                },
                [i],
            ),
            O = (0, r.bG)([U.A], () => U.A.can(Y.xBc.MOVE_MEMBERS, s)),
            P = t && O,
            V = (0, ev.oN)(),
            k = (0, r.yK)([m.A], () => {
                if (u) return [];
                let e = new Set();
                return (
                    _?.forEach((i) => {
                        let { user: t } = i;
                        m.A.getActivities(t.id, s.guild_id).forEach((i) => {
                            null != i.application_id && e.add(i.application_id);
                        });
                    }),
                    Array.from(e)
                );
            });
        (0, p.A)(k);
        let M = (function () {
            if (null == _ || 0 === _.length) return null;
            let e = (u && _.length > A + 1 ? _.slice(0, A) : _).map((e) => {
                let { user: i, nick: t, voiceState: l } = e,
                    a = (0, ev.Nd)(l, V);
                return (0, n.jsx)(
                    iA,
                    {
                        user: i,
                        nick: t,
                        isSelfOnOtherClient: c.default.getId() === i.id && a.sessionId !== c.default.getSessionId(),
                        mute: a.isVoiceMuted(),
                        deaf: a.isVoiceDeafened(),
                        video: a.selfVideo,
                        serverMute: a.mute,
                        serverDeaf: a.deaf,
                        sessionId: a.sessionId ?? "",
                        channel: s,
                        collapsed: u,
                        canDrag: P,
                        showPreview: T,
                        hidePreview: G,
                        shouldShowHoverPopout: y === i.id,
                        tabIndex: h,
                    },
                    `voice-user-${i.id}`,
                );
            });
            return (
                null != g && g > 0
                    ? e.push((0, n.jsx)(io, { collapsed: u, numAudience: g }, "audience"))
                    : u && _.length > A + 1 && e.push((0, n.jsx)(id, { numUsers: _.length - A }, "collapsed-users")),
                E && e.push((0, n.jsx)(ef, { channel: s, onClose: C }, "voice-invite-suggestions-button")),
                e
            );
        })();
        return null == M && null == v
            ? null
            : (0, n.jsxs)(ex.Wr, {
                  className: a()(I, im.p_, { [im.yZ]: u, [im.lY]: f, [im.fT]: S }),
                  collapsed: u,
                  children: [M, v],
              });
    };
