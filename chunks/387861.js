(n.d(t, { A: () => n8 }), n(321073));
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
    eS = n(260498),
    eN = n(522265),
    eC = n(104299),
    eO = n(404374),
    eR = n(263775),
    ey = n(197184),
    eL = n(747180),
    eb = n(625180),
    eD = n(91242),
    ev = n(778858);
function eP(e) {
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
                            ev.A.joinGuild(s, { source: F.Q4z.ACTIVITY_PANEL_GAME_COMMUNITY_UPSELL }));
                    },
                },
            ],
        })
    );
}
var eM = n(945810);
let eU = (0, eM.mj)({
    name: "2026-02-join-game-community-cta",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var ew = n(787763),
    eG = n(927813);
let ex = ew.Ay.getRunningGames(),
    ek = [];
class eF extends E.Ay.Store {
    initialize() {
        this.syncWith([ew.Ay], () =>
            (function () {
                let e = ew.Ay.getRunningGames();
                if (ex === e) return !1;
                let t = ex.filter(
                    (t) =>
                        null ==
                        e.find(
                            (e) =>
                                (null != t.id && t.id === e.id) ||
                                (null != t.sku && t.sku === e.sku) ||
                                (null != t.name && t.name === e.name),
                        ),
                );
                if (((ex = e), 0 === t.length)) return !1;
                ek = [...ek, ...t.map((e) => ({ ...e, endedAt: Date.now() }))].slice(-5);
            })(),
        );
    }
    getPreviousRunningGames() {
        return ek;
    }
    getLastPreviouslyRunningGame() {
        return ek[ek.length - 1] ?? null;
    }
}
let eB = new eF(m.h, {}),
    eV = 5 * eG.A.Millis.MINUTE;
var eH = n(769015),
    ej = n(334074),
    eW = n(454908),
    eY = n(279250),
    eK = n(880144),
    e$ = n(277680),
    ez = n(118277),
    eX = n(905552),
    eq = n(95035),
    eQ = n(293432),
    eJ = n(507756),
    eZ = n(929921),
    e0 = n(616356),
    e1 = n(650338),
    e2 = n(753070),
    e3 = n(900795);
function e6(e) {
    let { className: t, color: n, ...i } = e;
    return (0, r.jsx)(B.E, { className: l()({ [e3.Q]: null == n }, t), color: n, ...i });
}
var e4 = n(976860),
    e5 = n(95701),
    e8 = n(46653),
    e7 = n(734057),
    e9 = n(184989),
    te = n(71393),
    tt = n(576705),
    tn = n(290863),
    ti = n(994500),
    tr = n(309010),
    ta = n(287809),
    ts = n(157257),
    tl = n(975571),
    to = n(723702);
let td = (0, eM.mj)({
    name: "2026-11-cross-platform-game-bar",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var tu = n(994314),
    tc = n(485599),
    t_ = n(141628),
    tE = n(192308),
    tf = n(687966),
    tA = n(959988),
    th = n(183623),
    tI = n(241541),
    tp = n(70688),
    tm = n(34188),
    tg = n(942857),
    tT = n(646865),
    tS = n(988534),
    tN = n(55730),
    tC = n(521588),
    tO = n(164636),
    tR = n(650684),
    ty = n(176781),
    tL = n(442433),
    tb = n(42473),
    tD = n(419490),
    tv = n(572164),
    tP = n(415132),
    tM = n(464132),
    tU = n(414405);
function tw(e) {
    (0, tL.L3)(e, async () => {
        let { default: e } = await Promise.all([n.e(666601), n.e(344751)]).then(n.bind(n, 575538));
        return (t) => (0, r.jsx)(e, { ...t });
    });
}
let tG = function (e) {
    let { isActivity: t = !1 } = e,
        { parentAnalyticsLocation: n } = (0, ec.Ay)(),
        i = (0, tv.E)(),
        a = (0, tO.bG)([tD.Ay], () => tD.Ay.getIsAtMaxSaveClipOperations()),
        { tooltip: s, clipsSourceAttached: l } = (0, tU.A)({ isActivity: t }),
        o = "auto" === (0, tM.U)().value;
    return i
        ? (0, r.jsx)(tb.A, {
              disabled: a || !l,
              tooltipText: s,
              onClick: () => {
                  ((0, tP.l0)(), (0, em.XJ)(n, em.OP.CLIP));
              },
              onContextMenu: tw,
              icon: o ? tR.ClipsAutoIcon : ty.ClipsIcon,
          })
        : null;
};
var tx = n(457827),
    tk = n(907878),
    tF = n(196736);
let tB = (0, eM.mj)({
        name: "2026-08-gsh-subs-activity-bar",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    tV = new Set([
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
var tH = n(475669),
    tj = n(428012);
function tW(e) {
    let { title: t, body: n, ctaText: i, runningGameId: a, targetElementRef: s, onClick: l, onClose: o } = e,
        d = (0, E.bG)([tH.A], () => null != a && tH.A.getGlobalCatalogGame(a)?.can_market === !0, [a]);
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
function tY(e) {
    let { gameName: t, ...n } = e;
    return (0, r.jsx)(tW, {
        title: J.intl.formatToPlainString(tj.default.k9KZ2L, { gameName: t }),
        body: J.intl.string(tj.default.gOrBCw),
        ctaText: J.intl.string(tj.default.sElzfG),
        ...n,
    });
}
var tK = n(338771),
    t$ = n(775456),
    tz = n(130444),
    tX = n(208603),
    tq = n(453774),
    tQ = n(44724),
    tJ = n(153488),
    tZ = n(942370),
    t0 = n(758836),
    t1 = n(165610),
    t2 = n(565886),
    t3 = n(79958);
function t6(e, t, n) {
    return (
        null != e &&
        (null != n
            ? n.applicationId === e.id
            : null != t &&
              (t.application_id === e.id || e.linkedGames?.some((e) => e.id === t.application_id)) &&
              t.type === _.$.PLAYING &&
              (0, tN.A)(t, F.jUm.JOIN))
    );
}
let t4 = a.memo(function (e) {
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
        D = (0, tq.A)(p?.id),
        v = t6(p, I, f),
        P = (0, tF.H)({ location: "activity-panel" }),
        M = (0, E.bG)([tr.Ay], () => null != tr.Ay.getVoiceChannelId()),
        U = (0, E.bG)([tJ.A], () => tJ.A.hasConsented(F.YAq.PERSONALIZATION)),
        w = P && U && null != (t = _?.id) && tV.has(t),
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
                ((0, em.XJ)(y, em.OP.LEAVE_ACTIVITY), (0, tS.d)({ location: t, applicationId: e, showFeedback: !0 }));
            },
            [y],
        ),
        B = a.useCallback(
            (e) => () => {
                ((0, em.XJ)(y, em.OP.LEAVE_ACTIVITY), (0, tx.r)(e));
            },
            [y],
        ),
        V = a.useCallback(() => {
            (0, tK.A)(i);
        }, [i]),
        H = a.useCallback(() => {
            (0, tE.mM)(async () => {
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
                        sourcePID: (0, to.uF)() ? _?.pid : void 0,
                        selectSource: null != tr.Ay.getVoiceChannelId(),
                        analyticsLocations: L,
                    });
            });
        }, [_, L]),
        j = null == _ && l && (null != f || null != A),
        W = a.useCallback(() => {
            let e = (0, b.YX)();
            null == e
                ? H()
                : (0, tE.mM)(async () => {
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
                              selectSource: null != tr.Ay.getVoiceChannelId(),
                              analyticsLocations: L,
                          });
                  });
        }, [H, L]),
        Y = (0, tX.A)(o ? i : null),
        { enabled: K } = t$.A.useConfig({ guildId: u?.guild_id ?? "", location: "ActivityActions" }),
        $ = (0, t2.y)(o ? i : null),
        z = p?.name ?? _?.name ?? "",
        X = a.useCallback(() => {
            let e = _?.id;
            (0, tk.pK)({ gameApplicationId: e, buttonVariant: "shop" });
            let t = F.BVt.COLLECTIBLES_SHOP_WITH_TAB(t0.G2.GAME_SERVERS);
            (0, e4.pX)(null != e ? `${t}&${t0.tD}=${e}` : t);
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
    let ee = null == D || null == p ? null : (0, r.jsx)(t9, { applicationId: D.id }),
        et = w
            ? (0, r.jsx)(t7, { gameName: z, runningGameId: _?.id, isGameServerHostingInShopEnabled: P, onClick: X })
            : null,
        en =
            !K || $
                ? null
                : (0, r.jsx)("div", {
                      className: t3.IF,
                      children: (0, r.jsx)(tb.A, {
                          tooltipText: Y?.label ?? tz.Q.NOTHING_STREAMING,
                          disabled: null == Y,
                          onClick: Y?.toggle ?? null,
                          icon: tf.GameControllerIcon,
                          iconForeground: Y?.isActive === !0 ? t3.Q6 : null,
                      }),
                  }),
        ei = (function () {
            let e, t, n;
            if ((null == _ && null != f && !(0, tT.f)() && !j) || (!o && !s)) return null;
            let i = null;
            return (
                o
                    ? ((e = !1),
                      (t = () => {
                          (V(), (0, em.XJ)(y, em.OP.STREAM, !1));
                      }),
                      (n = tA.ScreenXIcon),
                      (i = J.intl.string(J.t.S5anIc)))
                    : c
                      ? M || (0, to.uF)()
                          ? ((e = !1),
                            (t = () => {
                                (j ? W() : H(), (0, em.XJ)(y, em.OP.STREAM, !0));
                            }),
                            (n = th.ScreenArrowIcon),
                            (i =
                                null != _
                                    ? J.intl.formatToPlainString(J.t.AB5gTy, { game: _.name })
                                    : j && null != p
                                      ? J.intl.formatToPlainString(J.t.AB5gTy, { game: p.name })
                                      : J.intl.string(J.t.FeUKeA)))
                          : ((e = !0), (t = null), (n = th.ScreenArrowIcon), (i = J.intl.string(J.t["2JQX8q"])))
                      : ((e = !0),
                        (t = null),
                        (n = th.ScreenArrowIcon),
                        null != u && (0, e5.gV)(u.type) && (i = J.intl.string(J.t.uQn9B8))),
                (0, r.jsx)("div", {
                    className: t3.IF,
                    children: (0, r.jsx)(tb.A, { tooltipText: i, disabled: e, onClick: t, icon: n }),
                })
            );
        })(),
        er =
            v && null == f
                ? (0, r.jsx)(tb.A, {
                      ref: T,
                      tooltipText: J.intl.string(J.t["hC/Zey"]),
                      onClick: G,
                      icon: tI.GroupPlusIcon,
                  })
                : null,
        ea =
            null == f
                ? null
                : (0, r.jsx)(tb.A, {
                      tooltipText: J.intl.string(J.t["R/FK4A"]),
                      onClick: k(f.applicationId, f.location),
                      icon: tp.DoorExitIcon,
                  }),
        es =
            null == A || A.intent !== t1.sV.MAIN
                ? null
                : (0, r.jsx)(tb.A, {
                      tooltipText: J.intl.string(J.t["R/FK4A"]),
                      onClick: B(A.id),
                      icon: tp.DoorExitIcon,
                  }),
        el =
            !C || O
                ? null
                : (0, r.jsx)(t5, {
                      runningGame: _,
                      startAuthorization: function () {
                          N({ analyticsLocations: L }) === tZ._M.RPC &&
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
        className: t3.o1,
        children: [
            el ?? ee ?? er,
            et,
            en,
            (ea ?? es) == null
                ? (0, r.jsx)(tG, { isActivity: null == _ && null != A && A.intent !== t1.sV.MAIN })
                : null,
            ei,
            ea ?? es,
            eo,
        ],
    });
});
function t5(e) {
    let { runningGame: t, startAuthorization: n, connectionApp: i, ref: a } = e;
    return (0, r.jsx)(tb.A, {
        ref: a,
        onClick: () => {
            (x.default.track(F.HAw.ACTIVITY_PANEL_BUTTON_CLICKED, {
                action_type: "link_account",
                game_id: t?.id ?? null,
                application_id: i?.id ?? null,
            }),
                n());
        },
        icon: t_.ExperimentalGameControllerLinkIcon,
        tooltipText: J.intl.string(J.t.sbdnpw),
    });
}
function t8(e) {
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
    let _ = (0, tg.A)(),
        { isQuestBarEmpty: E, hasLoadedQuestBar: f } = (0, M.c9)(),
        A = d && null != l && null != s && !_ && E && f,
        [h, I] = (0, eR.kn)(A && null != l ? [l] : [], { bypassAutoDismiss: !0 }),
        [p, m] = (0, eR.kn)(d ? [o] : [], { bypassAutoDismiss: !0 }),
        g = a.useCallback(() => {
            (I(ed.i.TAKE_ACTION), m(ed.i.TAKE_ACTION), n());
        }, [I, m, n]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: t3.IF,
                children: [
                    (0, r.jsx)("div", { className: t3.uD, children: (0, r.jsx)("div", { className: t3.Z9 }) }),
                    (0, r.jsx)(tb.A, { ref: u, tooltipText: t, onClick: g, icon: tf.GameControllerIcon }),
                    p === o && (0, r.jsx)(tC.a, { top: 2, right: 2, alert: !0 }),
                ],
            }),
            null != h && null != s && s({ targetElementRef: u, markAsDismissed: I, markBadgeAsDismissed: m }),
        ],
    });
}
function t7(e) {
    let { gameName: t, runningGameId: n, isGameServerHostingInShopEnabled: i, onClick: a } = e,
        s = (function (e) {
            let { location: t } = e;
            return tB.useConfig({ location: t }).enabled;
        })({ location: "activity-panel" });
    return (0, r.jsx)(t8, {
        tooltipText: J.intl.formatToPlainString(tj.default.oZ4ZFn, { gameName: t }),
        coachmarkContent: f.M.GAME_SERVER_HOSTING_IN_SHOP_DETECTION_COACHMARK,
        badgeContent: f.M.GAME_SERVER_HOSTING_IN_SHOP_DETECTION_NEW_BADGE,
        marketingEnabled: i && s,
        onClick: a,
        onViewed: () => (0, tk.ET)({ gameApplicationId: n, buttonVariant: "shop" }),
        renderCoachmark: (e) => {
            let { targetElementRef: i, markAsDismissed: s, markBadgeAsDismissed: l } = e;
            return (0, r.jsx)(tY, {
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
function t9(e) {
    let { applicationId: t } = e,
        n = a.useRef(null);
    a.useEffect(() => {
        x.default.track(F.HAw.RTC_GAME_SHOP_BUTTON_VIEWED, { application_id: t });
    }, [t]);
    let i = a.useCallback(() => {
            (0, tQ.G)({ applicationId: t });
        }, [t]),
        s = a.useCallback(() => {
            (0, tQ.default)({ applicationId: t });
        }, [t]),
        l = a.useCallback(() => {
            (x.default.track(F.HAw.RTC_GAME_SHOP_BUTTON_CLICKED, { application_id: t }), s());
        }, [t, s]);
    return (0, r.jsx)(tb.A, {
        tooltipText: J.intl.string(J.t.vyaWs7),
        onClick: l,
        onMouseDown: i,
        icon: tm.ShopIcon,
        ref: n,
    });
}
var ne = n(428689),
    nt = n(409626),
    nn = n(692969),
    ni = n(202163),
    nr = n(475358),
    na = n(900797),
    ns = n(847374),
    nl = n(866665),
    no = n(152367),
    nd = n(123292),
    nu = n(939409);
function nc(e) {
    let { onClick: t, isPopoutOpen: n } = e,
        i = n ? na.ChevronSmallUpIcon : ns.ChevronSmallDownIcon;
    return (0, r.jsxs)(I.D, {
        className: nu.kL,
        onClick: t,
        "aria-expanded": n,
        children: [
            (0, r.jsx)(B.E, {
                className: nu.P_,
                variant: "body-xs/medium",
                color: "none",
                children: J.intl.string(J.t.jfrLLb),
            }),
            (0, r.jsx)(i, { className: nu.Kk, size: "xxs", color: "currentColor", "aria-hidden": !0 }),
        ],
    });
}
var n_ = n(734066),
    nE = n(424739),
    nf = n(707116),
    nA = n(28863),
    nh = n(793574),
    nI = n(780964),
    np = n(766075),
    nm = n(271597),
    ng = n(984951);
let nT = [f.M.AUTOCLIPPING_EARLY_ACCESS_FIRST_CALL_EDUCATION],
    nS = [];
function nN(e) {
    let { targetElementRef: t } = e,
        { value: n } = (0, tM.U)(),
        i = (0, E.bG)([ta.default], () => (0, n_.qj)(ta.default.getCurrentUser())),
        a = "off" === n,
        { isQuestBarEmpty: s } = (0, M.c9)();
    return s && !__OVERLAY__ && ("auto" === n || (a && i)) ? (0, r.jsx)(nC, { targetElementRef: t, isOff: a }) : null;
}
function nC(e) {
    let { targetElementRef: t, isOff: n } = e,
        i = (0, nE.H)("ClipsFirstCallEducationPopover"),
        { analyticsLocations: a } = (0, ec.Ay)(nh.A.CLIPS_FIRST_CALL_EDUCATION_POPOVER),
        [s, l] = (0, eR.kn)(i ? nT : nS, { bypassAutoDismiss: !0 });
    if (null == s) return null;
    function o() {
        (l(ed.i.INDIRECT_ACTION), (0, np.openUserSettings)(nI.WebUserSettings.CLIPS_PANEL));
    }
    let d = n
        ? {
              title: J.intl.string(ng.default["+ASaTr"]),
              body: J.intl.string(ng.default.VJdv2W),
              action: {
                  text: J.intl.string(ng.default.lAMNaO),
                  onClick: function () {
                      (l(ed.i.TAKE_ACTION), requestAnimationFrame(() => t.current?.click()));
                  },
              },
          }
        : {
              title: J.intl.string(ng.default.OyFpJy),
              body: [
                  J.intl.format(ng.default.I0bdwM, {
                      settingsHook: (e, t) => (0, r.jsx)(nA.Anchor, { onClick: o, children: e }, t),
                  }),
              ],
              action: {
                  text: J.intl.string(ng.default.AshjCb),
                  variant: "secondary",
                  onClick: function () {
                      (l(ed.i.TAKE_ACTION), (0, nm.p)({ analyticsLocations: a }));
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
var nO = n(37595),
    nR = n(395771),
    ny = n(455426),
    nL = n(207228),
    nb = n(887287),
    nD = n(532624),
    nv = n(350535),
    nP = n(215380),
    nM = n(369409);
let nU = [f.M.AUTOCLIPPING_EARLY_ACCESS_RTC_NUDGE_ACKNOWLEDGMENT],
    nw = [];
function nG() {
    let e = a.useRef(null),
        [t, i] = a.useState(!1),
        { value: s } = (0, tM.U)(),
        o = (0, E.bG)([ta.default], () => (0, n_.qj)(ta.default.getCurrentUser())),
        d = (0, nf.Y)(),
        u = (0, nf.T)(),
        c = o ? ("off" === s ? ng.default.RfYFQu : "manual" === s ? ng.default.iHA2eT : null) : null,
        [_, A] = (0, eR.kn)(__OVERLAY__ || null == c ? nw : nU, { bypassAutoDismiss: !0 }),
        h = _ === f.M.AUTOCLIPPING_EARLY_ACCESS_RTC_NUDGE_ACKNOWLEDGMENT && null != c ? J.intl.string(c) : null;
    function p() {
        return (0, r.jsx)(nr.e, { shortcut: u, className: l()(nM.oH, nM.m8), keyClassName: nM.Bj }, "shortcut");
    }
    let m = d;
    u.length > 0 && "auto" === s
        ? (m = (0, r.jsxs)(r.Fragment, {
              children: [
                  J.intl.string(ng.default["6ZXEjB"]),
                  (0, r.jsx)("span", { className: nM.YW, "aria-hidden": !0, children: "\xb7" }),
                  p(),
              ],
          }))
        : u.length > 0 &&
          "manual" === s &&
          (m = (0, r.jsxs)(r.Fragment, {
              children: [
                  (0, r.jsx)("span", {
                      className: nM.zV,
                      children: J.intl.format(ng.default.Dd1dUI, { shortcut: u, shortcutHook: p }),
                  }),
                  (0, r.jsx)("span", { className: nM.hl, children: J.intl.string(ng.default.ms4ibY) }),
              ],
          }));
    let g = t ? na.ChevronSmallUpIcon : ns.ChevronSmallDownIcon;
    return (0, r.jsxs)("div", {
        className: nM.ON,
        children: [
            (0, r.jsx)(nl.m, {
                text: J.intl.string(ng.default.Hxldbz),
                shouldShow: !t,
                children: (0, r.jsx)(I.D, {
                    innerRef: e,
                    onClick: function (e) {
                        (null != h && A(ed.i.TAKE_ACTION),
                            i(!0),
                            (0, tL.L3)(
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
                    className: l()(nM.d4, { [nM.pS]: t }),
                    children:
                        null != h
                            ? (0, r.jsx)(B.E, {
                                  variant: "body-xs/medium",
                                  color: "text-link",
                                  className: nM.UX,
                                  tag: "div",
                                  children: h,
                              })
                            : (0, r.jsxs)(r.Fragment, {
                                  children: [
                                      (0, r.jsx)(B.E, {
                                          variant: "body-xs/medium",
                                          color: "none",
                                          className: nM.UX,
                                          tag: "div",
                                          children: m,
                                      }),
                                      (0, r.jsx)(g, {
                                          size: "xxs",
                                          color: "currentColor",
                                          className: nM.ql,
                                          "aria-hidden": !0,
                                      }),
                                  ],
                              }),
                }),
            }),
            (0, r.jsx)(nN, { targetElementRef: e }),
        ],
    });
}
function nx(e) {
    let { legacyHint: t } = e;
    return (0, nE.H)("autoclips_ea:rtc_mode_row") ? (0, r.jsx)(nG, {}) : t;
}
function nk(e) {
    let { isCurrentlyRunningGame: t, gamePid: n, onClickNotSharing: i, isSharingPopoutOpen: a } = e,
        s = (0, E.bG)([nD.Ay], () => nD.Ay.getKeybindForAction(F.hCu.SAVE_CLIP)),
        o = null != s && s.shortcut.length > 0 ? nv.dI(s.shortcut, !0) : null,
        d = (0, tv.E)(),
        u = (0, n_.W1)(),
        c = U.tz.useSetting(),
        _ = (0, E.bG)([G.A], () => G.A.getStatus()),
        f = !__OVERLAY__ && (!c || _ === F.clD.INVISIBLE),
        A = d && t && null != o,
        h = (0, E.bG)([nR.A, ew.Ay, nb.A], () => {
            let e = nR.A.getCapturingApp(),
                t = (0, nO.V)(ew.Ay, nb.A);
            return null == e || null == n || t?.windowHandle == null || t.pid !== n ? null : e;
        });
    if (t) {
        if (null != h)
            return (0, r.jsxs)(B.E, {
                variant: "body-xs/medium",
                color: "text-subtle",
                className: l()(nM.En, nM.ef),
                tag: "div",
                children: [
                    (0, r.jsx)(no.MagicWandIcon, {
                        size: "xxs",
                        color: "currentColor",
                        className: nM.MY,
                        "aria-hidden": !0,
                    }),
                    (0, r.jsx)("span", {
                        className: nM.us,
                        children: J.intl.format(nP.default["Q/RPC2"], { appName: h.appName }),
                    }),
                    (0, r.jsx)(nd.Q, {
                        text: J.intl.string(nP.default.VIjH42),
                        "aria-label": J.intl.formatToPlainString(nP.default["Tl/1iM"], { appName: h.appName }),
                        textVariant: "body-xs/medium",
                        variant: "secondary",
                        onClick: () => {
                            (m.h.dispatch({
                                type: "CONJURE_DEVICE_PERMISSIONS_RESET",
                                applicationId: h.appId,
                                permissions: ["screen_capture"],
                            }),
                                (0, ny.s)(),
                                (0, nL.ik)());
                        },
                    }),
                ],
            });
        if (f) return (0, r.jsx)(nc, { onClick: i, isPopoutOpen: a });
        let e = A
            ? (0, r.jsx)(B.E, {
                  variant: "body-xs/medium",
                  color: "text-subtle",
                  className: nM.En,
                  tag: "div",
                  children: J.intl.format(ng.default.ESZwQX, {
                      keybind: o,
                      keybindHook: () => (0, r.jsx)(nr.e, { shortcut: o, className: nM.oH, keyClassName: nM.Bj }),
                  }),
              })
            : null;
        return !__OVERLAY__ && u ? (0, r.jsx)(nx, { legacyHint: e }) : e;
    }
    return (0, r.jsx)(B.E, { variant: "body-xs/medium", color: "text-subtle", children: J.intl.string(J.t.W4N1ru) });
}
var nF = n(450173);
function nB(e) {
    let { name: t, applicationId: n } = e,
        i = (0, nn.A)({
            location: "ActivityPanelGameCard",
            applicationId: n,
            source: nt.GameProfileSources.RtcPanel,
            trackEntryPointImpression: !0,
        });
    return (0, r.jsx)(I.D, {
        onClick: i,
        className: l()(null != i && nF.On),
        children: (0, r.jsx)(tc.A, { className: nF.mO, children: t }),
    });
}
function nV(e) {
    let { gameRecord: t, application: n, game: i, showLiveBadge: a, ref: s } = e;
    return (0, r.jsxs)("div", {
        className: nF.f9,
        children: [
            (0, r.jsx)(eH.A, { className: nF.Gt, game: t ?? n, pid: i?.pid, ref: s }),
            a ? (0, r.jsx)(ne.VideoIcon, { size: "md", color: "currentColor", className: nF.it }) : null,
        ],
    });
}
function nH(e) {
    let { name: t, gameRecord: n, application: i, game: a, isStreaming: s, ref: l } = e,
        o = (0, nn.A)({
            location: "ActivityPanelGameCardIcon",
            applicationId: i?.id,
            source: nt.GameProfileSources.RtcPanel,
            trackEntryPointImpression: !1,
        }),
        d = null != o,
        u = (0, r.jsx)(nV, { gameRecord: n, application: i, game: a, showLiveBadge: s && !d, ref: l });
    return d
        ? (0, r.jsx)(I.D, {
              onClick: o,
              className: nF.Ow,
              "aria-label": J.intl.formatToPlainString(J.t["8QLQB+"], { gameName: t ?? "" }),
              children: u,
          })
        : u;
}
function nj(e) {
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
        { gameRecord: p } = (0, ni.Ay)(d?.id),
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
            className: nF.cm,
            children: [
                (0, r.jsx)(nH, { name: m, gameRecord: p, application: d, game: u, isStreaming: o, ref: A }),
                (0, r.jsx)(eu, {
                    popoutTargetRef: h,
                    isForceShowSharingPopout: _,
                    setIsForceShowSharingPopout: f,
                    hidePopout: !I,
                    children: (0, r.jsxs)("div", {
                        className: nF.pq,
                        children: [
                            null != m ? (0, r.jsx)(nB, { name: m, applicationId: d?.id }) : null,
                            (0, r.jsx)(nk, {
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
var nW = n(5867);
let nY = {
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
var nK = n(534952),
    n$ = n(731854),
    nz = n(639341),
    nX = n(821095),
    nq = n(268920),
    nQ = n(633217);
function nJ(e) {
    if (null != e.conjureProjectId)
        return (0, r.jsx)(eC.A, {
            applicationId: e.id,
            name: e.name,
            glyphSize: (0, eN.w)(32).glyphSize,
            className: l()(nX.Gt, nX.Ps),
        });
}
function nZ(e) {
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
        { data: f, isLoading: I } = (0, eW.I)(i?.getCanonicalGameId()),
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
    s && (S = J.intl.string(nz.default["2cOIOr"]));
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
            (T = J.intl.formatToPlainString(nz.default.dPuaZE, { applicationName: p.name })),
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
function n0(e) {
    let t,
        { incentivizedAccountLinkingRewarded: n, markAsDismissed: i, accountLinkUpsellTargetRef: a } = e,
        s = J.intl.string(J.t.MxAlrB),
        l = J.intl.string(J.t["/UTTEg"]),
        o = [
            {
                text: J.intl.string(J.t.aRIFWD),
                onClick: () => {
                    (i(ed.i.TAKE_ACTION), window.open(tl.A.getArticleURL(F.MVz.IN_GAME_FEATURES), "_blank"));
                },
            },
        ];
    return (
        n &&
            ((s = J.intl.string(nz.default.ublzTG)),
            (l = J.intl.string(nz.default.JgM2xu)),
            (t = { type: "video", src: nQ.A, fallbackImageSrc: nq.A, aspectRatio: "2/1", loop: !0 })),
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
function n1(e) {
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
function n2(e) {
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
                isEligible: null != nK.ji.find((e) => e.applicationId === n?.id) && null != t,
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
            return (0, r.jsx)(nZ, {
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
            return (0, r.jsx)(n0, {
                incentivizedAccountLinkingRewarded: N,
                markAsDismissed: n,
                accountLinkUpsellTargetRef: E,
            });
        case 2:
            return (0, r.jsx)(n1, {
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
                (0, r.jsx)(eP, {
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
let n3 = (0, N.A)(function (e) {
    let { message: t } = e;
    return (0, r.jsx)(tu.A, { children: t });
});
function n6(e) {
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
                ((0, e5.gV)(a.type) &&
                    T.A.selectParticipant(
                        a.id,
                        (0, ep.Qt)({ applicationId: i.applicationId, instanceId: i.compositeInstanceId }),
                    ),
                (0, e5.pQ)(a.type) && (0, y.gk)(nW.Gd.PANEL)));
    }
    null != l && null != a
        ? ((t = F.BVt.CHANNEL(l.id, a.id)), (A = `${A} / ${l.name}`))
        : null != a && (t = F.BVt.CHANNEL(F.ME, a.id));
    let I = (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eH.A, { className: nX.Gt, game: n, size: eH.M.SMALL, ref: c, unknownGameIconFallback: nJ(n) }),
            (0, r.jsx)(eu, {
                popoutTargetRef: _,
                isForceShowSharingPopout: o,
                setIsForceShowSharingPopout: u,
                children: (0, r.jsxs)("div", {
                    className: nX.pq,
                    children: [
                        (0, r.jsx)(eq.A, {
                            href: t,
                            onClick: function () {
                                (h(), E && m.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" }));
                            },
                            children: (0, r.jsx)(tc.A, { className: nX._W, children: n.name }),
                        }),
                        null != a && (0, e5.pQ)(a.type)
                            ? (0, r.jsx)(eq.A, {
                                  href: t,
                                  onClick: h,
                                  children: (0, r.jsx)(tu.A, { className: nX.Ix, children: A }),
                              })
                            : (0, r.jsx)(n3, { timestamps: f }),
                    ],
                }),
            }),
        ],
    });
    return (0, r.jsx)("div", { className: nX.cm, children: I });
}
function n4(e) {
    let { frame: t, application: n, accountLinkUpsellTargetRef: i, isActivityPopoutOpen: s } = e,
        l = a.useMemo(() => ({ start: t.data.connectedSince }), [t.data.connectedSince]),
        o = (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(eH.A, {
                    className: nX.Gt,
                    game: n,
                    size: eH.M.SMALL,
                    ref: i,
                    unknownGameIconFallback: nJ(n),
                }),
                (0, r.jsxs)("div", {
                    className: nX.pq,
                    children: [
                        (0, r.jsx)(I.D, {
                            onClick: function () {
                                if (s) return void m.h.dispatch({ type: "ACTIVITY_POPOUT_WINDOW_OPEN" });
                                if (t.intent !== t1.sV.MAIN) {
                                    let e = (0, ey.A)(t.surface);
                                    null != e && (0, e4.pX)(F.BVt.CHANNEL((0, eL.A)(t.surface) ?? F.ME, e));
                                    return;
                                }
                                eb.A.updateFrameLayoutMode({ frameId: t.id, layoutMode: t1.y0.FOCUSED });
                            },
                            onMouseDown: (e) => {
                                e.stopPropagation();
                            },
                            className: nX.rB,
                            children: (0, r.jsx)(tc.A, { className: nX._W, children: n.name }),
                        }),
                        (0, r.jsx)(n3, { timestamps: l }),
                    ],
                }),
            ],
        });
    return (0, r.jsx)("div", { className: nX.cm, children: o });
}
function n5(e) {
    let { streamMetadata: t, accountLinkUpsellTargetRef: n, streamQualityIndicator: i } = e,
        { title: a, sanitizedTitle: s } = (0, e$.A)(t);
    return (0, r.jsxs)("div", {
        className: nX.cm,
        ref: n,
        children: [
            (0, r.jsx)(ez.A, { title: s, icon: t?.sourceIcon }),
            (0, r.jsxs)("div", {
                className: nX.pq,
                children: [
                    (0, r.jsx)(tc.A, { children: a }),
                    null != i &&
                        (0, r.jsxs)("div", {
                            className: nX.qi,
                            children: [
                                (0, r.jsx)(p.NitroWheelIcon, { size: "xxs", color: eO.k0.PREMIUM_TIER_2 }),
                                (0, r.jsx)(e6, { className: nX.s, variant: "footnote/semibold", children: i }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
let n8 = (0, C.A)(function (e) {
    let { analyticsContext: t, className: n } = e,
        i = a.useRef(null),
        s = a.useRef(null),
        o = a.useRef(null),
        d = (0, E.bG)([e8.default], () => e8.default.getId()),
        u = (0, E.bG)([ew.Ay, ts.A], () => (0, eX.A)(ew.Ay, ts.A)),
        { enabled: A } = eU.useConfig({ location: "ActivityPanelGameCard" }),
        { previouslyRunningGame: h, isWithinThreshold: I } = (function () {
            let [e, t] = (0, a.useState)(Date.now()),
                n = (0, E.bG)([eB], () => eB.getLastPreviouslyRunningGame());
            if (
                ((0, a.useEffect)(() => {
                    if (null == n || Date.now() - n.endedAt >= eV) return;
                    let e = setTimeout(
                        () => {
                            t(Date.now());
                        },
                        n.endedAt + eV - Date.now(),
                    );
                    return () => clearTimeout(e);
                }, [n]),
                null == n)
            )
                return { previouslyRunningGame: null, isWithinThreshold: !1 };
            let i = e - n.endedAt;
            return { previouslyRunningGame: n, isWithinThreshold: i < eV };
        })(),
        p = (0, E.bG)([tr.Ay, e7.A], () => e7.A.getChannel(tr.Ay.getVoiceChannelId())),
        m = (0, E.bG)([L.Ay], () => L.Ay.getConnectedActivityChannelId()),
        g = (0, E.bG)([e7.A], () => e7.A.getChannel(m)),
        T = (0, E.bG)([te.A], () => te.A.getGuild(g?.guild_id)),
        [S, N] = (0, E.yK)([e0.A], () => [e0.A.getCurrentUserActiveStream(), e0.A.getStreamerActiveStreamMetadata()]),
        C = (0, E.bG)([L.Ay], () => L.Ay.getCurrentEmbeddedActivity()),
        R = g?.type === F.rbe.GUILD_SPACE ? null : C,
        y = (0, E.bG)([eD.A, eh.A, eS.Ay], () => {
            let e = (0, t1.ny)(eD.A.getMainFrame());
            return null != e && (0, eT.A)(e) ? null : e;
        }),
        v = (0, E.bG)([te.A, tt.A], () => null == p || eY.vz(p, te.A, tt.A, !1)),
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
        w = td.useConfig({ location: "ActivityPanelGameCard" }),
        G = null != u && !(0, to.uF)() && w.enabled,
        k = (0, E.bG)([D.Ay], () => (0, eK.A)(D.Ay) && ((0, to.uF)() || G), [G]) || U,
        B = (0, E.bG)([tn.A], () => (null != d ? tn.A.findActivity(d, (e) => e.type === _.$.PLAYING) : null)),
        V = null != S && S.ownerId === d && S.state !== F.XYD.ENDED,
        H = (0, E.bG)([ta.default, ti.A], () => (null != g ? (0, eg.m1)(g, ta.default, ti.A) : void 0)),
        j = (function () {
            let { resolution: e, fps: t } = (0, E.cf)([eZ.A], () => eZ.A.getState()),
                n = (0, E.bG)([e0.A], () => e0.A.getCurrentUserActiveStream()?.guildId),
                i = (0, eJ.A)("useStreamQualityIndicator", n, e, t);
            if (i !== e2.on.RESOLUTION_720 || t === e2.kn.FPS_60) return `${(0, e2.zr)(i)} ${(0, e1.Bs)(t)}`;
        })(),
        [W, Y] = a.useState(!1),
        K = (0, E.bG)([eQ.A], () => eQ.A.getWindowOpen(F.MLl.ACTIVITY_POPOUT)),
        { parentAnalyticsLocation: $, analyticsLocations: z } = (0, ec.Ay)(),
        {
            hasAlreadyLinked: X,
            canStartAuthorization: q,
            connectionApp: Q,
            startAuthorization: J,
        } = (0, ef.RD)(P, { allowedFlows: [tZ._M.RPC, tZ._M.WEB] }),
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
            return null != e ? nY[e] : void 0;
        }, [u?.id, h?.id]),
        es = (0, E.bG)([e9.A], () => null != ea && e9.A.isMember(ea), [ea]),
        el = A && null != ea && !es && (null != u || I) ? ea : void 0,
        eo = !(0, E.bG)([D.Ay], () => D.Ay.supports(n$.O5.VIDEO)) && ((0, to.uF)() || G),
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
                { shouldShow: h, markAsDismissed: I } = (0, ej.D3)({
                    application: t,
                    disabled: !A,
                    dismissibleContent: f.M.GAME_ACCOUNT_LINK_RECURRING_UPSELL,
                    dismissibleContentGroupName: ed.m.ACCOUNT_NAME_ZONE,
                    bypassAutoDismiss: !0,
                    cooldownConfig: ej.Yb,
                }),
                p = !E && null != r && o,
                m = a.useMemo(() => {
                    if (E || h) return [];
                    let e = [];
                    return (
                        o && d && t6(t, n, i) && null == i && e.push(f.M.ACCOUNT_LINK_INVITE_FRIENDS),
                        null != u && t?.id != null && t?.name != null && e.push(f.M.JOIN_GAME_COMMUNITY_RTC_CTA),
                        e
                    );
                }, [n, t, E, d, i, u, o, h]),
                [g, T] = (0, eR.kn)(m, { groupName: ed.m.ACCOUNT_NAME_ZONE });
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
                return (0, r.jsx)(nj, {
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
                    : null != R && null != P && t6(P, B, R)
                      ? (0, r.jsx)(n6, {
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
                        ? (0, r.jsx)(n4, {
                              application: P,
                              accountLinkUpsellTargetRef: s,
                              frame: y,
                              isActivityPopoutOpen: K,
                          })
                        : V
                          ? (0, r.jsx)(n5, {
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
              className: l()(nX.nd, n),
              ref: i,
              children: (0, r.jsxs)("div", {
                  className: nX.rf,
                  children: [
                      em,
                      (0, r.jsx)(t4, {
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
                      (0, r.jsx)(n2, {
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
