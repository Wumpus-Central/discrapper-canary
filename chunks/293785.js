(n.r(t), n.d(t, { default: () => tL }));
var l = n(477900),
    i = n(582128),
    s = n(503698),
    a = n.n(s),
    r = n(435558),
    o = n(855986),
    c = n(646514),
    d = n(602853),
    u = n(821609),
    p = n(367513),
    h = n(138399),
    m = n(765671),
    A = n(793574),
    x = n(688810),
    E = n(628983),
    g = n(520698),
    C = n(43189),
    f = n(518530),
    S = n(384059),
    T = n(267102),
    j = n(574172),
    N = n(869146),
    I = n(976860),
    y = n(461782),
    _ = n(20465),
    O = n(156652),
    R = n(128286),
    b = n(619344),
    U = n(821747),
    P = n(46653),
    w = n(249288),
    L = n(71393),
    k = n(576705),
    v = n(309010),
    M = n(723702),
    D = n(253400),
    G = n(129095),
    W = n(113783),
    q = n(597886),
    B = n(571909),
    F = n(374873),
    z = n(623413),
    H = n(451394),
    V = n(831544),
    K = n(834730),
    X = n(177953),
    Y = n(47167),
    Q = n(689874),
    $ = n(58736),
    J = n(742589),
    Z = n(977851),
    ee = n(776781),
    et = n(446600),
    en = n(115560),
    el = n(280056),
    ei = n(693409),
    es = n(146587),
    ea = n(116108);
function er(e) {
    let { width: t = 24, height: n = 24, isBadged: s = !1 } = e,
        [a] = i.useState(() => (0, en.A)());
    return (0, l.jsxs)("svg", {
        width: t,
        height: n,
        viewBox: "0 0 24 24",
        children: [
            (0, l.jsx)("defs", {
                children: (0, l.jsxs)("mask", {
                    id: a,
                    children: [
                        (0, l.jsx)("rect", { fill: "white", width: "100%", height: "100%" }),
                        s && (0, l.jsx)("circle", { cx: "20", cy: "19", r: "10", fill: "black" }),
                    ],
                }),
            }),
            (0, l.jsx)("g", { mask: `url(#${a})`, children: (0, l.jsx)(el.HandRequestSpeakListIcon, {}) }),
        ],
    });
}
function eo(e) {
    let { className: t, numRequestToSpeak: n } = e,
        i = n > 0;
    return (0, l.jsxs)("div", {
        className: a()(ea.v, t),
        children: [
            (0, l.jsx)(er, { isBadged: i }),
            i ? (0, l.jsx)(K.E, { className: ea.F, variant: "body-xs/semibold", children: n > 99 ? "99+" : n }) : null,
        ],
    });
}
function ec(e) {
    let {
            toggleRequestToSpeakSidebar: t,
            showRequestToSpeakSidebar: n,
            className: s,
            numRequestToSpeak: a,
            onClick: r,
            ...o
        } = e,
        c = i.useCallback(() => {
            (r?.(), t());
        }, [r, t]);
    return (0, l.jsx)(ei.A, {
        onClick: c,
        label: n ? es.intl.string(es.t.gKGz7A) : es.intl.string(es.t.ImQ4dW),
        className: s,
        iconComponent: () => (0, l.jsx)(eo, { numRequestToSpeak: a, className: s }),
        ...o,
    });
}
var ed = n(366265),
    eu = n(533233),
    ep = n(652215),
    eh = n(903489);
function em(e) {
    let { channel: t, toggleRequestToSpeakSidebar: n, showRequestToSpeakSidebar: i } = e,
        { analyticsLocations: s, newestAnalyticsLocation: r } = (0, x.Ay)(A.A.VOICE_CHANNEL_HEADER),
        c = (0, o.bG)([E.A], () => E.A.getChatOpen(t.id), [t.id]),
        d = (0, ee.Ni)(t.id),
        u = (0, W.zy)(t.id, q.ip.REQUESTED_TO_SPEAK_ONLY);
    return (0, l.jsxs)(x.f5, {
        value: s,
        children: [
            (0, l.jsx)(Q.A, { channelId: t.id }, "clips-enabled-indicator"),
            !i && d
                ? (0, l.jsx)("div", {
                      className: a()(eh.x6, { [eh.vc]: c }),
                      children: (0, l.jsx)(ec, {
                          toggleRequestToSpeakSidebar: function () {
                              (c && p.A.updateChatOpen(t.id, !1),
                                  (0, S.XJ)(r, S.OP.OPEN_REQUEST_TO_SPEAK_SIDEBAR),
                                  n());
                          },
                          showRequestToSpeakSidebar: i,
                          numRequestToSpeak: u,
                      }),
                  })
                : null,
            !c &&
                (0, l.jsx)("div", {
                    className: a()(eh.x6, { [eh.vc]: i }),
                    children: (0, l.jsx)(Z.V, {
                        channelId: t.id,
                        showRequestToSpeakSidebar: i,
                        toggleRequestToSpeakSidebar: n,
                        iconClassName: eh.iA,
                    }),
                }),
        ],
    });
}
function eA(e) {
    let { channel: t, toggleRequestToSpeakSidebar: n, showRequestToSpeakSidebar: i } = e,
        s = (0, Y.Ay)(t),
        r = (0, o.bG)([et.A], () => et.A.getStageInstanceByChannel(t.id)),
        d = (0, W.uy)(t.id),
        p = (0, W.zy)(t.id, q.ip.AUDIENCE),
        h = (0, eu.A)(t),
        m = (0, l.jsx)(u.N, {
            theme: ep.NJ8.DARK,
            children: (e) =>
                (0, l.jsxs)($.Ay, {
                    toolbar: (0, l.jsx)(em, {
                        toggleRequestToSpeakSidebar: n,
                        showRequestToSpeakSidebar: i,
                        channel: t,
                    }),
                    onDoubleClick: J.I,
                    transparent: !0,
                    className: a()(e, eh.lF),
                    children: [
                        (0, l.jsx)($.Ay.Icon, {
                            icon: H.StageIcon,
                            disabled: !0,
                            "aria-label": es.intl.string(es.t.EErMzA),
                            className: eh.Kk,
                            color: null != r ? c.A.colors.TEXT_MUTED.css : void 0,
                        }),
                        (0, l.jsx)($.Ay.Title, { className: eh.HA, wrapperClassName: eh.KD, children: r?.topic ?? s }),
                        (0, l.jsx)($.Ay.Divider, { className: eh.yF }),
                        (0, l.jsxs)($.Ay.Title, {
                            children: [
                                (0, l.jsx)(V.MicrophoneIcon, { size: "xs", color: c.A.colors.TEXT_MUTED.css }),
                                (0, l.jsx)(K.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    className: eh.N_,
                                    children: es.intl.format(es.t.chmM9N, { count: d }),
                                }),
                                (0, l.jsx)(X.GroupIcon, { size: "xs", className: eh.Kk, color: "currentColor" }),
                                (0, l.jsx)(K.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    className: eh.N_,
                                    children: es.intl.format(es.t["+v2pN2"], { count: p }),
                                }),
                            ],
                        }),
                    ],
                }),
        });
    return h ? (0, l.jsxs)("div", { children: [m, (0, l.jsx)(ed.A, { channel: t })] }) : m;
}
var ex = n(456412),
    eE = n(63995),
    eg = n(224648);
n(321073);
var eC = n(284009),
    ef = n.n(eC),
    eS = n(613412),
    eT = n(428678),
    ej = n(952270),
    eN = n(104510),
    eI = n(297152),
    ey = n(939249),
    e_ = n(442433),
    eO = n(139286),
    eR = n(480890),
    eb = n(342296),
    eU = n(696451),
    eP = n(562153),
    ew = n(105530),
    eL = n(806931),
    ek = n(314243);
let ev = i.memo(function (e) {
        let { guildId: t, channelId: n, user: i, isPremium: s, isBlocked: a, isIgnored: r } = e;
        return (0, l.jsxs)("div", {
            className: ek.FS,
            children: [
                a
                    ? (0, l.jsx)(eT.DenyIcon, { size: "lg", className: ek.Q6, color: c.A.unsafe_rawColors.RED_400.css })
                    : null,
                r ? (0, l.jsx)(ej.EyeSlashIcon, { size: "lg", className: ek.Q6 }) : null,
                (0, l.jsx)(K.E, {
                    className: ek.Qq,
                    variant: "body-sm/normal",
                    color: "text-strong",
                    children: eP.Ay.getName(t, n, i),
                }),
                s
                    ? (0, l.jsx)(eN.BoostGemIcon, { className: ek.EH, color: c.A.unsafe_rawColors.GUILD_BOOSTING_PINK })
                    : null,
            ],
        });
    }),
    eM = i.memo(function (e) {
        let { participant: t, guildId: n, channel: i, isPremium: s } = e,
            { user: r, blocked: o, ignored: c, rtsState: d } = t,
            u = d === ew.zF.REQUESTED_TO_SPEAK_AND_AWAITING_USER_ACK,
            p = d === ew.zF.REQUESTED_TO_SPEAK || u;
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsxs)("div", {
                    className: ek.H,
                    children: [
                        p &&
                            (0, l.jsx)(eI.HandRequestSpeakIcon, {
                                size: "md",
                                color: "currentColor",
                                className: a()(ek.Kk, { [ek.MD]: u }),
                            }),
                        (0, l.jsx)("img", {
                            src: r.getAvatarURL(i.guild_id, 56, !1) ?? void 0,
                            alt: r.username,
                            "aria-label": r.username,
                            className: a()(ek.my, { [ek.zj]: o || c }),
                        }),
                    ],
                }),
                (0, l.jsx)(ev, { guildId: n, channelId: i.id, user: r, isPremium: s, isBlocked: o, isIgnored: c }),
            ],
        });
    });
function eD() {
    return (0, l.jsx)("div", { className: ek.j8 });
}
let eG = i.memo(function (e) {
    let { participant: t, channel: s } = e,
        { user: r, blocked: c } = t,
        d = s.getGuildId(),
        u = P.default.getId(),
        { newestAnalyticsLocation: p } = (0, x.Ay)(A.A.AUDIENCE_TILE),
        h = (0, T.Us)(),
        m = (0, o.bG)([eU.Ay], () => null != d && eU.Ay.getMember(d, r.id)?.premiumSince != null, [d, r.id]),
        E = i.useRef(null);
    ef()(null != d, "Channel cannot be guildless");
    let g = i.useCallback(
        (e) => {
            ((0, eO.x)({
                type: eS.ImpressionTypes.MENU,
                name: eS.ImpressionNames.CALL_TILE_CONTEXT_MENU,
                properties: { location: "AudienceTile", is_tile_owner: r.id === u, tile_type: eL.qs.USER },
            }),
                (0, e_.L3)(
                    e,
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(463317),
                            n.e(893190),
                            n.e(189673),
                            n.e(797558),
                            n.e(576432),
                            n.e(451162),
                            n.e(229787),
                            n.e(576665),
                            n.e(624198),
                            n.e(245996),
                            n.e(144472),
                            n.e(529422),
                            n.e(823427),
                            n.e(495861),
                            n.e(307059),
                            n.e(343116),
                            n.e(470314),
                            n.e(70515),
                            n.e(404524),
                            n.e(654148),
                            n.e(666939),
                            n.e(281165),
                            n.e(184841),
                        ]).then(n.bind(n, 107632));
                        return (t) =>
                            (0, l.jsx)(e, {
                                ...t,
                                user: r,
                                guildId: d,
                                channel: s,
                                showMediaItems: !0,
                                showStageChannelItems: !0,
                                showChatItems: !1,
                                onInteraction: (0, eR.s)("GuildChannelUserContextMenu", p, {
                                    targetUserId: r.id,
                                    tileType: eL.qs.USER,
                                }),
                            });
                    },
                    { context: h },
                ));
        },
        [r, u, h, d, s, p],
    );
    return (0, l.jsx)(eb.A, {
        targetElementRef: E,
        user: r,
        guildId: s.guild_id,
        channelId: s.id,
        clickTrap: !0,
        children: (e) =>
            (0, l.jsx)(ey.D, {
                innerRef: E,
                className: a()(ek.iA, { [ek.wP]: m || c, [ek.fP]: m && c }),
                onContextMenu: g,
                ...e,
                children: (0, l.jsx)(eM, { participant: t, guildId: d, channel: s, isPremium: m }),
            }),
    });
});
var eW = n(784227);
let eq = i.memo(function (e) {
    let { channel: t, participants: n, maxTiles: i } = e;
    if (0 === n.length) return null;
    let s = [];
    for (let e = 0; e < i; e++)
        if (e < n.length) {
            let i = n[e];
            s.push((0, l.jsx)(eG, { channel: t, participant: i }, i.id));
        } else s.push((0, l.jsx)(eD, {}, e));
    return (0, l.jsx)("div", { className: eW.l, children: s });
});
var eB = n(643580),
    eF = n(74533),
    ez = n(473530);
let eH = (0, eF.$)(ez.qZ, ez.Rv, "", window.ResizeObserver ?? eB.t);
var eV = n(844222),
    eK = n(401843),
    eX = n(643501),
    eY = n(652896),
    eQ = n(279250),
    e$ = n(259264),
    eJ = n(326567),
    eZ = n(616356),
    e0 = n(977997),
    e1 = n(312006),
    e2 = n(175203),
    e4 = n(24898),
    e6 = n(756872);
function e5(e) {
    let { aspectRatio: t, className: n, children: i, width: s, ...a } = e,
        r = e4.Ay.getVideoComponent();
    return (0, l.jsx)("div", {
        style: { width: s },
        className: e6.A,
        children: (0, l.jsxs)("div", {
            className: e6.e,
            style: { aspectRatio: t },
            children: [(0, l.jsx)(e2.Ay, { className: n, videoComponent: r, width: s, ...a }), i],
        }),
    });
}
var e3 = n(866665),
    e8 = n(786889),
    e9 = n(90075);
let e7 = function () {
    return (0, l.jsx)(e3.m, {
        text: es.intl.string(es.t.GMZqSi),
        children: (0, l.jsx)("div", {
            className: e9.k,
            children: (0, l.jsx)(e8.A, { color: c.A.unsafe_rawColors.WHITE.css }),
        }),
    });
};
var te = n(145131);
let tt = 16 / 9;
function tn(e) {
    let {
            stageParticipant: t,
            rtcParticipant: n,
            channel: s,
            guildId: a,
            user: r,
            width: o,
            isModerator: c,
            onContextMenu: d,
            popoutType: u,
        } = e,
        p = i.useRef(null),
        { reducedMotion: h } = i.useContext(eV.C),
        { blocked: m, ignored: A, id: x } = t;
    return (0, l.jsx)(eb.A, {
        targetElementRef: p,
        user: r,
        guildId: a,
        channelId: s.id,
        clickTrap: !0,
        children: (e) =>
            (0, l.jsx)(ey.D, {
                innerRef: p,
                onContextMenu: (e) => d(n, e),
                ...e,
                children: (0, l.jsx)(
                    e5,
                    {
                        participant: n,
                        aspectRatio: tt,
                        blocked: m,
                        ignored: A,
                        channel: s,
                        className: te.V,
                        inCall: !0,
                        popoutType: u,
                        pulseSpeakingIndicator: !h.enabled,
                        width: o,
                        onContextMenu: d,
                        children: c && (0, l.jsx)(e7, {}),
                    },
                    x,
                ),
            }),
    });
}
function tl(e) {
    let {
            stageParticipant: t,
            rtcParticipant: n,
            channel: s,
            width: a,
            isModerator: r,
            onContextMenu: c,
            popoutType: d,
        } = e,
        { reducedMotion: u } = i.useContext(eV.C),
        { id: h, blocked: m, ignored: A } = t,
        x = (0, o.yK)([eZ.A], () => eZ.A.getAllActiveStreams(), []),
        { selectedParticipant: g, largeStream: C } = (0, o.cf)([E.A], () => ({
            selectedParticipant: null != s ? E.A.getSelectedParticipant(s.id) : null,
            largeStream: null != s && E.A.getStageStreamSize(s.id),
        })),
        f = i.useCallback(
            (e, t) => {
                if (
                    e.type === eL.lp.STREAM &&
                    0 === x.filter((t) => (0, eY._z)(t) === e.id && t.state !== ep.XYD.ENDED).length
                ) {
                    if (!(0, eQ.eo)(s, e0.A, L.A, k.A, eX.default)[0]) return;
                    (0, eK.A9)((0, eY.Iy)(e.id), { forceMultiple: t.shiftKey });
                }
                g?.id === e.id
                    ? C
                        ? (p.A.selectParticipant(s.id, null), p.A.updateStageStreamSize(s.id, !1))
                        : p.A.updateStageStreamSize(s.id, !0)
                    : (p.A.updateStageStreamSize(s.id, !1), p.A.selectParticipant(s.id, e.id));
            },
            [x, s, g, C],
        );
    return (0, l.jsx)(
        e5,
        {
            participant: n,
            aspectRatio: tt,
            fit: n.type === eL.lp.USER ? e$.$.COVER : void 0,
            blocked: m,
            ignored: A,
            channel: s,
            className: te.V,
            inCall: !0,
            popoutType: d,
            onClick: f,
            onContextMenu: c,
            pulseSpeakingIndicator: !u.enabled,
            width: a,
            children: r && n.type === eL.lp.USER && (0, l.jsx)(e7, {}),
        },
        h,
    );
}
let ti = i.memo(function (e) {
    let { participant: t, channel: i, width: s, popoutType: a } = e,
        { newestAnalyticsLocation: r } = (0, x.Ay)(A.A.STAGE_TILE),
        c = (0, T.Us)(),
        d = i.getGuildId(),
        u = P.default.getId();
    ef()(null != d, "Channel cannot be guildless");
    let { user: p } = t,
        h = (0, o.bG)([E.A], () => E.A.getParticipant(i.id, t.id), [i.id, t.id]),
        m = (0, o.bG)([e1.Ay], () => e1.Ay.isModerator(p.id, i.id), [i.id, p.id]);
    if (null == h || h.type === eL.lp.ACTIVITY) return null;
    function g(e) {
        (0, eO.x)({
            type: eS.ImpressionTypes.MENU,
            name: eS.ImpressionNames.CALL_TILE_CONTEXT_MENU,
            properties: { location: "StageTile", is_tile_owner: p.id === u, tile_type: e },
        });
    }
    function C(e, t, s, a) {
        if (null != d)
            switch (e.type) {
                case eL.lp.HIDDEN_STREAM:
                case eL.lp.STREAM:
                    (g(eL.qs.STREAM),
                        (0, e_.L3)(
                            t,
                            async () => {
                                let { default: t } = await Promise.all([
                                    n.e(189673),
                                    n.e(245996),
                                    n.e(529422),
                                    n.e(58315),
                                    n.e(338618),
                                ]).then(n.bind(n, 16001));
                                return (n) =>
                                    (0, l.jsx)(t, {
                                        ...n,
                                        stream: e.stream,
                                        appContext: c,
                                        exitFullscreen: () => {},
                                        onInteraction: (0, eR.s)("StreamContextMenu", r, {
                                            entrypoint: a,
                                            targetUserId: p.id,
                                            tileType: eL.qs.STREAM,
                                        }),
                                    });
                            },
                            { context: c },
                        ));
                    return;
                case eL.lp.USER:
                default:
                    if ((g(eL.qs.USER), s))
                        return (0, eJ.r)(t, p, i, { context: c }, (e, t) =>
                            (0, eR.Y)({
                                menuName: e,
                                menuItemProps: t,
                                entrypoint: eL.GK.THREE_DOT,
                                targetUserId: p.id,
                                location: r,
                                tileType: eL.qs.USER,
                            }),
                        );
                    (0, e_.L3)(
                        t,
                        async () => {
                            let { default: e } = await Promise.all([
                                n.e(463317),
                                n.e(893190),
                                n.e(189673),
                                n.e(797558),
                                n.e(576432),
                                n.e(451162),
                                n.e(229787),
                                n.e(576665),
                                n.e(624198),
                                n.e(245996),
                                n.e(144472),
                                n.e(529422),
                                n.e(823427),
                                n.e(495861),
                                n.e(307059),
                                n.e(343116),
                                n.e(470314),
                                n.e(70515),
                                n.e(404524),
                                n.e(654148),
                                n.e(666939),
                                n.e(281165),
                                n.e(184841),
                            ]).then(n.bind(n, 107632));
                            return (t) =>
                                (0, l.jsx)(e, {
                                    ...t,
                                    user: p,
                                    guildId: d,
                                    channel: i,
                                    showMediaItems: !0,
                                    showStageChannelItems: !0,
                                    showChatItems: !1,
                                    onInteraction: (0, eR.s)("GuildChannelUserContextMenu", r, {
                                        targetUserId: p.id,
                                        tileType: eL.qs.USER,
                                    }),
                                });
                        },
                        { context: c },
                    );
            }
    }
    return h.type !== eL.lp.USER || h.voiceState?.selfVideo
        ? (0, l.jsx)(tl, {
              stageParticipant: t,
              rtcParticipant: h,
              channel: i,
              guildId: d,
              user: p,
              width: s,
              isModerator: m,
              onContextMenu: C,
              popoutType: a,
          })
        : (0, l.jsx)(tn, {
              stageParticipant: t,
              rtcParticipant: h,
              channel: i,
              guildId: d,
              user: p,
              width: s,
              isModerator: m,
              onContextMenu: C,
              popoutType: a,
          });
});
var ts = n(239131);
let ta = i.memo(function (e) {
    let { channel: t, participants: n, tileWidth: i, selectedParticipant: s, popoutType: a } = e;
    return (0, l.jsx)("div", {
        className: ts.q,
        children: n.map((e) =>
            e.id === s?.id ? null : (0, l.jsx)(ti, { channel: t, participant: e, width: i, popoutType: a }, e.id),
        ),
    });
});
var tr = n(847374),
    to = n(402216),
    tc = n(97808),
    td = n(778712),
    tu = n(717558),
    tp = n(636585),
    th = n(486020),
    tm = n(799656);
function tA(e) {
    let { channel: t, speaker: s, className: r } = e,
        o = i.useRef(null),
        { newestAnalyticsLocation: c } = (0, x.Ay)(),
        d = (0, T.Us)(),
        { reducedMotion: u } = i.useContext(eV.C),
        p = (0, tu.A)({ userId: s.id }),
        h = null != s.member ? (0, th.xT)(s.member) : null;
    function m(e) {
        (0, e_.L3)(
            e,
            async () => {
                let { default: e } = await Promise.all([
                    n.e(463317),
                    n.e(893190),
                    n.e(189673),
                    n.e(797558),
                    n.e(576432),
                    n.e(451162),
                    n.e(229787),
                    n.e(576665),
                    n.e(624198),
                    n.e(245996),
                    n.e(144472),
                    n.e(529422),
                    n.e(823427),
                    n.e(495861),
                    n.e(307059),
                    n.e(343116),
                    n.e(470314),
                    n.e(70515),
                    n.e(404524),
                    n.e(654148),
                    n.e(666939),
                    n.e(281165),
                    n.e(184841),
                ]).then(n.bind(n, 107632));
                return (n) =>
                    (0, l.jsx)(e, {
                        ...n,
                        user: s.user,
                        guildId: t.guild_id,
                        channel: t,
                        showMediaItems: !0,
                        showStageChannelItems: !0,
                        showChatItems: !1,
                        onInteraction: (0, eR.s)("GuildChannelUserContextMenu", c),
                    });
            },
            { context: d },
        );
    }
    return (0, l.jsx)(eb.A, {
        targetElementRef: o,
        user: s.user,
        guildId: t.guild_id,
        channelId: t.id,
        clickTrap: !0,
        children: (e) =>
            (0, l.jsx)(e3.m, {
                targetElementRef: o,
                __unsupportedReactNodeAsText: s.userNick,
                position: "bottom",
                children: (0, l.jsx)(ey.D, {
                    ...e,
                    innerRef: o,
                    onClick: (t) => {
                        (t.stopPropagation(), e.onClick(t));
                    },
                    onContextMenu: m,
                    children: (0, l.jsx)(tc.eu, {
                        src: h ?? s.user.getAvatarURL(t.guild_id, 24),
                        size: td._3.SIZE_24,
                        className: a()(tm.my, r),
                        "aria-label": s.userNick,
                        voiceStatus: p && !u.enabled ? td.T2.SPEAKING : null,
                    }),
                }),
            }),
    });
}
function tx(e) {
    let { speakers: t, channel: n } = e;
    return (0, l.jsx)(tp.A, {
        className: tm.z,
        guildId: n.guild_id,
        users: t,
        max: 10,
        renderUser: (e, t, i) => (0, l.jsx)(tA, { channel: n, speaker: e, className: t }, i),
        renderMoreUsers: (e, t, n) => (0, l.jsx)("div", { className: a()(tm.$U, t), children: e }, n),
    });
}
var tE = n(784269);
let tg = i.memo(function (e) {
    let {
        label: t,
        participantCount: n,
        onClick: i,
        className: s,
        collapsed: r,
        speakers: o,
        channel: c,
        isStreamLive: d,
    } = e;
    return (0, l.jsxs)(ey.D, {
        onClick: i,
        className: a()(tE.kL, s),
        children: [
            null == o
                ? (0, l.jsx)(X.GroupIcon, {
                      size: "custom",
                      color: "currentColor",
                      width: 20,
                      height: 20,
                      className: tE.Vo,
                  })
                : (0, l.jsx)(V.MicrophoneIcon, {
                      size: "custom",
                      color: "currentColor",
                      width: 20,
                      height: 20,
                      className: tE.Vo,
                  }),
            (0, l.jsxs)(K.E, {
                color: "text-strong",
                variant: "body-md/semibold",
                className: tE.Qq,
                children: [t, " \u2014 ", n],
            }),
            r &&
                null != c &&
                null != o &&
                o.length > 0 &&
                (0, l.jsxs)(l.Fragment, {
                    children: [(0, l.jsx)(tx, { channel: c, speakers: o }), d && (0, l.jsx)(to.Ay, {})],
                }),
            (0, l.jsx)(tr.ChevronSmallDownIcon, {
                size: "custom",
                color: "currentColor",
                width: 20,
                height: 20,
                className: a()(tE.mw, { [tE.VU]: r }),
            }),
        ],
    });
});
var tC = n(676553);
function tf(e) {
    return e.type === q.wY.VOICE;
}
let tS = (0, ex.A)(function (e) {
    let t,
        n,
        { channel: s, width: a, onScroll: r, popoutType: c } = e,
        {
            selectedParticipantId: d,
            largeStream: u,
            chatOpen: p,
        } = (0, o.cf)(
            [E.A],
            () => ({
                selectedParticipantId: E.A.getSelectedParticipantId(s.id),
                largeStream: E.A.getStageStreamSize(s.id),
                chatOpen: E.A.getChatOpen(s.id),
            }),
            [s.id],
        ),
        h = (0, W.uy)(s.id),
        m = (0, W.zy)(s.id, q.ip.AUDIENCE),
        A = (0, o.bG)([eE.A], () => (null != d ? eE.A.getParticipant(s.id, d) : null)),
        x = (0, W.E5)(s.id, q.ip.SPEAKER),
        g = x.filter(tf),
        C = null != x.find((e) => e.type === q.wY.STREAM),
        f = Math.floor((a - 32) / 102),
        S = a < 424 ? 1 : a < 624 ? 2 : a < 824 || p ? 3 : 4,
        T = { [q.ip.SPEAKER]: S, [q.ip.AUDIENCE]: f, [q.ip.SELECTED]: 1 },
        j = (0, eg.Uo)(s.id),
        [N, I] = (0, eg.RG)(s.id, T, j),
        y = [Math.max(N[0] ?? 1, 1), Math.max(N[1] ?? 1, 1), N[2]],
        { speakerTileWidth: _, speakerTileHeight: O } =
            ((n = Math.floor((t = Math.floor((a - 32 - 16) / S)) / tt)), { speakerTileWidth: t, speakerTileHeight: n }),
        R = u ? a - 32 : Math.min(a - 64, 3 * _ + 8);
    function b(e) {
        return e === N.length - 1 || (0 === m && 1 === e);
    }
    let [U, P] = i.useState(!1),
        [w, L] = i.useState(!1);
    return (0, l.jsx)(eH, {
        sections: y,
        renderSection: function (e) {
            let { section: t } = e;
            return 1 === t
                ? 0 === h
                    ? null
                    : (0, l.jsx)(
                          tg,
                          {
                              participantCount: h,
                              label: es.intl.string(es.t.CduOkx),
                              className: tC.wx,
                              onClick: () => P(!U),
                              collapsed: U,
                              speakers: g,
                              channel: s,
                              isStreamLive: C,
                          },
                          `speaker-header-${t}`,
                      )
                : 2 === t
                  ? 0 === m
                      ? null
                      : (0, l.jsx)(
                            tg,
                            {
                                participantCount: m,
                                label: es.intl.string(es.t["3foUu5"]),
                                className: tC.wx,
                                onClick: () => L(!w),
                                collapsed: w,
                                channel: s,
                            },
                            `audience-header-${t}`,
                        )
                  : null;
        },
        sectionHeight: function (e) {
            return 48;
        },
        renderRow: function (e) {
            let { section: t, row: n } = e,
                a = I[t][n];
            if (a?.length == null) return null;
            switch (t) {
                case 0:
                    if (0 === a.length || null == a[0]) return null;
                    return (0, l.jsx)(
                        "div",
                        {
                            className: tC.Od,
                            children: (0, l.jsx)(ti, { channel: s, participant: a[0], width: R, popoutType: c }),
                        },
                        "selected-participant",
                    );
                case 1:
                    if (U) return null;
                    return (0, l.jsx)(
                        i.Fragment,
                        {
                            children: (0, l.jsx)(ta, {
                                tileWidth: _,
                                channel: s,
                                participants: a,
                                selectedParticipant: A,
                                popoutType: c,
                            }),
                        },
                        `speakers-${t}-${n}`,
                    );
                case 2:
                    if (w) return null;
                    return (0, l.jsx)(eq, { channel: s, participants: a, maxTiles: f }, `audience-${t}-${n}`);
                default:
                    return null;
            }
        },
        rowHeight: function (e) {
            return null == I[e][0] ? 0 : 0 === e ? R / tt + 8 : 1 === e ? (U ? 0 : O) : 98 * !w;
        },
        renderFooter: function (e) {
            let { section: t } = e;
            return b(t) ? (0, l.jsx)("div", { className: tC.jH }, "bottom-spacer") : null;
        },
        footerHeight: function (e) {
            return 1 === e ? 8 : 0 === e ? 12 : 88 * !!b(e);
        },
        className: tC.XG,
        chunkSize: 60,
        onScroll: r,
    });
});
var tT = n(717965),
    tj = n(895903),
    tN = n(149468),
    tI = n(423562),
    ty = n(129230),
    t_ = n(203982),
    tO = n(475815),
    tR = n(940518),
    tb = n(44540);
function tU(e) {
    ((0, S.XJ)(A.A.VOICE_CONTROL_TRAY, S.OP.STAY_ON_TOP, e), j.uR(ep.MLl.CHANNEL_CALL_POPOUT, e));
}
function tP(e) {
    let {
            channel: t,
            appContext: n,
            popoutOpen: s,
            popoutWindow: a,
            popoutWindowAlwaysOnTop: r,
            selectedParticipant: c,
        } = e,
        { parentAnalyticsLocation: d } = (0, x.Ay)(),
        u = t.getGuildId(),
        h = (0, o.bG)([v.Ay], () => v.Ay.getMostRecentSelectedTextChannelId(u), [u]),
        m = P.default.getId(),
        A =
            !(0, o.bG)([E.A], () => E.A.isFullscreenInContext(n)) &&
            (!M.isPlatformEmbedded || D.Ay.supportsFeature(ep.BYE.POPOUT_WINDOWS)),
        C = null != c && c.type !== eL.lp.ACTIVITY && c.user.id !== m,
        f = i.useMemo(() => a?.window ?? window, [a]),
        T = (function (e) {
            let { channel: t, appContext: n, popoutOpen: s, popoutWindow: a, currentWindow: r } = e,
                { parentAnalyticsLocation: c } = (0, x.Ay)(),
                d = n === ep.BRT.POPOUT,
                u = i.useRef(null),
                { currentLayout: h, mode: m } = (0, o.cf)(
                    [E.A],
                    () => {
                        let e = E.A.getMode(t.id),
                            l = n === ep.BRT.POPOUT;
                        l && (e = ep._Of.VIDEO);
                        let i = e === ep._Of.VIDEO ? E.A.getLayout(t.id, n) : ep.DUB.MINIMUM;
                        return (l && i !== ep.DUB.FULL_SCREEN && (i = ep.DUB.NO_CHAT), { currentLayout: i, mode: e });
                    },
                    [t, n],
                ),
                A = (0, o.bG)([v.Ay], () => v.Ay.getVoiceChannelId() === t.id, [t.id]);
            i.useEffect(() => {
                u.current = m;
            });
            let g = i.useRef(h),
                { currentDocument: C, rootNode: f } = i.useMemo(() => {
                    let e = null != a && d ? a.document : document,
                        t = r.document.getElementById("app-mount");
                    return { currentWindow: r, currentDocument: e, rootNode: t };
                }, [a, d, r]),
                T = s && !d,
                N = m === ep._Of.VIDEO && A && !T,
                I = i.useCallback(
                    (e, l) => {
                        l !== e &&
                            (p.A.updateLayout(t.id, l, n),
                            l === ep.DUB.FULL_SCREEN && t.isPrivate() && t_._.dispatch(ep.jej.TEXTAREA_BLUR));
                    },
                    [n, t],
                ),
                y = i.useCallback(
                    (e) => {
                        null == f ||
                            (e === ep.DUB.FULL_SCREEN &&
                                (I(e, g.current),
                                (0, tO.sP)((e) => {
                                    g.current = e;
                                }, C)));
                    },
                    [C, I, f],
                ),
                _ = i.useCallback(
                    (e) => () => {
                        null != f &&
                            ((0, S.XJ)(c, S.OP.FULL_SCREEN, e !== ep.DUB.FULL_SCREEN),
                            e !== ep.DUB.FULL_SCREEN
                                ? ((g.current = e), I(e, ep.DUB.FULL_SCREEN), (0, tO.tl)(f))
                                : y(e));
                    },
                    [I, y, f, c],
                );
            i.useEffect(() => {
                function e() {
                    null != f && ((0, tO._U)(f, C) || h !== ep.DUB.FULL_SCREEN || _(h)());
                }
                return (
                    C.addEventListener(tO.Wb, e),
                    () => {
                        C.removeEventListener(tO.Wb, e);
                    }
                );
            }, [C, h, _, f]);
            let O = { channel: t, maybeLeaveFullScreen: y },
                R = i.useRef(O);
            return (i.useEffect(() => {
                R.current = O;
            }),
            i.useEffect(() => {
                let { channel: e, maybeLeaveFullScreen: t } = R.current;
                return (
                    ty.default.track(ep.HAw.VIDEO_LAYOUT_TOGGLED, {
                        video_layout: d ? "popout" : h,
                        ...(0, tN.QS)(e.id),
                    }),
                    () => {
                        (d && (0, M.cX)()) || t(h);
                    }
                );
            }, [h, d]),
            i.useEffect(() => {
                null != f && u.current === ep._Of.VIDEO && m === ep._Of.VOICE && (0, tO.sP)(f, C);
            }, [C, m, u, f]),
            i.useEffect(() => {
                !A && d && j.close(ep.MLl.CHANNEL_CALL_POPOUT);
            }, [A, d]),
            N)
                ? (0, l.jsx)(tI.A, { themeable: !1, node: f, guestWindow: a, onClick: _(h) })
                : null;
        })({ channel: t, appContext: n, popoutOpen: s, popoutWindow: a, currentWindow: f }),
        N = n === ep.BRT.POPOUT && M.isPlatformEmbedded && D.Ay.supportsFeature(ep.BYE.POPOUT_WINDOWS);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            C
                ? (0, l.jsx)(U.A, {
                      context: (0, g.A)(c.type),
                      userId: c.user.id,
                      currentWindow: f,
                      sliderClassName: tb.MQ,
                      location: d,
                  })
                : null,
            N ? (0, l.jsx)(b.A, { popoutWindowAlwaysOnTop: r, onToggleStayOnTop: tU }) : null,
            A
                ? (0, l.jsx)(R.A, {
                      popoutOpen: s,
                      onOpenPopout: () => {
                          ((0, S.XJ)(d, S.OP.POPOUT, !0),
                              (() => {
                                  let e = t.getGuildId();
                                  (null != e && null != h && (0, I.uh)(e, h), j.d8(t));
                              })());
                      },
                      onClosePopout: () => {
                          ((0, S.XJ)(d, S.OP.POPOUT, !1), j.close(ep.MLl.CHANNEL_CALL_POPOUT));
                      },
                  })
                : null,
            T,
        ],
    });
}
function tw(e) {
    let t,
        {
            channel: n,
            toggleRequestToSpeakSidebar: s,
            showRequestToSpeakSidebar: c,
            popoutWindow: d,
            popoutWindowAlwaysOnTop: u,
            popoutOpen: m,
            popoutType: g,
            chatOpen: f,
            idleProps: S,
        } = e,
        { analyticsLocations: j } = (0, x.Ay)(A.A.VOICE_CONTROL_TRAY),
        N = (0, T.Us)(),
        I = (0, o.bG)([v.Ay], () => v.Ay.getVoiceChannelId() === n.id, [n.id]),
        y = (0, o.bG)([k.A], () => k.A.can(ep.xBc.CONNECT, n)),
        R = (0, W.E5)(n.id, q.ip.SPEAKER),
        b = (0, o.bG)([E.A], () => E.A.getSelectedParticipant(n.id)),
        U = m && N !== ep.BRT.POPOUT,
        [P, L] = i.useState(0),
        M = i.useMemo(
            () =>
                (0, r.debounce)(
                    (e) => {
                        let { scrollTop: t } = e.target;
                        L(t);
                    },
                    1e3,
                    { leading: !0 },
                ),
            [],
        ),
        { isOnStartStageScreen: D } = (0, B.Ay)();
    (0, B.vI)(n);
    let F = (0, o.bG)([w.A], () => w.A.getToastsEnabled(n.id)),
        H = i.useCallback((e) => {
            (p.A.updateChatOpen(e.channel_id, !0),
                h.A.jumpToMessage({ channelId: e.channel_id, messageId: e.id, flash: !0 }));
        }, []),
        V = (0, eu.A)(n) ? (null != b ? "84px" : "124px") : null != b ? "0px" : "48px";
    return (
        D && (V = "0px"),
        (t = D
            ? (0, l.jsx)(tj.A, {
                  channel: n,
                  onContinueClick: () => {
                      ((0, B.ek)(!1), I || (0, G.cy)(n));
                  },
              })
            : I
              ? (0, l.jsx)(tS, { channel: n, onScroll: M, popoutType: g })
              : (0, l.jsx)(z.A, { participants: R, channel: n, hasConnectPermission: y })),
        (0, l.jsx)(O.A, {
            style: { height: `calc(100% - ${V})`, paddingTop: V },
            disableGradients: !I || (0 === P && O.x.TOP),
            renderBottomCenter: () =>
                I
                    ? (0, l.jsx)(x.f5, {
                          value: j,
                          children: (0, l.jsx)(tT.A, { channel: n, isOnStartStageScreen: D }),
                      })
                    : null,
            renderBottomRight: () =>
                I
                    ? (0, l.jsx)(x.f5, {
                          value: j,
                          children: (0, l.jsx)(tP, {
                              channel: n,
                              appContext: N,
                              popoutOpen: m,
                              popoutWindow: d,
                              popoutWindowAlwaysOnTop: u,
                              selectedParticipant: b,
                          }),
                      })
                    : null,
            renderHeader: () =>
                (0, l.jsx)(eA, { toggleRequestToSpeakSidebar: s, showRequestToSpeakSidebar: c, channel: n }),
            renderChatToasts: function () {
                return !F || f || U
                    ? null
                    : (0, l.jsx)(C.Ay, {
                          children: (0, l.jsx)(_.A, {
                              className: a()(tb.T6, { [tb.c3]: c }),
                              channelId: n.id,
                              onToastClick: H,
                          }),
                      });
            },
            screenMessage: U ? { mainText: es.intl.string(es.t.J5bXZU) } : null,
            ...S,
            children: !U && t,
        })
    );
}
function tL(e) {
    let { channel: t, popoutType: n } = e,
        [s, r] = i.useState(!1),
        p = i.useCallback(() => {
            r(!s);
        }, [s, r]),
        { popoutWindow: h, popoutWindowAlwaysOnTop: g } = (0, o.cf)([N.A], () => ({
            popoutWindow: N.A.getWindow(ep.MLl.CHANNEL_CALL_POPOUT),
            popoutWindowAlwaysOnTop: N.A.getIsAlwaysOnTop(ep.MLl.CHANNEL_CALL_POPOUT),
        })),
        S = null != h && !h.closed,
        { analyticsLocations: j } = (0, x.Ay)(A.A.STAGE_CHANNEL_CALL),
        I = (0, T.Us)(),
        _ = (0, o.bG)([E.A], () => E.A.getChatOpen(t.id), [t.id]),
        O = (0, o.bG)([L.A], () => L.A.getGuild(t.guild_id), [t.guild_id]);
    (0, tR.A)();
    let { width: R, ref: b } = (0, m.Ay)(),
        U = (function (e) {
            let { containerWidth: t, requestToSpeakSidebarOpen: n, resizeHandleWidth: l } = e;
            if (null == t) return { maxWidth: 1 / 0, minWidth: 360, canFloat: !1 };
            let i = t - 328 * !!n;
            return i - 360 - l < 360
                ? { maxWidth: 360, minWidth: 360, canFloat: !0 }
                : { maxWidth: Math.max(i - 550, 360), minWidth: 360, canFloat: !1 };
        })({
            containerWidth: R,
            requestToSpeakSidebarOpen: s,
            resizeHandleWidth: (0, d.r)(c.A.modules.chat.RESIZE_HANDLE_WIDTH),
        }),
        P = !S || I === ep.BRT.POPOUT;
    return (0, l.jsx)(x.f5, {
        value: j,
        children: (0, l.jsxs)(C.qh, {
            children: [
                (0, l.jsxs)("div", {
                    className: tb.kL,
                    ref: b,
                    children: [
                        (0, l.jsx)(u.N, {
                            theme: ep.NJ8.DARK,
                            children: (e) =>
                                (0, l.jsx)("div", {
                                    className: a()(tb.ik, e, { [tb.pR]: s, [tb.gy]: s || _ }),
                                    children: (0, l.jsx)(y.Ay, {
                                        timeout: 2e3,
                                        children: (e) =>
                                            (0, l.jsx)(tw, {
                                                channel: t,
                                                toggleRequestToSpeakSidebar: p,
                                                showRequestToSpeakSidebar: s,
                                                popoutWindow: h,
                                                popoutWindowAlwaysOnTop: g,
                                                popoutOpen: S,
                                                popoutType: n,
                                                chatOpen: _,
                                                idleProps: e,
                                            }),
                                    }),
                                }),
                        }),
                        s ? (0, l.jsx)(F.Ay, { channel: t, toggleRequestToSpeakSidebar: p, chatOpen: _ }) : null,
                        (0, l.jsx)("div", {
                            className: tb.B2,
                            children:
                                _ &&
                                P &&
                                (0, l.jsx)(f.A, {
                                    channel: t,
                                    guild: O,
                                    maxWidth: U.maxWidth,
                                    minWidth: U.minWidth,
                                    canFloat: U.canFloat,
                                }),
                        }),
                    ],
                }),
                (0, l.jsx)(C.WD, {}),
            ],
        }),
    });
}
