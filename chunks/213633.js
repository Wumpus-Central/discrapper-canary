let i;
(n.d(t, { Bn: () => rQ, i$: () => rJ }), n(321073));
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
    f = n(475825),
    p = n(707554),
    C = n(140735),
    x = n(38021),
    E = n(951001),
    N = n(820284),
    I = n(840508),
    S = n(126600),
    _ = n(192308),
    b = n(999903),
    j = n(44757),
    v = n(97587),
    G = n(60914),
    y = n(79843),
    R = n(466152),
    M = n(5180),
    T = n(770376),
    L = n(924985),
    U = n(734057),
    D = n(769765),
    O = n(71393),
    P = n(576705),
    w = n(967198),
    V = n(543465),
    H = n(652215);
let k = "DRAGGABLE_GUILD_CHANNEL";
function B(e) {
    let t = e.getItem();
    return null == t || null == t.isChannelDrag
        ? { sorting: !1, sortingType: null, sortingPosition: null, sortingParent: null }
        : {
              sorting: !0,
              sortingType: t.type,
              sortingPosition: e.isOver() && e.canDrop() ? t.position : null,
              sortingParent: e.isOver() && e.canDrop() ? t.parentId : null,
          };
}
function F(e) {
    return a.memo(function (t) {
        let { channel: i, position: l } = t,
            [s, a] = (0, I.H)(
                () => ({
                    accept: k,
                    drop: (e) =>
                        (function (e, t) {
                            let { channel: n, position: i } = e,
                                l = w.A.getGuildId(),
                                s = (0, j.QO)((0, G.A)(l, t.id), t.position, n, i, t.channelList);
                            if (null == s) return;
                            let r = (0, G.A)(l, t.id);
                            if (null == r) return;
                            let a = D.A.getCategories(l),
                                o = (0, j.RL)(r, (0, G.A)(l, s.referenceId), s.parentId, a);
                            (0, R.A)(l, r, s.parentId, o);
                        })({ channel: i, position: l }, e),
                    canDrop: (e) =>
                        (function (e, t) {
                            let { channel: n, position: i } = e,
                                l = U.A.getChannel(t.id);
                            if (null == l) return !1;
                            let s = (0, j.QO)(U.A.getChannel(t.id), t.position, n, i, t.channelList);
                            if (null == s) return !1;
                            if ((0, M.ai)(w.A.getGuildId())) return !0;
                            if (V.Ay.isFavorite(t.guildId, n.id)) return !1;
                            let r = O.A.getGuild(t.guildId);
                            if (null == r) return !1;
                            let a = U.A.getChannel(s.parentId),
                                o = (0, v.Ay)((0, v.Fd)(l), r),
                                d = (0, v.Ay)(a, r);
                            return o && d;
                        })({ channel: i, position: l }, e),
                    collect: B,
                }),
                [i, l],
            ),
            [, o, d] = (0, S.i)(
                () => ({
                    type: k,
                    canDrag: () =>
                        (function (e) {
                            let t = w.A.getGuildId(),
                                i = (0, y.A)(e, t);
                            if (null == i) return !0;
                            switch (i.reason) {
                                case "no-permission":
                                default:
                                    return !1;
                                case "opt-in-channels":
                                    return (
                                        (0, T.A)() &&
                                            (0, _.mM)(async () => {
                                                let { default: e } = await n.e(24848).then(n.bind(n, 354643));
                                                return (t) => (0, r.jsx)(e, { ...t });
                                            }),
                                        !1
                                    );
                                case "pinned-channel":
                                    return (
                                        (0, _.mM)(async () => {
                                            let { default: t } = await n.e(280545).then(n.bind(n, 933752));
                                            return (n) => (0, r.jsx)(t, { ...n, guildId: i.guild.id, channelId: e.id });
                                        }),
                                        !1
                                    );
                            }
                        })(i),
                    item: () =>
                        (function (e, t) {
                            let { id: n, parent_id: i, guild_id: l, type: s } = e,
                                r = w.A.getGuildId(),
                                a = D.A.getCategories(r);
                            return {
                                isChannelDrag: !0,
                                id: n,
                                position: t,
                                parentId: i,
                                type: s,
                                channelList: (0, b.A)(a._categories, a, (e) => {
                                    let { channel: t } = e;
                                    return t.type === H.rbe.GUILD_CATEGORY && null != a[t.id] && 0 === a[t.id].length
                                        ? !!(0, M.ai)(r) ||
                                              (P.A.can(H.xBc.MANAGE_CHANNELS, t) && P.A.can(H.xBc.VIEW_CHANNEL, t))
                                        : !L.A.isCollapsed(t.parent_id);
                                }),
                                guildId: l,
                            };
                        })(i, l),
                }),
                [i, l],
            );
        return (0, r.jsx)(e, {
            ...t,
            ...s,
            connectChannelDropTarget: a,
            connectChannelDragSource: o,
            connectDragPreview: d,
        });
    });
}
var W = n(775602),
    z = n(793574),
    K = n(688810),
    Y = n(806163),
    X = n(615890),
    $ = n(751841),
    q = n(260498),
    Z = n(352571),
    J = n(313537),
    Q = n(465080);
let ee = [];
var et = n(915089),
    en = n(554146),
    ei = n(866665),
    el = n(939249),
    es = n(789645),
    er = n(805251),
    ea = n(687966),
    eo = n(263775),
    ed = n(652793),
    ec = n(976860),
    eu = n(746080),
    eh = n(49999),
    em = n(53776),
    eg = n(146587),
    eA = n(275833),
    ef = n(964306);
let ep = a.memo(function (e) {
    let { guildId: t, selected: i } = e,
        [l, s] = (0, eo.ww)([en.M.GAME_SERVER_HOSTING_NEW_BADGE], t),
        o = l === en.M.GAME_SERVER_HOSTING_NEW_BADGE,
        d = a.useCallback(() => {
            (s(eh.i.USER_DISMISS), (0, ec.pX)(H.BVt.CHANNEL(t, eu.VV.GAME_SERVERS)));
        }, [t, s]),
        c = a.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, _.mM)(async () => {
                        let { default: e } = await n.e(726702).then(n.bind(n, 758909));
                        return (n) => (0, r.jsx)(e, { ...n, guildId: t });
                    }));
            },
            [t],
        ),
        u = (0, r.jsxs)("div", {
            className: eA.c,
            children: [
                (0, r.jsx)("div", {
                    className: ef.Xs,
                    children: (0, r.jsx)(ei.m, {
                        text: eg.intl.string(eg.t.fgq1gs),
                        position: "top",
                        children: (0, r.jsx)(el.D, {
                            onClick: c,
                            "aria-label": eg.intl.string(eg.t.fgq1gs),
                            children: (0, r.jsx)(es.XSmallIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: ef.gE,
                            }),
                        }),
                    }),
                }),
                o &&
                    (0, r.jsx)("div", {
                        className: ef.yW,
                        children: (0, r.jsx)(er.E, { type: "new", variant: "primary" }),
                    }),
            ],
        });
    return (0, r.jsx)(ed.G, {
        className: ef.Ki,
        id: `game-server-empty-${t}`,
        renderIcon: (e) => (0, r.jsx)(ea.GameControllerIcon, { size: "md", className: e, color: "currentColor" }),
        text: eg.intl.string(em.default.vCzwM7),
        selected: i,
        onClick: d,
        trailing: u,
    });
});
var eC = n(361158),
    ex = n(148700),
    eE = n(186111);
let eN = a.memo(function (e) {
    let { guildId: t, selected: n } = e,
        i = (0, _.Rv)(),
        l = (0, h.bG)([eE.A], () => eE.A.hasLayers()),
        s = (0, eC.xr)((e) => e.fullScreenLayers.length > 0),
        [o, d] = (0, eo.ww)([en.M.GAME_SERVER_HOSTING_NEW_BADGE], t),
        c = o === en.M.GAME_SERVER_HOSTING_NEW_BADGE,
        [u, m] = (0, eo.ww)(i || l || s || !c ? [] : [en.M.GAME_SERVER_HOSTING_NEW_COACHMARK], t),
        g = a.useCallback(
            (e) => {
                (d(e), m(e));
            },
            [d, m],
        ),
        A = a.useCallback(() => {
            (g(eh.i.USER_DISMISS), (0, ec.pX)(H.BVt.CHANNEL(t, eu.VV.GAME_SERVERS)));
        }, [t, g]),
        f = a.useRef(null),
        p = u === en.M.GAME_SERVER_HOSTING_NEW_COACHMARK,
        C = a.useCallback(() => (0, r.jsx)(ex.mn, { channelRowRef: f, guildId: t, markAsDismissed: g }), [t, g]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ed.G, {
                ref: f,
                id: `game-server-${t}`,
                renderIcon: (e) =>
                    (0, r.jsx)(ea.GameControllerIcon, { size: "md", className: e, color: "currentColor" }),
                text: eg.intl.string(em.default.vCzwM7),
                selected: n,
                onClick: A,
                trailing: c ? (0, r.jsx)(er.E, { type: "new", variant: "primary" }) : null,
            }),
            p && C(),
        ],
    });
});
var eI = n(177953),
    eS = n(812993),
    e_ = n(624458),
    eb = n(844944),
    ej = n(513461),
    ev = n(663997),
    eG = n(221950);
function ey(e) {
    let { guild: t, selected: n } = e,
        i = (0, h.bG)([P.A], () => P.A.can(H.xBc.KICK_MEMBERS, t)),
        l = (0, h.bG)([eb.A], () => eb.A.getSubmittedGuildJoinRequestTotal(t.id)),
        s = i ? (l ?? 0) : 0;
    a.useEffect(() => {
        i &&
            t.features.has(H.GuildFeatures.MEMBER_VERIFICATION_GATE_ENABLED) &&
            t.features.has(H.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL) &&
            e_.A.fetchGuildJoinRequests({ guildId: t.id, status: ej.B5.SUBMITTED, limit: ev.L });
    }, [i, t]);
    let o = a.useCallback(() => {
        (0, eG.aZ)(t.id);
    }, [t.id]);
    return (0, r.jsx)(ed.G, {
        id: `members-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(eI.GroupIcon, { size: "md", color: "currentColor", className: e }),
        text: eg.intl.string(eg.t.oclz3Z),
        selected: n,
        onClick: o,
        trailing: s > 0 ? (0, r.jsx)(eS.hV, { count: s }) : null,
    });
}
var eR = n(503698),
    eM = n.n(eR),
    eT = n(332837),
    eL = n(942857),
    eU = n(593673),
    eD = n(49303),
    eO = n(313627),
    eP = n(43105),
    ew = n(480749),
    eV = n(925440);
function eH(e) {
    let t,
        n,
        { targetElementRef: i, guildName: l, isAdmin: s, isPublished: a, onCheckItOut: o, onDismiss: d } = e;
    return (
        s
            ? a
                ? ((t = eg.intl.string(eV.default.EIuDzZ)), (n = eg.intl.string(eV.default.ev0nwK)))
                : ((t = eg.intl.string(eV.default.O2eErX)), (n = eg.intl.string(eV.default["5W7HIh"])))
            : ((t = eg.intl.string(eV.default.PE4Cid)),
              (n = eg.intl.formatToPlainString(eV.default.Uf5Ve7, { serverName: l }))),
        (0, r.jsx)(eP.A, {
            targetElementRef: i,
            title: t,
            body: n,
            graphic: {
                type: "rive",
                rive: ew.f,
                aspectRatio: "16/9",
                props: { dataBinding: { on: !0 }, withReducedMotion: "halt", fit: "contain" },
            },
            actions: [{ text: eg.intl.string(eg.t.RzWDqY), variant: "primary", onClick: o }],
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
var ek = n(151098);
function eB(e) {
    let { guild: t, selected: i } = e,
        l = (0, eL.A)(),
        [s, o] = (0, eo.kn)(l ? [] : [en.M.GUILD_SPACE_COACHMARK], { bypassAutoDismiss: !0 }),
        d = s === en.M.GUILD_SPACE_COACHMARK,
        [c] = (0, eo.kn)([en.M.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT], { bypassAutoDismiss: !0 }),
        u = c === en.M.GUILD_SPACE_CHANNEL_ROW_HIGHLIGHT || d,
        h = a.useRef(null),
        m = (0, eO.mN)(t),
        g = t.guildSpaceSettings?.publish_status === eU.B.PUBLISHED,
        A = a.useCallback(() => {
            (o(eh.i.USER_DISMISS),
                i || (0, eD.jb)(t.id, eD.Rk.CHANNEL_LIST),
                (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.GUILD_SPACE)));
        }, [t.id, o, i]),
        f = a.useCallback(() => {
            (o(eh.i.TAKE_ACTION),
                i || (0, eD.jb)(t.id, eD.Rk.COACHMARK),
                (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.GUILD_SPACE)));
        }, [t.id, o, i]),
        p = a.useCallback(() => {
            o(eh.i.USER_DISMISS);
        }, [o]),
        C = a.useCallback(
            (e) => {
                (e.stopPropagation(),
                    (0, _.mM)(async () => {
                        let { default: e } = await Promise.all([
                            n.e(37786),
                            n.e(303807),
                            n.e(952831),
                            n.e(421410),
                        ]).then(n.bind(n, 643065));
                        return (n) => (0, r.jsx)(e, { ...n, guildId: t.id });
                    }));
            },
            [t.id],
        ),
        x = u ? (0, r.jsx)(er.E, { type: "new", variant: "primary" }) : null,
        E =
            m && !g
                ? (0, r.jsxs)("div", {
                      className: ek.c,
                      children: [
                          (0, r.jsx)("div", {
                              className: ef.Xs,
                              children: (0, r.jsx)(ei.m, {
                                  text: eg.intl.string(eg.t.R9GHya),
                                  position: "top",
                                  children: (0, r.jsx)(el.D, {
                                      onClick: C,
                                      "aria-label": eg.intl.string(eg.t.R9GHya),
                                      children: (0, r.jsx)(es.XSmallIcon, {
                                          size: "xs",
                                          color: "currentColor",
                                          className: ef.gE,
                                      }),
                                  }),
                              }),
                          }),
                          null != x ? (0, r.jsx)("div", { className: ef.yW, children: x }) : null,
                      ],
                  })
                : x;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ed.G, {
                ref: h,
                className: eM()({ [ef.Ki]: m }),
                id: `guild-space-tab-${t.id}`,
                renderIcon: (e) => (0, r.jsx)(eT.HomeIcon, { size: "md", color: "currentColor", className: e }),
                text: eg.intl.string(eg.t["04IVMq"]),
                selected: i,
                onClick: A,
                trailing: E,
            }),
            d
                ? (0, r.jsx)(eH, {
                      targetElementRef: h,
                      guildName: t.name,
                      isAdmin: m,
                      isPublished: g,
                      onCheckItOut: f,
                      onDismiss: p,
                  })
                : null,
        ],
    });
}
var eF = n(581007),
    eW = n(522435),
    ez = n(814255),
    eK = n(582904),
    eY = n(406997),
    eX = n(395504),
    e$ = n(172218),
    eq = n(695366),
    eZ = n(104510),
    eJ = n(544048),
    eQ = n(533993),
    e0 = n(379229),
    e1 = n(482487),
    e3 = n(836944),
    e6 = n(828162),
    e2 = n(517352),
    e4 = n(641436),
    e9 = n(912510),
    e7 = n(247806);
function e5(e) {
    let { indicator: t } = e;
    if (null == t) return null;
    switch (t.type) {
        case e0.cD.WARNING:
            return (0, r.jsx)(eq.CircleErrorIcon, { color: m.A.colors.STATUS_WARNING, size: "sm" });
        case e0.cD.UNREAD:
            return (0, r.jsx)(eS.hV, { count: t.count });
        default:
            return null;
    }
}
let e8 = { animation: { BEG: 0, END: 75 }, LOOP: { BEG: 76, END: 376 } },
    te = a.memo(function (e) {
        let { guildId: t, selected: i } = e,
            l = (0, e3.Ay)(t),
            { showHighlight: s, markAsDismissed: o } = (function () {
                let e = (0, e4.uF)(e2.oW.GUILD_BOOST_TAB_BANNER),
                    t = null != e,
                    [n, i] = (0, eo.Cc)(t ? en.M.GUILD_BOOST_TAB_HIGHLIGHT : null, e?.promotionId ?? "");
                return { showHighlight: n === en.M.GUILD_BOOST_TAB_HIGHLIGHT, markAsDismissed: i };
            })(),
            { showNewBadgeOnRow: d, dismissNewBadgeIfShown: c } = (0, e1.A)(
                t,
                l?.indicator != null || l?.popout != null,
            ),
            u = a.useCallback(() => {
                (c(),
                    (0, eQ.Zm)(t),
                    (0, e6.A)(t, z.A.GUILD_POWERUPS_CHANNEL_LIST_ROW),
                    l?.popout?.markAsDismissed(eh.i.INDIRECT_ACTION));
            }, [t, c, l]),
            [m, g] = a.useState(!1),
            A = (0, e$.K)(g, 0),
            f = (0, _.re)(_.DX),
            p = (0, h.bG)([eE.A], () => eE.A.hasLayers()),
            C = (0, eC.xr)((e) => e.fullScreenLayers.length > 0),
            x = !m || f || p || C,
            E = a.useCallback(() => {
                if (l?.popout == null || x) return null;
                switch (l?.popout?.type) {
                    case e0.o.LEVEL_REACHED:
                        return (0, r.jsx)(ex.HW, { guildId: t, channelRowRef: A, ...l.popout });
                    case e0.o.PERKS_AVAILABLE:
                        return (0, r.jsx)(ex.UB, { guildId: t, channelRowRef: A, ...l.popout });
                    case e0.o.PERKS_PURCHASABLE:
                        return (0, r.jsx)(ex.lw, { guildId: t, channelRowRef: A, ...l.popout });
                    case e0.o.NEW_PERK_AVAILABLE:
                        return (0, r.jsx)(ex.bo, { guildId: t, channelRowRef: A, ...l.popout });
                    case e0.o.BOOST_TO_UNLOCK:
                        return (0, r.jsx)(ex.Gw, { guildId: t, channelRowRef: A, ...l.popout });
                    case e0.o.GAME_SERVER_HOSTING_AVAILABLE:
                    case e0.o.GAME_SERVER_HOSTING_GUILD_ELIGIBLE:
                        return (0, r.jsx)(ex.jz, { guildId: t, channelRowRef: A, ...l.popout });
                    case e0.o.GAME_SERVER_NEW_GAMES:
                        return (0, r.jsx)(ex.YX, { guildId: t, channelRowRef: A, ...l.popout });
                    default:
                        return (0, r.jsx)("div", {});
                }
            }, [t, l?.popout, A, x]);
        a.useEffect(() => {
            i && s && o(eh.i.AUTO_DISMISS);
        }, [i, s, o]);
        let N = l?.popout != null || s,
            [I, S] = a.useState(null);
        a.useEffect(() => {
            N || S(null);
        }, [N]);
        let b = a.useCallback((e) => {
            S(e);
        }, []);
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(ed.G, {
                    ref: A,
                    className: e7.kL,
                    id: `skill-trees-${t}`,
                    renderIcon: (e) => (0, r.jsx)(eZ.BoostGemIcon, { size: "md", className: e, color: "currentColor" }),
                    background:
                        N &&
                        (0, r.jsx)("div", {
                            className: e7.Fi,
                            children: (0, r.jsx)(eJ.t, {
                                nextScene: null == I ? "animation" : "LOOP",
                                className: e7.UU,
                                sceneSegments: e8,
                                importData: () => n.e(867807).then(n.t.bind(n, 217762, 19)),
                                onScenePlay: b,
                                rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
                            }),
                        }),
                    text: (0, r.jsx)("span", {
                        className: eM()({ [e7.A7]: l?.showUnread === !0 }),
                        children: eg.intl.string(e9.default.yv3DJJ),
                    }),
                    selected: i,
                    onClick: u,
                    showUnread: l?.showUnread === !0,
                    trailing: d
                        ? (0, r.jsx)(er.E, { type: "new", variant: "primary" })
                        : (0, r.jsx)(e5, { indicator: l?.indicator }),
                }),
                E(),
            ],
        });
    });
var tt = n(156150),
    tn = n(717421),
    ti = n(834730),
    tl = n(442433),
    ts = n(230135),
    tr = n(73153);
let ta = {};
class to extends h.Ay.PersistedStore {
    static displayName = "GuildBoostingProgressBarPersistedStore";
    static persistKey = "PremiumGuildProgressBarPersistedStore";
    initialize(e) {
        null != e && (ta = e);
    }
    getState() {
        return ta;
    }
    getCountForGuild(e) {
        return ta[e];
    }
}
let td = new to(tr.h, {
    APPLIED_GUILD_BOOST_COUNT_UPDATE: function (e) {
        let { guildId: t, premiumCount: n } = e;
        ta = { ...ta, [t]: n };
    },
    APPLIED_GUILD_BOOST_COUNT_RESET: function () {
        ta = {};
    },
});
var tc = n(147925),
    tu = n(363487),
    th = n(568065);
function tm(e) {
    return (0, a.useMemo)(() => {
        if (null == e) return 0;
        let t = e?.features.has(H.GuildFeatures.PREMIUM_TIER_3_OVERRIDE) === !0 ? 0 : H.M2T[H.TVA.TIER_3],
            n = Object.values(th.sy),
            i = Object.values(th.YV);
        return (
            n.concat(i).forEach((n) => {
                null == n.includedInLevel && (n.isEnabled?.(e.id) ?? !0) && (t += n.boostPrice);
            }),
            t
        );
    }, [e]);
}
var tg = n(196577);
let tA = (e) => {
    let { appliedBoostCount: t, maxBoostCount: n, premiumSubscriberCount: i, className: l, ref: s } = e,
        o = t >= n,
        d = Math.min((t / n) * 100, 100),
        c = `calc(${d}% - 4px)`,
        [u, h] = (0, tn.z)(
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
            className: tg.hQ,
            children: [
                (0, r.jsx)("div", { className: eM()(tg.L$, l) }),
                (0, r.jsx)(tt.animated.div, { className: eM()(tg.qB, { [tg.mu]: d <= 5 }), style: u }),
                (0, r.jsxs)("div", {
                    className: tg.FS,
                    children: [
                        (0, r.jsxs)("div", {
                            className: tg.Ui,
                            children: [
                                (0, r.jsx)(ti.E, {
                                    className: tg.Qq,
                                    variant: "body-xs/semibold",
                                    children: eg.intl.string(e9.default.NI6Ihe),
                                }),
                                i >= n &&
                                    (0, r.jsx)(ti.E, {
                                        className: tg.Qq,
                                        variant: "body-xs/semibold",
                                        children: "\uD83C\uDF89",
                                    }),
                            ],
                        }),
                        (0, r.jsxs)("div", {
                            className: tg.Ui,
                            children: [
                                (0, r.jsx)(ti.E, {
                                    className: eM()(tg.Qq, tg.ue),
                                    variant: "body-xs/semibold",
                                    children: o
                                        ? eg.intl.formatToPlainString(e9.default["Ehpq+7"], { appliedBoostCount: t })
                                        : eg.intl.formatToPlainString(e9.default["/rbPDs"], {
                                              appliedBoostCount: t,
                                              maxBoostCount: n,
                                          }),
                                }),
                                (0, r.jsx)(tc.A, {
                                    width: 12,
                                    height: 12,
                                    direction: tc.A.Directions.RIGHT,
                                    className: eM()(tg.Qq, tg.ue, tg.OW),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        })
    );
};
function tf(e) {
    let { guild: t, withMargin: i } = e,
        l = tm(t),
        s = (0, tu.A)(t.id),
        o = a.useCallback(() => {
            (0, e6.A)(t.id, z.A.GUILD_BOOSTING_SIDEBAR_DISPLAY);
        }, [t.id]),
        d = (0, h.bG)([td], () => td.getCountForGuild(t.id) ?? 0);
    a.useEffect(() => {
        d !== t.premiumSubscriberCount && (0, ts.u)(t.id, t.premiumSubscriberCount);
    }, [t.id, d, t.premiumSubscriberCount]);
    let c = a.useCallback(
        (e) => {
            s &&
                (0, tl.L3)(e, async () => {
                    let { default: e } = await n.e(371728).then(n.bind(n, 709843));
                    return (n) => (0, r.jsx)(e, { ...n, guild: t });
                });
        },
        [s, t],
    );
    return (0, r.jsx)(el.D, {
        "aria-label": void 0,
        role: "button",
        focusProps: { offset: { left: 10, right: 4 } },
        onClick: o,
        className: eM()(tg.kL, { [tg.aF]: i }),
        onContextMenu: c,
        children: (0, r.jsx)(tA, {
            appliedBoostCount: d,
            maxBoostCount: l,
            premiumSubscriberCount: t.premiumSubscriberCount,
        }),
    });
}
function tp(e) {
    let { guild: t, withMargin: n } = e;
    return (0, r.jsx)(tf, { guild: t, withMargin: n });
}
tA.displayName = "GuildPowerupsProgressBarUI";
var tC = n(455234),
    tx = n(181079),
    tE = n(607567),
    tN = n(403362),
    tI = n(996439),
    tS = n(661191),
    t_ = n(63995),
    tb = n(597886);
function tj(e) {
    let { voiceState: t, userNick: n, user: i } = e,
        l = (0, tE.hz)(t, n);
    return { user: i, voiceState: t, nick: n, comparator: l };
}
var tv = n(787541),
    tG = n(179913),
    ty = n(600761),
    tR = n(95701),
    tM = n(72314),
    tT = n(808728),
    tL = n(791513),
    tU = n(960755),
    tD = n(633965),
    tO = n(164636),
    tP = n(945810),
    tw = n(951178),
    tV = n(246338);
let tH = "useGuildActionRows";
var tk = n(41200),
    tB = n(831617),
    tF = n(589603),
    tW = n(496767),
    tz = n(134413),
    tK = n(202776),
    tY = n(701785),
    tX = n(101611),
    t$ = n(473529),
    tq = n(978165),
    tZ = n(960253),
    tJ = n(770666),
    tQ = n(508654),
    t0 = n(521427),
    t1 = n(871123),
    t3 = n(281405),
    t6 = n(3026),
    t2 = n(43990),
    t4 = n(499373),
    t9 = n(559106),
    t7 = n(847374),
    t5 = n(285796),
    t8 = n(983851),
    ne = n(914430),
    nt = n(47167),
    nn = n(485947),
    ni = n(970853),
    nl = n(93055),
    ns = n(349828),
    nr = n(714572),
    na = n(551851),
    no = n(391507);
function nd(e) {
    e.stopPropagation();
}
function nc(e) {
    let { label: t, onClick: n, tabIndex: i } = e;
    return (0, r.jsx)(ei.m, {
        text: t,
        children: (0, r.jsx)(el.D, {
            className: eM()(no.c9, no.ih),
            onClick: n,
            tabIndex: i,
            role: "button",
            "aria-label": t,
            children: (0, r.jsx)(t4.PlusMediumIcon, { size: "xs", color: "currentColor", className: no.hs }),
        }),
    });
}
let nu = F(
        a.memo(function (e) {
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
                A = (0, h.bG)([V.Ay], () => V.Ay.isChannelMuted(i.getGuildId(), i.id)),
                f = (0, h.bG)([L.A], () => L.A.isCollapsed(i.id)),
                p = (0, h.bG)([P.A], () => P.A.can(H.xBc.MANAGE_CHANNELS, i)),
                C = (0, nt.Ay)(i);
            t = null != u ? (d > u ? no.mU : no.TR) : no.fx;
            let x = a.useCallback(() => {
                    f ? (0, ne.fh)(i.id) : (0, ne.Gv)(i.id);
                }, [i.id, f]),
                E = a.useCallback(
                    (e) => {
                        if ("null" !== i.id) {
                            let t = O.A.getGuild(i.getGuildId());
                            null != t &&
                                (0, tl.L3)(e, async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(926132),
                                        n.e(393336),
                                        n.e(391763),
                                        n.e(491001),
                                        n.e(676156),
                                        n.e(603998),
                                        n.e(550033),
                                        n.e(412255),
                                        n.e(150773),
                                        n.e(63340),
                                        n.e(430997),
                                        n.e(379995),
                                        n.e(591377),
                                        n.e(35723),
                                        n.e(566378),
                                        n.e(22056),
                                    ]).then(n.bind(n, 914907));
                                    return (n) => (0, r.jsx)(e, { ...n, channel: i, guild: t });
                                });
                        }
                    },
                    [i],
                ),
                N = a.useCallback(() => {
                    let e = i.type === H.rbe.GUILD_CATEGORY ? null : i.type,
                        t = i.getGuildId();
                    null != t &&
                        (0, _.mM)(async () => {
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
                                n.e(740524),
                                n.e(28456),
                                n.e(298107),
                                n.e(258709),
                                n.e(819193),
                                n.e(507775),
                                n.e(637038),
                                n.e(325038),
                                n.e(851359),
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
                I = (function (e, t) {
                    let n = (0, h.bG)([tx.A], () => tx.A.autoAddThreadsMode === ns.AK),
                        { isAtLimit: i } = (0, nl.ft)();
                    return n &&
                        i &&
                        null != t &&
                        (0, M.ai)(e.getGuildId()) &&
                        e.type === H.rbe.GUILD_CATEGORY &&
                        t.trim().toLowerCase() === ns.A.toLowerCase()
                        ? { label: eg.intl.string(nr.default.WsUrMD), tooltip: eg.intl.string(nr.default.dW9Kov) }
                        : null;
                })(i, C),
                S = (0, ni.A)(i);
            null == S && p && !o && (S = { label: eg.intl.string(eg.t["fUYU+j"]), perform: N });
            let { role: b, tabIndex: j, ...v } = (0, c.rm)(i.id),
                G = a.useRef(null),
                y = a.useRef(null),
                R = (0, r.jsxs)("li", {
                    className: t,
                    "data-dnd-name": C,
                    children: [
                        (0, r.jsx)(t9.vN, {
                            focusTarget: G,
                            ringTarget: y,
                            offset: { left: 4, right: 4 },
                            children: (0, r.jsxs)("div", {
                                ref: y,
                                className: eM()(no.Ki, no.iE, { [no.yZ]: f, [no.SU]: A, [no.vk]: !0 }),
                                onContextMenu: E,
                                children: [
                                    (0, r.jsxs)(el.D, {
                                        innerRef: G,
                                        className: no.rb,
                                        tabIndex: j,
                                        ...v,
                                        onClick: x,
                                        "aria-label": eg.intl.formatToPlainString(eg.t.y5l3J2, { categoryName: C }),
                                        "aria-expanded": !f,
                                        focusProps: { enabled: !1 },
                                        children: [
                                            (0, r.jsx)(nn.A, {
                                                className: no.UU,
                                                children: (0, r.jsx)(t6.A, { children: C }),
                                            }),
                                            null != I
                                                ? (0, r.jsx)("span", {
                                                      className: no.qS,
                                                      children: (0, r.jsx)(ei.m, {
                                                          asContainer: !0,
                                                          text: I.tooltip,
                                                          children: (0, r.jsx)(er.E, {
                                                              type: { text: I.label },
                                                              variant: "secondary",
                                                          }),
                                                      }),
                                                  })
                                                : null,
                                            m
                                                ? null
                                                : (0, r.jsx)(t7.ChevronSmallDownIcon, {
                                                      size: "md",
                                                      color: "currentColor",
                                                      className: no.Kk,
                                                  }),
                                        ],
                                    }),
                                    (0, r.jsx)("div", {
                                        onClick: nd,
                                        className: no.Y_,
                                        children:
                                            null != S
                                                ? (0, r.jsx)(nc, { label: S.label, onClick: S.perform, tabIndex: j })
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
    ),
    nh = a.memo(function (e) {
        let { name: t, onDismiss: n, className: i } = e;
        return (0, r.jsx)("li", {
            className: eM()(i, no.fx),
            children: (0, r.jsxs)("div", {
                className: eM()(no.Ki, no._V),
                children: [
                    (0, r.jsx)("div", {
                        className: no.rb,
                        children: (0, r.jsx)(nn.A, { className: no.UU, children: (0, r.jsx)(t6.A, { children: t }) }),
                    }),
                    null != n
                        ? (0, r.jsx)(ei.m, {
                              asContainer: !0,
                              ariaHidden: !0,
                              text: eg.intl.string(eg.t["5qNmsU"]),
                              children: (0, r.jsx)(el.D, {
                                  className: no.r,
                                  onClick: n,
                                  "aria-label": eg.intl.formatToPlainString(eg.t["fS+WZ0"], { categoryName: t }),
                                  children: (0, r.jsx)(t5.CircleXIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: no.X8,
                                  }),
                              }),
                          })
                        : null,
                ],
            }),
        });
    }),
    nm = a.memo(function (e) {
        let { category: t } = e,
            n = (0, h.bG)([na.A], () => na.A.isVoiceCategoryCollapsed(t.guild.id)),
            i = a.useCallback(() => {
                var e, i;
                n
                    ? ((e = t.guild.id), tr.h.dispatch({ type: "VOICE_CATEGORY_EXPAND", guildId: e, expand: !0 }))
                    : ((i = t.guild.id), tr.h.dispatch({ type: "VOICE_CATEGORY_COLLAPSE", guildId: i, expand: !1 }));
            }, [t.guild.id, n]);
        return (0, r.jsx)("div", {
            className: no.oA,
            children: (0, r.jsx)(t2.$, {
                variant: "secondary",
                fullWidth: !0,
                onClick: i,
                icon: t8.VoiceNormalIcon,
                text: n ? eg.intl.string(eg.t["/eB9Bg"]) : eg.intl.string(eg.t.Q2gPWl),
            }),
        });
    }),
    ng = a.memo(function (e) {
        let { category: t, channel: n } = e,
            i = (0, h.bG)([na.A], () => na.A.isVoiceCategoryCollapsed(t.guild.id));
        return i || null == n || n.record.type === H.rbe.GUILD_CATEGORY
            ? i
                ? (0, r.jsx)("li", {
                      className: no.fx,
                      children: (0, r.jsx)("div", {
                          className: eM()(no.Ki, no._V),
                          children: (0, r.jsx)(nn.A, {
                              className: no.UU,
                              children: (0, r.jsx)(t6.A, { children: eg.intl.string(eg.t["V/u9Dy"]) }),
                          }),
                      }),
                  })
                : null
            : (0, r.jsx)("div", { style: { height: 16 } });
    }),
    nA = a.memo(function (e) {
        let { channel: t } = e,
            n = (0, nt.Ay)(t);
        return (0, r.jsx)("li", {
            className: no.fx,
            children: (0, r.jsx)("div", {
                className: eM()(no.Ki, no._V),
                children: (0, r.jsx)(nn.A, { className: no.UU, children: (0, r.jsx)(t6.A, { children: n }) }),
            }),
        });
    });
var nf = n(728321),
    np = n(244083);
let nC = { origin: { x: -36, y: 7 }, targetWidth: 232, targetHeight: 40, offset: { x: 0, y: 0 } };
var nx = n(906659);
let nE = a.memo(function (e) {
    let {
            sectionIndex: t,
            guild: n,
            guildChannels: i,
            guildChannelsVersion: l,
            selectedChannelId: s,
            disableManageChannels: o,
        } = e,
        d = a.useCallback(() => {
            let e = i.getCategoryFromSection(i.recentsSectionNumber);
            if (null == e) return;
            let t = null,
                l = e.getShownChannelAndThreadIds();
            (null != s && l.includes(s) && (t = (0, eY.xb)(i)), (0, eY.DD)(n.id, l, t));
        }, [n.id, s, i, l]),
        { density: c } = (0, x.wR)(),
        u = "compact" === c ? 8 : 12;
    switch (t) {
        case 1:
            return (0, r.jsx)("div", { style: { height: u } });
        case 4:
            if (n.features.has(H.GuildFeatures.HUB)) return null;
            return (0, r.jsx)("div", { style: { height: u } });
        case 2:
            return (0, r.jsx)(nh, { name: eg.intl.string(eg.t.mlPMCy) });
        case i.recentsSectionNumber:
            return (0, r.jsx)(nh, { name: eg.intl.string(eg.t.gKcrqM), onDismiss: d });
        case i.voiceChannelsSectionNumber: {
            let e = i.getCategoryFromSection(i.voiceChannelsSectionNumber);
            if (null == e || e.isEmpty()) return null;
            let n = i.getChannelFromSectionRow(t, 0)?.channel;
            return (0, r.jsxs)(a.Fragment, {
                children: [(0, r.jsx)("div", { className: nx.ts }), (0, r.jsx)(ng, { category: e, channel: n })],
            });
        }
        case 5: {
            let e = i.getNamedCategoryFromSection(t);
            if (null == e) return null;
            return (0, r.jsx)(nu, {
                channel: e.record,
                position: e.position,
                disableManageChannels: o,
                children: (0, r.jsx)(nf.A, {
                    inlineSpecs: nC,
                    arrowAlignment: np.oN.TOP,
                    tutorialId: "organize-by-topic",
                    position: "right",
                }),
            });
        }
        default: {
            let e = i.getNamedCategoryFromSection(t);
            if (null == e) return null;
            return (0, r.jsx)(nu, { channel: e.record, position: e.position, disableManageChannels: o });
        }
    }
});
var nN = n(104171),
    nI = n(186369),
    nS = n(970812),
    n_ = n(147036),
    nb = n(648787);
function nj(e, t, n) {
    return {
        hasDivider:
            !(function (e, t) {
                if (1 === t) {
                    let t = e.getGuildActionSection().getRows();
                    return (
                        (1 === t.length && t[0] === t3.n.GUILD_PREMIUM_PROGRESS_BAR) ||
                        e.getGuildActionSection().isEmpty()
                    );
                }
                return 0 === e.getSections(!1)[t];
            })(e, n) &&
            (1 === n ||
                ((0, nb.s8)(e.id)
                    ? n !== e.getSections(!1).length - 1
                    : 2 === n ||
                      (!!t && 4 !== n && (n === e.recentsSectionNumber || (e.voiceChannelsSectionNumber, !1))))),
        canHaveVoiceSummary:
            1 !== n && 2 !== n && 4 !== n && n !== e.recentsSectionNumber && n !== e.voiceChannelsSectionNumber,
    };
}
let nv = a.memo(function (e) {
        let { guildChannels: t, guildChannelsVersion: n } = e,
            i = a.useMemo(() => t.getCategoryFromSection(t.voiceChannelsSectionNumber), [t, n]);
        return null == i ? null : (0, r.jsx)(nm, { category: i });
    }),
    nG = a.memo(function (e) {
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
            { hasDivider: u, canHaveVoiceSummary: m } = a.useMemo(() => nj(n, c, t), [n, c, t, i]),
            g = a.useMemo(() => (1 === t ? null : n.getCategoryFromSection(t)), [n, t, i]),
            A = (0, eX.jN)(s),
            { enableWaveformIcon: f } = (0, nI.b)(s, "ChannelListSectionFooter"),
            p = (0, h.yK)(
                [V.Ay],
                () => {
                    if (null == g || !g.isCollapsed || !m) return [];
                    let e = g.getChannelRecords(),
                        t = [];
                    for (let n of e) {
                        if (!n.isGuildVocal()) continue;
                        let e = V.Ay.isChannelOrParentOptedIn(s, n.id);
                        (!A || e) && t.push(n);
                    }
                    return t;
                },
                [g, m, s, A],
            ),
            C = a.useMemo(
                () => (0, n_.fK)({ channels: p, selectedChannelId: o, selectedVoiceChannelId: d, voiceStates: l }),
                [p, o, d, l],
            );
        if (t === n.voiceChannelsSectionNumber) return (0, r.jsx)(nv, { guildChannels: n, guildChannelsVersion: i });
        let x = u ? (0, r.jsx)("div", { className: nx.ts }) : null;
        return m && 0 !== C.length
            ? (0, r.jsxs)(r.Fragment, {
                  children: [
                      (0, r.jsx)("div", {
                          className: nx.qz,
                          children: (0, r.jsx)(nN.Ay, {
                              renderIcon: !0,
                              users: C,
                              max: 8,
                              showUserPopout: !0,
                              guildId: s,
                              renderLeadingIcon: f
                                  ? (e) => (0, r.jsx)(nS.A, { color: "currentColor", className: eM()(e, ef.Gj) })
                                  : void 0,
                          }),
                      }),
                      x,
                  ],
              })
            : x;
    });
var ny = n(683063),
    nR = n(289873),
    nM = n(513425),
    nT = n(722701),
    nL = n(811587),
    nU = n(731084),
    nD = n(966507),
    nO = n(381991),
    nP = n(845079),
    nw = n(738601),
    nV = n(800202),
    nH = n(583114);
function nk(e) {
    let { withGuildIcon: t, lastRowExtraHeight: n = 0 } = e,
        { density: i } = (0, x.wR)();
    return (0, r.jsx)("div", {
        className: eM()(nH.eh, { [nH.ET]: t }),
        style: { bottom: ("cozy" === i ? 28 : 24) + n },
    });
}
function nB(e) {
    let { isLast: t, withGuildIcon: n } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(nF, { withGuildIcon: n }),
            t
                ? null
                : (0, r.jsx)(nF, {
                      withGuildIcon: n,
                      inverted: !0,
                      style: { transform: "rotateX(180deg) translateY(-9px)" },
                  }),
        ],
    });
}
function nF(e) {
    let { style: t, withGuildIcon: n, inverted: i } = e,
        l = { className: eM()(nH.GI, { [nH.a7]: n }, { [nH.BJ]: i }), style: t, "aria-hidden": !0, focusable: !1 },
        { density: s } = (0, x.wR)();
    switch (s) {
        case "cozy":
            return (0, r.jsxs)("svg", {
                ...l,
                width: "10",
                height: "20",
                viewBox: "0 0 10 20",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [
                    (0, r.jsx)("path", {
                        d: "M0 15H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 4H2V15H0V4ZM2 4H0C0 3.4477.4477 3 1 3c.5523 0 1 .4477 1 1Z",
                        fill: "currentColor",
                    }),
                    (0, r.jsx)("path", {
                        d: "M6 20V18H9v2H6Zm3 0V18s1 0 1 1-1 1-.989 1.004ZM6 18v2H5V18H6Z",
                        fill: "currentColor",
                    }),
                ],
            });
        case "compact":
            return (0, r.jsxs)("svg", {
                ...l,
                width: "10",
                height: "19",
                viewBox: "0 0 10 19",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [
                    (0, r.jsx)("path", {
                        d: "M0 11H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 0H2V11H0V0ZM2 0H0C0-.5523.4477-1 1-1c.5523 0 1 .4477 1 1Z",
                        fill: "currentColor",
                    }),
                    (0, r.jsx)("path", {
                        d: "M6 16V14H9v2H6Zm3 0V14s1 0 1 1-1 1-.989 1.004ZM6 14v2H5V14H6Z",
                        fill: "currentColor",
                    }),
                ],
            });
        default:
            return (0, r.jsxs)("svg", {
                ...l,
                width: "10",
                height: "19",
                viewBox: "0 0 10 19",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [
                    (0, r.jsx)("path", {
                        d: "M0 13H2c0 1.6569 1.3432 3 3 3v2c-2.7614 0-5-2.2386-5-7ZM0 2H2V13H0V2ZM2 2H0C0 1.4477.4477 1 1 1c.5523 0 1 .4477 1 1Z",
                        fill: "currentColor",
                    }),
                    (0, r.jsx)("path", {
                        d: "M6 18V16H9v2H6Zm3 0V16s1 0 1 1-1 1-.989 1.004ZM6 16v2H5V16H6Z",
                        fill: "currentColor",
                    }),
                ],
            });
    }
}
var nW = n(258576),
    nz = n(672812),
    nK = n(512656),
    nY = n(447199),
    nX = n(162052);
let n$ = { transform: "rotateX(180deg) translateY(-9px)" };
function nq(e) {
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
                    [nM.A, nT.A],
                    () => ({
                        activity: nM.A.getThinkingActivity(e),
                        compacting: nM.A.isCompacting(e),
                        retry: nM.A.getModelRetry(e),
                        saving: nM.A.isSaving(e),
                        publishing: nT.A.getPublishStatus(e)?.publishing === !0,
                        publishAdds: (0, nL.fc)(nT.A.getPublishStatus(e), nT.A.getPublishAdds(e)),
                    }),
                    [e],
                ),
                o = (0, nD.A)(i),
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
                label: (0, nU.Dy)(
                    { activity: t, compacting: n, retry: i, saving: l, publishing: s, publishAdds: r },
                    o,
                ),
                detail: c,
            };
        })(t);
    return (0, r.jsx)(ny.u, {
        title: null != i ? n : void 0,
        body: i ?? n,
        lineClamp: 4,
        position: "right",
        ariaHidden: !0,
        children: (0, r.jsx)("div", {
            className: ef.yW,
            "aria-hidden": !0,
            children: (0, r.jsx)(nR.y, { type: nR.t.SPINNING_CIRCLE_SIMPLE, className: nK.u1, itemClassName: nK.pu }),
        }),
    });
}
function nZ(e) {
    let { projectId: t, guildId: n, selected: i } = e,
        l = eg.intl.string(nW.default.bWzWw9),
        s = a.useCallback(
            (e) => {
                (e.stopPropagation(), (0, Q.tb)(t), i && (0, ec.pX)((0, $.EB)(n)));
            },
            [t, n, i],
        );
    return (0, r.jsx)(ei.m, {
        text: l,
        ariaHidden: !0,
        children: (0, r.jsx)(el.D, {
            className: ef.Xs,
            onClick: s,
            "aria-label": l,
            children: (0, r.jsx)(es.XSmallIcon, { size: "xs", color: "currentColor", className: ef.gE }),
        }),
    });
}
let nJ = a.memo(function (e) {
    let { project: t, guildId: i, isLast: l, selected: s } = e,
        o = t.id,
        d = (0, nw.yX)(o),
        u = "working" === d,
        h = "unread" === d && !s,
        { role: m, ...g } = (0, c.rm)(`conjure-project-${o}`),
        A = a.useRef(null),
        f = a.useCallback(() => (0, nO.A)(o, "project_list"), [o]),
        { onContextMenu: p, importInput: C } = (function (e, t) {
            let i = e.id,
                { onExport: l, onImport: s, importInput: o } = (0, nV.A)(e);
            return {
                onContextMenu: a.useCallback(
                    (e) => {
                        (0, tl.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(304350),
                                n.e(365910),
                                n.e(763096),
                                n.e(916758),
                                n.e(356664),
                                n.e(741111),
                                n.e(414712),
                                n.e(356675),
                                n.e(528384),
                                n.e(443643),
                                n.e(886913),
                                n.e(381821),
                                n.e(807476),
                                n.e(745493),
                                n.e(676821),
                                n.e(753376),
                                n.e(570226),
                                n.e(642761),
                                n.e(702998),
                                n.e(916519),
                                n.e(36509),
                                n.e(791235),
                                n.e(744595),
                                n.e(385540),
                                n.e(241989),
                                n.e(123978),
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
        x = [t.name, u ? eg.intl.string(nW.default["Y8pS+n"]) : h ? eg.intl.string(nW.default["N+3Pzk"]) : null]
            .filter((e) => null != e)
            .join(", ");
    return (0, r.jsxs)("li", {
        role: m,
        className: eM()(ef.fx, nK.nM, { [ef.wH]: s }),
        children: [
            (0, r.jsx)(nF, {}),
            l ? null : (0, r.jsx)(nF, { inverted: !0, style: n$ }),
            h ? (0, r.jsx)("div", { className: eM()(nz.gy, nz.WS, nK.gy) }) : null,
            (0, r.jsx)(t9.vN, {
                focusTarget: A,
                ringTarget: A,
                offset: { top: 2, bottom: 2, right: 4 },
                children: (0, r.jsx)("div", {
                    className: eM()(ef.Ki, nz.iE, nz.ZS, { [nz.J1]: s, [nz.V2]: h }),
                    children: (0, r.jsx)(el.D, {
                        ...g,
                        innerRef: A,
                        className: nz.nf,
                        onClick: f,
                        onContextMenu: p,
                        "aria-label": x,
                        focusProps: { enabled: !1 },
                        children: (0, r.jsxs)("div", {
                            className: nz.Y5,
                            children: [
                                (0, r.jsx)(nP.A, { project: t, size: "header" }),
                                (0, r.jsx)(ti.E, {
                                    variant: "body-sm/medium",
                                    color: "none",
                                    className: nz.UU,
                                    children: (0, r.jsx)(t6.A, {
                                        "aria-hidden": !0,
                                        className: u ? nX.Hz : void 0,
                                        children: t.name,
                                    }),
                                }),
                                (0, r.jsxs)("div", {
                                    className: nz.Y_,
                                    children: [
                                        u ? (0, r.jsx)(nq, { projectId: o }) : null,
                                        (0, r.jsx)(nZ, { projectId: o, guildId: i, selected: s }),
                                    ],
                                }),
                            ],
                        }),
                    }),
                }),
            }),
            C,
        ],
    });
});
function nQ(e) {
    let { guildId: t, projects: n } = e,
        i = (0, $.Xj)((0, Y.zy)().pathname);
    return 0 === n.length
        ? null
        : (0, r.jsx)("li", {
              className: nY.k,
              children: (0, r.jsxs)("ul", {
                  role: "group",
                  "aria-label": eg.intl.string(nW.default.e81UDK),
                  children: [
                      (0, r.jsx)("div", { className: nH.eh }),
                      n.map((e, l) =>
                          (0, r.jsx)(
                              nJ,
                              { project: e, guildId: t, isLast: l === n.length - 1, selected: e.id === i },
                              e.id,
                          ),
                      ),
                  ],
              }),
          });
}
var n0 = n(152367),
    n1 = n(309010);
function n3(e) {
    let { guild: t, selected: n } = e,
        i = (0, h.bG)([q.Ay], () => q.Ay.getSelectedProjectId(t.id), [t.id]),
        l = (0, h.bG)([n1.Ay], () => n1.Ay.getChannelId(), []),
        s = (0, h.bG)([w.A], () => w.A.getGuildId(), []);
    return (0, r.jsx)(ed.G, {
        id: `conjure-${t.id}`,
        renderIcon: (e) =>
            (0, r.jsx)(n0.MagicWandIcon, {
                size: "custom",
                color: "currentColor",
                width: 20,
                height: 20,
                className: e,
            }),
        text: eg.intl.string(nW.default.uk6jhJ),
        selected: n,
        onClick: () => {
            let e = l === eu.VV.CONJURE && s === t.id;
            (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.CONJURE, null == i || e ? null : i));
        },
    });
}
var n6 = n(625903),
    n2 = n(283973),
    n4 = n(933832),
    n9 = n(435183),
    n7 = n(698441),
    n5 = n(855687),
    n8 = n(816662),
    ie = n(446600),
    it = n(616356);
function ii(e, t, n) {
    return null != t && !!t && !(0, j.ws)(n, e.type);
}
function il(e, t) {
    return null == t ? ef.fx : e > t ? ef.mU : ef.TR;
}
function is(e) {
    let { channel: t, disableManageChannels: n, tabIndex: i, forceShowButtons: l, hasChannelInfo: s = !1 } = e;
    return (0, h.bG)(
        [P.A, w.A],
        () =>
            n ||
            (0, nb.s8)(w.A.getGuildId()) ||
            (!P.A.can(H.xBc.MANAGE_CHANNELS, t) &&
                !P.A.can(H.xBc.MANAGE_ROLES, t) &&
                !P.A.can(H.xBc.MANAGE_WEBHOOKS, t)) ||
            ((0, tR.tr)(t.type) && !P.A.can(H.xBc.VIEW_CHANNEL, t)) ||
            (t.isGuildVocal() && !P.A.can(H.xBc.CONNECT, t)) ||
            !tR.bk.has(t.type) ||
            t.isModeratorReportChannel(),
    )
        ? null
        : (0, r.jsx)(ei.m, {
              asContainer: !0,
              text: eg.intl.string(eg.t["3gUsJb"]),
              ariaHidden: !0,
              children: (0, r.jsx)(el.D, {
                  className: eM()(ef.Xs, { [ef.Tf]: l, [ef.bw]: s, [ef.UI]: !s }),
                  onClick: function () {
                      n9.Ay.open(t.id);
                  },
                  tabIndex: i,
                  "aria-label": eg.intl.string(eg.t["3gUsJb"]),
                  focusProps: { offset: 2 },
                  children: (0, r.jsx)(n6.SettingsIcon, { size: "xs", color: "currentColor", className: ef.gE }),
              }),
          });
}
function ir(e) {
    let {
            channel: t,
            isDefaultChannel: i = !1,
            locked: l,
            tabIndex: s,
            forceShowButtons: o,
            hasChannelInfo: d = !1,
        } = e,
        c = (0, h.bG)([O.A], () => O.A.getGuild(t.getGuildId())),
        u = (0, h.bG)([ie.A], () => ie.A.getStageInstanceByChannel(t.id), [t.id]),
        m = (0, h.bG)([n7.Ay], () => n7.Ay.getActiveEventByChannel(t.id), [t.id]),
        g = (0, h.bG)([P.A], () => (0, n5.K)(P.A, c, t, u)),
        A = (0, h.bG)([], () =>
            t?.type === H.rbe.GUILD_VOICE ? eg.intl.string(eg.t["EE+P0H"]) : eg.intl.string(eg.t["0jeAXt"]),
        ),
        f = a.useRef(null);
    if (l || !g || t.isModeratorReportChannel() || t.isThread()) return null;
    let p = (0, r.jsx)(n2.UserPlusIcon, { size: "xs", className: ef.gE, "aria-hidden": !0, color: "currentColor" });
    return (
        i &&
            (p = (0, r.jsx)(nf.A, {
                childRef: f,
                tutorialId: "instant-invite",
                position: "left",
                children: (0, r.jsx)("div", { ref: f, children: p }),
            })),
        (0, r.jsx)(ei.m, {
            asContainer: !0,
            text: A,
            ariaHidden: !0,
            children: (0, r.jsx)(el.D, {
                className: eM()(ef.Xs, { [ef.Tf]: o, [ef.bw]: d, [ef.UI]: !d }),
                onClick: function () {
                    if (null != c) {
                        let e = it.A.getAllActiveStreams().filter(
                            (e) => e.state !== H.XYD.ENDED && e.channelId === t.id,
                        );
                        (0, _.mM)(async () => {
                            let { default: i } = await Promise.all([
                                n.e(683621),
                                n.e(711162),
                                n.e(159957),
                                n.e(728136),
                                n.e(680029),
                                n.e(635864),
                                n.e(447864),
                                n.e(794704),
                            ]).then(n.bind(n, 137811));
                            return (n) =>
                                (0, r.jsx)(i, {
                                    ...n,
                                    guild: c,
                                    channel: t,
                                    streamUserId: 1 === e.length ? e[0].ownerId : null,
                                    source: H.PE1.GUILD_CHANNELS,
                                    guildScheduledEvent: m,
                                });
                        });
                    }
                },
                tabIndex: s,
                "aria-label": A,
                focusProps: { offset: 2 },
                children: p,
            }),
        })
    );
}
function ia(e) {
    let { channel: t } = e;
    return (0, r.jsx)(ei.m, {
        asContainer: !0,
        text: eg.intl.string(eg.t["ROh4T+"]),
        ariaHidden: !0,
        children: (0, r.jsx)(el.D, {
            className: ef.Xs,
            onClick: function () {
                (0, n8.Ol)(t.guild_id, t.id);
            },
            "aria-label": eg.intl.string(eg.t["ROh4T+"]),
            focusProps: { offset: 2 },
            children: (0, r.jsx)(es.XSmallIcon, { size: "xs", color: "currentColor", className: ef.gE }),
        }),
    });
}
function io(e) {
    let { channel: t } = e;
    return (0, r.jsx)(ei.m, {
        asContainer: !0,
        text: eg.intl.string(eg.t["N2c/Un"]),
        ariaHidden: !0,
        children: (0, r.jsx)(el.D, {
            className: ef.Xs,
            onClick: function () {
                (0, n8.jA)(t.guild_id, t.id, !0, { section: H.JJy.CHANNEL_LIST });
            },
            "aria-label": eg.intl.string(eg.t["N2c/Un"]),
            focusProps: { offset: 2 },
            children: (0, r.jsx)(n4.CheckmarkLargeIcon, { size: "xs", color: "currentColor", className: ef.gE }),
        }),
    });
}
class id extends a.PureComponent {
    static defaultProps = { isDefaultChannel: !1 };
    renderEditButton() {
        return (0, r.jsx)(is, { ...this.props });
    }
    renderInviteButton() {
        return (0, r.jsx)(ir, { ...this.props });
    }
    renderRemoveSuggestionButton() {
        return (0, r.jsx)(ia, { ...this.props });
    }
    renderAcceptSuggestionButton() {
        return (0, r.jsx)(io, { ...this.props });
    }
    getClassName() {
        let { position: e, sortingPosition: t } = this.props;
        return il(e, t);
    }
    isDisabled() {
        let { channel: e, sorting: t, sortingType: n } = this.props;
        return ii(e, t, n);
    }
}
var ic = n(166444),
    iu = n(790782);
let ih = F(function (e) {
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
        A = (0, h.bG)([U.A, tT.A], () => {
            let e = tT.A.getDirectoryChannelIds(t.id);
            return 0 === e.length ? null : U.A.getChannel(e[0]);
        }),
        f = (0, h.bG)([U.A], () => U.A.getChannel(A?.parent_id)),
        p = i === A?.id,
        C = (0, nt.Ay)(A),
        x = (0, h.bG)([P.A], () =>
            null != f ? P.A.can(H.xBc.MANAGE_CHANNELS, f) : null != t && P.A.can(H.xBc.MANAGE_CHANNELS, t),
        ),
        E = a.useCallback(
            (e) => {
                null != A &&
                    (0, tl.L3)(e, async () => {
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
    let N = il(l, c),
        I = ii(A, o, d),
        S = (0, r.jsx)("div", {
            className: eM()(N, { [ef.r9]: I, [ef.wH]: p }),
            "data-dnd-name": C,
            children: (0, r.jsxs)(ic.Ay, {
                className: ef.Ki,
                channel: A,
                guild: t,
                selected: p,
                onContextMenu: E,
                forceInteractable: !0,
                resolvedUnreadSetting: iu.e.ONLY_MENTIONS,
                children: [
                    (0, r.jsx)(ir, { channel: A, tabIndex: g }),
                    (0, r.jsx)(is, { channel: A, disableManageChannels: s, tabIndex: g }),
                ],
            }),
        });
    return (x && (S = m(u(S))), S);
});
var im = n(34188),
    ig = n(812095),
    iA = n(733391),
    ip = n(832163),
    iC = n(831024),
    ix = n(44724),
    iE = n(849134),
    iN = n(770178),
    iI = n(307076);
let iS = 50;
function i_(e) {
    let { children: t, ref: n } = e,
        [i, l] = a.useState(-1),
        s = a.useCallback((e) => {
            l(e.contentRect.width);
        }, []),
        o = (0, iN.w)(s, [], { fireOnMount: !0 }),
        [{ shineSpring: d }, c] = (0, tn.z)(() => ({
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
                    (0, r.jsx)(tt.animated.div, {
                        className: iI.q,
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
            className: iI.i,
            onMouseEnter: u,
            onMouseLeave: h,
            onFocus: u,
            onBlur: h,
            ref: o,
            style: { "--custom-shine-dimensions": "240px", "--custom-shine-rotated-dimensions-delta": `${iS}px` },
            children: m,
        })
    );
}
var ib = n(371794),
    ij = n(240248),
    iv = n(998218),
    iG = n(427797);
let iy = a.memo(function (e) {
    let { guild: t, selected: i } = e,
        l = a.useRef(null),
        s = a.useRef(null),
        o = (0, _.Rv)(),
        d = (0, h.bG)([eE.A], () => eE.A.hasLayers()),
        c = (0, eC.xr)((e) => e.fullScreenLayers.length > 0);
    a.useEffect(() => {
        (0, iA.Kh)(t.id);
    }, [t.id]);
    let u = (0, h.bG)([ip.A], () => ip.A.getAnnouncement(t.id)),
        m = u?.state === "success" ? u.announcement : void 0,
        [g, A] = (0, eo.x_)(en.M.GAME_SHOP_NEW_BADGE, t.id, m?.id ?? "", void 0, !0),
        f = g === en.M.GAME_SHOP_NEW_BADGE && null != m,
        p = (0, t1.nY)(t.id),
        C = (0, iC.u)({ surface: "storefront_badge", applicationId: p }),
        x = C?.tooltip,
        E = null;
    (f && (E = eg.intl.string(eg.t.y2b7CA)), null != C && (E = C.text));
    let [N, I] = (0, eo.x_)(en.M.GAME_SHOP_NEW_DROP_POPOVER, t.id, m?.id ?? ""),
        S = N === en.M.GAME_SHOP_NEW_DROP_POPOVER && null != m;
    a.useEffect(() => {
        i && (f && A(eh.i.INDIRECT_ACTION), S && I(eh.i.INDIRECT_ACTION));
    }, [A, I, i, f, S]);
    let b = a.useCallback(() => {
            (A(eh.i.TAKE_ACTION), I(eh.i.TAKE_ACTION));
            let e = (0, t1.mq)(t.id),
                n = ip.A.getStorefrontState(e)?.activePage ?? 0;
            (0, ec.pX)(H.BVt.CHANNELS_GAME_SHOP(t.id, n));
        }, [t.id, A, I]),
        j = a.useCallback(() => {
            (0, ix.X)({ guildId: t.id, forceFetch: S });
        }, [t.id, S]),
        v = a.useCallback(() => {
            I(eh.i.USER_DISMISS);
        }, [I]),
        G = a.useCallback(
            (e) => {
                null != t &&
                    (0, tl.L3)(e, async () => {
                        let { default: e } = await n.e(899523).then(n.bind(n, 41614));
                        return (n) => (0, r.jsx)(e, { ...n, guild: t });
                    });
            },
            [t],
        ),
        y = a.useCallback(() => {
            l.current?.onMouseEnter(null, 500);
        }, [l]),
        R = a.useMemo(() => {
            if (null == E) return null;
            let e = (0, r.jsx)(er.E, { type: { text: E }, variant: "primary" });
            return null != x ? (0, r.jsx)(ei.m, { asContainer: !0, text: x, children: e }) : e;
        }, [E, x]),
        M = a.useCallback(
            (e) =>
                (0, r.jsx)(ed.G, {
                    background: (0, r.jsx)("div", { className: iG.D }),
                    innerClassName: iG.Z,
                    ref: s,
                    id: `game-shop-${t.id}`,
                    renderIcon: (e) =>
                        (0, r.jsx)(im.ShopIcon, {
                            size: "custom",
                            color: "currentColor",
                            width: 20,
                            height: 20,
                            className: e,
                        }),
                    text: (0, r.jsx)(ti.E, {
                        variant: "body-md/medium",
                        className: nz.UU,
                        children: eg.intl.string(eg.t.vyaWs7),
                    }),
                    selected: i,
                    onMouseDown: j,
                    onClick: b,
                    onContextMenu: G,
                    trailing: (0, r.jsxs)(r.Fragment, { children: [R, e] }),
                }),
            [t.id, i, j, b, G, R],
        ),
        T = a.useMemo(() => {
            if (null == m) return null;
            switch (m.type) {
                case "guild-application-announcement": {
                    let e =
                            null != m.assetId
                                ? iv.A.toURLSafe((0, ib.YE)(m.applicationId, m.assetId, 256, "webp"))
                                : void 0,
                        t =
                            null != m.backgroundImageAssetId
                                ? iv.A.toURLSafe((0, ib.YE)(m.applicationId, m.backgroundImageAssetId, 256, "webp"))
                                : void 0;
                    if (null == e) return null;
                    return {
                        graphicSource: { type: "sku", imageUrl: e, backgroundImageUrl: t },
                        title: eg.intl.string(eg.t["7PvvS9"]),
                        body: eg.intl.formatToPlainString(eg.t["9J4h1a"], { applicationName: m.applicationName }),
                    };
                }
                case "guild-discord-announcement": {
                    let { videoAssetFullyQualifiedURL: e, assetFullyQualifiedURL: t } = m;
                    if ((0, ij.uJ)(e) && (0, ij.uJ)(t)) return null;
                    return {
                        graphicSource: (0, ij.uJ)(e) ? { type: "asset", src: t } : { type: "video", src: e },
                        title: m.popoverTitle,
                        body: (0, ig.M)(m.popoverBody),
                        actionLabel: m.popoverCta,
                    };
                }
                default:
                    return null;
            }
        }, [m]),
        L = a.useCallback(
            () =>
                S && null != T
                    ? (0, r.jsx)(iE.A, {
                          onActionClick: b,
                          onActionMouseDown: j,
                          onRender: y,
                          onRequestClose: v,
                          targetElementRef: s,
                          ...T,
                      })
                    : null,
            [S, T, b, j, y, v],
        );
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(i_, { ref: l, children: M }), !o && !d && !c && L()] });
});
var iR = n(740426),
    iM = n(826673),
    iT = n(591552),
    iL = n(454058),
    iU = n(217366);
function iD(e) {
    let { guild: t, selected: i } = e,
        l = (0, tK.A)(t),
        s = (0, iM.HX)(en.M.CHANNEL_BROWSER_NEW_BADGE_NUX),
        o = (0, tO.yK)([iL.A], () =>
            Array.from(iL.A.getNewChannelIds(t.id)).filter((e) => iL.A.shouldIndicateNewChannel(t.id, e)),
        ),
        d = (0, tO.bG)([iU.Ay], () => iU.Ay.hasUnread(t.id, iu.P.GUILD_ONBOARDING_QUESTION)),
        c = o.length > 2,
        u = (0, tO.bG)([iT.A, iU.Ay], () => {
            let e = iT.A.lastFetchedAt(t.id),
                n = iU.Ay.lastMessageId(t.id, iu.P.GUILD_ONBOARDING_QUESTION);
            if (null == n) return !1;
            let i = tS.default.extractTimestamp(n);
            return null != e && e > i;
        }),
        h = a.useCallback(() => {
            (0, ec.pX)(H.BVt.CHANNEL(t.id, l ? eu.VV.CUSTOMIZE_COMMUNITY : eu.VV.CHANNEL_BROWSER));
        }, [t.id, l]),
        m = a.useCallback(
            (e) => {
                (0, tl.L3)(e, async () => {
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
        (s && !d && !c) || i || u || (g = (0, r.jsx)(er.E, { type: "new", variant: "primary" })),
        (0, r.jsx)(ed.G, {
            id: `channels-${t.id}`,
            renderIcon: (e) =>
                (0, r.jsx)(iR.ChannelListMagnifyingGlassIcon, { size: "md", color: "currentColor", className: e }),
            text: l ? eg.intl.string(eg.t.h9mGOP) : eg.intl.string(eg.t.et6wav),
            selected: i,
            onClick: h,
            onContextMenu: m,
            trailing: g,
        })
    );
}
var iO = n(855473);
function iP(e) {
    let { guild: t, selected: n } = e;
    return (0, r.jsx)(ed.G, {
        id: `home-tab-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(iO.SignPostIcon, { size: "md", color: "currentColor", className: e }),
        text: eg.intl.string(eg.t.VbpLyU),
        selected: n,
        onClick: function () {
            (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.GUILD_HOME));
        },
    });
}
var iw = n(534514),
    iV = n(5373),
    iH = n(65995),
    ik = n(195702);
function iB(e, t) {
    return (0, r.jsx)(ti.E, { variant: "body-xs/semibold", color: "text-default", children: e }, t);
}
let iF = a.memo(function (e) {
    let { guild: t } = e,
        n = (0, h.bG)([tY.h], () => tY.h.getNewMemberActions(t.id), [t.id]),
        i = (0, h.bG)([iH.A], () => iH.A.getCompletedActions(t.id)),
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
                  (0, r.jsxs)(el.D, {
                      ...o,
                      role: "button",
                      focusProps: { offset: { right: 4 } },
                      className: ik.G9,
                      onClick: function () {
                          (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.GUILD_HOME));
                      },
                      children: [
                          (0, r.jsxs)("div", {
                              className: ik.A1,
                              children: [
                                  (0, r.jsx)(iw.D, {
                                      variant: "heading-xs/semibold",
                                      children: eg.intl.string(eg.t.SnrR3x),
                                  }),
                                  (0, r.jsxs)("div", {
                                      className: ik.Ib,
                                      children: [
                                          (0, r.jsx)(ti.E, {
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              className: ik.Cv,
                                              children: eg.intl.format(eg.t.eqZ1lW, {
                                                  numberHook: iB,
                                                  total: s.toString(),
                                                  completed: l.toString(),
                                              }),
                                          }),
                                          (0, r.jsx)(tc.A, {
                                              className: ik.UE,
                                              width: 16,
                                              height: 16,
                                              direction: tc.A.Directions.RIGHT,
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                          (0, r.jsx)(iV.i, {
                              className: ik.hr,
                              foregroundGradientColor: [
                                  m.A.unsafe_rawColors.GREEN_300.css,
                                  m.A.unsafe_rawColors.GREEN_230.css,
                              ],
                              percent: (l / s) * 100 + 3,
                              animate: !0,
                          }),
                      ],
                  }),
                  (0, r.jsx)("div", { role: "separator", className: ik.yF }),
              ],
          });
});
var iW = n(581925);
function iz(e) {
    let { guild: t, selected: n } = e;
    return (0, r.jsx)(ed.G, {
        id: `official-messages-page-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(iW.StampIcon, { size: "md", color: "currentColor", className: e }),
        text: eg.intl.string(eg.t.xHEzFh),
        selected: n,
        onClick: function () {
            (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.GUILD_OFFICIAL_MESSAGES));
        },
    });
}
var iK = n(514179);
function iY(e) {
    let { guild: t, selected: i } = e;
    return (0, r.jsx)(ed.G, {
        id: `subscriptions-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(iK.A, { className: e }),
        text: eg.intl.string(eg.t["KzCF/6"]),
        selected: i,
        onClick: function () {
            (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.ROLE_SUBSCRIPTIONS));
        },
        onContextMenu: function (e) {
            null != t &&
                (0, tl.L3)(e, async () => {
                    let { default: e } = await n.e(902097).then(n.bind(n, 238312));
                    return (n) => (0, r.jsx)(e, { ...n, guild: t });
                });
        },
    });
}
var iX = n(506774),
    i$ = n(149468),
    iq = n(289397),
    iZ = n(486418),
    iJ = n(575926),
    iQ = n(440293),
    i0 = n(129230),
    i1 = n(634654),
    i3 = n(888918);
function i6(e) {
    let { guildId: t, selected: n, handleClick: i } = e,
        l = (0, iQ.w)(t),
        s = (0, tO.bG)([O.A], () => O.A.getGuild(t)),
        a = s?.features.has(H.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE) === !0,
        o = "false" === iX.w.get(i1.bJ, "false"),
        d = (0, tO.bG)([W.Ay], () => W.Ay.useReducedMotion);
    return (0, r.jsx)(ed.G, {
        id: `shop-${t}`,
        className: eM()(i3.A2, { [i3.wH]: n, [i3.ST]: o }),
        innerClassName: i3.LE,
        renderIcon: (e) => (0, r.jsx)(iJ.h, { width: 20, height: 20, className: eM()([e, i3.sV]) }),
        text: eg.intl.string(eg.t.al5EXL),
        selected: n,
        onClick: i,
        trailing: (0, r.jsxs)("div", {
            className: i3.ai,
            children: [
                d
                    ? (0, r.jsx)("div", {
                          className: i3.Ad,
                          children: (0, r.jsx)(er.E, { type: "new", variant: "primary" }),
                      })
                    : (0, r.jsx)("img", {
                          src: (0, iq.n)("server_products/storefront/money.gif"),
                          className: i3.TG,
                          alt: "",
                      }),
                n &&
                    (0, r.jsx)(el.D, {
                        className: i3.b,
                        onClick: function (e) {
                            (e.stopPropagation(),
                                (0, iM.Dr)(en.M.SERVER_SHOP_PHANTOM_PREVIEW),
                                i0.default.track(H.HAw.GUILD_SHOP_PREVIEW_CLICK, {
                                    ...(0, i$.H$)(t),
                                    action_taken: i1.hN.DISMISS_CHANNEL_ROW,
                                }),
                                (l && a) || (0, ec.bG)(H.BVt.CHANNEL(t, tT.A.getDefaultChannel(t)?.id)));
                        },
                        "aria-label": eg.intl.string(eg.t.cpT0Cq),
                        children: (0, r.jsx)(t5.CircleXIcon, { size: "xs", color: "currentColor" }),
                    }),
            ],
        }),
    });
}
function i2(e) {
    let { guild: t, selected: i } = e;
    function l() {
        (iX.w.set(i1.bJ, "true"), (0, ec.pX)(H.BVt.CHANNEL(t.id, eu.VV.GUILD_SHOP)));
    }
    return (0, iZ.P)(t)
        ? (0, r.jsx)(i6, { guildId: t.id, selected: i, handleClick: l })
        : (0, r.jsx)(ed.G, {
              id: `shop-${t.id}`,
              renderIcon: (e) => (0, r.jsx)(iJ.h, { width: 20, height: 20, className: e }),
              text: eg.intl.string(eg.t.al5EXL),
              selected: i,
              onClick: l,
              onContextMenu: function (e) {
                  null != t &&
                      (0, tl.L3)(e, async () => {
                          let { default: e } = await n.e(852565).then(n.bind(n, 345332));
                          return (n) => (0, r.jsx)(e, { ...n, guild: t });
                      });
              },
          });
}
var i4 = n(308528),
    i9 = n(534890),
    i7 = n(262763),
    i5 = n(499211),
    i8 = n(406704),
    le = n(747926),
    lt = n(977997),
    ln = n(807632),
    li = n(37411);
function ll(e) {
    let { thread: t, tabIndex: n } = e,
        i = (0, ln.YG)(t),
        l = (0, ln.IO)(t),
        s = (0, i8._M)(t);
    return i && l && s ? (0, r.jsx)(ls, { thread: t, tabIndex: n }) : null;
}
function ls(e) {
    let { thread: t, tabIndex: n } = e,
        i = (0, h.bG)([lt.A], () => lt.A.isInChannel(t.id), [t.id]),
        { needSubscriptionToAccess: l } = (0, i5.A)(t.id),
        s = a.useCallback(() => {
            i7.A.handleVoiceConnect({ channel: t, connected: i, needSubscriptionToAccess: l, locked: !1 });
        }, [t, i, l]),
        o = a.useCallback(() => {
            (0, le.JA)(t, !0, li.H9.CHANNEL_LIST);
        }, [t]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ei.m, {
                asContainer: !0,
                text: eg.intl.string(eg.t["96ANUN"]),
                children: (0, r.jsx)(el.D, {
                    className: ef.Xs,
                    onClick: s,
                    tabIndex: n,
                    "aria-label": eg.intl.string(eg.t["96ANUN"]),
                    children: (0, r.jsx)(t8.VoiceNormalIcon, { size: "xs", color: "currentColor", className: ef.gE }),
                }),
            }),
            (0, r.jsx)(ei.m, {
                asContainer: !0,
                text: eg.intl.string(eg.t.ZXxLQg),
                children: (0, r.jsx)(el.D, {
                    className: ef.Xs,
                    onClick: o,
                    tabIndex: n,
                    "aria-label": eg.intl.string(eg.t.ZXxLQg),
                    children: (0, r.jsx)(i9.ChatIcon, { size: "xs", color: "currentColor", className: ef.gE }),
                }),
            }),
        ],
    });
}
var lr = n(753502),
    la = n(152007);
function lo(e) {
    return null != e && e > 0;
}
var ld = n(182637),
    lc = n(428689),
    lu = n(525093);
function lh(e) {
    let { total: t, users: n, videoLimit: i } = e;
    return (0, r.jsxs)("div", {
        className: lu.iE,
        children: [
            (0, r.jsxs)(ti.E, {
                tag: "span",
                color: "text-subtle",
                variant: "body-xs/medium",
                className: eM()(lu.VV, { [lu.Ki]: i, [lu.$G]: n >= 100 }),
                children: [
                    i ? (0, r.jsx)(lc.VideoIcon, { size: "md", color: "currentColor", className: lu.LB }) : null,
                    n.toString().padStart(2, "0"),
                ],
            }),
            (0, r.jsx)(ti.E, {
                tag: "span",
                color: "text-subtle",
                variant: "body-xs/medium",
                className: eM()(lu.X5, { [lu.$G]: t >= 100 }),
                children: t.toString().padStart(2, "0"),
            }),
        ],
    });
}
function lm(e) {
    let { channel: t, video: n, userCount: i } = e,
        { limit: l } = (0, ld.A)(t),
        s = -1,
        a = !1;
    return (
        t.userLimit > 0 && (s = t.userLimit),
        n && l > 0 && ((a = s < 0 || l < s), (s = s > 0 ? Math.min(s, l) : l)),
        (0, r.jsx)(lh, { users: i, total: s, videoLimit: a })
    );
}
var lg = n(941329),
    lA = n(146630);
function lf(e) {
    let { mentionsCount: t, isMentionLowImportance: n, channelId: i } = e,
        l = (0, lg.A)({ channelId: i }, t, n);
    return (0, r.jsx)("div", {
        className: lA.R,
        "aria-hidden": !0,
        children: (0, r.jsx)(eS.hV, {
            count: t,
            style: l?.textStyle,
            color:
                l?.background ??
                (n ? m.A.colors.BACKGROUND_MOD_STRONG.css : m.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
        }),
    });
}
var lp = n(588224);
function lC(e) {
    let { thread: t, countInVoice: n, hasVideo: i, mentionCount: l, isMentionLowImportance: s } = e,
        a = n > 0 && t.userLimit > 0,
        o = lo(l);
    return a || o
        ? (0, r.jsxs)("div", {
              className: ef.yW,
              children: [
                  a ? (0, r.jsx)(lm, { userCount: n, video: i, channel: t }) : null,
                  o ? (0, r.jsx)(lf, { channelId: t.id, mentionsCount: l, isMentionLowImportance: s }) : null,
              ],
          })
        : null;
}
let lx = a.memo(function (e) {
        let { thread: t, isSelectedChannel: i, isSelectedVoice: l, isLast: s, withGuildIcon: o } = e,
            d = (0, h.bG)([tE.Ay], () => tE.Ay.getVoiceStatesForChannel(t), [t]),
            u = (0, h.bG)([lt.A], () => lt.A.hasVideo(t.id)),
            m = (0, nt.Ay)(t),
            {
                unread: g,
                mentionCount: A,
                isMentionLowImportance: f,
            } = (0, h.cf)([iU.Ay], () => ({
                unread: iU.Ay.hasUnread(t.id),
                mentionCount: iU.Ay.getMentionCount(t.id),
                isMentionLowImportance: iU.Ay.getIsMentionLowImportance(t.id),
            })),
            p = (0, h.bG)([la.A], () => la.A.isMuted(t.id)),
            C = a.useCallback(
                (e) => {
                    (0, le.JA)(t, !e.shiftKey, li.H9.CHANNEL_LIST);
                },
                [t],
            ),
            x = a.useCallback(() => {
                i4.A.preload(t.guild_id, t.id);
            }, [t.guild_id, t.id]),
            E = a.useCallback(
                (e) => {
                    (0, lr.Ay)(e, t);
                },
                [t],
            ),
            N = a.useCallback(
                (e) => {
                    let i = U.A.getChannel(t.id);
                    null != i &&
                        (0, tl.L3)(e, async () => {
                            let { default: e } = await Promise.all([
                                n.e(926132),
                                n.e(393336),
                                n.e(391763),
                                n.e(491001),
                                n.e(603998),
                                n.e(691671),
                                n.e(947502),
                                n.e(343266),
                                n.e(965789),
                                n.e(412255),
                                n.e(63340),
                                n.e(896804),
                                n.e(697367),
                                n.e(536478),
                                n.e(703869),
                                n.e(426760),
                                n.e(420105),
                            ]).then(n.bind(n, 949488));
                            return (t) => (0, r.jsx)(e, { ...t, channel: i });
                        });
                },
                [t.id],
            ),
            I = null == d ? 0 : d.length,
            { role: S, ..._ } = (0, c.rm)(t.id),
            b = a.useRef(null),
            j =
                A > 0
                    ? eg.intl.formatToPlainString(eg.t["ZL7+I6"], { channelName: m, mentionCount: A })
                    : g
                      ? eg.intl.formatToPlainString(eg.t.YlVvmc, { channelName: m })
                      : eg.intl.formatToPlainString(eg.t["0nZpiF"], { channelName: m });
        return (0, r.jsxs)("li", {
            role: S,
            className: eM()(ef.fx, { [ef.wH]: i }),
            children: [
                (0, r.jsx)(nB, { isLast: s, withGuildIcon: o }),
                (0, r.jsx)(t9.vN, {
                    focusTarget: b,
                    ringTarget: b,
                    offset: { top: 2, bottom: 2, right: 4 },
                    children: (0, r.jsxs)("div", {
                        className: eM()(ef.Ki, nz.iE, nz.ZS, {
                            [nz.J1]: i,
                            [nz.F4]: !i && p,
                            [nz.V2]: !p && !i && g,
                            [nz.lY]: o,
                        }),
                        onMouseDown: x,
                        onContextMenu: N,
                        children: [
                            !g || p || i ? null : (0, r.jsx)("div", { className: eM()(nz.gy, nz.WS) }),
                            (0, r.jsx)(el.D, {
                                ..._,
                                innerRef: b,
                                className: nz.nf,
                                onClick: C,
                                onClickCapture: E,
                                onMouseDown: lr.qQ,
                                onAuxClick: E,
                                "aria-label": j,
                                focusProps: { enabled: !1 },
                                children: (0, r.jsxs)("div", {
                                    className: eM()(nz.Y5, nz.__invalid_threadMainContent),
                                    children: [
                                        (0, r.jsx)(ti.E, {
                                            variant: "body-sm/medium",
                                            color: "none",
                                            className: nz.UU,
                                            children: (0, r.jsx)(t6.A, { "aria-hidden": !0, children: m }),
                                        }),
                                        (0, r.jsxs)("div", {
                                            className: nz.Y_,
                                            onClick: ic.dG,
                                            onKeyDown: ic.dG,
                                            children: [
                                                (0, r.jsx)(lC, {
                                                    thread: t,
                                                    countInVoice: I,
                                                    hasVideo: u,
                                                    mentionCount: A,
                                                    isMentionLowImportance: f,
                                                }),
                                                (0, r.jsx)(ll, { thread: t, tabIndex: _.tabIndex }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
                (0, r.jsx)(lp.A, {
                    channel: t,
                    collapsed: !l && 1 !== d.length,
                    collapsedMax: 6,
                    voiceStates: d,
                    isThread: !0,
                }),
            ],
        });
    }),
    lE = a.memo(function (e) {
        let { channel: t, selectedChannel: n, selectedVoiceChannelId: i, sortedThreadIds: l, withGuildIcon: s } = e,
            a = (0, nt.Ay)(t),
            o = (0, h.yK)([U.A], () => l.map((e) => U.A.getChannel(e)).filter(tN.Vq), [l]),
            d = (0, h.bG)([tE.Ay], () => {
                let e = o[o.length - 1];
                if (null == e) return 0;
                let t = tE.Ay.getVoiceStates(e.guild_id)[e.id];
                return null == t || 0 === t.length ? 0 : i !== e.id ? 40 : 32 * t.length + 8;
            });
        return (0, r.jsx)("li", {
            className: nY.k,
            children: (0, r.jsxs)("ul", {
                role: "group",
                "aria-label": eg.intl.formatToPlainString(eg.t.EiyIi6, { channelName: a }),
                children: [
                    (0, r.jsx)(nk, { withGuildIcon: s, lastRowExtraHeight: d }),
                    o.map((e, t) =>
                        (0, r.jsx)(
                            lx,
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
var lN = n(265872),
    lI = n(367513),
    lS = n(296216),
    l_ = n(963027),
    lb = n(202384),
    lj = n(51758),
    lv = n(139033),
    lG = n(305866),
    ly = n(123292),
    lR = n(830215),
    lM = n(315982),
    lT = n(480900),
    lL = n(557722),
    lU = n(834942),
    lD = n(287809),
    lO = n(53516),
    lP = n(648580),
    lw = (((l = {})[(l.VOICE = 0)] = "VOICE"), l);
let lV = function (e) {
    let { type: t, guildId: i, closePopout: l } = e,
        s = (0, et.GV)(),
        a = (0, h.bG)([lU.A], () => lU.A.getCheck(i), [i]),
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
            buttonText: f,
        } = (function (e, t) {
            if (0 !== e) return { header: null, body: null, buttonText: null };
            {
                let e = eg.intl.string(eg.t["6zY8BI"]),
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
                    ? { header: e, body: eg.intl.string(eg.t.IRxUlG), buttonText: eg.intl.string(eg.t.fiNVin) }
                    : i
                      ? { header: e, body: eg.intl.string(eg.t.vW8iUF), buttonText: eg.intl.string(eg.t["50gfOv"]) }
                      : l
                        ? { header: e, body: eg.intl.string(eg.t.vdSOpz), buttonText: eg.intl.string(eg.t.lm1UKt) }
                        : s
                          ? {
                                header: e,
                                body: eg.intl.formatToPlainString(eg.t.v1ktYb, { min: H.$8o.MEMBER_AGE }),
                                buttonText: eg.intl.string(eg.t.BddRzS),
                            }
                          : r
                            ? {
                                  header: e,
                                  body: eg.intl.formatToPlainString(eg.t.sncw41, { min: H.$8o.ACCOUNT_AGE }),
                                  buttonText: eg.intl.string(eg.t.BddRzS),
                              }
                            : a && null != o && null === o.tags.guild_connections
                              ? {
                                    header: e,
                                    body: eg.intl.format(eg.t.MZbCuG, { roleName: `@${o.name}` }),
                                    buttonText: eg.intl.string(eg.t["6Ge2LG"]),
                                }
                              : { header: e, body: null, buttonText: null };
            }
        })(t, a);
    return null == g || null == A
        ? null
        : (0, r.jsxs)(lG.l, {
              className: lP.kL,
              "aria-labelledby": s,
              children: [
                  (0, r.jsx)("img", { alt: "", className: lP.Sl, src: n(303528) }),
                  (0, r.jsxs)("div", {
                      className: lP.Qs,
                      children: [
                          (0, r.jsx)(iw.D, { variant: "heading-sm/semibold", id: s, children: g }),
                          (0, r.jsx)(ti.E, { color: "text-default", variant: "body-sm/normal", children: A }),
                          (0, r.jsxs)("div", {
                              className: lP.UD,
                              children: [
                                  null != f
                                      ? (0, r.jsx)("div", {
                                            "data-button-hoisted-classname-wrapper": !0,
                                            className: lP.FS,
                                            children: (0, r.jsx)(t2.$, {
                                                variant: "primary",
                                                text: f,
                                                onClick: function () {
                                                    (o
                                                        ? lM.R()
                                                        : c
                                                          ? (0, _.mM)(
                                                                async () => {
                                                                    let { default: e } = await Promise.all([
                                                                        n.e(619213),
                                                                        n.e(766806),
                                                                        n.e(14775),
                                                                        n.e(989545),
                                                                        n.e(991531),
                                                                        n.e(757786),
                                                                        n.e(84704),
                                                                    ]).then(n.bind(n, 615715));
                                                                    return (t) =>
                                                                        (0, r.jsx)(e, {
                                                                            reason: lL.d.GUILD_PHONE_REQUIRED,
                                                                            ...t,
                                                                        });
                                                                },
                                                                { modalKey: lO.V },
                                                            )
                                                          : d
                                                            ? (lR.A.verifyResend(),
                                                              (0, lv.A)({
                                                                  title: eg.intl.string(eg.t.LykQYk),
                                                                  subtitle: eg.intl.format(eg.t.azKEPy, {
                                                                      email: lD.default.getCurrentUser()?.email,
                                                                  }),
                                                              }))
                                                            : u && null != m && (0, lT.b)(m, i),
                                                        l());
                                                },
                                            }),
                                        })
                                      : null,
                                  o || c || d
                                      ? (0, r.jsx)(ly.Q, {
                                            onClick: l,
                                            text: eg.intl.string(eg.t.oEAioF),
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
var lH = n(824865),
    lk = n(378570),
    lB = n(129095),
    lF = n(113783),
    lW = n(96566),
    lz = n(46653),
    lK = n(312006),
    lY = n(505543),
    lX = n(994500),
    l$ = n(685399),
    lq = n(475889),
    lZ = n(693879),
    lJ = n(435470),
    lQ = n(35275),
    l0 = n(300596);
function l1(e) {
    let { locked: t } = e;
    return (0, r.jsx)("div", {
        className: eM()(ef.Xs, l0.U),
        children: (0, r.jsx)(lQ.A, {
            className: ef.gE,
            color: t ? m.A.colors.CREATOR_REVENUE_LOCKED_CHANNEL_ICON.css : void 0,
        }),
    });
}
var l3 = n(863005),
    l6 = n(669715),
    l2 = n(769015),
    l4 = n(217223);
function l9(e) {
    let { className: t, embeddedApps: n, muted: i } = e;
    if (n.length <= 0) return null;
    {
        if (1 === n.length)
            return (0, r.jsx)("div", {
                className: eM()(l4.kL, t, i && l4.F4),
                children: (0, r.jsx)(l2.A, { game: n[0].application, className: l4.wK }),
            });
        let e = n.length - 1;
        return (0, r.jsxs)("div", {
            className: eM()(l4.kL, t, i && l4.F4),
            children: [
                (0, r.jsx)(l2.A, { game: n[0].application, className: l4.wK }),
                2 === n.length
                    ? (0, r.jsx)(l2.A, { game: n[1].application, className: l4.wK })
                    : (0, r.jsx)(ti.E, {
                          className: l4.ju,
                          variant: "body-xs/semibold",
                          color: "interactive-text-active",
                          children: `+${e}`,
                      }),
            ],
        });
    }
}
var l7 = n(905695);
function l5(e) {
    let {
            channel: t,
            isChannelSelected: n,
            isChannelCollapsed: i,
            voiceStates: l,
            enableConnectedUserLimit: s,
            enableActivities: a,
            isSubscriptionGated: o,
            needSubscriptionToAccess: d,
            isNewChannel: c,
            muted: u,
            resolvedUnreadSetting: m,
        } = e,
        g = (0, h.bG)([iU.Ay], () => iU.Ay.getMentionCount(t.id)),
        A = (0, h.bG)([iU.Ay], () => iU.Ay.getIsMentionLowImportance(t.id)),
        f = (0, l$.Ay)(t),
        p = (0, h.bG)([P.A], () => !P.A.can(H.xBc.CONNECT, t)),
        C = (0, lq.H)(t),
        x = (0, h.bG)([lt.A], () => lt.A.hasVideo(t.id)),
        E = (0, lW.qT)(t.id) && t.isGuildStageVoice(),
        N = (function (e) {
            let { channel: t, locked: n, video: i, selected: l } = e;
            return (
                (function (e) {
                    let { channel: t, video: n, considerMaxStageVoiceUserLimit: i = !0 } = e,
                        { limit: l } = (0, ld.A)(t),
                        s = -1;
                    return (t.userLimit > 0 && (s = t.userLimit),
                    n && l > 0 && (s = s > 0 ? Math.min(s, l) : l),
                    i && 1e4 === s)
                        ? 0
                        : s;
                })({ channel: t, video: i }) > 0 &&
                !n &&
                !l
            );
        })({ channel: t, locked: p, video: (x || E) && null == C, selected: n }),
        I = (0, h.bG)([l3.A], () => l3.A.getNewThreadCount(t.guild_id, t.id)),
        S = (0, lJ.ed)(t.guild_id, t.id),
        _ = (0, h.bG)([O.A], () => O.A.getGuild(t.guild_id)?.features.has(H.GuildFeatures.COMMUNITY) ?? !1);
    if (lo(g)) return (0, r.jsx)(lf, { channelId: t.id, mentionsCount: g, isMentionLowImportance: A });
    if (o) return (0, r.jsx)(l1, { locked: d });
    if (c) return (0, r.jsx)(er.E, { type: "new", variant: "primary" });
    if (!u && m === iu.e.ALL_MESSAGES && t.isForumLikeChannel() && null != I && I > 0)
        return (0, r.jsx)(ti.E, {
            variant: "body-xs/semibold",
            color: "text-brand",
            className: l7.O,
            children: eg.intl.format(eg.t.GkAbqY, { count: (0, eS.Gu)(I) }),
        });
    if (!u && t.isForumLikeChannel() && null != S && S > 0)
        return (0, r.jsx)(ti.E, { variant: "body-xs/semibold", color: "text-muted", children: (0, eS.Gu)(S) });
    let b = l?.length ?? 0;
    return null != s && s && N
        ? (0, r.jsx)(lm, { userCount: b, video: x || E, channel: t })
        : i && (0, l6.t)(l) && _
          ? (0, r.jsx)(er.E, { type: { text: eg.intl.string(eg.t.dI3q4h) }, variant: "notification" })
          : null != C
            ? (0, r.jsx)(lZ.z, { textColor: "text-feedback-positive", entry: { start: C } })
            : null != a && a && f.length > 0
              ? (0, r.jsx)(l9, { embeddedApps: f, muted: u })
              : null;
}
var l8 = n(714619);
let se = F(
    (0, lS.F)(
        class extends id {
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
                return (0, n_.Pd)(e, lt.A, O.A);
            }
            getModeClass() {
                let { position: e, sortingPosition: t, isUserOver: n } = this.props;
                if (n) return ef.ZS;
                if (null != t)
                    if (e > t) return ef.mU;
                    else return ef.TR;
                return ef.fx;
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
                (null != r && (0, lj.V)(r) && (0, lb.Ze)(r),
                    i && this.setState({ shouldShowGuildVerificationPopout: !0 }),
                    t ||
                        n ||
                        e.isRoleSubscriptionTemplatePreviewChannel() ||
                        (s ? lI.A.updateChatOpen(e.id, !0) : (0, lB.av)(e)),
                    __OVERLAY__ || (0, lk.iN)(e.id, l ? { source: lH.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0));
            };
            handleClickChat = () => {
                let { channel: e, locked: t, isSuggestedSection: n } = this.props;
                __OVERLAY__ || t || (0, lk.iN)(e.id, n ? { source: lH.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0);
            };
            handleContextMenu = (e) => {
                let { channel: t } = this.props,
                    i = O.A.getGuild(t.getGuildId());
                null != i &&
                    (0, tl.L3)(e, async () => {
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
                            n.e(550033),
                            n.e(343266),
                            n.e(965789),
                            n.e(309004),
                            n.e(412255),
                            n.e(150773),
                            n.e(63340),
                            n.e(430997),
                            n.e(379995),
                            n.e(544058),
                            n.e(591377),
                            n.e(35723),
                            n.e(566378),
                            n.e(256372),
                            n.e(29542),
                            n.e(419690),
                            n.e(300619),
                            n.e(465694),
                            n.e(13107),
                            n.e(248804),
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
                return (0, r.jsx)(lp.A, { channel: e, voiceStates: i, collapsed: t, tabIndex: n, numAudience: l });
            }
            renderPopout = () => {
                let { channel: e } = this.props,
                    { shouldShowGuildVerificationPopout: t } = this.state;
                if (t)
                    return (0, r.jsx)(lV, {
                        type: lw.VOICE,
                        guildId: e.guild_id,
                        closePopout: this.closeGuildVerificationPopout,
                    });
                throw Error("VoiceChannel.renderPopout: There must always be something to render");
            };
            renderOpenChatButton = () => {
                let { channel: e, locked: t, forceShowButtons: n } = this.props;
                if (!t)
                    return (0, r.jsx)(ei.m, {
                        asContainer: !0,
                        text: eg.intl.string(eg.t.ZXxLQg),
                        children: (0, r.jsx)(el.D, {
                            className: eM()(ef.Xs, n ? ef.Tf : null),
                            onClick: () => {
                                (lI.A.updateChatOpen(e.id, !0), this.handleClickChat());
                            },
                            "aria-label": eg.intl.string(eg.t.ZXxLQg),
                            children: (0, r.jsx)(i9.ChatIcon, { size: "xs", color: "currentColor", className: ef.gE }),
                        }),
                    });
            };
            renderChannelInfo() {
                let { channelInfo: e } = this.props;
                return null == e ? null : (0, r.jsx)("div", { className: ef.yW, children: e });
            }
            getTooltipText = () => {
                let { connected: e } = this.props;
                return this.isFull() && !e ? eg.intl.string(eg.t.rZfiNq) : null;
            };
            renderSubtitle = (e) => {
                let { disableTooltips: t } = e,
                    n = this.props.stageInstance?.topic;
                return null == n ? null : (0, r.jsx)(t6.A, { shouldShow: !t, children: n });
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
                        mentionCount: f,
                        isFavoriteSuggestion: p,
                    } = this.props,
                    { shouldShowGuildVerificationPopout: C } = this.state,
                    x = this.getTooltipText(),
                    E = (0, r.jsxs)("li", {
                        className: eM()(this.getModeClass(), { [ef.r9]: this.isDisabled() }),
                        "data-dnd-name": (0, nt.m1)(e, lD.default, lX.A),
                        children: [
                            (0, r.jsx)(lN.Y, {
                                targetElementRef: this.channelItemRef,
                                position: "right",
                                renderPopout: this.renderPopout,
                                spacing: 17,
                                onRequestClose: this.closeGuildVerificationPopout,
                                shouldShow: C,
                                children: () =>
                                    (0, r.jsx)(ei.m, {
                                        text: x,
                                        children: (0, r.jsxs)(ic.Ay, {
                                            ref: this.channelItemRef,
                                            className: ef.Ki,
                                            disableOverflowTooltip: null != x,
                                            iconClassName: eM()({ [l8.G]: null != u }),
                                            channel: e,
                                            selected: !p && t,
                                            connected: n,
                                            unread: n ? g : void 0,
                                            resolvedUnreadSetting: A,
                                            mentionCount: f,
                                            locked: i,
                                            onClick: () => {
                                                this.handleClick();
                                            },
                                            onContextMenu: (e) => {
                                                this.handleContextMenu(e);
                                            },
                                            connectDragPreview: o,
                                            subtitle: this.renderSubtitle({ disableTooltips: null != x }),
                                            isFavoriteSuggestion: p,
                                            "aria-label": (0, l_.Ay)({
                                                channel: e,
                                                unread: g,
                                                mentionCount: f,
                                                isSubscriptionGated: h,
                                                needSubscriptionToAccess: m,
                                            }),
                                            children: [
                                                p && this.renderAcceptSuggestionButton(),
                                                p && this.renderRemoveSuggestionButton(),
                                                !p && this.renderOpenChatButton(),
                                                !p && this.renderInviteButton(),
                                                !p && this.renderEditButton(),
                                                !p && this.renderChannelInfo(),
                                            ],
                                        }),
                                    }),
                            }),
                            this.renderVoiceUsers(),
                        ],
                    });
                return (c && (E = a(E)), d && (E = l(s(E))), E);
            }
        },
    ),
);
function st(e) {
    var t;
    let n,
        i,
        { guild: l, channel: s, disableSorting: a, isFavoriteCategory: o, collapsed: d, voiceStates: c } = e,
        u = (0, h.cf)([iU.Ay], () => ({ unread: iU.Ay.hasUnread(s.id), mentionCount: iU.Ay.getMentionCount(s.id) })),
        m = (0, h.bG)([V.Ay], () => V.Ay.resolveUnreadSetting(s)),
        g = (0, h.cf)([U.A, lU.A, P.A], () => {
            let e = U.A.getChannel(s.parent_id),
                t = lU.A.getCheck(s.guild_id);
            return {
                canManageChannel: null != l && P.A.can(H.xBc.MANAGE_CHANNELS, s),
                canReorderChannel:
                    !0 !== a &&
                    ((0, M.ai)(l.id) ||
                        (null != e ? P.A.can(H.xBc.MANAGE_CHANNELS, e) : P.A.can(H.xBc.MANAGE_CHANNELS, l))),
                canMoveMembers: P.A.can(H.xBc.MOVE_MEMBERS, s),
                locked: !P.A.can(H.xBc.CONNECT, s),
                bypassLimit: P.A.can(H.xBc.MOVE_MEMBERS, s),
                unverifiedAccount: !t.canChat,
            };
        }),
        A = (0, h.bG)([L.A], () => L.A.isCollapsed(s.parent_id)),
        f =
            ((t = s.id),
            (n = (0, lY.A)(t)),
            (i = (function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return (0, h.cf)(
                    [lK.Ay, lz.default],
                    () => {
                        let n = lz.default.getId();
                        return lK.Ay.getPermissionsForUser(n, e, t);
                    },
                    [e, t],
                );
            })(t, !0).moderator),
            !n && i ? 1 : 0),
        p = (0, h.bG)([ie.A], () => ie.A.getStageInstanceByChannel(s.id), [s.id]),
        C = (0, lF.zy)(s.id, tb.ip.AUDIENCE),
        { isSubscriptionGated: x, needSubscriptionToAccess: E } = (0, i5.A)(s.id),
        N = (0, h.bG)([V.Ay], () => V.Ay.isFavorite(l.id, s.id)),
        I = (0, lW.xn)(s.id),
        S = l5({
            channel: s,
            isChannelSelected: !1,
            isChannelCollapsed: d,
            voiceStates: c,
            isSubscriptionGated: x,
            needSubscriptionToAccess: E,
            enableConnectedUserLimit: I || (s.userLimit > 0 && s.userLimit < 1e4),
        }),
        _ = e.connected && null == S,
        b = l.features.has(H.GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
    return (0, r.jsx)(se, {
        categoryCollapsed: A,
        connectAction: f,
        numAudience: C,
        stageInstance: p,
        isSubscriptionGated: x,
        needSubscriptionToAccess: E,
        ...u,
        ...g,
        ...e,
        isFavoriteSuggestion: o && !N,
        forceShowButtons: _,
        openChatOnClick: b,
        channelInfo: S,
        resolvedUnreadSetting: m,
    });
}
function sn(e, t) {
    let n = t.getGuildId();
    if (null == n) throw Error("TextChannel, preloadChannel: Channel does not have a guildId");
    i4.A.preload(n, t.id);
}
let si = F(
        class extends id {
            handleContextMenu = (e) => {
                let { channel: t } = this.props,
                    i = O.A.getGuild(t.getGuildId());
                null != i &&
                    (0, tl.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(926132),
                            n.e(603998),
                            n.e(309004),
                            n.e(412255),
                            n.e(63340),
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
                (0, ec.pX)(H.BVt.CHANNEL(t, e.id), {
                    state: {
                        analyticsSource: {
                            page: H.liQ.GUILD_CHANNEL,
                            section: H.JJy.CHANNEL_LIST,
                            object: H.ZSU.CHANNEL,
                        },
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
                        className: eM()(this.getClassName(), { [ef.r9]: this.isDisabled() }),
                        "data-dnd-name": (0, nt.m1)(e, lD.default, lX.A),
                        children: (0, r.jsxs)(ic.Ay, {
                            className: ef.Ki,
                            channel: e,
                            selected: t,
                            onClick: this.handleClick,
                            onMouseDown: sn,
                            onContextMenu: this.handleContextMenu,
                            connectDragPreview: s ? l : null,
                            "aria-label": (0, l_.Ay)({ channel: e }),
                            resolvedUnreadSetting: iu.e.ONLY_MENTIONS,
                            children: [this.renderInviteButton(), this.renderEditButton()],
                        }),
                    });
                return s ? n(i(a)) : a;
            }
        },
    ),
    sl = a.memo(function (e) {
        let { channel: t, guild: n, disableSorting: i } = e,
            l = (0, h.cf)([U.A, P.A], () => {
                let e = U.A.getChannel(t.parent_id);
                return {
                    canManageChannel: P.A.can(H.xBc.MANAGE_CHANNELS, t),
                    canReorderChannel:
                        !0 !== i && null != e ? P.A.can(H.xBc.MANAGE_CHANNELS, e) : P.A.can(H.xBc.MANAGE_CHANNELS, n),
                };
            });
        return (0, r.jsx)(si, { ...l, ...e });
    });
var ss = n(811024),
    sr = n(323073),
    sa = n(911040);
function so(e) {
    if (null == e) return null;
    switch (e.type) {
        case "embedded-activities":
        case "event":
            return { subtitle: e.name };
        case "go-live":
            return { subtitle: eg.intl.string(eg.t.Pa817q) };
    }
    return null;
}
var sd = n(758347),
    sc = n(982844),
    su = n(91242),
    sh = n(218583),
    sm = n(731640),
    sg = n(182025),
    sA = n(534645),
    sf = n(696451),
    sp = n(495867),
    sC = n(56059),
    sx = n(163328),
    sE = n(778712),
    sN = n(730134),
    sI = n(707539),
    sS = n(486020),
    s_ = n(98098);
function sb(e) {
    let { channel: t } = e,
        i = (0, h.yK)([l3.A, iU.Ay, P.A], () => {
            let e = l3.A.getActiveJoinedRelevantThreadsForParent(t.guild_id, t.id);
            return d()(l3.A.getActiveJoinedThreadsForParent(t.guild_id, t.id))
                .values()
                .map((e) => e.channel)
                .concat(d().values(l3.A.getActiveUnjoinedThreadsForParent(t.guild_id, t.id)))
                .filter((t) => !(t.id in e) && P.A.can(H.xBc.VIEW_CHANNEL, t))
                .sort((e, t) => {
                    let n = iU.Ay.lastMessageId(e.id),
                        i = iU.Ay.lastMessageId(t.id);
                    return tS.default.compare(n, i);
                })
                .reverse()
                .value();
        }),
        l = t.isForumLikeChannel() ? 5 : 3,
        s = t.isForumLikeChannel() ? sC.ForumIcon : sx.ThreadIcon;
    return (
        a.useEffect(() => {
            (0, sI.TE)();
        }, []),
        (0, r.jsxs)("div", {
            className: s_.SW,
            children: [
                (0, r.jsx)(ti.E, {
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: s_.DD,
                    children: t.isForumLikeChannel() ? eg.intl.string(eg.t.ioVdO2) : eg.intl.string(eg.t.VNYs2v),
                }),
                (0, r.jsxs)("div", {
                    className: s_.p_,
                    children: [
                        i
                            .slice(0, t.isForumLikeChannel() ? i.length : l)
                            .map((e) => (0, r.jsx)(sj, { thread: e }, e.id))
                            .filter((e) => a.isValidElement(e))
                            .slice(0, l),
                        (0, r.jsxs)(el.D, {
                            className: s_.nM,
                            onClick: function () {
                                t.isForumLikeChannel()
                                    ? (0, lk.iN)(t.id)
                                    : (0, _.mM)(async () => {
                                          let { default: e } = await Promise.all([
                                              n.e(327744),
                                              n.e(374962),
                                              n.e(461815),
                                              n.e(524434),
                                              n.e(849162),
                                              n.e(927517),
                                              n.e(552705),
                                              n.e(126437),
                                              n.e(481647),
                                              n.e(749248),
                                              n.e(704434),
                                              n.e(900361),
                                              n.e(139970),
                                              n.e(508371),
                                              n.e(179049),
                                              n.e(412743),
                                              n.e(294857),
                                              n.e(713567),
                                              n.e(444567),
                                              n.e(695170),
                                              n.e(25572),
                                              n.e(895851),
                                              n.e(258528),
                                              n.e(65225),
                                          ]).then(n.bind(n, 126768));
                                          return (n) => (0, r.jsx)(e, { channel: t, ...n });
                                      });
                            },
                            children: [
                                (0, r.jsx)("div", {
                                    className: s_.R4,
                                    children: (0, r.jsx)(s, { size: "custom", className: s_.Kk }),
                                }),
                                (0, r.jsx)("div", {
                                    className: s_.Pf,
                                    children: (0, r.jsx)(ti.E, {
                                        variant: "body-sm/normal",
                                        color: "none",
                                        children: eg.intl.string(eg.t["4qdZ93"]),
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        })
    );
}
function sj(e) {
    let { thread: t } = e,
        n = (0, h.bG)([lD.default], () => lD.default.getUser(t.ownerId)),
        i = (0, sI.JO)(t);
    return (0, r.jsxs)(el.D, {
        className: s_.nM,
        onClick: function (e) {
            (0, le.JA)(t, t.isForumPost() ? e.shiftKey : !e.shiftKey, li.H9.POPOUT);
        },
        children: [
            (0, r.jsx)("div", {
                className: s_.R4,
                children:
                    null == n
                        ? (0, r.jsx)("img", {
                              className: s_.my,
                              src: sS.Ay.getDefaultAvatarURL(void 0, void 0),
                              alt: "",
                          })
                        : (0, r.jsx)(sN.A, { className: s_.my, user: n, size: sE._3.SIZE_16 }),
            }),
            (0, r.jsxs)("div", {
                className: s_.Pf,
                children: [
                    (0, r.jsx)(ti.E, { className: s_.UU, variant: "body-sm/normal", color: "none", children: t.name }),
                    (0, r.jsx)(ti.E, { variant: "body-sm/normal", color: "text-muted", children: "\u2022" }),
                    (0, r.jsx)(ti.E, {
                        className: s_.vE,
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: (0, sI.aK)(i),
                    }),
                ],
            }),
        ],
    });
}
var sv = n(70688),
    sG = n(284468);
function sy(e) {
    let { frameId: t } = e;
    return (0, r.jsx)(ei.m, {
        asContainer: !0,
        text: eg.intl.string(eg.t.VkMnR2),
        children: (0, r.jsx)(el.D, {
            className: ef.Xs,
            onClick: () => (0, sG.A)(t),
            "aria-label": eg.intl.string(eg.t.VkMnR2),
            children: (0, r.jsx)(sv.DoorExitIcon, { size: "xs", color: "currentColor", className: ef.gE }),
        }),
    });
}
var sR = n(664699);
function sM(e) {
    let { channel: t, isSuggestedSection: n } = e;
    return (0, r.jsx)(ei.m, {
        asContainer: !0,
        text: eg.intl.string(eg.t.ZXxLQg),
        children: (0, r.jsx)(el.D, {
            className: ef.Xs,
            onClick: () => (0, sR.A)(t, n ? lH.A.CHANNEL_LIST_SUGGESTED_SECTION : void 0),
            "aria-label": eg.intl.string(eg.t.ZXxLQg),
            children: (0, r.jsx)(i9.ChatIcon, { size: "xs", color: "currentColor", className: ef.gE }),
        }),
    });
}
var sT = n(95362),
    sL = n(302959),
    sU = n(961272),
    sD = n(913659),
    sO = n(427262),
    sP = n(641635);
let sw = nN.DN.SIZE_24;
function sV(e) {
    let { activity: t, embeddedApp: n } = e,
        i = t?.assets,
        l = t?.application_id;
    if (null == i || (null == i.large_image && null == i.small_image)) {
        let e = sS.Ay.getApplicationIconURL({ id: n.application.id, icon: n.application.icon }),
            t = n.application.name;
        return (0, r.jsx)(ei.m, {
            text: t,
            position: "top",
            asContainer: !0,
            children: (0, r.jsx)("img", { alt: t, src: e, className: sP.P3 }),
        });
    }
    let s = i.large_image ?? i.small_image;
    return null != s
        ? (0, r.jsx)("img", { alt: i.large_text ?? "", src: (0, sD.uD)(l, s, [128, 128]), className: sP.P3 })
        : null;
}
function sH(e) {
    let { activity: t, embeddedApp: n, channel: i } = e,
        l = Array.from(n.embeddedActivity.userIds),
        s = (0, h.yK)([lD.default], () => l.map((e) => lD.default.getUser(e)).filter(tN.Vq));
    return (0, r.jsx)("div", {
        className: sP.ec,
        children: (0, r.jsxs)("div", {
            className: sP.Wh,
            children: [
                (0, r.jsx)(sV, { activity: t, embeddedApp: n }),
                (0, r.jsxs)("div", {
                    className: sP.X0,
                    children: [
                        (0, r.jsx)(iw.D, {
                            variant: "heading-xs/semibold",
                            color: "text-strong",
                            className: sP.wx,
                            lineClamp: 1,
                            children: n.application.name,
                        }),
                        t?.details != null &&
                            "" !== t.details &&
                            (0, r.jsx)(ti.E, {
                                variant: "body-xs/normal",
                                color: "text-strong",
                                lineClamp: 1,
                                children: t.details,
                            }),
                        t?.state != null &&
                            "" !== t.state &&
                            (0, r.jsx)(ti.E, {
                                variant: "body-xs/normal",
                                color: "text-strong",
                                lineClamp: 1,
                                children: t.state,
                            }),
                        l.length > 0 &&
                            (0, r.jsx)(nN.Ay, {
                                className: sP.TN,
                                guildId: i.guild_id,
                                users: s,
                                size: sw,
                                max: 7,
                                renderUser: function (e) {
                                    if (null == e || e === nN.mt) return null;
                                    let t = sO.Ay.getName(e);
                                    return (0, r.jsx)(
                                        ei.m,
                                        {
                                            asContainer: !0,
                                            text: t,
                                            position: "bottom",
                                            children: (0, r.jsx)("img", {
                                                src: e.getAvatarURL(i.guild_id, sw),
                                                alt: t,
                                                className: sP.my,
                                            }),
                                        },
                                        e.id,
                                    );
                                },
                            }),
                    ],
                }),
            ],
        }),
    });
}
var sk = n(584960);
function sB(e) {
    let { channel: t, presenceActivity: n, embeddedApp: i, onAction: l } = e,
        s = Array.from(i.embeddedActivity.userIds),
        a = (0, h.bG)([lD.default], () => lD.default.getUser(s[0]));
    return null == a
        ? null
        : (0, r.jsxs)("div", {
              className: sk.Eb,
              children: [
                  (0, r.jsx)("div", {
                      className: sk.Il,
                      children: (0, r.jsx)(sH, { activity: n, embeddedApp: i, channel: t }),
                  }),
                  (0, r.jsx)("div", {
                      className: sk.M4,
                      children: (0, r.jsx)(sU.A, {
                          type: sL.M.VOICE_CHANNEL,
                          activity: n,
                          embeddedActivity: i.embeddedActivity,
                          user: a,
                          guildId: t.getGuildId(),
                          channelId: t.id,
                          buttonVariant: "primary",
                          onAction: l,
                      }),
                  }),
              ],
          });
}
var sF = n(713654),
    sW = n(744399);
function sz(e) {
    let { channel: t } = e,
        n = (0, h.bG)([O.A], () => O.A.getGuild(t.guild_id)),
        i = (0, nt.Ay)(t),
        l = (0, sF.gU)(t, n);
    return null == l
        ? null
        : (0, r.jsxs)("div", {
              className: sW.hY,
              children: [
                  (0, r.jsx)(l, { className: sW.p }),
                  (0, r.jsx)(ti.E, {
                      variant: "body-md/semibold",
                      color: "interactive-text-default",
                      className: sW.HA,
                      children: i,
                  }),
              ],
          });
}
var sK = n(220650);
function sY(e) {
    let { channel: t, onAction: n } = e,
        i = (0, l$.Ay)(t),
        l = Array.from((0, l$.Rz)(i).values());
    return 0 === l.length
        ? null
        : (0, r.jsxs)(sT.Ip, {
              className: sK.kL,
              children: [
                  (0, r.jsx)("div", { className: sK.oT, children: (0, r.jsx)(sz, { channel: t }) }),
                  (0, r.jsx)("div", { className: sK.zN }),
                  l.map((e, i) =>
                      (0, r.jsx)(
                          sB,
                          { embeddedApp: e, presenceActivity: e.presenceActivity ?? void 0, channel: t, onAction: n },
                          i,
                      ),
                  ),
              ],
          });
}
let sX = F(
    class extends id {
        state = { shouldShowThreadsPopout: !1, shouldShowActivities: !1 };
        channelItemRef = a.createRef();
        enterTimer = null;
        exitTimer = null;
        handleMouseEnter = () => {
            (this.props.channelIsContentGated && null == this.props.embeddedApps) ||
                (this.resetTextChannelPopoutTimers(),
                (this.enterTimer = setTimeout(() => {
                    null != this.props.embeddedApps && this.props.embeddedApps.length > 0
                        ? this.setState({ shouldShowActivities: !0 })
                        : this.props.channelIsContentGated || this.setState({ shouldShowThreadsPopout: !0 });
                }, 200)));
        };
        handleMouseLeave = () => {
            (this.resetTextChannelPopoutTimers(),
                (this.exitTimer = setTimeout(() => {
                    (this.state.shouldShowActivities && this.setState({ shouldShowActivities: !1 }),
                        this.state.shouldShowThreadsPopout && this.setState({ shouldShowThreadsPopout: !1 }));
                }, 250)));
        };
        handleThreadsPopoutClose = () => {
            (this.resetTextChannelPopoutTimers(), this.setState({ shouldShowThreadsPopout: !1 }));
        };
        handleActivitiesPopoutClose = () => {
            (this.resetTextChannelPopoutTimers(), this.setState({ shouldShowActivities: !1 }));
        };
        handleClosePopout = () => {
            (this.state.shouldShowActivities && this.handleActivitiesPopoutClose(),
                this.state.shouldShowThreadsPopout && this.handleThreadsPopoutClose());
        };
        handleMouseDown = () => {
            (this.handleActivitiesPopoutClose(), this.handleThreadsPopoutClose());
            let { channel: e } = this.props,
                t = e.getGuildId();
            (i4.A.preload(t ?? H.ME, e.id),
                (function (e) {
                    let t = (0, sh.A)(e);
                    if (null == t) return;
                    let { frameId: n, applicationId: i, surface: l } = t;
                    if (null != su.A.getFrame(n)) {
                        let e = (0, sm.zN)(n);
                        (null == e && (e = (0, sm.U)(sg.cu.SIDEBAR_MOUSEDOWN, n, i, l)),
                            e.finish({ type: sg.Vj.REUSED }));
                        return;
                    }
                    (0, sA.a)(sg.cu.SIDEBAR_MOUSEDOWN, i, l);
                })(e.id));
        };
        handleChannelItemMouseEnter = () => {
            var e;
            let t;
            ((e = this.props.channel.id),
                null != (t = (0, sh.A)(e)) && null == su.A.getFrame(t.frameId) && (0, sc.eA)(t.applicationId));
        };
        renderPopout = (e) => {
            let { channel: t, sorting: n, embeddedApps: i, channelIsContentGated: l } = this.props,
                { shouldShowActivities: s } = this.state;
            return t.isModeratorReportChannel() || l
                ? null
                : null != i && i.length > 0 && s && !n
                  ? (0, r.jsx)(sY, { onAction: this.handleActivitiesPopoutClose, channel: t })
                  : (0, r.jsx)(sb, { ...e, channel: this.props.channel });
        };
        componentWillUnmount() {
            this.resetTextChannelPopoutTimers();
        }
        resetTextChannelPopoutTimers() {
            (null != this.enterTimer && (clearTimeout(this.enterTimer), (this.enterTimer = null)),
                null != this.exitTimer && (clearTimeout(this.exitTimer), (this.exitTimer = null)));
        }
        handleContextMenu = (e) => {
            if (null != this.props.onContextMenu) return void this.props.onContextMenu(e);
            let { channel: t } = this.props;
            if (t.type === H.rbe.GROUP_DM)
                return void (0, tl.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(926132),
                        n.e(393336),
                        n.e(893190),
                        n.e(146652),
                        n.e(391763),
                        n.e(491001),
                        n.e(947502),
                        n.e(965789),
                        n.e(150773),
                        n.e(368530),
                        n.e(566378),
                        n.e(17244),
                        n.e(153416),
                        n.e(760200),
                    ]).then(n.bind(n, 4027));
                    return (n) => (0, r.jsx)(e, { ...n, channel: t, selected: !0 });
                });
            if (t.type === H.rbe.DM) {
                let i = lD.default.getUser(t.getRecipientId());
                null != i &&
                    (0, tl.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(790484),
                            n.e(24312),
                            n.e(622936),
                            n.e(216947),
                            n.e(463317),
                            n.e(926132),
                            n.e(393336),
                            n.e(723625),
                            n.e(893190),
                            n.e(146652),
                            n.e(776273),
                            n.e(713708),
                            n.e(391763),
                            n.e(491001),
                            n.e(571210),
                            n.e(189673),
                            n.e(88342),
                            n.e(797558),
                            n.e(576432),
                            n.e(311802),
                            n.e(698965),
                            n.e(451162),
                            n.e(229787),
                            n.e(576665),
                            n.e(235313),
                            n.e(579245),
                            n.e(947502),
                            n.e(965789),
                            n.e(245996),
                            n.e(700792),
                            n.e(552172),
                            n.e(150773),
                            n.e(529422),
                            n.e(823427),
                            n.e(838056),
                            n.e(309291),
                            n.e(508829),
                            n.e(307059),
                            n.e(516054),
                            n.e(17244),
                            n.e(298199),
                            n.e(861649),
                            n.e(439778),
                        ]).then(n.bind(n, 385913));
                        return (n) => (0, r.jsx)(e, { ...n, user: i, channel: t, showModalItems: !1 });
                    });
                return;
            }
            if (t.isModeratorReportChannel())
                return void (0, tl.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(926132),
                        n.e(393336),
                        n.e(146652),
                        n.e(391763),
                        n.e(491001),
                        n.e(676156),
                        n.e(947502),
                        n.e(550033),
                        n.e(343266),
                        n.e(430997),
                        n.e(379995),
                        n.e(578580),
                    ]).then(n.bind(n, 907647));
                    return (n) => (0, r.jsx)(e, { ...n, channel: t });
                });
            let i = O.A.getGuild(t.getGuildId());
            null != i &&
                (0, tl.L3)(e, async () => {
                    let { default: e } = await Promise.all([
                        n.e(926132),
                        n.e(393336),
                        n.e(893190),
                        n.e(146652),
                        n.e(391763),
                        n.e(763096),
                        n.e(491001),
                        n.e(676156),
                        n.e(916758),
                        n.e(603998),
                        n.e(356664),
                        n.e(947502),
                        n.e(550033),
                        n.e(343266),
                        n.e(965789),
                        n.e(741111),
                        n.e(309004),
                        n.e(412255),
                        n.e(150773),
                        n.e(414712),
                        n.e(63340),
                        n.e(356675),
                        n.e(430997),
                        n.e(443643),
                        n.e(381821),
                        n.e(379995),
                        n.e(745493),
                        n.e(544058),
                        n.e(676821),
                        n.e(697367),
                        n.e(591377),
                        n.e(35723),
                        n.e(566378),
                        n.e(256372),
                        n.e(536478),
                        n.e(29542),
                        n.e(588251),
                        n.e(350695),
                        n.e(248804),
                        n.e(638114),
                        n.e(617571),
                        n.e(611036),
                    ]).then(n.bind(n, 823255));
                    return (n) => (0, r.jsx)(e, { ...n, channel: t, guild: i });
                });
        };
        renderChannelInfo() {
            let { channelInfo: e } = this.props;
            return null == e ? null : (0, r.jsx)("div", { className: ef.yW, children: e });
        }
        renderChannelItemWrapper(e) {
            return this.props.renderChannelItemWrapper?.(e) ?? e;
        }
        render() {
            let {
                    channel: e,
                    guild: t,
                    selected: n,
                    muted: i,
                    unread: l,
                    hasActiveThreads: s,
                    hasMoreActiveThreads: a,
                    mentionCount: o,
                    connectChannelDropTarget: d,
                    connectChannelDragSource: c,
                    connectDragPreview: u,
                    canReorderChannel: h,
                    isSubscriptionGated: m,
                    isFavoriteSuggestion: g,
                    subtitle: A,
                    forceTopLevelThread: f,
                    embeddedApps: p,
                    resolvedUnreadSetting: C,
                    enableActivities: x,
                    isSuggestedSection: E,
                    sorting: N,
                    appFrameId: I,
                    appRunningLabel: S,
                } = this.props,
                { shouldShowThreadsPopout: _, shouldShowActivities: b } = this.state,
                j = x && null != p && p.length > 0,
                v = so(A),
                G = E ? { source: lH.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0,
                y = (0, l_.Ay)({
                    channel: e,
                    unread: l,
                    mentionCount: o,
                    isSubscriptionGated: m,
                    embeddedActivitiesCount: p?.length,
                }),
                R = {
                    className: ef.Ki,
                    channel: e,
                    guild: t,
                    selected: !g && n,
                    muted: i,
                    unread: l,
                    mentionCount: o,
                    hasActiveThreads: s,
                    subtitle: v?.subtitle,
                    subtitleColor: v?.color,
                    onMouseDown: this.handleMouseDown,
                    onMouseEnter: this.handleChannelItemMouseEnter,
                    onContextMenu: this.handleContextMenu,
                    connectDragPreview: h ? u : null,
                    isFavoriteSuggestion: g,
                    channelTypeOverride: f ? H.rbe.GUILD_TEXT : void 0,
                    resolvedUnreadSetting: C,
                    transitionExtras: G,
                    iconClassName: null != S ? ef.Gj : void 0,
                    iconTooltipText: S ?? void 0,
                    "aria-label": null != S ? `${y}, ${S}` : y,
                },
                M = this.props.getChannelItemOverrides?.(R),
                T = (0, r.jsxs)("li", {
                    className: eM()(this.getClassName(), { [ef.r9]: this.isDisabled(), [ef.wH]: n }),
                    "data-dnd-name": (0, nt.m1)(e, lD.default, lX.A),
                    onMouseEnter: a || j ? this.handleMouseEnter : void 0,
                    onMouseLeave: a || j ? this.handleMouseLeave : void 0,
                    children: [
                        (0, r.jsx)(lN.Y, {
                            targetElementRef: this.channelItemRef,
                            position: "right",
                            renderPopout: this.renderPopout,
                            onRequestClose: this.handleClosePopout,
                            spacing: 17,
                            shouldShow:
                                (a && this.state.shouldShowThreadsPopout) || (j && this.state.shouldShowActivities),
                            children: () =>
                                this.renderChannelItemWrapper(
                                    (0, r.jsxs)(ic.Ay, {
                                        ref: this.channelItemRef,
                                        ...R,
                                        ...M,
                                        children: [
                                            g &&
                                                (0, r.jsxs)(r.Fragment, {
                                                    children: [
                                                        this.renderAcceptSuggestionButton(),
                                                        this.renderRemoveSuggestionButton(),
                                                    ],
                                                }),
                                            !g &&
                                                (0, r.jsxs)(r.Fragment, {
                                                    children: [
                                                        this.props.renderTrailingAccessory?.(e),
                                                        null != I ? (0, r.jsx)(sy, { frameId: I }) : null,
                                                        this.renderChannelInfo(),
                                                        e.type === H.rbe.GUILD_APP
                                                            ? (0, r.jsx)(sM, { channel: e, isSuggestedSection: E })
                                                            : null,
                                                        this.renderInviteButton(),
                                                        this.renderEditButton(),
                                                    ],
                                                }),
                                        ],
                                    }),
                                ),
                        }),
                        e.type !== H.rbe.GUILD_APP || g
                            ? null
                            : (0, r.jsx)(sd.A, {
                                  applicationId: e.application_id,
                                  guildId: e.guild_id,
                                  targetElementRef: this.channelItemRef,
                                  disabled: !0 === N || _ || b,
                                  position: "right",
                                  spacing: 17,
                              }),
                    ],
                }),
                L = this.props.renderRow?.(T) ?? T;
            return h ? d(c(L)) : L;
        }
    },
);
function s$(e) {
    let { channel: t, guild: n, disableSorting: i, isFavoriteCategory: l, muted: s, selected: a } = e,
        { hasActiveThreads: o, hasMoreActiveThreads: d } = (0, i8.NR)(t),
        c = (0, h.cf)([iU.Ay], () => ({
            unread: iU.Ay.hasUnread(t.id),
            ackMessageId: iU.Ay.ackMessageId(t.id),
            isLowImportanceMention: iU.Ay.getIsMentionLowImportance(t.id),
        })),
        u = (0, h.bG)([V.Ay], () => V.Ay.resolveUnreadSetting(t)),
        m = (0, h.cf)([U.A, P.A], () => {
            let e = U.A.getChannel(t.parent_id);
            return {
                canManageChannel: P.A.can(H.xBc.MANAGE_CHANNELS, t),
                canReorderChannel:
                    !0 !== i &&
                    ((0, nb.s8)(n.id) ||
                        (null != e ? P.A.can(H.xBc.MANAGE_CHANNELS, e) : P.A.can(H.xBc.MANAGE_CHANNELS, n))),
            };
        }),
        g = (0, h.bG)([iL.A], () => iL.A.shouldIndicateNewChannel(n.id, t.id)),
        { needSubscriptionToAccess: A, isSubscriptionGated: f } = (0, i5.A)(t.id),
        p = (0, h.bG)([V.Ay], () => V.Ay.isFavorite(n.id, t.id)),
        C = (0, sr.ni)(t),
        x = (0, ss.Gp)(t.id),
        E = l5({
            channel: t,
            isChannelCollapsed: !1,
            isChannelSelected: a,
            isSubscriptionGated: f,
            needSubscriptionToAccess: A,
            isNewChannel: g,
            muted: s,
            enableActivities: x,
            resolvedUnreadSetting: u,
        }),
        N = (0, l$.Ay)(t),
        I = (0, h.bG)([sp.A, sf.Ay], () => sp.A.getChannelId() !== t.id && sf.Ay.isCurrentUserGuest(t.getGuildId())),
        { frameId: S, runningLabel: _ } = (0, sa.A)(t);
    return I
        ? null
        : (0, r.jsx)(sX, {
              ...c,
              ...m,
              ...e,
              hasActiveThreads: o,
              hasMoreActiveThreads: d,
              isSubscriptionGated: f,
              needSubscriptionToAccess: A,
              isNewChannel: g && e.canBeNewChannel,
              isFavoriteSuggestion: l && !p,
              channelIsContentGated: C,
              channelInfo: E,
              embeddedApps: N,
              resolvedUnreadSetting: u,
              hasChannelInfo: null != E,
              enableActivities: x,
              appFrameId: S,
              appRunningLabel: _,
          });
}
var sq = n(900797),
    sZ = n(636585),
    sJ = n(531685),
    sQ =
        (((s = {}).HIDDEN = "hidden"),
        (s.UNREAD = "unread"),
        (s.MENTIONS = "mentions"),
        (s.VOICE_CHANNELS = "voice-channels"),
        s);
let s0 = { mode: "hidden", mentionCount: 0, targetChannelId: null },
    s1 = { topBar: s0, bottomBar: s0 },
    s3 = {},
    s6 = {};
function s2(e) {
    let t = U.A.getChannel(e);
    return (
        !(null == t || null == t.getGuildId() || t.isGuildVocal()) &&
        !(t.isThread() ? la.A.isMuted(t.id) : V.Ay.isChannelMuted(t.getGuildId(), t.id)) &&
        (0, tC.Y)(t)
    );
}
function s4(e) {
    let t = U.A.getChannel(e);
    if (null == t) return !1;
    let n = t.getGuildId();
    if (null == n) return !1;
    let i = V.Ay.isGuildCollapsed(n),
        l = V.Ay.isChannelMuted(n, t.id);
    return (!i || !l) && iU.Ay.getMentionCount(e) > 0;
}
function s9(e) {
    return (
        !V.Ay.isChannelMuted(e.guild_id, e.id) &&
        (e.isGuildStageVoice()
            ? t_.A.getMutableParticipants(e.id, tb.ip.SPEAKER).length > 0
            : tE.Ay.getVoiceStatesForChannel(e).length > 0)
    );
}
function s7(e) {
    let { guildChannels: t } = tU.A.getGuildWithoutChangingGuildActionRows(e),
        n = t.getChannels(s6[e] ?? []);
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
            ((s2(t.id) || d().some(t.threadIds, s2)) && (o = !1),
            (s4(t.id) || d().some(t.threadIds, s4)) && (a = !1),
            h.includes(t.id) && (c = !0),
            !o && !a && c)
        )
            break;
    }
    let f = 0,
        p = !1,
        C = 0,
        x = !1;
    if (o || a)
        for (let e = m.length - 1; e >= 0; e--) {
            let t = m[e];
            ((s2(t.id) || d().some(t.threadIds, s2)) && (null == l && (l = t.id), (p = !0)),
                (s4(t.id) || d().some(t.threadIds, s4)) &&
                    (null == i && (i = t.id),
                    (f += iU.Ay.getMentionCount(t.id)),
                    (f += d().sumBy(t.threadIds, iU.Ay.getMentionCount))));
        }
    if (o || a)
        for (let e = 0; e < A.length; e++) {
            let t = A[e];
            if (!o && !a) break;
            ((s2(t.id) || d().some(t.threadIds, s2)) && (null == r && (r = t.id), (x = !0)),
                (s4(t.id) || d().some(t.threadIds, s4)) &&
                    (null == s && (s = t.id),
                    (C += iU.Ay.getMentionCount(t.id)),
                    (C += d().sumBy(t.threadIds, iU.Ay.getMentionCount))));
        }
    let E = null,
        N = null,
        I = u?.getChannelRecords() ?? [];
    (a && C > 0
        ? (E = { mode: "mentions", mentionCount: C, targetChannelId: s })
        : !c && d().some(I, s9)
          ? (E = { mode: "voice-channels", mentionCount: 0, targetChannelId: null })
          : o && x && (E = { mode: "unread", mentionCount: 0, targetChannelId: r }),
        a && f > 0
            ? (N = { mode: "mentions", mentionCount: f, targetChannelId: i })
            : o && p && (N = { mode: "unread", mentionCount: 0, targetChannelId: l }));
    let S = null != N && (null == E || ("mentions" !== E.mode && "mentions" === N.mode)),
        _ = null != E && ("mentions" === E.mode || !S);
    return ((s3[e] = { topBar: S ? (N ?? s0) : s0, bottomBar: _ ? (E ?? s0) : s0 }), !0);
}
let s5 = d().throttle(s7, 200);
function s8(e) {
    let { guildId: t } = e,
        n = O.A.getGuild(t);
    return null != n && !!n.features.has(H.GuildFeatures.COMMUNITY) && s5(t);
}
function re(e) {
    let { id: t } = e,
        n = U.A.getChannel(t);
    if (null == n) return !1;
    let i = O.A.getGuild(n.guild_id);
    return null != i && !!i.features.has(H.GuildFeatures.COMMUNITY) && s5(n.guild_id);
}
function rt(e) {
    let { channel: t } = e,
        n = U.A.getChannel(t.id);
    if (null == n) return !1;
    let i = O.A.getGuild(t.guild_id);
    return null != i && !!i.features.has(H.GuildFeatures.COMMUNITY) && s5(n.guild_id);
}
function rn(e) {
    let { channelId: t } = e,
        n = U.A.getChannel(t);
    if (null == n) return !1;
    let i = O.A.getGuild(n.guild_id);
    return (
        null != i && !!i.features.has(H.GuildFeatures.COMMUNITY) && w.A.getGuildId() === n.guild_id && s5(n.guild_id)
    );
}
function ri(e) {
    let { guildId: t } = e;
    return null != t && s5(t);
}
class rl extends h.Ay.Store {
    static displayName = "ChannelListUnreadsStore";
    initialize() {
        this.waitFor(tU.A, U.A, O.A, la.A, iU.Ay, w.A, tE.Ay, t_.A, V.Ay, lD.default);
    }
    getUnreadStateForGuildId(e) {
        return s3[e] ?? s1;
    }
}
let rs = new rl(tr.h, {
    UPDATE_CHANNEL_LIST_DIMENSIONS: function (e) {
        let { guildId: t, channelIds: n } = e,
            i = O.A.getGuild(t);
        return (
            null != i &&
            !!i.features.has(H.GuildFeatures.COMMUNITY) &&
            null != n &&
            !d().isEqual(s6[t], n) &&
            ((s6[t] = n), s7(t))
        );
    },
    BULK_ACK: function (e) {
        let { channels: t } = e,
            n = !1;
        return (
            d()(t)
                .map((e) => {
                    let { channelId: t } = e;
                    return U.A.getChannel(t)?.guild_id;
                })
                .filter(tN.Vq)
                .uniq()
                .forEach((e) => {
                    let t = O.A.getGuild(e);
                    null != t && t.features.has(H.GuildFeatures.COMMUNITY) && s5(e) && (n = !0);
                }),
            n
        );
    },
    CHANNEL_ACK: rn,
    CHANNEL_DELETE: rt,
    CHANNEL_LOCAL_ACK: rn,
    MESSAGE_ACK: rn,
    MESSAGE_CREATE: rn,
    MESSAGE_DELETE_BULK: rn,
    MESSAGE_DELETE: rn,
    PASSIVE_UPDATE_V2: function (e) {
        let t = O.A.getGuild(e.guildId);
        return !!(e.channels.length > 0 && null != t && t.features.has(H.GuildFeatures.COMMUNITY)) && s5(e.guildId);
    },
    RESORT_THREADS: rn,
    THREAD_CREATE: rt,
    THREAD_DELETE: rt,
    THREAD_LIST_SYNC: s8,
    THREAD_MEMBER_UPDATE: re,
    THREAD_MEMBERS_UPDATE: re,
    THREAD_UPDATE: rt,
    BULK_CLEAR_RECENTS: s8,
    CATEGORY_COLLAPSE_ALL: s8,
    CATEGORY_EXPAND_ALL: s8,
    CURRENT_USER_UPDATE: function () {
        let e = lD.default.getCurrentUser()?.nsfwAllowed;
        if (e === i) return !1;
        i = e;
        let t = w.A.getGuildId();
        if (null == t) return !1;
        let n = O.A.getGuild(t);
        return null != n && !!n.features.has(H.GuildFeatures.COMMUNITY) && s5(t);
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e,
            n = w.A.getGuildId();
        if (null == n || !new Set(t.map((e) => e.guildId)).has(n)) return !1;
        let i = s3[n];
        return null != i && "voice-channels" === i.bottomBar.mode && s5(n);
    },
    USER_GUILD_SETTINGS_CHANNEL_UPDATE: ri,
    USER_GUILD_SETTINGS_CHANNEL_UPDATE_BULK: ri,
    USER_GUILD_SETTINGS_FULL_UPDATE: function (e) {
        let { userGuildSettings: t } = e;
        for (let e of t) null != e.guild_id && s5(e.guild_id);
    },
    USER_GUILD_SETTINGS_GUILD_UPDATE: ri,
    USER_GUILD_SETTINGS_GUILD_AND_CHANNELS_UPDATE: ri,
});
var rr = n(350536);
let ra = { friction: 30, tension: 300 };
function ro(e) {
    let { guildChannels: t, jumpToVoiceChannels: n } = e,
        i = t.getCategoryFromSection(t.voiceChannelsSectionNumber),
        l = (0, h.bG)([tE.Ay], () => tE.Ay.getVoiceStates(t.id), [t.id]),
        s = a.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), n());
            },
            [n],
        ),
        o = i?.getChannelRecords() ?? [],
        d = (0, n_.fK)({ channels: o, selectedChannelId: null, selectedVoiceChannelId: null, voiceStates: l });
    return (0, r.jsxs)(el.D, {
        className: eM()(rr.M0, rr.OF),
        onClick: s,
        children: [
            (0, r.jsx)(t8.VoiceNormalIcon, {
                size: "custom",
                className: rr.Gs,
                width: 14,
                height: 14,
                color: "currentColor",
            }),
            (0, r.jsx)(ti.E, {
                variant: "body-xs/semibold",
                className: rr.pM,
                children: eg.intl.format(eg.t["fDlr+F"], { count: d.length }),
            }),
            (0, r.jsx)(sZ.A, {
                guildId: t.id,
                className: rr.J$,
                users: d.slice(0, 4),
                renderMoreUsers: () => null,
                max: 4,
                size: sE._3.SIZE_16,
            }),
        ],
    });
}
function rd(e) {
    let { position: t, guildChannels: n, guildChannelsVersion: i, jumpToVoiceChannels: l, jumpToChannel: s } = e,
        { bottomBar: o, topBar: d } = (0, h.cf)([rs], () => rs.getUnreadStateForGuildId(n.id)),
        c = (0, h.bG)([sJ.A], () => sJ.A.isFocused()),
        { mode: u, mentionCount: m, targetChannelId: g } = "bottom" === t ? o : d,
        A = (0, lg.A)({ channelId: g }, u === sQ.MENTIONS ? m : 0, !1, !0),
        f = u === sQ.HIDDEN,
        p = (0, tn.z)(
            {
                to: { transform: f ? ("bottom" === t ? "translateY(180%)" : "translateY(-180%)") : "translateY(0%)" },
                config: ra,
            },
            c ? "respect-motion-settings" : "animate-never",
        ),
        C = a.useCallback(
            (e) => {
                (e.preventDefault(), e.stopPropagation(), null != g && s(g));
            },
            [s, g],
        );
    return (0, r.jsx)("div", {
        className: eM()(rr.kL, { [rr.Mn]: "top" === t, [rr.sQ]: "bottom" === t }),
        children: (0, r.jsx)(tt.animated.div, {
            className: rr.pK,
            style: p,
            "aria-hidden": f,
            children: (function () {
                switch (u) {
                    case sQ.HIDDEN:
                        return (0, r.jsx)("div", { className: eM()(rr.M0, rr.Te) });
                    case sQ.UNREAD:
                        return (0, r.jsxs)(el.D, {
                            className: rr.M0,
                            onClick: C,
                            children: [
                                "bottom" === t
                                    ? (0, r.jsx)(t7.ChevronSmallDownIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: rr.z_,
                                          height: 14,
                                          width: 14,
                                      })
                                    : (0, r.jsx)(sq.ChevronSmallUpIcon, {
                                          size: "custom",
                                          color: "currentColor",
                                          className: rr.z_,
                                          height: 14,
                                          width: 14,
                                      }),
                                (0, r.jsx)(ti.E, {
                                    variant: "body-xs/semibold",
                                    color: "interactive-text-default",
                                    className: rr.pM,
                                    children: eg.intl.string(eg.t.FCRiT3),
                                }),
                            ],
                        });
                    case sQ.MENTIONS:
                        return (0, r.jsx)(el.D, {
                            className: eM()(rr.M0, rr.vU),
                            onClick: C,
                            style: A?.style,
                            children: (0, r.jsx)(ti.E, {
                                variant: "body-xs/semibold",
                                color: "badge-primary-text",
                                className: rr.pM,
                                style: A?.textStyle,
                                children: eg.intl.format(eg.t.EQcLyp, { count: m }),
                            }),
                        });
                    case sQ.VOICE_CHANNELS:
                        return (0, r.jsx)(ro, { jumpToVoiceChannels: l, guildChannels: n, guildChannelsVersion: i });
                    default:
                        return;
                }
            })(),
        }),
    });
}
var rc = n(310953),
    ru = n(173860),
    rh = n(111267);
function rm(e) {
    let t = U.A.getChannel(e);
    return (
        null != t &&
        null != t.getGuildId() &&
        !(t.isThread() ? la.A.isMuted(t.id) : V.Ay.isChannelMuted(t.getGuildId(), t.id)) &&
        (0, tC.Y)(t)
    );
}
function rg(e) {
    let t = U.A.getChannel(e);
    if (null == t) return !1;
    let n = t.getGuildId();
    if (null == n) return !1;
    let i = V.Ay.isGuildCollapsed(n),
        l = V.Ay.isChannelMuted(n, t.id);
    return (!i || !l) && iU.Ay.getMentionCount(e) > 0;
}
function rA(e) {
    let { guildId: t, guildChannels: n, guildChannelsVersion: i, ref: l, ...s } = e,
        a = (0, rc.W)(t, n, i, { withVoiceChannels: !1 }, { ignoreRecents: !0 }),
        o = (0, h.bG)([sJ.A], () => sJ.A.isFocused()),
        { colors: d, onCalculate: c } = (0, rh.A)("channel", s.onCalculate);
    return (0, r.jsx)(ru.A, {
        ref: l,
        ...s,
        isUnread: rm,
        isMentioned: rg,
        items: a,
        animate: o,
        onCalculate: c,
        mentionColor: d?.background,
        mentionTextColor: d?.text,
    });
}
var rf = n(81466);
function rp(e) {
    let { guild: t, selected: i } = e,
        { hasUnread: l, mentionCount: s } = (0, h.cf)(
            [iU.Ay],
            () => ({
                hasUnread: iU.Ay.hasUnread(t.id, iu.P.GUILD_EVENT),
                mentionCount: iU.Ay.getMentionCount(t.id, iu.P.GUILD_EVENT),
            }),
            [t.id],
        ),
        a = (0, h.bG)([V.Ay], () => V.Ay.isMuteScheduledEventsEnabled(t.id)),
        o = (0, tQ.Ay)(t.id),
        d = o.length > 0 ? eg.intl.formatToPlainString(eg.t.IBdqSu, { number: o.length }) : eg.intl.string(eg.t.tlopTM);
    return (0, r.jsx)(ed.G, {
        id: `upcoming-events-${t.id}`,
        renderIcon: (e) => (0, r.jsx)(rf.CalendarIcon, { size: "md", color: "currentColor", className: e }),
        text: d,
        selected: i,
        onClick: async function () {
            await (0, _.mM)(async () => {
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
            (0, tl.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(426386), n.e(571090)]).then(n.bind(n, 831721));
                return (n) => (0, r.jsx)(e, { ...n, guildId: t.id });
            });
        },
        showUnread: l && !a,
        trailing: !a && s > 0 ? (0, r.jsx)(eS.hV, { className: nz.Do, disableColor: !0, count: s }) : null,
    });
}
var rC = n(350835),
    rx = n(845056),
    rE = n(765379),
    rN = n(271683),
    rI = n(725613),
    rS = n(857253),
    r_ = n(360729),
    rb = n(22231),
    rj = n(241326),
    rv = n(750943),
    rG = n(743674),
    ry = n(888697),
    rR = n(26741),
    rM = n(493819),
    rT = n(722884),
    rL = n(753270),
    rU = n(176431);
function rD(e) {
    let { channel: t, imageUrl: i, animatedUrl: l, bannerHash: s, canModifyHangout: o } = e,
        d = (0, rG.S)(i),
        c = (0, eW.je)(t),
        u = (0, rR.P9)({ guildId: t.guild_id, channelId: t.id, bannerHash: s }),
        h = a.useCallback(() => {
            ((0, rR.J_)({ guildId: t.guild_id, channelId: t.id }), (0, rT.A)({ channel: t }));
        }, [t]),
        m = a.useCallback(() => {
            ((0, rR.nK)({ guildId: t.guild_id, channelId: t.id }), (0, ry.e2)(t.id));
        }, [t.guild_id, t.id]),
        g = a.useCallback(
            (e) => {
                c
                    ? (0, tl.L3)(e, async () => {
                          let { default: e } = await n.e(555558).then(n.bind(n, 316421));
                          return (n) => (0, r.jsx)(e, { ...n, channel: t });
                      })
                    : e.preventDefault();
            },
            [t, c],
        );
    return (0, r.jsxs)("div", {
        ref: u,
        className: rU.rs,
        onContextMenu: g,
        children: [
            (0, r.jsx)("div", {
                className: rU.ZS,
                style: null != d ? { backgroundColor: d } : void 0,
                children: (0, r.jsx)(rM.A, { imageUrl: i, animatedUrl: l, className: rU.Sl }),
            }),
            o
                ? (0, r.jsxs)("div", {
                      className: rU.n_,
                      children: [
                          (0, r.jsx)(ei.m, {
                              text: eg.intl.string(rL.default.XJ4UpB),
                              children: (0, r.jsx)(el.D, {
                                  className: rU.HF,
                                  onClick: h,
                                  children: (0, r.jsx)(rb.PencilIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                          (0, r.jsx)(ei.m, {
                              text: eg.intl.string(rL.default.XV4qT6),
                              children: (0, r.jsx)(el.D, {
                                  className: rU.HF,
                                  onClick: m,
                                  children: (0, r.jsx)(rj.TrashIcon, { size: "xs", color: "currentColor" }),
                              }),
                          }),
                      ],
                  })
                : null,
        ],
    });
}
function rO(e) {
    let { channel: t } = e,
        n = (0, rR.dX)({ guildId: t.guild_id, channelId: t.id }),
        i = a.useCallback(() => {
            ((0, rR.J_)({ guildId: t.guild_id, channelId: t.id }), (0, rT.A)({ channel: t }));
        }, [t]);
    return (0, r.jsx)("div", {
        ref: n,
        className: rU._o,
        children: (0, r.jsxs)(el.D, {
            className: rU.hH,
            onClick: i,
            children: [
                (0, r.jsx)(rv.ImagePlusIcon, { size: "xs", color: "currentColor" }),
                (0, r.jsx)(ti.E, {
                    variant: "body-sm/medium",
                    color: "currentColor",
                    children: eg.intl.string(rL.default.NGcIOF),
                }),
            ],
        }),
    });
}
function rP(e) {
    let { channel: t, isConnected: n } = e,
        { enableHangoutWindow: i } = (0, eF.Dm)({ guildId: t.guild_id, location: "HangoutWindow" }),
        l = (0, eW.W6)(t),
        s = n && l,
        o = t.voiceHangout,
        d = o?.banner_hash,
        c = a.useMemo(() => {
            if (null == d || null == t.guild_id) return null;
            let e = (0, eW.Sq)({ guildId: t.guild_id, bannerHash: d });
            return null == e ? null : { bannerHash: d, ...e };
        }, [t.guild_id, d]);
    return i
        ? null != c
            ? (0, r.jsx)(rD, {
                  channel: t,
                  imageUrl: c.imageUrl,
                  animatedUrl: c.animatedUrl,
                  bannerHash: c.bannerHash,
                  canModifyHangout: s,
              })
            : s
              ? (0, r.jsx)(rO, { channel: t })
              : null
        : null;
}
var rw = n(290863),
    rV = n(894768),
    rH = n(532622),
    rk = n(882840),
    rB = n(208971),
    rF = n(46054),
    rW = n(569381),
    rz = n(165648);
function rK(e) {
    let { channel: t, connected: n, hovered: i, subtitle: l, disableTooltips: s = !1, onClick: o } = e,
        d = (0, rB.G)((0, rk.l)(t)),
        { enableHangoutWindow: c } = (0, eF.Dm)({ guildId: t.guild_id, location: "VoiceChannelStatus" }),
        u = c && (0, eW.lr)(t),
        h = null != d && d.length > 0,
        m = (0, rH.Ay)(t, !0),
        g = null != l && l.length > 0;
    if (
        (a.useEffect(() => {
            h && i0.default.track(H.HAw.VOICE_CHANNEL_TOPIC_VIEWED, { channel_id: t.id, guild_id: t.guild_id });
        }, [h, t.id, t.guild_id]),
        null == t.guild_id)
    )
        return null;
    let A = eM()(rW.Ui, n && m ? rW.BI : null);
    return h
        ? (0, r.jsx)(el.D, {
              className: A,
              onClick: m ? o : void 0,
              children: (0, r.jsx)(ti.E, {
                  variant: "body-xs/medium",
                  className: eM()(rW.qS, rz.PT),
                  children: (0, r.jsx)(t6.A, {
                      shouldShow: !s,
                      children: rF.A.parseVoiceChannelStatus(d, !0, { channelId: t.id }),
                  }),
              }),
          })
        : n && m && !u && (!g || i)
          ? (0, r.jsxs)(el.D, {
                className: A,
                onClick: o,
                children: [
                    (0, r.jsx)(ti.E, {
                        variant: "body-xs/medium",
                        className: rW.qS,
                        children: eg.intl.string(eg.t.Mgpxiw),
                    }),
                    (0, r.jsx)(rb.PencilIcon, { color: "currentColor", className: rW.rD, size: "xxs" }),
                ],
            })
          : g
            ? (0, r.jsx)(t6.A, { shouldShow: !s, children: l })
            : null;
}
let rY = F(
    (0, lS.F)(
        class extends id {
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
                (o && lI.A.updateChatOpen(n.id, !0),
                    i7.A.handleVoiceConnect({
                        channel: n,
                        connected: t,
                        needSubscriptionToAccess: l,
                        routeDirectlyToChannel: o || a,
                        locked: e,
                        transitionExtras: r ? { source: lH.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0,
                    }));
            };
            handleContextMenu = (e) => {
                let { channel: t } = this.props,
                    i = O.A.getGuild(t.getGuildId());
                null != i &&
                    (0, tl.L3)(e, async () => {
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
                            n.e(550033),
                            n.e(343266),
                            n.e(965789),
                            n.e(309004),
                            n.e(412255),
                            n.e(150773),
                            n.e(63340),
                            n.e(430997),
                            n.e(379995),
                            n.e(544058),
                            n.e(591377),
                            n.e(35723),
                            n.e(566378),
                            n.e(256372),
                            n.e(29542),
                            n.e(419690),
                            n.e(300619),
                            n.e(465694),
                            n.e(13107),
                            n.e(248804),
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
                return (0, n_.Pd)(e, lt.A, O.A);
            }
            getModeClass() {
                let { position: e, sortingPosition: t, isUserOver: n } = this.props;
                if (n) return ef.ZS;
                if (null != t)
                    if (e > t) return ef.mU;
                    else return ef.TR;
                return ef.fx;
            }
            handleClick = () => {
                let { channel: e } = this.props,
                    t = e.getGuildId();
                (null != t && (0, lj.V)(t) && (0, lb.Ze)(t), this.handleVoiceConnect());
            };
            handleVoiceStatusClick = (e) => {
                let { connected: t, channel: n } = this.props;
                t && (e.stopPropagation(), (0, rN.A)({ channel: n }));
            };
            renderSubtitle(e) {
                let { disableTooltips: t } = e,
                    { channel: n, connected: i } = this.props,
                    l = so(this.props.subtitle)?.subtitle,
                    { hovered: s } = this.state;
                return (0, r.jsx)(rK, {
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
                return (0, r.jsx)(lp.A, {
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
                return !(null != n && n.length > 0) || i ? null : (0, r.jsx)(rP, { channel: e, isConnected: t });
            }
            renderPopout = () => {
                let { channel: e } = this.props,
                    { shouldShowGuildVerificationPopout: t } = this.state;
                return t
                    ? (0, r.jsx)(lV, {
                          type: lw.VOICE,
                          guildId: e.guild_id,
                          closePopout: this.closeGuildVerificationPopout,
                      })
                    : null;
            };
            renderOpenChatButton = () => {
                let { channel: e, locked: t, forceShowButtons: n, isSuggestedSection: i } = this.props;
                if (!t)
                    return (0, r.jsx)(ei.m, {
                        asContainer: !0,
                        text: eg.intl.string(eg.t.ZXxLQg),
                        children: (0, r.jsx)(el.D, {
                            className: eM()(ef.Xs, { [ef.Tf]: n }),
                            onClick: () => {
                                (lI.A.updateChatOpen(e.id, !0),
                                    (0, lk.iN)(e.id, i ? { source: lH.A.CHANNEL_LIST_SUGGESTED_SECTION } : void 0));
                            },
                            "aria-label": eg.intl.string(eg.t.ZXxLQg),
                            focusProps: { offset: 2 },
                            children: (0, r.jsx)(i9.ChatIcon, { size: "xs", color: "currentColor", className: ef.gE }),
                        }),
                    });
            };
            renderChannelInfo() {
                let { channelInfo: e } = this.props;
                return null == e ? null : (0, r.jsx)("div", { className: ef.yW, children: e });
            }
            getTooltipText = () => {
                let { connected: e } = this.props;
                return this.isFull() && !e ? eg.intl.string(eg.t.rZfiNq) : null;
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
                        embeddedApps: f,
                        isSubscriptionGated: p,
                        isFavoriteSuggestion: C,
                        withGuildIcon: x,
                        hasStartTime: E,
                        voiceChannelStartTime: N,
                        shouldHighlightChannel: I,
                        shouldUseAnimatedWaveform: S,
                        voiceStates: _,
                    } = this.props,
                    { shouldShowGuildVerificationPopout: b } = this.state,
                    j = this.getTooltipText(),
                    v = I || S,
                    G = (0, r.jsxs)("li", {
                        ref: this.ref,
                        className: eM()(this.getModeClass(), { [ef.r9]: this.isDisabled(), [ef.fy]: I }),
                        "data-dnd-name": (0, nt.m1)(e, lD.default, lX.A),
                        children: [
                            I &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)("div", { className: ef.UQ }),
                                        (0, r.jsx)("div", { className: ef.l0 }),
                                    ],
                                }),
                            (0, r.jsx)("div", {
                                onMouseEnter: this.handleMouseEnter,
                                onMouseLeave: this.handleMouseLeave,
                                children: (0, r.jsx)(lN.Y, {
                                    targetElementRef: this.channelItemRef,
                                    position: "right",
                                    renderPopout: this.renderPopout,
                                    onRequestClose: this.closeGuildVerificationPopout,
                                    spacing: 17,
                                    shouldShow: b,
                                    children: () =>
                                        (0, r.jsx)(ei.m, {
                                            text: j,
                                            children: (0, r.jsxs)(ic.Ay, {
                                                ref: this.channelItemRef,
                                                className: ef.Ki,
                                                disableOverflowTooltip: null != j,
                                                iconClassName: eM()({ [ef.Gj]: A || E || v }),
                                                hasActiveEvent: A,
                                                channel: e,
                                                selected: !C && t,
                                                connected: n,
                                                unread: n ? i : void 0,
                                                resolvedUnreadSetting: l,
                                                mentionCount: s,
                                                locked: a,
                                                subtitle: this.renderSubtitle({ disableTooltips: null != j }),
                                                onClick: () => {
                                                    this.handleClick();
                                                },
                                                onContextMenu: (e) => {
                                                    this.handleContextMenu(e);
                                                },
                                                connectDragPreview: u,
                                                isFavoriteSuggestion: C,
                                                "aria-label": (0, l_.Ay)({
                                                    channel: e,
                                                    unread: i,
                                                    mentionCount: s,
                                                    voiceStates: _,
                                                    activityNames: [
                                                        ...new Set([
                                                            ...f.map((e) => e.application.name),
                                                            ...this.props.nonEmbeddedActivityNames,
                                                        ]),
                                                    ],
                                                    isSubscriptionGated: p,
                                                    voiceChannelStartTime: N,
                                                }),
                                                withGuildIcon: x,
                                                children: [
                                                    C &&
                                                        (0, r.jsxs)(r.Fragment, {
                                                            children: [
                                                                this.renderAcceptSuggestionButton(),
                                                                this.renderRemoveSuggestionButton(),
                                                            ],
                                                        }),
                                                    !C &&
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
                    m && (G = c(G)),
                    h && (G = o(d(G))),
                    g &&
                        (G = (0, r.jsx)(nf.A, {
                            childRef: this.ref,
                            tutorialId: "voice-conversations",
                            position: "right",
                            offsetX: -20,
                            children: G,
                        })),
                    G
                );
            }
        },
    ),
);
function rX(e) {
    let {
            guild: t,
            channel: n,
            disableSorting: i,
            isFavoriteCategory: l,
            selected: s,
            collapsed: a,
            voiceStates: o,
        } = e,
        d = (0, h.cf)([iU.Ay], () => ({ unread: iU.Ay.hasUnread(n.id), mentionCount: iU.Ay.getMentionCount(n.id) })),
        c = (0, h.bG)([V.Ay], () => V.Ay.resolveUnreadSetting(n)),
        u = (0, h.cf)([U.A, lU.A, P.A], () => {
            let e = U.A.getChannel(n.parent_id),
                l = lU.A.getCheck(n.guild_id);
            return {
                canManageChannel: P.A.can(H.xBc.MANAGE_CHANNELS, n),
                canReorderChannel:
                    !0 !== i &&
                    ((0, M.ai)(t.id) ||
                        (null != e ? P.A.can(H.xBc.MANAGE_CHANNELS, e) : P.A.can(H.xBc.MANAGE_CHANNELS, t))),
                canMoveMembers: P.A.can(H.xBc.MOVE_MEMBERS, n),
                locked: !P.A.can(H.xBc.CONNECT, n),
                bypassLimit: P.A.can(H.xBc.MOVE_MEMBERS, n),
                unverifiedAccount: !l.canChat,
            };
        }),
        m = (0, h.bG)([lt.A], () => lt.A.hasVideo(n.id)),
        { enabled: g } = (0, r_.mf)({ guildId: t.id, location: "VoiceChannel" }),
        A = (0, l$.Ay)(n),
        f = (0, h.yK)(
            [rV.A, rw.A, lz.default],
            () => {
                if (null == o || 0 === o.length) return [];
                let e = lz.default.getId(),
                    t = [];
                for (let { user: i } of o)
                    for (let l of i.id === e ? rV.A.getActivities() : rw.A.getActivities(i.id, n.guild_id))
                        !(0, rx.N)(l) || (0, rE.A)(l) || null == l.name || t.includes(l.name) || t.push(l.name);
                return t;
            },
            [o, n.guild_id],
        ),
        p = (0, nt.Ay)(n),
        C = (0, tQ.Qs)(n.id),
        x = (0, h.bG)([rI.A], () => rI.A.getStartTime(n), [n]),
        { isSubscriptionGated: E, needSubscriptionToAccess: N } = (0, i5.A)(n.id),
        I = (0, rS.A)(),
        S = (0, h.bG)([V.Ay], () => V.Ay.isFavorite(t.id, n.id)),
        _ = e.connected || I?.channelId === n.id,
        { enableHighlight: b, enableWaveformIcon: j } = (0, nI.b)(t.id, "VoiceChannel"),
        v = null != o && o.length > 0,
        G = b && v,
        y = j && v,
        R = l5({
            channel: n,
            isChannelSelected: s,
            isChannelCollapsed: a,
            voiceStates: o,
            isSubscriptionGated: E,
            needSubscriptionToAccess: N,
            enableConnectedUserLimit: !0,
            enableActivities: !0,
        }),
        T = _ && null == R;
    return (0, r.jsx)(rY, {
        channelName: p,
        embeddedApps: A,
        nonEmbeddedActivityNames: f,
        embeddedActivityType: rC.$.PLAYING,
        video: m,
        hasActiveEvent: null != C,
        isSubscriptionGated: E,
        needSubscriptionToAccess: N,
        ...d,
        ...u,
        ...e,
        connected: _,
        isFavoriteSuggestion: l && !S,
        forceShowButtons: T,
        channelInfo: R,
        resolvedUnreadSetting: c,
        hasChannelInfo: null != R,
        hasStartTime: null != x,
        voiceChannelStartTime: x,
        shouldHighlightChannel: G,
        shouldUseAnimatedWaveform: y,
        guildRoomsEnabled: g,
    });
}
n(131955);
let r$ = [];
function rq(e) {
    return (
        m.A.modules.channels.NAME_LINE_HEIGHT.resolve({ density: e }) +
        2 * m.A.space.SPACE_XXS.resolve({ density: e }) +
        2
    );
}
class rZ extends a.PureComponent {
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
        (this.setState({ initialized: !0 }), (0, tD.Ei)(this.getVisibleChannels));
    }
    componentWillUnmount() {
        this.updateChannelListScroll.cancel();
    }
    componentDidUpdate(e, t) {
        let { scrollToChannel: n, guildId: i, selectedChannelId: l } = this.props,
            { initialized: s } = this.state,
            { scrollTop: r } = tM.A.getGuildDimensions(i);
        (null != n
            ? (this.scrollToChannel(n), E.A.clearChannelListScrollTo(i))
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
                    a = s.threadOffset * rq(r);
                l.scrollIntoViewRect({ start: e + a, end: e + a + rq(r), padding: n, animate: t, callback: i });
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
                    !!(0, tR.ig)(r.record.type) &&
                    (!a.isCollapsed || !a.isMuted) &&
                    !r.isMuted &&
                    !!t.isItemVisible(i, l, !0) &&
                    (0, tC.Y)(r.record)
                );
            })
        );
    }
    updateChannelListScroll = (0, o.throttle)((e) => {
        E.A.updateChannelListScroll(this.props.guildId, e, this.getVisibleChannels());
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
                if (4 === e) return t.features.has(H.GuildFeatures.HUB) ? 0 : s;
                if (e === n.voiceChannelsSectionNumber) {
                    let t = n.getCategoryFromSection(e);
                    if (null == t || t.isEmpty()) return 0;
                    if (t.isCollapsed) return 49;
                    let i = n.getChannelFromSectionRow(e, 0)?.channel;
                    return null == i || i.record.type === H.rbe.GUILD_CATEGORY ? 9 : 25;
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
                  let { hasDivider: d, canHaveVoiceSummary: c } = nj(n, r, t),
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
                                  return !0 !== L.A.isCollapsed(t.record.id)
                                      ? []
                                      : t.getChannelRecords().filter((e) => {
                                            if (!P.A.can(H.xBc.VIEW_CHANNEL, e)) return !1;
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
            a = rq(r);
        if (1 === e) {
            let e = n.getGuildActionSection();
            return e.isEmpty()
                ? 0
                : e.getRow(t) === t3.n.GUILD_CONJURE
                  ? a * (1 + (this.props.conjureProjects?.length ?? 0))
                  : e.getRow(t) === t3.n.GUILD_PREMIUM_PROGRESS_BAR
                    ? e.getRows().length > 1
                        ? 69
                        : 57
                    : a;
        }
        if (n.isPlaceholderRow(e, t)) return 0;
        let o = n.getChannelFromSectionRow(e, t);
        if (null == o) return 0;
        let { channel: d, category: c } = o;
        if (d.record.type === H.rbe.GUILD_CATEGORY) return 40;
        for (let e of d.threadIds) {
            let { density: t = "default" } = this.props;
            a += rq(t);
            let n = i[d.id];
            null != n && n.length > 0 && (a += s === e ? 32 * n.length : 32);
        }
        if (d.record.isGuildVoice()) {
            let e = i[d.id];
            if (null != e && e.length > 0) {
                let t = 32 * e.length;
                if (
                    (d.isCollapsed || c.isCollapsed ? (t = 32) : (0, eK.Ln)(d.record) && (t += 32),
                    (a += t + m.A.space.SPACE_XS.resolve({ density: r })),
                    !d.isCollapsed && !c.isCollapsed)
                ) {
                    let { enableHangoutWindow: e } = (0, eF.kY)({
                        guildId: d.record.guild_id,
                        location: "ChannelList",
                    });
                    e && ((0, eW.lr)(d.record) ? (a += 134) : s === d.id && (a += 44));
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
        (null != n && s.includes(n) && (l = (0, eY.xb)(t)), (0, eY.DD)(e.id, s, l));
    };
    renderSection = (e) => {
        let { section: t } = e,
            {
                guildChannels: n,
                guildChannelsVersion: i,
                guild: l,
                selectedChannelId: s,
                disableManageChannels: a,
            } = this.props;
        return (0, r.jsx)(
            nE,
            {
                sectionIndex: t,
                guild: l,
                guildChannels: n,
                guildChannelsVersion: i,
                selectedChannelId: s,
                disableManageChannels: a,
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
            } = this.props;
        if (1 === t) {
            let e = c.getGuildActionSection(),
                t = e.getRow(n);
            if (null == t) return null;
            switch (t) {
                case t3.n.GUILD_HUB_HEADER_OPTIONS:
                    return (0, r.jsx)(
                        ez.A,
                        { guild: i, channel: tT.A.getDefaultChannel(i.id) },
                        t3.n.GUILD_HUB_HEADER_OPTIONS,
                    );
                case t3.n.GUILD_PREMIUM_PROGRESS_BAR:
                    let l = e.getRows();
                    return (0, r.jsx)(tp, { guild: i, withMargin: l.length > 1 }, t3.n.GUILD_PREMIUM_PROGRESS_BAR);
                case t3.n.GUILD_SPACE:
                    return (0, r.jsx)(eB, { guild: i, selected: s === eu.VV.GUILD_SPACE }, t3.n.GUILD_SPACE);
                case t3.n.GUILD_HOME:
                    return (0, r.jsx)(iP, { guild: i, selected: s === eu.VV.GUILD_HOME }, t3.n.GUILD_HOME);
                case t3.n.GUILD_SCHEDULED_EVENTS:
                    return (0, r.jsx)(
                        rp,
                        { guild: i, selected: s === t3.n.GUILD_SCHEDULED_EVENTS },
                        t3.n.GUILD_SCHEDULED_EVENTS,
                    );
                case t3.n.GUILD_ROLE_SUBSCRIPTIONS:
                    return (0, r.jsx)(
                        iY,
                        { guild: i, selected: s === eu.VV.ROLE_SUBSCRIPTIONS },
                        t3.n.GUILD_ROLE_SUBSCRIPTIONS,
                    );
                case t3.n.GUILD_SHOP:
                    return (0, r.jsx)(i2, { guild: i, selected: s === eu.VV.GUILD_SHOP }, t3.n.GUILD_SHOP);
                case t3.n.GUILD_GAME_SHOP:
                    return (0, r.jsx)(iy, { guild: i, selected: s === eu.VV.GAME_SHOP }, t3.n.GUILD_GAME_SHOP);
                case t3.n.GUILD_CONJURE:
                    return (0, r.jsxs)(
                        a.Fragment,
                        {
                            children: [
                                (0, r.jsx)(n3, { guild: i, selected: s === eu.VV.CONJURE }),
                                (0, r.jsx)(nQ, { guildId: i.id, projects: this.props.conjureProjects ?? r$ }),
                            ],
                        },
                        t3.n.GUILD_CONJURE,
                    );
                case t3.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR:
                    return (0, r.jsx)(iF, { guild: i });
                case t3.n.CHANNELS_AND_ROLES:
                    return (0, r.jsx)(
                        iD,
                        { guild: i, selected: s === eu.VV.CHANNEL_BROWSER || s === eu.VV.CUSTOMIZE_COMMUNITY },
                        t3.n.CHANNELS_AND_ROLES,
                    );
                case t3.n.GUILD_DIRECTORY:
                    return (0, r.jsx)(
                        ih,
                        { guild: i, selectedChannelId: s, disableManageChannels: h },
                        t3.n.GUILD_DIRECTORY,
                    );
                case t3.n.GUILD_MOD_DASH_MEMBER_SAFETY:
                    return (0, r.jsx)(
                        ey,
                        { guild: i, selected: s === eu.VV.MEMBER_SAFETY },
                        t3.n.GUILD_MOD_DASH_MEMBER_SAFETY,
                    );
                case t3.n.GUILD_BOOSTS:
                    return (0, r.jsx)(te, { guildId: i.id, selected: s === eu.VV.GUILD_BOOSTS }, t3.n.GUILD_BOOSTS);
                case t3.n.GAME_SERVERS:
                    return (0, r.jsx)(eN, { guildId: i.id, selected: s === eu.VV.GAME_SERVERS }, t3.n.GAME_SERVERS);
                case t3.n.GAME_SERVERS_EMPTY:
                    return (0, r.jsx)(
                        ep,
                        { guildId: i.id, selected: s === eu.VV.GAME_SERVERS },
                        t3.n.GAME_SERVERS_EMPTY,
                    );
                case t3.n.GUILD_OFFICIAL_MESSAGES:
                    return (0, r.jsx)(
                        iz,
                        { guild: i, selected: s === eu.VV.GUILD_OFFICIAL_MESSAGES },
                        t3.n.GUILD_OFFICIAL_MESSAGES,
                    );
                default:
                    return null;
            }
        }
        if (c.isPlaceholderRow(t, n)) return null;
        let f = c.getChannelFromSectionRow(t, n);
        if (null == f) return null;
        let { category: p, channel: C } = f,
            x = p instanceof tL.xu,
            E = C.record,
            N = `${t}${C.id}`;
        switch (E.type) {
            case H.rbe.GUILD_ANNOUNCEMENT:
            case H.rbe.GUILD_TEXT:
            case H.rbe.GUILD_FORUM:
            case H.rbe.GUILD_MEDIA:
            case H.rbe.DM:
            case H.rbe.GROUP_DM:
            case H.rbe.GUILD_APP:
                return (0, r.jsxs)(
                    a.Fragment,
                    {
                        children: [
                            (0, r.jsx)(s$, {
                                channel: E,
                                guild: i,
                                position: C.position,
                                selected: s === C.id,
                                muted: C.isMuted,
                                subtitle: C.subtitle,
                                disableManageChannels: h,
                                canBeNewChannel: g && t === c.recentsSectionNumber,
                                isFavoriteCategory: x,
                                isSuggestedSection: t === c.recentsSectionNumber,
                            }),
                            C.threadCount > 0
                                ? (0, r.jsx)(lE, {
                                      withGuildIcon: A,
                                      channel: E,
                                      sortedThreadIds: C.threadIds,
                                      selectedChannel: null != l && (l.id === C.id || l.parent_id === E.id) ? l : null,
                                      selectedVoiceChannelId: o?.parent_id === E.id ? d : null,
                                  })
                                : null,
                        ],
                    },
                    N,
                );
            case H.rbe.GUILD_STAGE_VOICE:
                return (0, r.jsx)(
                    st,
                    {
                        channel: E,
                        guild: i,
                        position: C.position,
                        selected: s === C.id,
                        connected: d === C.id,
                        collapsed: C.isCollapsed || p.isCollapsed,
                        voiceStates: u[C.id] ?? [],
                        speakerVoiceStates: m[C.id] ?? [],
                        disableManageChannels: h,
                        isFavoriteCategory: x,
                        isSuggestedSection: t === c.recentsSectionNumber,
                    },
                    N,
                );
            case H.rbe.GUILD_VOICE:
                return (0, r.jsx)(
                    rX,
                    {
                        channel: E,
                        guild: i,
                        position: C.position,
                        selected: s === C.id,
                        connected: d === C.id,
                        collapsed: C.isCollapsed || p.isCollapsed,
                        voiceStates: u[C.id],
                        subtitle: C.subtitle,
                        disableManageChannels: h,
                        showTutorial: C.isFirstVoiceChannel,
                        isFavoriteCategory: x,
                        withGuildIcon: A,
                        isSuggestedSection: t === c.recentsSectionNumber,
                    },
                    N,
                );
            case H.rbe.GUILD_STORE:
                return (0, r.jsx)(sl, { channel: E, guild: i, position: C.position, selected: s === C.id }, N);
            case H.rbe.GUILD_CATEGORY:
                if (t !== c.voiceChannelsSectionNumber) return null;
                return (0, r.jsx)(nA, { channel: E }, `readonly-${E.id}`);
            case H.rbe.PUBLIC_THREAD:
            case H.rbe.PRIVATE_THREAD:
            case H.rbe.ANNOUNCEMENT_THREAD:
                return (0, r.jsx)(
                    s$,
                    {
                        channel: E,
                        guild: i,
                        position: C.position,
                        selected: s === C.id,
                        muted: C.isMuted,
                        subtitle: C.subtitle,
                        disableManageChannels: h,
                        canBeNewChannel: !1,
                        isFavoriteCategory: !1,
                        forceTopLevelThread: !0,
                        renderTrailingAccessory: this.props.renderThreadAccessory,
                    },
                    N,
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
                  nG,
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
                      let { hasDivider: i, canHaveVoiceSummary: l } = nj(t, n, e);
                      return `section-footer-${e}${i ? "-divider" : ""}${l ? "-voice-summary" : ""}`;
                  })(t, n, o),
              );
    };
    renderTopUnread() {
        let { topMention: e, bottomUnread: t, bottomMention: n, isUnreadVisible: i } = this.state,
            { guildId: l, guildChannels: s, guildChannelsVersion: a } = this.props;
        return (0, r.jsx)("div", {
            className: nx.Eo,
            children: (0, r.jsx)(rA, {
                ref: this.unreadTopRef,
                textUnread: eg.intl.string(eg.t.FCRiT3),
                textMention: eg.intl.string(eg.t["8zH0LJ"]),
                hide: null == e && (i || null != t || null != n),
                className: nx.Vq,
                barClassName: nx.bu,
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
        return (0, r.jsx)(rA, {
            reverse: !0,
            ref: this.unreadBottomRef,
            textUnread: eg.intl.string(eg.t.FCRiT3),
            textMention: eg.intl.string(eg.t["8zH0LJ"]),
            hide: null == i && l,
            className: nx.di,
            barClassName: nx.bu,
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
                    f.OZ,
                    {
                        ref: this.setListRef,
                        className: nx.XG,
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
                        innerAriaLabel: eg.intl.string(eg.t.OGiMXJ),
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
        if (!tG.A.shouldShow("voice-conversations")) return;
        let { guildChannels: e } = this.props,
            t = e.getFirstVoiceChannel();
        if (null == t) return void tv.X8("voice-conversations");
        let n = this._list;
        if (null != n)
            for (let { section: e, row: i } of this.getSectionRowsFromChannel(t.id))
                n.isItemVisible(e, i) || tv.X8("voice-conversations");
    };
    render() {
        let { guildChannels: e, guildChannelsVersion: t, showNewUnreadsBar: n } = this.props;
        return (0, r.jsx)(et.V0, {
            children: (i) =>
                (0, r.jsx)(p.F, {
                    component: (0, r.jsx)(C.A, {
                        children: (0, r.jsx)(p.H, { id: i, children: eg.intl.string(eg.t.OGiMXJ) }),
                    }),
                    children: n
                        ? (0, r.jsxs)(a.Fragment, {
                              children: [
                                  (0, r.jsx)("div", {
                                      className: nx.Eo,
                                      children: (0, r.jsx)(rd, {
                                          position: "top",
                                          guildChannels: e,
                                          guildChannelsVersion: t,
                                          jumpToVoiceChannels: this.jumpToVoiceChannels,
                                          jumpToChannel: this.jumpToChannel,
                                      }),
                                  }),
                                  this.renderList(),
                                  (0, r.jsx)(rd, {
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
let rJ = (e) => {
    let { guildId: t, selectedChannelId: n, selectedVoiceChannelId: i } = e,
        l = (0, h.bG)([W.Ay], () => W.Ay.keyboardModeEnabled),
        { analyticsLocations: s } = (0, K.Ay)(z.A.GUILD_CHANNEL_LIST),
        o = (0, h.bG)([U.A], () => U.A.getChannel(n)),
        d = (0, h.bG)([U.A], () => U.A.getChannel(i)),
        m = (0, h.bG)([w.A], () => w.A.getGuildId()),
        g = (0, eX.jN)(t),
        A = a.useRef(null),
        f = a.useCallback((e, t) => {
            let n = A.current;
            null != n &&
                (H.Ut1.test(t) || (0, eu.jq)(t)
                    ? n.scrollToChannel(t, !1, 16, () => {
                          requestAnimationFrame(() => document.querySelector(e)?.focus());
                      })
                    : document.querySelector(e)?.focus());
        }, []),
        p = a.useCallback(
            () =>
                new Promise((e) => {
                    let t = A.current;
                    if (null == t) return e();
                    t.scrollTo(0, () => requestAnimationFrame(() => e()));
                }),
            [],
        ),
        C = a.useCallback(
            () =>
                new Promise((e) => {
                    let t = A.current;
                    if (null == t) return e();
                    t.scrollTo(Number.MAX_SAFE_INTEGER, () => requestAnimationFrame(() => e()));
                }),
            [],
        ),
        x = (0, u.Ay)({
            id: "channels",
            defaultFocused: n ?? void 0,
            isEnabled: l,
            setFocus: f,
            scrollToStart: p,
            scrollToEnd: C,
        }),
        E = x.setFocus;
    a.useEffect(() => {
        null != n && E(n);
    }, [n, E]);
    let I = (function (e) {
        let [t] = (0, h.bG)(
            [t_.A, U.A, tx.A],
            () => {
                let t;
                return [
                    (t = (0, M.ai)(e)
                        ? tS.default
                              .keys(tx.A.getFavoriteChannels())
                              .map((e) => U.A.getChannel(e))
                              .filter(tN.Vq)
                              .filter((e) => e.isGuildStageVoice())
                        : t_.A.getChannels(e)).reduce((e, t) => {
                        let n = t_.A.getMutableParticipants(t.id, tb.ip.SPEAKER);
                        return ((e[t.id] = n.filter((e) => e.type === tb.wY.VOICE).map(tj)), e);
                    }, {}),
                    t.reduce((e, t) => {
                        let { id: n } = t;
                        return e + t_.A.getParticipantsVersion(n);
                    }, 0),
                ];
            },
            [e],
            tI.D,
        );
        return t;
    })(t);
    return (0, r.jsx)(K.f5, {
        value: s,
        children: (0, r.jsx)(N.A, {
            section: H.JJy.GUILD_CHANNEL_LIST,
            children: (0, r.jsxs)(c.hD, {
                navigator: x,
                children: [
                    (0, r.jsx)(ty.q, { containerRef: x.containerProps.ref, itemType: k }),
                    (0, r.jsx)(rZ, {
                        ...e,
                        listNavigator: x,
                        ref: A,
                        selectedChannel: o,
                        selectedVoiceChannel: d,
                        stageChannelSpeakerVoiceStates: I,
                        selectedGuildId: m,
                        optInEnabled: g,
                    }),
                ],
            }),
        }),
    });
};
function rQ(e) {
    var t, n;
    let i,
        l,
        s,
        o,
        d,
        c,
        u,
        m = (function (e) {
            var t;
            let n,
                i,
                l,
                s =
                    ((t = e.id),
                    (n = (0, tJ.A)(t)),
                    (i = (0, tQ.Ay)(t)),
                    !(0, h.bG)(
                        [O.A],
                        () => {
                            if (null == t) return !1;
                            let e = O.A.getGuild(t);
                            return e?.features.has(H.GuildFeatures.HUB) ?? !1;
                        },
                        [t],
                    ) &&
                        (n || i.length > 0)),
                r = (0, tW.W)(e.id),
                a = (0, tZ.vz)(e.id),
                o = (0, tk.r)(e),
                d = (0, t1.jz)(e),
                c = (0, t$.d)(e.id),
                u = (0, tO.bG)([tY.h], () => tY.h.getNewMemberActions(e.id), [e.id]),
                m =
                    ((l = (0, h.bG)(
                        [q.Ay],
                        () => q.Ay.getRailProjects().some((t) => (0, J.fL)(t) === e.id && (0, tw.O8)(t)),
                        [e.id],
                    )),
                    (0, h.bG)([P.A, tP.Bt], () => (l ? (0, tV.N)(e, tH) : (0, tV.sM)(e, tH)), [e, l])),
                g = (0, tq.A)(e.id),
                A = (0, tX.jY)(e.id),
                f = (0, tz.fw)(e.id),
                p = (0, eO.Uq)(e.id, "useGuildActionRows"),
                C = !0 === (0, tK.A)(e),
                x = (0, eX.jN)(e.id),
                E = [],
                N = e.features.has(H.GuildFeatures.HUB),
                I = e.features.has(H.GuildFeatures.COMMUNITY),
                S = e.features.has(H.GuildFeatures.ENABLED_MODERATION_EXPERIENCE_FOR_NON_COMMUNITY),
                _ = (0, tu.A)(e.id),
                b = tm(e),
                j = (0, t0.bW)(e.id, "useGuildActionRows"),
                v = (0, tB.C$)(e.id, "useGuildActionRows"),
                G = e.features.has(H.GuildFeatures.GAME_SERVERS),
                y = (0, tF.N)("useGuildActionRows"),
                [R] = (0, eo.kn)(v && y && !G ? [en.M.EMPTY_GAME_SERVER_TAB] : [], { bypassAutoDismiss: !0 });
            return (
                N && E.push(t3.n.GUILD_HUB_HEADER_OPTIONS),
                !A && c && g && null != u && u.length > 0
                    ? E.push(t3.n.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR)
                    : e.premiumProgressBarEnabled && b > 0 && E.push(t3.n.GUILD_PREMIUM_PROGRESS_BAR),
                !N && c && E.push(t3.n.GUILD_HOME),
                p && E.push(t3.n.GUILD_SPACE),
                s && E.push(t3.n.GUILD_SCHEDULED_EVENTS),
                !N && I && (C || x) && E.push(t3.n.CHANNELS_AND_ROLES),
                a && E.push(t3.n.GUILD_ROLE_SUBSCRIPTIONS),
                o && E.push(t3.n.GUILD_SHOP),
                d && E.push(t3.n.GUILD_GAME_SHOP),
                ((f && (I || S)) || (r && e.features.has(H.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL))) &&
                    E.push(t3.n.GUILD_MOD_DASH_MEMBER_SAFETY),
                _ && E.push(t3.n.GUILD_BOOSTS),
                j && E.push(t3.n.GUILD_OFFICIAL_MESSAGES),
                v && (G ? E.push(t3.n.GAME_SERVERS) : null != R && E.push(t3.n.GAME_SERVERS_EMPTY)),
                m && E.push(t3.n.GUILD_CONJURE),
                E
            );
        })(e.guild),
        g = (0, h.cf)([tU.A], () => tU.A.getGuild(e.guildId, { guildActionRows: m })),
        A =
            ((t = e.guildId),
            (n = m.includes(t3.n.GUILD_CONJURE)),
            (i = (0, $.Xj)((0, Y.zy)().pathname)),
            (l = (0, X.U)(() => (n ? (0, J.cR)(t) : ee), [n, t])),
            (s = (0, h.yK)([q.Ay], () => l.filter((e) => q.Ay.isRailProject(e)), [l])),
            (o = (0, Z.A)(s, i)),
            (d = (0, h.yK)(Q.F4, () => l.filter((e) => (0, Q.gM)(e.id)).map((e) => e.id), [l])),
            (u = (function (e) {
                let [t, n] = a.useState(Date.now),
                    i = e.reduce((e, n) => (null != n && n > t && n < e ? n : e), 1 / 0);
                return (
                    a.useEffect(() => {
                        if (1 / 0 === i) return;
                        let e = setTimeout(() => n(Date.now()), i - Date.now());
                        return () => clearTimeout(e);
                    }, [i]),
                    t
                );
            })((c = (0, h.yK)(Q.F4, () => l.map((e) => (0, Q._V)(e.id)), [l])))),
            a.useMemo(() => {
                let e = new Set(o),
                    t = new Set(d);
                return l.filter((n, l) => {
                    if (n.id === i) return !0;
                    let s = c[l];
                    return (null != s && s > u) || (e.has(n) && !t.has(n.id));
                });
            }, [l, o, d, c, u, i])),
        { density: f } = (0, x.wR)();
    return (0, r.jsx)(rJ, { ...e, ...g, conjureProjects: A, density: f });
}
