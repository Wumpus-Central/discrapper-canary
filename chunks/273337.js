let i;
(n.d(t, { Bn: () => sC, i$: () => sp, pH: () => sg }), n(321073));
var l,
    s,
    r = n(477900),
    a = n(582128),
    o = n(435558),
    d = n.n(o),
    c = n(837381),
    u = n(116903),
    h = n(855986),
    m = n(646514),
    g = n(715828),
    A = n(312138),
    p = n(475825),
    C = n(707554),
    f = n(140735);
if (221552 == n.j) var E = n(38021);
var _ = n(951001),
    I = n(820284),
    x = n(676002),
    S = n(775602),
    N = n(793574),
    b = n(688810),
    G = n(600179),
    y = n(915089),
    T = n(554146),
    j = n(192308),
    L = n(866665),
    v = n(939249),
    R = n(789645),
    U = n(805251),
    D = n(687966),
    M = n(263775),
    O = n(652793),
    P = n(976860),
    V = n(652215),
    H = n(746080),
    w = n(49999),
    B = n(629592),
    k = n(146587),
    F = n(275833),
    Y = n(964306);
let W = a.memo(function (e) {
    let { guildId: t, selected: i } = e,
        [l, s] = (0, M.ww)([T.M.GAME_SERVER_HOSTING_NEW_BADGE], t),
        o = l === T.M.GAME_SERVER_HOSTING_NEW_BADGE,
        d = a.useCallback(() => {
            (s(w.i.USER_DISMISS), (0, P.pX)(V.BVt.CHANNEL(t, H.VV.GAME_SERVERS)));
        }, [t, s]),
        c = a.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, j.mM)(async () => {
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
                    children: (0, r.jsx)(L.m, {
                        text: k.intl.string(k.t.fgq1gs),
                        position: "top",
                        children: (0, r.jsx)(v.D, {
                            onClick: c,
                            "aria-label": k.intl.string(k.t.fgq1gs),
                            children: (0, r.jsx)(R.XSmallIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                        }),
                    }),
                }),
                o &&
                    (0, r.jsx)("div", {
                        className: Y.yW,
                        children: (0, r.jsx)(U.E, { type: "new", variant: "primary" }),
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
var K = n(361158),
    z = n(148700),
    X = n(186111);
let q = a.memo(function (e) {
    let { guildId: t, selected: n } = e,
        i = (0, j.Rv)(),
        l = (0, h.bG)([X.A], () => X.A.hasLayers()),
        s = (0, K.xr)((e) => e.fullScreenLayers.length > 0),
        [o, d] = (0, M.ww)([T.M.GAME_SERVER_HOSTING_NEW_BADGE], t),
        c = o === T.M.GAME_SERVER_HOSTING_NEW_BADGE,
        [u, m] = (0, M.ww)(i || l || s || !c ? [] : [T.M.GAME_SERVER_HOSTING_NEW_COACHMARK], t),
        g = a.useCallback(
            (e) => {
                (d(e), m(e));
            },
            [d, m],
        ),
        A = a.useCallback(() => {
            (g(w.i.USER_DISMISS), (0, P.pX)(V.BVt.CHANNEL(t, H.VV.GAME_SERVERS)));
        }, [t, g]),
        p = a.useRef(null),
        C = u === T.M.GAME_SERVER_HOSTING_NEW_COACHMARK,
        f = a.useCallback(() => (0, r.jsx)(z.mn, { channelRowRef: p, guildId: t, markAsDismissed: g }), [t, g]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(O.G, {
                ref: p,
                id: `game-server-${t}`,
                renderIcon: (e) =>
                    (0, r.jsx)(D.GameControllerIcon, { size: "md", className: e, color: "currentColor" }),
                text: k.intl.string(B.default.vCzwM7),
                selected: n,
                onClick: A,
                trailing: c ? (0, r.jsx)(U.E, { type: "new", variant: "primary" }) : null,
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
        i = (0, h.bG)([en.A], () => en.A.can(V.xBc.KICK_MEMBERS, t)),
        l = (0, h.bG)([Q.A], () => Q.A.getSubmittedGuildJoinRequestTotal(t.id)),
        s = i ? (l ?? 0) : 0;
    a.useEffect(() => {
        i &&
            t.features.has(V.GuildFeatures.MEMBER_VERIFICATION_GATE_ENABLED) &&
            t.features.has(V.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL) &&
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
    em = n(480749),
    eg = n(760360);
function eA(e) {
    let t,
        n,
        { targetElementRef: i, guildName: l, isAdmin: s, isPublished: a, onCheckItOut: o, onDismiss: d } = e;
    return (
        s
            ? a
                ? ((t = k.intl.string(eg.default.EIuDzZ)), (n = k.intl.string(eg.default.ev0nwK)))
                : ((t = k.intl.string(eg.default.O2eErX)), (n = k.intl.string(eg.default["5W7HIh"])))
            : ((t = k.intl.string(eg.default.PE4Cid)),
              (n = k.intl.formatToPlainString(eg.default.Uf5Ve7, { serverName: l }))),
        (0, r.jsx)(eh.A, {
            targetElementRef: i,
            title: t,
            body: n,
            graphic: {
                type: "rive",
                rive: em.f,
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
var ep = n(151098);
function eC(e) {
    let { guild: t, selected: i } = e,
        l = (0, eo.A)(),
        [s, o] = (0, M.kn)(l ? [] : [T.M.GUILD_SPACE_COACHMARK], { bypassAutoDismiss: !0 }),
        d = s === T.M.GUILD_SPACE_COACHMARK,
        [c] = (0, M.kn)([T.M.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT], { bypassAutoDismiss: !0 }),
        u = c === T.M.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT || d,
        h = a.useRef(null),
        m = (0, eu.mN)(t),
        g = t.guildSpaceSettings?.publish_status === ed.B.PUBLISHED,
        A = a.useCallback(() => {
            (o(w.i.USER_DISMISS),
                i || (0, ec.jb)(t.id, ec.Rk.CHANNEL_LIST),
                (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.GUILD_SPACE)));
        }, [t.id, o, i]),
        p = a.useCallback(() => {
            (o(w.i.TAKE_ACTION),
                i || (0, ec.jb)(t.id, ec.Rk.COACHMARK),
                (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.GUILD_SPACE)));
        }, [t.id, o, i]),
        C = a.useCallback(() => {
            o(w.i.USER_DISMISS);
        }, [o]),
        f = a.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, j.mM)(async () => {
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
        E = u ? (0, r.jsx)(U.E, { type: "new", variant: "primary" }) : null,
        _ =
            m && !g
                ? (0, r.jsxs)("div", {
                      className: ep.c,
                      children: [
                          (0, r.jsx)("div", {
                              className: Y.Xs,
                              children: (0, r.jsx)(L.m, {
                                  text: k.intl.string(k.t.R9GHya),
                                  position: "top",
                                  children: (0, r.jsx)(v.D, {
                                      onClick: f,
                                      "aria-label": k.intl.string(k.t.R9GHya),
                                      children: (0, r.jsx)(R.XSmallIcon, {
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
                className: er()({ [Y.Ki]: m }),
                id: `guild-space-tab-${t.id}`,
                renderIcon: (e) => (0, r.jsx)(ea.HomeIcon, { size: "md", color: "currentColor", className: e }),
                text: k.intl.string(k.t["04IVMq"]),
                selected: i,
                onClick: A,
                trailing: _,
            }),
            d
                ? (0, r.jsx)(eA, {
                      targetElementRef: h,
                      guildName: t.name,
                      isAdmin: m,
                      isPublished: g,
                      onCheckItOut: p,
                      onDismiss: C,
                  })
                : null,
        ],
    });
}
var ef = n(581007),
    eE = n(522435),
    e_ = n(814255),
    eI = n(548036),
    ex = n(406997),
    eS = n(395504),
    eN = n(172218),
    eb = n(695366),
    eG = n(104510),
    ey = n(544048),
    eT = n(533993),
    ej = n(379229),
    eL = n(482487),
    ev = n(836944),
    eR = n(828162),
    eU = n(517352),
    eD = n(641436),
    eM = n(556406),
    eO = n(247806);
function eP(e) {
    let { indicator: t } = e;
    if (null == t) return null;
    switch (t.type) {
        case ej.cD.WARNING:
            return (0, r.jsx)(eb.CircleErrorIcon, { color: m.A.colors.STATUS_WARNING, size: "sm" });
        case ej.cD.UNREAD:
            return (0, r.jsx)($.hV, { count: t.count });
        default:
            return null;
    }
}
let eV = { animation: { BEG: 0, END: 75 }, LOOP: { BEG: 76, END: 376 } },
    eH = a.memo(function (e) {
        let { guildId: t, selected: i } = e,
            l = (0, ev.Ay)(t),
            { showHighlight: s, markAsDismissed: o } = (function () {
                let e = (0, eD.uF)(eU.oW.GUILD_BOOST_TAB_BANNER),
                    t = null != e,
                    [n, i] = (0, M.Cc)(t ? T.M.GUILD_BOOST_TAB_HIGHLIGHT : null, e?.promotionId ?? "");
                return { showHighlight: n === T.M.GUILD_BOOST_TAB_HIGHLIGHT, markAsDismissed: i };
            })(),
            { showNewBadgeOnRow: d, dismissNewBadgeIfShown: c } = (0, eL.A)(
                t,
                l?.indicator != null || l?.popout != null,
            ),
            u = a.useCallback(() => {
                (c(),
                    (0, eT.Zm)(t),
                    (0, eR.A)(t, N.A.GUILD_POWERUPS_CHANNEL_LIST_ROW),
                    l?.popout?.markAsDismissed(w.i.INDIRECT_ACTION));
            }, [t, c, l]),
            [m, g] = a.useState(!1),
            A = (0, eN.K)(g, 0),
            p = (0, j.re)(j.DX),
            C = (0, h.bG)([X.A], () => X.A.hasLayers()),
            f = (0, K.xr)((e) => e.fullScreenLayers.length > 0),
            E = !m || p || C || f,
            _ = a.useCallback(() => {
                if (l?.popout == null || E) return null;
                switch (l?.popout?.type) {
                    case ej.o.LEVEL_REACHED:
                        return (0, r.jsx)(z.HW, { guildId: t, channelRowRef: A, ...l.popout });
                    case ej.o.PERKS_AVAILABLE:
                        return (0, r.jsx)(z.UB, { guildId: t, channelRowRef: A, ...l.popout });
                    case ej.o.PERKS_PURCHASABLE:
                        return (0, r.jsx)(z.lw, { guildId: t, channelRowRef: A, ...l.popout });
                    case ej.o.NEW_PERK_AVAILABLE:
                        return (0, r.jsx)(z.bo, { guildId: t, channelRowRef: A, ...l.popout });
                    case ej.o.BOOST_TO_UNLOCK:
                        return (0, r.jsx)(z.Gw, { guildId: t, channelRowRef: A, ...l.popout });
                    case ej.o.GAME_SERVER_HOSTING_AVAILABLE:
                    case ej.o.GAME_SERVER_HOSTING_GUILD_ELIGIBLE:
                        return (0, r.jsx)(z.jz, { guildId: t, channelRowRef: A, ...l.popout });
                    case ej.o.GAME_SERVER_NEW_GAMES:
                        return (0, r.jsx)(z.YX, { guildId: t, channelRowRef: A, ...l.popout });
                    default:
                        return (0, r.jsx)("div", {});
                }
            }, [t, l?.popout, A, E]);
        a.useEffect(() => {
            i && s && o(w.i.AUTO_DISMISS);
        }, [i, s, o]);
        let I = l?.popout != null || s,
            [x, S] = a.useState(null);
        a.useEffect(() => {
            I || S(null);
        }, [I]);
        let b = a.useCallback((e) => {
            S(e);
        }, []);
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(O.G, {
                    ref: A,
                    className: eO.kL,
                    id: `skill-trees-${t}`,
                    renderIcon: (e) => (0, r.jsx)(eG.BoostGemIcon, { size: "md", className: e, color: "currentColor" }),
                    background:
                        I &&
                        (0, r.jsx)("div", {
                            className: eO.Fi,
                            children: (0, r.jsx)(ey.t, {
                                nextScene: null == x ? "animation" : "LOOP",
                                className: eO.UU,
                                sceneSegments: eV,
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
                        ? (0, r.jsx)(U.E, { type: "new", variant: "primary" })
                        : (0, r.jsx)(eP, { indicator: l?.indicator }),
                }),
                _(),
            ],
        });
    });
var ew = n(156150),
    eB = n(717421),
    ek = n(834730),
    eF = n(442433),
    eY = n(230135),
    eW = n(73153);
let eK = {};
class ez extends h.Ay.PersistedStore {
    static displayName = "GuildBoostingProgressBarPersistedStore";
    static persistKey = "PremiumGuildProgressBarPersistedStore";
    initialize(e) {
        null != e && (eK = e);
    }
    getState() {
        return eK;
    }
    getCountForGuild(e) {
        return eK[e];
    }
}
let eX = new ez(eW.h, {
    APPLIED_GUILD_BOOST_COUNT_UPDATE: function (e) {
        let { guildId: t, premiumCount: n } = e;
        eK = { ...eK, [t]: n };
    },
    APPLIED_GUILD_BOOST_COUNT_RESET: function () {
        eK = {};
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
                (0, r.jsx)(ew.animated.div, { className: er()(eZ.qB, { [eZ.mu]: d <= 5 }), style: u }),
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
            (0, eR.A)(t.id, N.A.GUILD_BOOSTING_SIDEBAR_DISPLAY);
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
    return (0, r.jsx)(v.D, {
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
    e7 = n(734057),
    e9 = n(607567),
    e5 = n(403362),
    e8 = n(996439),
    e4 = n(661191),
    te = n(63995),
    tt = n(597886);
function tn(e) {
    let { voiceState: t, userNick: n, user: i } = e,
        l = (0, e9.hz)(t, n);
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
    tm = n(334736),
    tg = n(3026),
    tA = n(43990),
    tp = n(499373),
    tC = n(559106),
    tf = n(847374),
    tE = n(285796),
    t_ = n(983851),
    tI = n(914430),
    tx = n(47167),
    tS = n(485947),
    tN = n(970853),
    tb = n(93055),
    tG = n(349828),
    ty = n(646580),
    tT = n(924985),
    tj = n(71393),
    tL = n(543465),
    tv = n(551851),
    tR = n(391507);
function tU(e) {
    e.stopPropagation();
}
function tD(e) {
    let { label: t, onClick: n, tabIndex: i } = e;
    return (0, r.jsx)(L.m, {
        text: t,
        children: (0, r.jsx)(v.D, {
            className: er()(tR.c9, tR.ih),
            onClick: n,
            tabIndex: i,
            role: "button",
            "aria-label": t,
            children: (0, r.jsx)(tp.PlusMediumIcon, { size: "xs", color: "currentColor", className: tR.hs }),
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
                hideIcon: m,
                children: g,
            } = e,
            A = (0, h.bG)([tL.Ay], () => tL.Ay.isChannelMuted(i.getGuildId(), i.id)),
            p = (0, h.bG)([tT.A], () => tT.A.isCollapsed(i.id)),
            C = (0, h.bG)([en.A], () => en.A.can(V.xBc.MANAGE_CHANNELS, i)),
            f = (0, tx.Ay)(i);
        t = null != u ? (d > u ? tR.mU : tR.TR) : tR.fx;
        let E = a.useCallback(() => {
                p ? (0, tI.fh)(i.id) : (0, tI.Gv)(i.id);
            }, [i.id, p]),
            _ = a.useCallback(
                (e) => {
                    if ("null" !== i.id) {
                        let t = tj.A.getGuild(i.getGuildId());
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
            I = a.useCallback(() => {
                let e = i.type === V.rbe.GUILD_CATEGORY ? null : i.type,
                    t = i.getGuildId();
                null != t &&
                    (0, j.mM)(async () => {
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
                            n.e(833636),
                            n.e(851359),
                            n.e(608),
                            n.e(298107),
                            n.e(258709),
                            n.e(819193),
                            n.e(507775),
                            n.e(637038),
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
                let n = (0, h.bG)([e2.A], () => e2.A.autoAddThreadsMode === tG.AK),
                    { isAtLimit: i } = (0, tb.ft)();
                return n &&
                    i &&
                    null != t &&
                    (0, e6.ai)(e.getGuildId()) &&
                    e.type === V.rbe.GUILD_CATEGORY &&
                    t.trim().toLowerCase() === tG.A.toLowerCase()
                    ? { label: k.intl.string(ty.default.WsUrMD), tooltip: k.intl.string(ty.default.dW9Kov) }
                    : null;
            })(i, f),
            S = (0, tN.A)(i);
        null == S && C && !o && (S = { label: k.intl.string(k.t["fUYU+j"]), perform: I });
        let { role: N, tabIndex: b, ...G } = (0, c.rm)(i.id),
            y = a.useRef(null),
            T = a.useRef(null),
            R = (0, r.jsxs)("li", {
                className: t,
                "data-dnd-name": f,
                children: [
                    (0, r.jsx)(tC.vN, {
                        focusTarget: y,
                        ringTarget: T,
                        offset: { left: 4, right: 4 },
                        children: (0, r.jsxs)("div", {
                            ref: T,
                            className: er()(tR.Ki, tR.iE, { [tR.yZ]: p, [tR.SU]: A, [tR.vk]: !0 }),
                            onContextMenu: _,
                            children: [
                                (0, r.jsxs)(v.D, {
                                    innerRef: y,
                                    className: tR.rb,
                                    tabIndex: b,
                                    ...G,
                                    onClick: E,
                                    "aria-label": k.intl.formatToPlainString(k.t.y5l3J2, { categoryName: f }),
                                    "aria-expanded": !p,
                                    focusProps: { enabled: !1 },
                                    children: [
                                        (0, r.jsx)(tS.A, {
                                            className: tR.UU,
                                            children: (0, r.jsx)(tg.A, { children: f }),
                                        }),
                                        null != x
                                            ? (0, r.jsx)("span", {
                                                  className: tR.qS,
                                                  children: (0, r.jsx)(L.m, {
                                                      asContainer: !0,
                                                      text: x.tooltip,
                                                      children: (0, r.jsx)(U.E, {
                                                          type: { text: x.label },
                                                          variant: "secondary",
                                                      }),
                                                  }),
                                              })
                                            : null,
                                        m
                                            ? null
                                            : (0, r.jsx)(tf.ChevronSmallDownIcon, {
                                                  size: "md",
                                                  color: "currentColor",
                                                  className: tR.Kk,
                                              }),
                                    ],
                                }),
                                (0, r.jsx)("div", {
                                    onClick: tU,
                                    className: tR.Y_,
                                    children:
                                        null != S
                                            ? (0, r.jsx)(tD, { label: S.label, onClick: S.perform, tabIndex: b })
                                            : null,
                                }),
                            ],
                        }),
                    }),
                    g,
                ],
            });
        return null != s && null != l ? s(l(R)) : R;
    }),
    tO = (0, x.a)(tM),
    tP = a.memo(function (e) {
        let { name: t, onDismiss: n, className: i } = e;
        return (0, r.jsx)("li", {
            className: er()(i, tR.fx),
            children: (0, r.jsxs)("div", {
                className: er()(tR.Ki, tR._V),
                children: [
                    (0, r.jsx)("div", {
                        className: tR.rb,
                        children: (0, r.jsx)(tS.A, { className: tR.UU, children: (0, r.jsx)(tg.A, { children: t }) }),
                    }),
                    null != n
                        ? (0, r.jsx)(L.m, {
                              asContainer: !0,
                              ariaHidden: !0,
                              text: k.intl.string(k.t["5qNmsU"]),
                              children: (0, r.jsx)(v.D, {
                                  className: tR.r,
                                  onClick: n,
                                  "aria-label": k.intl.formatToPlainString(k.t["fS+WZ0"], { categoryName: t }),
                                  children: (0, r.jsx)(tE.CircleXIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: tR.X8,
                                  }),
                              }),
                          })
                        : null,
                ],
            }),
        });
    }),
    tV = a.memo(function (e) {
        let { category: t } = e,
            n = (0, h.bG)([tv.A], () => tv.A.isVoiceCategoryCollapsed(t.guild.id)),
            i = a.useCallback(() => {
                var e, i;
                n
                    ? ((e = t.guild.id), eW.h.dispatch({ type: "VOICE_CATEGORY_EXPAND", guildId: e, expand: !0 }))
                    : ((i = t.guild.id), eW.h.dispatch({ type: "VOICE_CATEGORY_COLLAPSE", guildId: i, expand: !1 }));
            }, [t.guild.id, n]);
        return (0, r.jsx)("div", {
            className: tR.oA,
            children: (0, r.jsx)(tA.$, {
                variant: "secondary",
                fullWidth: !0,
                onClick: i,
                icon: t_.VoiceNormalIcon,
                text: n ? k.intl.string(k.t["/eB9Bg"]) : k.intl.string(k.t.Q2gPWl),
            }),
        });
    }),
    tH = a.memo(function (e) {
        let { category: t, channel: n } = e,
            i = (0, h.bG)([tv.A], () => tv.A.isVoiceCategoryCollapsed(t.guild.id));
        return i || null == n || n.record.type === V.rbe.GUILD_CATEGORY
            ? i
                ? (0, r.jsx)("li", {
                      className: tR.fx,
                      children: (0, r.jsx)("div", {
                          className: er()(tR.Ki, tR._V),
                          children: (0, r.jsx)(tS.A, {
                              className: tR.UU,
                              children: (0, r.jsx)(tg.A, { children: k.intl.string(k.t["V/u9Dy"]) }),
                          }),
                      }),
                  })
                : null
            : (0, r.jsx)("div", { style: { height: 16 } });
    }),
    tw = a.memo(function (e) {
        let { channel: t } = e,
            n = (0, tx.Ay)(t);
        return (0, r.jsx)("li", {
            className: tR.fx,
            children: (0, r.jsx)("div", {
                className: er()(tR.Ki, tR._V),
                children: (0, r.jsx)(tS.A, { className: tR.UU, children: (0, r.jsx)(tg.A, { children: n }) }),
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
            if (n.features.has(V.GuildFeatures.HUB)) return null;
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
                children: [(0, r.jsx)("div", { className: tY.ts }), (0, r.jsx)(tH, { category: e, channel: n })],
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
var tK = n(104171),
    tz = n(186369),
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
        return null == i ? null : (0, r.jsx)(tV, { category: i });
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
            { hasDivider: u, canHaveVoiceSummary: m } = a.useMemo(() => tZ(n, c, t), [n, c, t, i]),
            g = a.useMemo(() => (1 === t ? null : n.getCategoryFromSection(t)), [n, t, i]),
            A = (0, eS.jN)(s),
            { enableWaveformIcon: p } = (0, tz.b)(s, "ChannelListSectionFooter"),
            C = (0, h.yK)(
                [tL.Ay],
                () => {
                    if (null == g || !g.isCollapsed || !m) return [];
                    let e = g.getChannelRecords(),
                        t = [];
                    for (let n of e) {
                        if (!n.isGuildVocal()) continue;
                        let e = tL.Ay.isChannelOrParentOptedIn(s, n.id);
                        (!A || e) && t.push(n);
                    }
                    return t;
                },
                [g, m, s, A],
            ),
            f = a.useMemo(
                () => (0, tq.fK)({ channels: C, selectedChannelId: o, selectedVoiceChannelId: d, voiceStates: l }),
                [C, o, d, l],
            );
        if (t === n.voiceChannelsSectionNumber) return (0, r.jsx)(tQ, { guildChannels: n, guildChannelsVersion: i });
        let E = u ? (0, r.jsx)("div", { className: tY.ts }) : null;
        return m && 0 !== f.length
            ? (0, r.jsxs)(r.Fragment, {
                  children: [
                      (0, r.jsx)("div", {
                          className: tY.qz,
                          children: (0, r.jsx)(tK.Ay, {
                              renderIcon: !0,
                              users: f,
                              max: 8,
                              showUserPopout: !0,
                              guildId: s,
                              renderLeadingIcon: p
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
    t6 = n(513425),
    t7 = n(722701),
    t9 = n(811587),
    t5 = n(731084),
    t8 = n(966507),
    t4 = n(751841),
    ne = n(381991),
    nt = n(845079),
    nn = n(738601),
    ni = n(802645),
    nl = n(800202),
    ns = n(640302),
    nr = n(817784),
    na = n(672812),
    no = n(512656),
    nd = n(447199),
    nc = n(583114),
    nu = n(162052);
let nh = { transform: "rotateX(180deg) translateY(-9px)" };
function nm(e) {
    let { projectId: t } = e,
        { label: n, detail: i } = (function (e) {
            let {
                    activity: t,
                    compacting: n,
                    retry: i,
                    saving: l,
                    publishing: s,
                    publishAdds: r,
                } = (0, h.cf)(
                    [t6.A, t7.A],
                    () => ({
                        activity: t6.A.getThinkingActivity(e),
                        compacting: t6.A.isCompacting(e),
                        retry: t6.A.getModelRetry(e),
                        saving: t6.A.isSaving(e),
                        publishing: t7.A.getPublishStatus(e)?.publishing === !0,
                        publishAdds: (0, t9.fc)(t7.A.getPublishStatus(e), t7.A.getPublishAdds(e)),
                    }),
                    [e],
                ),
                o = (0, t8.A)(i),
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
        title: null != i ? n : void 0,
        body: i ?? n,
        lineClamp: 4,
        position: "right",
        ariaHidden: !0,
        children: (0, r.jsx)("div", {
            className: Y.yW,
            "aria-hidden": !0,
            children: (0, r.jsx)(t2.y, { type: t2.t.SPINNING_CIRCLE_SIMPLE, className: no.u1, itemClassName: no.pu }),
        }),
    });
}
function ng(e) {
    let { projectId: t, guildId: n, selected: i } = e,
        l = k.intl.string(nr.default.bWzWw9),
        s = a.useCallback(
            (e) => {
                (e.stopPropagation(), (0, ni.tb)(t), i && (0, P.pX)((0, t4.EB)(n)));
            },
            [t, n, i],
        );
    return (0, r.jsx)(L.m, {
        text: l,
        ariaHidden: !0,
        children: (0, r.jsx)(v.D, {
            className: Y.Xs,
            onClick: s,
            "aria-label": l,
            children: (0, r.jsx)(R.XSmallIcon, { size: "xs", color: "currentColor", className: Y.gE }),
        }),
    });
}
let nA = a.memo(function (e) {
    let { project: t, guildId: i, isLast: l, selected: s } = e,
        o = t.id,
        d = (0, nn.yX)(o),
        u = "working" === d,
        h = "unread" === d && !s,
        { role: m, ...g } = (0, c.rm)(`conjure-project-${o}`),
        A = a.useRef(null),
        p = a.useCallback(() => (0, ne.A)(o, "project_list"), [o]),
        { onContextMenu: C, importInput: f } = (function (e, t) {
            let i = e.id,
                { onExport: l, onImport: s, importInput: o } = (0, nl.A)(e);
            return {
                onContextMenu: a.useCallback(
                    (e) => {
                        (0, eF.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(304350),
                                n.e(365910),
                                n.e(763096),
                                n.e(916758),
                                n.e(356664),
                                n.e(741111),
                                n.e(984105),
                                n.e(414712),
                                n.e(356675),
                                n.e(528384),
                                n.e(443643),
                                n.e(886913),
                                n.e(381821),
                                n.e(807476),
                                n.e(967874),
                                n.e(899202),
                                n.e(736621),
                                n.e(570226),
                                n.e(117928),
                                n.e(753376),
                                n.e(642761),
                                n.e(702998),
                                n.e(916519),
                                n.e(36509),
                                n.e(744595),
                                n.e(385540),
                                n.e(241989),
                                n.e(123978),
                                n.e(778822),
                                n.e(791235),
                                n.e(17284),
                            ]).then(n.bind(n, 920394));
                            return () => (0, r.jsx)(e, { projectId: i, guildId: t, onExport: l, onImport: s });
                        });
                    },
                    [i, t, l, s],
                ),
                importInput: o,
            };
        })(t, i),
        E = [t.name, u ? k.intl.string(nr.default["Y8pS+n"]) : h ? k.intl.string(nr.default["N+3Pzk"]) : null]
            .filter((e) => null != e)
            .join(", ");
    return (0, r.jsxs)("li", {
        role: m,
        className: er()(Y.fx, no.nM, { [Y.wH]: s }),
        children: [
            (0, r.jsx)(ns.Ss, {}),
            l ? null : (0, r.jsx)(ns.Ss, { inverted: !0, style: nh }),
            h ? (0, r.jsx)("div", { className: er()(na.gy, na.WS, no.gy) }) : null,
            (0, r.jsx)(tC.vN, {
                focusTarget: A,
                ringTarget: A,
                offset: { top: 2, bottom: 2, right: 4 },
                children: (0, r.jsx)("div", {
                    className: er()(Y.Ki, na.iE, na.ZS, { [na.J1]: s, [na.V2]: h }),
                    children: (0, r.jsx)(v.D, {
                        ...g,
                        innerRef: A,
                        className: na.nf,
                        onClick: p,
                        onContextMenu: C,
                        "aria-label": E,
                        focusProps: { enabled: !1 },
                        children: (0, r.jsxs)("div", {
                            className: na.Y5,
                            children: [
                                (0, r.jsx)(nt.A, { project: t, size: "header" }),
                                (0, r.jsx)(ek.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    className: na.UU,
                                    children: (0, r.jsx)(tg.A, {
                                        "aria-hidden": !0,
                                        className: u ? nu.Hz : void 0,
                                        children: t.name,
                                    }),
                                }),
                                (0, r.jsxs)("div", {
                                    className: na.Y_,
                                    children: [
                                        u ? (0, r.jsx)(nm, { projectId: o }) : null,
                                        (0, r.jsx)(ng, { projectId: o, guildId: i, selected: s }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
            f,
        ],
    });
});
function np(e) {
    let { guildId: t, projects: n } = e,
        i = (0, t4.Xj)((0, t1.zy)().pathname);
    return 0 === n.length
        ? null
        : (0, r.jsx)("li", {
              className: nd.k,
              children: (0, r.jsxs)("ul", {
                  role: "group",
                  "aria-label": k.intl.string(nr.default.e81UDK),
                  children: [
                      (0, r.jsx)("div", { className: nc.eh }),
                      n.map((e, l) =>
                          (0, r.jsx)(
                              nA,
                              { project: e, guildId: t, isLast: l === n.length - 1, selected: e.id === i },
                              e.id,
                          ),
                      ),
                  ],
              }),
          });
}
var nC = n(152367),
    nf = n(260498),
    nE = n(309010);
function n_(e) {
    let { guild: t, selected: n } = e,
        i = (0, h.bG)([nf.Ay], () => nf.Ay.getSelectedProjectId(t.id), [t.id]),
        l = (0, h.bG)([nE.Ay], () => nE.Ay.getChannelId(), []),
        s = (0, h.bG)([td.A], () => td.A.getGuildId(), []);
    return (0, r.jsx)(O.G, {
        id: `conjure-${t.id}`,
        renderIcon: (e) =>
            (0, r.jsx)(nC.MagicWandIcon, {
                size: "custom",
                color: "currentColor",
                width: 20,
                height: 20,
                className: e,
            }),
        text: k.intl.string(nr.default.uk6jhJ),
        selected: n,
        onClick: () => {
            let e = l === H.VV.CONJURE && s === t.id;
            (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.CONJURE, null == i || e ? null : i));
        },
    });
}
var nI = n(557534),
    nx = n(166444),
    nS = n(790782);
let nN = (0, x.a)(function (e) {
    let {
            guild: t,
            selectedChannelId: i,
            position: l,
            disableManageChannels: s,
            sorting: o,
            sortingType: d,
            sortingPosition: c,
            connectChannelDragSource: u,
            connectChannelDropTarget: m,
            tabIndex: g,
        } = e,
        A = (0, h.bG)([e7.A, to.A], () => {
            let e = to.A.getDirectoryChannelIds(t.id);
            return 0 === e.length ? null : e7.A.getChannel(e[0]);
        }),
        p = (0, h.bG)([e7.A], () => e7.A.getChannel(A?.parent_id)),
        C = i === A?.id,
        f = (0, tx.Ay)(A),
        E = (0, h.bG)([en.A], () =>
            null != p ? en.A.can(V.xBc.MANAGE_CHANNELS, p) : null != t && en.A.can(V.xBc.MANAGE_CHANNELS, t),
        ),
        _ = a.useCallback(
            (e) => {
                null != A &&
                    (0, eF.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(430997),
                            n.e(379995),
                            n.e(729559),
                        ]).then(n.bind(n, 994058));
                        return (t) => (0, r.jsx)(e, { ...t, channel: A });
                    });
            },
            [A],
        );
    if (null == A) return null;
    let I = (0, nI.O6)(l, c),
        x = (0, nI.h$)(A, o, d),
        S = (0, r.jsx)("div", {
            className: er()(I, { [Y.r9]: x, [Y.wH]: C }),
            "data-dnd-name": f,
            children: (0, r.jsxs)(nx.Ay, {
                className: Y.Ki,
                channel: A,
                guild: t,
                selected: C,
                onContextMenu: _,
                forceInteractable: !0,
                resolvedUnreadSetting: nS.e.ONLY_MENTIONS,
                children: [
                    (0, r.jsx)(nI.gQ, { channel: A, tabIndex: g }),
                    (0, r.jsx)(nI.Jd, { channel: A, disableManageChannels: s, tabIndex: g }),
                ],
            }),
        });
    return (E && (S = m(u(S))), S);
});
var nb = n(34188),
    nG = n(812095),
    ny = n(871123),
    nT = n(733391),
    nj = n(832163),
    nL = n(831024),
    nv = n(44724),
    nR = n(849134),
    nU = n(770178),
    nD = n(307076);
let nM = 50;
function nO(e) {
    let { children: t, ref: n } = e,
        [i, l] = a.useState(-1),
        s = a.useCallback((e) => {
            l(e.contentRect.width);
        }, []),
        o = (0, nU.w)(s, [], { fireOnMount: !0 }),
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
        m = a.useMemo(
            () =>
                t(
                    (0, r.jsx)(ew.animated.div, {
                        className: nD.q,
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
            className: nD.i,
            onMouseEnter: u,
            onMouseLeave: h,
            onFocus: u,
            onBlur: h,
            ref: o,
            style: { "--custom-shine-dimensions": "240px", "--custom-shine-rotated-dimensions-delta": `${nM}px` },
            children: m,
        })
    );
}
var nP = n(371794),
    nV = n(240248),
    nH = n(998218),
    nw = n(427797);
let nB = a.memo(function (e) {
    let { guild: t, selected: i } = e,
        l = a.useRef(null),
        s = a.useRef(null),
        o = (0, j.Rv)(),
        d = (0, h.bG)([X.A], () => X.A.hasLayers()),
        c = (0, K.xr)((e) => e.fullScreenLayers.length > 0);
    a.useEffect(() => {
        (0, nT.Kh)(t.id);
    }, [t.id]);
    let u = (0, h.bG)([nj.A], () => nj.A.getAnnouncement(t.id)),
        m = u?.state === "success" ? u.announcement : void 0,
        [g, A] = (0, M.x_)(T.M.GAME_SHOP_NEW_BADGE, t.id, m?.id ?? "", void 0, !0),
        p = g === T.M.GAME_SHOP_NEW_BADGE && null != m,
        C = (0, ny.nY)(t.id),
        f = (0, nL.u)({ surface: "storefront_badge", applicationId: C }),
        E = f?.tooltip,
        _ = null;
    (p && (_ = k.intl.string(k.t.y2b7CA)), null != f && (_ = f.text));
    let [I, x] = (0, M.x_)(T.M.GAME_SHOP_NEW_DROP_POPOVER, t.id, m?.id ?? ""),
        S = I === T.M.GAME_SHOP_NEW_DROP_POPOVER && null != m;
    a.useEffect(() => {
        i && (p && A(w.i.INDIRECT_ACTION), S && x(w.i.INDIRECT_ACTION));
    }, [A, x, i, p, S]);
    let N = a.useCallback(() => {
            (A(w.i.TAKE_ACTION), x(w.i.TAKE_ACTION));
            let e = (0, ny.mq)(t.id),
                n = nj.A.getStorefrontState(e)?.activePage ?? 0;
            (0, P.pX)(V.BVt.CHANNELS_GAME_SHOP(t.id, n));
        }, [t.id, A, x]),
        b = a.useCallback(() => {
            (0, nv.X)({ guildId: t.id, forceFetch: S });
        }, [t.id, S]),
        G = a.useCallback(() => {
            x(w.i.USER_DISMISS);
        }, [x]),
        y = a.useCallback(
            (e) => {
                null != t &&
                    (0, eF.L3)(e, async () => {
                        let { default: e } = await n.e(899523).then(n.bind(n, 41614));
                        return (n) => (0, r.jsx)(e, { ...n, guild: t });
                    });
            },
            [t],
        ),
        v = a.useCallback(() => {
            l.current?.onMouseEnter(null, 500);
        }, [l]),
        R = a.useMemo(() => {
            if (null == _) return null;
            let e = (0, r.jsx)(U.E, { type: { text: _ }, variant: "primary" });
            return null != E ? (0, r.jsx)(L.m, { asContainer: !0, text: E, children: e }) : e;
        }, [_, E]),
        D = a.useCallback(
            (e) =>
                (0, r.jsx)(O.G, {
                    background: (0, r.jsx)("div", { className: nw.D }),
                    innerClassName: nw.Z,
                    ref: s,
                    id: `game-shop-${t.id}`,
                    renderIcon: (e) =>
                        (0, r.jsx)(nb.ShopIcon, {
                            size: "custom",
                            color: "currentColor",
                            width: 20,
                            height: 20,
                            className: e,
                        }),
                    text: (0, r.jsx)(ek.E, {
                        variant: "body-md/medium",
                        className: na.UU,
                        children: k.intl.string(k.t.vyaWs7),
                    }),
                    selected: i,
                    onMouseDown: b,
                    onClick: N,
                    onContextMenu: y,
                    trailing: (0, r.jsxs)(r.Fragment, { children: [R, e] }),
                }),
            [t.id, i, b, N, y, R],
        ),
        H = a.useMemo(() => {
            if (null == m) return null;
            switch (m.type) {
                case "guild-application-announcement": {
                    let e =
                            null != m.assetId
                                ? nH.A.toURLSafe((0, nP.YE)(m.applicationId, m.assetId, 256, "webp"))
                                : void 0,
                        t =
                            null != m.backgroundImageAssetId
                                ? nH.A.toURLSafe((0, nP.YE)(m.applicationId, m.backgroundImageAssetId, 256, "webp"))
                                : void 0;
                    if (null == e) return null;
                    return {
                        graphicSource: { type: "sku", imageUrl: e, backgroundImageUrl: t },
                        title: k.intl.string(k.t["7PvvS9"]),
                        body: k.intl.formatToPlainString(k.t["9J4h1a"], { applicationName: m.applicationName }),
                    };
                }
                case "guild-discord-announcement": {
                    let { videoAssetFullyQualifiedURL: e, assetFullyQualifiedURL: t } = m;
                    if ((0, nV.uJ)(e) && (0, nV.uJ)(t)) return null;
                    return {
                        graphicSource: (0, nV.uJ)(e) ? { type: "asset", src: t } : { type: "video", src: e },
                        title: m.popoverTitle,
                        body: (0, nG.M)(m.popoverBody),
                        actionLabel: m.popoverCta,
                    };
                }
                default:
                    return null;
            }
        }, [m]),
        B = a.useCallback(
            () =>
                S && null != H
                    ? (0, r.jsx)(nR.A, {
                          onActionClick: N,
                          onActionMouseDown: b,
                          onRender: v,
                          onRequestClose: G,
                          targetElementRef: s,
                          ...H,
                      })
                    : null,
            [S, H, N, b, v, G],
        );
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nO, { ref: l, children: D }), !o && !d && !c && B()] });
});
var nk = n(164636),
    nF = n(740426),
    nY = n(826673),
    nW = n(591552),
    nK = n(202776),
    nz = n(454058),
    nX = n(217366);
function nq(e) {
    let { guild: t, selected: i } = e,
        l = (0, nK.A)(t),
        s = (0, nY.HX)(T.M.CHANNEL_BROWSER_NEW_BADGE_NUX),
        o = (0, nk.yK)([nz.A], () =>
            Array.from(nz.A.getNewChannelIds(t.id)).filter((e) => nz.A.shouldIndicateNewChannel(t.id, e)),
        ),
        d = (0, nk.bG)([nX.Ay], () => nX.Ay.hasUnread(t.id, nS.P.GUILD_ONBOARDING_QUESTION)),
        c = o.length > 2,
        u = (0, nk.bG)([nW.A, nX.Ay], () => {
            let e = nW.A.lastFetchedAt(t.id),
                n = nX.Ay.lastMessageId(t.id, nS.P.GUILD_ONBOARDING_QUESTION);
            if (null == n) return !1;
            let i = e4.default.extractTimestamp(n);
            return null != e && e > i;
        }),
        h = a.useCallback(() => {
            (0, P.pX)(V.BVt.CHANNEL(t.id, l ? H.VV.CUSTOMIZE_COMMUNITY : H.VV.CHANNEL_BROWSER));
        }, [t.id, l]),
        m = a.useCallback(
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
        g = null;
    return (
        (s && !d && !c) || i || u || (g = (0, r.jsx)(U.E, { type: "new", variant: "primary" })),
        (0, r.jsx)(O.G, {
            id: `channels-${t.id}`,
            renderIcon: (e) =>
                (0, r.jsx)(nF.ChannelListMagnifyingGlassIcon, { size: "md", color: "currentColor", className: e }),
            text: l ? k.intl.string(k.t.h9mGOP) : k.intl.string(k.t.et6wav),
            selected: i,
            onClick: h,
            onContextMenu: m,
            trailing: g,
        })
    );
}
var nJ = n(855473);
function n$(e) {
    let { guild: t, selected: n } = e;
    return (0, r.jsx)(O.G, {
        id: `home-tab-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(nJ.SignPostIcon, { size: "md", color: "currentColor", className: e }),
        text: k.intl.string(k.t.VbpLyU),
        selected: n,
        onClick: function () {
            (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.GUILD_HOME));
        },
    });
}
var nZ = n(534514),
    nQ = n(5373),
    n0 = n(701785),
    n1 = n(65995),
    n3 = n(195702);
function n2(e, t) {
    return (0, r.jsx)(ek.E, { variant: "body-xs/semibold", color: "text-default", children: e }, t);
}
let n6 = a.memo(function (e) {
    let { guild: t } = e,
        n = (0, h.bG)([n0.h], () => n0.h.getNewMemberActions(t.id), [t.id]),
        i = (0, h.bG)([n1.A], () => n1.A.getCompletedActions(t.id)),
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
                  (0, r.jsxs)(v.D, {
                      ...o,
                      role: "button",
                      focusProps: { offset: { right: 4 } },
                      className: n3.G9,
                      onClick: function () {
                          (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.GUILD_HOME));
                      },
                      children: [
                          (0, r.jsxs)("div", {
                              className: n3.A1,
                              children: [
                                  (0, r.jsx)(nZ.D, {
                                      variant: "heading-xs/semibold",
                                      children: k.intl.string(k.t.SnrR3x),
                                  }),
                                  (0, r.jsxs)("div", {
                                      className: n3.Ib,
                                      children: [
                                          (0, r.jsx)(ek.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              className: n3.Cv,
                                              children: k.intl.format(k.t.eqZ1lW, {
                                                  numberHook: n2,
                                                  total: s.toString(),
                                                  completed: l.toString(),
                                              }),
                                          }),
                                          (0, r.jsx)(eq.A, {
                                              className: n3.UE,
                                              width: 16,
                                              height: 16,
                                              direction: eq.A.Directions.RIGHT,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          (0, r.jsx)(nQ.i, {
                              className: n3.hr,
                              foregroundGradientColor: [
                                  m.A.unsafe_rawColors.GREEN_300.css,
                                  m.A.unsafe_rawColors.GREEN_230.css,
                              ],
                              percent: (l / s) * 100 + 3,
                              animate: !0,
                          }),
                      ],
                  }),
                  (0, r.jsx)("div", { role: "separator", className: n3.yF }),
              ],
          });
});
var n7 = n(581925);
function n9(e) {
    let { guild: t, selected: n } = e;
    return (0, r.jsx)(O.G, {
        id: `official-messages-page-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(n7.StampIcon, { size: "md", color: "currentColor", className: e }),
        text: k.intl.string(k.t.xHEzFh),
        selected: n,
        onClick: function () {
            (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.GUILD_OFFICIAL_MESSAGES));
        },
    });
}
var n5 = n(514179);
function n8(e) {
    let { guild: t, selected: i } = e;
    return (0, r.jsx)(O.G, {
        id: `subscriptions-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(n5.A, { className: e }),
        text: k.intl.string(k.t["KzCF/6"]),
        selected: i,
        onClick: function () {
            (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.ROLE_SUBSCRIPTIONS));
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
var n4 = n(506774),
    ie = n(149468),
    it = n(289397),
    ii = n(486418),
    il = n(575926),
    is = n(440293),
    ir = n(129230),
    ia = n(634654),
    io = n(888918);
function id(e) {
    let { guildId: t, selected: n, handleClick: i } = e,
        l = (0, is.w)(t),
        s = (0, nk.bG)([tj.A], () => tj.A.getGuild(t)),
        a = s?.features.has(V.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE) === !0,
        o = "false" === n4.w.get(ia.bJ, "false"),
        d = (0, nk.bG)([S.Ay], () => S.Ay.useReducedMotion);
    return (0, r.jsx)(O.G, {
        id: `shop-${t}`,
        className: er()(io.A2, { [io.wH]: n, [io.ST]: o }),
        innerClassName: io.LE,
        renderIcon: (e) => (0, r.jsx)(il.h, { width: 20, height: 20, className: er()([e, io.sV]) }),
        text: k.intl.string(k.t.al5EXL),
        selected: n,
        onClick: i,
        trailing: (0, r.jsxs)("div", {
            className: io.ai,
            children: [
                d
                    ? (0, r.jsx)("div", {
                          className: io.Ad,
                          children: (0, r.jsx)(U.E, { type: "new", variant: "primary" }),
                      })
                    : (0, r.jsx)("img", {
                          src: (0, it.n)("server_products/storefront/money.gif"),
                          className: io.TG,
                          alt: "",
                      }),
                n &&
                    (0, r.jsx)(v.D, {
                        className: io.b,
                        onClick: function (e) {
                            (e.stopPropagation(),
                                (0, nY.Dr)(T.M.SERVER_SHOP_PHANTOM_PREVIEW),
                                ir.default.track(V.HAw.GUILD_SHOP_PREVIEW_CLICK, {
                                    ...(0, ie.H$)(t),
                                    action_taken: ia.hN.DISMISS_CHANNEL_ROW,
                                }),
                                (l && a) || (0, P.bG)(V.BVt.CHANNEL(t, to.A.getDefaultChannel(t)?.id)));
                        },
                        "aria-label": k.intl.string(k.t.cpT0Cq),
                        children: (0, r.jsx)(tE.CircleXIcon, { size: "xs", color: "currentColor" }),
                    }),
            ],
        }),
    });
}
function ic(e) {
    let { guild: t, selected: i } = e;
    function l() {
        (n4.w.set(ia.bJ, "true"), (0, P.pX)(V.BVt.CHANNEL(t.id, H.VV.GUILD_SHOP)));
    }
    return (0, ii.P)(t)
        ? (0, r.jsx)(id, { guildId: t.id, selected: i, handleClick: l })
        : (0, r.jsx)(O.G, {
              id: `shop-${t.id}`,
              renderIcon: (e) => (0, r.jsx)(il.h, { width: 20, height: 20, className: e }),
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
var iu = n(308528),
    ih = n(367513),
    im = n(807632),
    ig = n(534890),
    iA = n(262763),
    ip = n(499211),
    iC = n(406704),
    iE = n(747926),
    i_ = n(977997),
    iI = n(42826),
    ix = n(37411);
function iS(e) {
    let { thread: t, tabIndex: n } = e,
        i = (0, im.YG)(t),
        l = (0, im.IO)(t),
        s = (0, iC._M)(t);
    return i && l && s ? (0, r.jsx)(iN, { thread: t, tabIndex: n }) : null;
}
function iN(e) {
    let { thread: t, tabIndex: n } = e,
        i = (0, h.bG)([i_.A], () => i_.A.isInChannel(t.id), [t.id]),
        { needSubscriptionToAccess: l } = (0, ip.A)(t.id),
        s = a.useCallback(() => {
            iA.A.handleVoiceConnect({ channel: t, connected: i, needSubscriptionToAccess: l, locked: !1 });
        }, [t, i, l]),
        o = a.useCallback(() => {
            ((0, iE.JA)(t, !0, ix.H9.CHANNEL_LIST), (0, iI.A)(t.id) && ih.A.updateChatOpen(t.id, !0));
        }, [t]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(L.m, {
                asContainer: !0,
                text: k.intl.string(k.t["96ANUN"]),
                children: (0, r.jsx)(v.D, {
                    className: Y.Xs,
                    onClick: s,
                    tabIndex: n,
                    "aria-label": k.intl.string(k.t["96ANUN"]),
                    children: (0, r.jsx)(t_.VoiceNormalIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                }),
            }),
            (0, r.jsx)(L.m, {
                asContainer: !0,
                text: k.intl.string(k.t.ZXxLQg),
                children: (0, r.jsx)(v.D, {
                    className: Y.Xs,
                    onClick: o,
                    tabIndex: n,
                    "aria-label": k.intl.string(k.t.ZXxLQg),
                    children: (0, r.jsx)(ig.ChatIcon, { size: "xs", color: "currentColor", className: Y.gE }),
                }),
            }),
        ],
    });
}
var ib = n(753502),
    iG = n(152007),
    iy = n(892896),
    iT = n(553361),
    ij = n(775946),
    iL = n(178685);
function iv(e) {
    let { thread: t, countInVoice: n, hasVideo: i, mentionCount: l, isMentionLowImportance: s } = e,
        a = n > 0 && t.userLimit > 0,
        o = (0, iy.A)(l);
    return a || o
        ? (0, r.jsxs)("div", {
              className: Y.yW,
              children: [
                  a ? (0, r.jsx)(iT.A, { userCount: n, video: i, channel: t }) : null,
                  o ? (0, r.jsx)(ij.A, { channelId: t.id, mentionsCount: l, isMentionLowImportance: s }) : null,
              ],
          })
        : null;
}
let iR = a.memo(function (e) {
        let { thread: t, isSelectedChannel: i, isSelectedVoice: l, isLast: s, withGuildIcon: o } = e,
            d = (0, h.bG)([e9.Ay], () => e9.Ay.getVoiceStatesForChannel(t), [t]),
            u = (0, h.bG)([i_.A], () => i_.A.hasVideo(t.id)),
            m = (0, tx.Ay)(t),
            {
                unread: g,
                mentionCount: A,
                isMentionLowImportance: p,
            } = (0, h.cf)([nX.Ay], () => ({
                unread: nX.Ay.hasUnread(t.id),
                mentionCount: nX.Ay.getMentionCount(t.id),
                isMentionLowImportance: nX.Ay.getIsMentionLowImportance(t.id),
            })),
            C = (0, h.bG)([iG.A], () => iG.A.isMuted(t.id)),
            f = (0, im.YG)(t),
            E = a.useCallback(
                (e) => {
                    ((0, iE.JA)(t, !e.shiftKey, ix.H9.CHANNEL_LIST),
                        f && 0 === e.button && !e.shiftKey && (0, iI.A)(t.id) && ih.A.updateChatOpen(t.id, !0));
                },
                [t, f],
            ),
            _ = a.useCallback(() => {
                iu.default.preload(t.guild_id, t.id);
            }, [t.guild_id, t.id]),
            I = a.useCallback(
                (e) => {
                    (0, ib.Ay)(e, t);
                },
                [t],
            ),
            x = a.useCallback(
                (e) => {
                    let i = e7.A.getChannel(t.id);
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
                                n.e(319390),
                                n.e(965789),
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
            G = a.useRef(null),
            y =
                A > 0
                    ? k.intl.formatToPlainString(k.t["ZL7+I6"], { channelName: m, mentionCount: A })
                    : g
                      ? k.intl.formatToPlainString(k.t.YlVvmc, { channelName: m })
                      : k.intl.formatToPlainString(k.t["0nZpiF"], { channelName: m });
        return (0, r.jsxs)("li", {
            role: N,
            className: er()(Y.fx, { [Y.wH]: i }),
            children: [
                (0, r.jsx)(ns.bl, { isLast: s, withGuildIcon: o }),
                (0, r.jsx)(tC.vN, {
                    focusTarget: G,
                    ringTarget: G,
                    offset: { top: 2, bottom: 2, right: 4 },
                    children: (0, r.jsxs)("div", {
                        className: er()(Y.Ki, na.iE, na.ZS, {
                            [na.J1]: i,
                            [na.F4]: !i && C,
                            [na.V2]: !C && !i && g,
                            [na.lY]: o,
                        }),
                        onMouseDown: _,
                        onContextMenu: x,
                        children: [
                            !g || C || i ? null : (0, r.jsx)("div", { className: er()(na.gy, na.WS) }),
                            (0, r.jsx)(v.D, {
                                ...b,
                                innerRef: G,
                                className: na.nf,
                                onClick: E,
                                onClickCapture: I,
                                onMouseDown: ib.qQ,
                                onAuxClick: I,
                                "aria-label": y,
                                focusProps: { enabled: !1 },
                                children: (0, r.jsxs)("div", {
                                    className: er()(na.Y5, na.__invalid_threadMainContent),
                                    children: [
                                        (0, r.jsx)(ek.E, {
                                            variant: "body-sm/medium",
                                            color: "none",
                                            className: na.UU,
                                            children: (0, r.jsx)(tg.A, { "aria-hidden": !0, children: m }),
                                        }),
                                        (0, r.jsxs)("div", {
                                            className: na.Y_,
                                            onClick: nx.dG,
                                            onKeyDown: nx.dG,
                                            children: [
                                                (0, r.jsx)(iv, {
                                                    thread: t,
                                                    countInVoice: S,
                                                    hasVideo: u,
                                                    mentionCount: A,
                                                    isMentionLowImportance: p,
                                                }),
                                                (0, r.jsx)(iS, { thread: t, tabIndex: b.tabIndex }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                (0, r.jsx)(iL.A, {
                    channel: t,
                    collapsed: !l && 1 !== d.length,
                    collapsedMax: 6,
                    voiceStates: d,
                    isThread: !0,
                }),
            ],
        });
    }),
    iU = a.memo(function (e) {
        let { channel: t, selectedChannel: n, selectedVoiceChannelId: i, sortedThreadIds: l, withGuildIcon: s } = e,
            a = (0, tx.Ay)(t),
            o = (0, h.yK)([e7.A], () => l.map((e) => e7.A.getChannel(e)).filter(e5.Vq), [l]),
            d = (0, h.bG)([e9.Ay], () => {
                let e = o[o.length - 1];
                if (null == e) return 0;
                let t = e9.Ay.getVoiceStates(e.guild_id)[e.id];
                return null == t || 0 === t.length ? 0 : i !== e.id ? 40 : 32 * t.length + 8;
            });
        return (0, r.jsx)("li", {
            className: nd.k,
            children: (0, r.jsxs)("ul", {
                role: "group",
                "aria-label": k.intl.formatToPlainString(k.t.EiyIi6, { channelName: a }),
                children: [
                    (0, r.jsx)(ns.qG, { withGuildIcon: s, lastRowExtraHeight: d }),
                    o.map((e, t) =>
                        (0, r.jsx)(
                            iR,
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
var iD = n(265872),
    iM = n(296216),
    iO = n(963027),
    iP = n(202384),
    iV = n(51758),
    iH = n(139033),
    iw = n(305866),
    iB = n(123292),
    ik = n(830215),
    iF = n(315982),
    iY = n(480900),
    iW = n(557722),
    iK = n(834942),
    iz = n(287809),
    iX = n(53516),
    iq = n(648580),
    iJ = (((l = {})[(l.VOICE = 0)] = "VOICE"), l);
let i$ = function (e) {
    let { type: t, guildId: i, closePopout: l } = e,
        s = (0, y.GV)(),
        a = (0, h.bG)([iK.A], () => iK.A.getCheck(i), [i]),
        {
            notClaimed: o,
            notEmailVerified: d,
            notPhoneVerified: c,
            missingVerificationRole: u,
            verificationRole: m,
        } = a,
        {
            header: g,
            body: A,
            buttonText: p,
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
                                body: k.intl.formatToPlainString(k.t.v1ktYb, { min: V.$8o.MEMBER_AGE }),
                                buttonText: k.intl.string(k.t.BddRzS),
                            }
                          : r
                            ? {
                                  header: e,
                                  body: k.intl.formatToPlainString(k.t.sncw41, { min: V.$8o.ACCOUNT_AGE }),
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
    return null == g || null == A
        ? null
        : (0, r.jsxs)(iw.l, {
              className: iq.kL,
              "aria-labelledby": s,
              children: [
                  (0, r.jsx)("img", { alt: "", className: iq.Sl, src: n(303528) }),
                  (0, r.jsxs)("div", {
                      className: iq.Qs,
                      children: [
                          (0, r.jsx)(nZ.D, { variant: "heading-sm/semibold", id: s, children: g }),
                          (0, r.jsx)(ek.E, { color: "text-default", variant: "body-sm/normal", children: A }),
                          (0, r.jsxs)("div", {
                              className: iq.UD,
                              children: [
                                  null != p
                                      ? (0, r.jsx)("div", {
                                            "data-button-hoisted-classname-wrapper": !0,
                                            className: iq.FS,
                                            children: (0, r.jsx)(tA.$, {
                                                variant: "primary",
                                                text: p,
                                                onClick: function () {
                                                    (o
                                                        ? iF.R()
                                                        : c
                                                          ? (0, j.mM)(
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
                                                                            reason: iW.d.GUILD_PHONE_REQUIRED,
                                                                            ...t,
                                                                        });
                                                                },
                                                                { modalKey: iX.V },
                                                            )
                                                          : d
                                                            ? (ik.A.verifyResend(),
                                                              (0, iH.A)({
                                                                  title: k.intl.string(k.t.LykQYk),
                                                                  subtitle: k.intl.format(k.t.azKEPy, {
                                                                      email: iz.default.getCurrentUser()?.email,
                                                                  }),
                                                              }))
                                                            : u && null != m && (0, iY.b)(m, i),
                                                        l());
                                                },
                                            }),
                                        })
                                      : null,
                                  o || c || d
                                      ? (0, r.jsx)(iB.Q, {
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
var iZ = n(824865),
    iQ = n(378570),
    i0 = n(129095),
    i1 = n(113783),
    i3 = n(446600),
    i2 = n(96566),
    i6 = n(46653),
    i7 = n(312006),
    i9 = n(505543),
    i5 = n(994500),
    i8 = n(875303),
    i4 = n(714619);
class le extends nI.Ay {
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
        return (0, tq.Pd)(e, i_.A, tj.A);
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
        (null != r && (0, iV.V)(r) && (0, iP.Ze)(r),
            i && this.setState({ shouldShowGuildVerificationPopout: !0 }),
            t ||
                n ||
                e.isRoleSubscriptionTemplatePreviewChannel() ||
                (s ? ih.A.updateChatOpen(e.id, !0) : (0, i0.av)(e)),
            __OVERLAY__ || (0, iQ.iN)(e.id, l ? { source: iZ.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0));
    };
    handleClickChat = () => {
        let { channel: e, locked: t, isSuggestedSection: n } = this.props;
        __OVERLAY__ || t || (0, iQ.iN)(e.id, n ? { source: iZ.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0);
    };
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            i = tj.A.getGuild(t.getGuildId());
        null != i &&
            (0, eF.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(893190),
                    n.e(146652),
                    n.e(391763),
                    n.e(491001),
                    n.e(676156),
                    n.e(603998),
                    n.e(947502),
                    n.e(343266),
                    n.e(550033),
                    n.e(319390),
                    n.e(965789),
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
        return (0, r.jsx)(iL.A, { channel: e, voiceStates: i, collapsed: t, tabIndex: n, numAudience: l });
    }
    renderPopout = () => {
        let { channel: e } = this.props,
            { shouldShowGuildVerificationPopout: t } = this.state;
        if (t)
            return (0, r.jsx)(i$, {
                type: iJ.VOICE,
                guildId: e.guild_id,
                closePopout: this.closeGuildVerificationPopout,
            });
        throw Error("VoiceChannel.renderPopout: There must always be something to render");
    };
    renderOpenChatButton = () => {
        let { channel: e, locked: t, forceShowButtons: n } = this.props;
        if (!t)
            return (0, r.jsx)(L.m, {
                asContainer: !0,
                text: k.intl.string(k.t.ZXxLQg),
                children: (0, r.jsx)(v.D, {
                    className: er()(Y.Xs, n ? Y.Tf : null),
                    onClick: () => {
                        (ih.A.updateChatOpen(e.id, !0), this.handleClickChat());
                    },
                    "aria-label": k.intl.string(k.t.ZXxLQg),
                    children: (0, r.jsx)(ig.ChatIcon, { size: "xs", color: "currentColor", className: Y.gE }),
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
        return null == n ? null : (0, r.jsx)(tg.A, { shouldShow: !t, children: n });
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
                needSubscriptionToAccess: m,
                unread: g,
                resolvedUnreadSetting: A,
                mentionCount: p,
                isFavoriteSuggestion: C,
            } = this.props,
            { shouldShowGuildVerificationPopout: f } = this.state,
            E = this.getTooltipText(),
            _ = (0, r.jsxs)("li", {
                className: er()(this.getModeClass(), { [Y.r9]: this.isDisabled() }),
                "data-dnd-name": (0, tx.m1)(e, iz.default, i5.A),
                children: [
                    (0, r.jsx)(iD.Y, {
                        targetElementRef: this.channelItemRef,
                        position: "right",
                        renderPopout: this.renderPopout,
                        spacing: 17,
                        onRequestClose: this.closeGuildVerificationPopout,
                        shouldShow: f,
                        children: () =>
                            (0, r.jsx)(L.m, {
                                text: E,
                                children: (0, r.jsxs)(nx.Ay, {
                                    ref: this.channelItemRef,
                                    className: Y.Ki,
                                    disableOverflowTooltip: null != E,
                                    iconClassName: er()({ [i4.G]: null != u }),
                                    channel: e,
                                    selected: !C && t,
                                    connected: n,
                                    unread: n ? g : void 0,
                                    resolvedUnreadSetting: A,
                                    mentionCount: p,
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
                                    "aria-label": (0, iO.Ay)({
                                        channel: e,
                                        unread: g,
                                        mentionCount: p,
                                        isSubscriptionGated: h,
                                        needSubscriptionToAccess: m,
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
        return (c && (_ = a(_)), d && (_ = l(s(_))), _);
    }
}
let lt = (0, x.a)((0, iM.F)(le));
function ln(e) {
    var t;
    let n,
        i,
        { guild: l, channel: s, disableSorting: a, isFavoriteCategory: o, collapsed: d, voiceStates: c } = e,
        u = (0, h.cf)([nX.Ay], () => ({ unread: nX.Ay.hasUnread(s.id), mentionCount: nX.Ay.getMentionCount(s.id) })),
        m = (0, h.bG)([tL.Ay], () => tL.Ay.resolveUnreadSetting(s)),
        g = (0, h.cf)([e7.A, iK.A, en.A], () => {
            let e = e7.A.getChannel(s.parent_id),
                t = iK.A.getCheck(s.guild_id);
            return {
                canManageChannel: null != l && en.A.can(V.xBc.MANAGE_CHANNELS, s),
                canReorderChannel:
                    !0 !== a &&
                    ((0, e6.ai)(l.id) ||
                        (null != e ? en.A.can(V.xBc.MANAGE_CHANNELS, e) : en.A.can(V.xBc.MANAGE_CHANNELS, l))),
                canMoveMembers: en.A.can(V.xBc.MOVE_MEMBERS, s),
                locked: !en.A.can(V.xBc.CONNECT, s),
                bypassLimit: en.A.can(V.xBc.MOVE_MEMBERS, s),
                unverifiedAccount: !t.canChat,
            };
        }),
        A = (0, h.bG)([tT.A], () => tT.A.isCollapsed(s.parent_id)),
        p =
            ((t = s.id),
            (n = (0, i9.A)(t)),
            (i = (function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return (0, h.cf)(
                    [i7.Ay, i6.default],
                    () => {
                        let n = i6.default.getId();
                        return i7.Ay.getPermissionsForUser(n, e, t);
                    },
                    [e, t],
                );
            })(t, !0).moderator),
            !n && i ? 1 : 0),
        C = (0, h.bG)([i3.A], () => i3.A.getStageInstanceByChannel(s.id), [s.id]),
        f = (0, i1.zy)(s.id, tt.ip.AUDIENCE),
        { isSubscriptionGated: E, needSubscriptionToAccess: _ } = (0, ip.A)(s.id),
        I = (0, h.bG)([tL.Ay], () => tL.Ay.isFavorite(l.id, s.id)),
        x = (0, i2.xn)(s.id),
        S = (0, i8.A)({
            channel: s,
            isChannelSelected: !1,
            isChannelCollapsed: d,
            voiceStates: c,
            isSubscriptionGated: E,
            needSubscriptionToAccess: _,
            enableConnectedUserLimit: x || (s.userLimit > 0 && s.userLimit < 1e4),
        }),
        N = e.connected && null == S,
        b = l.features.has(V.GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
    return (0, r.jsx)(lt, {
        categoryCollapsed: A,
        connectAction: p,
        numAudience: f,
        stageInstance: C,
        isSubscriptionGated: E,
        needSubscriptionToAccess: _,
        ...u,
        ...g,
        ...e,
        isFavoriteSuggestion: o && !I,
        forceShowButtons: N,
        openChatOnClick: b,
        channelInfo: S,
        resolvedUnreadSetting: m,
    });
}
function li(e, t) {
    let n = t.getGuildId();
    if (null == n) throw Error("TextChannel, preloadChannel: Channel does not have a guildId");
    iu.default.preload(n, t.id);
}
class ll extends nI.Ay {
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            i = tj.A.getGuild(t.getGuildId());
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
        (0, P.pX)(V.BVt.CHANNEL(t, e.id), {
            state: {
                analyticsSource: { page: V.liQ.GUILD_CHANNEL, section: V.JJy.CHANNEL_LIST, object: V.ZSU.CHANNEL },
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
                "data-dnd-name": (0, tx.m1)(e, iz.default, i5.A),
                children: (0, r.jsxs)(nx.Ay, {
                    className: Y.Ki,
                    channel: e,
                    selected: t,
                    onClick: this.handleClick,
                    onMouseDown: li,
                    onContextMenu: this.handleContextMenu,
                    connectDragPreview: s ? l : null,
                    "aria-label": (0, iO.Ay)({ channel: e }),
                    resolvedUnreadSetting: nS.e.ONLY_MENTIONS,
                    children: [this.renderInviteButton(), this.renderEditButton()],
                }),
            });
        return s ? n(i(a)) : a;
    }
}
let ls = (0, x.a)(ll),
    lr = a.memo(function (e) {
        let { channel: t, guild: n, disableSorting: i } = e,
            l = (0, h.cf)([e7.A, en.A], () => {
                let e = e7.A.getChannel(t.parent_id);
                return {
                    canManageChannel: en.A.can(V.xBc.MANAGE_CHANNELS, t),
                    canReorderChannel:
                        !0 !== i && null != e ? en.A.can(V.xBc.MANAGE_CHANNELS, e) : en.A.can(V.xBc.MANAGE_CHANNELS, n),
                };
            });
        return (0, r.jsx)(ls, { ...l, ...e });
    });
var la = n(986471),
    lo = n(778712),
    ld = n(900797),
    lc = n(941329),
    lu = n(636585),
    lh = n(531685),
    lm =
        (((s = {}).HIDDEN = "hidden"),
        (s.UNREAD = "unread"),
        (s.MENTIONS = "mentions"),
        (s.VOICE_CHANNELS = "voice-channels"),
        s);
let lg = { mode: "hidden", mentionCount: 0, targetChannelId: null },
    lA = { topBar: lg, bottomBar: lg },
    lp = {},
    lC = {};
function lf(e) {
    let t = e7.A.getChannel(e);
    return (
        !(null == t || null == t.getGuildId() || t.isGuildVocal()) &&
        !(t.isThread() ? iG.A.isMuted(t.id) : tL.Ay.isChannelMuted(t.getGuildId(), t.id)) &&
        (0, e3.Y)(t)
    );
}
function lE(e) {
    let t = e7.A.getChannel(e);
    if (null == t) return !1;
    let n = t.getGuildId();
    if (null == n) return !1;
    let i = tL.Ay.isGuildCollapsed(n),
        l = tL.Ay.isChannelMuted(n, t.id);
    return (!i || !l) && nX.Ay.getMentionCount(e) > 0;
}
function l_(e) {
    return (
        !tL.Ay.isChannelMuted(e.guild_id, e.id) &&
        (e.isGuildStageVoice()
            ? te.A.getMutableParticipants(e.id, tt.ip.SPEAKER).length > 0
            : e9.Ay.getVoiceStatesForChannel(e).length > 0)
    );
}
function lI(e) {
    let { guildChannels: t } = tu.A.getGuildWithoutChangingGuildActionRows(e),
        n = t.getChannels(lC[e] ?? []);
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
        [m, g, A] = t.getSlicedChannels(n);
    for (let e = 0; e < g.length; e++) {
        let t = g[e];
        if (
            ((lf(t.id) || d().some(t.threadIds, lf)) && (o = !1),
            (lE(t.id) || d().some(t.threadIds, lE)) && (a = !1),
            h.includes(t.id) && (c = !0),
            !o && !a && c)
        )
            break;
    }
    let p = 0,
        C = !1,
        f = 0,
        E = !1;
    if (o || a)
        for (let e = m.length - 1; e >= 0; e--) {
            let t = m[e];
            ((lf(t.id) || d().some(t.threadIds, lf)) && (null == l && (l = t.id), (C = !0)),
                (lE(t.id) || d().some(t.threadIds, lE)) &&
                    (null == i && (i = t.id),
                    (p += nX.Ay.getMentionCount(t.id)),
                    (p += d().sumBy(t.threadIds, nX.Ay.getMentionCount))));
        }
    if (o || a)
        for (let e = 0; e < A.length; e++) {
            let t = A[e];
            if (!o && !a) break;
            ((lf(t.id) || d().some(t.threadIds, lf)) && (null == r && (r = t.id), (E = !0)),
                (lE(t.id) || d().some(t.threadIds, lE)) &&
                    (null == s && (s = t.id),
                    (f += nX.Ay.getMentionCount(t.id)),
                    (f += d().sumBy(t.threadIds, nX.Ay.getMentionCount))));
        }
    let _ = null,
        I = null,
        x = u?.getChannelRecords() ?? [];
    (a && f > 0
        ? (_ = { mode: "mentions", mentionCount: f, targetChannelId: s })
        : !c && d().some(x, l_)
          ? (_ = { mode: "voice-channels", mentionCount: 0, targetChannelId: null })
          : o && E && (_ = { mode: "unread", mentionCount: 0, targetChannelId: r }),
        a && p > 0
            ? (I = { mode: "mentions", mentionCount: p, targetChannelId: i })
            : o && C && (I = { mode: "unread", mentionCount: 0, targetChannelId: l }));
    let S = null != I && (null == _ || ("mentions" !== _.mode && "mentions" === I.mode)),
        N = null != _ && ("mentions" === _.mode || !S);
    return ((lp[e] = { topBar: S ? (I ?? lg) : lg, bottomBar: N ? (_ ?? lg) : lg }), !0);
}
let lx = d().throttle(lI, 200);
function lS(e) {
    let { guildId: t } = e,
        n = tj.A.getGuild(t);
    return null != n && !!n.features.has(V.GuildFeatures.COMMUNITY) && lx(t);
}
function lN(e) {
    let { id: t } = e,
        n = e7.A.getChannel(t);
    if (null == n) return !1;
    let i = tj.A.getGuild(n.guild_id);
    return null != i && !!i.features.has(V.GuildFeatures.COMMUNITY) && lx(n.guild_id);
}
function lb(e) {
    let { channel: t } = e,
        n = e7.A.getChannel(t.id);
    if (null == n) return !1;
    let i = tj.A.getGuild(t.guild_id);
    return null != i && !!i.features.has(V.GuildFeatures.COMMUNITY) && lx(n.guild_id);
}
function lG(e) {
    let { channelId: t } = e,
        n = e7.A.getChannel(t);
    if (null == n) return !1;
    let i = tj.A.getGuild(n.guild_id);
    return (
        null != i && !!i.features.has(V.GuildFeatures.COMMUNITY) && td.A.getGuildId() === n.guild_id && lx(n.guild_id)
    );
}
function ly(e) {
    let { guildId: t } = e;
    return null != t && lx(t);
}
class lT extends h.Ay.Store {
    static displayName = "ChannelListUnreadsStore";
    initialize() {
        this.waitFor(tu.A, e7.A, tj.A, iG.A, nX.Ay, td.A, e9.Ay, te.A, tL.Ay, iz.default);
    }
    getUnreadStateForGuildId(e) {
        return lp[e] ?? lA;
    }
}
let lj = new lT(eW.h, {
    UPDATE_CHANNEL_LIST_DIMENSIONS: function (e) {
        let { guildId: t, channelIds: n } = e,
            i = tj.A.getGuild(t);
        return (
            null != i &&
            !!i.features.has(V.GuildFeatures.COMMUNITY) &&
            null != n &&
            !d().isEqual(lC[t], n) &&
            ((lC[t] = n), lI(t))
        );
    },
    BULK_ACK: function (e) {
        let { channels: t } = e,
            n = !1;
        return (
            d()(t)
                .map((e) => {
                    let { channelId: t } = e;
                    return e7.A.getChannel(t)?.guild_id;
                })
                .filter(e5.Vq)
                .uniq()
                .forEach((e) => {
                    let t = tj.A.getGuild(e);
                    null != t && t.features.has(V.GuildFeatures.COMMUNITY) && lx(e) && (n = !0);
                }),
            n
        );
    },
    CHANNEL_ACK: lG,
    CHANNEL_DELETE: lb,
    CHANNEL_LOCAL_ACK: lG,
    MESSAGE_ACK: lG,
    MESSAGE_CREATE: lG,
    MESSAGE_DELETE_BULK: lG,
    MESSAGE_DELETE: lG,
    PASSIVE_UPDATE_V2: function (e) {
        let t = tj.A.getGuild(e.guildId);
        return !!(e.channels.length > 0 && null != t && t.features.has(V.GuildFeatures.COMMUNITY)) && lx(e.guildId);
    },
    RESORT_THREADS: lG,
    THREAD_CREATE: lb,
    THREAD_DELETE: lb,
    THREAD_LIST_SYNC: lS,
    THREAD_MEMBER_UPDATE: lN,
    THREAD_MEMBERS_UPDATE: lN,
    THREAD_UPDATE: lb,
    BULK_CLEAR_RECENTS: lS,
    CATEGORY_COLLAPSE_ALL: lS,
    CATEGORY_EXPAND_ALL: lS,
    CURRENT_USER_UPDATE: function () {
        let e = iz.default.getCurrentUser()?.nsfwAllowed;
        if (e === i) return !1;
        i = e;
        let t = td.A.getGuildId();
        if (null == t) return !1;
        let n = tj.A.getGuild(t);
        return null != n && !!n.features.has(V.GuildFeatures.COMMUNITY) && lx(t);
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e,
            n = td.A.getGuildId();
        if (null == n || !new Set(t.map((e) => e.guildId)).has(n)) return !1;
        let i = lp[n];
        return null != i && "voice-channels" === i.bottomBar.mode && lx(n);
    },
    USER_GUILD_SETTINGS_CHANNEL_UPDATE: ly,
    USER_GUILD_SETTINGS_CHANNEL_UPDATE_BULK: ly,
    USER_GUILD_SETTINGS_FULL_UPDATE: function (e) {
        let { userGuildSettings: t } = e;
        for (let e of t) null != e.guild_id && lx(e.guild_id);
    },
    USER_GUILD_SETTINGS_GUILD_UPDATE: ly,
    USER_GUILD_SETTINGS_GUILD_AND_CHANNELS_UPDATE: ly,
});
var lL = n(350536);
let lv = { friction: 30, tension: 300 };
function lR(e) {
    let { guildChannels: t, jumpToVoiceChannels: n } = e,
        i = t.getCategoryFromSection(t.voiceChannelsSectionNumber),
        l = (0, h.bG)([e9.Ay], () => e9.Ay.getVoiceStates(t.id), [t.id]),
        s = a.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), n());
            },
            [n],
        ),
        o = i?.getChannelRecords() ?? [],
        d = (0, tq.fK)({ channels: o, selectedChannelId: null, selectedVoiceChannelId: null, voiceStates: l });
    return (0, r.jsxs)(v.D, {
        className: er()(lL.M0, lL.OF),
        onClick: s,
        children: [
            (0, r.jsx)(t_.VoiceNormalIcon, {
                size: "custom",
                className: lL.Gs,
                width: 14,
                height: 14,
                color: "currentColor",
            }),
            (0, r.jsx)(ek.E, {
                variant: "body-xs/semibold",
                className: lL.pM,
                children: k.intl.format(k.t["fDlr+F"], { count: d.length }),
            }),
            (0, r.jsx)(lu.A, {
                guildId: t.id,
                className: lL.J$,
                users: d.slice(0, 4),
                renderMoreUsers: () => null,
                max: 4,
                size: lo._3.SIZE_16,
            }),
        ],
    });
}
function lU(e) {
    let { position: t, guildChannels: n, guildChannelsVersion: i, jumpToVoiceChannels: l, jumpToChannel: s } = e,
        { bottomBar: o, topBar: d } = (0, h.cf)([lj], () => lj.getUnreadStateForGuildId(n.id)),
        c = (0, h.bG)([lh.A], () => lh.A.isFocused()),
        { mode: u, mentionCount: m, targetChannelId: g } = "bottom" === t ? o : d,
        A = (0, lc.A)({ channelId: g }, u === lm.MENTIONS ? m : 0, !1, !0),
        p = u === lm.HIDDEN,
        C = (0, eB.z)(
            {
                to: { transform: p ? ("bottom" === t ? "translateY(180%)" : "translateY(-180%)") : "translateY(0%)" },
                config: lv,
            },
            c ? "respect-motion-settings" : "animate-never",
        ),
        f = a.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), null != g && s(g));
            },
            [s, g],
        );
    return (0, r.jsx)("div", {
        className: er()(lL.kL, { [lL.Mn]: "top" === t, [lL.sQ]: "bottom" === t }),
        children: (0, r.jsx)(ew.animated.div, {
            className: lL.pK,
            style: C,
            "aria-hidden": p,
            children: (function () {
                switch (u) {
                    case lm.HIDDEN:
                        return (0, r.jsx)("div", { className: er()(lL.M0, lL.Te) });
                    case lm.UNREAD:
                        return (0, r.jsxs)(v.D, {
                            className: lL.M0,
                            onClick: f,
                            children: [
                                "bottom" === t
                                    ? (0, r.jsx)(tf.ChevronSmallDownIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: lL.z_,
                                          height: 14,
                                          width: 14,
                                      })
                                    : (0, r.jsx)(ld.ChevronSmallUpIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: lL.z_,
                                          height: 14,
                                          width: 14,
                                      }),
                                (0, r.jsx)(ek.E, {
                                    variant: "body-xs/semibold",
                                    color: "interactive-text-default",
                                    className: lL.pM,
                                    children: k.intl.string(k.t.FCRiT3),
                                }),
                            ],
                        });
                    case lm.MENTIONS:
                        return (0, r.jsx)(v.D, {
                            className: er()(lL.M0, lL.vU),
                            onClick: f,
                            style: A?.style,
                            children: (0, r.jsx)(ek.E, {
                                variant: "body-xs/semibold",
                                color: "badge-primary-text",
                                className: lL.pM,
                                style: A?.textStyle,
                                children: k.intl.format(k.t.EQcLyp, { count: m }),
                            }),
                        });
                    case lm.VOICE_CHANNELS:
                        return (0, r.jsx)(lR, { jumpToVoiceChannels: l, guildChannels: n, guildChannelsVersion: i });
                    default:
                        return;
                }
            })(),
        }),
    });
}
var lD = n(310953),
    lM = n(173860),
    lO = n(111267);
function lP(e) {
    let t = e7.A.getChannel(e);
    return (
        null != t &&
        null != t.getGuildId() &&
        !(t.isThread() ? iG.A.isMuted(t.id) : tL.Ay.isChannelMuted(t.getGuildId(), t.id)) &&
        (0, e3.Y)(t)
    );
}
function lV(e) {
    let t = e7.A.getChannel(e);
    if (null == t) return !1;
    let n = t.getGuildId();
    if (null == n) return !1;
    let i = tL.Ay.isGuildCollapsed(n),
        l = tL.Ay.isChannelMuted(n, t.id);
    return (!i || !l) && nX.Ay.getMentionCount(e) > 0;
}
function lH(e) {
    let { guildId: t, guildChannels: n, guildChannelsVersion: i, ref: l, ...s } = e,
        a = (0, lD.W)(t, n, i, { withVoiceChannels: !1 }, { ignoreRecents: !0 }),
        o = (0, h.bG)([lh.A], () => lh.A.isFocused()),
        { colors: d, onCalculate: c } = (0, lO.A)("channel", s.onCalculate);
    return (0, r.jsx)(lM.A, {
        ref: l,
        ...s,
        isUnread: lP,
        isMentioned: lV,
        items: a,
        animate: o,
        onCalculate: c,
        mentionColor: d?.background,
        mentionTextColor: d?.text,
    });
}
var lw = n(81466),
    lB = n(508654);
function lk(e) {
    let { guild: t, selected: i } = e,
        { hasUnread: l, mentionCount: s } = (0, h.cf)(
            [nX.Ay],
            () => ({
                hasUnread: nX.Ay.hasUnread(t.id, nS.P.GUILD_EVENT),
                mentionCount: nX.Ay.getMentionCount(t.id, nS.P.GUILD_EVENT),
            }),
            [t.id],
        ),
        a = (0, h.bG)([tL.Ay], () => tL.Ay.isMuteScheduledEventsEnabled(t.id)),
        o = (0, lB.Ay)(t.id),
        d = o.length > 0 ? k.intl.formatToPlainString(k.t.IBdqSu, { number: o.length }) : k.intl.string(k.t.tlopTM);
    return (0, r.jsx)(O.G, {
        id: `upcoming-events-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(lw.CalendarIcon, { size: "md", color: "currentColor", className: e }),
        text: d,
        selected: i,
        onClick: async function () {
            await (0, j.mM)(async () => {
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
        trailing: !a && s > 0 ? (0, r.jsx)($.hV, { className: na.Do, disableColor: !0, count: s }) : null,
    });
}
var lF = n(350835),
    lY = n(845056),
    lW = n(685399),
    lK = n(765379),
    lz = n(271683),
    lX = n(725613),
    lq = n(5932),
    lJ = n(857253),
    l$ = n(360729),
    lZ = n(22231),
    lQ = n(241326),
    l0 = n(750943),
    l1 = n(743674),
    l3 = n(888697),
    l2 = n(26741),
    l6 = n(493819),
    l7 = n(722884),
    l9 = n(487646),
    l5 = n(176431);
function l8(e) {
    let { channel: t, imageUrl: i, animatedUrl: l, bannerHash: s, canModifyHangout: o } = e,
        d = (0, l1.S)(i),
        c = (0, eE.je)(t),
        u = (0, l2.P9)({ guildId: t.guild_id, channelId: t.id, bannerHash: s }),
        h = a.useCallback(() => {
            ((0, l2.J_)({ guildId: t.guild_id, channelId: t.id }), (0, l7.A)({ channel: t }));
        }, [t]),
        m = a.useCallback(() => {
            ((0, l2.nK)({ guildId: t.guild_id, channelId: t.id }), (0, l3.e2)(t.id));
        }, [t.guild_id, t.id]),
        g = a.useCallback(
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
        className: l5.rs,
        onContextMenu: g,
        children: [
            (0, r.jsx)("div", {
                className: l5.ZS,
                style: null != d ? { backgroundColor: d } : void 0,
                children: (0, r.jsx)(l6.A, { imageUrl: i, animatedUrl: l, className: l5.Sl }),
            }),
            o
                ? (0, r.jsxs)("div", {
                      className: l5.n_,
                      children: [
                          (0, r.jsx)(L.m, {
                              text: k.intl.string(l9.default.XJ4UpB),
                              children: (0, r.jsx)(v.D, {
                                  className: l5.HF,
                                  onClick: h,
                                  children: (0, r.jsx)(lZ.PencilIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                          (0, r.jsx)(L.m, {
                              text: k.intl.string(l9.default.XV4qT6),
                              children: (0, r.jsx)(v.D, {
                                  className: l5.HF,
                                  onClick: m,
                                  children: (0, r.jsx)(lQ.TrashIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function l4(e) {
    let { channel: t } = e,
        n = (0, l2.dX)({ guildId: t.guild_id, channelId: t.id }),
        i = a.useCallback(() => {
            ((0, l2.J_)({ guildId: t.guild_id, channelId: t.id }), (0, l7.A)({ channel: t }));
        }, [t]);
    return (0, r.jsx)("div", {
        ref: n,
        className: l5._o,
        children: (0, r.jsxs)(v.D, {
            className: l5.hH,
            onClick: i,
            children: [
                (0, r.jsx)(l0.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                (0, r.jsx)(ek.E, {
                    variant: "body-sm/medium",
                    color: "currentColor",
                    children: k.intl.string(l9.default.NGcIOF),
                }),
            ],
        }),
    });
}
function se(e) {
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
            ? (0, r.jsx)(l8, {
                  channel: t,
                  imageUrl: c.imageUrl,
                  animatedUrl: c.animatedUrl,
                  bannerHash: c.bannerHash,
                  canModifyHangout: s,
              })
            : s
              ? (0, r.jsx)(l4, { channel: t })
              : null
        : null;
}
var st = n(290863),
    sn = n(894768),
    si = n(532622),
    sl = n(882840),
    ss = n(208971),
    sr = n(46054),
    sa = n(569381),
    so = n(165648);
function sd(e) {
    let { channel: t, connected: n, hovered: i, subtitle: l, disableTooltips: s = !1, onClick: o } = e,
        d = (0, ss.G)((0, sl.l)(t)),
        { enableHangoutWindow: c } = (0, ef.Dm)({ guildId: t.guild_id, location: "VoiceChannelStatus" }),
        u = c && (0, eE.lr)(t),
        h = null != d && d.length > 0,
        m = (0, si.Ay)(t, !0),
        g = null != l && l.length > 0;
    if (
        (a.useEffect(() => {
            h && ir.default.track(V.HAw.VOICE_CHANNEL_TOPIC_VIEWED, { channel_id: t.id, guild_id: t.guild_id });
        }, [h, t.id, t.guild_id]),
        null == t.guild_id)
    )
        return null;
    let A = er()(sa.Ui, n && m ? sa.BI : null);
    return h
        ? (0, r.jsx)(v.D, {
              className: A,
              onClick: m ? o : void 0,
              children: (0, r.jsx)(ek.E, {
                  variant: "body-xs/medium",
                  className: er()(sa.qS, so.PT),
                  children: (0, r.jsx)(tg.A, {
                      shouldShow: !s,
                      children: sr.A.parseVoiceChannelStatus(d, !0, { channelId: t.id }),
                  }),
              }),
          })
        : n && m && !u && (!g || i)
          ? (0, r.jsxs)(v.D, {
                className: A,
                onClick: o,
                children: [
                    (0, r.jsx)(ek.E, {
                        variant: "body-xs/medium",
                        className: sa.qS,
                        children: k.intl.string(k.t.Mgpxiw),
                    }),
                    (0, r.jsx)(lZ.PencilIcon, { color: "currentColor", className: sa.rD, size: "xxs" }),
                ],
            })
          : g
            ? (0, r.jsx)(tg.A, { shouldShow: !s, children: l })
            : null;
}
class sc extends nI.Ay {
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
            guildRoomsEnabled: a,
        } = this.props;
        i && this.setState({ shouldShowGuildVerificationPopout: !0 });
        let o = s > 0;
        (o && ih.A.updateChatOpen(n.id, !0),
            iA.A.handleVoiceConnect({
                channel: n,
                connected: t,
                needSubscriptionToAccess: l,
                routeDirectlyToChannel: o || a,
                locked: e,
                transitionExtras: r ? { source: iZ.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0,
            }));
    };
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            i = tj.A.getGuild(t.getGuildId());
        null != i &&
            (0, eF.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(926132),
                    n.e(393336),
                    n.e(893190),
                    n.e(146652),
                    n.e(391763),
                    n.e(491001),
                    n.e(676156),
                    n.e(603998),
                    n.e(947502),
                    n.e(343266),
                    n.e(550033),
                    n.e(319390),
                    n.e(965789),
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
        return (0, tq.Pd)(e, i_.A, tj.A);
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
        (null != t && (0, iV.V)(t) && (0, iP.Ze)(t), this.handleVoiceConnect());
    };
    handleVoiceStatusClick = (e) => {
        let { connected: t, channel: n } = this.props;
        t && (e.stopPropagation(), (0, lz.A)({ channel: n }));
    };
    renderSubtitle(e) {
        let { disableTooltips: t } = e,
            { channel: n, connected: i } = this.props,
            l = (0, lq.M)(this.props.subtitle)?.subtitle,
            { hovered: s } = this.state;
        return (0, r.jsx)(sd, {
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
        return (0, r.jsx)(iL.A, {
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
        return !(null != n && n.length > 0) || i ? null : (0, r.jsx)(se, { channel: e, isConnected: t });
    }
    renderPopout = () => {
        let { channel: e } = this.props,
            { shouldShowGuildVerificationPopout: t } = this.state;
        return t
            ? (0, r.jsx)(i$, { type: iJ.VOICE, guildId: e.guild_id, closePopout: this.closeGuildVerificationPopout })
            : null;
    };
    renderOpenChatButton = () => {
        let { channel: e, locked: t, forceShowButtons: n, isSuggestedSection: i } = this.props;
        if (!t)
            return (0, r.jsx)(L.m, {
                asContainer: !0,
                text: k.intl.string(k.t.ZXxLQg),
                children: (0, r.jsx)(v.D, {
                    className: er()(Y.Xs, { [Y.Tf]: n }),
                    onClick: () => {
                        (ih.A.updateChatOpen(e.id, !0),
                            (0, iQ.iN)(e.id, i ? { source: iZ.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0));
                    },
                    "aria-label": k.intl.string(k.t.ZXxLQg),
                    focusProps: { offset: 2 },
                    children: (0, r.jsx)(ig.ChatIcon, { size: "xs", color: "currentColor", className: Y.gE }),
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
                canMoveMembers: m,
                showTutorial: g,
                hasActiveEvent: A,
                embeddedApps: p,
                isSubscriptionGated: C,
                isFavoriteSuggestion: f,
                withGuildIcon: E,
                hasStartTime: _,
                voiceChannelStartTime: I,
                shouldHighlightChannel: x,
                shouldUseAnimatedWaveform: S,
                voiceStates: N,
            } = this.props,
            { shouldShowGuildVerificationPopout: b } = this.state,
            G = this.getTooltipText(),
            y = x || S,
            T = (0, r.jsxs)("li", {
                ref: this.ref,
                className: er()(this.getModeClass(), { [Y.r9]: this.isDisabled(), [Y.fy]: x }),
                "data-dnd-name": (0, tx.m1)(e, iz.default, i5.A),
                children: [
                    x &&
                        (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)("div", { className: Y.UQ }), (0, r.jsx)("div", { className: Y.l0 })],
                        }),
                    (0, r.jsx)("div", {
                        onMouseEnter: this.handleMouseEnter,
                        onMouseLeave: this.handleMouseLeave,
                        children: (0, r.jsx)(iD.Y, {
                            targetElementRef: this.channelItemRef,
                            position: "right",
                            renderPopout: this.renderPopout,
                            onRequestClose: this.closeGuildVerificationPopout,
                            spacing: 17,
                            shouldShow: b,
                            children: () =>
                                (0, r.jsx)(L.m, {
                                    text: G,
                                    children: (0, r.jsxs)(nx.Ay, {
                                        ref: this.channelItemRef,
                                        className: Y.Ki,
                                        disableOverflowTooltip: null != G,
                                        iconClassName: er()({ [Y.Gj]: A || _ || y }),
                                        hasActiveEvent: A,
                                        channel: e,
                                        selected: !f && t,
                                        connected: n,
                                        unread: n ? i : void 0,
                                        resolvedUnreadSetting: l,
                                        mentionCount: s,
                                        locked: a,
                                        subtitle: this.renderSubtitle({ disableTooltips: null != G }),
                                        onClick: () => {
                                            this.handleClick();
                                        },
                                        onContextMenu: (e) => {
                                            this.handleContextMenu(e);
                                        },
                                        connectDragPreview: u,
                                        isFavoriteSuggestion: f,
                                        "aria-label": (0, iO.Ay)({
                                            channel: e,
                                            unread: i,
                                            mentionCount: s,
                                            voiceStates: N,
                                            activityNames: [
                                                ...new Set([
                                                    ...p.map((e) => e.application.name),
                                                    ...this.props.nonEmbeddedActivityNames,
                                                ]),
                                            ],
                                            isSubscriptionGated: C,
                                            voiceChannelStartTime: I,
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
            m && (T = c(T)),
            h && (T = o(d(T))),
            g &&
                (T = (0, r.jsx)(tB.A, {
                    childRef: this.ref,
                    tutorialId: "voice-conversations",
                    position: "right",
                    offsetX: -20,
                    children: T,
                })),
            T
        );
    }
}
let su = (0, x.a)((0, iM.F)(sc));
function sh(e) {
    let {
            guild: t,
            channel: n,
            disableSorting: i,
            isFavoriteCategory: l,
            selected: s,
            collapsed: a,
            voiceStates: o,
        } = e,
        d = (0, h.cf)([nX.Ay], () => ({ unread: nX.Ay.hasUnread(n.id), mentionCount: nX.Ay.getMentionCount(n.id) })),
        c = (0, h.bG)([tL.Ay], () => tL.Ay.resolveUnreadSetting(n)),
        u = (0, h.cf)([e7.A, iK.A, en.A], () => {
            let e = e7.A.getChannel(n.parent_id),
                l = iK.A.getCheck(n.guild_id);
            return {
                canManageChannel: en.A.can(V.xBc.MANAGE_CHANNELS, n),
                canReorderChannel:
                    !0 !== i &&
                    ((0, e6.ai)(t.id) ||
                        (null != e ? en.A.can(V.xBc.MANAGE_CHANNELS, e) : en.A.can(V.xBc.MANAGE_CHANNELS, t))),
                canMoveMembers: en.A.can(V.xBc.MOVE_MEMBERS, n),
                locked: !en.A.can(V.xBc.CONNECT, n),
                bypassLimit: en.A.can(V.xBc.MOVE_MEMBERS, n),
                unverifiedAccount: !l.canChat,
            };
        }),
        m = (0, h.bG)([i_.A], () => i_.A.hasVideo(n.id)),
        { enabled: g } = (0, l$.mf)({ guildId: t.id, location: "VoiceChannel" }),
        A = (0, lW.Ay)(n),
        p = (0, h.yK)(
            [sn.A, st.A, i6.default],
            () => {
                if (null == o || 0 === o.length) return [];
                let e = i6.default.getId(),
                    t = [];
                for (let { user: i } of o)
                    for (let l of i.id === e ? sn.A.getActivities() : st.A.getActivities(i.id, n.guild_id))
                        !(0, lY.N)(l) || (0, lK.A)(l) || null == l.name || t.includes(l.name) || t.push(l.name);
                return t;
            },
            [o, n.guild_id],
        ),
        C = (0, tx.Ay)(n),
        f = (0, lB.Qs)(n.id),
        E = (0, h.bG)([lX.A], () => lX.A.getStartTime(n), [n]),
        { isSubscriptionGated: _, needSubscriptionToAccess: I } = (0, ip.A)(n.id),
        x = (0, lJ.A)(),
        S = (0, h.bG)([tL.Ay], () => tL.Ay.isFavorite(t.id, n.id)),
        N = e.connected || x?.channelId === n.id,
        { enableHighlight: b, enableWaveformIcon: G } = (0, tz.b)(t.id, "VoiceChannel"),
        y = null != o && o.length > 0,
        T = b && y,
        j = G && y,
        L = (0, i8.A)({
            channel: n,
            isChannelSelected: s,
            isChannelCollapsed: a,
            voiceStates: o,
            isSubscriptionGated: _,
            needSubscriptionToAccess: I,
            enableConnectedUserLimit: !0,
            enableActivities: !0,
        }),
        v = N && null == L;
    return (0, r.jsx)(su, {
        channelName: C,
        embeddedApps: A,
        nonEmbeddedActivityNames: p,
        embeddedActivityType: lF.$.PLAYING,
        video: m,
        hasActiveEvent: null != f,
        isSubscriptionGated: _,
        needSubscriptionToAccess: I,
        ...d,
        ...u,
        ...e,
        connected: N,
        isFavoriteSuggestion: l && !S,
        forceShowButtons: v,
        channelInfo: L,
        resolvedUnreadSetting: c,
        hasChannelInfo: null != L,
        hasStartTime: null != E,
        voiceChannelStartTime: E,
        shouldHighlightChannel: T,
        shouldUseAnimatedWaveform: j,
        guildRoomsEnabled: g,
    });
}
n(131955);
let sm = [];
function sg(e) {
    return (
        m.A.modules.channels.NAME_LINE_HEIGHT.resolve({ density: e }) +
        2 * m.A.space.SPACE_XXS.resolve({ density: e }) +
        2
    );
}
class sA extends a.PureComponent {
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
            ? (this.scrollToChannel(n), _.A.clearChannelListScrollTo(i))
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
                    a = s.threadOffset * sg(r);
                l.scrollIntoViewRect({ start: e + a, end: e + a + sg(r), padding: n, animate: t, callback: i });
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
            if ((0, g.o)(s) && s.section >= this.props.guildChannels.favoritesSectionNumber) {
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
        _.A.updateChannelListScroll(this.props.guildId, e, this.getVisibleChannels());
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
                if (4 === e) return t.features.has(V.GuildFeatures.HUB) ? 0 : s;
                if (e === n.voiceChannelsSectionNumber) {
                    let t = n.getCategoryFromSection(e);
                    if (null == t || t.isEmpty()) return 0;
                    if (t.isCollapsed) return 49;
                    let i = n.getChannelFromSectionRow(e, 0)?.channel;
                    return null == i || i.record.type === V.rbe.GUILD_CATEGORY ? 9 : 25;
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
                      u = d ? (a ? 9 : m.A.space.SPACE_SM.resolve({ density: o ?? "default" })) : 0;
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
                                  return !0 !== tT.A.isCollapsed(t.record.id)
                                      ? []
                                      : t.getChannelRecords().filter((e) => {
                                            if (!en.A.can(V.xBc.VIEW_CHANNEL, e)) return !1;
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
            a = sg(r);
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
        if (d.record.type === V.rbe.GUILD_CATEGORY) return 40;
        for (let e of d.threadIds) {
            let { density: t = "default" } = this.props;
            a += sg(t);
            let n = i[d.id];
            null != n && n.length > 0 && (a += s === e ? 32 * n.length : 32);
        }
        if (d.record.isGuildVoice()) {
            let e = i[d.id];
            if (null != e && e.length > 0) {
                let t = 32 * e.length;
                if (
                    (d.isCollapsed || c.isCollapsed ? (t = 32) : (0, eI.Ln)(d.record) && (t += 32),
                    (a += t + m.A.space.SPACE_XS.resolve({ density: r })),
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
                stageChannelSpeakerVoiceStates: m,
                optInEnabled: g,
                withGuildIcon: A,
                TextChannelRow: p,
            } = this.props;
        if (1 === t) {
            let e = c.getGuildActionSection(),
                t = e.getRow(n);
            if (null == t) return null;
            switch (t) {
                case t$.n.GUILD_HUB_HEADER_OPTIONS:
                    return (0, r.jsx)(
                        e_.A,
                        { guild: i, channel: to.A.getDefaultChannel(i.id) },
                        t$.n.GUILD_HUB_HEADER_OPTIONS,
                    );
                case t$.n.GUILD_PREMIUM_PROGRESS_BAR:
                    let l = e.getRows();
                    return (0, r.jsx)(e1, { guild: i, withMargin: l.length > 1 }, t$.n.GUILD_PREMIUM_PROGRESS_BAR);
                case t$.n.GUILD_SPACE:
                    return (0, r.jsx)(eC, { guild: i, selected: s === H.VV.GUILD_SPACE }, t$.n.GUILD_SPACE);
                case t$.n.GUILD_HOME:
                    return (0, r.jsx)(n$, { guild: i, selected: s === H.VV.GUILD_HOME }, t$.n.GUILD_HOME);
                case t$.n.GUILD_SCHEDULED_EVENTS:
                    return (0, r.jsx)(
                        lk,
                        { guild: i, selected: s === t$.n.GUILD_SCHEDULED_EVENTS },
                        t$.n.GUILD_SCHEDULED_EVENTS,
                    );
                case t$.n.GUILD_ROLE_SUBSCRIPTIONS:
                    return (0, r.jsx)(
                        n8,
                        { guild: i, selected: s === H.VV.ROLE_SUBSCRIPTIONS },
                        t$.n.GUILD_ROLE_SUBSCRIPTIONS,
                    );
                case t$.n.GUILD_SHOP:
                    return (0, r.jsx)(ic, { guild: i, selected: s === H.VV.GUILD_SHOP }, t$.n.GUILD_SHOP);
                case t$.n.GUILD_GAME_SHOP:
                    return (0, r.jsx)(nB, { guild: i, selected: s === H.VV.GAME_SHOP }, t$.n.GUILD_GAME_SHOP);
                case t$.n.GUILD_CONJURE:
                    return (0, r.jsxs)(
                        a.Fragment,
                        {
                            children: [
                                (0, r.jsx)(n_, { guild: i, selected: s === H.VV.CONJURE }),
                                (0, r.jsx)(np, { guildId: i.id, projects: this.props.conjureProjects ?? sm }),
                            ],
                        },
                        t$.n.GUILD_CONJURE,
                    );
                case t$.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR:
                    return (0, r.jsx)(n6, { guild: i });
                case t$.n.CHANNELS_AND_ROLES:
                    return (0, r.jsx)(
                        nq,
                        { guild: i, selected: s === H.VV.CHANNEL_BROWSER || s === H.VV.CUSTOMIZE_COMMUNITY },
                        t$.n.CHANNELS_AND_ROLES,
                    );
                case t$.n.GUILD_DIRECTORY:
                    return (0, r.jsx)(
                        nN,
                        { guild: i, selectedChannelId: s, disableManageChannels: h },
                        t$.n.GUILD_DIRECTORY,
                    );
                case t$.n.GUILD_MOD_DASH_MEMBER_SAFETY:
                    return (0, r.jsx)(
                        el,
                        { guild: i, selected: s === H.VV.MEMBER_SAFETY },
                        t$.n.GUILD_MOD_DASH_MEMBER_SAFETY,
                    );
                case t$.n.GUILD_BOOSTS:
                    return (0, r.jsx)(eH, { guildId: i.id, selected: s === H.VV.GUILD_BOOSTS }, t$.n.GUILD_BOOSTS);
                case t$.n.GAME_SERVERS:
                    return (0, r.jsx)(q, { guildId: i.id, selected: s === H.VV.GAME_SERVERS }, t$.n.GAME_SERVERS);
                case t$.n.GAME_SERVERS_EMPTY:
                    return (0, r.jsx)(W, { guildId: i.id, selected: s === H.VV.GAME_SERVERS }, t$.n.GAME_SERVERS_EMPTY);
                case t$.n.GUILD_OFFICIAL_MESSAGES:
                    return (0, r.jsx)(
                        n9,
                        { guild: i, selected: s === H.VV.GUILD_OFFICIAL_MESSAGES },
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
            _ = f instanceof tc.xu,
            I = E.record,
            x = `${t}${E.id}`;
        switch (I.type) {
            case V.rbe.GUILD_ANNOUNCEMENT:
            case V.rbe.GUILD_TEXT:
            case V.rbe.GUILD_FORUM:
            case V.rbe.GUILD_MEDIA:
            case V.rbe.DM:
            case V.rbe.GROUP_DM:
            case V.rbe.GUILD_APP:
                return (0, r.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, r.jsx)(la.default, {
                                channel: I,
                                guild: i,
                                position: E.position,
                                selected: s === E.id,
                                muted: E.isMuted,
                                subtitle: E.subtitle,
                                disableManageChannels: h,
                                canBeNewChannel: g && t === c.recentsSectionNumber,
                                isFavoriteCategory: _,
                                isSuggestedSection: t === c.recentsSectionNumber,
                                TextChannelRow: p,
                            }),
                            E.threadCount > 0
                                ? (0, r.jsx)(iU, {
                                      withGuildIcon: A,
                                      channel: I,
                                      sortedThreadIds: E.threadIds,
                                      selectedChannel: null != l && (l.id === E.id || l.parent_id === I.id) ? l : null,
                                      selectedVoiceChannelId: o?.parent_id === I.id ? d : null,
                                  })
                                : null,
                        ],
                    },
                    x,
                );
            case V.rbe.GUILD_STAGE_VOICE:
                return (0, r.jsx)(
                    ln,
                    {
                        channel: I,
                        guild: i,
                        position: E.position,
                        selected: s === E.id,
                        connected: d === E.id,
                        collapsed: E.isCollapsed || f.isCollapsed,
                        voiceStates: u[E.id] ?? [],
                        speakerVoiceStates: m[E.id] ?? [],
                        disableManageChannels: h,
                        isFavoriteCategory: _,
                        isSuggestedSection: t === c.recentsSectionNumber,
                    },
                    x,
                );
            case V.rbe.GUILD_VOICE:
                return (0, r.jsx)(
                    sh,
                    {
                        channel: I,
                        guild: i,
                        position: E.position,
                        selected: s === E.id,
                        connected: d === E.id,
                        collapsed: E.isCollapsed || f.isCollapsed,
                        voiceStates: u[E.id],
                        subtitle: E.subtitle,
                        disableManageChannels: h,
                        showTutorial: E.isFirstVoiceChannel,
                        isFavoriteCategory: _,
                        withGuildIcon: A,
                        isSuggestedSection: t === c.recentsSectionNumber,
                    },
                    x,
                );
            case V.rbe.GUILD_STORE:
                return (0, r.jsx)(lr, { channel: I, guild: i, position: E.position, selected: s === E.id }, x);
            case V.rbe.GUILD_CATEGORY:
                if (t !== c.voiceChannelsSectionNumber) return null;
                return (0, r.jsx)(tw, { channel: I }, `readonly-${I.id}`);
            case V.rbe.PUBLIC_THREAD:
            case V.rbe.PRIVATE_THREAD:
            case V.rbe.ANNOUNCEMENT_THREAD:
                return (0, r.jsx)(
                    la.default,
                    {
                        channel: I,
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
                        TextChannelRow: p,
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
            children: (0, r.jsx)(lH, {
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
        return (0, r.jsx)(lH, {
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
        return (0, r.jsx)(A.sk, {
            children: (t) =>
                (0, r.jsx)(
                    p.OZ,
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
        return (0, r.jsx)(y.V0, {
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
                                      children: (0, r.jsx)(lU, {
                                          position: "top",
                                          guildChannels: e,
                                          guildChannelsVersion: t,
                                          jumpToVoiceChannels: this.jumpToVoiceChannels,
                                          jumpToChannel: this.jumpToChannel,
                                      }),
                                  }),
                                  this.renderList(),
                                  (0, r.jsx)(lU, {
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
let sp = (e) => {
    let { guildId: t, selectedChannelId: n, selectedVoiceChannelId: i } = e,
        l = (0, h.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        { analyticsLocations: s } = (0, b.Ay)(N.A.GUILD_CHANNEL_LIST),
        o = (0, h.bG)([e7.A], () => e7.A.getChannel(n)),
        d = (0, h.bG)([e7.A], () => e7.A.getChannel(i)),
        m = (0, h.bG)([td.A], () => td.A.getGuildId()),
        g = (0, eS.jN)(t),
        A = a.useRef(null),
        p = a.useCallback((e, t) => {
            let n = A.current;
            null != n &&
                (V.Ut1.test(t) || (0, H.jq)(t)
                    ? n.scrollToChannel(t, !1, 16, () => {
                          requestAnimationFrame(() => document.querySelector(e)?.focus());
                      })
                    : document.querySelector(e)?.focus());
        }, []),
        C = a.useCallback(
            () =>
                new Promise((e) => {
                    let t = A.current;
                    if (null == t) return e();
                    t.scrollTo(0, () => requestAnimationFrame(() => e()));
                }),
            [],
        ),
        f = a.useCallback(
            () =>
                new Promise((e) => {
                    let t = A.current;
                    if (null == t) return e();
                    t.scrollTo(Number.MAX_SAFE_INTEGER, () => requestAnimationFrame(() => e()));
                }),
            [],
        ),
        E = (0, u.Ay)({
            id: "channels",
            defaultFocused: n ?? void 0,
            isEnabled: l,
            setFocus: p,
            scrollToStart: C,
            scrollToEnd: f,
        }),
        _ = E.setFocus;
    a.useEffect(() => {
        null != n && _(n);
    }, [n, _]);
    let G = (function (e) {
        let [t] = (0, h.bG)(
            [te.A, e7.A, e2.A],
            () => {
                let t;
                return [
                    (t = (0, e6.ai)(e)
                        ? e4.default
                              .keys(e2.A.getFavoriteChannels())
                              .map((e) => e7.A.getChannel(e))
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
            e8.D,
        );
        return t;
    })(t);
    return (0, r.jsx)(b.f5, {
        value: s,
        children: (0, r.jsx)(I.A, {
            section: V.JJy.GUILD_CHANNEL_LIST,
            children: (0, r.jsxs)(c.hD, {
                navigator: E,
                children: [
                    (0, r.jsx)(ts.q, { containerRef: E.containerProps.ref, itemType: x.m }),
                    (0, r.jsx)(sA, {
                        ...e,
                        listNavigator: E,
                        ref: A,
                        selectedChannel: o,
                        selectedVoiceChannel: d,
                        stageChannelSpeakerVoiceStates: G,
                        selectedGuildId: m,
                        optInEnabled: g,
                    }),
                ],
            }),
        }),
    });
};
function sC(e) {
    let t = (0, tm.A)(e.guild),
        n = (0, h.cf)([tu.A], () => tu.A.getGuild(e.guildId, { guildActionRows: t })),
        i = (0, G.A)(e.guildId, t.includes(t$.n.GUILD_CONJURE)),
        { density: l } = (0, E.wR)();
    return (0, r.jsx)(sp, { ...e, ...n, conjureProjects: i, density: l });
}
