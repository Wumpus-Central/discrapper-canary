n.d(t, { A: () => ru });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n.n(l),
    d = n(806163),
    u = n(837381),
    c = n(621466),
    _ = n(855986),
    E = n(52133),
    f = n(451988),
    A = n(646514),
    h = n(331322),
    I = n(312138),
    p = n(602853),
    m = n(821609),
    g = n(516521),
    T = n(951001),
    S = n(964486),
    N = n(260762),
    C = n(793574),
    O = n(688810),
    R = n(628983),
    y = n(529343),
    L = n(43105),
    b = n(192308),
    D = n(366056),
    v = n(862328),
    P = n(939249),
    M = n(941971),
    U = n(900848),
    w = n(550591),
    G = n(93776);
let x = function (e) {
    let { ref: t, ...n } = e,
        {
            id: a,
            onClick: l,
            onContextMenu: o,
            icon: d,
            selected: c,
            tooltip: _,
            upperBadge: E,
            lowerBadge: f,
            lowerBadgeSize: A,
            showPill: h = !0,
            className: I,
            "aria-label": p,
            children: m,
            onMouseEnter: g,
            onMouseLeave: T,
            onMouseDown: S,
        } = n,
        N = (0, u.Vd)(a),
        [C, O] = r.useState(!1),
        R = p ?? ("string" == typeof _ ? _ : void 0);
    return (0, i.jsxs)(U.c, {
        children: [
            h ? (0, i.jsx)(M.A, { overlay: !0, hovered: C, selected: c }) : null,
            (0, i.jsx)(w.A, {
                text: _,
                selected: c,
                children: (0, i.jsx)(v.Q, {
                    selected: !0,
                    upperBadge: E,
                    lowerBadge: f,
                    lowerBadgeSize: A,
                    children: (0, i.jsx)(P.D, {
                        innerRef: t,
                        onMouseEnter: () => {
                            (g?.(), O(!0));
                        },
                        onMouseLeave: () => {
                            (T?.(), O(!1));
                        },
                        onMouseDown: S,
                        className: s()(G.oZ, I, { [G.wH]: c || C }),
                        onClick: l,
                        "aria-label": R,
                        "aria-selected": c,
                        onContextMenu: o,
                        focusProps: { enabled: !1 },
                        ...N,
                        children: null != d && (0, i.jsx)(d, { className: G.sF, color: "currentColor" }),
                    }),
                }),
            }),
            m,
        ],
    });
};
var k = n(186111),
    F = n(103254),
    B = n(338803),
    V = n(532294),
    H = n(49999),
    j = n(276375),
    W = n(146587),
    Y = n(269640);
let K = { display: "contents", "--custom-checkpoint-primary": V.Kr };
function $() {
    let e = r.useRef(null),
        { visible: t, markAsDismissed: n } = (0, B.$L)("CheckpointGuildsBarEntrypoint"),
        a = (0, b.Rv)(),
        s = (0, _.bG)([k.A], () => k.A.hasLayers()),
        l = !a && !s;
    if (!t) return null;
    let o = () => {
        (0, F.D)(B.G5);
    };
    return (0, i.jsx)("div", {
        style: K,
        children: (0, i.jsx)(x, {
            id: "checkpoint-intro",
            ref: e,
            onClick: o,
            "aria-label": W.intl.string(j.default["8hclXY"]),
            tooltip: l ? void 0 : W.intl.string(j.default["8hclXY"]),
            icon: z,
            className: Y.H,
            children: (0, i.jsx)(L.A, {
                targetElementRef: e,
                shouldShow: l,
                position: "right",
                alignmentStrategy: "edge",
                align: "top",
                caretConfig: { align: "start" },
                graphic: { type: "image", src: "/assets/88d859762a7a6e23.webp", aspectRatio: "16/9" },
                title: W.intl.string(j.default.tgYaeZ),
                body: W.intl.string(j.default.BFc4lY),
                onRequestClose: () => n(H.i.USER_DISMISS),
                actions: [{ text: W.intl.string(j.default.UjtEWE), onClick: o }],
            }),
        }),
    });
}
function z() {
    return (0, i.jsx)(D.ExperimentalCheckpointIcon, { size: "md", color: "white" });
}
var X = n(499466),
    q = n(751841),
    Q = n(260498),
    J = n(827813),
    Z = n(972013),
    ee = n(233470),
    et = n(575675),
    en = n(717421);
let ei = { friction: 28, tension: 600 };
function er(e) {
    switch (e) {
        case "height":
        case "opacity":
            return { duration: 150, ...ei };
        case "scale":
            return { ...ei };
        default:
            throw Error(`getRailItemSpringConfig() - Invalid spring ${String(e)}`);
    }
}
var ea = n(268218);
let es = (0, ea.Fe)({
    createPromise: () =>
        Promise.all([
            n.e(792746),
            n.e(763096),
            n.e(288738),
            n.e(916758),
            n.e(356664),
            n.e(443643),
            n.e(741111),
            n.e(241232),
            n.e(626198),
            n.e(414712),
            n.e(127671),
            n.e(469853),
            n.e(381821),
            n.e(598264),
            n.e(732316),
            n.e(676821),
            n.e(736683),
            n.e(914454),
            n.e(801169),
            n.e(484482),
        ]).then(n.bind(n, 101726)),
    webpackId: 101726,
    name: "ConjureRailFolder",
});
function el(e) {
    let { shown: t } = e,
        n = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE),
        a = (0, p.r)(A.A.space.SPACE_XS),
        [s, l] = r.useState(t);
    t && !s && l(!0);
    let o = r.useRef(null),
        d = (function (e, t, n) {
            let [i, a] = r.useState(n);
            return (
                r.useLayoutEffect(() => {
                    let i = e.current;
                    if (!t || null == i) return;
                    let r = () => a(Math.max(i.offsetHeight, n));
                    r();
                    let s = new ResizeObserver(r);
                    return (s.observe(i), () => s.disconnect());
                }, [e, t, n]),
                i
            );
        })(o, s, n),
        [{ height: u, opacity: c, scale: _ }, E] = (0, en.z)(() => {
            let e = +!!t;
            return { height: e, opacity: e, scale: e, config: er };
        }, "respect-motion-settings");
    return (r.useEffect(() => {
        let e = !0,
            n = requestIdleCallback(
                async function () {
                    let n = +!!t;
                    (await E({ height: n, opacity: n, scale: n }), e && !t && l(!1));
                },
                { timeout: 500 },
            );
        return () => {
            ((e = !1), cancelIdleCallback(n));
        };
    }, [E, t]),
    s)
        ? (0, i.jsx)(et.animated.div, {
              style: {
                  opacity: c,
                  height: u.to([0, 1], [0, d]),
                  marginBottom: u.to([0, 1], [-a, 0]),
                  transform: _.to([0, 1], [0.5, 1]).to((e) => `scale(${e})`),
              },
              children: (0, i.jsx)("div", { ref: o, children: (0, i.jsx)(es, {}) }),
          })
        : null;
}
let eo = (0, ea.Fe)({
    createPromise: () =>
        Promise.all([
            n.e(611442),
            n.e(763096),
            n.e(288738),
            n.e(916758),
            n.e(356664),
            n.e(443643),
            n.e(741111),
            n.e(241232),
            n.e(626198),
            n.e(414712),
            n.e(583518),
            n.e(127671),
            n.e(528384),
            n.e(381821),
            n.e(570226),
            n.e(642761),
            n.e(676821),
            n.e(715992),
            n.e(605783),
            n.e(892332),
        ]).then(n.bind(n, 319558)),
    webpackId: 319558,
    name: "ConjurePinnedAppsRail",
});
var ed = n(749884);
n(321073);
var eu = n(67811),
    ec = n(27232),
    e_ = n(308528),
    eE = n(933958),
    ef = n(969151),
    eA = n(771640),
    eh = n(366811),
    eI = n(616356),
    ep = n(734057),
    em = n(309010),
    eg = n(977997),
    eT = n(661191),
    eS = n(181079),
    eN = n(5180),
    eC = n(863005),
    eO = n(152007),
    eR = n(458294),
    ey = n(576705),
    eL = n(217366),
    eb = n(543465),
    eD = n(428784),
    ev = n(451394),
    eP = n(597601),
    eM = n(834730),
    eU = n(983851),
    ew = n(183623),
    eG = n(323384),
    ex = n(866665),
    ek = n(104171),
    eF = n(63995),
    eB = n(597886),
    eV = n(287809),
    eH = n(607567),
    ej = n(403362),
    eW = n(652215),
    eY = n(785332);
function eK(e, t) {
    return 0 === t.length
        ? null
        : (0, i.jsxs)("div", {
              className: eY.nM,
              children: [
                  (0, i.jsx)(e, { className: eY.RI, color: "currentColor" }),
                  (0, i.jsx)(ek.Ay, { guildId: void 0, users: t, max: 6 }),
              ],
          });
}
function e$() {
    let e = (0, _.yK)([eS.A, ep.A], () =>
            eT.default
                .keys(eS.A.getFavoriteChannels())
                .map((e) => ep.A.getChannel(e))
                .filter(ej.Vq),
        ),
        t = e.map((e) => e.id),
        n = e.filter((e) => e.type === eW.rbe.GUILD_VOICE),
        r = e.filter((e) => e.type === eW.rbe.GUILD_STAGE_VOICE).map((e) => e.id),
        a = (0, _.yK)(
            [eH.Ay],
            () =>
                o().flatMap(n, (e) =>
                    eH.Ay.getVoiceStatesForChannel(e).map((e) => {
                        let { user: t } = e;
                        return t;
                    }),
                ),
            [n],
        ),
        s = (0, _.yK)([eF.A], () =>
            o().flatMap(r, (e) =>
                eF.A.getMutableParticipants(e, eB.ip.SPEAKER)
                    .filter((e) => e.type === eB.wY.VOICE)
                    .map((e) => {
                        let { user: t } = e;
                        return t;
                    }),
            ),
        ),
        l = (0, _.bG)([eF.A], () => {
            let e = 0;
            for (let t of r) e += eF.A.getParticipantCount(t, eB.ip.AUDIENCE);
            return e;
        }),
        d = (0, _.yK)(
            [eI.A],
            () =>
                eI.A.getAllApplicationStreams()
                    .filter((e) => t.includes(e.channelId))
                    .map((e) => e.ownerId),
            [t],
        ),
        u = (0, _.yK)(
            [eE.Ay],
            () => {
                let e = eE.Ay.getEmbeddedActivitiesByChannel(),
                    n = [];
                for (let i of t) n.push(...(e.get(i)?.flatMap((e) => Array.from(e.userIds)) ?? []));
                return n;
            },
            [t],
        ),
        c = (0, _.yK)([eV.default], () => u.map((e) => eV.default.getUser(e)), [u]),
        E = (0, _.yK)([eV.default], () => d.map((e) => eV.default.getUser(e)), [d]),
        f = eK(
            eU.VoiceNormalIcon,
            a.filter((e) => !d.includes(e.id) && !u.includes(e.id)),
        ),
        A =
            0 === s.length
                ? null
                : (0, i.jsxs)("div", {
                      className: eY.nM,
                      children: [
                          (0, i.jsx)(ev.StageIcon, { size: "lg", color: "currentColor", className: eY.RI }),
                          (0, i.jsx)(ek.Ay, { guildId: void 0, users: s, max: 3 }),
                          (0, i.jsxs)("div", {
                              className: eY.GZ,
                              children: [
                                  (0, i.jsx)(eP.HeadphonesIcon, { size: "xs", color: "currentColor" }),
                                  (0, i.jsx)(eM.E, {
                                      className: eY._I,
                                      color: "text-default",
                                      variant: "body-xs/medium",
                                      children: l,
                                  }),
                              ],
                          }),
                      ],
                  }),
        h = eK(
            ew.ScreenArrowIcon,
            E.filter((e) => null != e && !u.includes(e.id)),
        ),
        I = eK(eG.AppsIcon, c);
    return (0, i.jsxs)(i.Fragment, { children: [A, f, h, I] });
}
function ez() {
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: s()(eY.nM, eY.Dl),
                children: (0, i.jsx)("span", { className: s()(eY.cN, eY.NT), children: W.intl.string(W.t.wMWyci) }),
            }),
            (0, i.jsx)(e$, {}),
        ],
    });
}
function eX(e) {
    let { "aria-label": t = !1, children: n } = e,
        a = r.useMemo(
            () =>
                (0, i.jsx)(eM.E, {
                    variant: "body-md/semibold",
                    color: "text-default",
                    className: eY.A_,
                    children: (0, i.jsx)(ez, {}),
                }),
            [],
        );
    return (0, i.jsx)(ex.m, {
        __unsupportedReactNodeAsText: a,
        hideOnClick: !0,
        spacing: 12,
        position: "right",
        "aria-label": !1 === t ? void 0 : t,
        asContainer: !0,
        children: n,
    });
}
var eq = n(195572);
let eQ = { analyticsSource: { page: eW.liQ.GUILD_CHANNEL, section: eW.JJy.CHANNEL_LIST, object: eW.ZSU.CHANNEL } };
function eJ() {
    let e,
        t,
        n,
        a,
        s,
        l,
        o,
        d,
        c,
        E,
        f,
        A,
        h = (0, u.Vd)("favorites"),
        [I, p] = r.useState(!1),
        m = (0, eD.$)("favorite-server-context"),
        { favoriteGuildMuted: g, favoriteChannels: T } = (0, _.cf)([eS.A], () => ({
            favoriteChannels: eS.A.getFavoriteChannels(),
            favoriteGuildMuted: eS.A.favoriteGuildMuted,
        })),
        S = (0, _.bG)([em.Ay], () => em.Ay.getChannelId(eW.YYv)),
        N = (0, _.bG)([ep.A], () => ep.A.getChannel(S)),
        C = (0, eh.A)((e) => e.guildId),
        O = (0, eN.ai)(C),
        { badge: R, unread: y } = (0, _.cf)([eC.A, ep.A, eR.default, eO.A, ey.A, eL.Ay, eb.Ay], () => {
            let e = eT.default.keys(T),
                t = new Set();
            return e.reduce(
                (e, n) => {
                    let i = ep.A.getChannel(n),
                        r = i?.getGuildId(),
                        a = eL.Ay.getMentionCount(n);
                    if (
                        (t.has(n) || (t.add(n), (e.badge = e.badge + a)),
                        (e.unread = e.unread || (eL.Ay.hasUnread(n) && eR.default.shouldCountChannelUnread(i, a))),
                        null != r)
                    ) {
                        let i = eC.A.getActiveJoinedRelevantThreadsForParent(r, n);
                        for (let n in i) {
                            let i = eL.Ay.getMentionCount(n);
                            t.has(n) || (t.add(n), (e.badge += i));
                            let r = ep.A.getChannel(n);
                            e.unread = e.unread || (eL.Ay.hasUnread(n) && eR.default.shouldCountChannelUnread(r, i));
                        }
                    }
                    return e;
                },
                { badge: 0, unread: !1 },
            );
        }),
        L =
            ((t = null != (e = (0, _.bG)([em.Ay], () => em.Ay.getVoiceChannelId())) && null != T[e]),
            (n = (0, _.bG)([eI.A], () => {
                if (!t) return !1;
                let e = eI.A.getCurrentUserActiveStream();
                return null != e && null != T[e.channelId];
            })),
            (a = (0, _.bG)([eI.A], () => eI.A.getAllApplicationStreams().some((e) => null != T[e.channelId]))),
            (s = (0, _.bG)([eg.A], () => t && null != e && eg.A.hasVideo(e), [t, e])),
            (l = (0, _.yK)([eE.Ay], () =>
                eT.default.keys(T).reduce((e, t) => (e.push(...eE.Ay.getEmbeddedActivitiesForChannel(t)), e), []),
            )),
            (o = (0, _.bG)([eE.Ay], () =>
                Array.from(eE.Ay.getSelfEmbeddedActivities().values()).some((e) => {
                    let { location: t } = e,
                        n = (0, ef.H)(t);
                    return null != n && null != T[n];
                }),
            )),
            (d = l.length > 0),
            (c = !1),
            (E = !1),
            (f = !1),
            (A = !1),
            t ? ((c = !s), (E = s), (f = n), (A = o)) : ((f = a), (A = d)),
            (0, eA.oi)({ audio: c, video: E, screenshare: f, liveStage: !1, isCurrentUserConnected: t, activity: A })),
        b = R > 0 ? (0, eA.wN)(R) : null;
    return (0, i.jsxs)(U.c, {
        children: [
            (0, i.jsx)(M.A, { overlay: !0, selected: O, hovered: I, unread: y && !g }),
            (0, i.jsx)(eX, {
                children: (0, i.jsx)(v.Q, {
                    selected: !0,
                    upperBadge: L,
                    lowerBadge: b,
                    children: (0, i.jsx)("div", {
                        children: (0, i.jsx)(eu.j, {
                            ...h,
                            ariaLabel: W.intl.formatToPlainString(W.t["/uzRss"], {
                                guildName: W.intl.string(W.t.wMWyci),
                                mentions: R,
                            }),
                            "aria-selected": O,
                            to: { pathname: eW.BVt.CHANNEL(eW.YYv, S), state: eQ },
                            selected: O || I,
                            onMouseEnter: () => p(!0),
                            onMouseLeave: () => p(!1),
                            onMouseDown: function () {
                                null != N && e_.default.preload(N.guild_id, N.id);
                            },
                            onContextMenu: m,
                            children: (0, i.jsx)(ec.StarIcon, {
                                size: "custom",
                                color: "currentColor",
                                className: eq.w,
                                width: 20,
                                height: 20,
                            }),
                        }),
                    }),
                }),
            }),
        ],
    });
}
var eZ = n(554146),
    e0 = n(263775),
    e1 = n(185951),
    e2 = n(533129),
    e3 = n(837057),
    e6 = n(488995),
    e4 = n(724773),
    e5 = n(768942);
function e8(e, t, n) {
    let i = t.getBoundingClientRect(),
        r = n.getBoundingClientRect();
    if (Math.min(i.bottom, r.bottom) - Math.max(i.top, r.top) >= 0.5 * i.height) {
        let t = e.offsetParent?.getBoundingClientRect().top ?? 0;
        ((e.style.top = `${i.top - t}px`), (e.style.bottom = "auto"));
    } else (e.style.removeProperty("top"), e.style.removeProperty("bottom"));
}
function e7(e) {
    let { discoverButtonRef: t, scrollerRef: n, onClick: a, onRequestClose: s } = e,
        {
            anchorRef: l,
            handleAnchorRef: o,
            isAnchorPositioned: d,
        } = (function (e, t) {
            let n = r.useRef(null),
                [i, a] = r.useState(!1),
                s = r.useCallback(
                    (i) => {
                        n.current = i;
                        let r = e.current,
                            s = t.current?.getScrollerNode();
                        null != i && null != r && null != s && (e8(i, r, s), a(!0));
                    },
                    [e, t],
                );
            return (
                r.useLayoutEffect(() => {
                    let r = n.current,
                        a = e.current,
                        s = t.current?.getScrollerNode();
                    if (!i || null == r || null == a || null == s) return;
                    let l = () => e8(r, a, s),
                        o = new ResizeObserver(() => {
                            let e = r.getBoundingClientRect().top;
                            (l(), r.getBoundingClientRect().top !== e && window.dispatchEvent(new Event("resize")));
                        });
                    for (let e of (o.observe(s), s.children)) o.observe(e);
                    return (
                        s.addEventListener("scroll", l, { passive: !0 }),
                        window.addEventListener("resize", l),
                        () => {
                            (o.disconnect(),
                                s.removeEventListener("scroll", l),
                                window.removeEventListener("resize", l));
                        }
                    );
                }, [i, e, t]),
                { anchorRef: n, handleAnchorRef: s, isAnchorPositioned: i }
            );
        })(t, n),
        u = r.useCallback(() => {
            ((0, e2.WL)({ source: e6.st.GAMES_TAB_COACHMARK }),
                (0, e3.transitionToGlobalDiscovery)({ tab: e6.GlobalDiscoveryTab.GAMES }),
                a());
        }, [a]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: o, className: e5.Y }),
            d
                ? (0, i.jsx)(L.A, {
                      targetElementRef: l,
                      position: "right",
                      alignmentStrategy: "edge",
                      align: "bottom",
                      caretConfig: { align: "end" },
                      title: W.intl.string(e4.default.fr7A8J),
                      body: W.intl.string(e4.default.d52k7Y),
                      graphic: {
                          type: "image",
                          src: "https://cdn.discordapp.com/assets/content/7cac91fa7947d949e265315fad6d550d743b3e422de7c61a36bdf58228e55903.svg",
                      },
                      actions: [{ text: W.intl.string(W.t.RzWDqY), variant: "primary", onClick: u }],
                      onRequestClose: s,
                  })
                : null,
        ],
    });
}
var e9 = n(633965),
    te = n(857071),
    tt = n(851109),
    tn = n(72314),
    ti = n(543897),
    tr = n(696451),
    ta = n(71393),
    ts = n(711014),
    tl = n(723702),
    to = n(757780),
    td = n(263715),
    tu = n(967198),
    tc = n(173860),
    t_ = n(111267),
    tE = n(383394),
    tf = n(131677),
    tA = n(73153);
let th = {};
class tI extends _.Ay.PersistedStore {
    static displayName = "ViewHistoryStore";
    static persistKey = "ViewHistoryStore";
    initialize(e) {
        null != e &&
            Object.keys(e).forEach((t) => {
                "number" == typeof e[t] && (th[t] = e[t]);
            });
    }
    getState() {
        return th;
    }
    hasViewed(e) {
        return null != th[e];
    }
}
let tp = new tI(tA.h, {
    VIEW_HISTORY_MARK_VIEW: function (e) {
        let { key: t } = e;
        th[t] = Date.now();
    },
});
var tm = n(531685),
    tg = n(583613);
let tT = "app-download-item",
    tS = "add-server-item";
function tN() {
    return !1;
}
function tC(e) {
    let t = eR.default.getMutableGuildStates();
    return (
        (e === eW.sFm.SERVER_DISCOVERY_BADGE && !tp.hasViewed(eW.sFm.SERVER_DISCOVERY_BADGE)) ||
        (e !== tT && e !== tS && t[e ?? "null"]?.highImportanceMentionCount > 0)
    );
}
let tO = (0, tg.L_)((e, t, n) => ["null", ...t, ...e, tS, eW.sFm.E3_SERVER_DISCOVERY_BADGE, tT]);
function tR(e) {
    let { ref: t, ...n } = e,
        r = (0, _.yK)([ts.Ay, tf.A, eR.default], () =>
            tO(ts.Ay.getGuildFolders(), tf.A.getUnreadPrivateChannelIds(), eR.default.getStoreChangeSentinel()),
        ),
        a = (0, _.bG)([tm.A], () => tm.A.isFocused()),
        s = (0, _.bG)([tE.A], () => tE.A.getExpandedFolders()),
        { colors: l, onCalculate: o } = (0, t_.A)("guild", n.onCalculate);
    return (0, i.jsx)(tc.A, {
        ...n,
        ref: t,
        items: r,
        isUnread: tN,
        textUnread: W.intl.string(W.t.y2b7CA),
        textMention: W.intl.string(W.t.y2b7CA),
        isMentioned: tC,
        animate: a,
        expandedFolders: s,
        mentionColor: l?.background,
        mentionTextColor: l?.text,
        onCalculate: o,
    });
}
n(667532);
var ty = n(628274),
    tL = n(587895),
    tb = n(373766),
    tD = n(495867),
    tv = n(778712),
    tP = n(812993),
    tM = n(442433),
    tU = n(620982),
    tw = n(571694),
    tG = n(47167),
    tx = n(598104),
    tk = n(976860),
    tF = n(114129),
    tB = n(297334),
    tV = n(812020),
    tH = n(907459),
    tj = n(994500),
    tW = n(145408);
let tY = (0, n(400845).Ay)({
    kind: "user",
    name: "2026-10-guild-tooltip-lazy-content",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function tK(e) {
    let t = tY.useConfig({ location: e }).enabled,
        [n, i] = r.useState(!1),
        [a] = r.useState(() => new f.Ep());
    return (
        r.useEffect(() => () => a.stop(), [a]),
        {
            isOpen: n,
            shouldRenderRichContent: !t || n,
            handleTooltipShow: r.useCallback(() => {
                (a.stop(), i(!0));
            }, [a]),
            handleTooltipHide: r.useCallback(() => {
                a.start(300, () => i(!1));
            }, [a]),
        }
    );
}
function t$(e) {
    let { icon: t, users: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsxs)("div", {
              className: eY.nM,
              children: [
                  (0, i.jsx)(t, { className: eY.RI, color: "currentColor" }),
                  (0, i.jsx)(ek.Ay, { users: n, max: 6 }),
              ],
          });
}
function tz(e) {
    let { muteConfig: t, className: n } = e;
    return t?.end_time == null
        ? (0, i.jsx)(eM.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              className: n,
              children: W.intl.string(W.t.fpKdS1),
          })
        : (0, i.jsx)(tW.A, { muteConfig: t, className: n });
}
function tX(e) {
    let t,
        n,
        a,
        l,
        o,
        d,
        u,
        c,
        E,
        f,
        A,
        h,
        I,
        { channel: p } = e,
        m = p.id,
        {
            activityUsers: g,
            streamUsers: T,
            voiceUsers: S,
        } = ((t = p.id),
        (n = (0, _.bG)([tj.A], () => tj.A.getBlockedOrIgnoredIDs())),
        (a = (0, _.bG)([tV.A], () => tV.A.getUserAffinitiesMap(), [])),
        (l = (0, _.yK)(
            [eE.Ay, eV.default],
            () =>
                eE.Ay.getEmbeddedActivitiesForChannel(t)
                    .flatMap((e) => Array.from(e.userIds))
                    .map((e) => eV.default.getUser(e)),
            [t],
        )),
        (o = r.useMemo(() => (0, tB.aw)(l, n), [l, n])),
        (d = r.useMemo(() => (0, tH.L)(o, a, "DirectMessageTooltip - activityUsers"), [o, a])),
        (u = (0, _.yK)(
            [eI.A, eV.default],
            () => {
                let e = eI.A.getAllApplicationStreamsForChannel(t)
                    .map((e) => e.ownerId)
                    .map((e) => eV.default.getUser(e));
                return (0, tB.aw)(e, n);
            },
            [t, n],
        )),
        (c = r.useMemo(() => (0, tB.aw)(u, n), [u, n])),
        (E = r.useMemo(() => (0, tH.L)(c, a, "DirectMessageTooltip - activityUsers"), [c, a])),
        (f = r.useMemo(() => E.filter((e) => !d.some((t) => t.id === e.id)), [E, d])),
        (A = (0, _.yK)(
            [eH.Ay],
            () => {
                let e = eH.Ay.getVoiceStatesForChannel(p).map((e) => {
                    let { user: t } = e;
                    return t;
                });
                return (0, tB.aw)(e, n);
            },
            [p, n],
        )),
        (h = r.useMemo(() => (0, tB.aw)(A, n), [A, n])),
        (I = r.useMemo(() => (0, tH.L)(h, a, "DirectMessageTooltip - voiceUsers"), [h, a])),
        {
            voiceUsers: r.useMemo(
                () => I.filter((e) => !d.some((t) => t.id === e.id) && !E.some((t) => t.id === e.id)),
                [I, d, E],
            ),
            streamUsers: f,
            activityUsers: d,
        }),
        N = (0, i.jsx)(t$, { icon: eU.VoiceNormalIcon, users: S }),
        C = (0, i.jsx)(t$, { icon: ew.ScreenArrowIcon, users: T }),
        O = (0, i.jsx)(t$, { icon: eG.AppsIcon, users: g }),
        { isMuted: R, muteConfig: y } = (0, _.cf)(
            [eb.Ay],
            () => ({ isMuted: eb.Ay.isChannelMuted(null, m), muteConfig: eb.Ay.getChannelMuteConfig(null, m) }),
            [m],
        );
    return (0, i.jsxs)(i.Fragment, {
        children: [
            N,
            C,
            O,
            R ? (0, i.jsx)(tz, { muteConfig: y, className: s()(eY.LM, { [eY.Sx]: null != N || null != C }) }) : null,
        ],
    });
}
function tq(e) {
    let { channel: t } = e,
        n = (0, tG.Ay)(t);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: s()(eY.nM, eY.Dl),
                children: (0, i.jsx)("span", { className: s()(eY.cN, eY.NT), children: n }),
            }),
            (0, i.jsx)(tX, { channel: t }),
        ],
    });
}
function tQ(e) {
    let { channel: t, children: n } = e,
        a = (0, tG.Ay)(t),
        { shouldRenderRichContent: s, handleTooltipShow: l, handleTooltipHide: o } = tK("DirectMessageTooltip"),
        d = r.useMemo(
            () =>
                (0, i.jsx)(eM.E, {
                    variant: "body-md/semibold",
                    color: "text-default",
                    className: eY.A_,
                    children: s ? (0, i.jsx)(tq, { channel: t }) : a,
                }),
            [t, a, s],
        );
    return (0, i.jsx)(ex.m, {
        __unsupportedReactNodeAsText: d,
        onTooltipShow: l,
        onTooltipHide: o,
        hideOnClick: !0,
        spacing: 12,
        position: "right",
        "aria-label": a ?? void 0,
        asContainer: !0,
        children: n,
    });
}
class tJ extends r.PureComponent {
    static defaultProps = { badge: 0, audio: !1, video: !1, isCurrentUserInThisDMCall: !1 };
    state = {
        hovered: !1,
        animating: !0,
        controller: new et.Controller({ scale: 0, height: 0, opacity: 0, config: er }),
    };
    componentWillEnter(e) {
        let { controller: t } = this.state;
        (e(),
            t
                .update({ immediate: !tm.A.isFocused(), height: 1, opacity: 1, scale: 1, config: er })
                .start()
                .then(() => this.setState({ animating: !1 })));
    }
    componentWillAppear(e) {
        let { controller: t } = this.state;
        t.update({ immediate: !0, scale: 1, opacity: 1, height: 1, config: er }).start().then(e);
    }
    componentWillLeave(e) {
        let { controller: t } = this.state;
        this.setState({ animating: !0 }, () =>
            t.update({ immediate: !tm.A.isFocused(), height: 0, opacity: 0, scale: 0, config: er }).start().then(e),
        );
    }
    componentWillUnmount() {
        this.state.controller.dispose();
    }
    getAnimatedStyle() {
        let { size: e } = this.props,
            { controller: t } = this.state,
            { opacity: n, height: i, scale: r } = t.springs;
        return { opacity: n, height: i.to([0, 1], [0, e]), transform: r.to([0, 1], [0.5, 1]).to((e) => `scale(${e})`) };
    }
    getChannelIcon() {
        let { channel: e } = this.props,
            t = e.type === eW.rbe.DM ? eV.default.getUser(e.getRecipientId()) : null;
        return null != t ? t.getAvatarURL(void 0, 48, !1) : (0, tw.Y)(e);
    }
    handleSelectChannel = () => {
        let { channel: e } = this.props;
        (0, tF.KV)(e.id, "guilds_bar") || (0, tk.pX)(eW.BVt.CHANNEL(eW.ME, e.id));
    };
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            r = t.type === eW.rbe.DM ? eV.default.getUser(t.getRecipientId()) : null;
        null != r
            ? (0, tM.L3)(e, async () => {
                  let { default: e } = await Promise.all([
                      n.e(790484),
                      n.e(24312),
                      n.e(622936),
                      n.e(216947),
                      n.e(463317),
                      n.e(926132),
                      n.e(399082),
                      n.e(393336),
                      n.e(869316),
                      n.e(723625),
                      n.e(713708),
                      n.e(776273),
                      n.e(893190),
                      n.e(146652),
                      n.e(391763),
                      n.e(571210),
                      n.e(491001),
                      n.e(88342),
                      n.e(189673),
                      n.e(375441),
                      n.e(311802),
                      n.e(698965),
                      n.e(797558),
                      n.e(576432),
                      n.e(229787),
                      n.e(451162),
                      n.e(235313),
                      n.e(576665),
                      n.e(579245),
                      n.e(947502),
                      n.e(417048),
                      n.e(245996),
                      n.e(965789),
                      n.e(700792),
                      n.e(935483),
                      n.e(552172),
                      n.e(529422),
                      n.e(823427),
                      n.e(838056),
                      n.e(150773),
                      n.e(309291),
                      n.e(508829),
                      n.e(307059),
                      n.e(97009),
                      n.e(17244),
                      n.e(298199),
                      n.e(516054),
                      n.e(861649),
                      n.e(439778),
                  ]).then(n.bind(n, 385913));
                  return (n) => (0, i.jsx)(e, { ...n, channel: t, user: r });
              })
            : (0, tM.L3)(e, async () => {
                  let { default: e } = await Promise.all([
                      n.e(926132),
                      n.e(393336),
                      n.e(893190),
                      n.e(146652),
                      n.e(391763),
                      n.e(491001),
                      n.e(375441),
                      n.e(947502),
                      n.e(965789),
                      n.e(935483),
                      n.e(150773),
                      n.e(97009),
                      n.e(368530),
                      n.e(566378),
                      n.e(17244),
                      n.e(153416),
                      n.e(760200),
                  ]).then(n.bind(n, 4027));
                  return (n) => (0, i.jsx)(e, { ...n, channel: t, selected: !1 });
              });
    };
    render() {
        let {
                channel: e,
                channelName: t,
                selected: n,
                badge: r,
                audio: a,
                video: s,
                stream: l,
                isCurrentUserInThisDMCall: o,
                isIncomingCall: d,
                isOngoingCall: u,
                unread: c,
                treeItemProps: _,
            } = this.props,
            { hovered: E, animating: f } = this.state,
            A = e.isMultiUserDM() && null == e.icon,
            h = () =>
                (0, i.jsx)(eu.j, {
                    onClick: this.handleSelectChannel,
                    onMouseEnter: () => this.setState({ hovered: !0 }),
                    onMouseLeave: () => this.setState({ hovered: !1 }),
                    selected: n || E,
                    ariaLabel:
                        null != t
                            ? [
                                  W.intl.formatToPlainString(W.t.hKarnZ, { name: t, mentions: r }),
                                  d ? W.intl.string(W.t["fk1/bX"]) : u ? W.intl.string(W.t["NGg/fm"]) : null,
                              ]
                                  .filter(Boolean)
                                  .join(", ")
                            : "",
                    onContextMenu: this.handleContextMenu,
                    icon: A ? void 0 : this.getChannelIcon(),
                    backgroundStyle: A ? "on-hover" : "always",
                    children: A
                        ? (0, i.jsx)(tx.A, {
                              channel: e,
                              size: tv._3.SIZE_40,
                              facepileSizeOverride: tv._3.SIZE_32,
                              "aria-hidden": !0,
                          })
                        : void 0,
                    ..._,
                });
        return (0, i.jsx)(et.animated.div, {
            style: this.getAnimatedStyle(),
            children: (0, i.jsxs)(U.c, {
                children: [
                    (0, i.jsx)(M.A, { overlay: !0, hovered: !f && E, selected: !f && n, unread: !f && c }),
                    (0, i.jsx)(tQ, {
                        channel: e,
                        children: (0, i.jsx)(v.Q, {
                            rounded: !0,
                            selected: !1,
                            lowerBadge: r > 0 ? (0, eA.wN)(r, void 0, !0) : null,
                            upperBadge: (0, eA.oi)({ audio: a, video: s, screenshare: l, isCurrentUserConnected: o }),
                            lowerBadgeSize: { width: (0, tP.o6)(r) },
                            children: h(),
                        }),
                    }),
                ],
            }),
        });
    }
}
function tZ(e) {
    let { ref: t, ...n } = e,
        r = n.channel.id,
        a = (0, tG.Ay)(n.channel),
        s = (0, u.Vd)(r, 2),
        l = (0, _.bG)([tD.A], () => tD.A.getChannelId(), []),
        o = (0, _.bG)([R.A], () => R.A.getMode(r), [r]),
        d = (0, _.bG)([eI.A], () => eI.A.getAllApplicationStreamsForChannel(r).length > 0),
        c = (0, _.bG)([eH.Ay], () => eH.Ay.getVoiceStatesForChannel(n.channel).length > 0, [n.channel]),
        E = (0, _.bG)([em.Ay], () => em.Ay.getChannelId(), []),
        f = (0, _.bG)([eL.Ay], () => eL.Ay.getMentionCount(r), [r]),
        h = l === r,
        { isIncomingCall: I, isOngoingCall: m } = (0, tU.A)(r),
        g = !1,
        T = !1;
    (h || c) && ((g = o === eW._Of.VOICE), (T = o === eW._Of.VIDEO));
    let S = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE);
    return (0, i.jsx)(tJ, {
        ...n,
        ref: t,
        channelName: a,
        unread: f > 0,
        selected: E === r,
        badge: f,
        audio: g,
        video: T,
        stream: d,
        isCurrentUserInThisDMCall: h,
        isIncomingCall: I,
        isOngoingCall: m,
        size: S,
        treeItemProps: s,
    });
}
function t0() {
    (0, _.bG)([ep.A], () => ep.A.getPrivateChannelsVersion());
    let e = ep.A.getMutablePrivateChannels(),
        t = (0, X.TW)("UnreadDMs", { autoTrackExposure: !1 }),
        n = (0, _.yK)(
            [tf.A, J.A, Q.Ay, ep.A, tL.A],
            () => {
                let e = tf.A.getUnreadPrivateChannelIds();
                if (!t) return e;
                let n = (0, tb.YM)();
                return 0 === n.size ? e : e.filter((e) => !n.has(e));
            },
            [t],
        ),
        { selectedVoiceGuildId: a, selectedVoiceChannelId: s } = (0, _.cf)([tD.A], () => ({
            selectedVoiceGuildId: tD.A.getGuildId(),
            selectedVoiceChannelId: tD.A.getChannelId(),
        })),
        l = n.map((t) => {
            let n = e[t];
            return null == n || n.id === s ? null : (0, i.jsx)(tZ, { channel: n }, n.id);
        }),
        o = null == a && null != s ? e[s] : null;
    return (
        null != o && l.unshift((0, i.jsx)(tZ, { channel: o }, o.id)),
        (0, i.jsx)(h.B, {
            id: "guild-list-unread-dms",
            role: "group",
            "aria-label": W.intl.string(W.t.YUU0RF),
            gap: "xs",
            hidden: l.length < 1,
            children: (0, i.jsx)(ty.F, { component: r.Fragment, children: l }),
        })
    );
}
var t1 = n(32880);
let t2 = "DOWNLOAD_APPS";
function t3() {
    let e = (0, b.re)((e) => (0, b.fD)(e, t2));
    return (0, i.jsx)(x, {
        id: "app-download-button",
        onClick: () => {
            (0, b.mM)(
                async () => {
                    let { default: e } = await Promise.resolve().then(n.bind(n, 987482));
                    return (t) => (0, i.jsx)(e, { source: "Guilds", ...t });
                },
                { modalKey: t2 },
            );
        },
        selected: e,
        tooltip: W.intl.string(W.t.Z7jwrJ),
        icon: t1.DownloadIcon,
    });
}
var t6 = n(245604),
    t4 = n(630685),
    t5 = n(272613),
    t8 = n(398884),
    t7 = n(772366),
    t9 = n(728321),
    ne = n(260509),
    nt = n(531053),
    nn = n(819638),
    ni = n(260727);
let nr = { origin: { x: -16, y: 0 }, targetWidth: 48, targetHeight: 48, offset: { x: 0, y: 0 } };
function na(e) {
    (0, tM.L3)(e, async () => {
        let { default: e } = await n.e(117288).then(n.bind(n, 4571));
        return (t) => (0, i.jsx)(e, { ...t });
    });
}
function ns(e) {
    let { disableTooltip: t, lastTargetNode: n } = e,
        a = (0, _.yK)([ta.A], () => ta.A.getGuildsArray()),
        s = (0, _.bG)([eV.default], () => eV.default.getCurrentUser()),
        l = r.useMemo(() => a.some((e) => (0, ne.bM)(e, s)), [a, s]),
        o = (0, b.re)((e) => (0, b.fD)(e, nn.fc)),
        { analyticsLocations: d } = (0, O.Ay)(),
        u = { showPill: !1, id: "create-join-button", selected: o, onContextMenu: na, icon: t6.CirclePlusIcon };
    return (0, i.jsx)("div", {
        className: ni.Uq,
        children: (0, i.jsxs)(t9.A, {
            tutorialId: l ? "create-more-servers" : "create-first-server",
            inlineSpecs: nr,
            position: "right",
            disabled: t,
            children: [
                (0, i.jsx)(x, {
                    ...u,
                    onClick: function () {
                        if ((0, t8.Sn)())
                            (0, t7.A)({
                                analyticsSource: { page: eW.ThZ.CREATE_JOIN_GUILD_MODAL },
                                analyticsLocation: {
                                    page: eW.ThZ.CREATE_JOIN_GUILD_MODAL,
                                    section: eW.JJy.GUILD_CAP_UPSELL_MODAL,
                                },
                                analyticsLocations: d,
                            });
                        else {
                            let e = (0, t4.i)("guild_list_add_server");
                            t5.A.openCreateGuildModal({ location: "Guild List", ...(e && { joinFirst: e }) });
                        }
                    },
                    tooltip: W.intl.string(W.t.l5WIbf),
                }),
                null != n &&
                    (0, i.jsx)(nt.Ay, { name: W.intl.string(W.t["45xjM5"]), targetNode: n, below: !0, noCombine: !0 }),
            ],
        }),
    });
}
var nl = n(565787),
    no = n(791606),
    nd = n(486020),
    nu = n(183588);
function nc(e) {
    let [t, a] = r.useState(!1),
        s = (0, u.Vd)(`guild-${e.id}`);
    return (0, i.jsx)(U.c, {
        children: (0, i.jsx)(w.A, {
            text: e.name,
            children: (0, i.jsx)(v.Q, {
                className: nu.o,
                selected: t,
                lowerBadge: (0, i.jsx)(tP.fk, { icon: (0, nl.k)(no.A), disableColor: !0, className: nu._ }),
                children: (0, i.jsx)(eu.j, {
                    name: e.name,
                    onMouseEnter: function () {
                        a(!0);
                    },
                    onMouseLeave: function () {
                        a(!1);
                    },
                    onClick: function () {
                        (0, b.mM)(async () => {
                            let { default: t } = await n.e(642945).then(n.bind(n, 537560));
                            return (n) => (0, i.jsx)(t, { name: e.name, guildId: e.id, ...n });
                        });
                    },
                    icon:
                        null != e.icon
                            ? nd.Ay.getGuildIconURL({ id: e.id, icon: e.icon, canAnimate: !1, size: 42 })
                            : null,
                    ...s,
                }),
            }),
        }),
    });
}
var n_ = n(696292),
    nE = n(836480),
    nf = n(726845),
    nA = n(310419),
    nh = n(324580),
    nI = n(577090);
let np = function (e) {
    let { selected: t, onClick: n, questId: a, className: s, ref: l } = e,
        o = r.useCallback(() => {
            (0, e2.WL)({ source: e6.st.GUILDS_BAR_ICON });
            let e = void 0 !== a ? e6.GlobalDiscoveryTab.QUESTS : nf.A.getField("selectedTab");
            switch (e) {
                case e6.GlobalDiscoveryTab.QUESTS:
                    return (0, e3.transitionToGlobalDiscovery)({
                        tab: e6.GlobalDiscoveryTab.QUESTS,
                        location: nI.rE.DISCOVERY_COMPASS,
                        questContent: n_.u.DISCOVERY_COMPASS,
                        questId: a,
                    });
                case e6.GlobalDiscoveryTab.SERVERS:
                    return (0, e3.transitionToGlobalDiscovery)({
                        tab: e6.GlobalDiscoveryTab.SERVERS,
                        entrypoint: nh.J8.GUILDS_BAR,
                    });
                case e6.GlobalDiscoveryTab.APPS:
                    return (0, e3.transitionToGlobalDiscovery)({
                        tab: e6.GlobalDiscoveryTab.APPS,
                        newSessionState: {
                            entrypoint: { name: nA.sW.GLOBAL_DISCOVERY_BUTTON },
                            restorePreviousView: !0,
                        },
                    });
                default:
                    return (0, e3.transitionToGlobalDiscovery)({ tab: e });
            }
        }, [a]);
    return (0, i.jsx)(x, {
        id: "guild-discover-button",
        ref: l,
        className: s,
        onClick: () => {
            (o(), void 0 !== n && n());
        },
        selected: t,
        tooltip: W.intl.string(W.t["4nEZLk"]),
        icon: nE.CompassIcon,
    });
};
var nm = n(506774),
    ng = n(509963),
    nT = n(111159),
    nS = n(793943),
    nN = n(927578),
    nC = n(350972),
    nO = n(677056),
    nR = n(526162),
    ny = n(236814);
function nL() {
    let [e, t, n] = (0, _.yK)([eV.default, nR.A], () => [
            nR.A.getCurrentDesktopIcon(),
            nN.Ay.isPremium(eV.default.getCurrentUser()),
            nR.A.canKeepDesktopIconWithoutPremium(nR.A.getCurrentDesktopIcon()),
        ]),
        r = (0, nS.fy)().activePanel === nS.HP.APP_ICON,
        a = (0, ny.gG)(e),
        s = a.id !== nC.LW.DEFAULT && (t || n || r),
        l = (0, i.jsx)(nT.ClydeIcon, { size: "custom", color: "currentColor", width: 24, height: 24 });
    return null != a && s ? (0, i.jsx)(nO.A, { id: a.id, size: ny.N8.SIZE_48 }) : l;
}
var nb = n(531260),
    nD = n(411976),
    nv = n(912309),
    nP = n(400492),
    nM = n(875112),
    nU = n(619921),
    nw = n(659096),
    nG = n(966846),
    nx = n(674378),
    nk = n(394953),
    nF = n(682901),
    nB = n(235079),
    nV = n(222219);
let nH = { origin: { x: -16, y: 0 }, targetWidth: 48, targetHeight: 48, offset: { x: 0, y: 0 } };
function nj(e) {
    let { selected: t, user: n, badge: a, link: s, showProgressBadge: l } = e,
        [o, d] = r.useState(!1),
        [c, _] = r.useState(!1),
        [E, f] = r.useState(null),
        [A, h] = r.useState(0),
        I = (0, u.Vd)("home"),
        p = (0, nS.fy)().activePanel === nS.HP.APP_ICON;
    function m() {
        (f(null), h(0), clearTimeout(E));
    }
    if (null == n) return null;
    let g = W.intl.string(W.t.YUU0RF);
    c && (g = nm.w.get(eW.wqg) ? W.intl.string(W.t["nkq1l+"]) : W.intl.string(W.t.Be8Q5E));
    let T = null;
    !t && l && (T = (0, i.jsx)(ng.A, { className: nV.Cp, determineOwnVisibility: !1 }));
    let S = t || o || p,
        N = (0, i.jsx)(v.Q, {
            selected: !0,
            lowerBadge: a > 0 ? (0, eA.wN)(a) : null,
            upperBadge: T,
            lowerBadgeSize: { width: (0, tP.o6)(a) },
            children: (0, i.jsx)(eu.j, {
                onMouseEnter: () => d(!0),
                onMouseLeave: () => d(!1),
                onClick: function () {
                    if (!__OVERLAY__ && (null != E && clearTimeout(E), f(setTimeout(m, 500)), h(A + 1), 15 === A)) {
                        m();
                        let e = !nm.w.get(eW.wqg);
                        (nm.w.set(eW.wqg, e),
                            e && nm.w.set(nB.L, !0),
                            e ? (0, nP.Ak)("discodo") : (0, nP.Ak)("user_leave"),
                            _(!0),
                            setTimeout(() => {
                                _(!1);
                            }, 1e3));
                    }
                },
                selected: S,
                ariaLabel: W.intl.string(W.t.YUU0RF),
                "aria-owns": "guild-list-unread-dms",
                "aria-selected": t,
                ...I,
                to: {
                    pathname: s,
                    state: {
                        analyticsSource: {
                            page: eW.liQ.GUILD_CHANNEL,
                            section: eW.JJy.NAVIGATION,
                            object: eW.ZSU.BUTTON_HOME,
                        },
                    },
                },
                children: (0, i.jsx)(nL, {}),
            }),
        });
    return (0, i.jsx)("div", {
        className: nV.Uq,
        "data-guilds-bar-home": !0,
        children: (0, i.jsx)(t9.A, {
            inlineSpecs: nH,
            tutorialId: "friends-list",
            position: "right",
            children: (0, i.jsxs)(U.c, {
                children: [
                    (0, i.jsx)(M.A, { overlay: !0, selected: t, hovered: o }),
                    (0, i.jsx)(w.A, { hideOnClick: !0, text: g, selected: t, children: N }),
                ],
            }),
        }),
    });
}
function nW() {
    let e = (function () {
            let e = (0, eh.A)((e) => e.guildId),
                { pathname: t } = (0, d.zy)(),
                n = t.startsWith(eW.BVt.GUILD_DISCOVERY) || t.startsWith(eW.BVt.GLOBAL_DISCOVERY),
                i = t.startsWith(eW.BVt.GUILD_MEMBER_VERIFICATION("")),
                r = (0, nk.lI)(),
                a = t.startsWith(eW.BVt.CONJURE);
            return null == e && !(n || i || r || a);
        })(),
        t = (0, _.bG)([nG.A, nw.A], () => {
            let e = (0, ng.v)(nG.A.activeItems, nw.A),
                { total: t, progress: n } = nx.zY(e),
                i = nx.uA(n, t);
            return i > 0 && i < 100;
        }),
        n = (0, nv.kX)(),
        r = Object.keys(nF.kb),
        a = (0, nb.A)(),
        { unviewedTrialCount: s, unviewedDiscountCount: l } = (0, _.cf)([nM.A], () => ({
            unviewedTrialCount: nM.A.getUnacknowledgedOffers(r).length,
            unviewedDiscountCount: nM.A.getUnacknowledgedDiscountOffers().length,
        })),
        o = a.fractionalState === nF.xc.NONE ? s + l : 0,
        u = (0, _.bG)([eV.default], () => eV.default.getCurrentUser()),
        c = (0, nD.W)(),
        E = n + o + c,
        f = E === o && o > 0 && n + c === 0,
        A = nU.A.getHomeLink();
    return (
        f && (A = eW.BVt.APPLICATION_STORE),
        (0, i.jsx)(nj, {
            selected: e,
            user: u,
            selectedChannelId: em.Ay.getChannelId(eW.ME),
            badge: E,
            link: A,
            showProgressBadge: t,
        })
    );
}
var nY = n(545328);
function nK(e) {
    let { fullWidth: t } = e;
    return (0, i.jsx)(U.c, { children: (0, i.jsx)("div", { className: s()(nY.t, { [nY.I]: t }) }) });
}
var n$ = n(28863),
    nz = n(695366),
    nX = n(919638),
    nq = n(818348),
    nQ = n(60050);
function nJ() {
    let e = (0, _.bG)([nX.A, ta.A], () => nX.A.unavailableGuilds.filter((e) => null == ta.A.getGuild(e)).length),
        t = (0, u.Vd)("unavailable-guilds-button");
    return e <= 0
        ? null
        : (0, i.jsx)(U.c, {
              children: (0, i.jsx)(w.A, {
                  text: W.intl.format(W.t["TnH05/"], { count: e }),
                  children: (0, i.jsx)(n$.Anchor, {
                      href: nq.qF.STATUS,
                      target: "_blank",
                      className: nQ.h,
                      "aria-label": W.intl.formatToPlainString(W.t["MEpX+2"], { count: e }),
                      ...t,
                      children: (0, i.jsx)(nz.CircleErrorIcon, { color: "currentColor", "aria-hidden": !0 }),
                  }),
              }),
          });
}
var nZ = n(778858),
    n0 = n(945810),
    n1 = n(404373),
    n2 = n(723678),
    n3 = n(738601),
    n6 = n(313537);
let n4 = [...n3.Nl, eb.Ay];
function n5(e) {
    return (0, _.yK)(
        [Q.Ay, n0.Bt],
        () =>
            e.flatMap((e) => {
                let t = (0, n6.cR)(e);
                return 0 !== t.length && (0, X.cx)(e, "ConjureServerRailState") ? t.map((e) => e.id) : [];
            }),
        [e],
    );
}
function n8(e) {
    return (0, _.cf)(
        n4,
        () =>
            (function (e) {
                let t = 0,
                    n = !1;
                for (let i of e) {
                    let e = Q.Ay.getProject(i),
                        r = (0, n3.AK)(i);
                    n ||= "working" === r && null != e && Q.Ay.isRailProject(e);
                    let a = (0, n6.fL)(e);
                    null == a || eb.Ay.isMuted(a) || ("unread" === r && (t += Math.max(1, (0, n1.xp)(i))));
                }
                return { unreadCount: t, working: n };
            })(e),
        [e],
    );
}
var n7 = n(36412),
    n9 = n(283001),
    ie = n(354583);
let it = r.memo(function (e) {
    let t,
        a,
        s,
        l,
        o,
        d,
        u,
        c,
        E,
        f,
        A,
        { folderNode: h, ...I } = e,
        { id: p, name: m, color: g, children: T } = h,
        S = r.useMemo(() => T.map((e) => e.id), [T]),
        N = (0, eh.A)((e) => e.guildId),
        C = (0, _.bG)([tE.A], () => tE.A.isFolderExpanded(p)),
        O = (0, n7.y)(h),
        R =
            ((t = (0, _.bG)([tD.A], () => tD.A.getGuildId())),
            (a = h.children.map((e) => e.id)),
            (s = null != t && a.includes(t)),
            (l = !1),
            (o = !1),
            (d = !1),
            (u = (0, _.bG)([tD.A], () => tD.A.getChannelId())),
            (E = null != (c = (0, ie.A)()?.guild_id) && a.includes(c)),
            (f = (0, _.bG)([eg.A], () => null != u && eg.A.hasVideo(u), [u])),
            (A = (0, _.bG)([eI.A], () => eI.A.getCurrentUserActiveStream())),
            s && ((l = !f), (o = f), (d = null != A && null != A.guildId && a.includes(A.guildId))),
            r.useMemo(
                () => ({ audio: l, video: o, screenshare: d, liveStage: E, isCurrentUserConnected: s }),
                [l, o, d, E, s],
            )),
        {
            mentionCount: y,
            isMentionLowImportance: L,
            unread: b,
        } = (0, _.cf)([eR.default], () => ({
            mentionCount: S.map((e) => eR.default.getMentionCount(e)).reduce((e, t) => e + t, 0),
            isMentionLowImportance: S.every((e) => eR.default.getIsMentionLowImportance(e)),
            unread: S.some((e) => eR.default.hasUnread(e)),
        })),
        D = n8(n5(S)).unreadCount,
        v = y + D,
        P = r.useCallback(() => {
            nZ.A.toggleGuildFolderExpand(p);
        }, [p]),
        M = r.useCallback(
            (e) => {
                (0, tM.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(114748), n.e(459612)]).then(n.bind(n, 865815));
                    return (t) =>
                        (0, i.jsx)(e, { ...t, folderId: p, folderName: m, folderColor: g, unread: b || v > 0 });
                });
            },
            [p, m, g, b, v],
        );
    return (0, i.jsx)(n9.A, {
        ...I,
        folderNode: h,
        expanded: C,
        selected: null != N && S.includes(N),
        mentionCount: v,
        isMentionLowImportance: L && 0 === D,
        conjureOnlyMentions: 0 === y && D > 0,
        unread: b,
        mediaState: R,
        defaultFolderName: O,
        onExpandCollapse: P,
        onContextMenu: M,
    });
});
var ii = n(113494),
    ir = n(947832),
    ia = n(821124),
    is = n(212455);
function il(e) {
    let t = e?.features.has(eW.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL),
        n = (0, _.bG)(
            [is.A, eV.default, tr.Ay],
            () => {
                if (null == e) return;
                let t = is.A.getRequest(e.id),
                    n = eV.default.getCurrentUser();
                if (null == n || null == t || t.userId !== n.id) return;
                let i = tr.Ay.getMember(e.id, t.userId);
                if (!(null != i && !i.isPending) || (0, ia.Oe)(t)) return t.applicationStatus;
            },
            [e],
        );
    return t ? n : void 0;
}
var io = n(347951),
    id = n(34162);
function iu(e) {
    return (0, _.bG)([id.A], () => id.A.getGuildMediaState(e), [e]);
}
var ic = n(126600),
    i_ = n(607399),
    iE = n(164636),
    iA = n(817281),
    ih = n(941329),
    iI = n(890946),
    ip = n(345942),
    im = n(753502),
    ig = n(676279),
    iT = n(866323),
    iS = n(682163),
    iN = n(327580);
function iC(e) {
    let { guild: t, show: n, active: r, onAnimationStart: a, onAnimationRest: l } = e,
        o = {},
        d = {};
    ((o.transform = "translate3d(10px, 10px, 0) scale3d(3, 3, 1)"),
        (d.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)"));
    let u = (0, p.r)(A.A.unsafe_rawColors.BRAND_500).hex(),
        c = (0, p.r)(A.A.unsafe_rawColors.PRIMARY_630).hex();
    r && null == t.icon && ((o.backgroundColor = u), (d.backgroundColor = c));
    let _ = (0, iT.p)(n, { from: o, enter: d, leave: o, config: { duration: 100 }, onStart: a, onRest: l });
    return (0, i.jsx)(i.Fragment, {
        children: _(
            (e, n, r) =>
                n &&
                (0, i.jsx)(
                    "div",
                    {
                        className: iN.qc,
                        children: (0, i.jsx)("div", {
                            className: s()(iN.MJ, iN.L0),
                            style: { margin: 0 },
                            children: (0, i.jsx)(et.animated.div, {
                                className: iN.NG,
                                style: e,
                                children: (0, i.jsx)("div", {
                                    className: iN.qJ,
                                    children: (0, i.jsx)("div", {
                                        className: iN.jg,
                                        children: (0, i.jsx)(iS.Ay, {
                                            guild: t,
                                            size: iS.Ay.Sizes.SMOL,
                                            className: iN.VL,
                                        }),
                                    }),
                                }),
                            }),
                        }),
                    },
                    r.key,
                ),
        ),
    });
}
var iO = n(152367),
    iR = n(649361),
    iy = n(454938),
    iL = n(714991),
    ib = n(554783),
    iD = n(513461),
    iv = n(164956),
    iP = n(624265),
    iM = n(970278),
    iU = n(808728),
    iw = n(215380);
function iG(e, t, n) {
    return 0 === t.length
        ? null
        : (0, i.jsxs)("div", {
              className: eY.nM,
              children: [
                  (0, i.jsx)(e, { className: eY.RI, color: "currentColor" }),
                  (0, i.jsx)(ek.Ay, { guildId: n, users: t, max: 6 }),
              ],
          });
}
function ix(e) {
    let { muteConfig: t, className: n } = e;
    return t?.end_time == null
        ? (0, i.jsx)(eM.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              className: n,
              children: W.intl.string(W.t.fpKdS1),
          })
        : (0, i.jsx)(tW.A, { muteConfig: t, className: n });
}
function ik(e) {
    let t,
        n,
        a,
        l,
        d,
        u,
        c,
        E,
        f,
        A,
        h,
        I,
        p,
        m,
        g,
        T,
        S,
        N,
        C,
        O,
        R,
        y,
        L,
        b,
        D,
        v,
        P,
        { guild: M } = e,
        U = M.id,
        {
            voiceUsersToShow: w,
            stageSpeakers: G,
            numStageListeners: x,
            streamUsersToShow: k,
            embeddedActivitiesUsers: F,
            conjureUsers: B,
        } = ((t = M.id),
        (n = (0, _.yK)(
            [iU.A, iM.A, eb.Ay],
            () => {
                let e = iU.A.getChannels(t)
                        .VOCAL.filter((e) => {
                            let { channel: n } = e;
                            return n.type === eW.rbe.GUILD_VOICE && !eb.Ay.isChannelMuted(t, n.id);
                        })
                        .map((e) => {
                            let { channel: t } = e;
                            return t.id;
                        }),
                    n = Object.values(iM.A.getThreadsForGuild(t)).flatMap((e) => Object.keys(e));
                return [...e, ...n];
            },
            [t],
        )),
        (a = (0, iP.Ay)(t)),
        (l = r.useMemo(() => a.map((e) => e.id), [a])),
        (d = (0, _.bG)([eH.Ay], () => eH.Ay.getVoiceStates(t), [t])),
        (u = (0, _.bG)([tj.A], () => tj.A.getBlockedOrIgnoredIDs())),
        (c = o().flatMap(n, (e) => {
            if (e === M.afkChannelId) return [];
            let t = (d[e] ?? []).map((e) => {
                let { user: t } = e;
                return t;
            });
            return (0, tB.aw)(t, u);
        })),
        (E = (0, _.yK)([eF.A], () =>
            o().flatMap(l, (e) => {
                if (e === M.afkChannelId) return [];
                let t = eF.A.getMutableParticipants(e, eB.ip.SPEAKER)
                    .filter((e) => e.type === eB.wY.VOICE)
                    .map((e) => {
                        let { user: t } = e;
                        return t;
                    });
                return (0, tB.aw)(t, u);
            }),
        )),
        (f = (0, _.bG)([eF.A], () => {
            let e = 0;
            for (let t of l) e += eF.A.getParticipantCount(t, eB.ip.AUDIENCE);
            return e;
        })),
        (A = (0, _.yK)(
            [eI.A, eb.Ay],
            () => {
                let e = eI.A.getAllApplicationStreams()
                    .filter((e) => e.guildId === t && !eb.Ay.isChannelMuted(t, e.channelId))
                    .map((e) => e.ownerId);
                return (0, tB.F7)(e, u);
            },
            [u, t],
        )),
        (h = (0, _.yK)(
            [eE.Ay, ep.A],
            () => {
                let e = eE.Ay.getEmbeddedActivitiesForGuild(t)
                    .filter((e) => {
                        let t = ep.A.getBasicChannel((0, ef.H)(e.location));
                        return t?.type !== eW.rbe.GUILD_SPACE;
                    })
                    .flatMap((e) => Array.from(e.userIds));
                return (0, tB.F7)(e, u);
            },
            [t, u],
        )),
        (I = (0, _.yK)(
            [eV.default],
            () => {
                let e = h.map((e) => eV.default.getUser(e));
                return (0, tB.aw)(e);
            },
            [h],
        )),
        (p = (0, _.yK)([eV.default], () => A.map((e) => eV.default.getUser(e)), [A])),
        (m = c.filter((e) => !A.includes(e.id) && !h.includes(e.id))),
        (g = (0, tB.aw)(m)),
        (T = p.filter((e) => null != e && !h.includes(e.id))),
        (S = n5(r.useMemo(() => [t], [t]))),
        (N = (0, n2.n$)(S, t, { subscribePresence: !0 })),
        (C = r.useMemo(() => (0, tB.aw)(N, u), [N, u])),
        (O = (0, _.bG)([tV.A], () => tV.A.getUserAffinitiesMap(), [])),
        (R = r.useMemo(() => (0, tH.L)(g, O, "GuildTooltip - nonBlockedUsers"), [g, O])),
        (y = r.useMemo(() => (0, tH.L)(E, O, "GuildTooltip - stageSpeakers"), [E, O])),
        (L = r.useMemo(() => (0, tH.L)(T, O, "GuildTooltip - streamUsers"), [T, O])),
        (b = r.useMemo(() => (0, tH.L)(I, O, "GuildTooltip - embeddedActivitiesUsers"), [I, O])),
        (D = r.useMemo(() => (0, tH.L)(C, O, "GuildTooltip - conjureUsers"), [C, O])),
        (v = E.length > 0 || m.length > 0 || T.length > 0 || I.length > 0 || D.length > 0),
        {
            voiceUsersToShow: R,
            stageSpeakers: y,
            numStageListeners: f,
            streamUsersToShow: L,
            embeddedActivitiesUsers: b,
            conjureUsers: D,
            hasActivity: v,
        }),
        V = iG(eU.VoiceNormalIcon, w, U),
        H =
            0 === G.length
                ? null
                : (0, i.jsxs)("div", {
                      className: eY.nM,
                      children: [
                          (0, i.jsx)(ev.StageIcon, { size: "lg", color: "currentColor", className: eY.RI }),
                          (0, i.jsx)(ek.Ay, { guildId: U, users: G, max: 3 }),
                          (0, i.jsxs)("div", {
                              className: eY.GZ,
                              children: [
                                  (0, i.jsx)(eP.HeadphonesIcon, { size: "xs", color: "currentColor" }),
                                  (0, i.jsx)(eM.E, {
                                      className: eY._I,
                                      color: "text-default",
                                      variant: "body-xs/normal",
                                      children: x,
                                  }),
                              ],
                          }),
                      ],
                  }),
        j = iG(ew.ScreenArrowIcon, k, U),
        Y = iG(eG.AppsIcon, F, U),
        K =
            null == (P = (0, n2.aj)(B))
                ? null
                : (0, i.jsxs)("div", {
                      className: eY.nM,
                      children: [
                          (0, i.jsx)(iO.MagicWandIcon, { className: eY.RI, color: "currentColor", "aria-hidden": !0 }),
                          (0, i.jsx)(iR.n, {
                              users: B,
                              guildId: U,
                              size: "md",
                              maxAvatars: 5,
                              interactive: !1,
                              ariaLabel: `${W.intl.string(iw.default.uk6jhJ)}: ${P}`,
                          }),
                      ],
                  }),
        { isMuted: $, muteConfig: z } = (0, _.cf)(
            [eb.Ay],
            () => ({ isMuted: eb.Ay.isMuted(U), muteConfig: eb.Ay.getMuteConfig(U) }),
            [U],
        );
    return (0, i.jsxs)(i.Fragment, {
        children: [
            H,
            V,
            j,
            Y,
            K,
            $
                ? (0, i.jsx)(ix, {
                      muteConfig: z,
                      className: s()(eY.LM, { [eY.Sx]: null != V || null != j || null != K }),
                  })
                : null,
        ],
    });
}
function iF(e) {
    let { guildJoinRequestStatus: t } = e;
    return (0, i.jsx)(eM.E, {
        className: eY.BT,
        color: "text-default",
        variant: "body-xs/normal",
        children: (function (e) {
            switch (e) {
                case iD.B5.SUBMITTED:
                    return W.intl.string(W.t["9KFC98"]);
                case iD.B5.REJECTED:
                    return W.intl.string(W.t["TQY/Rd"]);
                case iD.B5.APPROVED:
                    return W.intl.string(W.t.WXHcq5);
                default:
                    return W.intl.string(W.t.fjHFC8);
            }
        })(t),
    });
}
function iB(e) {
    let { guild: t } = e,
        n = (0, iy.A)(t),
        r = il(t),
        a = null != r ? (0, i.jsx)(iF, { guildJoinRequestStatus: r }) : null,
        l = (0, i.jsx)(ik, { guild: t }),
        o = (0, _.bG)([iv.A], () => iv.A.isViewingRoles(t.id)),
        d = (0, io.Ig)(t);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: s()(eY.nM, eY.Dl),
                children: [
                    n
                        ? (0, i.jsx)(ib.A, { disableBoostClick: !0, guild: t, className: eY.WX })
                        : (0, i.jsx)(iL.A, { guild: t, size: 20, className: eY.aL }),
                    (0, i.jsx)("span", { className: s()(eY.cN, eY.NT), children: t.name }),
                ],
            }),
            d
                ? (0, i.jsx)(eM.E, {
                      className: eY.Ef,
                      color: "text-default",
                      variant: "body-sm/medium",
                      children: W.intl.string(W.t["2n0/Fk"]),
                  })
                : null,
            o
                ? (0, i.jsx)(eM.E, {
                      className: eY.BT,
                      color: "text-default",
                      variant: "body-xs/normal",
                      children: W.intl.string(W.t["5LwN89"]),
                  })
                : (a ?? l),
        ],
    });
}
function iV(e) {
    let { guild: t, disabled: n = !1, children: a } = e,
        { shouldRenderRichContent: s, handleTooltipShow: l, handleTooltipHide: o } = tK("GuildTooltip"),
        d = r.useMemo(
            () =>
                n
                    ? null
                    : (0, i.jsx)(eM.E, {
                          variant: "body-md/semibold",
                          color: "text-default",
                          className: eY.A_,
                          children: s ? (0, i.jsx)(iB, { guild: t }) : t.name,
                      }),
            [n, t, s],
        );
    return (0, i.jsx)(ex.m, {
        __unsupportedReactNodeAsText: d,
        onTooltipShow: l,
        onTooltipHide: o,
        hideOnClick: !0,
        spacing: 12,
        position: "right",
        asContainer: !0,
        children: a,
    });
}
var iH = n(107385),
    ij = n(746080),
    iW = n(937067);
let iY = { analyticsSource: { page: eW.liQ.GUILD_CHANNEL, section: eW.JJy.CHANNEL_LIST, object: eW.ZSU.CHANNEL } };
function iK(e, t) {
    (0, tM.L3)(e, async () => {
        let { default: e } = await Promise.all([
            n.e(35316),
            n.e(248994),
            n.e(102717),
            n.e(562772),
            n.e(602096),
            n.e(24312),
            n.e(361922),
            n.e(179028),
            n.e(118556),
            n.e(874899),
            n.e(493888),
            n.e(150615),
            n.e(295570),
            n.e(301850),
            n.e(936875),
            n.e(862179),
            n.e(722784),
            n.e(326794),
            n.e(906470),
            n.e(564787),
            n.e(923981),
            n.e(317446),
            n.e(71866),
            n.e(891473),
            n.e(101105),
            n.e(263406),
            n.e(1955),
            n.e(341161),
            n.e(410526),
            n.e(202985),
            n.e(603619),
            n.e(175927),
            n.e(470126),
            n.e(227853),
            n.e(286615),
            n.e(735042),
            n.e(311541),
            n.e(795854),
            n.e(870088),
            n.e(118995),
            n.e(571163),
            n.e(586662),
            n.e(831377),
            n.e(709976),
            n.e(672224),
            n.e(953343),
            n.e(279774),
            n.e(763945),
            n.e(261204),
            n.e(686731),
            n.e(807432),
            n.e(873532),
            n.e(590088),
            n.e(807003),
            n.e(46083),
            n.e(889957),
            n.e(244289),
            n.e(736663),
            n.e(361243),
            n.e(419121),
            n.e(489020),
            n.e(919789),
            n.e(669130),
            n.e(802890),
            n.e(82937),
            n.e(987221),
            n.e(157064),
            n.e(156957),
            n.e(918786),
            n.e(701335),
            n.e(257935),
            n.e(724086),
            n.e(358937),
            n.e(448738),
            n.e(206189),
            n.e(804439),
            n.e(795345),
            n.e(894292),
            n.e(153302),
            n.e(88683),
            n.e(239204),
            n.e(619747),
            n.e(972281),
            n.e(307107),
            n.e(896622),
            n.e(466592),
            n.e(73946),
            n.e(228271),
            n.e(130708),
            n.e(847445),
            n.e(547510),
            n.e(966366),
            n.e(983513),
            n.e(76928),
            n.e(699250),
            n.e(528311),
            n.e(411938),
            n.e(653383),
            n.e(331918),
            n.e(888075),
            n.e(9796),
            n.e(952068),
            n.e(768289),
            n.e(772565),
            n.e(994542),
            n.e(255439),
            n.e(228263),
            n.e(533781),
            n.e(328276),
            n.e(461815),
            n.e(524434),
            n.e(653294),
            n.e(672402),
            n.e(226229),
            n.e(118994),
            n.e(516497),
            n.e(24774),
            n.e(670870),
            n.e(684231),
            n.e(570690),
            n.e(886631),
            n.e(435860),
            n.e(426782),
            n.e(406322),
            n.e(942571),
            n.e(464759),
            n.e(763343),
            n.e(194704),
            n.e(224529),
            n.e(604865),
            n.e(270520),
            n.e(384054),
            n.e(731841),
            n.e(544242),
            n.e(816348),
            n.e(165291),
            n.e(109383),
            n.e(216804),
            n.e(531996),
            n.e(301815),
            n.e(10985),
            n.e(171206),
            n.e(546547),
            n.e(102075),
            n.e(828178),
            n.e(45036),
            n.e(480889),
            n.e(434683),
            n.e(65078),
            n.e(505928),
            n.e(752657),
            n.e(747973),
            n.e(314001),
            n.e(885251),
            n.e(857871),
            n.e(529366),
            n.e(752924),
            n.e(849162),
            n.e(660201),
            n.e(770925),
            n.e(179301),
            n.e(918347),
            n.e(102247),
            n.e(689521),
            n.e(237403),
            n.e(942305),
            n.e(147637),
            n.e(84993),
            n.e(567843),
            n.e(151911),
            n.e(619079),
            n.e(553627),
            n.e(887141),
            n.e(736919),
            n.e(440636),
            n.e(568960),
            n.e(728431),
            n.e(790484),
            n.e(631323),
            n.e(464452),
            n.e(686398),
            n.e(714144),
            n.e(458855),
            n.e(305161),
            n.e(746470),
            n.e(923556),
            n.e(17256),
            n.e(849071),
            n.e(385504),
            n.e(331696),
            n.e(782963),
            n.e(867138),
            n.e(806391),
            n.e(880472),
            n.e(66462),
            n.e(214566),
            n.e(84961),
            n.e(424216),
            n.e(842429),
            n.e(674),
            n.e(657874),
            n.e(185661),
            n.e(57358),
            n.e(150183),
            n.e(401992),
            n.e(542071),
            n.e(172413),
            n.e(145006),
            n.e(954811),
            n.e(156912),
            n.e(249169),
            n.e(754596),
            n.e(191601),
            n.e(232e3),
            n.e(21486),
            n.e(269473),
            n.e(622936),
            n.e(45268),
            n.e(291532),
            n.e(3069),
            n.e(164716),
            n.e(192243),
            n.e(18420),
            n.e(655327),
            n.e(335532),
            n.e(138545),
            n.e(536490),
            n.e(771137),
            n.e(403655),
            n.e(892912),
            n.e(952817),
            n.e(877730),
            n.e(611899),
            n.e(527552),
            n.e(903758),
            n.e(614866),
            n.e(96922),
            n.e(213704),
            n.e(487873),
            n.e(765626),
            n.e(683302),
            n.e(660608),
            n.e(744554),
            n.e(118203),
            n.e(331212),
            n.e(638259),
            n.e(635958),
            n.e(207998),
            n.e(683621),
            n.e(711162),
            n.e(684119),
            n.e(275179),
            n.e(242517),
            n.e(19385),
            n.e(692811),
            n.e(665509),
            n.e(70379),
            n.e(417333),
            n.e(736058),
            n.e(62052),
            n.e(230305),
            n.e(863232),
            n.e(332447),
            n.e(11301),
            n.e(544571),
            n.e(959880),
            n.e(77333),
            n.e(850947),
            n.e(910471),
            n.e(813451),
            n.e(430858),
            n.e(364827),
            n.e(16034),
            n.e(399082),
            n.e(942374),
            n.e(827789),
            n.e(960235),
            n.e(486137),
            n.e(646284),
            n.e(733115),
            n.e(80421),
            n.e(206027),
            n.e(393336),
            n.e(830228),
            n.e(393471),
            n.e(637492),
            n.e(198329),
            n.e(752278),
            n.e(678157),
            n.e(755936),
            n.e(147662),
            n.e(990067),
            n.e(385154),
            n.e(130795),
            n.e(313537),
            n.e(953665),
            n.e(397270),
            n.e(406222),
            n.e(761597),
            n.e(869316),
            n.e(373122),
            n.e(221856),
            n.e(686367),
            n.e(971508),
            n.e(397451),
            n.e(920913),
            n.e(274501),
            n.e(965152),
            n.e(692990),
            n.e(305834),
            n.e(723625),
            n.e(745959),
            n.e(858529),
            n.e(599411),
            n.e(481987),
            n.e(595653),
            n.e(958038),
            n.e(719466),
            n.e(832728),
            n.e(406174),
            n.e(27355),
            n.e(126437),
            n.e(481647),
            n.e(749248),
            n.e(713708),
            n.e(704434),
            n.e(776273),
            n.e(900361),
            n.e(913823),
            n.e(282833),
            n.e(21921),
            n.e(572963),
            n.e(811310),
            n.e(391763),
            n.e(763096),
            n.e(942724),
            n.e(161275),
            n.e(761253),
            n.e(844780),
            n.e(356675),
            n.e(676418),
            n.e(940258),
            n.e(838090),
            n.e(858164),
            n.e(362274),
            n.e(857467),
            n.e(331549),
            n.e(977547),
            n.e(570849),
            n.e(45072),
            n.e(139970),
            n.e(173764),
            n.e(554241),
            n.e(430689),
            n.e(41250),
            n.e(780262),
            n.e(132737),
            n.e(521930),
            n.e(203930),
            n.e(166495),
            n.e(890440),
            n.e(308555),
            n.e(885434),
            n.e(599201),
            n.e(586127),
            n.e(508371),
            n.e(571210),
            n.e(854622),
            n.e(188379),
            n.e(470068),
            n.e(344502),
            n.e(836863),
            n.e(179049),
            n.e(37977),
            n.e(606949),
            n.e(655708),
            n.e(146070),
            n.e(867767),
            n.e(203589),
            n.e(590365),
            n.e(88342),
            n.e(647177),
            n.e(989088),
            n.e(600607),
            n.e(136149),
            n.e(688047),
            n.e(870663),
            n.e(817989),
            n.e(88599),
            n.e(668802),
            n.e(177102),
            n.e(783276),
            n.e(147626),
            n.e(613867),
            n.e(741678),
            n.e(689393),
            n.e(311802),
            n.e(727779),
            n.e(412743),
            n.e(631358),
            n.e(717602),
            n.e(644193),
            n.e(459414),
            n.e(437065),
            n.e(891585),
            n.e(277016),
            n.e(636373),
            n.e(382465),
            n.e(294857),
            n.e(474488),
            n.e(89190),
            n.e(15481),
            n.e(432209),
            n.e(952548),
            n.e(632756),
            n.e(893917),
            n.e(491793),
            n.e(335395),
            n.e(882777),
            n.e(214285),
            n.e(945413),
            n.e(402026),
            n.e(163235),
            n.e(244450),
            n.e(564850),
            n.e(941040),
            n.e(124791),
            n.e(648344),
            n.e(170104),
            n.e(889638),
            n.e(553984),
            n.e(943780),
            n.e(902564),
            n.e(809489),
            n.e(782969),
            n.e(265914),
            n.e(704727),
            n.e(374916),
            n.e(248330),
            n.e(803332),
            n.e(373004),
            n.e(13974),
            n.e(938149),
            n.e(408362),
            n.e(490188),
            n.e(852617),
            n.e(737021),
            n.e(775951),
            n.e(305474),
            n.e(874342),
            n.e(533015),
            n.e(976516),
            n.e(400501),
            n.e(508469),
            n.e(985794),
            n.e(253220),
            n.e(695358),
            n.e(767837),
            n.e(493344),
            n.e(288738),
            n.e(936614),
            n.e(938813),
            n.e(996868),
            n.e(908834),
            n.e(368062),
            n.e(252552),
            n.e(667092),
            n.e(608032),
            n.e(480436),
            n.e(859991),
            n.e(709371),
            n.e(599719),
            n.e(676156),
            n.e(823300),
            n.e(916758),
            n.e(258398),
            n.e(356664),
            n.e(390213),
            n.e(652212),
            n.e(490010),
            n.e(531741),
            n.e(152377),
            n.e(465157),
            n.e(660249),
            n.e(440142),
            n.e(299854),
            n.e(939171),
            n.e(612287),
            n.e(770182),
            n.e(720064),
            n.e(506620),
            n.e(733416),
            n.e(658216),
            n.e(683464),
            n.e(903714),
            n.e(664981),
            n.e(417048),
            n.e(305557),
            n.e(455039),
            n.e(321640),
            n.e(938579),
            n.e(556868),
            n.e(36227),
            n.e(144141),
            n.e(226863),
            n.e(230129),
            n.e(460773),
            n.e(93907),
            n.e(144472),
            n.e(848625),
            n.e(92295),
            n.e(208018),
            n.e(589916),
            n.e(739840),
            n.e(458273),
            n.e(163069),
            n.e(883952),
            n.e(159957),
            n.e(312466),
            n.e(713567),
            n.e(229666),
            n.e(414591),
            n.e(652111),
            n.e(807476),
            n.e(533518),
            n.e(968763),
            n.e(309004),
            n.e(215920),
            n.e(701553),
            n.e(363430),
            n.e(411353),
            n.e(338601),
            n.e(745267),
            n.e(258709),
            n.e(583518),
            n.e(728136),
            n.e(495861),
            n.e(444567),
            n.e(308674),
            n.e(201243),
            n.e(147540),
            n.e(430997),
            n.e(151820),
            n.e(97009),
            n.e(935072),
            n.e(695170),
            n.e(276297),
            n.e(365011),
            n.e(269786),
            n.e(113945),
            n.e(306441),
            n.e(506045),
            n.e(950535),
            n.e(516988),
            n.e(618706),
            n.e(507775),
            n.e(978046),
            n.e(760989),
            n.e(680029),
            n.e(439089),
            n.e(982730),
            n.e(800872),
            n.e(25572),
            n.e(452531),
            n.e(26001),
            n.e(573330),
            n.e(65393),
            n.e(343116),
            n.e(610943),
            n.e(635864),
            n.e(119454),
            n.e(447864),
            n.e(369501),
            n.e(127659),
            n.e(637038),
            n.e(368530),
            n.e(794704),
            n.e(636002),
            n.e(134504),
            n.e(428235),
            n.e(280098),
            n.e(966016),
            n.e(612449),
            n.e(396854),
            n.e(898358),
            n.e(303710),
            n.e(710727),
            n.e(508263),
            n.e(66580),
            n.e(582486),
            n.e(466147),
            n.e(462984),
            n.e(50342),
            n.e(10622),
            n.e(256373),
            n.e(645830),
            n.e(676821),
            n.e(954310),
            n.e(409391),
            n.e(501888),
            n.e(316494),
            n.e(946051),
            n.e(184621),
            n.e(810262),
            n.e(271203),
            n.e(479971),
            n.e(995602),
            n.e(346313),
            n.e(836681),
            n.e(553203),
            n.e(836483),
            n.e(632607),
            n.e(218489),
            n.e(790516),
            n.e(343233),
            n.e(248985),
            n.e(96200),
            n.e(569468),
            n.e(157513),
            n.e(474940),
            n.e(756684),
            n.e(125964),
            n.e(419690),
            n.e(583827),
            n.e(553683),
            n.e(922297),
            n.e(85053),
            n.e(322274),
            n.e(708364),
            n.e(452823),
            n.e(408268),
            n.e(205896),
            n.e(269178),
            n.e(331203),
            n.e(466913),
            n.e(983947),
            n.e(975076),
            n.e(71719),
            n.e(893767),
            n.e(213848),
            n.e(677602),
            n.e(588307),
            n.e(462500),
            n.e(754456),
            n.e(787478),
            n.e(781998),
            n.e(639855),
            n.e(647011),
            n.e(842935),
            n.e(73091),
            n.e(37786),
            n.e(214530),
            n.e(886692),
            n.e(140019),
            n.e(675933),
            n.e(865191),
            n.e(640753),
            n.e(916373),
            n.e(81398),
            n.e(500399),
            n.e(93685),
            n.e(118504),
            n.e(8458),
            n.e(11810),
            n.e(404332),
            n.e(890152),
            n.e(174337),
            n.e(347871),
            n.e(287973),
            n.e(314863),
            n.e(366154),
            n.e(623386),
            n.e(375428),
            n.e(384951),
            n.e(560165),
            n.e(940661),
            n.e(712390),
            n.e(884063),
            n.e(876401),
            n.e(113446),
            n.e(881349),
            n.e(306410),
            n.e(606053),
            n.e(229030),
            n.e(700201),
            n.e(574534),
            n.e(161309),
            n.e(694529),
            n.e(303807),
            n.e(995210),
            n.e(880718),
            n.e(99809),
            n.e(530995),
            n.e(317699),
            n.e(426690),
            n.e(845322),
            n.e(114748),
            n.e(426386),
            n.e(916434),
            n.e(29360),
            n.e(952831),
            n.e(588860),
        ]).then(n.bind(n, 587369));
        return (n) => (0, i.jsx)(e, { ...n, guild: t });
    });
}
let i$ = r.memo(function (e) {
    let {
            guildNode: t,
            setRef: n,
            onDragStart: a,
            onDragEnd: l,
            route: o,
            guild: d,
            animatable: c,
            selected: _ = !1,
            unread: E = !1,
            mediaState: h,
            unavailable: I = !1,
            badge: m = 0,
            isMentionLowImportance: g,
            contextMenu: T = iK,
            draggable: S = !1,
            sorting: N = !1,
            preloadOnClick: C = !0,
            guildJoinRequestStatus: O,
            height: R,
            conjureWorking: y = !1,
            "aria-setsize": L,
            "aria-posinset": b,
        } = e,
        { id: D, parentId: P } = t,
        w = (0, ih.A)({ guildIds: [D] }, null == e.lowerBadge ? m : 0, g),
        G = e.upperBadge ?? (0, eA.hP)({ unavailable: I, conjureWorking: y, mediaState: h }),
        x = e.lowerBadge ?? void 0;
    null == x && m > 0
        ? (x =
              (0, eA.wN)(
                  m,
                  w?.background ??
                      (g ? A.A.colors.BACKGROUND_MOD_STRONG.css : A.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
                  void 0,
                  w?.textStyle,
              ) ?? void 0)
        : null == x && null != O && (x = (0, eA.eW)({ guildJoinRequestStatus: O }) ?? void 0);
    let k = e.lowerBadgeSize ?? { width: (0, tP.o6)(m) },
        [{ dragging: F }, B] = (0, ic.i)({
            type: td.PJ.GUILD,
            item: () => (
                requestAnimationFrame(() => {
                    a?.();
                }),
                { type: t.type, nodeId: t.id }
            ),
            end() {
                (l?.(), (0, iA.um)(ts.Ay.getCompatibleGuildFolders()));
            },
            collect: (e) => ({ dragging: e.isDragging() }),
        }),
        V = (0, u.Vd)(D ?? "", null != P ? 2 : 1),
        [H, j] = r.useState(!1),
        Y = !N && H,
        [K, $] = r.useState(!1),
        [z, X] = r.useState(!1),
        [q] = r.useState(() => new f.J_(70, () => X(!0))),
        Q = (0, ig.nr)() && !i_.Fr;
    r.useEffect(() => () => q.cancel(), [q]);
    let J = r.useCallback(
            (e) => {
                if (null != o) return !1;
                let [t] = (0, iI.q)(D),
                    n = null == t || (0, ij.jq)(t) ? null : ep.A.getChannel(t);
                return null != n && (0, im.Ay)(e, n, D);
            },
            [D, o],
        ),
        Z = r.useCallback(
            (e) => {
                if (!J(e)) {
                    if (null != o) return void (0, tk.pX)(o, { state: iY });
                    (0, ip.u)(D, { state: iY });
                }
            },
            [D, o, J],
        ),
        ee = r.useCallback(
            (e) => {
                if (((0, im.qQ)(e), null != o || null == d || I || !C)) return;
                let [t] = (0, iI.q)(d.id);
                null != t && e_.default.preload(d.id, t);
            },
            [o, d, I, C],
        ),
        en = (0, iE.bG)([tr.Ay], () => tr.Ay.isCurrentUserGuest(D)),
        ei = r.useCallback(
            (e) => {
                null == d || en || T(e, d);
            },
            [d, T, en],
        ),
        er = r.useCallback(
            (e) => {
                "ArrowLeft" === e.key && null != P && document.querySelector(`[aria-owns=folder-items-${P}]`)?.focus();
            },
            [P],
        ),
        ea = r.useCallback(
            (e) => {
                e ? q.delay() : (q.cancel(), X(!1));
            },
            [q],
        );
    function es() {
        N || j(!0);
    }
    function el() {
        N || j(!1);
    }
    let eo = r.useCallback(
            (e) => {
                n?.(D, e);
            },
            [D, n],
        ),
        ed = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE);
    if (null == d) return null;
    let ec = d.name;
    if (
        (m > 0
            ? (ec = W.intl.formatToPlainString(W.t["/uzRss"], { guildName: d.name, mentions: m }))
            : E && (ec = W.intl.formatToPlainString(W.t.lzqe42, { guildName: d.name })),
        null != h)
    ) {
        let e = [];
        (h.activeEvent && e.push(W.intl.string(W.t.dHvJ2p)),
            h.liveStage && e.push(W.intl.string(W.t.OO7ndG)),
            h.screenshare && e.push(W.intl.string(W.t.wsHMZ7)),
            h.video && e.push(W.intl.string(W.t.BrLCS0)),
            h.audio && e.push(W.intl.string(W.t.jPBhKy)),
            h.activity && e.push(W.intl.string(W.t.Y3Gii5)),
            e.length > 0 && (ec = `${ec}, ${e.join(" ")}`));
    }
    y && (ec = `${ec}, ${W.intl.string(iw.default["Y8pS+n"])}`);
    let eE = (0, i.jsx)(iC, {
            guild: d,
            show: z,
            active: _,
            onAnimationStart: function () {
                $(z);
            },
            onAnimationRest: function () {
                z || $(!1);
            },
        }),
        ef = Q
            ? (0, i.jsx)(eu.j, {
                  ariaLabel: ec,
                  name: d.name,
                  onClick: Z,
                  onMouseEnter: es,
                  onMouseLeave: el,
                  onMouseDown: ee,
                  onContextMenu: ei,
                  onKeyDown: er,
                  icon: (0, ne.Iv)(d, 2 * ed, Y && c, !0),
                  selected: _ || Y,
                  ...V,
                  "aria-setsize": L,
                  "aria-posinset": b,
                  "aria-selected": _,
              })
            : (0, i.jsx)(v.Q, {
                  selected: _,
                  children: (0, i.jsx)("div", {
                      ref: S
                          ? (e) => {
                                B(e);
                            }
                          : void 0,
                      "data-dnd-name": d.name,
                      "data-drop-hovering": z,
                      onAuxClick: J,
                      children: (0, i.jsx)(eu.j, {
                          ariaLabel: ec,
                          name: d.name,
                          onClick: Z,
                          onMouseEnter: es,
                          onMouseLeave: el,
                          onMouseDown: ee,
                          onContextMenu: ei,
                          onKeyDown: er,
                          icon: (0, ne.Iv)(d, 2 * ed, Y && c, !0),
                          selected: _ || Y,
                          ...V,
                          "aria-setsize": L,
                          "aria-posinset": b,
                          "aria-selected": _,
                      }),
                  }),
              }),
        eh = z || K ? eE : ef,
        eI = (0, i.jsx)(nt.g4, { children: (0, i.jsx)(iH.A, {}) }),
        em = Q
            ? (0, i.jsx)(et.animated.div, {
                  ref: S
                      ? (e) => {
                            B(e);
                        }
                      : void 0,
                  "data-dnd-name": d.name,
                  style: { scale: null == R ? 1 : R },
                  "data-drop-hovering": z,
                  className: s()(iW.rN, { [iW.p9]: N, [iW.oR]: z, [iW.wH]: z || _ }),
                  children: (0, i.jsx)(v.Q, {
                      selected: !0,
                      upperBadge: G,
                      lowerBadge: x,
                      lowerBadgeSize: k,
                      children: eh,
                  }),
              })
            : (0, i.jsx)(et.animated.div, {
                  style: { scale: null == R ? 1 : R },
                  className: s()(iW.rN, { [iW.p9]: N, [iW.oR]: z, [iW.wH]: z || _ }),
                  "data-drop-hovering": z,
                  children: (0, i.jsx)(v.Q, {
                      selected: _,
                      maskShape: z || K,
                      upperBadge: G,
                      lowerBadge: x,
                      lowerBadgeSize: k,
                      children: eh,
                  }),
              });
    return (0, i.jsxs)(U.c, {
        ref: eo,
        children: [
            (0, i.jsx)(M.A, { overlay: !0, hovered: !F && Y, selected: !F && _, unread: !F && E }),
            (0, i.jsx)(iV, { guild: d, disabled: N, isDragging: F, children: F ? eI : em }),
            S ? (0, i.jsx)(nt.Ay, { name: d.name, targetNode: t, onDragOverChanged: ea }) : null,
        ],
    });
});
var iz = n(64061);
let iX = r.memo(function (e) {
    let { guildNode: t, lowerBadge: n } = e,
        a = t.id,
        s = (0, _.bG)([ta.A], () => ta.A.getGuild(a)),
        l = il(s),
        o = (0, _.bG)([tm.A], () => tm.A.isFocused()),
        d = (0, _.bG)([nX.A], () => nX.A.isUnavailable(a)),
        u = (0, eh.A)((e) => e.guildId),
        c = iu(a),
        {
            badge: E,
            unread: f,
            isMentionLowImportance: A,
        } = (0, _.cf)([eR.default], () => ({
            badge: eR.default.getMentionCount(a),
            isMentionLowImportance: eR.default.getIsMentionLowImportance(a),
            unread: eR.default.hasUnread(a),
        })),
        h = n8(n5(r.useMemo(() => [a], [a]))),
        I = E + h.unreadCount,
        p = 0 === E && h.unreadCount > 0,
        m = (0, io.Ig)(s) && 0 === I,
        g = r.useMemo(
            () =>
                null != n
                    ? n
                    : p
                      ? (0, i.jsx)(ir.A, { count: I })
                      : m
                        ? (0, i.jsx)("div", {
                              className: iz.j,
                              children: (0, i.jsx)(ii.PauseIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  className: iz.v,
                                  width: 10,
                                  height: 10,
                              }),
                          })
                        : null,
            [n, p, I, m],
        );
    return (0, i.jsx)(i$, {
        ...e,
        guild: s,
        unavailable: d,
        animatable: o,
        selected: u === a,
        badge: I,
        isMentionLowImportance: A && 0 === h.unreadCount,
        lowerBadge: g,
        conjureWorking: h.working,
        unread: f,
        mediaState: c,
        guildJoinRequestStatus: l,
    });
});
var iq = n(954040),
    iQ = n(534514),
    iJ = n(43990),
    iZ = n(339350),
    i0 = n(475743),
    i1 = n(624458),
    i2 = n(408213),
    i3 = n(636449),
    i6 = n(928568);
function i4(e, t) {
    (0, tM.L3)(e, async () => {
        let { default: e } = await n.e(49056).then(n.bind(n, 97187));
        return (n) => (0, i.jsx)(e, { ...n, guild: t });
    });
}
function i5(e) {
    let { guildNode: t } = e,
        n = t.id,
        r = (0, _.bG)([is.A], () => is.A.getRequest(n)),
        a = (0, _.bG)([is.A], () => is.A.getJoinRequestGuild(n), [n]),
        s = (0, _.bG)([tm.A], () => tm.A.isFocused()),
        l = (0, _.bG)([tu.A], () => tu.A.getGuildId());
    return null == a
        ? null
        : (0, i.jsx)(i$, {
              guildNode: t,
              guild: a,
              animatable: s,
              draggable: !1,
              selected: n === l,
              preloadOnClick: !1,
              contextMenu: i4,
              lowerBadge:
                  r?.applicationStatus === iD.B5.REJECTED
                      ? (0, eA.eW)({ guildJoinRequestStatus: r.applicationStatus })
                      : void 0,
              route: eW.BVt.GUILD_MEMBER_VERIFICATION(n),
          });
}
var i8 = n(943536);
function i7(e) {
    let { onActivate: t, children: n } = e,
        a = r.useRef(null),
        s = (0, _.bG)([is.A], () => is.A.hasJoinRequestCoackmark()),
        l = r.useCallback(() => {
            i2.Ay.clearCoachmark();
        }, []),
        o = (0, i0.Ay)(s),
        d = r.useRef(null);
    return (
        r.useEffect(() => {
            s && s !== o && (t(), d.current?.ref?.current?.layerRef?.current?.updatePosition());
        }, [d, s, o, t]),
        (0, i.jsxs)("div", {
            className: i8.kL,
            children: [
                (0, i.jsx)(iq.Y, {
                    ref: d,
                    targetElementRef: a,
                    shouldShow: s,
                    renderPopout: () =>
                        (0, i.jsxs)("div", {
                            className: i8.jC,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: i8.Bm,
                                    children: [
                                        (0, i.jsxs)("div", {
                                            className: i8.q3,
                                            children: [
                                                (0, i.jsx)(iQ.D, {
                                                    variant: "heading-sm/medium",
                                                    children: W.intl.string(W.t["0YV0YE"]),
                                                }),
                                                (0, i.jsx)(eM.E, {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    children: W.intl.string(W.t["0UQVDL"]),
                                                }),
                                            ],
                                        }),
                                        (0, i.jsx)(iJ.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: W.intl.string(W.t["4r+amb"]),
                                            fullWidth: !0,
                                            onClick: l,
                                        }),
                                    ],
                                }),
                                (0, i.jsx)("div", { className: i8.ed }),
                            ],
                        }),
                    position: "right",
                    animationPosition: "right",
                    align: "top",
                    spacing: 16,
                    children: (e) => (0, i.jsx)("div", { ...e, className: i8.Ne, ref: a }),
                }),
                n,
            ],
        })
    );
}
function i9(e) {
    let { onActivate: t } = e,
        [n, a] = r.useState(!1),
        s = (0, _.bG)([tu.A], () => tu.A.getGuildId()),
        l = (0, _.bG)([is.A], () => is.A.hasFetchedRequestToJoinGuilds),
        o = (0, i6.A)(),
        d = (0, i0.Ay)(s),
        u = r.useMemo(() => {
            let e = (0, td.xW)({
                folderId: i3.U.PENDING_JOIN_REQUESTS_FOLDER,
                folderName: W.intl.string(W.t["scsU+l"]),
                expanded: n,
                guildIds: [],
            });
            for (let t of o) e.children.push((0, td.EL)(t, e.id));
            return e;
        }, [o, n]);
    r.useEffect(() => {
        n && !l && i1.A.fetchRequestToJoinGuilds();
    }, [n, l]);
    let c = null != s && o.includes(s);
    return (r.useEffect(() => {
        !n && c && d !== s && a(!0);
    }, [n, c, d, s]),
    0 === o.length)
        ? null
        : (0, i.jsx)(i7, {
              onActivate: t,
              children: (0, i.jsx)(n9.A, {
                  folderNode: u,
                  expanded: n,
                  selected: c,
                  draggable: !1,
                  sorting: !1,
                  onExpandCollapse: () => {
                      (a(!n), i2.Ay.clearCoachmark());
                  },
                  folderButtonSize: "icon",
                  folderButtonContent: (0, i.jsx)("div", {
                      className: i8.rH,
                      children: (0, i.jsx)(iZ.HourglassIcon, { size: "sm", color: "currentColor" }),
                  }),
                  renderChildNode: function (e, t, n) {
                      return e.type !== td.PJ.GUILD
                          ? null
                          : (0, i.jsx)(i5, { guildNode: e, "aria-setsize": n, "aria-posinset": t }, e.id);
                  },
              }),
          });
}
function re(e) {
    let { guildId: t } = e,
        n = r.useMemo(() => (0, td.EL)(t), [t]),
        a = (0, _.bG)([ta.A], () => ta.A.getGuild(t)),
        s = (0, _.bG)([tm.A], () => tm.A.isFocused()),
        l =
            t ===
            (0, eh.A)((e) => {
                let { guildId: t } = e;
                return t;
            }),
        o = iu(t);
    return null == a
        ? null
        : (0, i.jsx)(i$, { guildNode: n, guild: a, animatable: s, selected: l, draggable: !1, mediaState: o });
}
var rt = n(987566);
let rn = (0, ea.Fe)({
        createPromise: () =>
            Promise.all([
                n.e(601523),
                n.e(145006),
                n.e(954811),
                n.e(750179),
                n.e(172413),
                n.e(387671),
                n.e(135338),
                n.e(275967),
                n.e(51967),
                n.e(444113),
                n.e(686398),
                n.e(822943),
                n.e(253768),
                n.e(880186),
                n.e(684119),
                n.e(934081),
                n.e(817940),
                n.e(798533),
                n.e(483432),
                n.e(994542),
                n.e(255439),
                n.e(666088),
                n.e(327325),
                n.e(866475),
                n.e(796662),
                n.e(183715),
                n.e(237403),
                n.e(12343),
                n.e(461815),
                n.e(524434),
                n.e(849162),
                n.e(778716),
                n.e(570973),
                n.e(544571),
                n.e(399082),
                n.e(830228),
                n.e(953665),
                n.e(481647),
                n.e(749248),
                n.e(704434),
                n.e(900361),
                n.e(572963),
                n.e(391763),
                n.e(161275),
                n.e(761253),
                n.e(844780),
                n.e(356675),
                n.e(858164),
                n.e(977547),
                n.e(139970),
                n.e(780262),
                n.e(508371),
                n.e(655708),
                n.e(375441),
                n.e(177102),
                n.e(783276),
                n.e(741678),
                n.e(277016),
                n.e(432209),
                n.e(809489),
                n.e(288738),
                n.e(480436),
                n.e(676156),
                n.e(258398),
                n.e(658216),
                n.e(550033),
                n.e(417048),
                n.e(236946),
                n.e(458886),
                n.e(935483),
                n.e(692639),
                n.e(312466),
                n.e(713567),
                n.e(807476),
                n.e(533518),
                n.e(890480),
                n.e(363430),
                n.e(241232),
                n.e(440963),
                n.e(603303),
                n.e(954289),
                n.e(444567),
                n.e(308674),
                n.e(480945),
                n.e(437961),
                n.e(766031),
                n.e(151820),
                n.e(97009),
                n.e(394317),
                n.e(935072),
                n.e(695170),
                n.e(228850),
                n.e(469853),
                n.e(568881),
                n.e(306441),
                n.e(892759),
                n.e(760989),
                n.e(697367),
                n.e(598264),
                n.e(732316),
                n.e(749736),
                n.e(119454),
                n.e(127659),
                n.e(404374),
                n.e(795752),
                n.e(280098),
                n.e(897597),
                n.e(998882),
                n.e(898358),
                n.e(711949),
                n.e(332009),
                n.e(404732),
                n.e(288685),
                n.e(860003),
                n.e(955861),
                n.e(700811),
                n.e(924530),
                n.e(283166),
                n.e(418545),
                n.e(236999),
                n.e(607843),
                n.e(86336),
                n.e(528966),
                n.e(969743),
                n.e(515398),
                n.e(57729),
                n.e(116339),
                n.e(454588),
                n.e(340462),
                n.e(608249),
                n.e(260206),
                n.e(735395),
                n.e(408329),
                n.e(123363),
                n.e(79362),
                n.e(170643),
                n.e(102698),
                n.e(975076),
                n.e(697585),
                n.e(774698),
                n.e(247540),
                n.e(132124),
                n.e(972257),
                n.e(26843),
                n.e(484249),
                n.e(390797),
                n.e(229434),
                n.e(5331),
                n.e(941348),
                n.e(782425),
                n.e(279872),
                n.e(130706),
                n.e(303886),
                n.e(967154),
                n.e(96296),
            ]).then(n.bind(n, 489555)),
        webpackId: 489555,
        name: "NotificationsInboxButton",
    }),
    ri = (0, tl.uF)() ? 4 : 12 * !(0, tl.cX)();
function rr(e, t, n) {
    let i = e + t,
        r = 2 + t;
    return {
        iconSize: e,
        iconTotalSize: i,
        badgeVisibleBuffer: i - 16,
        separatorSize: r,
        heightBeforeGuilds: ri + r + n * i,
        bottomInset: 16,
    };
}
function ra(e) {
    return e.startsWith(eW.BVt.GUILD_DISCOVERY) || e.startsWith(eW.BVt.GLOBAL_DISCOVERY);
}
class rs {
    guildsTree;
    setScrolling;
    setIsScrolledToBottom;
    onScroll;
    sizes;
    scrollerRef = r.createRef();
    nodeRefs = {};
    timeout = new f.Ep();
    observer;
    constructor(e, t, n, i, r) {
        ((this.guildsTree = e),
            (this.setScrolling = t),
            (this.setIsScrolledToBottom = n),
            (this.onScroll = i),
            (this.sizes = r),
            (0, e9.u9)(this.getVisibleGuildIds));
    }
    setResizeObserver = () => {
        let e = this.scrollerRef.current?.getScrollerNode();
        null != e && ((this.observer = new ResizeObserver(this.handleScroll)), this.observer.observe(e));
    };
    clearResizeObserver = () => {
        (this.observer?.disconnect(), (this.observer = void 0));
    };
    setSizes(e) {
        ((this.sizes = e), this.onScroll());
    }
    setGuildsTree(e) {
        this.guildsTree = e;
    }
    scrollToGuild = (e, t) => {
        let n = this.scrollerRef.current;
        if (
            null == n ||
            (null == e && ra(window.location.pathname)) ||
            e === eW.sFm.SERVER_DISCOVERY_BADGE ||
            e === eW.sFm.E3_SERVER_DISCOVERY_BADGE
        )
            return;
        if (null == e) return void n.scrollTo({ to: 0, animate: t });
        let i = this.nodeRefs[e];
        for (; null == i;) {
            let t = this.guildsTree.getNode(e);
            if (t?.parentId == null) break;
            i = this.nodeRefs[t.parentId];
        }
        null != i && (0, c.vq)(i)
            ? n.scrollIntoViewNode({ node: i, animate: t, padding: 24 })
            : n.scrollTo({ to: 0, animate: t });
    };
    handleJumpToGuild = (e) => {
        this.scrollToGuild(e, !0);
    };
    scrollTo = (e) => {
        this.scrollerRef.current?.scrollTo(e);
    };
    scrollToBottom = () => {
        this.scrollerRef.current?.scrollToBottom();
    };
    isItemVisible = (e, t, n) => {
        let { iconTotalSize: i, badgeVisibleBuffer: r, heightBeforeGuilds: a, bottomInset: s } = this.sizes,
            l = this.scrollerRef.current;
        if (null == l) return !1;
        let o = n.findIndex((t) => ("string" == typeof t || null == t ? t === e : t.includes(e)));
        if (o < 0) return !1;
        let d = i * o + a,
            u = l.getScrollerState();
        return (!t && !!(d >= u.scrollTop)) || (!!t && !!(d + i + r <= u.scrollTop + u.offsetHeight - s));
    };
    getVisibleGuildIds = () => {
        let e = this.scrollerRef.current;
        if (null == e) return [];
        let t = e.getScrollerState().offsetHeight,
            n = e.getScrollerNode()?.getBoundingClientRect().top;
        return void 0 === n
            ? []
            : this.guildsTree
                  .sortedGuildNodes()
                  .filter((e) => {
                      let i = e.parentId ?? e.id,
                          r = this.nodeRefs[i];
                      if (null == r) return !1;
                      let a = r.getBoundingClientRect(),
                          s = a.top - n;
                      return s + a.height > 0 && s < t;
                  })
                  .map((e) => {
                      let { id: t } = e;
                      return t;
                  });
    };
    handleScroll = () => {
        (this.setScrolling(!0),
            this.timeout.start(200, () => this.setScrolling(!1)),
            this._handleScrollDebounced(),
            this._handleScrollThrottled());
    };
    _handleScrollDebounced = o().debounce(() => {
        let e = this.scrollerRef.current;
        if (null == e) return;
        let { scrollTop: t } = e.getScrollerState();
        (T.A.updateGuildListScrollTo(t), this.onScroll());
    }, 200);
    _handleScrollThrottled = o().throttle(() => {
        let e = this.scrollerRef.current;
        null != e && this.setIsScrolledToBottom(e.isScrolledToBottom());
    }, 100);
    setNodeRef = (e, t) => {
        this.nodeRefs[e] = t;
    };
}
function rl(e) {
    let {
            hideDms: t,
            scrollToTop: n,
            lurkingGuildIds: r,
            conjureRailShown: a,
            onCapVisibilityChange: s,
            conjurePinnedAppsShown: l,
        } = e,
        o = (0, ed.A)(),
        d = (0, i.jsx)(el, { shown: a }),
        u = l ? (0, i.jsx)(eo, {}) : null,
        c = (0, _.yK)([ta.A, tr.Ay], () => ta.A.getGuildIds().filter((e) => tr.Ay.isCurrentUserGuest(e))),
        E = r.concat(c),
        { entrypoint: f } = (0, tt.X8)({ location: "GuildsBar" });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(nW, {}),
            o ? null : d,
            o ? null : u,
            f === tt.RK.SERVER_RAIL_TOP && (0, i.jsx)(rn, {}),
            o ? (0, i.jsx)(eJ, {}) : null,
            (0, i.jsx)(y.H8, { onVisibilityChange: s }),
            o ? d : null,
            o ? u : null,
            !t && (0, i.jsx)(t0, {}),
            (0, i.jsx)($, {}),
            E.map((e) => (0, i.jsx)(re, { guildId: e }, e)),
            (0, i.jsx)(i9, { onActivate: n }),
        ],
    });
}
function ro(e) {
    let { guildDiscoveryButton: t, disableAppDownload: n, isOverlay: r, renderTreeNode: a, lurkingGuildIds: s } = e,
        [l] = (0, _.yK)([ts.Ay], () => {
            let e = ts.Ay.getGuildsTree();
            return [e, e.version];
        }),
        o = l.getRoots(),
        d = (0, _.yK)([ti.A], () => ti.A.getGeoRestrictedGuilds()).map((e) =>
            (0, i.jsx)(nc, { id: e.id, name: e.name, icon: e.icon }, e.id),
        );
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(h.B, {
                role: "group",
                "aria-label": W.intl.string(W.t["7hB4kg"]),
                gap: "xs",
                children: o.map((e, t) => a(e, t, o.length)),
            }),
            d,
            (0, i.jsx)(nJ, {}),
            r ? null : (0, i.jsx)(ns, { disableTooltip: s.length > 0, lastTargetNode: o[o.length - 1] }),
            r ? null : t,
            n ? null : (0, i.jsx)(t3, {}),
        ],
    });
}
function rd(e) {
    var t;
    let n,
        a,
        l,
        o,
        { disableAppDownload: c = tl.isPlatformEmbedded, isOverlay: E = !1, className: h, themeOverride: T } = e,
        [N] = (0, _.yK)([ts.Ay], () => {
            let e = ts.Ay.getGuildsTree();
            return [e, e.version];
        }),
        y = (0, _.bG)([te.A], () => te.A.lurkingGuildIds()),
        L = r.useMemo(() => (E ? [] : y), [y, E]),
        b = (0, _.bG)([R.A], () => R.A.isFullscreenInContext()),
        { isSorting: D, startSorting: v, stopSorting: P } = (0, to.A)(),
        M = r.useRef(!1),
        [U] = r.useState(() => new f.Ep()),
        w = r.useRef(null),
        G = r.useRef(null),
        { ref: x, ...k } = (0, u.$y)(),
        F = (0, I.R7)(),
        [B, V] = r.useState(!1),
        j = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE),
        Y = (0, p.r)(A.A.space.SPACE_XS),
        K = (0, ed.A)(),
        [$, z] = r.useState(!1),
        et =
            ((n = (0, X.TW)("GuildsBar")),
            (a = (0, _.bG)([Z.A], () => Z.A.isPinned())),
            (l = (0, q.tb)((0, d.zy)().pathname)),
            (o = (0, _.yK)([Q.Ay], () => Q.Ay.getUnloadedParticipatingProjectIds())),
            r.useEffect(() => {
                n && o.length > 0 && (0, ee.tF)(o);
            }, [n, o]),
            n && (l || a)),
        en = (function (e) {
            let t = (0, X.TW)(e),
                n = (0, q.WJ)((0, d.zy)().pathname),
                { hasAny: i, loadedCount: r } = (0, _.cf)(
                    [J.A, Q.Ay],
                    () => {
                        let e = J.A.getPinnedProjectIds(),
                            t = null == n || e.includes(n) ? e : [...e, n],
                            i = 0;
                        for (let e of t) {
                            let t = Q.Ay.getProject(e);
                            null != t && "user" === t.install_scope && (i += 1);
                        }
                        return { hasAny: t.length > 0, loadedCount: i };
                    },
                    [n],
                );
            return { shown: t && i, count: t ? r : 0 };
        })("GuildsBar"),
        { pathname: ei } = (0, d.zy)(),
        { entrypoint: er } = (0, tt.X8)({ location: "GuildsBar" }),
        ea = +!!K + +!!$ + +!!et + en.count + +(er === tt.RK.SERVER_RAIL_TOP),
        es = r.useMemo(() => {
            let e = rr(j, Y, 0);
            return new rs(
                N,
                V,
                eW.tEg,
                () => {
                    (w.current?.calculateState(), G.current?.calculateState());
                },
                e,
            );
        }, [j, Y, N]);
    (r.useLayoutEffect(() => {
        es.setSizes(rr(j, Y, ea));
    }, [es, j, Y, ea]),
        r.useEffect(
            () => (
                es.setResizeObserver(),
                () => {
                    es.clearResizeObserver();
                }
            ),
            [es],
        ),
        r.useEffect(() => {
            function e() {
                (w.current?.calculateState(), G.current?.calculateState());
            }
            return (eR.default.addChangeListener(e), () => eR.default.removeChangeListener(e));
        }, []));
    let { analyticsLocations: el } = (0, O.Ay)(C.A.GUILDS_LIST),
        eo = ra(ei),
        eu = r.useRef(null),
        {
            shouldShow: ec,
            handleTakeAction: e_,
            handleClose: eE,
        } = (function (e) {
            let t = (0, e1.f)("GlobalDiscoveryGamesTabCoachmark"),
                [n, i] = (0, e0.kn)(e && t ? [eZ.M.GLOBAL_DISCOVERY_GAMES_TAB_COACHMARK] : [], {
                    bypassAutoDismiss: !0,
                }),
                a = n === eZ.M.GLOBAL_DISCOVERY_GAMES_TAB_COACHMARK,
                s = r.useCallback(() => {
                    a && i(H.i.TAKE_ACTION);
                }, [a, i]);
            return {
                shouldShow: a,
                handleTakeAction: s,
                handleClose: r.useCallback(() => {
                    i(H.i.USER_DISMISS);
                }, [i]),
            };
        })(!E);
    ((0, S.u5)(() => {
        if (!M.current && 0 !== N.size) {
            if (!eo) {
                let { scrollTop: e } = tn.A.getGuildListDimensions();
                es.scrollTo({ to: e, animate: !1 });
            }
            return ((M.current = !0), () => U.stop());
        }
    }),
        r.useEffect(() => {
            if ((es.setGuildsTree(N), M.current || 0 === N.size)) return;
            let e = eh.A.getState().guildId;
            es.scrollToGuild(e, !1);
            let t = null;
            return eh.A.subscribe((e) => {
                let { guildId: n } = e;
                n !== t && ((t = n), es.scrollToGuild(t, !1));
            });
        }, [N, es]));
    let ef = r.useCallback(() => {
        es.scrollTo({ to: 0, animate: !1 });
    }, [es]);
    ((t = es.scrollToGuild),
        r.useEffect(() => {
            let e = null;
            function n() {
                let n = tu.A.getGuildId();
                n !== e && ((e = n ?? null), t(n ?? null, !1));
            }
            return (
                tu.A.addChangeListener(n),
                () => {
                    tu.A.removeChangeListener(n);
                }
            );
        }, [t]));
    let eA = r.useCallback(
            function e(t, n, r) {
                switch (t.type) {
                    case td.PJ.FOLDER:
                        return (0, i.jsx)(
                            it,
                            {
                                folderNode: t,
                                treeVersion: N.version,
                                setNodeRef: es.setNodeRef,
                                draggable: !0,
                                sorting: D,
                                onDragStart: v,
                                onDragEnd: P,
                                renderChildNode: e,
                                "aria-setsize": r,
                                "aria-posinset": void 0 !== n ? n + 1 : void 0,
                            },
                            t.id,
                        );
                    case td.PJ.GUILD:
                        return (0, i.jsx)(
                            iX,
                            {
                                guildNode: t,
                                setRef: es.setNodeRef,
                                draggable: !0,
                                sorting: D,
                                onDragStart: v,
                                onDragEnd: P,
                                "aria-setsize": r,
                                "aria-posinset": void 0 !== n ? n + 1 : void 0,
                            },
                            t.id,
                        );
                    default:
                        return null;
                }
            },
            [v, P, D, es.setNodeRef, N.version],
        ),
        eI = (0, i.jsx)(np, { ref: eu, selected: eo, className: rt.ai, onClick: e_ }),
        ep = er === tt.RK.SERVER_RAIL_BOTTOM;
    return (0, i.jsx)(O.f5, {
        value: el,
        children: (0, i.jsx)(m.N, {
            theme: T,
            children: (e) =>
                (0, i.jsxs)("nav", {
                    className: s()(rt.iE, h, e, { [rt.R]: b }),
                    "aria-label": W.intl.string(W.t.PjnF2t),
                    children: [
                        (0, i.jsx)(tR, {
                            ref: w,
                            isVisible: es.isItemVisible,
                            onJumpTo: es.handleJumpToGuild,
                            className: rt.Xl,
                            barClassName: rt.Sh,
                        }),
                        (0, i.jsxs)("div", {
                            ref: x,
                            ...k,
                            ...F,
                            role: "tree",
                            "aria-multiselectable": !1,
                            className: rt.B2,
                            children: [
                                (0, i.jsxs)(g.Ch, {
                                    className: s()({ [rt.XG]: !0, [rt.qw]: B }),
                                    fade: !0,
                                    experimental_useStack: !0,
                                    gap: "xs",
                                    ref: es.scrollerRef,
                                    onScroll: es.handleScroll,
                                    children: [
                                        (0, i.jsx)(rl, {
                                            scrollToTop: ef,
                                            lurkingGuildIds: L,
                                            conjureRailShown: et,
                                            onCapVisibilityChange: z,
                                            conjurePinnedAppsShown: en.shown,
                                        }),
                                        (0, i.jsx)(nK, {}),
                                        (0, i.jsx)(ro, {
                                            guildDiscoveryButton: eI,
                                            disableAppDownload: c,
                                            isOverlay: E,
                                            renderTreeNode: eA,
                                            lurkingGuildIds: L,
                                        }),
                                    ],
                                }),
                                ep &&
                                    (0, i.jsxs)("div", {
                                        children: [
                                            (0, i.jsx)(nK, { fullWidth: !0 }),
                                            (0, i.jsx)("div", { className: rt.JU, children: (0, i.jsx)(rn, {}) }),
                                        ],
                                    }),
                            ],
                        }),
                        ec && !b
                            ? (0, i.jsx)(e7, {
                                  discoverButtonRef: eu,
                                  scrollerRef: es.scrollerRef,
                                  onClick: e_,
                                  onRequestClose: eE,
                              })
                            : null,
                        (0, i.jsx)(tR, {
                            reverse: !0,
                            ref: G,
                            isVisible: es.isItemVisible,
                            onJumpTo: es.handleJumpToGuild,
                            className: s()(rt.LZ, { [rt.CH]: !E && !ep, [rt.c0]: !E && ep }),
                            barClassName: rt.Sh,
                        }),
                    ],
                }),
        }),
    });
}
let ru = r.memo(
    function (e) {
        let t = (0, N.A)("guildsnav");
        return (0, i.jsx)(u.hD, { navigator: t, children: (0, i.jsx)(rd, { ...e }) });
    },
    (e, t) => !1 === t.isVisible || (0, E.A)(e, t),
);
