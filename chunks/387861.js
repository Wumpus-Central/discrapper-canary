(n.d(t, { A: () => n9 }), n(321073));
var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(284009),
    d = n.n(o),
    u = n(404598),
    c = n(172218),
    _ = n(350835),
    E = n(855986),
    f = n(554146),
    A = n(116833),
    h = n(43105),
    I = n(939249),
    p = n(403581),
    m = n(73153),
    g = n(298990),
    T = n(367513),
    S = n(951001),
    N = n(492684),
    C = n(707606),
    O = n(475743),
    R = n(573648),
    y = n(991898),
    L = n(933958),
    b = n(260643),
    D = n(24898),
    v = n(379848),
    P = n(832248),
    M = n(201805),
    U = n(253932),
    w = n(843010),
    G = n(894768),
    x = n(129230),
    k = n(43990),
    F = n(652215),
    B = n(834730),
    V = n(935154),
    H = n(143129),
    j = n(315710),
    W = n(404778),
    Y = n(331322),
    K = n(534514),
    $ = n(954040),
    z = n(143133),
    X = n(827827),
    q = n(481045),
    Q = n(348642),
    J = n(146587),
    Z = n(664490),
    ee = n(293686);
function et(e) {
    let { closePopout: t } = e;
    return (0, r.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: ee.K2,
        children: (0, r.jsx)(k.$, {
            variant: "primary",
            size: "sm",
            text: J.intl.string(Q.default.Poezn1),
            onClick: () => {
                (t(), (0, X.A)({ nextStatus: F.clD.ONLINE }));
            },
            fullWidth: !0,
        }),
    });
}
function en(e) {
    let { showCurrentGame: t, shouldShowStatus: n = !1 } = e,
        i = (0, E.bG)([G.A], () => G.A.getStatus());
    return (0, r.jsxs)("div", {
        className: ee.E3,
        children: [
            (0, r.jsxs)("div", {
                className: ee.fu,
                children: [
                    (0, r.jsx)(B.E, {
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: J.intl.string((0, z.dU)(Q.default.WhdCGP, Z.default["UnjCH+"])),
                    }),
                    n &&
                        (0, r.jsxs)("div", {
                            className: ee.$v,
                            children: [
                                (0, r.jsx)(V.nW, { status: F.clD.ONLINE, size: 8 }),
                                (0, r.jsx)(B.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    children:
                                        i === F.clD.INVISIBLE
                                            ? J.intl.string(Q.default.a3AofS)
                                            : J.intl.string(J.t.WbGtnH),
                                }),
                            ],
                        }),
                ],
            }),
            (0, r.jsx)(H.d, {
                onChange: (e) => {
                    (U.tz.updateSetting(e), n && (0, X.A)({ nextStatus: e ? F.clD.ONLINE : F.clD.INVISIBLE }));
                },
                checked: t,
            }),
        ],
    });
}
function ei(e) {
    let { children: t } = e,
        n = (0, a.useRef)(null);
    return (
        (0, j.tj)(n),
        (0, r.jsx)("div", { className: ee.iE, ref: n, children: (0, r.jsx)("div", { className: ee.Qs, children: t }) })
    );
}
function er(e) {
    let { closePopout: t } = e,
        n = U.tz.useSetting();
    return (0, r.jsxs)(ei, {
        children: [
            (0, r.jsx)(en, { showCurrentGame: n }),
            (0, r.jsx)(B.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: J.intl.string(Q.default["7cfFob"]),
            }),
            (0, r.jsx)(W.c, { className: ee.yF }),
            (0, r.jsx)(q.qA, { onClosePopout: t }),
        ],
    });
}
function ea(e) {
    let { closePopout: t } = e;
    return (0, r.jsxs)(ei, {
        children: [
            (0, r.jsxs)(Y.B, {
                align: "start",
                gap: 0,
                style: { marginBottom: 8 },
                children: [
                    (0, r.jsx)(K.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        className: ee._M,
                        children: J.intl.string(Q.default["5YsmGI"]),
                    }),
                    (0, r.jsxs)("div", {
                        className: ee.$v,
                        children: [
                            (0, r.jsx)(V.nW, { status: F.clD.ONLINE, size: 8 }),
                            (0, r.jsx)(B.E, {
                                variant: "body-xs/normal",
                                color: "text-subtle",
                                children: J.intl.string(Q.default.U8MFdR),
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)(B.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: J.intl.string(Q.default.Yl0mh4),
            }),
            (0, r.jsx)(et, { closePopout: t }),
        ],
    });
}
function es(e) {
    let { closePopout: t } = e,
        n = U.tz.useSetting();
    return (0, r.jsxs)(ei, {
        children: [
            (0, r.jsx)(en, { showCurrentGame: n, shouldShowStatus: !0 }),
            (0, r.jsx)(B.E, {
                variant: "body-sm/normal",
                color: "text-subtle",
                children: J.intl.string(Q.default["7cfFob"]),
            }),
            (0, r.jsx)(W.c, { className: ee.yF }),
            (0, r.jsx)(q.qA, { onClosePopout: t }),
        ],
    });
}
var el =
    (((i = {})[(i.ActivityNux = 0)] = "ActivityNux"),
    (i[(i.StatusNux = 1)] = "StatusNux"),
    (i[(i.ActivityAndStatusNux = 2)] = "ActivityAndStatusNux"),
    (i[(i.Activity = 3)] = "Activity"),
    (i[(i.Status = 4)] = "Status"),
    (i[(i.ActivityAndStatus = 5)] = "ActivityAndStatus"),
    i);
function eo(e) {
    let { showPopout: t, popoutState: n, handleClose: i, popoutTargetRef: s, children: l } = e,
        [o, d] = (0, a.useState)(n),
        u = (0, a.useRef)(null),
        c = (function (e) {
            if (null === e) return null;
            switch (e) {
                case 0:
                    return {
                        type: "popover",
                        title: J.intl.string(Q.default.vxVbGP),
                        body: [J.intl.string(Q.default["7cfFob"])],
                        action: {
                            text: J.intl.string(Q.default.k4tCg2),
                            onClick: () => {
                                U.tz.updateSetting(!0);
                            },
                        },
                        textLink: { text: J.intl.string(J.t["ZrN+DT"]), onClick: q.L7 },
                    };
                case 1:
                    return {
                        type: "popover",
                        title: J.intl.string(Q.default.qKDqet),
                        body: [J.intl.string(Q.default.Yl0mh4)],
                        action: {
                            text: J.intl.string(Q.default.Poezn1),
                            onClick: () => {
                                (0, X.A)({ nextStatus: F.clD.ONLINE });
                            },
                        },
                    };
                case 2:
                    return {
                        type: "popover",
                        title: J.intl.string(Q.default["6cA8HZ"]),
                        body: [J.intl.string(Q.default["7cfFob"])],
                        action: {
                            text: J.intl.string(Q.default.k4tCg2),
                            onClick: () => {
                                (U.tz.updateSetting(!0), (0, X.A)({ nextStatus: F.clD.ONLINE }));
                            },
                        },
                        textLink: { text: J.intl.string(J.t["ZrN+DT"]), onClick: q.L7 },
                    };
                case 3:
                    return { type: "popout", children: er };
                case 4:
                    return { type: "popout", children: ea };
                case 5:
                    return { type: "popout", children: es };
                default:
                    return null;
            }
        })(o),
        _ = (0, a.useRef)(t);
    if (
        ((0, a.useEffect)(() => {
            (t && !_.current && d(n), t !== _.current && (_.current = t));
        }, [n, t]),
        null == c || !t)
    )
        return l;
    if ("popover" === c.type) {
        let { action: e, title: t, body: n, textLink: a } = c;
        return (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(h.A, {
                    targetElementRef: s,
                    shouldShow: !0,
                    position: "top",
                    align: "center",
                    onRequestClose: i,
                    title: t,
                    body: n,
                    textLink: a,
                    gradientColor: "purple",
                    graphic: {
                        type: "image",
                        src: "https://cdn.discordapp.com/assets/content/355f009edf130bbd113eb59339cf96fbf3ec337388a7da2dd296fb3b6e7b4b7c.png",
                    },
                    actions: [
                        {
                            ...e,
                            onClick: (t) => {
                                (e.onClick?.(t), i());
                            },
                        },
                    ],
                }),
                l,
            ],
        });
    }
    let { children: E } = c;
    return (0, r.jsx)($.Y, {
        targetElementRef: u,
        shouldShow: !0,
        spacing: 10,
        position: "top",
        align: "left",
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, r.jsx)(E, { closePopout: t });
        },
        onRequestClose: i,
        children: () => (0, r.jsx)(I.D, { innerRef: u, onClick: i, children: l }),
    });
}
var ed = n(49999);
function eu(e) {
    let {
            children: t,
            isForceShowSharingPopout: n,
            setIsForceShowSharingPopout: i,
            popoutTargetRef: s,
            hidePopout: l = !1,
        } = e,
        o = (function (e) {
            let { isForceShowSharingPopout: t } = e,
                { isQuestBarEmpty: n, hasLoadedQuestBar: i } = (0, M.c9)(),
                r = U.tz.useSetting(),
                a = (0, w.G)(),
                s = (0, E.bG)([G.A], () => G.A.getStatus()),
                { isOpen: l } = (0, P.A)();
            if (((n && i) || t) && !a && !l && !__OVERLAY__) {
                if (!r && s === F.clD.INVISIBLE) return t ? el.ActivityAndStatus : el.ActivityAndStatusNux;
                if (!r) return t ? el.Activity : el.ActivityNux;
                if (s === F.clD.INVISIBLE) return t ? el.Status : el.StatusNux;
            }
            return null;
        })({ isForceShowSharingPopout: n });
    (0, a.useEffect)(() => {
        n && x.default.track(F.HAw.OPEN_POPOUT, { type: "SharingPrivacyPopout" });
    }, [n]);
    let d = n || l ? [] : [f.M.SHARE_ACTIVITY_COACHMARK_V2];
    return (0, r.jsx)(v.Ay, {
        contentTypes: d,
        children: (e) => {
            let { visibleContent: a, markAsDismissed: l } = e,
                d = a === f.M.SHARE_ACTIVITY_COACHMARK_V2 || n;
            return (0, r.jsx)(eo, {
                showPopout: d,
                popoutState: o,
                handleClose: function () {
                    (l(ed.i.USER_DISMISS), i(!1));
                },
                popoutTargetRef: s,
                children: t,
            });
        },
    });
}
var ec = n(688810),
    e_ = n(139286),
    eE = n(772680),
    ef = n(660298),
    eA = n(627363),
    eh = n(587895),
    eI = n(429913),
    ep = n(568598),
    em = n(384059),
    eg = n(47167),
    eT = n(566870),
    eS = n(291454),
    eN = n(260498),
    eC = n(522265),
    eO = n(104299),
    eR = n(404374),
    ey = n(263775),
    eL = n(197184),
    eb = n(747180),
    eD = n(945810),
    ev = n(625180),
    eP = n(91242),
    eM = n(778858);
function eU(e) {
    let { targetElementRef: t, gameId: n, gameName: i, gameCommunityGuildId: s, markAsDismissed: l } = e,
        { analyticsLocations: o } = (0, ec.Ay)();
    return (
        a.useEffect(() => {
            x.default.track(F.HAw.GAME_COMMUNITY_UPSELL_VIEWED, { location_stack: o, application_id: n, guild_id: s });
        }, [n, s, o]),
        (0, r.jsx)(h.A, {
            targetElementRef: t,
            position: "top",
            onRequestClose: () => {
                (x.default.track(F.HAw.GAME_COMMUNITY_UPSELL_DISMISSED, {
                    location_stack: o,
                    application_id: n,
                    guild_id: s,
                }),
                    l(ed.i.USER_DISMISS));
            },
            title: J.intl.formatToPlainString(J.t.ry9SJw, { gameName: i }),
            body: J.intl.string(J.t.YPpOov),
            actions: [
                {
                    text: J.intl.string(J.t.RVfNGU),
                    onClick: () => {
                        (x.default.track(F.HAw.GAME_COMMUNITY_UPSELL_ACCEPTED, {
                            location_stack: o,
                            application_id: n,
                            guild_id: s,
                        }),
                            l(ed.i.TAKE_ACTION),
                            eM.A.joinGuild(s, { source: F.Q4z.ACTIVITY_PANEL_GAME_COMMUNITY_UPSELL }));
                    },
                },
            ],
        })
    );
}
let ew = (0, eD.mj)({
    name: "2026-02-join-game-community-cta",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var eG = n(787763),
    ex = n(927813);
let ek = eG.Ay.getRunningGames(),
    eF = [];
class eB extends E.Ay.Store {
    initialize() {
        this.syncWith([eG.Ay], () =>
            (function () {
                let e = eG.Ay.getRunningGames();
                if (ek === e) return !1;
                let t = ek.filter(
                    (t) =>
                        null ==
                        e.find(
                            (e) =>
                                (null != t.id && t.id === e.id) ||
                                (null != t.sku && t.sku === e.sku) ||
                                (null != t.name && t.name === e.name),
                        ),
                );
                if (((ek = e), 0 === t.length)) return !1;
                eF = [...eF, ...t.map((e) => ({ ...e, endedAt: Date.now() }))].slice(-5);
            })(),
        );
    }
    getPreviousRunningGames() {
        return eF;
    }
    getLastPreviouslyRunningGame() {
        return eF[eF.length - 1] ?? null;
    }
}
let eV = new eB(m.h, {}),
    eH = 5 * ex.A.Millis.MINUTE;
var ej = n(769015),
    eW = n(334074),
    eY = n(454908),
    eK = n(279250),
    e$ = n(880144),
    ez = n(277680),
    eX = n(118277),
    eq = n(905552),
    eQ = n(95035),
    eJ = n(293432),
    eZ = n(507756),
    e0 = n(929921),
    e1 = n(616356),
    e2 = n(650338),
    e3 = n(753070),
    e6 = n(900795);
function e4(e) {
    let { className: t, color: n, ...i } = e;
    return (0, r.jsx)(B.E, { className: l()({ [e6.Q]: null == n }, t), color: n, ...i });
}
var e5 = n(976860),
    e8 = n(995802),
    e7 = n(95701),
    e9 = n(46653),
    te = n(734057),
    tt = n(184989),
    tn = n(71393),
    ti = n(576705),
    tr = n(290863),
    ta = n(994500),
    ts = n(309010),
    tl = n(287809),
    to = n(157257),
    td = n(975571),
    tu = n(723702);
let tc = (0, eD.mj)({
    name: "2026-11-cross-platform-game-bar",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var t_ = n(994314),
    tE = n(485599),
    tf = n(141628),
    tA = n(192308),
    th = n(687966),
    tI = n(959988),
    tp = n(183623),
    tm = n(241541),
    tg = n(70688),
    tT = n(34188),
    tS = n(942857),
    tN = n(646865),
    tC = n(988534),
    tO = n(55730),
    tR = n(521588),
    ty = n(164636),
    tL = n(650684),
    tb = n(176781),
    tD = n(442433),
    tv = n(42473),
    tP = n(419490),
    tM = n(572164),
    tU = n(415132),
    tw = n(464132),
    tG = n(414405);
function tx(e) {
    (0, tD.L3)(e, async () => {
        let { default: e } = await Promise.all([n.e(666601), n.e(344751)]).then(n.bind(n, 575538));
        return (t) => (0, r.jsx)(e, { ...t });
    });
}
let tk = function (e) {
    let { isActivity: t = !1 } = e,
        { parentAnalyticsLocation: n } = (0, ec.Ay)(),
        i = (0, tM.E)(),
        a = (0, ty.bG)([tP.Ay], () => tP.Ay.getIsAtMaxSaveClipOperations()),
        { tooltip: s, clipsSourceAttached: l } = (0, tG.A)({ isActivity: t }),
        o = "auto" === (0, tw.U)().value;
    return i
        ? (0, r.jsx)(tv.A, {
              disabled: a || !l,
              tooltipText: s,
              onClick: () => {
                  ((0, tU.l0)(), (0, em.XJ)(n, em.OP.CLIP));
              },
              onContextMenu: tx,
              icon: o ? tL.ClipsAutoIcon : tb.ClipsIcon,
          })
        : null;
};
var tF = n(457827),
    tB = n(907878),
    tV = n(196736);
let tH = (0, eD.mj)({
        name: "2026-08-gsh-subs-activity-bar",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    tj = new Set([
        "363409643973771264",
        "1158877933042143272",
        "1199745463918788740",
        "358422126602223616",
        "1458530944955973852",
        "1402418491272986635",
        "1272751502439612486",
        "1197827812623650866",
        "1361763069696675961",
        "1402418594532298837",
        "1402418344912752671",
        "1129504121708355634",
        "1124358970618953818",
        "1441987315235946546",
    ]);
var tW = n(475669),
    tY = n(428012);
function tK(e) {
    let { title: t, body: n, ctaText: i, runningGameId: a, targetElementRef: s, onClick: l, onClose: o } = e,
        d = (0, E.bG)([tW.A], () => null != a && tW.A.getGlobalCatalogGame(a)?.can_market === !0, [a]);
    return (0, r.jsx)(h.A, {
        size: "lg",
        title: t,
        body: n,
        graphic:
            d && null != a
                ? {
                      type: "dynamic",
                      component: A.DynamicGraphicComponent.GAME_SERVER_GAME_INSTRUCTIONS_ASSET,
                      props: { gameId: a },
                      aspectRatio: "6/4",
                  }
                : {
                      type: "image",
                      src: "https://cdn.discordapp.com/assets/content/47818dabb6190907067e87a277b99232792f2ab28f935531925c491007d40ee0.svg",
                      aspectRatio: "6/4",
                  },
        actions: [{ text: i, variant: "primary", onClick: l }],
        targetElementRef: s,
        shouldShow: !0,
        position: "top",
        onRequestClose: o,
    });
}
function t$(e) {
    let { gameName: t, ...n } = e;
    return (0, r.jsx)(tK, {
        title: J.intl.formatToPlainString(tY.default.k9KZ2L, { gameName: t }),
        body: J.intl.string(tY.default.gOrBCw),
        ctaText: J.intl.string(tY.default.sElzfG),
        ...n,
    });
}
var tz = n(338771),
    tX = n(775456),
    tq = n(130444),
    tQ = n(208603),
    tJ = n(453774),
    tZ = n(44724),
    t0 = n(153488),
    t1 = n(942370),
    t2 = n(758836),
    t3 = n(165610),
    t6 = n(565886),
    t4 = n(79958);
function t5(e, t, n) {
    return (
        null != e &&
        (null != n
            ? n.applicationId === e.id
            : null != t &&
              (t.application_id === e.id || e.linkedGames?.some((e) => e.id === t.application_id)) &&
              t.type === _.$.PLAYING &&
              (0, tO.A)(t, F.jUm.JOIN))
    );
}
let t8 = a.memo(function (e) {
    var t;
    let {
            stream: i,
            canGoLive: s,
            canGoLiveActivity: l = !1,
            isStreaming: o,
            channel: u,
            canStream: c,
            runningGame: _,
            embeddedActivity: f,
            frame: A,
            activity: I,
            application: p,
            analyticsContext: m,
            inviteButtonRef: T,
            accountLinkButtonRef: S,
            startAuthorization: N,
            canStartAuthorization: C,
            hasAlreadyLinked: O,
            connectionApp: R,
        } = e,
        { parentAnalyticsLocation: y, analyticsLocations: L } = (0, ec.Ay)(),
        D = (0, tJ.A)(p?.id),
        v = t5(p, I, f),
        P = (0, tV.H)({ location: "activity-panel" }),
        M = (0, E.bG)([ts.Ay], () => null != ts.Ay.getVoiceChannelId()),
        U = (0, E.bG)([t0.A], () => t0.A.hasConsented(F.YAq.PERSONALIZATION)),
        w = P && U && null != (t = _?.id) && tj.has(t),
        G = a.useCallback(() => {
            (d()(null != I, "Received null activity"),
                x.default.track(F.HAw.ACTIVITY_PANEL_BUTTON_CLICKED, {
                    action_type: "invite_to_game",
                    game_id: _?.id ?? null,
                    application_id: I.application_id,
                }),
                (0, em.XJ)(y, em.OP.INVITE),
                x.default.track(F.HAw.OPEN_MODAL, {
                    type: "Send Join Invite",
                    application_id: I.application_id,
                    location: m.location,
                }),
                (0, g.qf)(I, !1));
        }, [I, m, y, _]),
        k = a.useCallback(
            (e, t) => () => {
                ((0, em.XJ)(y, em.OP.LEAVE_ACTIVITY), (0, tC.d)({ location: t, applicationId: e, showFeedback: !0 }));
            },
            [y],
        ),
        B = a.useCallback(
            (e) => () => {
                ((0, em.XJ)(y, em.OP.LEAVE_ACTIVITY), (0, tF.r)(e));
            },
            [y],
        ),
        V = a.useCallback(() => {
            (0, tz.A)(i);
        }, [i]),
        H = a.useCallback(() => {
            (0, tA.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(249169),
                    n.e(473782),
                    n.e(78326),
                    n.e(498552),
                    n.e(944801),
                    n.e(236946),
                    n.e(338601),
                    n.e(124916),
                    n.e(944727),
                    n.e(165879),
                    n.e(278174),
                    n.e(867930),
                ]).then(n.bind(n, 235233));
                return (t) =>
                    (0, r.jsx)(e, {
                        ...t,
                        sourcePID: (0, tu.uF)() ? _?.pid : void 0,
                        selectSource: null != ts.Ay.getVoiceChannelId(),
                        analyticsLocations: L,
                    });
            });
        }, [_, L]),
        j = null == _ && l && (null != f || null != A),
        W = a.useCallback(() => {
            let e = (0, b.YX)();
            null == e
                ? H()
                : (0, tA.mM)(async () => {
                      let { default: t } = await Promise.all([
                          n.e(249169),
                          n.e(473782),
                          n.e(78326),
                          n.e(498552),
                          n.e(944801),
                          n.e(236946),
                          n.e(338601),
                          n.e(124916),
                          n.e(944727),
                          n.e(165879),
                          n.e(278174),
                          n.e(867930),
                      ]).then(n.bind(n, 235233));
                      return (n) =>
                          (0, r.jsx)(t, {
                              ...n,
                              activitySource: e,
                              selectSource: null != ts.Ay.getVoiceChannelId(),
                              analyticsLocations: L,
                          });
                  });
        }, [H, L]),
        Y = (0, tQ.A)(o ? i : null),
        { enabled: K } = tX.A.useConfig({ guildId: u?.guild_id ?? "", location: "ActivityActions" }),
        $ = (0, t6.y)(o ? i : null),
        z = p?.name ?? _?.name ?? "",
        X = a.useCallback(() => {
            let e = _?.id;
            (0, tB.pK)({ gameApplicationId: e, buttonVariant: "shop" });
            let t = F.BVt.COLLECTIBLES_SHOP_WITH_TAB(t2.G2.GAME_SERVERS);
            (0, e5.pX)(null != e ? `${t}&${t2.tD}=${e}` : t);
        }, [_?.id]),
        q = a.useRef(null),
        [Q, Z] = a.useState(!1);
    (a.useEffect(
        () => () => {
            null != q.current && clearTimeout(q.current);
        },
        [],
    ),
        a.useEffect(() => {
            O && (Z(!1), null != q.current && (clearTimeout(q.current), (q.current = null)));
        }, [O]));
    let ee = null == D || null == p ? null : (0, r.jsx)(nt, { applicationId: D.id }),
        et = w
            ? (0, r.jsx)(ne, { gameName: z, runningGameId: _?.id, isGameServerHostingInShopEnabled: P, onClick: X })
            : null,
        en =
            !K || $
                ? null
                : (0, r.jsx)("div", {
                      className: t4.IF,
                      children: (0, r.jsx)(tv.A, {
                          tooltipText: Y?.label ?? tq.Q.NOTHING_STREAMING,
                          disabled: null == Y,
                          onClick: Y?.toggle ?? null,
                          icon: th.GameControllerIcon,
                          iconForeground: Y?.isActive === !0 ? t4.Q6 : null,
                      }),
                  }),
        ei = (function () {
            let e, t, n;
            if ((null == _ && null != f && !(0, tN.f)() && !j) || (!o && !s)) return null;
            let i = null;
            return (
                o
                    ? ((e = !1),
                      (t = () => {
                          (V(), (0, em.XJ)(y, em.OP.STREAM, !1));
                      }),
                      (n = tI.ScreenXIcon),
                      (i = J.intl.string(J.t.S5anIc)))
                    : c
                      ? M || (0, tu.uF)()
                          ? ((e = !1),
                            (t = () => {
                                (j ? W() : H(), (0, em.XJ)(y, em.OP.STREAM, !0));
                            }),
                            (n = tp.ScreenArrowIcon),
                            (i =
                                null != _
                                    ? J.intl.formatToPlainString(J.t.AB5gTy, { game: _.name })
                                    : j && null != p
                                      ? J.intl.formatToPlainString(J.t.AB5gTy, { game: p.name })
                                      : J.intl.string(J.t.FeUKeA)))
                          : ((e = !0), (t = null), (n = tp.ScreenArrowIcon), (i = J.intl.string(J.t["2JQX8q"])))
                      : ((e = !0),
                        (t = null),
                        (n = tp.ScreenArrowIcon),
                        null != u && (0, e7.gV)(u.type) && (i = J.intl.string(J.t.uQn9B8))),
                (0, r.jsx)("div", {
                    className: t4.IF,
                    children: (0, r.jsx)(tv.A, { tooltipText: i, disabled: e, onClick: t, icon: n }),
                })
            );
        })(),
        er =
            v && null == f
                ? (0, r.jsx)(tv.A, {
                      ref: T,
                      tooltipText: J.intl.string(J.t["hC/Zey"]),
                      onClick: G,
                      icon: tm.GroupPlusIcon,
                  })
                : null,
        ea =
            null == f
                ? null
                : (0, r.jsx)(tv.A, {
                      tooltipText: J.intl.string(J.t["R/FK4A"]),
                      onClick: k(f.applicationId, f.location),
                      icon: tg.DoorExitIcon,
                  }),
        es =
            null == A || A.intent !== t3.sV.MAIN
                ? null
                : (0, r.jsx)(tv.A, {
                      tooltipText: J.intl.string(J.t["R/FK4A"]),
                      onClick: B(A.id),
                      icon: tg.DoorExitIcon,
                  }),
        el =
            !C || O
                ? null
                : (0, r.jsx)(t7, {
                      runningGame: _,
                      startAuthorization: function () {
                          N({ analyticsLocations: L }) === t1._M.RPC &&
                              (Z(!0),
                              null != q.current && clearTimeout(q.current),
                              (q.current = setTimeout(() => {
                                  Z(!1);
                              }, 9e4)));
                      },
                      connectionApp: R,
                      ref: S,
                  }),
        eo =
            !C || O
                ? null
                : (0, r.jsx)(h.A, {
                      title: J.intl.string(J.t.ULvRFd),
                      body: J.intl.string(J.t["HJJDr+"]),
                      targetElementRef: S,
                      position: "top",
                      align: "center",
                      caretConfig: { align: "center" },
                      shouldShow: Q,
                      onRequestClose: () => {
                          (Z(!1), null != q.current && (clearTimeout(q.current), (q.current = null)));
                      },
                  });
    return (0, r.jsxs)("div", {
        className: t4.o1,
        children: [
            el ?? ee ?? er,
            et,
            en,
            (ea ?? es) == null
                ? (0, r.jsx)(tk, { isActivity: null == _ && null != A && A.intent !== t3.sV.MAIN })
                : null,
            ei,
            ea ?? es,
            eo,
        ],
    });
});
function t7(e) {
    let { runningGame: t, startAuthorization: n, connectionApp: i, ref: a } = e;
    return (0, r.jsx)(tv.A, {
        ref: a,
        onClick: () => {
            (x.default.track(F.HAw.ACTIVITY_PANEL_BUTTON_CLICKED, {
                action_type: "link_account",
                game_id: t?.id ?? null,
                application_id: i?.id ?? null,
            }),
                n());
        },
        icon: tf.ExperimentalGameControllerLinkIcon,
        tooltipText: J.intl.string(J.t.sbdnpw),
    });
}
function t9(e) {
    let {
            tooltipText: t,
            onClick: n,
            onViewed: i,
            renderCoachmark: s,
            coachmarkContent: l,
            badgeContent: o,
            marketingEnabled: d = !0,
        } = e,
        u = a.useRef(null),
        c = a.useRef(!1);
    a.useEffect(() => {
        c.current || ((c.current = !0), i());
    }, [i]);
    let _ = (0, tS.A)(),
        { isQuestBarEmpty: E, hasLoadedQuestBar: f } = (0, M.c9)(),
        A = d && null != l && null != s && !_ && E && f,
        [h, I] = (0, ey.kn)(A && null != l ? [l] : [], { bypassAutoDismiss: !0 }),
        [p, m] = (0, ey.kn)(d ? [o] : [], { bypassAutoDismiss: !0 }),
        g = a.useCallback(() => {
            (I(ed.i.TAKE_ACTION), m(ed.i.TAKE_ACTION), n());
        }, [I, m, n]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: t4.IF,
                children: [
                    (0, r.jsx)("div", { className: t4.uD, children: (0, r.jsx)("div", { className: t4.Z9 }) }),
                    (0, r.jsx)(tv.A, { ref: u, tooltipText: t, onClick: g, icon: th.GameControllerIcon }),
                    p === o && (0, r.jsx)(tR.a, { top: 2, right: 2, alert: !0 }),
                ],
            }),
            null != h && null != s && s({ targetElementRef: u, markAsDismissed: I, markBadgeAsDismissed: m }),
        ],
    });
}
function ne(e) {
    let { gameName: t, runningGameId: n, isGameServerHostingInShopEnabled: i, onClick: a } = e,
        s = (function (e) {
            let { location: t } = e;
            return tH.useConfig({ location: t }).enabled;
        })({ location: "activity-panel" });
    return (0, r.jsx)(t9, {
        tooltipText: J.intl.formatToPlainString(tY.default.oZ4ZFn, { gameName: t }),
        coachmarkContent: f.M.GAME_SERVER_HOSTING_IN_SHOP_DETECTION_COACHMARK,
        badgeContent: f.M.GAME_SERVER_HOSTING_IN_SHOP_DETECTION_NEW_BADGE,
        marketingEnabled: i && s,
        onClick: a,
        onViewed: () => (0, tB.ET)({ gameApplicationId: n, buttonVariant: "shop" }),
        renderCoachmark: (e) => {
            let { targetElementRef: i, markAsDismissed: s, markBadgeAsDismissed: l } = e;
            return (0, r.jsx)(t$, {
                gameName: t,
                runningGameId: n,
                targetElementRef: i,
                onClick: () => {
                    (a(), s(ed.i.TAKE_ACTION), l(ed.i.TAKE_ACTION));
                },
                onClose: () => s(ed.i.USER_DISMISS),
            });
        },
    });
}
function nt(e) {
    let { applicationId: t } = e,
        n = a.useRef(null);
    a.useEffect(() => {
        x.default.track(F.HAw.RTC_GAME_SHOP_BUTTON_VIEWED, { application_id: t });
    }, [t]);
    let i = a.useCallback(() => {
            (0, tZ.G)({ applicationId: t });
        }, [t]),
        s = a.useCallback(() => {
            (0, tZ.default)({ applicationId: t });
        }, [t]),
        l = a.useCallback(() => {
            (x.default.track(F.HAw.RTC_GAME_SHOP_BUTTON_CLICKED, { application_id: t }), s());
        }, [t, s]);
    return (0, r.jsx)(tv.A, {
        tooltipText: J.intl.string(J.t.vyaWs7),
        onClick: l,
        onMouseDown: i,
        icon: tT.ShopIcon,
        ref: n,
    });
}
var nn = n(428689),
    ni = n(409626),
    nr = n(692969),
    na = n(202163),
    ns = n(475358),
    nl = n(900797),
    no = n(847374),
    nd = n(866665),
    nu = n(152367),
    nc = n(123292),
    n_ = n(939409);
function nE(e) {
    let { onClick: t, isPopoutOpen: n } = e,
        i = n ? nl.ChevronSmallUpIcon : no.ChevronSmallDownIcon;
    return (0, r.jsxs)(I.D, {
        className: n_.kL,
        onClick: t,
        "aria-expanded": n,
        children: [
            (0, r.jsx)(B.E, {
                className: n_.P_,
                variant: "body-xs/medium",
                color: "none",
                children: J.intl.string(J.t.jfrLLb),
            }),
            (0, r.jsx)(i, { className: n_.Kk, size: "xxs", color: "currentColor", "aria-hidden": !0 }),
        ],
    });
}
var nf = n(734066),
    nA = n(424739),
    nh = n(707116),
    nI = n(28863),
    np = n(793574),
    nm = n(780964),
    ng = n(766075),
    nT = n(271597),
    nS = n(984951);
let nN = [f.M.AUTOCLIPPING_EARLY_ACCESS_FIRST_CALL_EDUCATION],
    nC = [];
function nO(e) {
    let { targetElementRef: t } = e,
        { value: n } = (0, tw.U)(),
        i = (0, E.bG)([tl.default], () => (0, nf.qj)(tl.default.getCurrentUser())),
        a = "off" === n,
        { isQuestBarEmpty: s } = (0, M.c9)();
    return s && !__OVERLAY__ && ("auto" === n || (a && i)) ? (0, r.jsx)(nR, { targetElementRef: t, isOff: a }) : null;
}
function nR(e) {
    let { targetElementRef: t, isOff: n } = e,
        i = (0, nA.H)("ClipsFirstCallEducationPopover"),
        { analyticsLocations: a } = (0, ec.Ay)(np.A.CLIPS_FIRST_CALL_EDUCATION_POPOVER),
        [s, l] = (0, ey.kn)(i ? nN : nC, { bypassAutoDismiss: !0 });
    if (null == s) return null;
    function o() {
        (l(ed.i.INDIRECT_ACTION), (0, ng.openUserSettings)(nm.WebUserSettings.CLIPS_PANEL));
    }
    let d = n
        ? {
              title: J.intl.string(nS.default["+ASaTr"]),
              body: J.intl.string(nS.default.VJdv2W),
              action: {
                  text: J.intl.string(nS.default.lAMNaO),
                  onClick: function () {
                      (l(ed.i.TAKE_ACTION), requestAnimationFrame(() => t.current?.click()));
                  },
              },
          }
        : {
              title: J.intl.string(nS.default.OyFpJy),
              body: [
                  J.intl.format(nS.default.I0bdwM, {
                      settingsHook: (e, t) => (0, r.jsx)(nI.Anchor, { onClick: o, children: e }, t),
                  }),
              ],
              action: {
                  text: J.intl.string(nS.default.AshjCb),
                  variant: "secondary",
                  onClick: function () {
                      (l(ed.i.TAKE_ACTION), (0, nT.p)({ analyticsLocations: a }));
                  },
              },
          };
    return (0, r.jsx)(h.A, {
        targetElementRef: t,
        shouldShow: !0,
        position: "top",
        alignmentStrategy: "edge",
        align: "left",
        caretConfig: { align: "start" },
        gradientColor: "nitro-pink",
        badge: { type: "early_access", variant: "inverted", icon: p.NitroWheelIcon },
        title: d.title,
        body: d.body,
        actions: [d.action],
        onRequestClose: () => l(ed.i.USER_DISMISS),
    });
}
var ny = n(37595),
    nL = n(395771),
    nb = n(455426),
    nD = n(207228),
    nv = n(887287),
    nP = n(532624),
    nM = n(350535),
    nU = n(215380),
    nw = n(369409);
let nG = [f.M.AUTOCLIPPING_EARLY_ACCESS_RTC_NUDGE_ACKNOWLEDGMENT],
    nx = [];
function nk() {
    let e = a.useRef(null),
        [t, i] = a.useState(!1),
        { value: s } = (0, tw.U)(),
        o = (0, E.bG)([tl.default], () => (0, nf.qj)(tl.default.getCurrentUser())),
        d = (0, nh.Y)(),
        u = (0, nh.T)(),
        c = o ? ("off" === s ? nS.default.RfYFQu : "manual" === s ? nS.default.iHA2eT : null) : null,
        [_, A] = (0, ey.kn)(__OVERLAY__ || null == c ? nx : nG, { bypassAutoDismiss: !0 }),
        h = _ === f.M.AUTOCLIPPING_EARLY_ACCESS_RTC_NUDGE_ACKNOWLEDGMENT && null != c ? J.intl.string(c) : null;
    function p() {
        return (0, r.jsx)(ns.e, { shortcut: u, className: l()(nw.oH, nw.m8), keyClassName: nw.Bj }, "shortcut");
    }
    let m = d;
    u.length > 0 && "auto" === s
        ? (m = (0, r.jsxs)(r.Fragment, {
              children: [
                  J.intl.string(nS.default["6ZXEjB"]),
                  (0, r.jsx)("span", { className: nw.YW, "aria-hidden": !0, children: "\xb7" }),
                  p(),
              ],
          }))
        : u.length > 0 &&
          "manual" === s &&
          (m = (0, r.jsxs)(r.Fragment, {
              children: [
                  (0, r.jsx)("span", {
                      className: nw.zV,
                      children: J.intl.format(nS.default.Dd1dUI, { shortcut: u, shortcutHook: p }),
                  }),
                  (0, r.jsx)("span", { className: nw.hl, children: J.intl.string(nS.default.ms4ibY) }),
              ],
          }));
    let g = t ? nl.ChevronSmallUpIcon : no.ChevronSmallDownIcon;
    return (0, r.jsxs)("div", {
        className: nw.ON,
        children: [
            (0, r.jsx)(nd.m, {
                text: J.intl.string(nS.default.Hxldbz),
                shouldShow: !t,
                children: (0, r.jsx)(I.D, {
                    innerRef: e,
                    onClick: function (e) {
                        (null != h && A(ed.i.TAKE_ACTION),
                            i(!0),
                            (0, tD.L3)(
                                e,
                                async () => {
                                    let { default: e } = await Promise.resolve().then(n.bind(n, 707116));
                                    return (t) => (0, r.jsx)(e, { ...t });
                                },
                                { position: "top", align: "left", onClose: () => i(!1) },
                            ));
                    },
                    "aria-label": h ?? d,
                    "aria-haspopup": "menu",
                    "aria-expanded": t,
                    className: l()(nw.d4, { [nw.pS]: t }),
                    children:
                        null != h
                            ? (0, r.jsx)(B.E, {
                                  variant: "body-xs/medium",
                                  color: "text-link",
                                  className: nw.UX,
                                  tag: "div",
                                  children: h,
                              })
                            : (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      (0, r.jsx)(B.E, {
                                          variant: "body-xs/medium",
                                          color: "none",
                                          className: nw.UX,
                                          tag: "div",
                                          children: m,
                                      }),
                                      (0, r.jsx)(g, {
                                          size: "xxs",
                                          color: "currentColor",
                                          className: nw.ql,
                                          "aria-hidden": !0,
                                      }),
                                  ],
                              }),
                }),
            }),
            (0, r.jsx)(nO, { targetElementRef: e }),
        ],
    });
}
function nF(e) {
    let { legacyHint: t } = e;
    return (0, nA.H)("autoclips_ea:rtc_mode_row") ? (0, r.jsx)(nk, {}) : t;
}
function nB(e) {
    let { isCurrentlyRunningGame: t, gamePid: n, onClickNotSharing: i, isSharingPopoutOpen: a } = e,
        s = (0, E.bG)([nP.Ay], () => nP.Ay.getKeybindForAction(F.hCu.SAVE_CLIP)),
        o = null != s && s.shortcut.length > 0 ? nM.dI(s.shortcut, !0) : null,
        d = (0, tM.E)(),
        u = (0, nf.W1)(),
        c = U.tz.useSetting(),
        _ = (0, E.bG)([G.A], () => G.A.getStatus()),
        f = !__OVERLAY__ && (!c || _ === F.clD.INVISIBLE),
        A = d && t && null != o,
        h = (0, E.bG)([nL.A, eG.Ay, nv.A], () => {
            let e = nL.A.getCapturingApp(),
                t = (0, ny.V)(eG.Ay, nv.A);
            return null == e || null == n || t?.windowHandle == null || t.pid !== n ? null : e;
        });
    if (t) {
        if (null != h)
            return (0, r.jsxs)(B.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                className: l()(nw.En, nw.ef),
                tag: "div",
                children: [
                    (0, r.jsx)(nu.MagicWandIcon, {
                        size: "xxs",
                        color: "currentColor",
                        className: nw.MY,
                        "aria-hidden": !0,
                    }),
                    (0, r.jsx)("span", {
                        className: nw.us,
                        children: J.intl.format(nU.default["Q/RPC2"], { appName: h.appName }),
                    }),
                    (0, r.jsx)(nc.Q, {
                        text: J.intl.string(nU.default.VIjH42),
                        "aria-label": J.intl.formatToPlainString(nU.default["Tl/1iM"], { appName: h.appName }),
                        textVariant: "body-xs/medium",
                        variant: "secondary",
                        onClick: () => {
                            (m.h.dispatch({
                                type: "CONJURE_DEVICE_PERMISSIONS_RESET",
                                applicationId: h.appId,
                                permissions: ["screen_capture"],
                            }),
                                (0, nb.s)(),
                                (0, nD.ik)());
                        },
                    }),
                ],
            });
        if (f) return (0, r.jsx)(nE, { onClick: i, isPopoutOpen: a });
        let e = A
            ? (0, r.jsx)(B.E, {
                  variant: "body-xs/medium",
                  color: "text-subtle",
                  className: nw.En,
                  tag: "div",
                  children: J.intl.format(nS.default.ESZwQX, {
                      keybind: o,
                      keybindHook: () => (0, r.jsx)(ns.e, { shortcut: o, className: nw.oH, keyClassName: nw.Bj }),
                  }),
              })
            : null;
        return !__OVERLAY__ && u ? (0, r.jsx)(nF, { legacyHint: e }) : e;
    }
    return (0, r.jsx)(B.E, { variant: "body-xs/medium", color: "text-subtle", children: J.intl.string(J.t.W4N1ru) });
}
var nV = n(450173);
function nH(e) {
    let { name: t, applicationId: n } = e,
        i = (0, nr.A)({
            location: "ActivityPanelGameCard",
            applicationId: n,
            source: ni.GameProfileSources.RtcPanel,
            trackEntryPointImpression: !0,
        });
    return (0, r.jsx)(I.D, {
        onClick: i,
        className: l()(null != i && nV.On),
        children: (0, r.jsx)(tE.A, { className: nV.mO, children: t }),
    });
}
function nj(e) {
    let { gameRecord: t, application: n, game: i, showLiveBadge: a, ref: s } = e;
    return (0, r.jsxs)("div", {
        className: nV.f9,
        children: [
            (0, r.jsx)(ej.A, { className: nV.Gt, game: t ?? n, pid: i?.pid, ref: s }),
            a ? (0, r.jsx)(nn.VideoIcon, { size: "md", color: "currentColor", className: nV.it }) : null,
        ],
    });
}
function nW(e) {
    let { name: t, gameRecord: n, application: i, game: a, isStreaming: s, ref: l } = e,
        o = (0, nr.A)({
            location: "ActivityPanelGameCardIcon",
            applicationId: i?.id,
            source: ni.GameProfileSources.RtcPanel,
            trackEntryPointImpression: !1,
        }),
        d = null != o,
        u = (0, r.jsx)(nj, { gameRecord: n, application: i, game: a, showLiveBadge: s && !d, ref: l });
    return d
        ? (0, r.jsx)(I.D, {
              onClick: o,
              className: nV.Ow,
              "aria-label": J.intl.formatToPlainString(J.t["8QLQB+"], { gameName: t ?? "" }),
              children: u,
          })
        : u;
}
function nY(e) {
    var t, n, i;
    let s,
        l,
        {
            isStreaming: o,
            application: d,
            game: u,
            onClickNotSharing: c,
            isForceShowSharingPopout: _,
            setIsForceShowSharingPopout: f,
            ref: A,
            popoutTargetRef: h,
            isCurrentlyRunningGame: I,
        } = e,
        { gameRecord: p } = (0, na.Ay)(d?.id),
        m =
            ((t = p),
            (n = d),
            (i = u),
            null != t ? t.name : null != n ? n.name : null != i ? i.name : J.intl.string(J.t["UQMV/E"]));
    return (
        (s = U.tz.useSetting()),
        (l = (0, E.bG)([G.A], () => G.A.getStatus())),
        (0, a.useEffect)(() => {
            x.default.track(F.HAw.RUNNING_GAME_CARD_STATE_CHANGED, {
                show_current_game: s,
                status: l,
                rtc_popout_available: !s || l === F.clD.INVISIBLE,
            });
        }, [s, l]),
        (0, r.jsxs)("div", {
            className: nV.cm,
            children: [
                (0, r.jsx)(nW, { name: m, gameRecord: p, application: d, game: u, isStreaming: o, ref: A }),
                (0, r.jsx)(eu, {
                    popoutTargetRef: h,
                    isForceShowSharingPopout: _,
                    setIsForceShowSharingPopout: f,
                    hidePopout: !I,
                    children: (0, r.jsxs)("div", {
                        className: nV.pq,
                        children: [
                            null != m ? (0, r.jsx)(nH, { name: m, applicationId: d?.id }) : null,
                            (0, r.jsx)(nB, {
                                isCurrentlyRunningGame: I,
                                gamePid: u?.pid,
                                onClickNotSharing: c,
                                isSharingPopoutOpen: _,
                            }),
                        ],
                    }),
                }),
            ],
        })
    );
}
var nK = n(5867);
let n$ = {
    "356942674672091136": "398627612299362304",
    "1402418491272986635": "302094807046684672",
    "1402418571715543120": "187363008610041857",
    "1421154726023532544": "1164979454557290546",
    "1432419613165228174": "1107589599045361695",
    "1458530944955973852": "523059903812599811",
    "357607133254254632": "153566829380370432",
    "1402418344912752671": "251072485095636994",
    "356877880938070016": "152517096104919042",
    "1314395942253756416": "1193841000108531764",
    "1247227126416146462": "963760374543450182",
    "1257819671114289184": "951972846152859699",
    "762434991303950386": "522681957373575168",
    "1425690433018925056": "140933721929940992",
    "1402418714716143646": "618327687701725194",
    "1402418440685486130": "446735637413101578",
    "1402418703554842694": "322850917248663552",
    "1437509662303059998": "1180042348755963924",
    "363413743335374859": "710082165253079061",
    "1384276457596911676": "1368870708335083650",
    "1205090671527071784": "1102970375731691612",
    "1137125502985961543": "98922182746329088",
    "1402418103702524046": "435431947963990026",
    "1121201675240210523": "884849473329692723",
    "1402418594532298837": "560127830160048128",
};
var nz = n(534952),
    nX = n(731854),
    nq = n(639341),
    nQ = n(821095),
    nJ = n(268920),
    nZ = n(633217);
function n0(e) {
    if (null != e.conjureProjectId)
        return (0, r.jsx)(eO.A, {
            applicationId: e.id,
            name: e.name,
            glyphSize: (0, eC.w)(32).glyphSize,
            className: l()(nQ.Gt, nQ.Ps),
        });
}
function n1(e) {
    let t,
        n,
        {
            application: i,
            connectionApp: a,
            isEligibleForIncentivizedAccountLinking: s,
            incentivizedAccountLinkingDisplayedApp: l,
            markAccountLinkingUpsellAsDismissed: o,
            startAuthorization: d,
            analyticsLocations: c,
            accountLinkButtonRef: _,
            incentivizedAccountLinkingIsLoading: E,
        } = e,
        { data: f, isLoading: I } = (0, eY.I)(i?.getCanonicalGameId()),
        p = s ? l : (f ?? i),
        m = R.A.find((e) => null != p && e.migrationData?.replacedBy === p.id),
        g = null == p || I || E;
    if (
        ((0, e_.A)(
            {
                type: u.ImpressionTypes.POPOUT,
                name: u.ImpressionNames.GAME_ACCOUNT_LINK_RECURRING_UPSELL,
                properties: {
                    application_id: i?.id,
                    parent_application_id: a?.parentId,
                    type: s ? "incentivized" : "default",
                },
            },
            { disableTrack: g },
        ),
        g)
    )
        return null;
    let T = J.intl.formatToPlainString(J.t.hUbQT2, { gameName: p.name }),
        S = J.intl.string(J.t.jynBQ5);
    s && (S = J.intl.string(nq.default["2cOIOr"]));
    let N = [
        {
            text: S,
            onClick: () => {
                (o(ed.i.TAKE_ACTION), d({ analyticsLocations: c }));
            },
        },
    ];
    return (
        s &&
            ((t = "beta"),
            (T = J.intl.formatToPlainString(nq.default.dPuaZE, { applicationName: p.name })),
            (n = { text: J.intl.string(J.t.hvVgAZ), link: m?.migrationData?.helpCenterLink, external: !0 })),
        (0, r.jsx)(h.A, {
            size: s ? "lg" : void 0,
            graphic: {
                type: "dynamic",
                component: A.DynamicGraphicComponent.ACCOUNT_LINK_DISPLAY,
                props: { application: p, isIncentivizedAccountLinking: s },
            },
            badge: t,
            title: T,
            body: J.intl.string(J.t["2lfjU+"]),
            textLink: n,
            targetElementRef: _,
            align: "right",
            shouldShow: !0,
            gradientColor: "purple",
            onRequestClose: () => o(ed.i.USER_DISMISS),
            caretConfig: { align: "end" },
            actions: N,
        })
    );
}
function n2(e) {
    let t,
        { incentivizedAccountLinkingRewarded: n, markAsDismissed: i, accountLinkUpsellTargetRef: a } = e,
        s = J.intl.string(J.t.MxAlrB),
        l = J.intl.string(J.t["/UTTEg"]),
        o = [
            {
                text: J.intl.string(J.t.aRIFWD),
                onClick: () => {
                    (i(ed.i.TAKE_ACTION), window.open(td.A.getArticleURL(F.MVz.IN_GAME_FEATURES), "_blank"));
                },
            },
        ];
    return (
        n &&
            ((s = J.intl.string(nq.default.ublzTG)),
            (l = J.intl.string(nq.default.JgM2xu)),
            (t = { type: "video", src: nZ.A, fallbackImageSrc: nJ.A, aspectRatio: "2/1", loop: !0 })),
        (0, r.jsx)(h.A, {
            graphic: t,
            title: s,
            body: l,
            targetElementRef: a,
            position: "top",
            align: "left",
            caretConfig: { align: "start" },
            actions: o,
            shouldShow: !0,
            onRequestClose: () => i(ed.i.USER_DISMISS),
        })
    );
}
function n3(e) {
    let {
        activity: t,
        game: n,
        markAsDismissed: i,
        inviteButtonRef: a,
        parentAnalyticsLocation: s,
        analyticsContext: l,
    } = e;
    return (0, r.jsx)(h.A, {
        title: J.intl.string(J.t["0l2pEt"]),
        body: J.intl.string(J.t["DSZUK/"]),
        targetElementRef: a,
        align: "right",
        shouldShow: !0,
        onRequestClose: () => i(ed.i.USER_DISMISS),
        caretConfig: { align: "end" },
        actions: [
            {
                text: J.intl.string(J.t.YdkBCH),
                onClick: () => {
                    (i(ed.i.TAKE_ACTION),
                        d()(null != t, "Received null activity"),
                        x.default.track(F.HAw.ACTIVITY_PANEL_BUTTON_CLICKED, {
                            action_type: "invite_to_game",
                            game_id: n?.id ?? null,
                            application_id: t.application_id,
                        }),
                        (0, em.XJ)(s, em.OP.INVITE),
                        x.default.track(F.HAw.OPEN_MODAL, {
                            type: "Send Join Invite",
                            application_id: t.application_id,
                            location: l.location,
                        }),
                        (0, g.qf)(t, !1));
                },
            },
        ],
    });
}
function n6(e) {
    let {
            popover: t,
            dismissPopover: n,
            application: i,
            connectionApp: s,
            activity: l,
            runningGame: o,
            hasAlreadyLinked: u,
            didStartAuthorization: c,
            startAuthorization: _,
            accountLinkUpsellTargetRef: E,
            inviteButtonRef: f,
            accountLinkButtonRef: A,
            gameCommunityGuildId: h,
            parentAnalyticsLocation: I,
            analyticsLocations: p,
            analyticsContext: m,
        } = e,
        {
            isEligible: g,
            displayedApp: T,
            isLoading: S,
        } = (function (e) {
            let { connectionApp: t } = e,
                { data: n, isLoading: i } = (0, eA.YY)(t?.parentId ?? t?.id);
            return {
                isEligible: null != nz.ji.find((e) => e.applicationId === n?.id) && null != t,
                displayedApp: n,
                isLoading: i,
            };
        })({ connectionApp: s }),
        { rewarded: N } = (function (e) {
            let { isEligible: t, hasAlreadyLinked: n, didStartAuthorization: i, application: r } = e,
                [s, l] = a.useState(!1);
            return (
                a.useEffect(() => {
                    if (!t || !n || !i || s || null == r) return;
                    let e = !1;
                    return (
                        (0, eE.RI)({
                            applicationId: r.id,
                            onSuccess: () => {
                                e || l(!0);
                            },
                            onError: () => {},
                        }),
                        () => {
                            e = !0;
                        }
                    );
                }, [t, n, i, s, r]),
                { rewarded: s }
            );
        })({ isEligible: g, hasAlreadyLinked: u, didStartAuthorization: c, application: s });
    switch (t) {
        case 0:
            return (0, r.jsx)(n1, {
                application: i,
                connectionApp: s,
                isEligibleForIncentivizedAccountLinking: g,
                incentivizedAccountLinkingDisplayedApp: T,
                markAccountLinkingUpsellAsDismissed: n,
                startAuthorization: _,
                analyticsLocations: p,
                accountLinkButtonRef: A,
                incentivizedAccountLinkingIsLoading: S,
            });
        case 1:
            return (0, r.jsx)(n2, {
                incentivizedAccountLinkingRewarded: N,
                markAsDismissed: n,
                accountLinkUpsellTargetRef: E,
            });
        case 2:
            return (0, r.jsx)(n3, {
                activity: l,
                game: o,
                markAsDismissed: n,
                inviteButtonRef: f,
                parentAnalyticsLocation: I,
                analyticsContext: m,
            });
        case 3:
            return (
                d()(i?.id != null && i?.name != null && null != h, "Game community upsell requires these as non null"),
                (0, r.jsx)(eU, {
                    targetElementRef: E,
                    gameId: i.id,
                    gameName: i.name,
                    gameCommunityGuildId: h,
                    markAsDismissed: n,
                })
            );
        default:
            return null;
    }
}
let n4 = (0, N.A)(function (e) {
    let { message: t } = e;
    return (0, r.jsx)(t_.A, { children: t });
});
function n5(e) {
    let t,
        {
            application: n,
            embeddedActivity: i,
            channel: a,
            channelName: s,
            guildForConnectedChannel: l,
            isForceShowSharingPopout: o,
            setIsForceShowSharingPopout: u,
            accountLinkUpsellTargetRef: c,
            activityPopoutTargetRef: _,
            isActivityPopoutOpen: E,
        } = e,
        f = { start: i.connectedSince },
        A = s;
    function h() {
        (d()(null != a, "Channel cannot be null during navigation click"),
            S.A.channelListScrollTo(a.guild_id ?? F.ME, a.id),
            !E &&
                ((0, e7.gV)(a.type) &&
                    T.A.selectParticipant(
                        a.id,
                        (0, ep.Qt)({ applicationId: i.applicationId, instanceId: i.compositeInstanceId }),
                    ),
                (0, e7.pQ)(a.type) && (0, y.gk)(nK.Gd.PANEL)));
    }
    null != l && null != a
        ? ((t = F.BVt.CHANNEL(l.id, a.id)), (A = `${A} / ${l.name}`))
        : null != a && (t = F.BVt.CHANNEL(F.ME, a.id));
    let I = (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(ej.A, { className: nQ.Gt, game: n, size: ej.M.SMALL, ref: c, unknownGameIconFallback: n0(n) }),
            (0, r.jsx)(eu, {
                popoutTargetRef: _,
                isForceShowSharingPopout: o,
                setIsForceShowSharingPopout: u,
                children: (0, r.jsxs)("div", {
                    className: nQ.pq,
                    children: [
                        (0, r.jsx)(eQ.A, {
                            href: t,
                            onClick: function () {
                                (h(), E && m.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" }));
                            },
                            children: (0, r.jsx)(tE.A, { className: nQ._W, children: n.name }),
                        }),
                        null != a && (0, e7.pQ)(a.type)
                            ? (0, r.jsx)(eQ.A, {
                                  href: t,
                                  onClick: h,
                                  children: (0, r.jsx)(t_.A, { className: nQ.Ix, children: A }),
                              })
                            : (0, r.jsx)(n4, { timestamps: f }),
                    ],
                }),
            }),
        ],
    });
    return (0, r.jsx)("div", { className: nQ.cm, children: I });
}
function n8(e) {
    let { frame: t, application: n, accountLinkUpsellTargetRef: i, isActivityPopoutOpen: s } = e,
        l = a.useMemo(() => ({ start: t.data.connectedSince }), [t.data.connectedSince]),
        o = (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(ej.A, {
                    className: nQ.Gt,
                    game: n,
                    size: ej.M.SMALL,
                    ref: i,
                    unknownGameIconFallback: n0(n),
                }),
                (0, r.jsxs)("div", {
                    className: nQ.pq,
                    children: [
                        (0, r.jsx)(I.D, {
                            onClick: function () {
                                if (s) return void m.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" });
                                if (t.intent !== t3.sV.MAIN) {
                                    let e = (0, eL.A)(t.surface);
                                    null != e && (0, e5.pX)(F.BVt.CHANNEL((0, eb.A)(t.surface) ?? F.ME, e));
                                    return;
                                }
                                ev.A.updateFrameLayoutMode({ frameId: t.id, layoutMode: t3.y0.FOCUSED });
                            },
                            onMouseDown: (e) => {
                                e.stopPropagation();
                            },
                            className: nQ.rB,
                            children: (0, r.jsx)(tE.A, { className: nQ._W, children: n.name }),
                        }),
                        (0, r.jsx)(n4, { timestamps: l }),
                    ],
                }),
            ],
        });
    return (0, r.jsx)("div", { className: nQ.cm, children: o });
}
function n7(e) {
    let { streamMetadata: t, accountLinkUpsellTargetRef: n, streamQualityIndicator: i } = e,
        { title: a, sanitizedTitle: s } = (0, ez.A)(t);
    return (0, r.jsxs)("div", {
        className: nQ.cm,
        ref: n,
        children: [
            (0, r.jsx)(eX.A, { title: s, icon: t?.sourceIcon }),
            (0, r.jsxs)("div", {
                className: nQ.pq,
                children: [
                    (0, r.jsx)(tE.A, { children: a }),
                    null != i &&
                        (0, r.jsxs)("div", {
                            className: nQ.qi,
                            children: [
                                (0, r.jsx)(p.NitroWheelIcon, { size: "xxs", color: eR.k0.PREMIUM_TIER_2 }),
                                (0, r.jsx)(e4, { className: nQ.s, variant: "footnote/semibold", children: i }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
let n9 = (0, C.A)(function (e) {
    let { analyticsContext: t, className: n } = e,
        i = a.useRef(null),
        s = a.useRef(null),
        o = a.useRef(null),
        d = (0, E.bG)([e9.default], () => e9.default.getId()),
        u = (0, E.bG)([eG.Ay, to.A], () => (0, eq.A)(eG.Ay, to.A)),
        { enabled: A } = ew.useConfig({ location: "ActivityPanelGameCard" }),
        { previouslyRunningGame: h, isWithinThreshold: I } = (function () {
            let [e, t] = (0, a.useState)(Date.now()),
                n = (0, E.bG)([eV], () => eV.getLastPreviouslyRunningGame());
            if (
                ((0, a.useEffect)(() => {
                    if (null == n || Date.now() - n.endedAt >= eH) return;
                    let e = setTimeout(
                        () => {
                            t(Date.now());
                        },
                        n.endedAt + eH - Date.now(),
                    );
                    return () => clearTimeout(e);
                }, [n]),
                null == n)
            )
                return { previouslyRunningGame: null, isWithinThreshold: !1 };
            let i = e - n.endedAt;
            return { previouslyRunningGame: n, isWithinThreshold: i < eH };
        })(),
        p = (0, E.bG)([ts.Ay, te.A], () => te.A.getChannel(ts.Ay.getVoiceChannelId())),
        m = (0, E.bG)([L.Ay], () => L.Ay.getConnectedActivityChannelId()),
        g = (0, E.bG)([te.A], () => te.A.getChannel(m)),
        T = (0, E.bG)([tn.A], () => tn.A.getGuild(g?.guild_id)),
        [S, N] = (0, E.yK)([e1.A], () => [e1.A.getCurrentUserActiveStream(), e1.A.getStreamerActiveStreamMetadata()]),
        C = (0, E.bG)([L.Ay], () => L.Ay.getCurrentEmbeddedActivity()),
        R = g?.type === F.rbe.GUILD_SPACE ? null : C,
        y = (0, E.bG)([eP.A, eh.A, eN.Ay, eD.Bt], () => {
            let e = (0, t3.ny)(eP.A.getMainFrame());
            return null == e ||
                (0, eT.A)(e) ||
                (e.intent === t3.sV.INLINE && (0, e8.Pc)(e.applicationId) && (0, eS.d6)("ActivityPanelGameCard"))
                ? null
                : e;
        }),
        v = (0, E.bG)([tn.A, ti.A], () => null == p || eK.vz(p, tn.A, ti.A, !1)),
        [P] = (0, eI.A)([
            (function () {
                if (null != N && null != N.id) return N.id;
                if (null != u) return u.id;
                if (null != R) return R.applicationId;
                if (null != y) return y.applicationId;
                if (null != h && null != h.id) return h.id;
            })(),
        ]),
        U = (0, E.bG)([D.Ay], b.sV) && (null != R || null != y),
        w = tc.useConfig({ location: "ActivityPanelGameCard" }),
        G = null != u && !(0, tu.uF)() && w.enabled,
        k = (0, E.bG)([D.Ay], () => (0, e$.A)(D.Ay) && ((0, tu.uF)() || G), [G]) || U,
        B = (0, E.bG)([tr.A], () => (null != d ? tr.A.findActivity(d, (e) => e.type === _.$.PLAYING) : null)),
        V = null != S && S.ownerId === d && S.state !== F.XYD.ENDED,
        H = (0, E.bG)([tl.default, ta.A], () => (null != g ? (0, eg.m1)(g, tl.default, ta.A) : void 0)),
        j = (function () {
            let { resolution: e, fps: t } = (0, E.cf)([e0.A], () => e0.A.getState()),
                n = (0, E.bG)([e1.A], () => e1.A.getCurrentUserActiveStream()?.guildId),
                i = (0, eZ.A)("useStreamQualityIndicator", n, e, t);
            if (i !== e3.on.RESOLUTION_720 || t === e3.kn.FPS_60) return `${(0, e3.zr)(i)} ${(0, e2.Bs)(t)}`;
        })(),
        [W, Y] = a.useState(!1),
        K = (0, E.bG)([eJ.A], () => eJ.A.getWindowOpen(F.MLl.ACTIVITY_POPOUT)),
        { parentAnalyticsLocation: $, analyticsLocations: z } = (0, ec.Ay)(),
        {
            hasAlreadyLinked: X,
            canStartAuthorization: q,
            connectionApp: Q,
            startAuthorization: J,
        } = (0, ef.RD)(P, { allowedFlows: [t1._M.RPC, t1._M.WEB] }),
        [Z, ee] = a.useState(null),
        et = null != Z,
        en = a.useCallback(
            function () {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return (ee(P?.id ?? null), J(...t));
            },
            [P?.id, J],
        ),
        ei = (0, O.Ay)(P?.id);
    a.useEffect(() => {
        null != P && ei !== P?.id && ee(null);
    }, [P, ei]);
    let er = (0, c.K)((e) => {
            e &&
                null != Q &&
                x.default.track(F.HAw.ACTIVITY_PANEL_SDK_LINK_VIEWED, { game_id: u?.id ?? null, application_id: Q.id });
        }),
        ea = a.useMemo(() => {
            let e = u?.id ?? h?.id;
            return null != e ? n$[e] : void 0;
        }, [u?.id, h?.id]),
        es = (0, E.bG)([tt.A], () => null != ea && tt.A.isMember(ea), [ea]),
        el = A && null != ea && !es && (null != u || I) ? ea : void 0,
        eo = !(0, E.bG)([D.Ay], () => D.Ay.supports(nX.O5.VIDEO)) && ((0, tu.uF)() || G),
        eu = null != u && (k || q || eo) && (!V || N?.pid != null),
        [e_, eE] = (function (e) {
            let {
                    application: t,
                    activity: n,
                    embeddedActivity: i,
                    connectingGameId: r,
                    setConnectingGameId: s,
                    canStartAuthorization: l,
                    hasAlreadyLinked: o,
                    didStartAuthorization: d,
                    gameCommunityGuildId: u,
                } = e,
                { isQuestBarEmpty: c, hasLoadedQuestBar: _ } = (0, M.c9)(),
                E = !_ || !c,
                A = !E && !o && null == r && l && null != t,
                { shouldShow: h, markAsDismissed: I } = (0, eW.D3)({
                    application: t,
                    disabled: !A,
                    dismissibleContent: f.M.GAME_ACCOUNT_LINK_RECURRING_UPSELL,
                    dismissibleContentGroupName: ed.m.ACCOUNT_NAME_ZONE,
                    bypassAutoDismiss: !0,
                    cooldownConfig: eW.Yb,
                }),
                p = !E && null != r && o,
                m = a.useMemo(() => {
                    if (E || h) return [];
                    let e = [];
                    return (
                        o && d && t5(t, n, i) && null == i && e.push(f.M.ACCOUNT_LINK_INVITE_FRIENDS),
                        null != u && t?.id != null && t?.name != null && e.push(f.M.JOIN_GAME_COMMUNITY_RTC_CTA),
                        e
                    );
                }, [n, t, E, d, i, u, o, h]),
                [g, T] = (0, ey.kn)(m, { groupName: ed.m.ACCOUNT_NAME_ZONE });
            return a.useMemo(() => {
                if (null != g)
                    switch (g) {
                        case f.M.ACCOUNT_LINK_INVITE_FRIENDS:
                            return [
                                2,
                                (e) => {
                                    (s(null), T(e));
                                },
                            ];
                        case f.M.JOIN_GAME_COMMUNITY_RTC_CTA:
                            return [3, T];
                        default:
                            return [null, T];
                    }
                return h ? [0, I] : p ? [1, () => s(null)] : [null, () => {}];
            }, [I, T, s, h, p, g]);
        })({
            application: P,
            activity: B,
            embeddedActivity: R,
            connectingGameId: Z,
            setConnectingGameId: ee,
            canStartAuthorization: q,
            hasAlreadyLinked: X,
            didStartAuthorization: et,
            gameCommunityGuildId: el,
        }),
        eA = null != h && (1 === e_ || (I && (0 === e_ || 3 === e_))) ? h : null,
        ep = a.useCallback(
            (e, t, n) => {
                let { isGameRunning: a } = n;
                return (0, r.jsx)(nY, {
                    isStreaming: V,
                    application: e,
                    game: t,
                    onClickNotSharing: () => Y(!0),
                    isForceShowSharingPopout: W,
                    setIsForceShowSharingPopout: Y,
                    ref: s,
                    popoutTargetRef: i,
                    isCurrentlyRunningGame: a,
                });
            },
            [W, V],
        ),
        em = a.useMemo(
            () =>
                eu
                    ? ep(P, u, { isGameRunning: !0 })
                    : null != R && null != P && t5(P, B, R)
                      ? (0, r.jsx)(n5, {
                            application: P,
                            embeddedActivity: R,
                            channel: g,
                            channelName: H,
                            guildForConnectedChannel: T,
                            isForceShowSharingPopout: W,
                            setIsForceShowSharingPopout: Y,
                            accountLinkUpsellTargetRef: s,
                            activityPopoutTargetRef: i,
                            isActivityPopoutOpen: K,
                        })
                      : null != y &&
                          null != P &&
                          (function (e) {
                              let { application: t, frame: n } = e;
                              return null != t && null != n && n.applicationId === t.id;
                          })({ application: P, frame: y })
                        ? (0, r.jsx)(n8, {
                              application: P,
                              accountLinkUpsellTargetRef: s,
                              frame: y,
                              isActivityPopoutOpen: K,
                          })
                        : V
                          ? (0, r.jsx)(n7, {
                                streamMetadata: N,
                                accountLinkUpsellTargetRef: s,
                                streamQualityIndicator: j,
                            })
                          : null != eA
                            ? ep(P, eA, { isGameRunning: !1 })
                            : null,
            [N, B, P, H, g, R, y, T, K, W, V, eu, eA, ep, u, j],
        );
    return null == em
        ? null
        : (0, r.jsx)("div", {
              className: l()(nQ.nd, n),
              ref: i,
              children: (0, r.jsxs)("div", {
                  className: nQ.rf,
                  children: [
                      em,
                      (0, r.jsx)(t8, {
                          stream: S,
                          canGoLive: k,
                          canGoLiveActivity: U,
                          isStreaming: V,
                          channel: g,
                          canStream: v,
                          runningGame: u,
                          activity: B,
                          application: P,
                          embeddedActivity: R,
                          frame: y,
                          analyticsContext: t,
                          inviteButtonRef: o,
                          accountLinkButtonRef: er,
                          canStartAuthorization: q,
                          startAuthorization: en,
                          hasAlreadyLinked: X,
                          connectionApp: Q,
                      }),
                      (0, r.jsx)(n6, {
                          popover: e_,
                          dismissPopover: eE,
                          application: P,
                          connectionApp: Q,
                          activity: B,
                          runningGame: u,
                          hasAlreadyLinked: X,
                          didStartAuthorization: et,
                          startAuthorization: en,
                          accountLinkUpsellTargetRef: s,
                          inviteButtonRef: o,
                          accountLinkButtonRef: er,
                          gameCommunityGuildId: el,
                          parentAnalyticsLocation: $,
                          analyticsLocations: z,
                          analyticsContext: t,
                      }),
                  ],
              }),
          });
});
