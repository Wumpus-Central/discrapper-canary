n.d(t, { A: () => rr });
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
    y = n(43105),
    L = n(192308),
    b = n(366056),
    D = n(862328),
    v = n(939249),
    P = n(941971),
    M = n(900848),
    U = n(550591),
    w = n(93776);
let G = function (e) {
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
    return (0, i.jsxs)(M.c, {
        children: [
            h ? (0, i.jsx)(P.A, { overlay: !0, hovered: C, selected: c }) : null,
            (0, i.jsx)(U.A, {
                text: _,
                selected: c,
                children: (0, i.jsx)(D.Q, {
                    selected: !0,
                    upperBadge: E,
                    lowerBadge: f,
                    lowerBadgeSize: A,
                    children: (0, i.jsx)(v.D, {
                        innerRef: t,
                        onMouseEnter: () => {
                            (g?.(), O(!0));
                        },
                        onMouseLeave: () => {
                            (T?.(), O(!1));
                        },
                        onMouseDown: S,
                        className: s()(w.oZ, I, { [w.wH]: c || C }),
                        onClick: l,
                        "aria-label": R,
                        "aria-selected": c,
                        onContextMenu: o,
                        focusProps: { enabled: !1 },
                        ...N,
                        children: null != d && (0, i.jsx)(d, { className: w.sF, color: "currentColor" }),
                    }),
                }),
            }),
            m,
        ],
    });
};
var x = n(186111),
    k = n(103254),
    F = n(338803),
    B = n(532294),
    V = n(49999),
    H = n(171451),
    j = n(146587),
    W = n(269640);
let Y = { display: "contents", "--custom-checkpoint-primary": B.Kr };
function K() {
    let e = r.useRef(null),
        { visible: t, markAsDismissed: n } = (0, F.$L)("CheckpointGuildsBarEntrypoint"),
        a = (0, L.Rv)(),
        s = (0, _.bG)([x.A], () => x.A.hasLayers()),
        l = !a && !s;
    if (!t) return null;
    let o = () => {
        (0, k.D)(F.G5);
    };
    return (0, i.jsx)("div", {
        style: Y,
        children: (0, i.jsx)(G, {
            id: "checkpoint-intro",
            ref: e,
            onClick: o,
            "aria-label": j.intl.string(H.default["8hclXY"]),
            tooltip: l ? void 0 : j.intl.string(H.default["8hclXY"]),
            icon: $,
            className: W.H,
            children: (0, i.jsx)(y.A, {
                targetElementRef: e,
                shouldShow: l,
                position: "right",
                alignmentStrategy: "edge",
                align: "top",
                caretConfig: { align: "start" },
                graphic: { type: "image", src: "/assets/88d859762a7a6e23.webp", aspectRatio: "16/9" },
                title: j.intl.string(H.default.tgYaeZ),
                body: j.intl.string(H.default.BFc4lY),
                onRequestClose: () => n(V.i.USER_DISMISS),
                actions: [{ text: j.intl.string(H.default.UjtEWE), onClick: o }],
            }),
        }),
    });
}
function $() {
    return (0, i.jsx)(b.ExperimentalCheckpointIcon, { size: "md", color: "white" });
}
var z = n(499466),
    X = n(751841),
    q = n(260498),
    Q = n(827813),
    J = n(972013),
    Z = n(233470),
    ee = n(156150),
    et = n(717421);
let en = { friction: 28, tension: 600 };
function ei(e) {
    switch (e) {
        case "height":
        case "opacity":
            return { duration: 150, ...en };
        case "scale":
            return { ...en };
        default:
            throw Error(`getRailItemSpringConfig() - Invalid spring ${String(e)}`);
    }
}
var er = n(268218);
let ea = (0, er.Fe)({
    createPromise: () =>
        Promise.all([
            n.e(792746),
            n.e(929792),
            n.e(763096),
            n.e(916758),
            n.e(356664),
            n.e(295175),
            n.e(741111),
            n.e(414712),
            n.e(94376),
            n.e(443643),
            n.e(381821),
            n.e(745493),
            n.e(676821),
            n.e(773144),
            n.e(240613),
            n.e(469853),
            n.e(292270),
            n.e(382840),
            n.e(736683),
            n.e(914454),
            n.e(801169),
            n.e(484482),
        ]).then(n.bind(n, 101726)),
    webpackId: 101726,
    name: "ConjureRailFolder",
});
function es(e) {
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
        [{ height: u, opacity: c, scale: _ }, E] = (0, et.z)(() => {
            let e = +!!t;
            return { height: e, opacity: e, scale: e, config: ei };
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
        ? (0, i.jsx)(ee.animated.div, {
              style: {
                  opacity: c,
                  height: u.to([0, 1], [0, d]),
                  marginBottom: u.to([0, 1], [-a, 0]),
                  transform: _.to([0, 1], [0.5, 1]).to((e) => `scale(${e})`),
              },
              children: (0, i.jsx)("div", { ref: o, children: (0, i.jsx)(ea, {}) }),
          })
        : null;
}
let el = (0, er.Fe)({
    createPromise: () => Promise.all([n.e(611442), n.e(528384), n.e(570226), n.e(892332)]).then(n.bind(n, 319558)),
    webpackId: 319558,
    name: "ConjurePinnedAppsRail",
});
var eo = n(749884);
n(321073);
var ed = n(67811),
    eu = n(27232),
    ec = n(308528),
    e_ = n(933958),
    eE = n(969151),
    ef = n(771640),
    eA = n(366811),
    eh = n(616356),
    eI = n(734057),
    ep = n(309010),
    em = n(977997),
    eg = n(661191),
    eT = n(181079),
    eS = n(5180),
    eN = n(863005),
    eC = n(152007),
    eO = n(458294),
    eR = n(576705),
    ey = n(217366),
    eL = n(543465),
    eb = n(428784),
    eD = n(451394),
    ev = n(597601),
    eP = n(834730),
    eM = n(983851),
    eU = n(183623),
    ew = n(323384),
    eG = n(866665),
    ex = n(104171),
    ek = n(63995),
    eF = n(597886),
    eB = n(287809),
    eV = n(607567),
    eH = n(403362),
    ej = n(652215),
    eW = n(785332);
function eY(e, t) {
    return 0 === t.length
        ? null
        : (0, i.jsxs)("div", {
              className: eW.nM,
              children: [
                  (0, i.jsx)(e, { className: eW.RI, color: "currentColor" }),
                  (0, i.jsx)(ex.Ay, { guildId: void 0, users: t, max: 6 }),
              ],
          });
}
function eK() {
    let e = (0, _.yK)([eT.A, eI.A], () =>
            eg.default
                .keys(eT.A.getFavoriteChannels())
                .map((e) => eI.A.getChannel(e))
                .filter(eH.Vq),
        ),
        t = e.map((e) => e.id),
        n = e.filter((e) => e.type === ej.rbe.GUILD_VOICE),
        r = e.filter((e) => e.type === ej.rbe.GUILD_STAGE_VOICE).map((e) => e.id),
        a = (0, _.yK)(
            [eV.Ay],
            () =>
                o().flatMap(n, (e) =>
                    eV.Ay.getVoiceStatesForChannel(e).map((e) => {
                        let { user: t } = e;
                        return t;
                    }),
                ),
            [n],
        ),
        s = (0, _.yK)([ek.A], () =>
            o().flatMap(r, (e) =>
                ek.A.getMutableParticipants(e, eF.ip.SPEAKER)
                    .filter((e) => e.type === eF.wY.VOICE)
                    .map((e) => {
                        let { user: t } = e;
                        return t;
                    }),
            ),
        ),
        l = (0, _.bG)([ek.A], () => {
            let e = 0;
            for (let t of r) e += ek.A.getParticipantCount(t, eF.ip.AUDIENCE);
            return e;
        }),
        d = (0, _.yK)(
            [eh.A],
            () =>
                eh.A.getAllApplicationStreams()
                    .filter((e) => t.includes(e.channelId))
                    .map((e) => e.ownerId),
            [t],
        ),
        u = (0, _.yK)(
            [e_.Ay],
            () => {
                let e = e_.Ay.getEmbeddedActivitiesByChannel(),
                    n = [];
                for (let i of t) n.push(...(e.get(i)?.flatMap((e) => Array.from(e.userIds)) ?? []));
                return n;
            },
            [t],
        ),
        c = (0, _.yK)([eB.default], () => u.map((e) => eB.default.getUser(e)), [u]),
        E = (0, _.yK)([eB.default], () => d.map((e) => eB.default.getUser(e)), [d]),
        f = eY(
            eM.VoiceNormalIcon,
            a.filter((e) => !d.includes(e.id) && !u.includes(e.id)),
        ),
        A =
            0 === s.length
                ? null
                : (0, i.jsxs)("div", {
                      className: eW.nM,
                      children: [
                          (0, i.jsx)(eD.StageIcon, { size: "lg", color: "currentColor", className: eW.RI }),
                          (0, i.jsx)(ex.Ay, { guildId: void 0, users: s, max: 3 }),
                          (0, i.jsxs)("div", {
                              className: eW.GZ,
                              children: [
                                  (0, i.jsx)(ev.HeadphonesIcon, { size: "xs", color: "currentColor" }),
                                  (0, i.jsx)(eP.E, {
                                      className: eW._I,
                                      color: "text-default",
                                      variant: "body-xs/medium",
                                      children: l,
                                  }),
                              ],
                          }),
                      ],
                  }),
        h = eY(
            eU.ScreenArrowIcon,
            E.filter((e) => null != e && !u.includes(e.id)),
        ),
        I = eY(ew.AppsIcon, c);
    return (0, i.jsxs)(i.Fragment, { children: [A, f, h, I] });
}
function e$() {
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: s()(eW.nM, eW.Dl),
                children: (0, i.jsx)("span", { className: s()(eW.cN, eW.NT), children: j.intl.string(j.t.wMWyci) }),
            }),
            (0, i.jsx)(eK, {}),
        ],
    });
}
function ez(e) {
    let { "aria-label": t = !1, children: n } = e,
        a = r.useMemo(
            () =>
                (0, i.jsx)(eP.E, {
                    variant: "body-md/semibold",
                    color: "text-default",
                    className: eW.A_,
                    children: (0, i.jsx)(e$, {}),
                }),
            [],
        );
    return (0, i.jsx)(eG.m, {
        __unsupportedReactNodeAsText: a,
        hideOnClick: !0,
        spacing: 12,
        position: "right",
        "aria-label": !1 === t ? void 0 : t,
        asContainer: !0,
        children: n,
    });
}
var eX = n(195572);
let eq = { analyticsSource: { page: ej.liQ.GUILD_CHANNEL, section: ej.JJy.CHANNEL_LIST, object: ej.ZSU.CHANNEL } };
function eQ() {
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
        m = (0, eb.$)("favorite-server-context"),
        { favoriteGuildMuted: g, favoriteChannels: T } = (0, _.cf)([eT.A], () => ({
            favoriteChannels: eT.A.getFavoriteChannels(),
            favoriteGuildMuted: eT.A.favoriteGuildMuted,
        })),
        S = (0, _.bG)([ep.Ay], () => ep.Ay.getChannelId(ej.YYv)),
        N = (0, _.bG)([eI.A], () => eI.A.getChannel(S)),
        C = (0, eA.A)((e) => e.guildId),
        O = (0, eS.ai)(C),
        { badge: R, unread: y } = (0, _.cf)([eN.A, eI.A, eO.default, eC.A, eR.A, ey.Ay, eL.Ay], () => {
            let e = eg.default.keys(T),
                t = new Set();
            return e.reduce(
                (e, n) => {
                    let i = eI.A.getChannel(n),
                        r = i?.getGuildId(),
                        a = ey.Ay.getMentionCount(n);
                    if (
                        (t.has(n) || (t.add(n), (e.badge = e.badge + a)),
                        (e.unread = e.unread || (ey.Ay.hasUnread(n) && eO.default.shouldCountChannelUnread(i, a))),
                        null != r)
                    ) {
                        let i = eN.A.getActiveJoinedRelevantThreadsForParent(r, n);
                        for (let n in i) {
                            let i = ey.Ay.getMentionCount(n);
                            t.has(n) || (t.add(n), (e.badge += i));
                            let r = eI.A.getChannel(n);
                            e.unread = e.unread || (ey.Ay.hasUnread(n) && eO.default.shouldCountChannelUnread(r, i));
                        }
                    }
                    return e;
                },
                { badge: 0, unread: !1 },
            );
        }),
        L =
            ((t = null != (e = (0, _.bG)([ep.Ay], () => ep.Ay.getVoiceChannelId())) && null != T[e]),
            (n = (0, _.bG)([eh.A], () => {
                if (!t) return !1;
                let e = eh.A.getCurrentUserActiveStream();
                return null != e && null != T[e.channelId];
            })),
            (a = (0, _.bG)([eh.A], () => eh.A.getAllApplicationStreams().some((e) => null != T[e.channelId]))),
            (s = (0, _.bG)([em.A], () => t && null != e && em.A.hasVideo(e), [t, e])),
            (l = (0, _.yK)([e_.Ay], () =>
                eg.default.keys(T).reduce((e, t) => (e.push(...e_.Ay.getEmbeddedActivitiesForChannel(t)), e), []),
            )),
            (o = (0, _.bG)([e_.Ay], () =>
                Array.from(e_.Ay.getSelfEmbeddedActivities().values()).some((e) => {
                    let { location: t } = e,
                        n = (0, eE.H)(t);
                    return null != n && null != T[n];
                }),
            )),
            (d = l.length > 0),
            (c = !1),
            (E = !1),
            (f = !1),
            (A = !1),
            t ? ((c = !s), (E = s), (f = n), (A = o)) : ((f = a), (A = d)),
            (0, ef.oi)({ audio: c, video: E, screenshare: f, liveStage: !1, isCurrentUserConnected: t, activity: A })),
        b = R > 0 ? (0, ef.wN)(R) : null;
    return (0, i.jsxs)(M.c, {
        children: [
            (0, i.jsx)(P.A, { overlay: !0, selected: O, hovered: I, unread: y && !g }),
            (0, i.jsx)(ez, {
                children: (0, i.jsx)(D.Q, {
                    selected: !0,
                    upperBadge: L,
                    lowerBadge: b,
                    children: (0, i.jsx)("div", {
                        children: (0, i.jsx)(ed.j, {
                            ...h,
                            ariaLabel: j.intl.formatToPlainString(j.t["/uzRss"], {
                                guildName: j.intl.string(j.t.wMWyci),
                                mentions: R,
                            }),
                            "aria-selected": O,
                            to: { pathname: ej.BVt.CHANNEL(ej.YYv, S), state: eq },
                            selected: O || I,
                            onMouseEnter: () => p(!0),
                            onMouseLeave: () => p(!1),
                            onMouseDown: function () {
                                null != N && ec.A.preload(N.guild_id, N.id);
                            },
                            onContextMenu: m,
                            children: (0, i.jsx)(eu.StarIcon, {
                                size: "custom",
                                color: "currentColor",
                                className: eX.w,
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
var eJ = n(554146),
    eZ = n(263775),
    e0 = n(185951),
    e1 = n(533129),
    e2 = n(837057),
    e3 = n(488995),
    e6 = n(772177),
    e5 = n(768942);
function e8(e, t, n) {
    let i = t.getBoundingClientRect(),
        r = n.getBoundingClientRect();
    if (Math.min(i.bottom, r.bottom) - Math.max(i.top, r.top) >= 0.5 * i.height) {
        let t = e.offsetParent?.getBoundingClientRect().top ?? 0;
        ((e.style.top = `${i.top - t}px`), (e.style.bottom = "auto"));
    } else (e.style.removeProperty("top"), e.style.removeProperty("bottom"));
}
function e4(e) {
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
            ((0, e1.WL)({ source: e3.st.GAMES_TAB_COACHMARK }),
                (0, e2.transitionToGlobalDiscovery)({ tab: e3.GlobalDiscoveryTab.GAMES }),
                a());
        }, [a]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", { ref: o, className: e5.Y }),
            d
                ? (0, i.jsx)(y.A, {
                      targetElementRef: l,
                      position: "right",
                      alignmentStrategy: "edge",
                      align: "bottom",
                      caretConfig: { align: "end" },
                      title: j.intl.string(e6.default.fr7A8J),
                      body: j.intl.string(e6.default.d52k7Y),
                      graphic: {
                          type: "image",
                          src: "https://cdn.discordapp.com/assets/content/7cac91fa7947d949e265315fad6d550d743b3e422de7c61a36bdf58228e55903.svg",
                      },
                      actions: [{ text: j.intl.string(j.t.RzWDqY), variant: "primary", onClick: u }],
                      onRequestClose: s,
                  })
                : null,
        ],
    });
}
var e7 = n(633965),
    e9 = n(857071),
    te = n(851109),
    tt = n(72314),
    tn = n(543897),
    ti = n(696451),
    tr = n(71393),
    ta = n(711014),
    ts = n(723702),
    tl = n(757780),
    to = n(263715),
    td = n(967198),
    tu = n(173860),
    tc = n(111267),
    t_ = n(383394),
    tE = n(131677),
    tf = n(73153);
let tA = {};
class th extends _.Ay.PersistedStore {
    static displayName = "ViewHistoryStore";
    static persistKey = "ViewHistoryStore";
    initialize(e) {
        null != e &&
            Object.keys(e).forEach((t) => {
                "number" == typeof e[t] && (tA[t] = e[t]);
            });
    }
    getState() {
        return tA;
    }
    hasViewed(e) {
        return null != tA[e];
    }
}
let tI = new th(tf.h, {
    VIEW_HISTORY_MARK_VIEW: function (e) {
        let { key: t } = e;
        tA[t] = Date.now();
    },
});
var tp = n(531685),
    tm = n(583613);
let tg = "app-download-item",
    tT = "add-server-item";
function tS() {
    return !1;
}
function tN(e) {
    let t = eO.default.getMutableGuildStates();
    return (
        (e === ej.sFm.SERVER_DISCOVERY_BADGE && !tI.hasViewed(ej.sFm.SERVER_DISCOVERY_BADGE)) ||
        (e !== tg && e !== tT && t[e ?? "null"]?.highImportanceMentionCount > 0)
    );
}
let tC = (0, tm.L_)((e, t, n) => ["null", ...t, ...e, tT, ej.sFm.E3_SERVER_DISCOVERY_BADGE, tg]);
function tO(e) {
    let { ref: t, ...n } = e,
        r = (0, _.yK)([ta.Ay, tE.A, eO.default], () =>
            tC(ta.Ay.getGuildFolders(), tE.A.getUnreadPrivateChannelIds(), eO.default.getStoreChangeSentinel()),
        ),
        a = (0, _.bG)([tp.A], () => tp.A.isFocused()),
        s = (0, _.bG)([t_.A], () => t_.A.getExpandedFolders()),
        { colors: l, onCalculate: o } = (0, tc.A)("guild", n.onCalculate);
    return (0, i.jsx)(tu.A, {
        ...n,
        ref: t,
        items: r,
        isUnread: tS,
        textUnread: j.intl.string(j.t.y2b7CA),
        textMention: j.intl.string(j.t.y2b7CA),
        isMentioned: tN,
        animate: a,
        expandedFolders: s,
        mentionColor: l?.background,
        mentionTextColor: l?.text,
        onCalculate: o,
    });
}
n(667532);
var tR = n(628274),
    ty = n(495867),
    tL = n(778712),
    tb = n(812993),
    tD = n(442433),
    tv = n(620982),
    tP = n(571694),
    tM = n(47167),
    tU = n(598104),
    tw = n(976860),
    tG = n(114129),
    tx = n(297334),
    tk = n(812020),
    tF = n(907459),
    tB = n(994500),
    tV = n(145408);
let tH = (0, n(400845).Ay)({
    kind: "user",
    name: "2026-10-guild-tooltip-lazy-content",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function tj(e) {
    let t = tH.useConfig({ location: e }).enabled,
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
function tW(e) {
    let { icon: t, users: n } = e;
    return 0 === n.length
        ? null
        : (0, i.jsxs)("div", {
              className: eW.nM,
              children: [
                  (0, i.jsx)(t, { className: eW.RI, color: "currentColor" }),
                  (0, i.jsx)(ex.Ay, { users: n, max: 6 }),
              ],
          });
}
function tY(e) {
    let { muteConfig: t, className: n } = e;
    return t?.end_time == null
        ? (0, i.jsx)(eP.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              className: n,
              children: j.intl.string(j.t.fpKdS1),
          })
        : (0, i.jsx)(tV.A, { muteConfig: t, className: n });
}
function tK(e) {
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
        (n = (0, _.bG)([tB.A], () => tB.A.getBlockedOrIgnoredIDs())),
        (a = (0, _.bG)([tk.A], () => tk.A.getUserAffinitiesMap(), [])),
        (l = (0, _.yK)(
            [e_.Ay, eB.default],
            () =>
                e_.Ay.getEmbeddedActivitiesForChannel(t)
                    .flatMap((e) => Array.from(e.userIds))
                    .map((e) => eB.default.getUser(e)),
            [t],
        )),
        (o = r.useMemo(() => (0, tx.aw)(l, n), [l, n])),
        (d = r.useMemo(() => (0, tF.L)(o, a, "DirectMessageTooltip - activityUsers"), [o, a])),
        (u = (0, _.yK)(
            [eh.A, eB.default],
            () => {
                let e = eh.A.getAllApplicationStreamsForChannel(t)
                    .map((e) => e.ownerId)
                    .map((e) => eB.default.getUser(e));
                return (0, tx.aw)(e, n);
            },
            [t, n],
        )),
        (c = r.useMemo(() => (0, tx.aw)(u, n), [u, n])),
        (E = r.useMemo(() => (0, tF.L)(c, a, "DirectMessageTooltip - activityUsers"), [c, a])),
        (f = r.useMemo(() => E.filter((e) => !d.some((t) => t.id === e.id)), [E, d])),
        (A = (0, _.yK)(
            [eV.Ay],
            () => {
                let e = eV.Ay.getVoiceStatesForChannel(p).map((e) => {
                    let { user: t } = e;
                    return t;
                });
                return (0, tx.aw)(e, n);
            },
            [p, n],
        )),
        (h = r.useMemo(() => (0, tx.aw)(A, n), [A, n])),
        (I = r.useMemo(() => (0, tF.L)(h, a, "DirectMessageTooltip - voiceUsers"), [h, a])),
        {
            voiceUsers: r.useMemo(
                () => I.filter((e) => !d.some((t) => t.id === e.id) && !E.some((t) => t.id === e.id)),
                [I, d, E],
            ),
            streamUsers: f,
            activityUsers: d,
        }),
        N = (0, i.jsx)(tW, { icon: eM.VoiceNormalIcon, users: S }),
        C = (0, i.jsx)(tW, { icon: eU.ScreenArrowIcon, users: T }),
        O = (0, i.jsx)(tW, { icon: ew.AppsIcon, users: g }),
        { isMuted: R, muteConfig: y } = (0, _.cf)(
            [eL.Ay],
            () => ({ isMuted: eL.Ay.isChannelMuted(null, m), muteConfig: eL.Ay.getChannelMuteConfig(null, m) }),
            [m],
        );
    return (0, i.jsxs)(i.Fragment, {
        children: [
            N,
            C,
            O,
            R ? (0, i.jsx)(tY, { muteConfig: y, className: s()(eW.LM, { [eW.Sx]: null != N || null != C }) }) : null,
        ],
    });
}
function t$(e) {
    let { channel: t } = e,
        n = (0, tM.Ay)(t);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: s()(eW.nM, eW.Dl),
                children: (0, i.jsx)("span", { className: s()(eW.cN, eW.NT), children: n }),
            }),
            (0, i.jsx)(tK, { channel: t }),
        ],
    });
}
function tz(e) {
    let { channel: t, children: n } = e,
        a = (0, tM.Ay)(t),
        { shouldRenderRichContent: s, handleTooltipShow: l, handleTooltipHide: o } = tj("DirectMessageTooltip"),
        d = r.useMemo(
            () =>
                (0, i.jsx)(eP.E, {
                    variant: "body-md/semibold",
                    color: "text-default",
                    className: eW.A_,
                    children: s ? (0, i.jsx)(t$, { channel: t }) : a,
                }),
            [t, a, s],
        );
    return (0, i.jsx)(eG.m, {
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
class tX extends r.PureComponent {
    static defaultProps = { badge: 0, audio: !1, video: !1, isCurrentUserInThisDMCall: !1 };
    state = {
        hovered: !1,
        animating: !0,
        controller: new ee.Controller({ scale: 0, height: 0, opacity: 0, config: ei }),
    };
    componentWillEnter(e) {
        let { controller: t } = this.state;
        (e(),
            t
                .update({ immediate: !tp.A.isFocused(), height: 1, opacity: 1, scale: 1, config: ei })
                .start()
                .then(() => this.setState({ animating: !1 })));
    }
    componentWillAppear(e) {
        let { controller: t } = this.state;
        t.update({ immediate: !0, scale: 1, opacity: 1, height: 1, config: ei }).start().then(e);
    }
    componentWillLeave(e) {
        let { controller: t } = this.state;
        this.setState({ animating: !0 }, () =>
            t.update({ immediate: !tp.A.isFocused(), height: 0, opacity: 0, scale: 0, config: ei }).start().then(e),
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
            t = e.type === ej.rbe.DM ? eB.default.getUser(e.getRecipientId()) : null;
        return null != t ? t.getAvatarURL(void 0, 48, !1) : (0, tP.Y)(e);
    }
    handleSelectChannel = () => {
        let { channel: e } = this.props;
        (0, tG.KV)(e.id, "guilds_bar") || (0, tw.pX)(ej.BVt.CHANNEL(ej.ME, e.id));
    };
    handleContextMenu = (e) => {
        let { channel: t } = this.props,
            r = t.type === ej.rbe.DM ? eB.default.getUser(t.getRecipientId()) : null;
        null != r
            ? (0, tD.L3)(e, async () => {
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
                      n.e(776273),
                      n.e(713708),
                      n.e(146652),
                      n.e(391763),
                      n.e(571210),
                      n.e(491001),
                      n.e(189673),
                      n.e(88342),
                      n.e(489749),
                      n.e(311802),
                      n.e(698965),
                      n.e(797558),
                      n.e(576432),
                      n.e(229787),
                      n.e(451162),
                      n.e(576665),
                      n.e(235313),
                      n.e(579245),
                      n.e(947502),
                      n.e(965789),
                      n.e(245996),
                      n.e(700792),
                      n.e(935483),
                      n.e(552172),
                      n.e(838056),
                      n.e(150773),
                      n.e(529422),
                      n.e(823427),
                      n.e(508829),
                      n.e(309291),
                      n.e(307059),
                      n.e(516054),
                      n.e(17244),
                      n.e(298199),
                      n.e(861649),
                      n.e(439778),
                  ]).then(n.bind(n, 385913));
                  return (n) => (0, i.jsx)(e, { ...n, channel: t, user: r });
              })
            : (0, tD.L3)(e, async () => {
                  let { default: e } = await Promise.all([
                      n.e(926132),
                      n.e(393336),
                      n.e(893190),
                      n.e(146652),
                      n.e(391763),
                      n.e(491001),
                      n.e(489749),
                      n.e(947502),
                      n.e(965789),
                      n.e(935483),
                      n.e(150773),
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
                (0, i.jsx)(ed.j, {
                    onClick: this.handleSelectChannel,
                    onMouseEnter: () => this.setState({ hovered: !0 }),
                    onMouseLeave: () => this.setState({ hovered: !1 }),
                    selected: n || E,
                    ariaLabel:
                        null != t
                            ? [
                                  j.intl.formatToPlainString(j.t.hKarnZ, { name: t, mentions: r }),
                                  d ? j.intl.string(j.t["fk1/bX"]) : u ? j.intl.string(j.t["NGg/fm"]) : null,
                              ]
                                  .filter(Boolean)
                                  .join(", ")
                            : "",
                    onContextMenu: this.handleContextMenu,
                    icon: A ? void 0 : this.getChannelIcon(),
                    backgroundStyle: A ? "on-hover" : "always",
                    children: A
                        ? (0, i.jsx)(tU.A, {
                              channel: e,
                              size: tL._3.SIZE_40,
                              facepileSizeOverride: tL._3.SIZE_32,
                              "aria-hidden": !0,
                          })
                        : void 0,
                    ..._,
                });
        return (0, i.jsx)(ee.animated.div, {
            style: this.getAnimatedStyle(),
            children: (0, i.jsxs)(M.c, {
                children: [
                    (0, i.jsx)(P.A, { overlay: !0, hovered: !f && E, selected: !f && n, unread: !f && c }),
                    (0, i.jsx)(tz, {
                        channel: e,
                        children: (0, i.jsx)(D.Q, {
                            rounded: !0,
                            selected: !1,
                            lowerBadge: r > 0 ? (0, ef.wN)(r, void 0, !0) : null,
                            upperBadge: (0, ef.oi)({ audio: a, video: s, screenshare: l, isCurrentUserConnected: o }),
                            lowerBadgeSize: { width: (0, tb.o6)(r) },
                            children: h(),
                        }),
                    }),
                ],
            }),
        });
    }
}
function tq(e) {
    let { ref: t, ...n } = e,
        r = n.channel.id,
        a = (0, tM.Ay)(n.channel),
        s = (0, u.Vd)(r, 2),
        l = (0, _.bG)([ty.A], () => ty.A.getChannelId(), []),
        o = (0, _.bG)([R.A], () => R.A.getMode(r), [r]),
        d = (0, _.bG)([eh.A], () => eh.A.getAllApplicationStreamsForChannel(r).length > 0),
        c = (0, _.bG)([eV.Ay], () => eV.Ay.getVoiceStatesForChannel(n.channel).length > 0, [n.channel]),
        E = (0, _.bG)([ep.Ay], () => ep.Ay.getChannelId(), []),
        f = (0, _.bG)([ey.Ay], () => ey.Ay.getMentionCount(r), [r]),
        h = l === r,
        { isIncomingCall: I, isOngoingCall: m } = (0, tv.A)(r),
        g = !1,
        T = !1;
    (h || c) && ((g = o === ej._Of.VOICE), (T = o === ej._Of.VIDEO));
    let S = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE);
    return (0, i.jsx)(tX, {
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
function tQ() {
    (0, _.bG)([eI.A], () => eI.A.getPrivateChannelsVersion());
    let e = eI.A.getMutablePrivateChannels(),
        t = (0, _.yK)([tE.A], () => tE.A.getUnreadPrivateChannelIds()),
        { selectedVoiceGuildId: n, selectedVoiceChannelId: a } = (0, _.cf)([ty.A], () => ({
            selectedVoiceGuildId: ty.A.getGuildId(),
            selectedVoiceChannelId: ty.A.getChannelId(),
        })),
        s = t.map((t) => {
            let n = e[t];
            return null == n || n.id === a ? null : (0, i.jsx)(tq, { channel: n }, n.id);
        }),
        l = null == n && null != a ? e[a] : null;
    return (
        null != l && s.unshift((0, i.jsx)(tq, { channel: l }, l.id)),
        (0, i.jsx)(h.B, {
            id: "guild-list-unread-dms",
            role: "group",
            "aria-label": j.intl.string(j.t.YUU0RF),
            gap: "xs",
            hidden: s.length < 1,
            children: (0, i.jsx)(tR.F, { component: r.Fragment, children: s }),
        })
    );
}
var tJ = n(32880);
let tZ = "DOWNLOAD_APPS";
function t0() {
    let e = (0, L.re)((e) => (0, L.fD)(e, tZ));
    return (0, i.jsx)(G, {
        id: "app-download-button",
        onClick: () => {
            (0, L.mM)(
                async () => {
                    let { default: e } = await Promise.resolve().then(n.bind(n, 987482));
                    return (t) => (0, i.jsx)(e, { source: "Guilds", ...t });
                },
                { modalKey: tZ },
            );
        },
        selected: e,
        tooltip: j.intl.string(j.t.Z7jwrJ),
        icon: tJ.DownloadIcon,
    });
}
var t1 = n(245604),
    t2 = n(630685),
    t3 = n(272613),
    t6 = n(398884),
    t5 = n(772366),
    t8 = n(728321),
    t4 = n(260509),
    t7 = n(531053),
    t9 = n(819638),
    ne = n(260727);
let nt = { origin: { x: -16, y: 0 }, targetWidth: 48, targetHeight: 48, offset: { x: 0, y: 0 } };
function nn(e) {
    (0, tD.L3)(e, async () => {
        let { default: e } = await n.e(117288).then(n.bind(n, 4571));
        return (t) => (0, i.jsx)(e, { ...t });
    });
}
function ni(e) {
    let { disableTooltip: t, lastTargetNode: n } = e,
        a = (0, _.yK)([tr.A], () => tr.A.getGuildsArray()),
        s = (0, _.bG)([eB.default], () => eB.default.getCurrentUser()),
        l = r.useMemo(() => a.some((e) => (0, t4.bM)(e, s)), [a, s]),
        o = (0, L.re)((e) => (0, L.fD)(e, t9.fc)),
        { analyticsLocations: d } = (0, O.Ay)(),
        u = { showPill: !1, id: "create-join-button", selected: o, onContextMenu: nn, icon: t1.CirclePlusIcon };
    return (0, i.jsx)("div", {
        className: ne.Uq,
        children: (0, i.jsxs)(t8.A, {
            tutorialId: l ? "create-more-servers" : "create-first-server",
            inlineSpecs: nt,
            position: "right",
            disabled: t,
            children: [
                (0, i.jsx)(G, {
                    ...u,
                    onClick: function () {
                        if ((0, t6.Sn)())
                            (0, t5.A)({
                                analyticsSource: { page: ej.ThZ.CREATE_JOIN_GUILD_MODAL },
                                analyticsLocation: {
                                    page: ej.ThZ.CREATE_JOIN_GUILD_MODAL,
                                    section: ej.JJy.GUILD_CAP_UPSELL_MODAL,
                                },
                                analyticsLocations: d,
                            });
                        else {
                            let e = (0, t2.i)("guild_list_add_server");
                            t3.A.openCreateGuildModal({ location: "Guild List", ...(e && { joinFirst: e }) });
                        }
                    },
                    tooltip: j.intl.string(j.t.l5WIbf),
                }),
                null != n &&
                    (0, i.jsx)(t7.Ay, { name: j.intl.string(j.t["45xjM5"]), targetNode: n, below: !0, noCombine: !0 }),
            ],
        }),
    });
}
var nr = n(565787),
    na = n(791606),
    ns = n(486020),
    nl = n(183588);
function no(e) {
    let [t, a] = r.useState(!1),
        s = (0, u.Vd)(`guild-${e.id}`);
    return (0, i.jsx)(M.c, {
        children: (0, i.jsx)(U.A, {
            text: e.name,
            children: (0, i.jsx)(D.Q, {
                className: nl.o,
                selected: t,
                lowerBadge: (0, i.jsx)(tb.fk, { icon: (0, nr.k)(na.A), disableColor: !0, className: nl._ }),
                children: (0, i.jsx)(ed.j, {
                    name: e.name,
                    onMouseEnter: function () {
                        a(!0);
                    },
                    onMouseLeave: function () {
                        a(!1);
                    },
                    onClick: function () {
                        (0, L.mM)(async () => {
                            let { default: t } = await n.e(642945).then(n.bind(n, 537560));
                            return (n) => (0, i.jsx)(t, { name: e.name, guildId: e.id, ...n });
                        });
                    },
                    icon:
                        null != e.icon
                            ? ns.Ay.getGuildIconURL({ id: e.id, icon: e.icon, canAnimate: !1, size: 42 })
                            : null,
                    ...s,
                }),
            }),
        }),
    });
}
var nd = n(696292),
    nu = n(836480),
    nc = n(726845),
    n_ = n(310419),
    nE = n(324580),
    nf = n(577090);
let nA = function (e) {
    let { selected: t, onClick: n, questId: a, className: s, ref: l } = e,
        o = r.useCallback(() => {
            (0, e1.WL)({ source: e3.st.GUILDS_BAR_ICON });
            let e = void 0 !== a ? e3.GlobalDiscoveryTab.QUESTS : nc.A.getField("selectedTab");
            switch (e) {
                case e3.GlobalDiscoveryTab.QUESTS:
                    return (0, e2.transitionToGlobalDiscovery)({
                        tab: e3.GlobalDiscoveryTab.QUESTS,
                        location: nf.rE.DISCOVERY_COMPASS,
                        questContent: nd.u.DISCOVERY_COMPASS,
                        questId: a,
                    });
                case e3.GlobalDiscoveryTab.SERVERS:
                    return (0, e2.transitionToGlobalDiscovery)({
                        tab: e3.GlobalDiscoveryTab.SERVERS,
                        entrypoint: nE.J8.GUILDS_BAR,
                    });
                case e3.GlobalDiscoveryTab.APPS:
                    return (0, e2.transitionToGlobalDiscovery)({
                        tab: e3.GlobalDiscoveryTab.APPS,
                        newSessionState: {
                            entrypoint: { name: n_.sW.GLOBAL_DISCOVERY_BUTTON },
                            restorePreviousView: !0,
                        },
                    });
                default:
                    return (0, e2.transitionToGlobalDiscovery)({ tab: e });
            }
        }, [a]);
    return (0, i.jsx)(G, {
        id: "guild-discover-button",
        ref: l,
        className: s,
        onClick: () => {
            (o(), void 0 !== n && n());
        },
        selected: t,
        tooltip: j.intl.string(j.t["4nEZLk"]),
        icon: nu.CompassIcon,
    });
};
var nh = n(506774),
    nI = n(509963),
    np = n(111159),
    nm = n(793943),
    ng = n(927578),
    nT = n(350972),
    nS = n(677056),
    nN = n(526162),
    nC = n(236814);
function nO() {
    let [e, t, n] = (0, _.yK)([eB.default, nN.A], () => [
            nN.A.getCurrentDesktopIcon(),
            ng.Ay.isPremium(eB.default.getCurrentUser()),
            nN.A.canKeepDesktopIconWithoutPremium(nN.A.getCurrentDesktopIcon()),
        ]),
        r = (0, nm.fy)().activePanel === nm.HP.APP_ICON,
        a = (0, nC.gG)(e),
        s = a.id !== nT.LW.DEFAULT && (t || n || r),
        l = (0, i.jsx)(np.ClydeIcon, { size: "custom", color: "currentColor", width: 24, height: 24 });
    return null != a && s ? (0, i.jsx)(nS.A, { id: a.id, size: nC.N8.SIZE_48 }) : l;
}
var nR = n(531260),
    ny = n(411976),
    nL = n(912309),
    nb = n(400492),
    nD = n(875112),
    nv = n(619921),
    nP = n(659096),
    nM = n(966846),
    nU = n(674378),
    nw = n(394953),
    nG = n(682901),
    nx = n(235079),
    nk = n(222219);
let nF = { origin: { x: -16, y: 0 }, targetWidth: 48, targetHeight: 48, offset: { x: 0, y: 0 } };
function nB(e) {
    let { selected: t, user: n, badge: a, link: s, showProgressBadge: l } = e,
        [o, d] = r.useState(!1),
        [c, _] = r.useState(!1),
        [E, f] = r.useState(null),
        [A, h] = r.useState(0),
        I = (0, u.Vd)("home"),
        p = (0, nm.fy)().activePanel === nm.HP.APP_ICON;
    function m() {
        (f(null), h(0), clearTimeout(E));
    }
    if (null == n) return null;
    let g = j.intl.string(j.t.YUU0RF);
    c && (g = nh.w.get(ej.wqg) ? j.intl.string(j.t["nkq1l+"]) : j.intl.string(j.t.Be8Q5E));
    let T = null;
    !t && l && (T = (0, i.jsx)(nI.A, { className: nk.Cp, determineOwnVisibility: !1 }));
    let S = t || o || p,
        N = (0, i.jsx)(D.Q, {
            selected: !0,
            lowerBadge: a > 0 ? (0, ef.wN)(a) : null,
            upperBadge: T,
            lowerBadgeSize: { width: (0, tb.o6)(a) },
            children: (0, i.jsx)(ed.j, {
                onMouseEnter: () => d(!0),
                onMouseLeave: () => d(!1),
                onClick: function () {
                    if (!__OVERLAY__ && (null != E && clearTimeout(E), f(setTimeout(m, 500)), h(A + 1), 15 === A)) {
                        m();
                        let e = !nh.w.get(ej.wqg);
                        (nh.w.set(ej.wqg, e),
                            e && nh.w.set(nx.L, !0),
                            e ? (0, nb.Ak)("discodo") : (0, nb.Ak)("user_leave"),
                            _(!0),
                            setTimeout(() => {
                                _(!1);
                            }, 1e3));
                    }
                },
                selected: S,
                ariaLabel: j.intl.string(j.t.YUU0RF),
                "aria-owns": "guild-list-unread-dms",
                "aria-selected": t,
                ...I,
                to: {
                    pathname: s,
                    state: {
                        analyticsSource: {
                            page: ej.liQ.GUILD_CHANNEL,
                            section: ej.JJy.NAVIGATION,
                            object: ej.ZSU.BUTTON_HOME,
                        },
                    },
                },
                children: (0, i.jsx)(nO, {}),
            }),
        });
    return (0, i.jsx)("div", {
        className: nk.Uq,
        "data-guilds-bar-home": !0,
        children: (0, i.jsx)(t8.A, {
            inlineSpecs: nF,
            tutorialId: "friends-list",
            position: "right",
            children: (0, i.jsxs)(M.c, {
                children: [
                    (0, i.jsx)(P.A, { overlay: !0, selected: t, hovered: o }),
                    (0, i.jsx)(U.A, { hideOnClick: !0, text: g, selected: t, children: N }),
                ],
            }),
        }),
    });
}
function nV() {
    let e = (function () {
            let e = (0, eA.A)((e) => e.guildId),
                { pathname: t } = (0, d.zy)(),
                n = t.startsWith(ej.BVt.GUILD_DISCOVERY) || t.startsWith(ej.BVt.GLOBAL_DISCOVERY),
                i = t.startsWith(ej.BVt.GUILD_MEMBER_VERIFICATION("")),
                r = (0, nw.lI)(),
                a = t.startsWith(ej.BVt.CONJURE);
            return null == e && !(n || i || r || a);
        })(),
        t = (0, _.bG)([nM.A, nP.A], () => {
            let e = (0, nI.v)(nM.A.activeItems, nP.A),
                { total: t, progress: n } = nU.zY(e),
                i = nU.uA(n, t);
            return i > 0 && i < 100;
        }),
        n = (0, nL.kX)(),
        r = Object.keys(nG.kb),
        a = (0, nR.A)(),
        { unviewedTrialCount: s, unviewedDiscountCount: l } = (0, _.cf)([nD.A], () => ({
            unviewedTrialCount: nD.A.getUnacknowledgedOffers(r).length,
            unviewedDiscountCount: nD.A.getUnacknowledgedDiscountOffers().length,
        })),
        o = a.fractionalState === nG.xc.NONE ? s + l : 0,
        u = (0, _.bG)([eB.default], () => eB.default.getCurrentUser()),
        c = (0, ny.W)(),
        E = n + o + c,
        f = E === o && o > 0 && n + c === 0,
        A = nv.A.getHomeLink();
    return (
        f && (A = ej.BVt.APPLICATION_STORE),
        (0, i.jsx)(nB, {
            selected: e,
            user: u,
            selectedChannelId: ep.Ay.getChannelId(ej.ME),
            badge: E,
            link: A,
            showProgressBadge: t,
        })
    );
}
var nH = n(545328);
function nj(e) {
    let { fullWidth: t } = e;
    return (0, i.jsx)(M.c, { children: (0, i.jsx)("div", { className: s()(nH.t, { [nH.I]: t }) }) });
}
var nW = n(28863),
    nY = n(695366),
    nK = n(919638),
    n$ = n(818348),
    nz = n(60050);
function nX() {
    let e = (0, _.bG)([nK.A, tr.A], () => nK.A.unavailableGuilds.filter((e) => null == tr.A.getGuild(e)).length),
        t = (0, u.Vd)("unavailable-guilds-button");
    return e <= 0
        ? null
        : (0, i.jsx)(M.c, {
              children: (0, i.jsx)(U.A, {
                  text: j.intl.format(j.t["TnH05/"], { count: e }),
                  children: (0, i.jsx)(nW.Anchor, {
                      href: n$.qF.STATUS,
                      target: "_blank",
                      className: nz.h,
                      "aria-label": j.intl.formatToPlainString(j.t["MEpX+2"], { count: e }),
                      ...t,
                      children: (0, i.jsx)(nY.CircleErrorIcon, { color: "currentColor", "aria-hidden": !0 }),
                  }),
              }),
          });
}
var nq = n(778858),
    nQ = n(945810),
    nJ = n(404373),
    nZ = n(738601),
    n0 = n(313537);
let n1 = [...nZ.Nl, eL.Ay];
function n2(e) {
    return (0, _.yK)(
        [q.Ay, nQ.Bt],
        () =>
            e.flatMap((e) => {
                let t = (0, n0.cR)(e);
                return 0 !== t.length && (0, z.cx)(e, "ConjureServerRailState") ? t.map((e) => e.id) : [];
            }),
        [e],
    );
}
function n3(e) {
    return (0, _.cf)(
        n1,
        () =>
            (function (e) {
                let t = 0,
                    n = !1;
                for (let i of e) {
                    let e = q.Ay.getProject(i),
                        r = (0, nZ.AK)(i);
                    n ||= "working" === r && null != e && q.Ay.isRailProject(e);
                    let a = (0, n0.fL)(e);
                    null == a || eL.Ay.isMuted(a) || ("unread" === r && (t += Math.max(1, (0, nJ.xp)(i))));
                }
                return { unreadCount: t, working: n };
            })(e),
        [e],
    );
}
var n6 = n(36412),
    n5 = n(283001),
    n8 = n(354583);
let n4 = r.memo(function (e) {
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
        N = (0, eA.A)((e) => e.guildId),
        C = (0, _.bG)([t_.A], () => t_.A.isFolderExpanded(p)),
        O = (0, n6.y)(h),
        R =
            ((t = (0, _.bG)([ty.A], () => ty.A.getGuildId())),
            (a = h.children.map((e) => e.id)),
            (s = null != t && a.includes(t)),
            (l = !1),
            (o = !1),
            (d = !1),
            (u = (0, _.bG)([ty.A], () => ty.A.getChannelId())),
            (E = null != (c = (0, n8.A)()?.guild_id) && a.includes(c)),
            (f = (0, _.bG)([em.A], () => null != u && em.A.hasVideo(u), [u])),
            (A = (0, _.bG)([eh.A], () => eh.A.getCurrentUserActiveStream())),
            s && ((l = !f), (o = f), (d = null != A && null != A.guildId && a.includes(A.guildId))),
            r.useMemo(
                () => ({ audio: l, video: o, screenshare: d, liveStage: E, isCurrentUserConnected: s }),
                [l, o, d, E, s],
            )),
        {
            mentionCount: y,
            isMentionLowImportance: L,
            unread: b,
        } = (0, _.cf)([eO.default], () => ({
            mentionCount: S.map((e) => eO.default.getMentionCount(e)).reduce((e, t) => e + t, 0),
            isMentionLowImportance: S.every((e) => eO.default.getIsMentionLowImportance(e)),
            unread: S.some((e) => eO.default.hasUnread(e)),
        })),
        D = n3(n2(S)).unreadCount,
        v = y + D,
        P = r.useCallback(() => {
            nq.A.toggleGuildFolderExpand(p);
        }, [p]),
        M = r.useCallback(
            (e) => {
                (0, tD.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(114748), n.e(459612)]).then(n.bind(n, 865815));
                    return (t) =>
                        (0, i.jsx)(e, { ...t, folderId: p, folderName: m, folderColor: g, unread: b || v > 0 });
                });
            },
            [p, m, g, b, v],
        );
    return (0, i.jsx)(n5.A, {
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
var n7 = n(113494),
    n9 = n(947832),
    ie = n(821124),
    it = n(212455);
function ii(e) {
    let t = e?.features.has(ej.GuildFeatures.MEMBER_VERIFICATION_MANUAL_APPROVAL),
        n = (0, _.bG)(
            [it.A, eB.default, ti.Ay],
            () => {
                if (null == e) return;
                let t = it.A.getRequest(e.id),
                    n = eB.default.getCurrentUser();
                if (null == n || null == t || t.userId !== n.id) return;
                let i = ti.Ay.getMember(e.id, t.userId);
                if (!(null != i && !i.isPending) || (0, ie.Oe)(t)) return t.applicationStatus;
            },
            [e],
        );
    return t ? n : void 0;
}
var ir = n(347951),
    ia = n(34162);
function is(e) {
    return (0, _.bG)([ia.A], () => ia.A.getGuildMediaState(e), [e]);
}
var il = n(126600),
    io = n(607399),
    id = n(164636),
    iu = n(817281),
    ic = n(941329),
    i_ = n(890946),
    iE = n(345942),
    iA = n(753502),
    ih = n(676279),
    iI = n(866323),
    ip = n(682163),
    im = n(327580);
function ig(e) {
    let { guild: t, show: n, active: r, onAnimationStart: a, onAnimationRest: l } = e,
        o = {},
        d = {};
    ((o.transform = "translate3d(10px, 10px, 0) scale3d(3, 3, 1)"),
        (d.transform = "translate3d(0, 0, 0) scale3d(1, 1, 1)"));
    let u = (0, p.r)(A.A.unsafe_rawColors.BRAND_500).hex(),
        c = (0, p.r)(A.A.unsafe_rawColors.PRIMARY_630).hex();
    r && null == t.icon && ((o.backgroundColor = u), (d.backgroundColor = c));
    let _ = (0, iI.p)(n, { from: o, enter: d, leave: o, config: { duration: 100 }, onStart: a, onRest: l });
    return (0, i.jsx)(i.Fragment, {
        children: _(
            (e, n, r) =>
                n &&
                (0, i.jsx)(
                    "div",
                    {
                        className: im.qc,
                        children: (0, i.jsx)("div", {
                            className: s()(im.MJ, im.L0),
                            style: { margin: 0 },
                            children: (0, i.jsx)(ee.animated.div, {
                                className: im.NG,
                                style: e,
                                children: (0, i.jsx)("div", {
                                    className: im.qJ,
                                    children: (0, i.jsx)("div", {
                                        className: im.jg,
                                        children: (0, i.jsx)(ip.Ay, {
                                            guild: t,
                                            size: ip.Ay.Sizes.SMOL,
                                            className: im.VL,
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
var iT = n(454938),
    iS = n(714991),
    iN = n(554783),
    iC = n(513461),
    iO = n(164956),
    iR = n(624265),
    iy = n(970278),
    iL = n(808728);
function ib(e, t, n) {
    return 0 === t.length
        ? null
        : (0, i.jsxs)("div", {
              className: eW.nM,
              children: [
                  (0, i.jsx)(e, { className: eW.RI, color: "currentColor" }),
                  (0, i.jsx)(ex.Ay, { guildId: n, users: t, max: 6 }),
              ],
          });
}
function iD(e) {
    let { muteConfig: t, className: n } = e;
    return t?.end_time == null
        ? (0, i.jsx)(eP.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              className: n,
              children: j.intl.string(j.t.fpKdS1),
          })
        : (0, i.jsx)(tV.A, { muteConfig: t, className: n });
}
function iv(e) {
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
        { guild: R } = e,
        y = R.id,
        {
            voiceUsersToShow: L,
            stageSpeakers: b,
            numStageListeners: D,
            streamUsersToShow: v,
            embeddedActivitiesUsers: P,
        } = ((t = R.id),
        (n = (0, _.yK)(
            [iL.A, iy.A, eL.Ay],
            () => {
                let e = iL.A.getChannels(t)
                        .VOCAL.filter((e) => {
                            let { channel: n } = e;
                            return n.type === ej.rbe.GUILD_VOICE && !eL.Ay.isChannelMuted(t, n.id);
                        })
                        .map((e) => {
                            let { channel: t } = e;
                            return t.id;
                        }),
                    n = Object.values(iy.A.getThreadsForGuild(t)).flatMap((e) => Object.keys(e));
                return [...e, ...n];
            },
            [t],
        )),
        (a = (0, iR.Ay)(t)),
        (l = r.useMemo(() => a.map((e) => e.id), [a])),
        (d = (0, _.bG)([eV.Ay], () => eV.Ay.getVoiceStates(t), [t])),
        (u = (0, _.bG)([tB.A], () => tB.A.getBlockedOrIgnoredIDs())),
        (c = o().flatMap(n, (e) => {
            if (e === R.afkChannelId) return [];
            let t = (d[e] ?? []).map((e) => {
                let { user: t } = e;
                return t;
            });
            return (0, tx.aw)(t, u);
        })),
        (E = (0, _.yK)([ek.A], () =>
            o().flatMap(l, (e) => {
                if (e === R.afkChannelId) return [];
                let t = ek.A.getMutableParticipants(e, eF.ip.SPEAKER)
                    .filter((e) => e.type === eF.wY.VOICE)
                    .map((e) => {
                        let { user: t } = e;
                        return t;
                    });
                return (0, tx.aw)(t, u);
            }),
        )),
        (f = (0, _.bG)([ek.A], () => {
            let e = 0;
            for (let t of l) e += ek.A.getParticipantCount(t, eF.ip.AUDIENCE);
            return e;
        })),
        (A = (0, _.yK)(
            [eh.A, eL.Ay],
            () => {
                let e = eh.A.getAllApplicationStreams()
                    .filter((e) => e.guildId === t && !eL.Ay.isChannelMuted(t, e.channelId))
                    .map((e) => e.ownerId);
                return (0, tx.F7)(e, u);
            },
            [u, t],
        )),
        (h = (0, _.yK)(
            [e_.Ay, eI.A],
            () => {
                let e = e_.Ay.getEmbeddedActivitiesForGuild(t)
                    .filter((e) => {
                        let t = eI.A.getBasicChannel((0, eE.H)(e.location));
                        return t?.type !== ej.rbe.GUILD_SPACE;
                    })
                    .flatMap((e) => Array.from(e.userIds));
                return (0, tx.F7)(e, u);
            },
            [t, u],
        )),
        (I = (0, _.yK)(
            [eB.default],
            () => {
                let e = h.map((e) => eB.default.getUser(e));
                return (0, tx.aw)(e);
            },
            [h],
        )),
        (p = (0, _.yK)([eB.default], () => A.map((e) => eB.default.getUser(e)), [A])),
        (m = c.filter((e) => !A.includes(e.id) && !h.includes(e.id))),
        (g = (0, tx.aw)(m)),
        (T = p.filter((e) => null != e && !h.includes(e.id))),
        (S = (0, _.bG)([tk.A], () => tk.A.getUserAffinitiesMap(), [])),
        (N = r.useMemo(() => (0, tF.L)(g, S, "GuildTooltip - nonBlockedUsers"), [g, S])),
        (C = r.useMemo(() => (0, tF.L)(E, S, "GuildTooltip - stageSpeakers"), [E, S])),
        (O = r.useMemo(() => (0, tF.L)(T, S, "GuildTooltip - streamUsers"), [T, S])),
        {
            voiceUsersToShow: N,
            stageSpeakers: C,
            numStageListeners: f,
            streamUsersToShow: O,
            embeddedActivitiesUsers: r.useMemo(() => (0, tF.L)(I, S, "GuildTooltip - embeddedActivitiesUsers"), [I, S]),
            hasActivity: E.length > 0 || m.length > 0 || T.length > 0 || I.length > 0,
        }),
        M = ib(eM.VoiceNormalIcon, L, y),
        U =
            0 === b.length
                ? null
                : (0, i.jsxs)("div", {
                      className: eW.nM,
                      children: [
                          (0, i.jsx)(eD.StageIcon, { size: "lg", color: "currentColor", className: eW.RI }),
                          (0, i.jsx)(ex.Ay, { guildId: y, users: b, max: 3 }),
                          (0, i.jsxs)("div", {
                              className: eW.GZ,
                              children: [
                                  (0, i.jsx)(ev.HeadphonesIcon, { size: "xs", color: "currentColor" }),
                                  (0, i.jsx)(eP.E, {
                                      className: eW._I,
                                      color: "text-default",
                                      variant: "body-xs/normal",
                                      children: D,
                                  }),
                              ],
                          }),
                      ],
                  }),
        w = ib(eU.ScreenArrowIcon, v, y),
        G = ib(ew.AppsIcon, P, y),
        { isMuted: x, muteConfig: k } = (0, _.cf)(
            [eL.Ay],
            () => ({ isMuted: eL.Ay.isMuted(y), muteConfig: eL.Ay.getMuteConfig(y) }),
            [y],
        );
    return (0, i.jsxs)(i.Fragment, {
        children: [
            U,
            M,
            w,
            G,
            x ? (0, i.jsx)(iD, { muteConfig: k, className: s()(eW.LM, { [eW.Sx]: null != M || null != w }) }) : null,
        ],
    });
}
function iP(e) {
    let { guildJoinRequestStatus: t } = e;
    return (0, i.jsx)(eP.E, {
        className: eW.BT,
        color: "text-default",
        variant: "body-xs/normal",
        children: (function (e) {
            switch (e) {
                case iC.B5.SUBMITTED:
                    return j.intl.string(j.t["9KFC98"]);
                case iC.B5.REJECTED:
                    return j.intl.string(j.t["TQY/Rd"]);
                case iC.B5.APPROVED:
                    return j.intl.string(j.t.WXHcq5);
                default:
                    return j.intl.string(j.t.fjHFC8);
            }
        })(t),
    });
}
function iM(e) {
    let { guild: t } = e,
        n = (0, iT.A)(t),
        r = ii(t),
        a = null != r ? (0, i.jsx)(iP, { guildJoinRequestStatus: r }) : null,
        l = (0, i.jsx)(iv, { guild: t }),
        o = (0, _.bG)([iO.A], () => iO.A.isViewingRoles(t.id)),
        d = (0, ir.Ig)(t);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsxs)("div", {
                className: s()(eW.nM, eW.Dl),
                children: [
                    n
                        ? (0, i.jsx)(iN.A, { disableBoostClick: !0, guild: t, className: eW.WX })
                        : (0, i.jsx)(iS.A, { guild: t, size: 20, className: eW.aL }),
                    (0, i.jsx)("span", { className: s()(eW.cN, eW.NT), children: t.name }),
                ],
            }),
            d
                ? (0, i.jsx)(eP.E, {
                      className: eW.Ef,
                      color: "text-default",
                      variant: "body-sm/medium",
                      children: j.intl.string(j.t["2n0/Fk"]),
                  })
                : null,
            o
                ? (0, i.jsx)(eP.E, {
                      className: eW.BT,
                      color: "text-default",
                      variant: "body-xs/normal",
                      children: j.intl.string(j.t["5LwN89"]),
                  })
                : (a ?? l),
        ],
    });
}
function iU(e) {
    let { guild: t, disabled: n = !1, children: a } = e,
        { shouldRenderRichContent: s, handleTooltipShow: l, handleTooltipHide: o } = tj("GuildTooltip"),
        d = r.useMemo(
            () =>
                n
                    ? null
                    : (0, i.jsx)(eP.E, {
                          variant: "body-md/semibold",
                          color: "text-default",
                          className: eW.A_,
                          children: s ? (0, i.jsx)(iM, { guild: t }) : t.name,
                      }),
            [n, t, s],
        );
    return (0, i.jsx)(eG.m, {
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
var iw = n(107385),
    iG = n(746080),
    ix = n(817784),
    ik = n(937067);
let iF = { analyticsSource: { page: ej.liQ.GUILD_CHANNEL, section: ej.JJy.CHANNEL_LIST, object: ej.ZSU.CHANNEL } };
function iB(e, t) {
    (0, tD.L3)(e, async () => {
        let { default: e } = await Promise.all([
            n.e(35316),
            n.e(876364),
            n.e(102717),
            n.e(562772),
            n.e(602096),
            n.e(24312),
            n.e(361922),
            n.e(65764),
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
            n.e(860350),
            n.e(774550),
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
            n.e(300641),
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
            n.e(638282),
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
            n.e(593932),
            n.e(613538),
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
            n.e(374962),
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
            n.e(547827),
            n.e(806391),
            n.e(880472),
            n.e(66462),
            n.e(214566),
            n.e(84961),
            n.e(424216),
            n.e(842429),
            n.e(304350),
            n.e(22865),
            n.e(185661),
            n.e(57358),
            n.e(301307),
            n.e(542071),
            n.e(172413),
            n.e(874175),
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
            n.e(170282),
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
            n.e(401425),
            n.e(275179),
            n.e(242517),
            n.e(19385),
            n.e(692811),
            n.e(665509),
            n.e(70379),
            n.e(417333),
            n.e(905581),
            n.e(62052),
            n.e(122218),
            n.e(863232),
            n.e(332447),
            n.e(11301),
            n.e(544571),
            n.e(959880),
            n.e(77333),
            n.e(29159),
            n.e(910471),
            n.e(147662),
            n.e(813451),
            n.e(430858),
            n.e(364827),
            n.e(418646),
            n.e(942374),
            n.e(827789),
            n.e(960235),
            n.e(486137),
            n.e(646284),
            n.e(733115),
            n.e(80421),
            n.e(206027),
            n.e(830228),
            n.e(393471),
            n.e(637492),
            n.e(198329),
            n.e(752278),
            n.e(678157),
            n.e(755936),
            n.e(990067),
            n.e(385154),
            n.e(130795),
            n.e(313537),
            n.e(953665),
            n.e(397270),
            n.e(406222),
            n.e(761597),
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
            n.e(393336),
            n.e(745959),
            n.e(858529),
            n.e(190335),
            n.e(481987),
            n.e(595653),
            n.e(958038),
            n.e(719466),
            n.e(832728),
            n.e(406174),
            n.e(27355),
            n.e(723625),
            n.e(126437),
            n.e(481647),
            n.e(749248),
            n.e(929792),
            n.e(704434),
            n.e(900361),
            n.e(913823),
            n.e(776273),
            n.e(713708),
            n.e(282833),
            n.e(393766),
            n.e(572963),
            n.e(811310),
            n.e(21921),
            n.e(391763),
            n.e(844780),
            n.e(942724),
            n.e(161275),
            n.e(761253),
            n.e(763096),
            n.e(838090),
            n.e(858164),
            n.e(362274),
            n.e(857467),
            n.e(331549),
            n.e(977547),
            n.e(45072),
            n.e(139970),
            n.e(676418),
            n.e(662625),
            n.e(173764),
            n.e(554241),
            n.e(430689),
            n.e(940258),
            n.e(41250),
            n.e(780262),
            n.e(132737),
            n.e(521930),
            n.e(203930),
            n.e(890440),
            n.e(308555),
            n.e(885434),
            n.e(599201),
            n.e(586127),
            n.e(470068),
            n.e(508371),
            n.e(854622),
            n.e(166495),
            n.e(192521),
            n.e(344502),
            n.e(836863),
            n.e(179049),
            n.e(571210),
            n.e(203589),
            n.e(37977),
            n.e(606949),
            n.e(655708),
            n.e(146070),
            n.e(867767),
            n.e(783276),
            n.e(590365),
            n.e(989088),
            n.e(600607),
            n.e(136149),
            n.e(688047),
            n.e(870663),
            n.e(817989),
            n.e(88599),
            n.e(668802),
            n.e(177102),
            n.e(147626),
            n.e(88342),
            n.e(647177),
            n.e(613867),
            n.e(741678),
            n.e(689393),
            n.e(727779),
            n.e(412743),
            n.e(631358),
            n.e(717602),
            n.e(831085),
            n.e(459414),
            n.e(437065),
            n.e(891585),
            n.e(415266),
            n.e(636373),
            n.e(382465),
            n.e(294857),
            n.e(89190),
            n.e(15481),
            n.e(432209),
            n.e(952548),
            n.e(632756),
            n.e(311802),
            n.e(893917),
            n.e(491793),
            n.e(335395),
            n.e(651614),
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
            n.e(987478),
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
            n.e(480436),
            n.e(676156),
            n.e(852617),
            n.e(152377),
            n.e(737021),
            n.e(775951),
            n.e(305474),
            n.e(874342),
            n.e(533015),
            n.e(976516),
            n.e(400501),
            n.e(508469),
            n.e(985794),
            n.e(695358),
            n.e(767837),
            n.e(473384),
            n.e(493344),
            n.e(936614),
            n.e(916758),
            n.e(938813),
            n.e(996868),
            n.e(908834),
            n.e(368062),
            n.e(252552),
            n.e(667092),
            n.e(608032),
            n.e(859991),
            n.e(299854),
            n.e(709371),
            n.e(599719),
            n.e(770182),
            n.e(506620),
            n.e(823300),
            n.e(683464),
            n.e(903714),
            n.e(258398),
            n.e(556868),
            n.e(21134),
            n.e(455039),
            n.e(390213),
            n.e(356664),
            n.e(490010),
            n.e(140667),
            n.e(531741),
            n.e(465157),
            n.e(660249),
            n.e(440142),
            n.e(939171),
            n.e(713567),
            n.e(612287),
            n.e(720064),
            n.e(460773),
            n.e(733416),
            n.e(652212),
            n.e(141049),
            n.e(208018),
            n.e(589916),
            n.e(305557),
            n.e(321640),
            n.e(938579),
            n.e(658216),
            n.e(705533),
            n.e(833636),
            n.e(36227),
            n.e(144141),
            n.e(226863),
            n.e(444567),
            n.e(308674),
            n.e(93907),
            n.e(26001),
            n.e(144472),
            n.e(92295),
            n.e(695170),
            n.e(333426),
            n.e(151820),
            n.e(229666),
            n.e(458273),
            n.e(968763),
            n.e(163069),
            n.e(258709),
            n.e(89922),
            n.e(309004),
            n.e(159957),
            n.e(848625),
            n.e(306441),
            n.e(414591),
            n.e(652111),
            n.e(506045),
            n.e(883952),
            n.e(215920),
            n.e(516988),
            n.e(618706),
            n.e(411353),
            n.e(25572),
            n.e(430997),
            n.e(439089),
            n.e(982730),
            n.e(800872),
            n.e(728136),
            n.e(495861),
            n.e(452531),
            n.e(338601),
            n.e(276297),
            n.e(365011),
            n.e(201243),
            n.e(573330),
            n.e(269786),
            n.e(507775),
            n.e(113945),
            n.e(65393),
            n.e(950535),
            n.e(368530),
            n.e(978046),
            n.e(760989),
            n.e(807476),
            n.e(680029),
            n.e(583518),
            n.e(745493),
            n.e(637038),
            n.e(676821),
            n.e(119454),
            n.e(343116),
            n.e(127659),
            n.e(635864),
            n.e(636002),
            n.e(134504),
            n.e(447864),
            n.e(428235),
            n.e(325038),
            n.e(610943),
            n.e(794704),
            n.e(396854),
            n.e(138733),
            n.e(165908),
            n.e(280098),
            n.e(710727),
            n.e(966016),
            n.e(752695),
            n.e(66580),
            n.e(582486),
            n.e(466147),
            n.e(462984),
            n.e(898358),
            n.e(50342),
            n.e(369501),
            n.e(303710),
            n.e(256373),
            n.e(656778),
            n.e(10622),
            n.e(409391),
            n.e(645830),
            n.e(852694),
            n.e(946051),
            n.e(753376),
            n.e(810262),
            n.e(479971),
            n.e(995602),
            n.e(346313),
            n.e(836681),
            n.e(553203),
            n.e(836483),
            n.e(218489),
            n.e(790516),
            n.e(343233),
            n.e(248985),
            n.e(96200),
            n.e(569468),
            n.e(157513),
            n.e(283696),
            n.e(756684),
            n.e(125964),
            n.e(419690),
            n.e(583827),
            n.e(553683),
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
            n.e(632607),
            n.e(71719),
            n.e(893767),
            n.e(590605),
            n.e(213848),
            n.e(588307),
            n.e(462500),
            n.e(676376),
            n.e(787478),
            n.e(781998),
            n.e(639855),
            n.e(647011),
            n.e(842935),
            n.e(73091),
            n.e(37786),
            n.e(214530),
            n.e(886692),
            n.e(101663),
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
            n.e(754456),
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
            n.e(804805),
            n.e(317699),
            n.e(204309),
            n.e(952831),
            n.e(845322),
            n.e(114748),
            n.e(426386),
            n.e(916434),
            n.e(806979),
            n.e(588860),
        ]).then(n.bind(n, 587369));
        return (n) => (0, i.jsx)(e, { ...n, guild: t });
    });
}
let iV = r.memo(function (e) {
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
            contextMenu: T = iB,
            draggable: S = !1,
            sorting: N = !1,
            preloadOnClick: C = !0,
            guildJoinRequestStatus: O,
            height: R,
            conjureWorking: y = !1,
            "aria-setsize": L,
            "aria-posinset": b,
        } = e,
        { id: v, parentId: U } = t,
        w = (0, ic.A)({ guildIds: [v] }, null == e.lowerBadge ? m : 0, g),
        G = e.upperBadge ?? (0, ef.hP)({ unavailable: I, conjureWorking: y, mediaState: h }),
        x = e.lowerBadge ?? void 0;
    null == x && m > 0
        ? (x =
              (0, ef.wN)(
                  m,
                  w?.background ??
                      (g ? A.A.colors.BACKGROUND_MOD_STRONG.css : A.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
                  void 0,
                  w?.textStyle,
              ) ?? void 0)
        : null == x && null != O && (x = (0, ef.eW)({ guildJoinRequestStatus: O }) ?? void 0);
    let k = e.lowerBadgeSize ?? { width: (0, tb.o6)(m) },
        [{ dragging: F }, B] = (0, il.i)({
            type: to.PJ.GUILD,
            item: () => (
                requestAnimationFrame(() => {
                    a?.();
                }),
                { type: t.type, nodeId: t.id }
            ),
            end() {
                (l?.(), (0, iu.um)(ta.Ay.getCompatibleGuildFolders()));
            },
            collect: (e) => ({ dragging: e.isDragging() }),
        }),
        V = (0, u.Vd)(v ?? "", null != U ? 2 : 1),
        [H, W] = r.useState(!1),
        Y = !N && H,
        [K, $] = r.useState(!1),
        [z, X] = r.useState(!1),
        [q] = r.useState(() => new f.J_(70, () => X(!0))),
        Q = (0, ih.nr)() && !io.Fr;
    r.useEffect(() => () => q.cancel(), [q]);
    let J = r.useCallback(
            (e) => {
                if (null != o) return !1;
                let [t] = (0, i_.q)(v),
                    n = null == t || (0, iG.jq)(t) ? null : eI.A.getChannel(t);
                return null != n && (0, iA.Ay)(e, n, v);
            },
            [v, o],
        ),
        Z = r.useCallback(
            (e) => {
                if (!J(e)) {
                    if (null != o) return void (0, tw.pX)(o, { state: iF });
                    (0, iE.u)(v, { state: iF });
                }
            },
            [v, o, J],
        ),
        et = r.useCallback(
            (e) => {
                if (((0, iA.qQ)(e), null != o || null == d || I || !C)) return;
                let [t] = (0, i_.q)(d.id);
                null != t && ec.A.preload(d.id, t);
            },
            [o, d, I, C],
        ),
        en = (0, id.bG)([ti.Ay], () => ti.Ay.isCurrentUserGuest(v)),
        ei = r.useCallback(
            (e) => {
                null == d || en || T(e, d);
            },
            [d, T, en],
        ),
        er = r.useCallback(
            (e) => {
                "ArrowLeft" === e.key && null != U && document.querySelector(`[aria-owns=folder-items-${U}]`)?.focus();
            },
            [U],
        ),
        ea = r.useCallback(
            (e) => {
                e ? q.delay() : (q.cancel(), X(!1));
            },
            [q],
        );
    function es() {
        N || W(!0);
    }
    function el() {
        N || W(!1);
    }
    let eo = r.useCallback(
            (e) => {
                n?.(v, e);
            },
            [v, n],
        ),
        eu = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE);
    if (null == d) return null;
    let e_ = d.name;
    if (
        (m > 0
            ? (e_ = j.intl.formatToPlainString(j.t["/uzRss"], { guildName: d.name, mentions: m }))
            : E && (e_ = j.intl.formatToPlainString(j.t.lzqe42, { guildName: d.name })),
        null != h)
    ) {
        let e = [];
        (h.activeEvent && e.push(j.intl.string(j.t.dHvJ2p)),
            h.liveStage && e.push(j.intl.string(j.t.OO7ndG)),
            h.screenshare && e.push(j.intl.string(j.t.wsHMZ7)),
            h.video && e.push(j.intl.string(j.t.BrLCS0)),
            h.audio && e.push(j.intl.string(j.t.jPBhKy)),
            h.activity && e.push(j.intl.string(j.t.Y3Gii5)),
            e.length > 0 && (e_ = `${e_}, ${e.join(" ")}`));
    }
    y && (e_ = `${e_}, ${j.intl.string(ix.default["Y8pS+n"])}`);
    let eE = (0, i.jsx)(ig, {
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
        eA = Q
            ? (0, i.jsx)(ed.j, {
                  ariaLabel: e_,
                  name: d.name,
                  onClick: Z,
                  onMouseEnter: es,
                  onMouseLeave: el,
                  onMouseDown: et,
                  onContextMenu: ei,
                  onKeyDown: er,
                  icon: (0, t4.Iv)(d, 2 * eu, Y && c, !0),
                  selected: _ || Y,
                  ...V,
                  "aria-setsize": L,
                  "aria-posinset": b,
                  "aria-selected": _,
              })
            : (0, i.jsx)(D.Q, {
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
                      children: (0, i.jsx)(ed.j, {
                          ariaLabel: e_,
                          name: d.name,
                          onClick: Z,
                          onMouseEnter: es,
                          onMouseLeave: el,
                          onMouseDown: et,
                          onContextMenu: ei,
                          onKeyDown: er,
                          icon: (0, t4.Iv)(d, 2 * eu, Y && c, !0),
                          selected: _ || Y,
                          ...V,
                          "aria-setsize": L,
                          "aria-posinset": b,
                          "aria-selected": _,
                      }),
                  }),
              }),
        eh = z || K ? eE : eA,
        ep = (0, i.jsx)(t7.g4, { children: (0, i.jsx)(iw.A, {}) }),
        em = Q
            ? (0, i.jsx)(ee.animated.div, {
                  ref: S
                      ? (e) => {
                            B(e);
                        }
                      : void 0,
                  "data-dnd-name": d.name,
                  style: { scale: null == R ? 1 : R },
                  "data-drop-hovering": z,
                  className: s()(ik.rN, { [ik.p9]: N, [ik.oR]: z, [ik.wH]: z || _ }),
                  children: (0, i.jsx)(D.Q, {
                      selected: !0,
                      upperBadge: G,
                      lowerBadge: x,
                      lowerBadgeSize: k,
                      children: eh,
                  }),
              })
            : (0, i.jsx)(ee.animated.div, {
                  style: { scale: null == R ? 1 : R },
                  className: s()(ik.rN, { [ik.p9]: N, [ik.oR]: z, [ik.wH]: z || _ }),
                  "data-drop-hovering": z,
                  children: (0, i.jsx)(D.Q, {
                      selected: _,
                      maskShape: z || K,
                      upperBadge: G,
                      lowerBadge: x,
                      lowerBadgeSize: k,
                      children: eh,
                  }),
              });
    return (0, i.jsxs)(M.c, {
        ref: eo,
        children: [
            (0, i.jsx)(P.A, { overlay: !0, hovered: !F && Y, selected: !F && _, unread: !F && E }),
            (0, i.jsx)(iU, { guild: d, disabled: N, isDragging: F, children: F ? ep : em }),
            S ? (0, i.jsx)(t7.Ay, { name: d.name, targetNode: t, onDragOverChanged: ea }) : null,
        ],
    });
});
var iH = n(64061);
let ij = r.memo(function (e) {
    let { guildNode: t, lowerBadge: n } = e,
        a = t.id,
        s = (0, _.bG)([tr.A], () => tr.A.getGuild(a)),
        l = ii(s),
        o = (0, _.bG)([tp.A], () => tp.A.isFocused()),
        d = (0, _.bG)([nK.A], () => nK.A.isUnavailable(a)),
        u = (0, eA.A)((e) => e.guildId),
        c = is(a),
        {
            badge: E,
            unread: f,
            isMentionLowImportance: A,
        } = (0, _.cf)([eO.default], () => ({
            badge: eO.default.getMentionCount(a),
            isMentionLowImportance: eO.default.getIsMentionLowImportance(a),
            unread: eO.default.hasUnread(a),
        })),
        h = n3(n2(r.useMemo(() => [a], [a]))),
        I = E + h.unreadCount,
        p = 0 === E && h.unreadCount > 0,
        m = (0, ir.Ig)(s) && 0 === I,
        g = r.useMemo(
            () =>
                null != n
                    ? n
                    : p
                      ? (0, i.jsx)(n9.A, { count: I })
                      : m
                        ? (0, i.jsx)("div", {
                              className: iH.j,
                              children: (0, i.jsx)(n7.PauseIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  className: iH.v,
                                  width: 10,
                                  height: 10,
                              }),
                          })
                        : null,
            [n, p, I, m],
        );
    return (0, i.jsx)(iV, {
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
var iW = n(265872),
    iY = n(534514),
    iK = n(43990),
    i$ = n(339350),
    iz = n(475743),
    iX = n(624458),
    iq = n(408213),
    iQ = n(636449),
    iJ = n(928568);
function iZ(e, t) {
    (0, tD.L3)(e, async () => {
        let { default: e } = await n.e(49056).then(n.bind(n, 97187));
        return (n) => (0, i.jsx)(e, { ...n, guild: t });
    });
}
function i0(e) {
    let { guildNode: t } = e,
        n = t.id,
        r = (0, _.bG)([it.A], () => it.A.getRequest(n)),
        a = (0, _.bG)([it.A], () => it.A.getJoinRequestGuild(n), [n]),
        s = (0, _.bG)([tp.A], () => tp.A.isFocused()),
        l = (0, _.bG)([td.A], () => td.A.getGuildId());
    return null == a
        ? null
        : (0, i.jsx)(iV, {
              guildNode: t,
              guild: a,
              animatable: s,
              draggable: !1,
              selected: n === l,
              preloadOnClick: !1,
              contextMenu: iZ,
              lowerBadge:
                  r?.applicationStatus === iC.B5.REJECTED
                      ? (0, ef.eW)({ guildJoinRequestStatus: r.applicationStatus })
                      : void 0,
              route: ej.BVt.GUILD_MEMBER_VERIFICATION(n),
          });
}
var i1 = n(943536);
function i2(e) {
    let { onActivate: t, children: n } = e,
        a = r.useRef(null),
        s = (0, _.bG)([it.A], () => it.A.hasJoinRequestCoackmark()),
        l = r.useCallback(() => {
            iq.Ay.clearCoachmark();
        }, []),
        o = (0, iz.Ay)(s),
        d = r.useRef(null);
    return (
        r.useEffect(() => {
            s && s !== o && (t(), d.current?.ref?.current?.layerRef?.current?.updatePosition());
        }, [d, s, o, t]),
        (0, i.jsxs)("div", {
            className: i1.kL,
            children: [
                (0, i.jsx)(iW.Y, {
                    ref: d,
                    targetElementRef: a,
                    shouldShow: s,
                    renderPopout: () =>
                        (0, i.jsxs)("div", {
                            className: i1.jC,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: i1.Bm,
                                    children: [
                                        (0, i.jsxs)("div", {
                                            className: i1.q3,
                                            children: [
                                                (0, i.jsx)(iY.D, {
                                                    variant: "heading-sm/medium",
                                                    children: j.intl.string(j.t["0YV0YE"]),
                                                }),
                                                (0, i.jsx)(eP.E, {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    children: j.intl.string(j.t["0UQVDL"]),
                                                }),
                                            ],
                                        }),
                                        (0, i.jsx)(iK.$, {
                                            variant: "primary",
                                            size: "sm",
                                            text: j.intl.string(j.t["4r+amb"]),
                                            fullWidth: !0,
                                            onClick: l,
                                        }),
                                    ],
                                }),
                                (0, i.jsx)("div", { className: i1.ed }),
                            ],
                        }),
                    position: "right",
                    animationPosition: "right",
                    align: "top",
                    spacing: 16,
                    children: (e) => (0, i.jsx)("div", { ...e, className: i1.Ne, ref: a }),
                }),
                n,
            ],
        })
    );
}
function i3(e) {
    let { onActivate: t } = e,
        [n, a] = r.useState(!1),
        s = (0, _.bG)([td.A], () => td.A.getGuildId()),
        l = (0, _.bG)([it.A], () => it.A.hasFetchedRequestToJoinGuilds),
        o = (0, iJ.A)(),
        d = (0, iz.Ay)(s),
        u = r.useMemo(() => {
            let e = (0, to.xW)({
                folderId: iQ.U.PENDING_JOIN_REQUESTS_FOLDER,
                folderName: j.intl.string(j.t["scsU+l"]),
                expanded: n,
                guildIds: [],
            });
            for (let t of o) e.children.push((0, to.EL)(t, e.id));
            return e;
        }, [o, n]);
    r.useEffect(() => {
        n && !l && iX.A.fetchRequestToJoinGuilds();
    }, [n, l]);
    let c = null != s && o.includes(s);
    return (r.useEffect(() => {
        !n && c && d !== s && a(!0);
    }, [n, c, d, s]),
    0 === o.length)
        ? null
        : (0, i.jsx)(i2, {
              onActivate: t,
              children: (0, i.jsx)(n5.A, {
                  folderNode: u,
                  expanded: n,
                  selected: c,
                  draggable: !1,
                  sorting: !1,
                  onExpandCollapse: () => {
                      (a(!n), iq.Ay.clearCoachmark());
                  },
                  folderButtonSize: "icon",
                  folderButtonContent: (0, i.jsx)("div", {
                      className: i1.rH,
                      children: (0, i.jsx)(i$.HourglassIcon, { size: "sm", color: "currentColor" }),
                  }),
                  renderChildNode: function (e, t, n) {
                      return e.type !== to.PJ.GUILD
                          ? null
                          : (0, i.jsx)(i0, { guildNode: e, "aria-setsize": n, "aria-posinset": t }, e.id);
                  },
              }),
          });
}
function i6(e) {
    let { guildId: t } = e,
        n = r.useMemo(() => (0, to.EL)(t), [t]),
        a = (0, _.bG)([tr.A], () => tr.A.getGuild(t)),
        s = (0, _.bG)([tp.A], () => tp.A.isFocused()),
        l =
            t ===
            (0, eA.A)((e) => {
                let { guildId: t } = e;
                return t;
            }),
        o = is(t);
    return null == a
        ? null
        : (0, i.jsx)(iV, { guildNode: n, guild: a, animatable: s, selected: l, draggable: !1, mediaState: o });
}
var i5 = n(987566);
let i8 = (0, er.Fe)({
        createPromise: () =>
            Promise.all([
                n.e(601523),
                n.e(874175),
                n.e(63146),
                n.e(172413),
                n.e(802213),
                n.e(686398),
                n.e(822943),
                n.e(253768),
                n.e(880186),
                n.e(401425),
                n.e(934081),
                n.e(971848),
                n.e(798533),
                n.e(483432),
                n.e(593932),
                n.e(613538),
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
                n.e(147662),
                n.e(830228),
                n.e(953665),
                n.e(481647),
                n.e(749248),
                n.e(929792),
                n.e(704434),
                n.e(900361),
                n.e(572963),
                n.e(391763),
                n.e(844780),
                n.e(161275),
                n.e(761253),
                n.e(858164),
                n.e(977547),
                n.e(139970),
                n.e(780262),
                n.e(508371),
                n.e(655708),
                n.e(783276),
                n.e(177102),
                n.e(741678),
                n.e(489749),
                n.e(415266),
                n.e(432209),
                n.e(651614),
                n.e(987478),
                n.e(480436),
                n.e(676156),
                n.e(258398),
                n.e(713567),
                n.e(550033),
                n.e(141049),
                n.e(236946),
                n.e(658216),
                n.e(295175),
                n.e(444567),
                n.e(308674),
                n.e(695170),
                n.e(692639),
                n.e(458886),
                n.e(151820),
                n.e(89922),
                n.e(890480),
                n.e(306441),
                n.e(935483),
                n.e(440963),
                n.e(766031),
                n.e(603303),
                n.e(94376),
                n.e(394317),
                n.e(954289),
                n.e(480945),
                n.e(437961),
                n.e(228850),
                n.e(568881),
                n.e(892759),
                n.e(760989),
                n.e(773144),
                n.e(240613),
                n.e(119454),
                n.e(697367),
                n.e(127659),
                n.e(469853),
                n.e(749736),
                n.e(292270),
                n.e(138733),
                n.e(795752),
                n.e(280098),
                n.e(752695),
                n.e(760146),
                n.e(998882),
                n.e(898358),
                n.e(860003),
                n.e(332009),
                n.e(404732),
                n.e(955861),
                n.e(852694),
                n.e(700811),
                n.e(924530),
                n.e(283166),
                n.e(429647),
                n.e(830224),
                n.e(418545),
                n.e(236999),
                n.e(116339),
                n.e(86336),
                n.e(241245),
                n.e(528966),
                n.e(300179),
                n.e(79362),
                n.e(515398),
                n.e(964602),
                n.e(25159),
                n.e(57729),
                n.e(736793),
                n.e(986872),
                n.e(956641),
                n.e(972257),
                n.e(260206),
                n.e(249224),
                n.e(123363),
                n.e(486629),
                n.e(102698),
                n.e(697585),
                n.e(878741),
                n.e(390797),
                n.e(225217),
                n.e(5331),
                n.e(941348),
                n.e(114813),
                n.e(279872),
                n.e(130706),
                n.e(303886),
                n.e(967154),
                n.e(96296),
            ]).then(n.bind(n, 489555)),
        webpackId: 489555,
        name: "NotificationsInboxButton",
    }),
    i4 = (0, ts.uF)() ? 4 : 12 * !(0, ts.cX)();
function i7(e, t, n) {
    let i = e + t,
        r = 2 + t;
    return {
        iconSize: e,
        iconTotalSize: i,
        badgeVisibleBuffer: i - 16,
        separatorSize: r,
        heightBeforeGuilds: i4 + r + n * i,
        bottomInset: 16,
    };
}
function i9(e) {
    return e.startsWith(ej.BVt.GUILD_DISCOVERY) || e.startsWith(ej.BVt.GLOBAL_DISCOVERY);
}
class re {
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
            (0, e7.u9)(this.getVisibleGuildIds));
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
            (null == e && i9(window.location.pathname)) ||
            e === ej.sFm.SERVER_DISCOVERY_BADGE ||
            e === ej.sFm.E3_SERVER_DISCOVERY_BADGE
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
function rt(e) {
    let { hideDms: t, scrollToTop: n, lurkingGuildIds: r, conjureRailShown: a, conjurePinnedAppsShown: s } = e,
        l = (0, eo.A)(),
        o = (0, i.jsx)(es, { shown: a }),
        d = s ? (0, i.jsx)(el, {}) : null,
        u = (0, _.yK)([tr.A, ti.Ay], () => tr.A.getGuildIds().filter((e) => ti.Ay.isCurrentUserGuest(e))),
        c = r.concat(u),
        { entrypoint: E } = (0, te.X8)({ location: "GuildsBar" });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(nV, {}),
            l ? null : o,
            l ? null : d,
            E === te.RK.SERVER_RAIL_TOP && (0, i.jsx)(i8, {}),
            l ? (0, i.jsx)(eQ, {}) : null,
            l ? o : null,
            l ? d : null,
            !t && (0, i.jsx)(tQ, {}),
            (0, i.jsx)(K, {}),
            c.map((e) => (0, i.jsx)(i6, { guildId: e }, e)),
            (0, i.jsx)(i3, { onActivate: n }),
        ],
    });
}
function rn(e) {
    let { guildDiscoveryButton: t, disableAppDownload: n, isOverlay: r, renderTreeNode: a, lurkingGuildIds: s } = e,
        [l] = (0, _.yK)([ta.Ay], () => {
            let e = ta.Ay.getGuildsTree();
            return [e, e.version];
        }),
        o = l.getRoots(),
        d = (0, _.yK)([tn.A], () => tn.A.getGeoRestrictedGuilds()).map((e) =>
            (0, i.jsx)(no, { id: e.id, name: e.name, icon: e.icon }, e.id),
        );
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(h.B, {
                role: "group",
                "aria-label": j.intl.string(j.t["7hB4kg"]),
                gap: "xs",
                children: o.map((e, t) => a(e, t, o.length)),
            }),
            d,
            (0, i.jsx)(nX, {}),
            r ? null : (0, i.jsx)(ni, { disableTooltip: s.length > 0, lastTargetNode: o[o.length - 1] }),
            r ? null : t,
            n ? null : (0, i.jsx)(t0, {}),
        ],
    });
}
function ri(e) {
    var t;
    let n,
        a,
        l,
        o,
        { disableAppDownload: c = ts.isPlatformEmbedded, isOverlay: E = !1, className: h, themeOverride: T } = e,
        [N] = (0, _.yK)([ta.Ay], () => {
            let e = ta.Ay.getGuildsTree();
            return [e, e.version];
        }),
        y = (0, _.bG)([e9.A], () => e9.A.lurkingGuildIds()),
        L = r.useMemo(() => (E ? [] : y), [y, E]),
        b = (0, _.bG)([R.A], () => R.A.isFullscreenInContext()),
        { isSorting: D, startSorting: v, stopSorting: P } = (0, tl.A)(),
        M = r.useRef(!1),
        [U] = r.useState(() => new f.Ep()),
        w = r.useRef(null),
        G = r.useRef(null),
        { ref: x, ...k } = (0, u.$y)(),
        F = (0, I.R7)(),
        [B, H] = r.useState(!1),
        W = (0, p.r)(A.A.modules.guildbar.AVATAR_SIZE),
        Y = (0, p.r)(A.A.space.SPACE_XS),
        K = (0, eo.A)(),
        $ =
            ((n = (0, z.TW)("GuildsBar")),
            (a = (0, _.bG)([J.A], () => J.A.isPinned())),
            (l = (0, X.tb)((0, d.zy)().pathname)),
            (o = (0, _.yK)([q.Ay], () => q.Ay.getUnloadedParticipatingProjectIds())),
            r.useEffect(() => {
                n && o.length > 0 && (0, Z.tF)(o);
            }, [n, o]),
            n && (l || a)),
        ee = (function (e) {
            let t = (0, z.TW)(e),
                n = (0, X.WJ)((0, d.zy)().pathname),
                { hasAny: i, loadedCount: r } = (0, _.cf)(
                    [Q.A, q.Ay],
                    () => {
                        let e = Q.A.getPinnedProjectIds(),
                            t = null == n || e.includes(n) ? e : [...e, n],
                            i = 0;
                        for (let e of t) {
                            let t = q.Ay.getProject(e);
                            null != t && "user" === t.install_scope && (i += 1);
                        }
                        return { hasAny: t.length > 0, loadedCount: i };
                    },
                    [n],
                );
            return { shown: t && i, count: t ? r : 0 };
        })("GuildsBar"),
        { pathname: et } = (0, d.zy)(),
        { entrypoint: en } = (0, te.X8)({ location: "GuildsBar" }),
        ei = +!!K + +!!$ + ee.count + +(en === te.RK.SERVER_RAIL_TOP),
        er = r.useMemo(() => {
            let e = i7(W, Y, 0);
            return new re(
                N,
                H,
                ej.tEg,
                () => {
                    (w.current?.calculateState(), G.current?.calculateState());
                },
                e,
            );
        }, [W, Y, N]);
    (r.useLayoutEffect(() => {
        er.setSizes(i7(W, Y, ei));
    }, [er, W, Y, ei]),
        r.useEffect(
            () => (
                er.setResizeObserver(),
                () => {
                    er.clearResizeObserver();
                }
            ),
            [er],
        ),
        r.useEffect(() => {
            function e() {
                (w.current?.calculateState(), G.current?.calculateState());
            }
            return (eO.default.addChangeListener(e), () => eO.default.removeChangeListener(e));
        }, []));
    let { analyticsLocations: ea } = (0, O.Ay)(C.A.GUILDS_LIST),
        es = i9(et),
        el = r.useRef(null),
        {
            shouldShow: ed,
            handleTakeAction: eu,
            handleClose: ec,
        } = (function (e) {
            let t = (0, e0.f)("GlobalDiscoveryGamesTabCoachmark"),
                [n, i] = (0, eZ.kn)(e && t ? [eJ.M.GLOBAL_DISCOVERY_GAMES_TAB_COACHMARK] : [], {
                    bypassAutoDismiss: !0,
                }),
                a = n === eJ.M.GLOBAL_DISCOVERY_GAMES_TAB_COACHMARK,
                s = r.useCallback(() => {
                    a && i(V.i.TAKE_ACTION);
                }, [a, i]);
            return {
                shouldShow: a,
                handleTakeAction: s,
                handleClose: r.useCallback(() => {
                    i(V.i.USER_DISMISS);
                }, [i]),
            };
        })(!E);
    ((0, S.u5)(() => {
        if (!M.current && 0 !== N.size) {
            if (!es) {
                let { scrollTop: e } = tt.A.getGuildListDimensions();
                er.scrollTo({ to: e, animate: !1 });
            }
            return ((M.current = !0), () => U.stop());
        }
    }),
        r.useEffect(() => {
            if ((er.setGuildsTree(N), M.current || 0 === N.size)) return;
            let e = eA.A.getState().guildId;
            er.scrollToGuild(e, !1);
            let t = null;
            return eA.A.subscribe((e) => {
                let { guildId: n } = e;
                n !== t && ((t = n), er.scrollToGuild(t, !1));
            });
        }, [N, er]));
    let e_ = r.useCallback(() => {
        er.scrollTo({ to: 0, animate: !1 });
    }, [er]);
    ((t = er.scrollToGuild),
        r.useEffect(() => {
            let e = null;
            function n() {
                let n = td.A.getGuildId();
                n !== e && ((e = n ?? null), t(n ?? null, !1));
            }
            return (
                td.A.addChangeListener(n),
                () => {
                    td.A.removeChangeListener(n);
                }
            );
        }, [t]));
    let eE = r.useCallback(
            function e(t, n, r) {
                switch (t.type) {
                    case to.PJ.FOLDER:
                        return (0, i.jsx)(
                            n4,
                            {
                                folderNode: t,
                                treeVersion: N.version,
                                setNodeRef: er.setNodeRef,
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
                    case to.PJ.GUILD:
                        return (0, i.jsx)(
                            ij,
                            {
                                guildNode: t,
                                setRef: er.setNodeRef,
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
            [v, P, D, er.setNodeRef, N.version],
        ),
        ef = (0, i.jsx)(nA, { ref: el, selected: es, className: i5.ai, onClick: eu }),
        eh = en === te.RK.SERVER_RAIL_BOTTOM;
    return (0, i.jsx)(O.f5, {
        value: ea,
        children: (0, i.jsx)(m.N, {
            theme: T,
            children: (e) =>
                (0, i.jsxs)("nav", {
                    className: s()(i5.iE, h, e, { [i5.R]: b }),
                    "aria-label": j.intl.string(j.t.PjnF2t),
                    children: [
                        (0, i.jsx)(tO, {
                            ref: w,
                            isVisible: er.isItemVisible,
                            onJumpTo: er.handleJumpToGuild,
                            className: i5.Xl,
                            barClassName: i5.Sh,
                        }),
                        (0, i.jsxs)("div", {
                            ref: x,
                            ...k,
                            ...F,
                            role: "tree",
                            "aria-multiselectable": !1,
                            className: i5.B2,
                            children: [
                                (0, i.jsxs)(g.Ch, {
                                    className: s()({ [i5.XG]: !0, [i5.qw]: B }),
                                    fade: !0,
                                    experimental_useStack: !0,
                                    gap: "xs",
                                    ref: er.scrollerRef,
                                    onScroll: er.handleScroll,
                                    children: [
                                        (0, i.jsx)(rt, {
                                            scrollToTop: e_,
                                            lurkingGuildIds: L,
                                            conjureRailShown: $,
                                            conjurePinnedAppsShown: ee.shown,
                                        }),
                                        (0, i.jsx)(nj, {}),
                                        (0, i.jsx)(rn, {
                                            guildDiscoveryButton: ef,
                                            disableAppDownload: c,
                                            isOverlay: E,
                                            renderTreeNode: eE,
                                            lurkingGuildIds: L,
                                        }),
                                    ],
                                }),
                                eh &&
                                    (0, i.jsxs)("div", {
                                        children: [
                                            (0, i.jsx)(nj, { fullWidth: !0 }),
                                            (0, i.jsx)("div", { className: i5.JU, children: (0, i.jsx)(i8, {}) }),
                                        ],
                                    }),
                            ],
                        }),
                        ed && !b
                            ? (0, i.jsx)(e4, {
                                  discoverButtonRef: el,
                                  scrollerRef: er.scrollerRef,
                                  onClick: eu,
                                  onRequestClose: ec,
                              })
                            : null,
                        (0, i.jsx)(tO, {
                            reverse: !0,
                            ref: G,
                            isVisible: er.isItemVisible,
                            onJumpTo: er.handleJumpToGuild,
                            className: s()(i5.LZ, { [i5.CH]: !E && !eh, [i5.c0]: !E && eh }),
                            barClassName: i5.Sh,
                        }),
                    ],
                }),
        }),
    });
}
let rr = r.memo(
    function (e) {
        let t = (0, N.A)("guildsnav");
        return (0, i.jsx)(u.hD, { navigator: t, children: (0, i.jsx)(ri, { ...e }) });
    },
    (e, t) => !1 === t.isVisible || (0, E.A)(e, t),
);
