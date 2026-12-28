let i;
(n.d(t, { Bn: () => sE, i$: () => sf, pH: () => sA }), n(321073));
var l,
    s,
    r = n(477900),
    a = n(582128),
    o = n(435558),
    d = n.n(o),
    c = n(837381),
    u = n(116903),
    h = n(855986),
    g = n(646514),
    m = n(715828),
    p = n(312138),
    A = n(475825),
    C = n(707554),
    f = n(140735);
if (221552 == n.j) var E = n(38021);
var I = n(951001),
    _ = n(820284),
    x = n(676002),
    S = n(775602),
    N = n(793574),
    b = n(688810),
    y = n(600179),
    G = n(915089),
    v = n(554146),
    T = n(192308),
    j = n(866665),
    L = n(939249),
    U = n(789645),
    R = n(805251),
    D = n(687966),
    M = n(263775),
    O = n(652793),
    P = n(976860),
    w = n(652215),
    V = n(746080),
    H = n(49999),
    B = n(428012),
    k = n(146587),
    F = n(275833),
    Y = n(964306);
let W = a.memo(function (e) {
    let { guildId: t, selected: i } = e,
        [l, s] = (0, M.ww)([v.M.GAME_SERVER_HOSTING_NEW_BADGE], t),
        o = l === v.M.GAME_SERVER_HOSTING_NEW_BADGE,
        d = a.useCallback(() => {
            (s(H.i.USER_DISMISS), (0, P.pX)(w.BVt.CHANNEL(t, V.VV.GAME_SERVERS)));
        }, [t, s]),
        c = a.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, T.mM)(async () => {
                        let { default: e } = await n.e(726702).then(n.bind(n, 758909));
                        return (n) => (0, r.jsx)(e, { ...n, guildId: t });
                    }));
            },
            [t],
        ),
        u = (0, r.jsxs)("div", {
            className: F.c,
            children: [
                (0, r.jsx)("div", {
                    className: Y.Xs,
                    children: (0, r.jsx)(j.m, {
                        text: k.intl.string(k.t.fgq1gs),
                        position: "top",
                        children: (0, r.jsx)(L.D, {
                            onClick: c,
                            "aria-label": k.intl.string(k.t.fgq1gs),
                            children: (0, r.jsx)(U.XSmallIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                        }),
                    }),
                }),
                o &&
                    (0, r.jsx)("div", {
                        className: Y.yW,
                        children: (0, r.jsx)(R.E, { type: "new", variant: "primary" }),
                    }),
            ],
        });
    return (0, r.jsx)(O.G, {
        className: Y.Ki,
        id: `game-server-empty-${t}`,
        renderIcon: (e) => (0, r.jsx)(D.GameControllerIcon, { size: "md", className: e, color: "currentColor" }),
        text: k.intl.string(B.default.vCzwM7),
        selected: i,
        onClick: d,
        trailing: u,
    });
});
var z = n(361158),
    K = n(148700),
    X = n(186111);
let q = a.memo(function (e) {
    let { guildId: t, selected: n } = e,
        i = (0, T.Rv)(),
        l = (0, h.bG)([X.A], () => X.A.hasLayers()),
        s = (0, z.xr)((e) => e.fullScreenLayers.length > 0),
        [o, d] = (0, M.ww)([v.M.GAME_SERVER_HOSTING_NEW_BADGE], t),
        c = o === v.M.GAME_SERVER_HOSTING_NEW_BADGE,
        [u, g] = (0, M.ww)(i || l || s || !c ? [] : [v.M.GAME_SERVER_HOSTING_NEW_COACHMARK], t),
        m = a.useCallback(
            (e) => {
                (d(e), g(e));
            },
            [d, g],
        ),
        p = a.useCallback(() => {
            (m(H.i.USER_DISMISS), (0, P.pX)(w.BVt.CHANNEL(t, V.VV.GAME_SERVERS)));
        }, [t, m]),
        A = a.useRef(null),
        C = u === v.M.GAME_SERVER_HOSTING_NEW_COACHMARK,
        f = a.useCallback(() => (0, r.jsx)(K.mn, { channelRowRef: A, guildId: t, markAsDismissed: m }), [t, m]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(O.G, {
                ref: A,
                id: `game-server-${t}`,
                renderIcon: (e) =>
                    (0, r.jsx)(D.GameControllerIcon, { size: "md", className: e, color: "currentColor" }),
                text: k.intl.string(B.default.vCzwM7),
                selected: n,
                onClick: p,
                trailing: c ? (0, r.jsx)(R.E, { type: "new", variant: "primary" }) : null,
            }),
            C && f(),
        ],
    });
});
var J = n(177953),
    $ = n(812993),
    Z = n(624458),
    Q = n(844944),
    ee = n(513461),
    et = n(663997),
    en = n(576705),
    ei = n(221950);
function el(e) {
    let { guild: t, selected: n } = e,
        i = (0, h.bG)([en.A], () => en.A.can(w.xBc.KICK_MEMBERS, t)),
        l = (0, h.bG)([Q.A], () => Q.A.getSubmittedGuildJoinRequestTotal(t.id)),
        s = i ? (l ?? 0) : 0;
    a.useEffect(() => {
        i &&
            t.features.has(w.GuildFeatures.MEMBER_VERIFICATION_GATE_ENABLED) &&
            t.features.has(w.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL) &&
            Z.A.fetchGuildJoinRequests({ guildId: t.id, status: ee.B5.SUBMITTED, limit: et.L });
    }, [i, t]);
    let o = a.useCallback(() => {
        (0, ei.aZ)(t.id);
    }, [t.id]);
    return (0, r.jsx)(O.G, {
        id: `members-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(J.GroupIcon, { size: "md", color: "currentColor", className: e }),
        text: k.intl.string(k.t.oclz3Z),
        selected: n,
        onClick: o,
        trailing: s > 0 ? (0, r.jsx)($.hV, { count: s }) : null,
    });
}
var es = n(503698),
    er = n.n(es),
    ea = n(332837),
    eo = n(942857),
    ed = n(593673),
    ec = n(49303),
    eu = n(313627),
    eh = n(43105),
    eg = n(480749),
    em = n(44524);
function ep(e) {
    let t,
        n,
        { targetElementRef: i, guildName: l, isAdmin: s, isPublished: a, onCheckItOut: o, onDismiss: d } = e;
    return (
        s
            ? a
                ? ((t = k.intl.string(em.default.EIuDzZ)), (n = k.intl.string(em.default.ev0nwK)))
                : ((t = k.intl.string(em.default.O2eErX)), (n = k.intl.string(em.default["5W7HIh"])))
            : ((t = k.intl.string(em.default.PE4Cid)),
              (n = k.intl.formatToPlainString(em.default.Uf5Ve7, { serverName: l }))),
        (0, r.jsx)(eh.A, {
            targetElementRef: i,
            title: t,
            body: n,
            graphic: {
                type: "rive",
                rive: eg.f,
                aspectRatio: "16/9",
                props: { dataBinding: { on: !0 }, withReducedMotion: "halt", fit: "contain" },
            },
            actions: [{ text: k.intl.string(k.t.RzWDqY), variant: "primary", onClick: o }],
            shouldShow: !0,
            position: "right",
            align: "top",
            alignmentStrategy: "edge",
            caretConfig: { align: "start" },
            scrollBehavior: "close",
            onRequestClose: d,
        })
    );
}
var eA = n(151098);
function eC(e) {
    let { guild: t, selected: i } = e,
        l = (0, eo.A)(),
        [s, o] = (0, M.kn)(l ? [] : [v.M.GUILD_SPACE_COACHMARK], { bypassAutoDismiss: !0 }),
        d = s === v.M.GUILD_SPACE_COACHMARK,
        [c] = (0, M.kn)([v.M.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT], { bypassAutoDismiss: !0 }),
        u = c === v.M.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT || d,
        h = a.useRef(null),
        g = (0, eu.mN)(t),
        m = t.guildSpaceSettings?.publish_status === ed.B.PUBLISHED,
        p = a.useCallback(() => {
            (o(H.i.USER_DISMISS),
                i || (0, ec.jb)(t.id, ec.Rk.CHANNEL_LIST),
                (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.GUILD_SPACE)));
        }, [t.id, o, i]),
        A = a.useCallback(() => {
            (o(H.i.TAKE_ACTION),
                i || (0, ec.jb)(t.id, ec.Rk.COACHMARK),
                (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.GUILD_SPACE)));
        }, [t.id, o, i]),
        C = a.useCallback(() => {
            o(H.i.USER_DISMISS);
        }, [o]),
        f = a.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, T.mM)(async () => {
                        let { default: e } = await Promise.all([
                            n.e(37786),
                            n.e(303807),
                            n.e(8422),
                            n.e(842987),
                            n.e(421410),
                        ]).then(n.bind(n, 643065));
                        return (n) => (0, r.jsx)(e, { ...n, guildId: t.id });
                    }));
            },
            [t.id],
        ),
        E = u ? (0, r.jsx)(R.E, { type: "new", variant: "primary" }) : null,
        I =
            g && !m
                ? (0, r.jsxs)("div", {
                      className: eA.c,
                      children: [
                          (0, r.jsx)("div", {
                              className: Y.Xs,
                              children: (0, r.jsx)(j.m, {
                                  text: k.intl.string(k.t.R9GHya),
                                  position: "top",
                                  children: (0, r.jsx)(L.D, {
                                      onClick: f,
                                      "aria-label": k.intl.string(k.t.R9GHya),
                                      children: (0, r.jsx)(U.XSmallIcon, {
                                          size: "xs",
                                          color: "currentColor",
                                          className: Y.gE,
                                      }),
                                  }),
                              }),
                          }),
                          null != E ? (0, r.jsx)("div", { className: Y.yW, children: E }) : null,
                      ],
                  })
                : E;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(O.G, {
                ref: h,
                className: er()({ [Y.Ki]: g }),
                id: `guild-space-tab-${t.id}`,
                renderIcon: (e) => (0, r.jsx)(ea.HomeIcon, { size: "md", color: "currentColor", className: e }),
                text: k.intl.string(k.t["04IVMq"]),
                selected: i,
                onClick: p,
                trailing: I,
            }),
            d
                ? (0, r.jsx)(ep, {
                      targetElementRef: h,
                      guildName: t.name,
                      isAdmin: g,
                      isPublished: m,
                      onCheckItOut: A,
                      onDismiss: C,
                  })
                : null,
        ],
    });
}
var ef = n(581007),
    eE = n(522435),
    eI = n(814255),
    e_ = n(548036),
    ex = n(406997),
    eS = n(395504),
    eN = n(172218),
    eb = n(695366),
    ey = n(104510),
    eG = n(544048),
    ev = n(533993),
    eT = n(379229),
    ej = n(482487),
    eL = n(583157),
    eU = n(828162),
    eR = n(517352),
    eD = n(641436),
    eM = n(990506),
    eO = n(247806);
function eP(e) {
    let { indicator: t } = e;
    if (null == t) return null;
    switch (t.type) {
        case eT.cD.WARNING:
            return (0, r.jsx)(eb.CircleErrorIcon, { color: g.A.colors.STATUS_WARNING, size: "sm" });
        case eT.cD.UNREAD:
            return (0, r.jsx)($.hV, { count: t.count });
        default:
            return null;
    }
}
let ew = { animation: { BEG: 0, END: 75 }, LOOP: { BEG: 76, END: 376 } },
    eV = a.memo(function (e) {
        let { guildId: t, selected: i } = e,
            l = (0, eL.Ay)(t),
            { showHighlight: s, markAsDismissed: o } = (function () {
                let e = (0, eD.uF)(eR.oW.GUILD_BOOST_TAB_BANNER),
                    t = null != e,
                    [n, i] = (0, M.Cc)(t ? v.M.GUILD_BOOST_TAB_HIGHLIGHT : null, e?.promotionId ?? "");
                return { showHighlight: n === v.M.GUILD_BOOST_TAB_HIGHLIGHT, markAsDismissed: i };
            })(),
            { showNewBadgeOnRow: d, dismissNewBadgeIfShown: c } = (0, ej.A)(
                t,
                l?.indicator != null || l?.popout != null,
            ),
            u = a.useCallback(() => {
                (c(),
                    (0, ev.Zm)(t),
                    (0, eU.A)(t, N.A.GUILD_POWERUPS_CHANNEL_LIST_ROW),
                    l?.popout?.markAsDismissed(H.i.INDIRECT_ACTION));
            }, [t, c, l]),
            [g, m] = a.useState(!1),
            p = (0, eN.K)(m, 0),
            A = (0, T.re)(T.DX),
            C = (0, h.bG)([X.A], () => X.A.hasLayers()),
            f = (0, z.xr)((e) => e.fullScreenLayers.length > 0),
            E = !g || A || C || f,
            I = a.useCallback(() => {
                if (l?.popout == null || E) return null;
                switch (l?.popout?.type) {
                    case eT.o.LEVEL_REACHED:
                        return (0, r.jsx)(K.HW, { guildId: t, channelRowRef: p, ...l.popout });
                    case eT.o.PERKS_AVAILABLE:
                        return (0, r.jsx)(K.UB, { guildId: t, channelRowRef: p, ...l.popout });
                    case eT.o.PERKS_PURCHASABLE:
                        return (0, r.jsx)(K.lw, { guildId: t, channelRowRef: p, ...l.popout });
                    case eT.o.NEW_PERK_AVAILABLE:
                        return (0, r.jsx)(K.bo, { guildId: t, channelRowRef: p, ...l.popout });
                    case eT.o.BOOST_TO_UNLOCK:
                        return (0, r.jsx)(K.Gw, { guildId: t, channelRowRef: p, ...l.popout });
                    default:
                        return (0, r.jsx)("div", {});
                }
            }, [t, l?.popout, p, E]);
        a.useEffect(() => {
            i && s && o(H.i.AUTO_DISMISS);
        }, [i, s, o]);
        let _ = l?.popout != null || s,
            [x, S] = a.useState(null);
        a.useEffect(() => {
            _ || S(null);
        }, [_]);
        let b = a.useCallback((e) => {
            S(e);
        }, []);
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(O.G, {
                    ref: p,
                    className: eO.kL,
                    id: `skill-trees-${t}`,
                    renderIcon: (e) => (0, r.jsx)(ey.BoostGemIcon, { size: "md", className: e, color: "currentColor" }),
                    background:
                        _ &&
                        (0, r.jsx)("div", {
                            className: eO.Fi,
                            children: (0, r.jsx)(eG.t, {
                                nextScene: null == x ? "animation" : "LOOP",
                                className: eO.UU,
                                sceneSegments: ew,
                                importData: () => n.e(867807).then(n.t.bind(n, 217762, 19)),
                                onScenePlay: b,
                                rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
                            }),
                        }),
                    text: (0, r.jsx)("span", {
                        className: er()({ [eO.A7]: l?.showUnread === !0 }),
                        children: k.intl.string(eM.default.yv3DJJ),
                    }),
                    selected: i,
                    onClick: u,
                    showUnread: l?.showUnread === !0,
                    trailing: d
                        ? (0, r.jsx)(R.E, { type: "new", variant: "primary" })
                        : (0, r.jsx)(eP, { indicator: l?.indicator }),
                }),
                I(),
            ],
        });
    });
var eH = n(575675),
    eB = n(717421),
    ek = n(834730),
    eF = n(442433),
    eY = n(230135),
    eW = n(73153);
let ez = {};
class eK extends h.Ay.PersistedStore {
    static displayName = "GuildBoostingProgressBarPersistedStore";
    static persistKey = "PremiumGuildProgressBarPersistedStore";
    initialize(e) {
        null != e && (ez = e);
    }
    getState() {
        return ez;
    }
    getCountForGuild(e) {
        return ez[e];
    }
}
let eX = new eK(eW.h, {
    APPLIED_GUILD_BOOST_COUNT_UPDATE: function (e) {
        let { guildId: t, premiumCount: n } = e;
        ez = { ...ez, [t]: n };
    },
    APPLIED_GUILD_BOOST_COUNT_RESET: function () {
        ez = {};
    },
});
var eq = n(147925),
    eJ = n(363487),
    e$ = n(267771),
    eZ = n(196577);
let eQ = (e) => {
    let { appliedBoostCount: t, maxBoostCount: n, premiumSubscriberCount: i, className: l, ref: s } = e,
        o = t >= n,
        d = Math.min((t / n) * 100, 100),
        c = `calc(${d}% - 4px)`,
        [u, h] = (0, eB.z)(
            () => ({ width: t === i ? c : "calc(0% - 0px)", config: { tension: 250, damping: 5, mass: 1 } }),
            "respect-motion-settings",
            [t, i],
        );
    return (
        a.useEffect(() => {
            h({ width: c });
        }, [c, h]),
        (0, r.jsxs)("div", {
            ref: s,
            className: eZ.hQ,
            children: [
                (0, r.jsx)("div", { className: er()(eZ.L$, l) }),
                (0, r.jsx)(eH.animated.div, { className: er()(eZ.qB, { [eZ.mu]: d <= 5 }), style: u }),
                (0, r.jsxs)("div", {
                    className: eZ.FS,
                    children: [
                        (0, r.jsxs)("div", {
                            className: eZ.Ui,
                            children: [
                                (0, r.jsx)(ek.E, {
                                    className: eZ.Qq,
                                    variant: "body-xs/semibold",
                                    children: k.intl.string(eM.default.NI6Ihe),
                                }),
                                i >= n &&
                                    (0, r.jsx)(ek.E, {
                                        className: eZ.Qq,
                                        variant: "body-xs/semibold",
                                        children: "\uD83C\uDF89",
                                    }),
                            ],
                        }),
                        (0, r.jsxs)("div", {
                            className: eZ.Ui,
                            children: [
                                (0, r.jsx)(ek.E, {
                                    className: er()(eZ.Qq, eZ.ue),
                                    variant: "body-xs/semibold",
                                    children: o
                                        ? k.intl.formatToPlainString(eM.default["Ehpq+7"], { appliedBoostCount: t })
                                        : k.intl.formatToPlainString(eM.default["/rbPDs"], {
                                              appliedBoostCount: t,
                                              maxBoostCount: n,
                                          }),
                                }),
                                (0, r.jsx)(eq.A, {
                                    width: 12,
                                    height: 12,
                                    direction: eq.A.Directions.RIGHT,
                                    className: er()(eZ.Qq, eZ.ue, eZ.OW),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        })
    );
};
function e0(e) {
    let { guild: t, withMargin: i } = e,
        l = (0, e$.A)(t),
        s = (0, eJ.A)(t.id),
        o = a.useCallback(() => {
            (0, eU.A)(t.id, N.A.GUILD_BOOSTING_SIDEBAR_DISPLAY);
        }, [t.id]),
        d = (0, h.bG)([eX], () => eX.getCountForGuild(t.id) ?? 0);
    a.useEffect(() => {
        d !== t.premiumSubscriberCount && (0, eY.u)(t.id, t.premiumSubscriberCount);
    }, [t.id, d, t.premiumSubscriberCount]);
    let c = a.useCallback(
        (e) => {
            s &&
                (0, eF.L3)(e, async () => {
                    let { default: e } = await n.e(371728).then(n.bind(n, 709843));
                    return (n) => (0, r.jsx)(e, { ...n, guild: t });
                });
        },
        [s, t],
    );
    return (0, r.jsx)(L.D, {
        "aria-label": void 0,
        role: "button",
        focusProps: { offset: { left: 10, right: 4 } },
        onClick: o,
        className: er()(eZ.kL, { [eZ.aF]: i }),
        onContextMenu: c,
        children: (0, r.jsx)(eQ, {
            appliedBoostCount: d,
            maxBoostCount: l,
            premiumSubscriberCount: t.premiumSubscriberCount,
        }),
    });
}
function e1(e) {
    let { guild: t, withMargin: n } = e;
    return (0, r.jsx)(e0, { guild: t, withMargin: n });
}
eQ.displayName = "GuildPowerupsProgressBarUI";
var e3 = n(455234),
    e2 = n(181079),
    e6 = n(5180),
    e9 = n(734057),
    e7 = n(607567),
    e5 = n(403362),
    e4 = n(996439),
    e8 = n(661191),
    te = n(63995),
    tt = n(597886);
function tn(e) {
    let { voiceState: t, userNick: n, user: i } = e,
        l = (0, e7.hz)(t, n);
    return { user: i, voiceState: t, nick: n, comparator: l };
}
var ti = n(787541),
    tl = n(179913),
    ts = n(600761),
    tr = n(95701),
    ta = n(72314),
    to = n(808728),
    td = n(967198),
    tc = n(791513),
    tu = n(960755),
    th = n(633965),
    tg = n(334736),
    tm = n(3026),
    tp = n(43990),
    tA = n(499373),
    tC = n(559106),
    tf = n(847374),
    tE = n(285796),
    tI = n(983851),
    t_ = n(914430),
    tx = n(47167),
    tS = n(485947),
    tN = n(970853),
    tb = n(93055),
    ty = n(349828),
    tG = n(673512),
    tv = n(924985),
    tT = n(71393),
    tj = n(543465),
    tL = n(551851),
    tU = n(391507);
function tR(e) {
    e.stopPropagation();
}
function tD(e) {
    let { label: t, onClick: n, tabIndex: i } = e;
    return (0, r.jsx)(j.m, {
        text: t,
        children: (0, r.jsx)(L.D, {
            className: er()(tU.c9, tU.ih),
            onClick: n,
            tabIndex: i,
            role: "button",
            "aria-label": t,
            children: (0, r.jsx)(tA.PlusMediumIcon, { size: "xs", color: "currentColor", className: tU.hs }),
        }),
    });
}
let tM = a.memo(function (e) {
        let t,
            {
                channel: i,
                connectChannelDragSource: l,
                connectChannelDropTarget: s,
                disableManageChannels: o,
                position: d,
                sortingPosition: u,
                hideIcon: g,
                children: m,
            } = e,
            p = (0, h.bG)([tj.Ay], () => tj.Ay.isChannelMuted(i.getGuildId(), i.id)),
            A = (0, h.bG)([tv.A], () => tv.A.isCollapsed(i.id)),
            C = (0, h.bG)([en.A], () => en.A.can(w.xBc.MANAGE_CHANNELS, i)),
            f = (0, tx.Ay)(i);
        t = null != u ? (d > u ? tU.mU : tU.TR) : tU.fx;
        let E = a.useCallback(() => {
                A ? (0, t_.fh)(i.id) : (0, t_.Gv)(i.id);
            }, [i.id, A]),
            I = a.useCallback(
                (e) => {
                    if ("null" !== i.id) {
                        let t = tT.A.getGuild(i.getGuildId());
                        null != t &&
                            (0, eF.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(926132),
                                    n.e(393336),
                                    n.e(391763),
                                    n.e(491001),
                                    n.e(676156),
                                    n.e(603998),
                                    n.e(550033),
                                    n.e(319390),
                                    n.e(412255),
                                    n.e(63340),
                                    n.e(150773),
                                    n.e(430997),
                                    n.e(379995),
                                    n.e(591377),
                                    n.e(35723),
                                    n.e(566378),
                                    n.e(473217),
                                    n.e(22056),
                                ]).then(n.bind(n, 914907));
                                return (n) => (0, r.jsx)(e, { ...n, channel: i, guild: t });
                            });
                    }
                },
                [i],
            ),
            _ = a.useCallback(() => {
                let e = i.type === w.rbe.GUILD_CATEGORY ? null : i.type,
                    t = i.getGuildId();
                null != t &&
                    (0, T.mM)(async () => {
                        let { default: l } = await Promise.all([
                            n.e(377476),
                            n.e(874899),
                            n.e(746309),
                            n.e(977581),
                            n.e(778799),
                            n.e(844780),
                            n.e(470068),
                            n.e(203589),
                            n.e(692513),
                            n.e(460773),
                            n.e(208018),
                            n.e(589916),
                            n.e(739840),
                            n.e(90085),
                            n.e(387530),
                            n.e(581292),
                            n.e(229292),
                            n.e(298107),
                            n.e(258709),
                            n.e(819193),
                            n.e(507775),
                            n.e(637038),
                            n.e(622962),
                            n.e(102657),
                            n.e(524521),
                            n.e(358608),
                            n.e(227418),
                        ]).then(n.bind(n, 98593));
                        return (n) =>
                            (0, r.jsx)(l, {
                                ...n,
                                channelType: e,
                                guildId: t,
                                categoryId: "null" !== i.id ? i.id : null,
                            });
                    });
            }, [i]),
            x = (function (e, t) {
                let n = (0, h.bG)([e2.A], () => e2.A.autoAddThreadsMode === ty.AK),
                    { isAtLimit: i } = (0, tb.ft)();
                return n &&
                    i &&
                    null != t &&
                    (0, e6.ai)(e.getGuildId()) &&
                    e.type === w.rbe.GUILD_CATEGORY &&
                    t.trim().toLowerCase() === ty.A.toLowerCase()
                    ? { label: k.intl.string(tG.default.WsUrMD), tooltip: k.intl.string(tG.default.dW9Kov) }
                    : null;
            })(i, f),
            S = (0, tN.A)(i);
        null == S && C && !o && (S = { label: k.intl.string(k.t["fUYU+j"]), perform: _ });
        let { role: N, tabIndex: b, ...y } = (0, c.rm)(i.id),
            G = a.useRef(null),
            v = a.useRef(null),
            U = (0, r.jsxs)("li", {
                className: t,
                "data-dnd-name": f,
                children: [
                    (0, r.jsx)(tC.vN, {
                        focusTarget: G,
                        ringTarget: v,
                        offset: { left: 4, right: 4 },
                        children: (0, r.jsxs)("div", {
                            ref: v,
                            className: er()(tU.Ki, tU.iE, { [tU.yZ]: A, [tU.SU]: p, [tU.vk]: !0 }),
                            onContextMenu: I,
                            children: [
                                (0, r.jsxs)(L.D, {
                                    innerRef: G,
                                    className: tU.rb,
                                    tabIndex: b,
                                    ...y,
                                    onClick: E,
                                    "aria-label": k.intl.formatToPlainString(k.t.y5l3J2, { categoryName: f }),
                                    "aria-expanded": !A,
                                    focusProps: { enabled: !1 },
                                    children: [
                                        (0, r.jsx)(tS.A, {
                                            className: tU.UU,
                                            children: (0, r.jsx)(tm.A, { children: f }),
                                        }),
                                        null != x
                                            ? (0, r.jsx)("span", {
                                                  className: tU.qS,
                                                  children: (0, r.jsx)(j.m, {
                                                      asContainer: !0,
                                                      text: x.tooltip,
                                                      children: (0, r.jsx)(R.E, {
                                                          type: { text: x.label },
                                                          variant: "secondary",
                                                      }),
                                                  }),
                                              })
                                            : null,
                                        g
                                            ? null
                                            : (0, r.jsx)(tf.ChevronSmallDownIcon, {
                                                  size: "md",
                                                  color: "currentColor",
                                                  className: tU.Kk,
                                              }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    onClick: tR,
                                    className: tU.Y_,
                                    children:
                                        null != S
                                            ? (0, r.jsx)(tD, { label: S.label, onClick: S.perform, tabIndex: b })
                                            : null,
                                }),
                            ],
                        }),
                    }),
                    m,
                ],
            });
        return null != s && null != l ? s(l(U)) : U;
    }),
    tO = (0, x.a)(tM),
    tP = a.memo(function (e) {
        let { name: t, onDismiss: n, className: i } = e;
        return (0, r.jsx)("li", {
            className: er()(i, tU.fx),
            children: (0, r.jsxs)("div", {
                className: er()(tU.Ki, tU._V),
                children: [
                    (0, r.jsx)("div", {
                        className: tU.rb,
                        children: (0, r.jsx)(tS.A, { className: tU.UU, children: (0, r.jsx)(tm.A, { children: t }) }),
                    }),
                    null != n
                        ? (0, r.jsx)(j.m, {
                              asContainer: !0,
                              ariaHidden: !0,
                              text: k.intl.string(k.t["5qNmsU"]),
                              children: (0, r.jsx)(L.D, {
                                  className: tU.r,
                                  onClick: n,
                                  "aria-label": k.intl.formatToPlainString(k.t["fS+WZ0"], { categoryName: t }),
                                  children: (0, r.jsx)(tE.CircleXIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: tU.X8,
                                  }),
                              }),
                          })
                        : null,
                ],
            }),
        });
    }),
    tw = a.memo(function (e) {
        let { category: t } = e,
            n = (0, h.bG)([tL.A], () => tL.A.isVoiceCategoryCollapsed(t.guild.id)),
            i = a.useCallback(() => {
                var e, i;
                n
                    ? ((e = t.guild.id), eW.h.dispatch({ type: "VOICE_CATEGORY_EXPAND", guildId: e, expand: !0 }))
                    : ((i = t.guild.id), eW.h.dispatch({ type: "VOICE_CATEGORY_COLLAPSE", guildId: i, expand: !1 }));
            }, [t.guild.id, n]);
        return (0, r.jsx)("div", {
            className: tU.oA,
            children: (0, r.jsx)(tp.$, {
                variant: "secondary",
                fullWidth: !0,
                onClick: i,
                icon: tI.VoiceNormalIcon,
                text: n ? k.intl.string(k.t["/eB9Bg"]) : k.intl.string(k.t.Q2gPWl),
            }),
        });
    }),
    tV = a.memo(function (e) {
        let { category: t, channel: n } = e,
            i = (0, h.bG)([tL.A], () => tL.A.isVoiceCategoryCollapsed(t.guild.id));
        return i || null == n || n.record.type === w.rbe.GUILD_CATEGORY
            ? i
                ? (0, r.jsx)("li", {
                      className: tU.fx,
                      children: (0, r.jsx)("div", {
                          className: er()(tU.Ki, tU._V),
                          children: (0, r.jsx)(tS.A, {
                              className: tU.UU,
                              children: (0, r.jsx)(tm.A, { children: k.intl.string(k.t["V/u9Dy"]) }),
                          }),
                      }),
                  })
                : null
            : (0, r.jsx)("div", { style: { height: 16 } });
    }),
    tH = a.memo(function (e) {
        let { channel: t } = e,
            n = (0, tx.Ay)(t);
        return (0, r.jsx)("li", {
            className: tU.fx,
            children: (0, r.jsx)("div", {
                className: er()(tU.Ki, tU._V),
                children: (0, r.jsx)(tS.A, { className: tU.UU, children: (0, r.jsx)(tm.A, { children: n }) }),
            }),
        });
    });
if (221552 != n.j) var E = n(38021);
var tB = n(728321),
    tk = n(244083),
    tF = n(83766),
    tY = n(906659);
let tW = a.memo(function (e) {
    let {
            sectionIndex: t,
            guild: n,
            guildChannels: i,
            guildChannelsVersion: l,
            selectedChannelId: s,
            disableManageChannels: o,
            SectionHeader: d,
        } = e,
        c = a.useCallback(() => {
            let e = i.getCategoryFromSection(i.recentsSectionNumber);
            if (null == e) return;
            let t = null,
                l = e.getShownChannelAndThreadIds();
            (null != s && l.includes(s) && (t = (0, ex.xb)(i)), (0, ex.DD)(n.id, l, t));
        }, [n.id, s, i, l]),
        { density: u } = (0, E.wR)(),
        h = "compact" === u ? 8 : 12;
    switch (t) {
        case 1:
            return (0, r.jsx)("div", { style: { height: h } });
        case 4:
            if (null != d)
                return (0, r.jsx)(d, { guild: n, category: void 0, position: void 0, disableManageChannels: o });
            if (n.features.has(w.GuildFeatures.HUB)) return null;
            return (0, r.jsx)("div", { style: { height: h } });
        case 2:
            return (0, r.jsx)(tP, { name: k.intl.string(k.t.mlPMCy) });
        case i.recentsSectionNumber:
            return (0, r.jsx)(tP, { name: k.intl.string(k.t.gKcrqM), onDismiss: c });
        case i.voiceChannelsSectionNumber: {
            let e = i.getCategoryFromSection(i.voiceChannelsSectionNumber);
            if (null == e || e.isEmpty()) return null;
            let n = i.getChannelFromSectionRow(t, 0)?.channel;
            return (0, r.jsxs)(a.Fragment, {
                children: [(0, r.jsx)("div", { className: tY.ts }), (0, r.jsx)(tV, { category: e, channel: n })],
            });
        }
        case 5: {
            let e = i.getNamedCategoryFromSection(t);
            if (null == e) return null;
            if (null != d)
                return (0, r.jsx)(d, { guild: n, category: e.record, position: e.position, disableManageChannels: o });
            return (0, r.jsx)(tO, {
                channel: e.record,
                position: e.position,
                disableManageChannels: o,
                children: (0, r.jsx)(tB.A, {
                    inlineSpecs: tF.qB,
                    arrowAlignment: tk.oN.TOP,
                    tutorialId: "organize-by-topic",
                    position: "right",
                }),
            });
        }
        default: {
            let e = i.getNamedCategoryFromSection(t);
            if (null == e) return null;
            if (null != d)
                return (0, r.jsx)(d, { guild: n, category: e.record, position: e.position, disableManageChannels: o });
            return (0, r.jsx)(tO, { channel: e.record, position: e.position, disableManageChannels: o });
        }
    }
});
var tz = n(104171),
    tK = n(186369),
    tX = n(970812),
    tq = n(147036),
    tJ = n(648787),
    t$ = n(281405);
function tZ(e, t, n) {
    return {
        hasDivider:
            !(function (e, t) {
                if (1 === t) {
                    let t = e.getGuildActionSection().getRows();
                    return (
                        (1 === t.length && t[0] === t$.n.GUILD_PREMIUM_PROGRESS_BAR) ||
                        e.getGuildActionSection().isEmpty()
                    );
                }
                return 0 === e.getSections(!1)[t];
            })(e, n) &&
            (1 === n ||
                ((0, tJ.s8)(e.id)
                    ? n !== e.getSections(!1).length - 1
                    : 2 === n ||
                      (!!t && 4 !== n && (n === e.recentsSectionNumber || (e.voiceChannelsSectionNumber, !1))))),
        canHaveVoiceSummary:
            1 !== n && 2 !== n && 4 !== n && n !== e.recentsSectionNumber && n !== e.voiceChannelsSectionNumber,
    };
}
let tQ = a.memo(function (e) {
        let { guildChannels: t, guildChannelsVersion: n } = e,
            i = a.useMemo(() => t.getCategoryFromSection(t.voiceChannelsSectionNumber), [t, n]);
        return null == i ? null : (0, r.jsx)(tw, { category: i });
    }),
    t0 = a.memo(function (e) {
        let {
                sectionIndex: t,
                guildChannels: n,
                guildChannelsVersion: i,
                voiceStates: l,
                guildId: s,
                selectedChannelId: o,
                selectedVoiceChannelId: d,
                optInEnabled: c,
            } = e,
            { hasDivider: u, canHaveVoiceSummary: g } = a.useMemo(() => tZ(n, c, t), [n, c, t, i]),
            m = a.useMemo(() => (1 === t ? null : n.getCategoryFromSection(t)), [n, t, i]),
            p = (0, eS.jN)(s),
            { enableWaveformIcon: A } = (0, tK.b)(s, "ChannelListSectionFooter"),
            C = (0, h.yK)(
                [tj.Ay],
                () => {
                    if (null == m || !m.isCollapsed || !g) return [];
                    let e = m.getChannelRecords(),
                        t = [];
                    for (let n of e) {
                        if (!n.isGuildVocal()) continue;
                        let e = tj.Ay.isChannelOrParentOptedIn(s, n.id);
                        (!p || e) && t.push(n);
                    }
                    return t;
                },
                [m, g, s, p],
            ),
            f = a.useMemo(
                () => (0, tq.fK)({ channels: C, selectedChannelId: o, selectedVoiceChannelId: d, voiceStates: l }),
                [C, o, d, l],
            );
        if (t === n.voiceChannelsSectionNumber) return (0, r.jsx)(tQ, { guildChannels: n, guildChannelsVersion: i });
        let E = u ? (0, r.jsx)("div", { className: tY.ts }) : null;
        return g && 0 !== f.length
            ? (0, r.jsxs)(r.Fragment, {
                  children: [
                      (0, r.jsx)("div", {
                          className: tY.qz,
                          children: (0, r.jsx)(tz.Ay, {
                              renderIcon: !0,
                              users: f,
                              max: 8,
                              showUserPopout: !0,
                              guildId: s,
                              renderLeadingIcon: A
                                  ? (e) => (0, r.jsx)(tX.A, { color: "currentColor", className: er()(e, Y.Gj) })
                                  : void 0,
                          }),
                      }),
                      E,
                  ],
              })
            : E;
    });
var t1 = n(806163),
    t3 = n(683063),
    t2 = n(289873),
    t6 = n(245179),
    t9 = n(722701),
    t7 = n(811587),
    t5 = n(731084),
    t4 = n(966507),
    t8 = n(723678),
    ne = n(649361),
    nt = n(751841),
    nn = n(381991),
    ni = n(845079),
    nl = n(738601),
    ns = n(802645),
    nr = n(800202),
    na = n(640302),
    no = n(215380),
    nd = n(672812),
    nc = n(512656),
    nu = n(447199),
    nh = n(583114),
    ng = n(162052);
let nm = { transform: "rotateX(180deg) translateY(-9px)" };
function np(e) {
    let { projectId: t, hasCollaborators: n } = e,
        { label: i, detail: l } = (function (e) {
            let {
                    activity: t,
                    compacting: n,
                    retry: i,
                    saving: l,
                    publishing: s,
                    publishAdds: r,
                } = (0, h.cf)(
                    [t6.A, t9.A],
                    () => ({
                        activity: t6.A.getThinkingActivity(e),
                        compacting: t6.A.isCompacting(e),
                        retry: t6.A.getModelRetry(e),
                        saving: t6.A.isSaving(e),
                        publishing: t9.A.getPublishStatus(e)?.publishing === !0,
                        publishAdds: (0, t7.fc)(t9.A.getPublishStatus(e), t9.A.getPublishAdds(e)),
                    }),
                    [e],
                ),
                o = (0, t4.A)(i),
                d = t?.text ?? "",
                c = a.useMemo(
                    () =>
                        (function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 160,
                                n = e.split(/\n\s*\n/);
                            for (let e = n.length - 1; e >= 0; e--) {
                                let i = n[e]
                                    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
                                    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
                                    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, "")
                                    .replace(/[`*~]|__/g, "")
                                    .replace(/\s+/g, " ")
                                    .trim();
                                if ("" === i) continue;
                                if (i.length <= t) return i;
                                let l = i.slice(-t),
                                    s = l.indexOf(" ");
                                return `\u{2026}${-1 !== s && s < t / 4 ? l.slice(s + 1) : l}`;
                            }
                            return null;
                        })(d),
                    [d],
                );
            return {
                label: (0, t5.Dy)(
                    { activity: t, compacting: n, retry: i, saving: l, publishing: s, publishAdds: r },
                    o,
                ),
                detail: c,
            };
        })(t);
    return (0, r.jsx)(t3.u, {
        title: null != l ? i : void 0,
        body: l ?? i,
        lineClamp: 4,
        position: "right",
        ariaHidden: !0,
        children: (0, r.jsx)("div", {
            className: er()(Y.yW, n && nc.JX),
            "aria-hidden": !0,
            children: (0, r.jsx)(t2.y, { type: t2.t.SPINNING_CIRCLE_SIMPLE, className: nc.u1, itemClassName: nc.pu }),
        }),
    });
}
function nA(e) {
    let { projectId: t, guildId: n, selected: i } = e,
        l = k.intl.string(no.default.bWzWw9),
        s = a.useCallback(
            (e) => {
                (e.stopPropagation(), (0, ns.tb)(t), i && (0, P.pX)((0, nt.EB)(n)));
            },
            [t, n, i],
        );
    return (0, r.jsx)(j.m, {
        text: l,
        ariaHidden: !0,
        children: (0, r.jsx)(L.D, {
            className: Y.Xs,
            onClick: s,
            "aria-label": l,
            children: (0, r.jsx)(U.XSmallIcon, { size: "xs", color: "currentColor", className: Y.gE }),
        }),
    });
}
let nC = a.memo(function (e) {
    let { project: t, guildId: i, isLast: l, selected: s } = e,
        o = t.id,
        d = (0, nl.yX)(o),
        u = "working" === d,
        h = "unread" === d && !s,
        g = (0, t8.Ay)(o, i, { subscribePresence: !0 }),
        m = (0, t8.aj)(g),
        p = (0, t8.xU)(g),
        { role: A, ...C } = (0, c.rm)(`conjure-project-${o}`),
        f = a.useRef(null),
        E = a.useCallback(() => (0, nn.A)(o, "project_list"), [o]),
        { onContextMenu: I, importInput: _ } = (function (e, t) {
            let i = e.id,
                { onExport: l, onImport: s, importInput: o } = (0, nr.A)(e);
            return {
                onContextMenu: a.useCallback(
                    (e) => {
                        (0, eF.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(657874),
                                n.e(365910),
                                n.e(763096),
                                n.e(916758),
                                n.e(356664),
                                n.e(356675),
                                n.e(984105),
                                n.e(443643),
                                n.e(741111),
                                n.e(626198),
                                n.e(414712),
                                n.e(528384),
                                n.e(127671),
                                n.e(886913),
                                n.e(381821),
                                n.e(899202),
                                n.e(570226),
                                n.e(736621),
                                n.e(916519),
                                n.e(642761),
                                n.e(36509),
                                n.e(117928),
                                n.e(562112),
                                n.e(753376),
                                n.e(702998),
                                n.e(791235),
                                n.e(778822),
                                n.e(241989),
                                n.e(744595),
                                n.e(385540),
                                n.e(692153),
                                n.e(593463),
                                n.e(70632),
                                n.e(819351),
                            ]).then(n.bind(n, 920394));
                            return () => (0, r.jsx)(e, { projectId: i, guildId: t, onExport: l, onImport: s });
                        });
                    },
                    [i, t, l, s],
                ),
                importInput: o,
            };
        })(t, i),
        x = [t.name, u ? k.intl.string(no.default["Y8pS+n"]) : h ? k.intl.string(no.default["N+3Pzk"]) : null, p]
            .filter((e) => null != e)
            .join(", ");
    return (0, r.jsxs)("li", {
        role: A,
        className: er()(Y.fx, nc.nM, { [Y.wH]: s }),
        children: [
            (0, r.jsx)(na.Ss, {}),
            l ? null : (0, r.jsx)(na.Ss, { inverted: !0, style: nm }),
            h ? (0, r.jsx)("div", { className: er()(nd.gy, nd.WS, nc.gy) }) : null,
            (0, r.jsx)(tC.vN, {
                focusTarget: f,
                ringTarget: f,
                offset: { top: 2, bottom: 2, right: 4 },
                children: (0, r.jsx)("div", {
                    className: er()(Y.Ki, nd.iE, nd.ZS, { [nd.J1]: s, [nd.V2]: h }),
                    children: (0, r.jsx)(L.D, {
                        ...C,
                        innerRef: f,
                        className: nd.nf,
                        onClick: E,
                        onContextMenu: I,
                        "aria-label": x,
                        focusProps: { enabled: !1 },
                        children: (0, r.jsxs)("div", {
                            className: nd.Y5,
                            children: [
                                (0, r.jsx)(ni.A, { project: t, size: "header" }),
                                (0, r.jsx)(ek.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    className: nd.UU,
                                    children: (0, r.jsx)(tm.A, {
                                        "aria-hidden": !0,
                                        className: u ? ng.Hz : void 0,
                                        children: t.name,
                                    }),
                                }),
                                (0, r.jsxs)("div", {
                                    className: nd.Y_,
                                    children: [
                                        g.length > 0
                                            ? (0, r.jsx)(j.m, {
                                                  text: m,
                                                  position: "right",
                                                  ariaHidden: !0,
                                                  children: (0, r.jsx)("div", {
                                                      className: er()(nc.CJ, !u && nc.It),
                                                      children: (0, r.jsx)(ne.n, {
                                                          users: g,
                                                          guildId: i,
                                                          size: "sm",
                                                          maxAvatars: 3,
                                                          interactive: !1,
                                                      }),
                                                  }),
                                              })
                                            : null,
                                        u ? (0, r.jsx)(np, { projectId: o, hasCollaborators: g.length > 0 }) : null,
                                        (0, r.jsx)(nA, { projectId: o, guildId: i, selected: s }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
            _,
        ],
    });
});
function nf(e) {
    let { guildId: t, projects: n } = e,
        i = (0, nt.Xj)((0, t1.zy)().pathname);
    return 0 === n.length
        ? null
        : (0, r.jsx)("li", {
              className: nu.k,
              children: (0, r.jsxs)("ul", {
                  role: "group",
                  "aria-label": k.intl.string(no.default.e81UDK),
                  children: [
                      (0, r.jsx)("div", { className: nh.eh }),
                      n.map((e, l) =>
                          (0, r.jsx)(
                              nC,
                              { project: e, guildId: t, isLast: l === n.length - 1, selected: e.id === i },
                              e.id,
                          ),
                      ),
                  ],
              }),
          });
}
var nE = n(152367),
    nI = n(260498),
    n_ = n(125372),
    nx = n(309010);
function nS(e) {
    let { guild: t, selected: n } = e,
        i = (0, h.bG)([nI.Ay], () => nI.Ay.getSelectedProjectId(t.id), [t.id]),
        l = (0, h.bG)([nx.Ay], () => nx.Ay.getChannelId(), []),
        s = (0, h.bG)([td.A], () => td.A.getGuildId(), []);
    return (0, r.jsx)(O.G, {
        id: `conjure-${t.id}`,
        renderIcon: (e) =>
            (0, r.jsx)(nE.MagicWandIcon, {
                size: "custom",
                color: "currentColor",
                width: 20,
                height: 20,
                className: e,
            }),
        text: k.intl.string((0, n_.Kt)(t) ? no.default["4orqSc"] : no.default.uk6jhJ),
        selected: n,
        onClick: () => {
            let e = l === V.VV.CONJURE && s === t.id;
            (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.CONJURE, null == i || e ? null : i));
        },
    });
}
var nN = n(557534),
    nb = n(166444),
    ny = n(790782);
let nG = (0, x.a)(function (e) {
    let {
            guild: t,
            selectedChannelId: i,
            position: l,
            disableManageChannels: s,
            sorting: o,
            sortingType: d,
            sortingPosition: c,
            connectChannelDragSource: u,
            connectChannelDropTarget: g,
            tabIndex: m,
        } = e,
        p = (0, h.bG)([e9.A, to.A], () => {
            let e = to.A.getDirectoryChannelIds(t.id);
            return 0 === e.length ? null : e9.A.getChannel(e[0]);
        }),
        A = (0, h.bG)([e9.A], () => e9.A.getChannel(p?.parent_id)),
        C = i === p?.id,
        f = (0, tx.Ay)(p),
        E = (0, h.bG)([en.A], () =>
            null != A ? en.A.can(w.xBc.MANAGE_CHANNELS, A) : null != t && en.A.can(w.xBc.MANAGE_CHANNELS, t),
        ),
        I = a.useCallback(
            (e) => {
                null != p &&
                    (0, eF.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(430997),
                            n.e(379995),
                            n.e(729559),
                        ]).then(n.bind(n, 994058));
                        return (t) => (0, r.jsx)(e, { ...t, channel: p });
                    });
            },
            [p],
        );
    if (null == p) return null;
    let _ = (0, nN.O6)(l, c),
        x = (0, nN.h$)(p, o, d),
        S = (0, r.jsx)("div", {
            className: er()(_, { [Y.r9]: x, [Y.wH]: C }),
            "data-dnd-name": f,
            children: (0, r.jsxs)(nb.Ay, {
                className: Y.Ki,
                channel: p,
                guild: t,
                selected: C,
                onContextMenu: I,
                forceInteractable: !0,
                resolvedUnreadSetting: ny.e.ONLY_MENTIONS,
                children: [
                    (0, r.jsx)(nN.gQ, { channel: p, tabIndex: m }),
                    (0, r.jsx)(nN.Jd, { channel: p, disableManageChannels: s, tabIndex: m }),
                ],
            }),
        });
    return (E && (S = g(u(S))), S);
});
var nv = n(34188),
    nT = n(812095),
    nj = n(871123),
    nL = n(733391),
    nU = n(832163),
    nR = n(831024),
    nD = n(44724),
    nM = n(849134),
    nO = n(770178),
    nP = n(307076);
let nw = 50;
function nV(e) {
    let { children: t, ref: n } = e,
        [i, l] = a.useState(-1),
        s = a.useCallback((e) => {
            l(e.contentRect.width);
        }, []),
        o = (0, nO.w)(s, [], { fireOnMount: !0 }),
        [{ shineSpring: d }, c] = (0, eB.z)(() => ({
            from: { shineSpring: 0 },
            config: { clamp: !0, mass: 1, tension: 170, friction: 38 },
        })),
        u = a.useCallback(
            (e, t) => {
                c({ shineSpring: 1, delay: t, reset: !0, loop: { reset: !0, delay: 1600 } });
            },
            [c],
        ),
        h = a.useCallback(() => {
            c({ shineSpring: 0, immediate: !0, loop: !1 });
        }, [c]),
        g = a.useMemo(
            () =>
                t(
                    (0, r.jsx)(eH.animated.div, {
                        className: nP.q,
                        style: {
                            transform: d.to(
                                (e) => `translateX(calc(${e * i}px + ${340 * e}px)) translateY(-50%) rotate(45deg)`,
                            ),
                        },
                    }),
                ),
            [t, i, d],
        );
    return (
        a.useImperativeHandle(n, () => ({ onMouseEnter: u, onMouseLeave: h }), [u, h]),
        (0, r.jsx)("div", {
            className: nP.i,
            onMouseEnter: u,
            onMouseLeave: h,
            onFocus: u,
            onBlur: h,
            ref: o,
            style: { "--custom-shine-dimensions": "240px", "--custom-shine-rotated-dimensions-delta": `${nw}px` },
            children: g,
        })
    );
}
var nH = n(371794),
    nB = n(240248),
    nk = n(998218),
    nF = n(427797);
let nY = a.memo(function (e) {
    let { guild: t, selected: i } = e,
        l = a.useRef(null),
        s = a.useRef(null),
        o = (0, T.Rv)(),
        d = (0, h.bG)([X.A], () => X.A.hasLayers()),
        c = (0, z.xr)((e) => e.fullScreenLayers.length > 0);
    a.useEffect(() => {
        (0, nL.Kh)(t.id);
    }, [t.id]);
    let u = (0, h.bG)([nU.A], () => nU.A.getAnnouncement(t.id)),
        g = u?.state === "success" ? u.announcement : void 0,
        [m, p] = (0, M.x_)(v.M.GAME_SHOP_NEW_BADGE, t.id, g?.id ?? "", void 0, !0),
        A = m === v.M.GAME_SHOP_NEW_BADGE && null != g,
        C = (0, nj.nY)(t.id),
        f = (0, nR.u)({ surface: "storefront_badge", applicationId: C }),
        E = f?.tooltip,
        I = null;
    (A && (I = k.intl.string(k.t.y2b7CA)), null != f && (I = f.text));
    let [_, x] = (0, M.x_)(v.M.GAME_SHOP_NEW_DROP_POPOVER, t.id, g?.id ?? ""),
        S = _ === v.M.GAME_SHOP_NEW_DROP_POPOVER && null != g;
    a.useEffect(() => {
        i && (A && p(H.i.INDIRECT_ACTION), S && x(H.i.INDIRECT_ACTION));
    }, [p, x, i, A, S]);
    let N = a.useCallback(() => {
            (p(H.i.TAKE_ACTION), x(H.i.TAKE_ACTION));
            let e = (0, nj.mq)(t.id),
                n = nU.A.getStorefrontState(e)?.activePage ?? 0;
            (0, P.pX)(w.BVt.CHANNELS_GAME_SHOP(t.id, n));
        }, [t.id, p, x]),
        b = a.useCallback(() => {
            (0, nD.X)({ guildId: t.id, forceFetch: S });
        }, [t.id, S]),
        y = a.useCallback(() => {
            x(H.i.USER_DISMISS);
        }, [x]),
        G = a.useCallback(
            (e) => {
                null != t &&
                    (0, eF.L3)(e, async () => {
                        let { default: e } = await n.e(899523).then(n.bind(n, 41614));
                        return (n) => (0, r.jsx)(e, { ...n, guild: t });
                    });
            },
            [t],
        ),
        L = a.useCallback(() => {
            l.current?.onMouseEnter(null, 500);
        }, [l]),
        U = a.useMemo(() => {
            if (null == I) return null;
            let e = (0, r.jsx)(R.E, { type: { text: I }, variant: "primary" });
            return null != E ? (0, r.jsx)(j.m, { asContainer: !0, text: E, children: e }) : e;
        }, [I, E]),
        D = a.useCallback(
            (e) =>
                (0, r.jsx)(O.G, {
                    background: (0, r.jsx)("div", { className: nF.D }),
                    innerClassName: nF.Z,
                    ref: s,
                    id: `game-shop-${t.id}`,
                    renderIcon: (e) =>
                        (0, r.jsx)(nv.ShopIcon, {
                            size: "custom",
                            color: "currentColor",
                            width: 20,
                            height: 20,
                            className: e,
                        }),
                    text: (0, r.jsx)(ek.E, {
                        variant: "body-md/medium",
                        className: nd.UU,
                        children: k.intl.string(k.t.vyaWs7),
                    }),
                    selected: i,
                    onMouseDown: b,
                    onClick: N,
                    onContextMenu: G,
                    trailing: (0, r.jsxs)(r.Fragment, { children: [U, e] }),
                }),
            [t.id, i, b, N, G, U],
        ),
        V = a.useMemo(() => {
            if (null == g) return null;
            switch (g.type) {
                case "guild-application-announcement": {
                    let e =
                            null != g.assetId
                                ? nk.A.toURLSafe((0, nH.YE)(g.applicationId, g.assetId, 256, "webp"))
                                : void 0,
                        t =
                            null != g.backgroundImageAssetId
                                ? nk.A.toURLSafe((0, nH.YE)(g.applicationId, g.backgroundImageAssetId, 256, "webp"))
                                : void 0;
                    if (null == e) return null;
                    return {
                        graphicSource: { type: "sku", imageUrl: e, backgroundImageUrl: t },
                        title: k.intl.string(k.t["7PvvS9"]),
                        body: k.intl.formatToPlainString(k.t["9J4h1a"], { applicationName: g.applicationName }),
                    };
                }
                case "guild-discord-announcement": {
                    let { videoAssetFullyQualifiedURL: e, assetFullyQualifiedURL: t } = g;
                    if ((0, nB.uJ)(e) && (0, nB.uJ)(t)) return null;
                    return {
                        graphicSource: (0, nB.uJ)(e) ? { type: "asset", src: t } : { type: "video", src: e },
                        title: g.popoverTitle,
                        body: (0, nT.M)(g.popoverBody),
                        actionLabel: g.popoverCta,
                    };
                }
                default:
                    return null;
            }
        }, [g]),
        B = a.useCallback(
            () =>
                S && null != V
                    ? (0, r.jsx)(nM.A, {
                          onActionClick: N,
                          onActionMouseDown: b,
                          onRender: L,
                          onRequestClose: y,
                          targetElementRef: s,
                          ...V,
                      })
                    : null,
            [S, V, N, b, L, y],
        );
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nV, { ref: l, children: D }), !o && !d && !c && B()] });
});
var nW = n(164636),
    nz = n(740426),
    nK = n(826673),
    nX = n(591552),
    nq = n(202776),
    nJ = n(454058),
    n$ = n(217366);
function nZ(e) {
    let { guild: t, selected: i } = e,
        l = (0, nq.A)(t),
        s = (0, nK.HX)(v.M.CHANNEL_BROWSER_NEW_BADGE_NUX),
        o = (0, nW.yK)([nJ.A], () =>
            Array.from(nJ.A.getNewChannelIds(t.id)).filter((e) => nJ.A.shouldIndicateNewChannel(t.id, e)),
        ),
        d = (0, nW.bG)([n$.Ay], () => n$.Ay.hasUnread(t.id, ny.P.GUILD_ONBOARDING_QUESTION)),
        c = o.length > 2,
        u = (0, nW.bG)([nX.A, n$.Ay], () => {
            let e = nX.A.lastFetchedAt(t.id),
                n = n$.Ay.lastMessageId(t.id, ny.P.GUILD_ONBOARDING_QUESTION);
            if (null == n) return !1;
            let i = e8.default.extractTimestamp(n);
            return null != e && e > i;
        }),
        h = a.useCallback(() => {
            (0, P.pX)(w.BVt.CHANNEL(t.id, l ? V.VV.CUSTOMIZE_COMMUNITY : V.VV.CHANNEL_BROWSER));
        }, [t.id, l]),
        g = a.useCallback(
            (e) => {
                (0, eF.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(113446), n.e(317699), n.e(830412)]).then(
                        n.bind(n, 29812),
                    );
                    return (n) => (0, r.jsx)(e, { ...n, guild: t });
                });
            },
            [t],
        ),
        m = null;
    return (
        (s && !d && !c) || i || u || (m = (0, r.jsx)(R.E, { type: "new", variant: "primary" })),
        (0, r.jsx)(O.G, {
            id: `channels-${t.id}`,
            renderIcon: (e) =>
                (0, r.jsx)(nz.ChannelListMagnifyingGlassIcon, { size: "md", color: "currentColor", className: e }),
            text: l ? k.intl.string(k.t.h9mGOP) : k.intl.string(k.t.et6wav),
            selected: i,
            onClick: h,
            onContextMenu: g,
            trailing: m,
        })
    );
}
var nQ = n(855473);
function n0(e) {
    let { guild: t, selected: n } = e;
    return (0, r.jsx)(O.G, {
        id: `home-tab-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(nQ.SignPostIcon, { size: "md", color: "currentColor", className: e }),
        text: k.intl.string(k.t.VbpLyU),
        selected: n,
        onClick: function () {
            (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.GUILD_HOME));
        },
    });
}
var n1 = n(534514),
    n3 = n(5373),
    n2 = n(701785),
    n6 = n(65995),
    n9 = n(195702);
function n7(e, t) {
    return (0, r.jsx)(ek.E, { variant: "body-xs/semibold", color: "text-default", children: e }, t);
}
let n5 = a.memo(function (e) {
    let { guild: t } = e,
        n = (0, h.bG)([n2.h], () => n2.h.getNewMemberActions(t.id), [t.id]),
        i = (0, h.bG)([n6.A], () => n6.A.getCompletedActions(t.id)),
        l = a.useMemo(() => {
            if (null == n || null == i) return 0;
            let e = 0;
            return (
                n.forEach((t) => {
                    null != i[t.channelId] && e++;
                }),
                e
            );
        }, [i, n]),
        s = null == n ? 0 : n.length,
        o = (0, c.rm)(`progress-bar-${t.id}`);
    return 0 === s
        ? null
        : (0, r.jsxs)("li", {
              children: [
                  (0, r.jsxs)(L.D, {
                      ...o,
                      role: "button",
                      focusProps: { offset: { right: 4 } },
                      className: n9.G9,
                      onClick: function () {
                          (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.GUILD_HOME));
                      },
                      children: [
                          (0, r.jsxs)("div", {
                              className: n9.A1,
                              children: [
                                  (0, r.jsx)(n1.D, {
                                      variant: "heading-xs/semibold",
                                      children: k.intl.string(k.t.SnrR3x),
                                  }),
                                  (0, r.jsxs)("div", {
                                      className: n9.Ib,
                                      children: [
                                          (0, r.jsx)(ek.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              className: n9.Cv,
                                              children: k.intl.format(k.t.eqZ1lW, {
                                                  numberHook: n7,
                                                  total: s.toString(),
                                                  completed: l.toString(),
                                              }),
                                          }),
                                          (0, r.jsx)(eq.A, {
                                              className: n9.UE,
                                              width: 16,
                                              height: 16,
                                              direction: eq.A.Directions.RIGHT,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          (0, r.jsx)(n3.i, {
                              className: n9.hr,
                              foregroundGradientColor: [
                                  g.A.unsafe_rawColors.GREEN_300.css,
                                  g.A.unsafe_rawColors.GREEN_230.css,
                              ],
                              percent: (l / s) * 100 + 3,
                              animate: !0,
                          }),
                      ],
                  }),
                  (0, r.jsx)("div", { role: "separator", className: n9.yF }),
              ],
          });
});
var n4 = n(581925);
function n8(e) {
    let { guild: t, selected: n } = e;
    return (0, r.jsx)(O.G, {
        id: `official-messages-page-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(n4.StampIcon, { size: "md", color: "currentColor", className: e }),
        text: k.intl.string(k.t.xHEzFh),
        selected: n,
        onClick: function () {
            (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.GUILD_OFFICIAL_MESSAGES));
        },
    });
}
var ie = n(514179);
function it(e) {
    let { guild: t, selected: i } = e;
    return (0, r.jsx)(O.G, {
        id: `subscriptions-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(ie.A, { className: e }),
        text: k.intl.string(k.t["KzCF/6"]),
        selected: i,
        onClick: function () {
            (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.ROLE_SUBSCRIPTIONS));
        },
        onContextMenu: function (e) {
            null != t &&
                (0, eF.L3)(e, async () => {
                    let { default: e } = await n.e(902097).then(n.bind(n, 238312));
                    return (n) => (0, r.jsx)(e, { ...n, guild: t });
                });
        },
    });
}
var ii = n(506774),
    il = n(149468),
    is = n(289397),
    ir = n(486418),
    ia = n(575926),
    io = n(440293),
    id = n(129230),
    ic = n(634654),
    iu = n(888918);
function ih(e) {
    let { guildId: t, selected: n, handleClick: i } = e,
        l = (0, io.w)(t),
        s = (0, nW.bG)([tT.A], () => tT.A.getGuild(t)),
        a = s?.features.has(w.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE) === !0,
        o = "false" === ii.w.get(ic.bJ, "false"),
        d = (0, nW.bG)([S.Ay], () => S.Ay.useReducedMotion);
    return (0, r.jsx)(O.G, {
        id: `shop-${t}`,
        className: er()(iu.A2, { [iu.wH]: n, [iu.ST]: o }),
        innerClassName: iu.LE,
        renderIcon: (e) => (0, r.jsx)(ia.h, { width: 20, height: 20, className: er()([e, iu.sV]) }),
        text: k.intl.string(k.t.al5EXL),
        selected: n,
        onClick: i,
        trailing: (0, r.jsxs)("div", {
            className: iu.ai,
            children: [
                d
                    ? (0, r.jsx)("div", {
                          className: iu.Ad,
                          children: (0, r.jsx)(R.E, { type: "new", variant: "primary" }),
                      })
                    : (0, r.jsx)("img", {
                          src: (0, is.n)("server_products/storefront/money.gif"),
                          className: iu.TG,
                          alt: "",
                      }),
                n &&
                    (0, r.jsx)(L.D, {
                        className: iu.b,
                        onClick: function (e) {
                            (e.stopPropagation(),
                                (0, nK.Dr)(v.M.SERVER_SHOP_PHANTOM_PREVIEW),
                                id.default.track(w.HAw.GUILD_SHOP_PREVIEW_CLICK, {
                                    ...(0, il.H$)(t),
                                    action_taken: ic.hN.DISMISS_CHANNEL_ROW,
                                }),
                                (l && a) || (0, P.bG)(w.BVt.CHANNEL(t, to.A.getDefaultChannel(t)?.id)));
                        },
                        "aria-label": k.intl.string(k.t.cpT0Cq),
                        children: (0, r.jsx)(tE.CircleXIcon, { size: "xs", color: "currentColor" }),
                    }),
            ],
        }),
    });
}
function ig(e) {
    let { guild: t, selected: i } = e;
    function l() {
        (ii.w.set(ic.bJ, "true"), (0, P.pX)(w.BVt.CHANNEL(t.id, V.VV.GUILD_SHOP)));
    }
    return (0, ir.P)(t)
        ? (0, r.jsx)(ih, { guildId: t.id, selected: i, handleClick: l })
        : (0, r.jsx)(O.G, {
              id: `shop-${t.id}`,
              renderIcon: (e) => (0, r.jsx)(ia.h, { width: 20, height: 20, className: e }),
              text: k.intl.string(k.t.al5EXL),
              selected: i,
              onClick: l,
              onContextMenu: function (e) {
                  null != t &&
                      (0, eF.L3)(e, async () => {
                          let { default: e } = await n.e(852565).then(n.bind(n, 345332));
                          return (n) => (0, r.jsx)(e, { ...n, guild: t });
                      });
              },
          });
}
var im = n(308528),
    ip = n(367513),
    iA = n(807632),
    iC = n(534890),
    iE = n(262763),
    iI = n(499211),
    i_ = n(406704),
    ix = n(747926),
    iS = n(977997),
    iN = n(42826),
    ib = n(37411);
function iy(e) {
    let { thread: t, tabIndex: n } = e,
        i = (0, iA.YG)(t),
        l = (0, iA.IO)(t),
        s = (0, i_._M)(t);
    return i && l && s ? (0, r.jsx)(iG, { thread: t, tabIndex: n }) : null;
}
function iG(e) {
    let { thread: t, tabIndex: n } = e,
        i = (0, h.bG)([iS.A], () => iS.A.isInChannel(t.id), [t.id]),
        { needSubscriptionToAccess: l } = (0, iI.A)(t.id),
        s = a.useCallback(() => {
            iE.A.handleVoiceConnect({ channel: t, connected: i, needSubscriptionToAccess: l, locked: !1 });
        }, [t, i, l]),
        o = a.useCallback(() => {
            ((0, ix.JA)(t, !0, ib.H9.CHANNEL_LIST), (0, iN.A)(t.id) && ip.A.updateChatOpen(t.id, !0));
        }, [t]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(j.m, {
                asContainer: !0,
                text: k.intl.string(k.t["96ANUN"]),
                children: (0, r.jsx)(L.D, {
                    className: Y.Xs,
                    onClick: s,
                    tabIndex: n,
                    "aria-label": k.intl.string(k.t["96ANUN"]),
                    children: (0, r.jsx)(tI.VoiceNormalIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                }),
            }),
            (0, r.jsx)(j.m, {
                asContainer: !0,
                text: k.intl.string(k.t.ZXxLQg),
                children: (0, r.jsx)(L.D, {
                    className: Y.Xs,
                    onClick: o,
                    tabIndex: n,
                    "aria-label": k.intl.string(k.t.ZXxLQg),
                    children: (0, r.jsx)(iC.ChatIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                }),
            }),
        ],
    });
}
var iv = n(753502),
    iT = n(152007),
    ij = n(892896),
    iL = n(553361),
    iU = n(775946),
    iR = n(178685);
function iD(e) {
    let { thread: t, countInVoice: n, hasVideo: i, mentionCount: l, isMentionLowImportance: s } = e,
        a = n > 0 && t.userLimit > 0,
        o = (0, ij.A)(l);
    return a || o
        ? (0, r.jsxs)("div", {
              className: Y.yW,
              children: [
                  a ? (0, r.jsx)(iL.A, { userCount: n, video: i, channel: t }) : null,
                  o ? (0, r.jsx)(iU.A, { channelId: t.id, mentionsCount: l, isMentionLowImportance: s }) : null,
              ],
          })
        : null;
}
let iM = a.memo(function (e) {
        let { thread: t, isSelectedChannel: i, isSelectedVoice: l, isLast: s, withGuildIcon: o } = e,
            d = (0, h.bG)([e7.Ay], () => e7.Ay.getVoiceStatesForChannel(t), [t]),
            u = (0, h.bG)([iS.A], () => iS.A.hasVideo(t.id)),
            g = (0, tx.Ay)(t),
            {
                unread: m,
                mentionCount: p,
                isMentionLowImportance: A,
            } = (0, h.cf)([n$.Ay], () => ({
                unread: n$.Ay.hasUnread(t.id),
                mentionCount: n$.Ay.getMentionCount(t.id),
                isMentionLowImportance: n$.Ay.getIsMentionLowImportance(t.id),
            })),
            C = (0, h.bG)([iT.A], () => iT.A.isMuted(t.id)),
            f = (0, iA.YG)(t),
            E = a.useCallback(
                (e) => {
                    ((0, ix.JA)(t, !e.shiftKey, ib.H9.CHANNEL_LIST),
                        f && 0 === e.button && !e.shiftKey && (0, iN.A)(t.id) && ip.A.updateChatOpen(t.id, !0));
                },
                [t, f],
            ),
            I = a.useCallback(() => {
                im.default.preload(t.guild_id, t.id);
            }, [t.guild_id, t.id]),
            _ = a.useCallback(
                (e) => {
                    (0, iv.Ay)(e, t);
                },
                [t],
            ),
            x = a.useCallback(
                (e) => {
                    let i = e9.A.getChannel(t.id);
                    null != i &&
                        (0, eF.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(926132),
                                n.e(393336),
                                n.e(391763),
                                n.e(491001),
                                n.e(603998),
                                n.e(947502),
                                n.e(691671),
                                n.e(343266),
                                n.e(965789),
                                n.e(319390),
                                n.e(412255),
                                n.e(63340),
                                n.e(896804),
                                n.e(697367),
                                n.e(536478),
                                n.e(231140),
                                n.e(771150),
                                n.e(703869),
                                n.e(426760),
                                n.e(420105),
                            ]).then(n.bind(n, 949488));
                            return (t) => (0, r.jsx)(e, { ...t, channel: i });
                        });
                },
                [t.id],
            ),
            S = null == d ? 0 : d.length,
            { role: N, ...b } = (0, c.rm)(t.id),
            y = a.useRef(null),
            G =
                p > 0
                    ? k.intl.formatToPlainString(k.t["ZL7+I6"], { channelName: g, mentionCount: p })
                    : m
                      ? k.intl.formatToPlainString(k.t.YlVvmc, { channelName: g })
                      : k.intl.formatToPlainString(k.t["0nZpiF"], { channelName: g });
        return (0, r.jsxs)("li", {
            role: N,
            className: er()(Y.fx, { [Y.wH]: i }),
            children: [
                (0, r.jsx)(na.bl, { isLast: s, withGuildIcon: o }),
                (0, r.jsx)(tC.vN, {
                    focusTarget: y,
                    ringTarget: y,
                    offset: { top: 2, bottom: 2, right: 4 },
                    children: (0, r.jsxs)("div", {
                        className: er()(Y.Ki, nd.iE, nd.ZS, {
                            [nd.J1]: i,
                            [nd.F4]: !i && C,
                            [nd.V2]: !C && !i && m,
                            [nd.lY]: o,
                        }),
                        onMouseDown: I,
                        onContextMenu: x,
                        children: [
                            !m || C || i ? null : (0, r.jsx)("div", { className: er()(nd.gy, nd.WS) }),
                            (0, r.jsx)(L.D, {
                                ...b,
                                innerRef: y,
                                className: nd.nf,
                                onClick: E,
                                onClickCapture: _,
                                onMouseDown: iv.qQ,
                                onAuxClick: _,
                                "aria-label": G,
                                focusProps: { enabled: !1 },
                                children: (0, r.jsxs)("div", {
                                    className: er()(nd.Y5, nd.__invalid_threadMainContent),
                                    children: [
                                        (0, r.jsx)(ek.E, {
                                            variant: "body-sm/medium",
                                            color: "none",
                                            className: nd.UU,
                                            children: (0, r.jsx)(tm.A, { "aria-hidden": !0, children: g }),
                                        }),
                                        (0, r.jsxs)("div", {
                                            className: nd.Y_,
                                            onClick: nb.dG,
                                            onKeyDown: nb.dG,
                                            children: [
                                                (0, r.jsx)(iD, {
                                                    thread: t,
                                                    countInVoice: S,
                                                    hasVideo: u,
                                                    mentionCount: p,
                                                    isMentionLowImportance: A,
                                                }),
                                                (0, r.jsx)(iy, { thread: t, tabIndex: b.tabIndex }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                (0, r.jsx)(iR.A, {
                    channel: t,
                    collapsed: !l && 1 !== d.length,
                    collapsedMax: 6,
                    voiceStates: d,
                    isThread: !0,
                }),
            ],
        });
    }),
    iO = a.memo(function (e) {
        let { channel: t, selectedChannel: n, selectedVoiceChannelId: i, sortedThreadIds: l, withGuildIcon: s } = e,
            a = (0, tx.Ay)(t),
            o = (0, h.yK)([e9.A], () => l.map((e) => e9.A.getChannel(e)).filter(e5.Vq), [l]),
            d = (0, h.bG)([e7.Ay], () => {
                let e = o[o.length - 1];
                if (null == e) return 0;
                let t = e7.Ay.getVoiceStates(e.guild_id)[e.id];
                return null == t || 0 === t.length ? 0 : i !== e.id ? 40 : 32 * t.length + 8;
            });
        return (0, r.jsx)("li", {
            className: nu.k,
            children: (0, r.jsxs)("ul", {
                role: "group",
                "aria-label": k.intl.formatToPlainString(k.t.EiyIi6, { channelName: a }),
                children: [
                    (0, r.jsx)(na.qG, { withGuildIcon: s, lastRowExtraHeight: d }),
                    o.map((e, t) =>
                        (0, r.jsx)(
                            iM,
                            {
                                thread: e,
                                isSelectedChannel: n?.id === e.id,
                                isSelectedVoice: i === e.id,
                                isLast: t === o.length - 1,
                                withGuildIcon: s,
                            },
                            e.id,
                        ),
                    ),
                ],
            }),
        });
    });
var iP = n(954040),
    iw = n(296216),
    iV = n(963027),
    iH = n(202384),
    iB = n(51758),
    ik = n(139033),
    iF = n(305866),
    iY = n(123292),
    iW = n(830215),
    iz = n(315982),
    iK = n(480900),
    iX = n(557722),
    iq = n(834942),
    iJ = n(287809),
    i$ = n(53516),
    iZ = n(648580),
    iQ = (((l = {})[(l.VOICE = 0)] = "VOICE"), l);
let i0 = function (e) {
    let { type: t, guildId: i, closePopout: l } = e,
        s = (0, G.GV)(),
        a = (0, h.bG)([iq.A], () => iq.A.getCheck(i), [i]),
        {
            notClaimed: o,
            notEmailVerified: d,
            notPhoneVerified: c,
            missingVerificationRole: u,
            verificationRole: g,
        } = a,
        {
            header: m,
            body: p,
            buttonText: A,
        } = (function (e, t) {
            if (0 !== e) return { header: null, body: null, buttonText: null };
            {
                let e = k.intl.string(k.t["6zY8BI"]),
                    {
                        notClaimed: n,
                        notPhoneVerified: i,
                        notEmailVerified: l,
                        newMember: s,
                        newAccount: r,
                        missingVerificationRole: a,
                        verificationRole: o,
                    } = t;
                return n
                    ? { header: e, body: k.intl.string(k.t.IRxUlG), buttonText: k.intl.string(k.t.fiNVin) }
                    : i
                      ? { header: e, body: k.intl.string(k.t.vW8iUF), buttonText: k.intl.string(k.t["50gfOv"]) }
                      : l
                        ? { header: e, body: k.intl.string(k.t.vdSOpz), buttonText: k.intl.string(k.t.lm1UKt) }
                        : s
                          ? {
                                header: e,
                                body: k.intl.formatToPlainString(k.t.v1ktYb, { min: w.$8o.MEMBER_AGE }),
                                buttonText: k.intl.string(k.t.BddRzS),
                            }
                          : r
                            ? {
                                  header: e,
                                  body: k.intl.formatToPlainString(k.t.sncw41, { min: w.$8o.ACCOUNT_AGE }),
                                  buttonText: k.intl.string(k.t.BddRzS),
                              }
                            : a && null != o && null === o.tags.guild_connections
                              ? {
                                    header: e,
                                    body: k.intl.format(k.t.MZbCuG, { roleName: `@${o.name}` }),
                                    buttonText: k.intl.string(k.t["6Ge2LG"]),
                                }
                              : { header: e, body: null, buttonText: null };
            }
        })(t, a);
    return null == m || null == p
        ? null
        : (0, r.jsxs)(iF.l, {
              className: iZ.kL,
              "aria-labelledby": s,
              children: [
                  (0, r.jsx)("img", { alt: "", className: iZ.Sl, src: n(303528) }),
                  (0, r.jsxs)("div", {
                      className: iZ.Qs,
                      children: [
                          (0, r.jsx)(n1.D, { variant: "heading-sm/semibold", id: s, children: m }),
                          (0, r.jsx)(ek.E, { color: "text-default", variant: "body-sm/normal", children: p }),
                          (0, r.jsxs)("div", {
                              className: iZ.UD,
                              children: [
                                  null != A
                                      ? (0, r.jsx)("div", {
                                            "data-button-hoisted-classname-wrapper": !0,
                                            className: iZ.FS,
                                            children: (0, r.jsx)(tp.$, {
                                                variant: "primary",
                                                text: A,
                                                onClick: function () {
                                                    (o
                                                        ? iz.R()
                                                        : c
                                                          ? (0, T.mM)(
                                                                async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(619213),
                                                                        n.e(766806),
                                                                        n.e(14775),
                                                                        n.e(989545),
                                                                        n.e(991531),
                                                                        n.e(757786),
                                                                        n.e(84704),
                                                                        n.e(286197),
                                                                    ]).then(n.bind(n, 615715));
                                                                    return (t) =>
                                                                        (0, r.jsx)(e, {
                                                                            reason: iX.d.GUILD_PHONE_REQUIRED,
                                                                            ...t,
                                                                        });
                                                                },
                                                                { modalKey: i$.V },
                                                            )
                                                          : d
                                                            ? (iW.A.verifyResend(),
                                                              (0, ik.A)({
                                                                  title: k.intl.string(k.t.LykQYk),
                                                                  subtitle: k.intl.format(k.t.azKEPy, {
                                                                      email: iJ.default.getCurrentUser()?.email,
                                                                  }),
                                                              }))
                                                            : u && null != g && (0, iK.b)(g, i),
                                                        l());
                                                },
                                            }),
                                        })
                                      : null,
                                  o || c || d
                                      ? (0, r.jsx)(iY.Q, {
                                            onClick: l,
                                            text: k.intl.string(k.t.oEAioF),
                                            variant: "secondary",
                                        })
                                      : null,
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var i1 = n(824865),
    i3 = n(378570),
    i2 = n(129095),
    i6 = n(113783),
    i9 = n(446600),
    i7 = n(96566),
    i5 = n(46653),
    i4 = n(312006),
    i8 = n(505543),
    le = n(994500),
    lt = n(875303),
    ln = n(714619);
class li extends nN.Ay {
    channelItemRef = a.createRef();
    state = { shouldShowGuildVerificationPopout: !1 };
    closeGuildVerificationPopout = () => {
        this.setState({ shouldShowGuildVerificationPopout: !1 });
    };
    getVoiceStatesCount() {
        let { voiceStates: e } = this.props;
        return e?.length ?? 0;
    }
    isFull() {
        let { channel: e } = this.props;
        return (0, tq.Pd)(e, iS.A, tT.A);
    }
    getModeClass() {
        let { position: e, sortingPosition: t, isUserOver: n } = this.props;
        if (n) return Y.ZS;
        if (null != t)
            if (e > t) return Y.mU;
            else return Y.TR;
        return Y.fx;
    }
    handleClick = () => {
        let {
                channel: e,
                locked: t,
                connected: n,
                unverifiedAccount: i,
                isSuggestedSection: l,
                openChatOnClick: s,
            } = this.props,
            r = e.getGuildId();
        (null != r && (0, iB.V)(r) && (0, iH.Ze)(r),
            i && this.setState({ shouldShowGuildVerificationPopout: !0 }),
            t ||
                n ||
                e.isRoleSubscriptionTemplatePreviewChannel() ||
                (s ? ip.A.updateChatOpen(e.id, !0) : (0, i2.av)(e)),
            __OVERLAY__ || (0, i3.iN)(e.id, l ? { source: i1.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0));
    };
    handleClickChat = () => {
        let { channel: e, locked: t, isSuggestedSection: n } = this.props;
        __OVERLAY__ || t || (0, i3.iN)(e.id, n ? { source: i1.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0);
    };
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            i = tT.A.getGuild(t.getGuildId());
        null != i &&
            (0, eF.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(869316),
                    n.e(893190),
                    n.e(146652),
                    n.e(391763),
                    n.e(491001),
                    n.e(676156),
                    n.e(603998),
                    n.e(947502),
                    n.e(343266),
                    n.e(550033),
                    n.e(965789),
                    n.e(319390),
                    n.e(412255),
                    n.e(63340),
                    n.e(309004),
                    n.e(150773),
                    n.e(430997),
                    n.e(379995),
                    n.e(544058),
                    n.e(591377),
                    n.e(35723),
                    n.e(566378),
                    n.e(256372),
                    n.e(29542),
                    n.e(316494),
                    n.e(473217),
                    n.e(419690),
                    n.e(300619),
                    n.e(465694),
                    n.e(13107),
                    n.e(248804),
                    n.e(788881),
                    n.e(808540),
                    n.e(318663),
                    n.e(599990),
                    n.e(293340),
                ]).then(n.bind(n, 428631));
                return (n) => (0, r.jsx)(e, { ...n, channel: t, guild: i });
            });
    };
    renderVoiceUsers() {
        let { channel: e, collapsed: t, tabIndex: n, speakerVoiceStates: i, numAudience: l } = this.props;
        return (0, r.jsx)(iR.A, { channel: e, voiceStates: i, collapsed: t, tabIndex: n, numAudience: l });
    }
    renderPopout = () => {
        let { channel: e } = this.props,
            { shouldShowGuildVerificationPopout: t } = this.state;
        if (t)
            return (0, r.jsx)(i0, {
                type: iQ.VOICE,
                guildId: e.guild_id,
                closePopout: this.closeGuildVerificationPopout,
            });
        throw Error("VoiceChannel.renderPopout: There must always be something to render");
    };
    renderOpenChatButton = () => {
        let { channel: e, locked: t, forceShowButtons: n } = this.props;
        if (!t)
            return (0, r.jsx)(j.m, {
                asContainer: !0,
                text: k.intl.string(k.t.ZXxLQg),
                children: (0, r.jsx)(L.D, {
                    className: er()(Y.Xs, n ? Y.Tf : null),
                    onClick: () => {
                        (ip.A.updateChatOpen(e.id, !0), this.handleClickChat());
                    },
                    "aria-label": k.intl.string(k.t.ZXxLQg),
                    children: (0, r.jsx)(iC.ChatIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                }),
            });
    };
    renderChannelInfo() {
        let { channelInfo: e } = this.props;
        return null == e ? null : (0, r.jsx)("div", { className: Y.yW, children: e });
    }
    getTooltipText = () => {
        let { connected: e } = this.props;
        return this.isFull() && !e ? k.intl.string(k.t.rZfiNq) : null;
    };
    renderSubtitle = (e) => {
        let { disableTooltips: t } = e,
            n = this.props.stageInstance?.topic;
        return null == n ? null : (0, r.jsx)(tm.A, { shouldShow: !t, children: n });
    };
    render() {
        let {
                channel: e,
                selected: t,
                connected: n,
                locked: i,
                connectChannelDropTarget: l,
                connectChannelDragSource: s,
                connectUserDropTarget: a,
                connectDragPreview: o,
                canReorderChannel: d,
                canMoveMembers: c,
                stageInstance: u,
                isSubscriptionGated: h,
                needSubscriptionToAccess: g,
                unread: m,
                resolvedUnreadSetting: p,
                mentionCount: A,
                isFavoriteSuggestion: C,
            } = this.props,
            { shouldShowGuildVerificationPopout: f } = this.state,
            E = this.getTooltipText(),
            I = (0, r.jsxs)("li", {
                className: er()(this.getModeClass(), { [Y.r9]: this.isDisabled() }),
                "data-dnd-name": (0, tx.m1)(e, iJ.default, le.A),
                children: [
                    (0, r.jsx)(iP.Y, {
                        targetElementRef: this.channelItemRef,
                        position: "right",
                        renderPopout: this.renderPopout,
                        spacing: 17,
                        onRequestClose: this.closeGuildVerificationPopout,
                        shouldShow: f,
                        children: () =>
                            (0, r.jsx)(j.m, {
                                text: E,
                                children: (0, r.jsxs)(nb.Ay, {
                                    ref: this.channelItemRef,
                                    className: Y.Ki,
                                    disableOverflowTooltip: null != E,
                                    iconClassName: er()({ [ln.G]: null != u }),
                                    channel: e,
                                    selected: !C && t,
                                    connected: n,
                                    unread: n ? m : void 0,
                                    resolvedUnreadSetting: p,
                                    mentionCount: A,
                                    locked: i,
                                    onClick: () => {
                                        this.handleClick();
                                    },
                                    onContextMenu: (e) => {
                                        this.handleContextMenu(e);
                                    },
                                    connectDragPreview: o,
                                    subtitle: this.renderSubtitle({ disableTooltips: null != E }),
                                    isFavoriteSuggestion: C,
                                    "aria-label": (0, iV.Ay)({
                                        channel: e,
                                        unread: m,
                                        mentionCount: A,
                                        isSubscriptionGated: h,
                                        needSubscriptionToAccess: g,
                                    }),
                                    children: [
                                        C && this.renderAcceptSuggestionButton(),
                                        C && this.renderRemoveSuggestionButton(),
                                        !C && this.renderOpenChatButton(),
                                        !C && this.renderInviteButton(),
                                        !C && this.renderEditButton(),
                                        !C && this.renderChannelInfo(),
                                    ],
                                }),
                            }),
                    }),
                    this.renderVoiceUsers(),
                ],
            });
        return (c && (I = a(I)), d && (I = l(s(I))), I);
    }
}
let ll = (0, x.a)((0, iw.F)(li));
function ls(e) {
    var t;
    let n,
        i,
        { guild: l, channel: s, disableSorting: a, isFavoriteCategory: o, collapsed: d, voiceStates: c } = e,
        u = (0, h.cf)([n$.Ay], () => ({ unread: n$.Ay.hasUnread(s.id), mentionCount: n$.Ay.getMentionCount(s.id) })),
        g = (0, h.bG)([tj.Ay], () => tj.Ay.resolveUnreadSetting(s)),
        m = (0, h.cf)([e9.A, iq.A, en.A], () => {
            let e = e9.A.getChannel(s.parent_id),
                t = iq.A.getCheck(s.guild_id);
            return {
                canManageChannel: null != l && en.A.can(w.xBc.MANAGE_CHANNELS, s),
                canReorderChannel:
                    !0 !== a &&
                    ((0, e6.ai)(l.id) ||
                        (null != e ? en.A.can(w.xBc.MANAGE_CHANNELS, e) : en.A.can(w.xBc.MANAGE_CHANNELS, l))),
                canMoveMembers: en.A.can(w.xBc.MOVE_MEMBERS, s),
                locked: !en.A.can(w.xBc.CONNECT, s),
                bypassLimit: en.A.can(w.xBc.MOVE_MEMBERS, s),
                unverifiedAccount: !t.canChat,
            };
        }),
        p = (0, h.bG)([tv.A], () => tv.A.isCollapsed(s.parent_id)),
        A =
            ((t = s.id),
            (n = (0, i8.A)(t)),
            (i = (function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return (0, h.cf)(
                    [i4.Ay, i5.default],
                    () => {
                        let n = i5.default.getId();
                        return i4.Ay.getPermissionsForUser(n, e, t);
                    },
                    [e, t],
                );
            })(t, !0).moderator),
            !n && i ? 1 : 0),
        C = (0, h.bG)([i9.A], () => i9.A.getStageInstanceByChannel(s.id), [s.id]),
        f = (0, i6.zy)(s.id, tt.ip.AUDIENCE),
        { isSubscriptionGated: E, needSubscriptionToAccess: I } = (0, iI.A)(s.id),
        _ = (0, h.bG)([tj.Ay], () => tj.Ay.isFavorite(l.id, s.id)),
        x = (0, i7.xn)(s.id),
        S = (0, lt.A)({
            channel: s,
            isChannelSelected: !1,
            isChannelCollapsed: d,
            voiceStates: c,
            isSubscriptionGated: E,
            needSubscriptionToAccess: I,
            enableConnectedUserLimit: x || (s.userLimit > 0 && s.userLimit < 1e4),
        }),
        N = e.connected && null == S,
        b = l.features.has(w.GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
    return (0, r.jsx)(ll, {
        categoryCollapsed: p,
        connectAction: A,
        numAudience: f,
        stageInstance: C,
        isSubscriptionGated: E,
        needSubscriptionToAccess: I,
        ...u,
        ...m,
        ...e,
        isFavoriteSuggestion: o && !_,
        forceShowButtons: N,
        openChatOnClick: b,
        channelInfo: S,
        resolvedUnreadSetting: g,
    });
}
function lr(e, t) {
    let n = t.getGuildId();
    if (null == n) throw Error("TextChannel, preloadChannel: Channel does not have a guildId");
    im.default.preload(n, t.id);
}
class la extends nN.Ay {
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            i = tT.A.getGuild(t.getGuildId());
        null != i &&
            (0, eF.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(603998),
                    n.e(412255),
                    n.e(63340),
                    n.e(309004),
                    n.e(430997),
                    n.e(379995),
                    n.e(544058),
                    n.e(715669),
                ]).then(n.bind(n, 313140));
                return (n) => (0, r.jsx)(e, { ...n, channel: t, guild: i });
            });
    };
    handleClick = (e) => {
        let t = e.getGuildId();
        if (null == t) throw Error("TextChannel, transitionTo: Channel does not have a guildId");
        (0, P.pX)(w.BVt.CHANNEL(t, e.id), {
            state: {
                analyticsSource: { page: w.liQ.GUILD_CHANNEL, section: w.JJy.CHANNEL_LIST, object: w.ZSU.CHANNEL },
            },
        });
    };
    render() {
        let {
                channel: e,
                selected: t,
                connectChannelDropTarget: n,
                connectChannelDragSource: i,
                connectDragPreview: l,
                canReorderChannel: s,
            } = this.props,
            a = (0, r.jsx)("li", {
                className: er()(this.getClassName(), { [Y.r9]: this.isDisabled() }),
                "data-dnd-name": (0, tx.m1)(e, iJ.default, le.A),
                children: (0, r.jsxs)(nb.Ay, {
                    className: Y.Ki,
                    channel: e,
                    selected: t,
                    onClick: this.handleClick,
                    onMouseDown: lr,
                    onContextMenu: this.handleContextMenu,
                    connectDragPreview: s ? l : null,
                    "aria-label": (0, iV.Ay)({ channel: e }),
                    resolvedUnreadSetting: ny.e.ONLY_MENTIONS,
                    children: [this.renderInviteButton(), this.renderEditButton()],
                }),
            });
        return s ? n(i(a)) : a;
    }
}
let lo = (0, x.a)(la),
    ld = a.memo(function (e) {
        let { channel: t, guild: n, disableSorting: i } = e,
            l = (0, h.cf)([e9.A, en.A], () => {
                let e = e9.A.getChannel(t.parent_id);
                return {
                    canManageChannel: en.A.can(w.xBc.MANAGE_CHANNELS, t),
                    canReorderChannel:
                        !0 !== i && null != e ? en.A.can(w.xBc.MANAGE_CHANNELS, e) : en.A.can(w.xBc.MANAGE_CHANNELS, n),
                };
            });
        return (0, r.jsx)(lo, { ...l, ...e });
    });
var lc = n(986471),
    lu = n(778712),
    lh = n(900797),
    lg = n(941329),
    lm = n(636585),
    lp = n(531685),
    lA =
        (((s = {}).HIDDEN = "hidden"),
        (s.UNREAD = "unread"),
        (s.MENTIONS = "mentions"),
        (s.VOICE_CHANNELS = "voice-channels"),
        s);
let lC = { mode: "hidden", mentionCount: 0, targetChannelId: null },
    lf = { topBar: lC, bottomBar: lC },
    lE = {},
    lI = {};
function l_(e) {
    let t = e9.A.getChannel(e);
    return (
        !(null == t || null == t.getGuildId() || t.isGuildVocal()) &&
        !(t.isThread() ? iT.A.isMuted(t.id) : tj.Ay.isChannelMuted(t.getGuildId(), t.id)) &&
        (0, e3.Y)(t)
    );
}
function lx(e) {
    let t = e9.A.getChannel(e);
    if (null == t) return !1;
    let n = t.getGuildId();
    if (null == n) return !1;
    let i = tj.Ay.isGuildCollapsed(n),
        l = tj.Ay.isChannelMuted(n, t.id);
    return (!i || !l) && n$.Ay.getMentionCount(e) > 0;
}
function lS(e) {
    return (
        !tj.Ay.isChannelMuted(e.guild_id, e.id) &&
        (e.isGuildStageVoice()
            ? te.A.getMutableParticipants(e.id, tt.ip.SPEAKER).length > 0
            : e7.Ay.getVoiceStatesForChannel(e).length > 0)
    );
}
function lN(e) {
    let { guildChannels: t } = tu.A.getGuildWithoutChangingGuildActionRows(e),
        n = t.getChannels(lI[e] ?? []);
    if (null == n || 0 === n.length) return !1;
    let i = null,
        l = null,
        s = null,
        r = null,
        a = !0,
        o = !0,
        c = !1,
        u = t.getCategoryFromSection(t.voiceChannelsSectionNumber),
        h = u?.getShownChannelIds() ?? [],
        [g, m, p] = t.getSlicedChannels(n);
    for (let e = 0; e < m.length; e++) {
        let t = m[e];
        if (
            ((l_(t.id) || d().some(t.threadIds, l_)) && (o = !1),
            (lx(t.id) || d().some(t.threadIds, lx)) && (a = !1),
            h.includes(t.id) && (c = !0),
            !o && !a && c)
        )
            break;
    }
    let A = 0,
        C = !1,
        f = 0,
        E = !1;
    if (o || a)
        for (let e = g.length - 1; e >= 0; e--) {
            let t = g[e];
            ((l_(t.id) || d().some(t.threadIds, l_)) && (null == l && (l = t.id), (C = !0)),
                (lx(t.id) || d().some(t.threadIds, lx)) &&
                    (null == i && (i = t.id),
                    (A += n$.Ay.getMentionCount(t.id)),
                    (A += d().sumBy(t.threadIds, n$.Ay.getMentionCount))));
        }
    if (o || a)
        for (let e = 0; e < p.length; e++) {
            let t = p[e];
            if (!o && !a) break;
            ((l_(t.id) || d().some(t.threadIds, l_)) && (null == r && (r = t.id), (E = !0)),
                (lx(t.id) || d().some(t.threadIds, lx)) &&
                    (null == s && (s = t.id),
                    (f += n$.Ay.getMentionCount(t.id)),
                    (f += d().sumBy(t.threadIds, n$.Ay.getMentionCount))));
        }
    let I = null,
        _ = null,
        x = u?.getChannelRecords() ?? [];
    (a && f > 0
        ? (I = { mode: "mentions", mentionCount: f, targetChannelId: s })
        : !c && d().some(x, lS)
          ? (I = { mode: "voice-channels", mentionCount: 0, targetChannelId: null })
          : o && E && (I = { mode: "unread", mentionCount: 0, targetChannelId: r }),
        a && A > 0
            ? (_ = { mode: "mentions", mentionCount: A, targetChannelId: i })
            : o && C && (_ = { mode: "unread", mentionCount: 0, targetChannelId: l }));
    let S = null != _ && (null == I || ("mentions" !== I.mode && "mentions" === _.mode)),
        N = null != I && ("mentions" === I.mode || !S);
    return ((lE[e] = { topBar: S ? (_ ?? lC) : lC, bottomBar: N ? (I ?? lC) : lC }), !0);
}
let lb = d().throttle(lN, 200);
function ly(e) {
    let { guildId: t } = e,
        n = tT.A.getGuild(t);
    return null != n && !!n.features.has(w.GuildFeatures.COMMUNITY) && lb(t);
}
function lG(e) {
    let { id: t } = e,
        n = e9.A.getChannel(t);
    if (null == n) return !1;
    let i = tT.A.getGuild(n.guild_id);
    return null != i && !!i.features.has(w.GuildFeatures.COMMUNITY) && lb(n.guild_id);
}
function lv(e) {
    let { channel: t } = e,
        n = e9.A.getChannel(t.id);
    if (null == n) return !1;
    let i = tT.A.getGuild(t.guild_id);
    return null != i && !!i.features.has(w.GuildFeatures.COMMUNITY) && lb(n.guild_id);
}
function lT(e) {
    let { channelId: t } = e,
        n = e9.A.getChannel(t);
    if (null == n) return !1;
    let i = tT.A.getGuild(n.guild_id);
    return (
        null != i && !!i.features.has(w.GuildFeatures.COMMUNITY) && td.A.getGuildId() === n.guild_id && lb(n.guild_id)
    );
}
function lj(e) {
    let { guildId: t } = e;
    return null != t && lb(t);
}
class lL extends h.Ay.Store {
    static displayName = "ChannelListUnreadsStore";
    initialize() {
        this.waitFor(tu.A, e9.A, tT.A, iT.A, n$.Ay, td.A, e7.Ay, te.A, tj.Ay, iJ.default);
    }
    getUnreadStateForGuildId(e) {
        return lE[e] ?? lf;
    }
}
let lU = new lL(eW.h, {
    UPDATE_CHANNEL_LIST_DIMENSIONS: function (e) {
        let { guildId: t, channelIds: n } = e,
            i = tT.A.getGuild(t);
        return (
            null != i &&
            !!i.features.has(w.GuildFeatures.COMMUNITY) &&
            null != n &&
            !d().isEqual(lI[t], n) &&
            ((lI[t] = n), lN(t))
        );
    },
    BULK_ACK: function (e) {
        let { channels: t } = e,
            n = !1;
        return (
            d()(t)
                .map((e) => {
                    let { channelId: t } = e;
                    return e9.A.getChannel(t)?.guild_id;
                })
                .filter(e5.Vq)
                .uniq()
                .forEach((e) => {
                    let t = tT.A.getGuild(e);
                    null != t && t.features.has(w.GuildFeatures.COMMUNITY) && lb(e) && (n = !0);
                }),
            n
        );
    },
    CHANNEL_ACK: lT,
    CHANNEL_DELETE: lv,
    CHANNEL_LOCAL_ACK: lT,
    MESSAGE_ACK: lT,
    MESSAGE_CREATE: lT,
    MESSAGE_DELETE_BULK: lT,
    MESSAGE_DELETE: lT,
    PASSIVE_UPDATE_V2: function (e) {
        let t = tT.A.getGuild(e.guildId);
        return !!(e.channels.length > 0 && null != t && t.features.has(w.GuildFeatures.COMMUNITY)) && lb(e.guildId);
    },
    RESORT_THREADS: lT,
    THREAD_CREATE: lv,
    THREAD_DELETE: lv,
    THREAD_LIST_SYNC: ly,
    THREAD_MEMBER_UPDATE: lG,
    THREAD_MEMBERS_UPDATE: lG,
    THREAD_UPDATE: lv,
    BULK_CLEAR_RECENTS: ly,
    CATEGORY_COLLAPSE_ALL: ly,
    CATEGORY_EXPAND_ALL: ly,
    CURRENT_USER_UPDATE: function () {
        let e = iJ.default.getCurrentUser()?.nsfwAllowed;
        if (e === i) return !1;
        i = e;
        let t = td.A.getGuildId();
        if (null == t) return !1;
        let n = tT.A.getGuild(t);
        return null != n && !!n.features.has(w.GuildFeatures.COMMUNITY) && lb(t);
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e,
            n = td.A.getGuildId();
        if (null == n || !new Set(t.map((e) => e.guildId)).has(n)) return !1;
        let i = lE[n];
        return null != i && "voice-channels" === i.bottomBar.mode && lb(n);
    },
    USER_GUILD_SETTINGS_CHANNEL_UPDATE: lj,
    USER_GUILD_SETTINGS_CHANNEL_UPDATE_BULK: lj,
    USER_GUILD_SETTINGS_FULL_UPDATE: function (e) {
        let { userGuildSettings: t } = e;
        for (let e of t) null != e.guild_id && lb(e.guild_id);
    },
    USER_GUILD_SETTINGS_GUILD_UPDATE: lj,
    USER_GUILD_SETTINGS_GUILD_AND_CHANNELS_UPDATE: lj,
});
var lR = n(350536);
let lD = { friction: 30, tension: 300 };
function lM(e) {
    let { guildChannels: t, jumpToVoiceChannels: n } = e,
        i = t.getCategoryFromSection(t.voiceChannelsSectionNumber),
        l = (0, h.bG)([e7.Ay], () => e7.Ay.getVoiceStates(t.id), [t.id]),
        s = a.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), n());
            },
            [n],
        ),
        o = i?.getChannelRecords() ?? [],
        d = (0, tq.fK)({ channels: o, selectedChannelId: null, selectedVoiceChannelId: null, voiceStates: l });
    return (0, r.jsxs)(L.D, {
        className: er()(lR.M0, lR.OF),
        onClick: s,
        children: [
            (0, r.jsx)(tI.VoiceNormalIcon, {
                size: "custom",
                className: lR.Gs,
                width: 14,
                height: 14,
                color: "currentColor",
            }),
            (0, r.jsx)(ek.E, {
                variant: "body-xs/semibold",
                className: lR.pM,
                children: k.intl.format(k.t["fDlr+F"], { count: d.length }),
            }),
            (0, r.jsx)(lm.A, {
                guildId: t.id,
                className: lR.J$,
                users: d.slice(0, 4),
                renderMoreUsers: () => null,
                max: 4,
                size: lu._3.SIZE_16,
            }),
        ],
    });
}
function lO(e) {
    let { position: t, guildChannels: n, guildChannelsVersion: i, jumpToVoiceChannels: l, jumpToChannel: s } = e,
        { bottomBar: o, topBar: d } = (0, h.cf)([lU], () => lU.getUnreadStateForGuildId(n.id)),
        c = (0, h.bG)([lp.A], () => lp.A.isFocused()),
        { mode: u, mentionCount: g, targetChannelId: m } = "bottom" === t ? o : d,
        p = (0, lg.A)({ channelId: m }, u === lA.MENTIONS ? g : 0, !1, !0),
        A = u === lA.HIDDEN,
        C = (0, eB.z)(
            {
                to: { transform: A ? ("bottom" === t ? "translateY(180%)" : "translateY(-180%)") : "translateY(0%)" },
                config: lD,
            },
            c ? "respect-motion-settings" : "animate-never",
        ),
        f = a.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), null != m && s(m));
            },
            [s, m],
        );
    return (0, r.jsx)("div", {
        className: er()(lR.kL, { [lR.Mn]: "top" === t, [lR.sQ]: "bottom" === t }),
        children: (0, r.jsx)(eH.animated.div, {
            className: lR.pK,
            style: C,
            "aria-hidden": A,
            children: (function () {
                switch (u) {
                    case lA.HIDDEN:
                        return (0, r.jsx)("div", { className: er()(lR.M0, lR.Te) });
                    case lA.UNREAD:
                        return (0, r.jsxs)(L.D, {
                            className: lR.M0,
                            onClick: f,
                            children: [
                                "bottom" === t
                                    ? (0, r.jsx)(tf.ChevronSmallDownIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: lR.z_,
                                          height: 14,
                                          width: 14,
                                      })
                                    : (0, r.jsx)(lh.ChevronSmallUpIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: lR.z_,
                                          height: 14,
                                          width: 14,
                                      }),
                                (0, r.jsx)(ek.E, {
                                    variant: "body-xs/semibold",
                                    color: "interactive-text-default",
                                    className: lR.pM,
                                    children: k.intl.string(k.t.FCRiT3),
                                }),
                            ],
                        });
                    case lA.MENTIONS:
                        return (0, r.jsx)(L.D, {
                            className: er()(lR.M0, lR.vU),
                            onClick: f,
                            style: p?.style,
                            children: (0, r.jsx)(ek.E, {
                                variant: "body-xs/semibold",
                                color: "badge-primary-text",
                                className: lR.pM,
                                style: p?.textStyle,
                                children: k.intl.format(k.t.EQcLyp, { count: g }),
                            }),
                        });
                    case lA.VOICE_CHANNELS:
                        return (0, r.jsx)(lM, { jumpToVoiceChannels: l, guildChannels: n, guildChannelsVersion: i });
                    default:
                        return;
                }
            })(),
        }),
    });
}
var lP = n(310953),
    lw = n(173860),
    lV = n(111267);
function lH(e) {
    let t = e9.A.getChannel(e);
    return (
        null != t &&
        null != t.getGuildId() &&
        !(t.isThread() ? iT.A.isMuted(t.id) : tj.Ay.isChannelMuted(t.getGuildId(), t.id)) &&
        (0, e3.Y)(t)
    );
}
function lB(e) {
    let t = e9.A.getChannel(e);
    if (null == t) return !1;
    let n = t.getGuildId();
    if (null == n) return !1;
    let i = tj.Ay.isGuildCollapsed(n),
        l = tj.Ay.isChannelMuted(n, t.id);
    return (!i || !l) && n$.Ay.getMentionCount(e) > 0;
}
function lk(e) {
    let { guildId: t, guildChannels: n, guildChannelsVersion: i, ref: l, ...s } = e,
        a = (0, lP.W)(t, n, i, { withVoiceChannels: !1 }, { ignoreRecents: !0 }),
        o = (0, h.bG)([lp.A], () => lp.A.isFocused()),
        { colors: d, onCalculate: c } = (0, lV.A)("channel", s.onCalculate);
    return (0, r.jsx)(lw.A, {
        ref: l,
        ...s,
        isUnread: lH,
        isMentioned: lB,
        items: a,
        animate: o,
        onCalculate: c,
        mentionColor: d?.background,
        mentionTextColor: d?.text,
    });
}
var lF = n(81466),
    lY = n(508654);
function lW(e) {
    let { guild: t, selected: i } = e,
        { hasUnread: l, mentionCount: s } = (0, h.cf)(
            [n$.Ay],
            () => ({
                hasUnread: n$.Ay.hasUnread(t.id, ny.P.GUILD_EVENT),
                mentionCount: n$.Ay.getMentionCount(t.id, ny.P.GUILD_EVENT),
            }),
            [t.id],
        ),
        a = (0, h.bG)([tj.Ay], () => tj.Ay.isMuteScheduledEventsEnabled(t.id)),
        o = (0, lY.Ay)(t.id),
        d = o.length > 0 ? k.intl.formatToPlainString(k.t.IBdqSu, { number: o.length }) : k.intl.string(k.t.tlopTM);
    return (0, r.jsx)(O.G, {
        id: `upcoming-events-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(lF.CalendarIcon, { size: "md", color: "currentColor", className: e }),
        text: d,
        selected: i,
        onClick: async function () {
            await (0, T.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(670870),
                    n.e(684231),
                    n.e(570690),
                    n.e(886631),
                    n.e(896368),
                    n.e(435860),
                    n.e(694303),
                    n.e(147626),
                    n.e(459414),
                    n.e(632756),
                    n.e(256373),
                    n.e(908170),
                    n.e(449347),
                    n.e(853934),
                    n.e(402076),
                    n.e(469647),
                    n.e(798354),
                    n.e(18181),
                    n.e(675506),
                ]).then(n.bind(n, 568036));
                return (n) => (0, r.jsx)(e, { ...n, guildId: t.id });
            });
        },
        onContextMenu: function (e) {
            (0, eF.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(426386), n.e(571090)]).then(n.bind(n, 831721));
                return (n) => (0, r.jsx)(e, { ...n, guildId: t.id });
            });
        },
        showUnread: l && !a,
        trailing: !a && s > 0 ? (0, r.jsx)($.hV, { className: nd.Do, disableColor: !0, count: s }) : null,
    });
}
var lz = n(350835),
    lK = n(845056),
    lX = n(685399),
    lq = n(765379),
    lJ = n(271683),
    l$ = n(725613),
    lZ = n(5932),
    lQ = n(857253),
    l0 = n(22231),
    l1 = n(241326),
    l3 = n(750943),
    l2 = n(743674),
    l6 = n(888697),
    l9 = n(26741),
    l7 = n(493819),
    l5 = n(722884),
    l4 = n(517266),
    l8 = n(176431);
function se(e) {
    let { channel: t, imageUrl: i, animatedUrl: l, bannerHash: s, canModifyHangout: o } = e,
        d = (0, l2.S)(i),
        c = (0, eE.je)(t),
        u = (0, l9.P9)({ guildId: t.guild_id, channelId: t.id, bannerHash: s }),
        h = a.useCallback(() => {
            ((0, l9.J_)({ guildId: t.guild_id, channelId: t.id }), (0, l5.A)({ channel: t }));
        }, [t]),
        g = a.useCallback(() => {
            ((0, l9.nK)({ guildId: t.guild_id, channelId: t.id }), (0, l6.e2)(t.id));
        }, [t.guild_id, t.id]),
        m = a.useCallback(
            (e) => {
                c
                    ? (0, eF.L3)(e, async () => {
                          let { default: e } = await n.e(555558).then(n.bind(n, 316421));
                          return (n) => (0, r.jsx)(e, { ...n, channel: t });
                      })
                    : e.preventDefault();
            },
            [t, c],
        );
    return (0, r.jsxs)("div", {
        ref: u,
        className: l8.rs,
        onContextMenu: m,
        children: [
            (0, r.jsx)("div", {
                className: l8.ZS,
                style: null != d ? { backgroundColor: d } : void 0,
                children: (0, r.jsx)(l7.A, { imageUrl: i, animatedUrl: l, className: l8.Sl }),
            }),
            o
                ? (0, r.jsxs)("div", {
                      className: l8.n_,
                      children: [
                          (0, r.jsx)(j.m, {
                              text: k.intl.string(l4.default.XJ4UpB),
                              children: (0, r.jsx)(L.D, {
                                  className: l8.HF,
                                  onClick: h,
                                  children: (0, r.jsx)(l0.PencilIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                          (0, r.jsx)(j.m, {
                              text: k.intl.string(l4.default.XV4qT6),
                              children: (0, r.jsx)(L.D, {
                                  className: l8.HF,
                                  onClick: g,
                                  children: (0, r.jsx)(l1.TrashIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function st(e) {
    let { channel: t } = e,
        n = (0, l9.dX)({ guildId: t.guild_id, channelId: t.id }),
        i = a.useCallback(() => {
            ((0, l9.J_)({ guildId: t.guild_id, channelId: t.id }), (0, l5.A)({ channel: t }));
        }, [t]);
    return (0, r.jsx)("div", {
        ref: n,
        className: l8._o,
        children: (0, r.jsxs)(L.D, {
            className: l8.hH,
            onClick: i,
            children: [
                (0, r.jsx)(l3.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                (0, r.jsx)(ek.E, {
                    variant: "body-sm/medium",
                    color: "currentColor",
                    children: k.intl.string(l4.default.NGcIOF),
                }),
            ],
        }),
    });
}
function sn(e) {
    let { channel: t, isConnected: n } = e,
        { enableHangoutWindow: i } = (0, ef.Dm)({ guildId: t.guild_id, location: "HangoutWindow" }),
        l = (0, eE.W6)(t),
        s = n && l,
        o = t.voiceHangout,
        d = o?.banner_hash,
        c = a.useMemo(() => {
            if (null == d || null == t.guild_id) return null;
            let e = (0, eE.Sq)({ guildId: t.guild_id, bannerHash: d });
            return null == e ? null : { bannerHash: d, ...e };
        }, [t.guild_id, d]);
    return i
        ? null != c
            ? (0, r.jsx)(se, {
                  channel: t,
                  imageUrl: c.imageUrl,
                  animatedUrl: c.animatedUrl,
                  bannerHash: c.bannerHash,
                  canModifyHangout: s,
              })
            : s
              ? (0, r.jsx)(st, { channel: t })
              : null
        : null;
}
var si = n(290863),
    sl = n(894768),
    ss = n(532622),
    sr = n(882840),
    sa = n(208971),
    so = n(46054),
    sd = n(569381),
    sc = n(165648);
function su(e) {
    let { channel: t, connected: n, hovered: i, subtitle: l, disableTooltips: s = !1, onClick: o } = e,
        d = (0, sa.G)((0, sr.l)(t)),
        { enableHangoutWindow: c } = (0, ef.Dm)({ guildId: t.guild_id, location: "VoiceChannelStatus" }),
        u = c && (0, eE.lr)(t),
        h = null != d && d.length > 0,
        g = (0, ss.Ay)(t, !0),
        m = null != l && l.length > 0;
    if (
        (a.useEffect(() => {
            h && id.default.track(w.HAw.VOICE_CHANNEL_TOPIC_VIEWED, { channel_id: t.id, guild_id: t.guild_id });
        }, [h, t.id, t.guild_id]),
        null == t.guild_id)
    )
        return null;
    let p = er()(sd.Ui, n && g ? sd.BI : null);
    return h
        ? (0, r.jsx)(L.D, {
              className: p,
              onClick: g ? o : void 0,
              children: (0, r.jsx)(ek.E, {
                  variant: "body-xs/medium",
                  className: er()(sd.qS, sc.PT),
                  children: (0, r.jsx)(tm.A, {
                      shouldShow: !s,
                      children: so.A.parseVoiceChannelStatus(d, !0, { channelId: t.id }),
                  }),
              }),
          })
        : n && g && !u && (!m || i)
          ? (0, r.jsxs)(L.D, {
                className: p,
                onClick: o,
                children: [
                    (0, r.jsx)(ek.E, {
                        variant: "body-xs/medium",
                        className: sd.qS,
                        children: k.intl.string(k.t.Mgpxiw),
                    }),
                    (0, r.jsx)(l0.PencilIcon, { color: "currentColor", className: sd.rD, size: "xxs" }),
                ],
            })
          : m
            ? (0, r.jsx)(tm.A, { shouldShow: !s, children: l })
            : null;
}
class sh extends nN.Ay {
    state = { shouldShowGuildVerificationPopout: !1, hovered: !1 };
    ref = a.createRef();
    channelItemRef = a.createRef();
    closeGuildVerificationPopout = () => {
        this.setState({ shouldShowGuildVerificationPopout: !1 });
    };
    handleVoiceConnect = () => {
        let {
            locked: e,
            connected: t,
            channel: n,
            unverifiedAccount: i,
            needSubscriptionToAccess: l,
            mentionCount: s,
            isSuggestedSection: r,
        } = this.props;
        i && this.setState({ shouldShowGuildVerificationPopout: !0 });
        let a = s > 0;
        (a && ip.A.updateChatOpen(n.id, !0),
            iE.A.handleVoiceConnect({
                channel: n,
                connected: t,
                needSubscriptionToAccess: l,
                routeDirectlyToChannel: a,
                locked: e,
                transitionExtras: r ? { source: i1.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0,
            }));
    };
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            i = tT.A.getGuild(t.getGuildId());
        null != i &&
            (0, eF.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(869316),
                    n.e(893190),
                    n.e(146652),
                    n.e(391763),
                    n.e(491001),
                    n.e(676156),
                    n.e(603998),
                    n.e(947502),
                    n.e(343266),
                    n.e(550033),
                    n.e(965789),
                    n.e(319390),
                    n.e(412255),
                    n.e(63340),
                    n.e(309004),
                    n.e(150773),
                    n.e(430997),
                    n.e(379995),
                    n.e(544058),
                    n.e(591377),
                    n.e(35723),
                    n.e(566378),
                    n.e(256372),
                    n.e(29542),
                    n.e(316494),
                    n.e(473217),
                    n.e(419690),
                    n.e(300619),
                    n.e(465694),
                    n.e(13107),
                    n.e(248804),
                    n.e(788881),
                    n.e(808540),
                    n.e(318663),
                    n.e(599990),
                    n.e(293340),
                ]).then(n.bind(n, 428631));
                return (n) => (0, r.jsx)(e, { ...n, channel: t, guild: i });
            });
    };
    handleMouseEnter = () => {
        this.setState({ hovered: !0 });
    };
    handleMouseLeave = () => {
        this.setState({ hovered: !1 });
    };
    getVoiceStatesCount() {
        let { voiceStates: e } = this.props;
        return e?.length ?? 0;
    }
    isFull() {
        let { channel: e } = this.props;
        return (0, tq.Pd)(e, iS.A, tT.A);
    }
    getModeClass() {
        let { position: e, sortingPosition: t, isUserOver: n } = this.props;
        if (n) return Y.ZS;
        if (null != t)
            if (e > t) return Y.mU;
            else return Y.TR;
        return Y.fx;
    }
    handleClick = () => {
        let { channel: e } = this.props,
            t = e.getGuildId();
        (null != t && (0, iB.V)(t) && (0, iH.Ze)(t), this.handleVoiceConnect());
    };
    handleVoiceStatusClick = (e) => {
        let { connected: t, channel: n } = this.props;
        t && (e.stopPropagation(), (0, lJ.A)({ channel: n }));
    };
    renderSubtitle(e) {
        let { disableTooltips: t } = e,
            { channel: n, connected: i } = this.props,
            l = (0, lZ.M)(this.props.subtitle)?.subtitle,
            { hovered: s } = this.state;
        return (0, r.jsx)(su, {
            onClick: this.handleVoiceStatusClick,
            channel: n,
            connected: i,
            subtitle: l,
            hovered: s,
            disableTooltips: t,
        });
    }
    renderVoiceUsers() {
        let { channel: e, voiceStates: t, collapsed: n, withGuildIcon: i, tabIndex: l } = this.props;
        return (0, r.jsx)(iR.A, {
            channel: e,
            collapsed: n,
            collapsedMax: 6,
            voiceStates: t,
            withGuildIcon: i,
            tabIndex: l,
        });
    }
    renderHangoutWindow() {
        let { channel: e, connected: t, voiceStates: n, collapsed: i } = this.props;
        return !(null != n && n.length > 0) || i ? null : (0, r.jsx)(sn, { channel: e, isConnected: t });
    }
    renderPopout = () => {
        let { channel: e } = this.props,
            { shouldShowGuildVerificationPopout: t } = this.state;
        return t
            ? (0, r.jsx)(i0, { type: iQ.VOICE, guildId: e.guild_id, closePopout: this.closeGuildVerificationPopout })
            : null;
    };
    renderOpenChatButton = () => {
        let { channel: e, locked: t, forceShowButtons: n, isSuggestedSection: i } = this.props;
        if (!t)
            return (0, r.jsx)(j.m, {
                asContainer: !0,
                text: k.intl.string(k.t.ZXxLQg),
                children: (0, r.jsx)(L.D, {
                    className: er()(Y.Xs, { [Y.Tf]: n }),
                    onClick: () => {
                        (ip.A.updateChatOpen(e.id, !0),
                            (0, i3.iN)(e.id, i ? { source: i1.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0));
                    },
                    "aria-label": k.intl.string(k.t.ZXxLQg),
                    focusProps: { offset: 2 },
                    children: (0, r.jsx)(iC.ChatIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                }),
            });
    };
    renderChannelInfo() {
        let { channelInfo: e } = this.props;
        return null == e ? null : (0, r.jsx)("div", { className: Y.yW, children: e });
    }
    getTooltipText = () => {
        let { connected: e } = this.props;
        return this.isFull() && !e ? k.intl.string(k.t.rZfiNq) : null;
    };
    render() {
        let {
                channel: e,
                selected: t,
                connected: n,
                unread: i,
                resolvedUnreadSetting: l,
                mentionCount: s,
                locked: a,
                connectChannelDropTarget: o,
                connectChannelDragSource: d,
                connectUserDropTarget: c,
                connectDragPreview: u,
                canReorderChannel: h,
                canMoveMembers: g,
                showTutorial: m,
                hasActiveEvent: p,
                embeddedApps: A,
                isSubscriptionGated: C,
                isFavoriteSuggestion: f,
                withGuildIcon: E,
                hasStartTime: I,
                voiceChannelStartTime: _,
                shouldHighlightChannel: x,
                shouldUseAnimatedWaveform: S,
                voiceStates: N,
            } = this.props,
            { shouldShowGuildVerificationPopout: b } = this.state,
            y = this.getTooltipText(),
            G = x || S,
            v = (0, r.jsxs)("li", {
                ref: this.ref,
                className: er()(this.getModeClass(), { [Y.r9]: this.isDisabled(), [Y.fy]: x }),
                "data-dnd-name": (0, tx.m1)(e, iJ.default, le.A),
                children: [
                    x &&
                        (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)("div", { className: Y.UQ }), (0, r.jsx)("div", { className: Y.l0 })],
                        }),
                    (0, r.jsx)("div", {
                        onMouseEnter: this.handleMouseEnter,
                        onMouseLeave: this.handleMouseLeave,
                        children: (0, r.jsx)(iP.Y, {
                            targetElementRef: this.channelItemRef,
                            position: "right",
                            renderPopout: this.renderPopout,
                            onRequestClose: this.closeGuildVerificationPopout,
                            spacing: 17,
                            shouldShow: b,
                            children: () =>
                                (0, r.jsx)(j.m, {
                                    text: y,
                                    children: (0, r.jsxs)(nb.Ay, {
                                        ref: this.channelItemRef,
                                        className: Y.Ki,
                                        disableOverflowTooltip: null != y,
                                        iconClassName: er()({ [Y.Gj]: p || I || G }),
                                        hasActiveEvent: p,
                                        channel: e,
                                        selected: !f && t,
                                        connected: n,
                                        unread: n ? i : void 0,
                                        resolvedUnreadSetting: l,
                                        mentionCount: s,
                                        locked: a,
                                        subtitle: this.renderSubtitle({ disableTooltips: null != y }),
                                        onClick: () => {
                                            this.handleClick();
                                        },
                                        onContextMenu: (e) => {
                                            this.handleContextMenu(e);
                                        },
                                        connectDragPreview: u,
                                        isFavoriteSuggestion: f,
                                        "aria-label": (0, iV.Ay)({
                                            channel: e,
                                            unread: i,
                                            mentionCount: s,
                                            voiceStates: N,
                                            activityNames: [
                                                ...new Set([
                                                    ...A.map((e) => e.application.name),
                                                    ...this.props.nonEmbeddedActivityNames,
                                                ]),
                                            ],
                                            isSubscriptionGated: C,
                                            voiceChannelStartTime: _,
                                        }),
                                        withGuildIcon: E,
                                        children: [
                                            f &&
                                                (0, r.jsxs)(r.Fragment, {
                                                    children: [
                                                        this.renderAcceptSuggestionButton(),
                                                        this.renderRemoveSuggestionButton(),
                                                    ],
                                                }),
                                            !f &&
                                                (0, r.jsxs)(r.Fragment, {
                                                    children: [
                                                        this.renderOpenChatButton(),
                                                        this.renderInviteButton(),
                                                        this.renderEditButton(),
                                                        this.renderChannelInfo(),
                                                    ],
                                                }),
                                        ],
                                    }),
                                }),
                        }),
                    }),
                    this.renderHangoutWindow(),
                    this.renderVoiceUsers(),
                ],
            });
        return (
            g && (v = c(v)),
            h && (v = o(d(v))),
            m &&
                (v = (0, r.jsx)(tB.A, {
                    childRef: this.ref,
                    tutorialId: "voice-conversations",
                    position: "right",
                    offsetX: -20,
                    children: v,
                })),
            v
        );
    }
}
let sg = (0, x.a)((0, iw.F)(sh));
function sm(e) {
    let {
            guild: t,
            channel: n,
            disableSorting: i,
            isFavoriteCategory: l,
            selected: s,
            collapsed: a,
            voiceStates: o,
        } = e,
        d = (0, h.cf)([n$.Ay], () => ({ unread: n$.Ay.hasUnread(n.id), mentionCount: n$.Ay.getMentionCount(n.id) })),
        c = (0, h.bG)([tj.Ay], () => tj.Ay.resolveUnreadSetting(n)),
        u = (0, h.cf)([e9.A, iq.A, en.A], () => {
            let e = e9.A.getChannel(n.parent_id),
                l = iq.A.getCheck(n.guild_id);
            return {
                canManageChannel: en.A.can(w.xBc.MANAGE_CHANNELS, n),
                canReorderChannel:
                    !0 !== i &&
                    ((0, e6.ai)(t.id) ||
                        (null != e ? en.A.can(w.xBc.MANAGE_CHANNELS, e) : en.A.can(w.xBc.MANAGE_CHANNELS, t))),
                canMoveMembers: en.A.can(w.xBc.MOVE_MEMBERS, n),
                locked: !en.A.can(w.xBc.CONNECT, n),
                bypassLimit: en.A.can(w.xBc.MOVE_MEMBERS, n),
                unverifiedAccount: !l.canChat,
            };
        }),
        g = (0, h.bG)([iS.A], () => iS.A.hasVideo(n.id)),
        m = (0, lX.Ay)(n),
        p = (0, h.yK)(
            [sl.A, si.A, i5.default],
            () => {
                if (null == o || 0 === o.length) return [];
                let e = i5.default.getId(),
                    t = [];
                for (let { user: i } of o)
                    for (let l of i.id === e ? sl.A.getActivities() : si.A.getActivities(i.id, n.guild_id))
                        !(0, lK.N)(l) || (0, lq.A)(l) || null == l.name || t.includes(l.name) || t.push(l.name);
                return t;
            },
            [o, n.guild_id],
        ),
        A = (0, tx.Ay)(n),
        C = (0, lY.Qs)(n.id),
        f = (0, h.bG)([l$.A], () => l$.A.getStartTime(n), [n]),
        { isSubscriptionGated: E, needSubscriptionToAccess: I } = (0, iI.A)(n.id),
        _ = (0, lQ.A)(),
        x = (0, h.bG)([tj.Ay], () => tj.Ay.isFavorite(t.id, n.id)),
        S = e.connected || _?.channelId === n.id,
        { enableHighlight: N, enableWaveformIcon: b } = (0, tK.b)(t.id, "VoiceChannel"),
        y = null != o && o.length > 0,
        G = N && y,
        v = b && y,
        T = (0, lt.A)({
            channel: n,
            isChannelSelected: s,
            isChannelCollapsed: a,
            voiceStates: o,
            isSubscriptionGated: E,
            needSubscriptionToAccess: I,
            enableConnectedUserLimit: !0,
            enableActivities: !0,
        }),
        j = S && null == T;
    return (0, r.jsx)(sg, {
        channelName: A,
        embeddedApps: m,
        nonEmbeddedActivityNames: p,
        embeddedActivityType: lz.$.PLAYING,
        video: g,
        hasActiveEvent: null != C,
        isSubscriptionGated: E,
        needSubscriptionToAccess: I,
        ...d,
        ...u,
        ...e,
        connected: S,
        isFavoriteSuggestion: l && !x,
        forceShowButtons: j,
        channelInfo: T,
        resolvedUnreadSetting: c,
        hasChannelInfo: null != T,
        hasStartTime: null != f,
        voiceChannelStartTime: f,
        shouldHighlightChannel: G,
        shouldUseAnimatedWaveform: v,
    });
}
n(131955);
let sp = [];
function sA(e) {
    return (
        g.A.modules.channels.NAME_LINE_HEIGHT.resolve({ density: e }) +
        2 * g.A.space.SPACE_XXS.resolve({ density: e }) +
        2
    );
}
class sC extends a.PureComponent {
    static contextType = c.nC;
    _list = null;
    unreadTopRef = a.createRef();
    unreadBottomRef = a.createRef();
    static defaultProps = { density: "default" };
    state = {
        initialized: !1,
        isUnreadVisible: !0,
        topUnread: null,
        topMention: null,
        bottomUnread: null,
        bottomMention: null,
    };
    componentDidMount() {
        (this.setState({ initialized: !0 }), (0, th.Ei)(this.getVisibleChannels));
    }
    componentWillUnmount() {
        this.updateChannelListScroll.cancel();
    }
    componentDidUpdate(e, t) {
        let { scrollToChannel: n, guildId: i, selectedChannelId: l } = this.props,
            { initialized: s } = this.state,
            { scrollTop: r } = ta.A.getGuildDimensions(i);
        (null != n
            ? (this.scrollToChannel(n), I.A.clearChannelListScrollTo(i))
            : i !== e.guildId
              ? null != r && this.scrollTo(r)
              : l !== e.selectedChannelId || (null != l && this.props.showThreadSubtitles !== e.showThreadSubtitles)
                ? this.scrollToChannel(l)
                : !t.initialized &&
                  s &&
                  (null == r && null != l
                      ? this.scrollToChannel(l, !1, 8, this.handleListScroll)
                      : this.scrollTo(r ?? 0, this.handleListScroll)),
            this.testShouldSkipTutorial());
    }
    getSectionRowsFromChannel(e) {
        return this.props.guildChannels.getSectionRowsFromChannel(e);
    }
    setListRef = (e) => {
        let { ref: t } = this.context;
        ((t.current = e?.getScrollerNode() ?? null), (this._list = e));
    };
    scrollTo(e, t) {
        this._list?.scrollTo({ to: e, animate: !1, callback: t });
    }
    scrollToChannel(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8,
            i = arguments.length > 3 ? arguments[3] : void 0,
            l = this._list,
            s = this.getSectionRowsFromChannel(e)[0];
        if (null != s && null != l)
            if (null != s.threadOffset) {
                let [e] = l.getScrollPosition(s.section, s.row),
                    { density: r = "default" } = this.props,
                    a = s.threadOffset * sA(r);
                l.scrollIntoViewRect({ start: e + a, end: e + a + sA(r), padding: n, animate: t, callback: i });
            } else l.scrollToIndex({ section: s.section, row: s.row, animate: t, padding: n, callback: i });
        else i?.();
    }
    jumpToVoiceChannels = () => {
        let { guildChannels: e, voiceStates: t } = this.props,
            n = 0,
            i = e.getCategoryFromSection(e.voiceChannelsSectionNumber)?.getShownChannelIds() ?? [];
        for (let e = 0; e < i.length - 1; e++)
            if ((t[i[e]] ?? []).length > 0) {
                n = e + 1;
                break;
            }
        this._list?.scrollToIndex({ section: e.voiceChannelsSectionNumber, row: n, animate: !0, padding: 8 });
    };
    jumpToChannel = (e) => this.scrollToChannel(e, !0, 32);
    jumpToChannelWithMentionsAndUnreads = (e, t) => {
        let [n, i] = t;
        return this.scrollToChannel(e, !0, null != n && null != i ? 32 : 8);
    };
    isChannelVisible = (e, t) => {
        let n = this.getSectionRowsFromChannel(e),
            i = this._list;
        if (null == i) return !1;
        for (let { row: e, section: l } of n) {
            let [n, s] = i.getScrollPosition(l, e),
                r = i.getScrollerState();
            if ((t && n + s < r.scrollTop + r.offsetHeight) || (!t && n > r.scrollTop)) return !0;
        }
        return !1;
    };
    getVisibleChannels = () => {
        let e = this._list;
        if (null == e) return [];
        let t = e.getItems(),
            n = e.getScrollerState(),
            i = [];
        for (var l = 0; l < t.length; l++) {
            let s = t[l];
            if ((0, m.o)(s) && s.section >= this.props.guildChannels.favoritesSectionNumber) {
                let t = this.props.guildChannels.getChannelFromSectionRow(s.section, s.row),
                    [l, r] = e.getScrollPosition(s.section, s.row);
                null != t && l + r < n.scrollTop + n.offsetHeight && l > n.scrollTop && i.push(t.channel.id);
            }
        }
        return i;
    };
    handleResize = () => {
        let { showNewUnreadsBar: e } = this.props,
            t = this._list?.getScrollerState() ?? null;
        if ((this.setState({ isUnreadVisible: this.isUnreadVisible() }), e && null != t)) {
            let { scrollTop: e } = t;
            this.updateChannelListScroll(e);
        }
    };
    handleListScroll = () => {
        let { onScroll: e } = this.props,
            t = this._list?.getScrollerState() ?? null;
        if (null != t) {
            let { scrollTop: n } = t;
            (null != e && e(t), this.updateChannelListScroll(n));
        }
        (null != this.unreadTopRef.current && this.unreadTopRef.current.calculateState(),
            null != this.unreadBottomRef.current && this.unreadBottomRef.current.calculateState());
    };
    handleUnreadCalculate = (e, t, n) => {
        let i = this.isUnreadVisible();
        n
            ? this.setState({ isUnreadVisible: i, bottomUnread: t, bottomMention: e })
            : this.setState({ isUnreadVisible: i, topUnread: t, topMention: e });
    };
    isUnreadVisible() {
        let { guildChannels: e } = this.props,
            t = this._list;
        return (
            null != t &&
            t.getItems().some((n) => {
                if ("row" !== n.type) return !1;
                let { section: i, row: l } = n;
                if (i < 4 || e.isPlaceholderRow(i, l)) return !1;
                let s = e.getChannelFromSectionRow(i, l);
                if (null == s) return !1;
                let { channel: r, category: a } = s;
                return (
                    !!(0, tr.ig)(r.record.type) &&
                    (!a.isCollapsed || !a.isMuted) &&
                    !r.isMuted &&
                    !!t.isItemVisible(i, l, !0) &&
                    (0, e3.Y)(r.record)
                );
            })
        );
    }
    updateChannelListScroll = (0, o.throttle)((e) => {
        I.A.updateChannelListScroll(this.props.guildId, e, this.getVisibleChannels());
    }, 100);
    getSectionHeight = (e) => {
        let { guild: t, guildChannels: n, density: i } = this.props;
        return (
            this.props.sectionHeaderHeight?.(e) ??
            (function (e, t, n, i) {
                let l = n.getSectionHeaderHeight?.(e, i);
                if (null != l) return l;
                let s = "compact" === i ? 8 : 12;
                if (1 === e) return s;
                if (4 === e) return t.features.has(w.GuildFeatures.HUB) ? 0 : s;
                if (e === n.voiceChannelsSectionNumber) {
                    let t = n.getCategoryFromSection(e);
                    if (null == t || t.isEmpty()) return 0;
                    if (t.isCollapsed) return 49;
                    let i = n.getChannelFromSectionRow(e, 0)?.channel;
                    return null == i || i.record.type === w.rbe.GUILD_CATEGORY ? 9 : 25;
                }
                return "compact" === i ? 32 : 40;
            })(e, t, n, i)
        );
    };
    getSectionFooterHeight = (e) => {
        let {
                guildChannels: t,
                voiceStates: n,
                selectedVoiceChannelId: i,
                selectedChannelId: l,
                optInEnabled: s,
                guildChannelsVersion: r,
            } = this.props,
            a = t.getSectionFooterHeight?.(e);
        return null != a
            ? a
            : (function (e) {
                  let {
                      sectionIndex: t,
                      guildChannels: n,
                      voiceStates: i,
                      selectedChannelId: l,
                      selectedVoiceChannelId: s,
                      optInEnabled: r,
                      visualRefreshEnabled: a,
                      density: o,
                  } = e;
                  if (t === n.voiceChannelsSectionNumber) return 44;
                  let { hasDivider: d, canHaveVoiceSummary: c } = tZ(n, r, t),
                      u = d ? (a ? 9 : g.A.space.SPACE_SM.resolve({ density: o ?? "default" })) : 0;
                  if (!c || 1 === t) return u;
                  let h = n.getNamedCategoryFromSection(t);
                  return null == h ||
                      !(function (e) {
                          let { category: t, voiceStates: n, selectedChannelId: i, selectedVoiceChannelId: l } = e;
                          return (
                              (function (e) {
                                  let {
                                      category: t,
                                      voiceStates: n,
                                      selectedChannelId: i,
                                      selectedVoiceChannelId: l,
                                  } = e;
                                  return !0 !== tv.A.isCollapsed(t.record.id)
                                      ? []
                                      : t.getChannelRecords().filter((e) => {
                                            if (!en.A.can(w.xBc.VIEW_CHANNEL, e)) return !1;
                                            let t = n[e.id] ?? [];
                                            return e.id !== l && e.id !== i && t.length > 0;
                                        });
                              })({ category: t, selectedChannelId: i, selectedVoiceChannelId: l, voiceStates: n })
                                  .length > 0
                          );
                      })({ category: h, selectedChannelId: l, selectedVoiceChannelId: s, voiceStates: i })
                      ? u
                      : (a && "cozy" === o ? 42 : 34) + u;
              })({
                  sectionIndex: e,
                  guildChannels: t,
                  guildChannelsVersion: r,
                  voiceStates: n,
                  selectedChannelId: l,
                  selectedVoiceChannelId: i,
                  optInEnabled: s,
                  density: this.props.density,
              });
    };
    getRowHeight = (e, t) => {
        let {
                guildChannels: n,
                voiceStates: i,
                stageChannelSpeakerVoiceStates: l,
                selectedVoiceChannelId: s,
                density: r = "default",
            } = this.props,
            a = sA(r);
        if (1 === e) {
            let e = n.getGuildActionSection();
            return e.isEmpty()
                ? 0
                : e.getRow(t) === t$.n.GUILD_CONJURE
                  ? a * (1 + (this.props.conjureProjects?.length ?? 0))
                  : e.getRow(t) === t$.n.GUILD_PREMIUM_PROGRESS_BAR
                    ? e.getRows().length > 1
                        ? 69
                        : 57
                    : a;
        }
        if (n.isPlaceholderRow(e, t)) return 0;
        let o = n.getChannelFromSectionRow(e, t);
        if (null == o) return 0;
        let { channel: d, category: c } = o;
        if (d.record.type === w.rbe.GUILD_CATEGORY) return 40;
        for (let e of d.threadIds) {
            let { density: t = "default" } = this.props;
            a += sA(t);
            let n = i[d.id];
            null != n && n.length > 0 && (a += s === e ? 32 * n.length : 32);
        }
        if (d.record.isGuildVoice()) {
            let e = i[d.id];
            if (null != e && e.length > 0) {
                let t = 32 * e.length;
                if (
                    (d.isCollapsed || c.isCollapsed ? (t = 32) : (0, e_.Ln)(d.record) && (t += 32),
                    (a += t + g.A.space.SPACE_XS.resolve({ density: r })),
                    !d.isCollapsed && !c.isCollapsed)
                ) {
                    let { enableHangoutWindow: e } = (0, ef.kY)({
                        guildId: d.record.guild_id,
                        location: "ChannelList",
                    });
                    e && ((0, eE.lr)(d.record) ? (a += 134) : s === d.id && (a += 44));
                }
            }
            d.id === this.props.rtcConnectedChannelId && (a += 32 * this.props.rtcDesyncedVoiceStatesCount);
        }
        if (
            ((null != d.subtitle || s === d.id || (this.props.showThreadSubtitles && d.record.isThread())) && (a += 16),
            d.record.isGuildStageVoice())
        ) {
            let e = i[d.id] ?? [],
                t = l[d.id] ?? [];
            if (null != e && e.length > 0) {
                let e = 32 * t.length;
                (d.isCollapsed || c.isCollapsed ? (e = Math.ceil(e / 5)) : (e += 32), (a += e + 8));
            }
        }
        return a + (this.props.getAdditionalRowHeight?.(d.id) ?? 0);
    };
    dismissRecents = () => {
        let { guild: e, guildChannels: t, selectedChannelId: n } = this.props,
            i = t.getCategoryFromSection(t.recentsSectionNumber);
        if (null == i) return;
        let l = null,
            s = i.getShownChannelAndThreadIds();
        (null != n && s.includes(n) && (l = (0, ex.xb)(t)), (0, ex.DD)(e.id, s, l));
    };
    renderSection = (e) => {
        let { section: t } = e,
            {
                guildChannels: n,
                guildChannelsVersion: i,
                guild: l,
                selectedChannelId: s,
                disableManageChannels: a,
                SectionHeader: o,
            } = this.props;
        return (0, r.jsx)(
            tW,
            {
                sectionIndex: t,
                guild: l,
                guildChannels: n,
                guildChannelsVersion: i,
                selectedChannelId: s,
                disableManageChannels: a,
                SectionHeader: o,
            },
            (function (e, t) {
                switch (e) {
                    case 1:
                        return "hoisted-spacer";
                    case 4:
                        return "uncategorized-spacer";
                    case 2:
                        return "favorites";
                    case t.recentsSectionNumber:
                        return "recents-header";
                    case t.voiceChannelsSectionNumber:
                        return "voice-channels-header";
                    default: {
                        let n = t.getNamedCategoryFromSection(e);
                        if (null != n) return `category-${n.id}`;
                        return `section-${e}`;
                    }
                }
            })(t, n),
        );
    };
    renderRow = (e) => {
        let { section: t, row: n } = e,
            {
                guild: i,
                selectedChannel: l,
                selectedChannelId: s,
                selectedVoiceChannel: o,
                selectedVoiceChannelId: d,
                guildChannels: c,
                voiceStates: u,
                disableManageChannels: h,
                stageChannelSpeakerVoiceStates: g,
                optInEnabled: m,
                withGuildIcon: p,
                TextChannelRow: A,
            } = this.props;
        if (1 === t) {
            let e = c.getGuildActionSection(),
                t = e.getRow(n);
            if (null == t) return null;
            switch (t) {
                case t$.n.GUILD_HUB_HEADER_OPTIONS:
                    return (0, r.jsx)(
                        eI.A,
                        { guild: i, channel: to.A.getDefaultChannel(i.id) },
                        t$.n.GUILD_HUB_HEADER_OPTIONS,
                    );
                case t$.n.GUILD_PREMIUM_PROGRESS_BAR:
                    let l = e.getRows();
                    return (0, r.jsx)(e1, { guild: i, withMargin: l.length > 1 }, t$.n.GUILD_PREMIUM_PROGRESS_BAR);
                case t$.n.GUILD_SPACE:
                    return (0, r.jsx)(eC, { guild: i, selected: s === V.VV.GUILD_SPACE }, t$.n.GUILD_SPACE);
                case t$.n.GUILD_HOME:
                    return (0, r.jsx)(n0, { guild: i, selected: s === V.VV.GUILD_HOME }, t$.n.GUILD_HOME);
                case t$.n.GUILD_SCHEDULED_EVENTS:
                    return (0, r.jsx)(
                        lW,
                        { guild: i, selected: s === t$.n.GUILD_SCHEDULED_EVENTS },
                        t$.n.GUILD_SCHEDULED_EVENTS,
                    );
                case t$.n.GUILD_ROLE_SUBSCRIPTIONS:
                    return (0, r.jsx)(
                        it,
                        { guild: i, selected: s === V.VV.ROLE_SUBSCRIPTIONS },
                        t$.n.GUILD_ROLE_SUBSCRIPTIONS,
                    );
                case t$.n.GUILD_SHOP:
                    return (0, r.jsx)(ig, { guild: i, selected: s === V.VV.GUILD_SHOP }, t$.n.GUILD_SHOP);
                case t$.n.GUILD_GAME_SHOP:
                    return (0, r.jsx)(nY, { guild: i, selected: s === V.VV.GAME_SHOP }, t$.n.GUILD_GAME_SHOP);
                case t$.n.GUILD_CONJURE:
                    return (0, r.jsxs)(
                        a.Fragment,
                        {
                            children: [
                                (0, r.jsx)(nS, { guild: i, selected: s === V.VV.CONJURE }),
                                (0, r.jsx)(nf, { guildId: i.id, projects: this.props.conjureProjects ?? sp }),
                            ],
                        },
                        t$.n.GUILD_CONJURE,
                    );
                case t$.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR:
                    return (0, r.jsx)(n5, { guild: i });
                case t$.n.CHANNELS_AND_ROLES:
                    return (0, r.jsx)(
                        nZ,
                        { guild: i, selected: s === V.VV.CHANNEL_BROWSER || s === V.VV.CUSTOMIZE_COMMUNITY },
                        t$.n.CHANNELS_AND_ROLES,
                    );
                case t$.n.GUILD_DIRECTORY:
                    return (0, r.jsx)(
                        nG,
                        { guild: i, selectedChannelId: s, disableManageChannels: h },
                        t$.n.GUILD_DIRECTORY,
                    );
                case t$.n.GUILD_MOD_DASH_MEMBER_SAFETY:
                    return (0, r.jsx)(
                        el,
                        { guild: i, selected: s === V.VV.MEMBER_SAFETY },
                        t$.n.GUILD_MOD_DASH_MEMBER_SAFETY,
                    );
                case t$.n.GUILD_BOOSTS:
                    return (0, r.jsx)(eV, { guildId: i.id, selected: s === V.VV.GUILD_BOOSTS }, t$.n.GUILD_BOOSTS);
                case t$.n.GAME_SERVERS:
                    return (0, r.jsx)(q, { guildId: i.id, selected: s === V.VV.GAME_SERVERS }, t$.n.GAME_SERVERS);
                case t$.n.GAME_SERVERS_EMPTY:
                    return (0, r.jsx)(W, { guildId: i.id, selected: s === V.VV.GAME_SERVERS }, t$.n.GAME_SERVERS_EMPTY);
                case t$.n.GUILD_OFFICIAL_MESSAGES:
                    return (0, r.jsx)(
                        n8,
                        { guild: i, selected: s === V.VV.GUILD_OFFICIAL_MESSAGES },
                        t$.n.GUILD_OFFICIAL_MESSAGES,
                    );
                default:
                    return null;
            }
        }
        if (c.isPlaceholderRow(t, n)) return null;
        let C = c.getChannelFromSectionRow(t, n);
        if (null == C) return null;
        let { category: f, channel: E } = C,
            I = f instanceof tc.xu,
            _ = E.record,
            x = `${t}${E.id}`;
        switch (_.type) {
            case w.rbe.GUILD_ANNOUNCEMENT:
            case w.rbe.GUILD_TEXT:
            case w.rbe.GUILD_FORUM:
            case w.rbe.GUILD_MEDIA:
            case w.rbe.DM:
            case w.rbe.GROUP_DM:
            case w.rbe.GUILD_APP:
                return (0, r.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, r.jsx)(lc.default, {
                                channel: _,
                                guild: i,
                                position: E.position,
                                selected: s === E.id,
                                muted: E.isMuted,
                                subtitle: E.subtitle,
                                disableManageChannels: h,
                                canBeNewChannel: m && t === c.recentsSectionNumber,
                                isFavoriteCategory: I,
                                isSuggestedSection: t === c.recentsSectionNumber,
                                TextChannelRow: A,
                            }),
                            E.threadCount > 0
                                ? (0, r.jsx)(iO, {
                                      withGuildIcon: p,
                                      channel: _,
                                      sortedThreadIds: E.threadIds,
                                      selectedChannel: null != l && (l.id === E.id || l.parent_id === _.id) ? l : null,
                                      selectedVoiceChannelId: o?.parent_id === _.id ? d : null,
                                  })
                                : null,
                        ],
                    },
                    x,
                );
            case w.rbe.GUILD_STAGE_VOICE:
                return (0, r.jsx)(
                    ls,
                    {
                        channel: _,
                        guild: i,
                        position: E.position,
                        selected: s === E.id,
                        connected: d === E.id,
                        collapsed: E.isCollapsed || f.isCollapsed,
                        voiceStates: u[E.id] ?? [],
                        speakerVoiceStates: g[E.id] ?? [],
                        disableManageChannels: h,
                        isFavoriteCategory: I,
                        isSuggestedSection: t === c.recentsSectionNumber,
                    },
                    x,
                );
            case w.rbe.GUILD_VOICE:
                return (0, r.jsx)(
                    sm,
                    {
                        channel: _,
                        guild: i,
                        position: E.position,
                        selected: s === E.id,
                        connected: d === E.id,
                        collapsed: E.isCollapsed || f.isCollapsed,
                        voiceStates: u[E.id],
                        subtitle: E.subtitle,
                        disableManageChannels: h,
                        showTutorial: E.isFirstVoiceChannel,
                        isFavoriteCategory: I,
                        withGuildIcon: p,
                        isSuggestedSection: t === c.recentsSectionNumber,
                    },
                    x,
                );
            case w.rbe.GUILD_STORE:
                return (0, r.jsx)(ld, { channel: _, guild: i, position: E.position, selected: s === E.id }, x);
            case w.rbe.GUILD_CATEGORY:
                if (t !== c.voiceChannelsSectionNumber) return null;
                return (0, r.jsx)(tH, { channel: _ }, `readonly-${_.id}`);
            case w.rbe.PUBLIC_THREAD:
            case w.rbe.PRIVATE_THREAD:
            case w.rbe.ANNOUNCEMENT_THREAD:
                return (0, r.jsx)(
                    lc.default,
                    {
                        channel: _,
                        guild: i,
                        position: E.position,
                        selected: s === E.id,
                        muted: E.isMuted,
                        subtitle: E.subtitle,
                        disableManageChannels: h,
                        canBeNewChannel: !1,
                        isFavoriteCategory: !1,
                        forceTopLevelThread: !0,
                        renderTrailingAccessory: this.props.renderThreadAccessory,
                        TextChannelRow: A,
                    },
                    x,
                );
            default:
                return null;
        }
    };
    renderSectionFooter = (e) => {
        let { section: t } = e,
            {
                guildChannels: n,
                guildChannelsVersion: i,
                voiceStates: l,
                selectedChannelId: s,
                selectedVoiceChannelId: a,
                optInEnabled: o,
                guildId: d,
            } = this.props;
        return null != this.props.renderSectionFooter
            ? this.props.renderSectionFooter(t)
            : (0, r.jsx)(
                  t0,
                  {
                      guildId: d,
                      guildChannels: n,
                      guildChannelsVersion: i,
                      sectionIndex: t,
                      voiceStates: l,
                      selectedChannelId: s,
                      selectedVoiceChannelId: a,
                      optInEnabled: o,
                  },
                  (function (e, t, n) {
                      if (e === t.voiceChannelsSectionNumber) return "voice-channels-button";
                      let { hasDivider: i, canHaveVoiceSummary: l } = tZ(t, n, e);
                      return `section-footer-${e}${i ? "-divider" : ""}${l ? "-voice-summary" : ""}`;
                  })(t, n, o),
              );
    };
    renderTopUnread() {
        let { topMention: e, bottomUnread: t, bottomMention: n, isUnreadVisible: i } = this.state,
            { guildId: l, guildChannels: s, guildChannelsVersion: a } = this.props;
        return (0, r.jsx)("div", {
            className: tY.Eo,
            children: (0, r.jsx)(lk, {
                ref: this.unreadTopRef,
                textUnread: k.intl.string(k.t.FCRiT3),
                textMention: k.intl.string(k.t["8zH0LJ"]),
                hide: null == e && (i || null != t || null != n),
                className: tY.Vq,
                barClassName: tY.bu,
                guildId: l,
                guildChannels: s,
                guildChannelsVersion: a,
                isVisible: this.isChannelVisible,
                onJumpTo: this.jumpToChannelWithMentionsAndUnreads,
                onCalculate: this.handleUnreadCalculate,
            }),
        });
    }
    renderBottomUnread() {
        let { guildId: e, guildChannels: t, guildChannelsVersion: n } = this.props,
            { bottomMention: i, isUnreadVisible: l } = this.state;
        return (0, r.jsx)(lk, {
            reverse: !0,
            ref: this.unreadBottomRef,
            textUnread: k.intl.string(k.t.FCRiT3),
            textMention: k.intl.string(k.t["8zH0LJ"]),
            hide: null == i && l,
            className: tY.di,
            barClassName: tY.bu,
            guildId: e,
            guildChannels: t,
            guildChannelsVersion: n,
            isVisible: this.isChannelVisible,
            onJumpTo: this.jumpToChannelWithMentionsAndUnreads,
            onCalculate: this.handleUnreadCalculate,
        });
    }
    getAnchorId = (e, t) => {
        let { guildChannels: n } = this.props;
        if (1 !== e) {
            if (null == t)
                return 2 === e
                    ? "favorites-header"
                    : e === n.recentsSectionNumber
                      ? "recents-header"
                      : e === n.voiceChannelsSectionNumber
                        ? "voice-channels"
                        : 4 === e
                          ? "uncategorized-header"
                          : n.getNamedCategoryFromSection(e)?.id;
            if (!n.isPlaceholderRow(e, t)) return n.getChannelFromSectionRow(e, t)?.channel?.id;
        }
    };
    renderList() {
        let { guildChannels: e, guildBanner: t, density: n } = this.props,
            { ref: i, ...l } = this.context,
            s = 0;
        null != t && (s = 84);
        let a = "compact" === n ? 8 : 12;
        return (0, r.jsx)(p.sk, {
            children: (t) =>
                (0, r.jsx)(
                    A.OZ,
                    {
                        ref: this.setListRef,
                        className: tY.XG,
                        fade: !0,
                        sectionHeight: this.getSectionHeight,
                        footerHeight: this.getSectionFooterHeight,
                        rowHeight: this.getRowHeight,
                        paddingTop: s,
                        paddingBottom: a,
                        wrapSection: this.props.wrapSection,
                        renderSection: this.renderSection,
                        renderFooter: this.renderSectionFooter,
                        renderRow: this.renderRow,
                        onScroll: this.handleListScroll,
                        onResize: this.handleResize,
                        onContentResize: this.handleResize,
                        sections: e.getSections(!0),
                        innerAriaLabel: k.intl.string(k.t.OGiMXJ),
                        innerTag: "ul",
                        getAnchorId: this.getAnchorId,
                        ...l,
                        ...t,
                    },
                    "guild-channels",
                ),
        });
    }
    testShouldSkipTutorial = () => {
        if (!tl.A.shouldShow("voice-conversations")) return;
        let { guildChannels: e } = this.props,
            t = e.getFirstVoiceChannel();
        if (null == t) return void ti.X8("voice-conversations");
        let n = this._list;
        if (null != n)
            for (let { section: e, row: i } of this.getSectionRowsFromChannel(t.id))
                n.isItemVisible(e, i) || ti.X8("voice-conversations");
    };
    render() {
        let { guildChannels: e, guildChannelsVersion: t, showNewUnreadsBar: n } = this.props;
        return (0, r.jsx)(G.V0, {
            children: (i) =>
                (0, r.jsx)(C.F, {
                    component: (0, r.jsx)(f.A, {
                        children: (0, r.jsx)(C.H, { id: i, children: k.intl.string(k.t.OGiMXJ) }),
                    }),
                    children: n
                        ? (0, r.jsxs)(a.Fragment, {
                              children: [
                                  (0, r.jsx)("div", {
                                      className: tY.Eo,
                                      children: (0, r.jsx)(lO, {
                                          position: "top",
                                          guildChannels: e,
                                          guildChannelsVersion: t,
                                          jumpToVoiceChannels: this.jumpToVoiceChannels,
                                          jumpToChannel: this.jumpToChannel,
                                      }),
                                  }),
                                  this.renderList(),
                                  (0, r.jsx)(lO, {
                                      position: "bottom",
                                      guildChannels: e,
                                      guildChannelsVersion: t,
                                      jumpToVoiceChannels: this.jumpToVoiceChannels,
                                      jumpToChannel: this.jumpToChannel,
                                  }),
                              ],
                          })
                        : (0, r.jsxs)(a.Fragment, {
                              children: [this.renderTopUnread(), this.renderList(), this.renderBottomUnread()],
                          }),
                }),
        });
    }
}
let sf = (e) => {
    let { guildId: t, selectedChannelId: n, selectedVoiceChannelId: i } = e,
        l = (0, h.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        { analyticsLocations: s } = (0, b.Ay)(N.A.GUILD_CHANNEL_LIST),
        o = (0, h.bG)([e9.A], () => e9.A.getChannel(n)),
        d = (0, h.bG)([e9.A], () => e9.A.getChannel(i)),
        g = (0, h.bG)([td.A], () => td.A.getGuildId()),
        m = (0, eS.jN)(t),
        p = a.useRef(null),
        A = a.useCallback((e, t) => {
            let n = p.current;
            null != n &&
                (w.Ut1.test(t) || (0, V.jq)(t)
                    ? n.scrollToChannel(t, !1, 16, () => {
                          requestAnimationFrame(() => document.querySelector(e)?.focus());
                      })
                    : document.querySelector(e)?.focus());
        }, []),
        C = a.useCallback(
            () =>
                new Promise((e) => {
                    let t = p.current;
                    if (null == t) return e();
                    t.scrollTo(0, () => requestAnimationFrame(() => e()));
                }),
            [],
        ),
        f = a.useCallback(
            () =>
                new Promise((e) => {
                    let t = p.current;
                    if (null == t) return e();
                    t.scrollTo(Number.MAX_SAFE_INTEGER, () => requestAnimationFrame(() => e()));
                }),
            [],
        ),
        E = (0, u.Ay)({
            id: "channels",
            defaultFocused: n ?? void 0,
            isEnabled: l,
            setFocus: A,
            scrollToStart: C,
            scrollToEnd: f,
        }),
        I = E.setFocus;
    a.useEffect(() => {
        null != n && I(n);
    }, [n, I]);
    let y = (function (e) {
        let [t] = (0, h.bG)(
            [te.A, e9.A, e2.A],
            () => {
                let t;
                return [
                    (t = (0, e6.ai)(e)
                        ? e8.default
                              .keys(e2.A.getFavoriteChannels())
                              .map((e) => e9.A.getChannel(e))
                              .filter(e5.Vq)
                              .filter((e) => e.isGuildStageVoice())
                        : te.A.getChannels(e)).reduce((e, t) => {
                        let n = te.A.getMutableParticipants(t.id, tt.ip.SPEAKER);
                        return ((e[t.id] = n.filter((e) => e.type === tt.wY.VOICE).map(tn)), e);
                    }, {}),
                    t.reduce((e, t) => {
                        let { id: n } = t;
                        return e + te.A.getParticipantsVersion(n);
                    }, 0),
                ];
            },
            [e],
            e4.D,
        );
        return t;
    })(t);
    return (0, r.jsx)(b.f5, {
        value: s,
        children: (0, r.jsx)(_.A, {
            section: w.JJy.GUILD_CHANNEL_LIST,
            children: (0, r.jsxs)(c.hD, {
                navigator: E,
                children: [
                    (0, r.jsx)(ts.q, { containerRef: E.containerProps.ref, itemType: x.m }),
                    (0, r.jsx)(sC, {
                        ...e,
                        listNavigator: E,
                        ref: p,
                        selectedChannel: o,
                        selectedVoiceChannel: d,
                        stageChannelSpeakerVoiceStates: y,
                        selectedGuildId: g,
                        optInEnabled: m,
                    }),
                ],
            }),
        }),
    });
};
function sE(e) {
    let t = (0, tg.A)(e.guild),
        n = (0, h.cf)([tu.A], () => tu.A.getGuild(e.guildId, { guildActionRows: t })),
        i = (0, y.A)(e.guildId, t.includes(t$.n.GUILD_CONJURE)),
        { density: l } = (0, E.wR)();
    return (0, r.jsx)(sf, { ...e, ...n, conjureProjects: i, density: l });
}
