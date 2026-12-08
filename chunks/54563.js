n.d(t, { A: () => eT });
var i = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(494012),
    o = n(505124),
    u = n(855986),
    c = n(821609),
    d = n(633861),
    m = n(892414),
    f = n(413599),
    p = n(683574);
n(938796);
var h = n(156150),
    g = n(665260),
    A = n(683063),
    x = n(265872),
    E = n(460905),
    v = n(110384),
    C = n(939249),
    _ = n(834730),
    b = n(138399),
    y = n(565645),
    T = n(822123),
    S = n(298737),
    I = n(73153),
    j = n(95701),
    N = n(596344),
    R = n(652215);
let O = (0, u.UT)(N.A, {
    getQueryId: (e, t, n, i, l) => (null != n && null != t && null != i && l ? e.id : null),
    get: (e) => (N.A.isReady(e.id) ? N.A.getMessages(e.id) : null),
    load: async (e, t, n, i) => {
        if (null == n || null == t) return;
        let l = e.id;
        (await b.A.fetchMessages({ channelId: l, limit: 100 }),
            await I.h.dispatch({
                type: "THREAD_CREATE",
                channel: new j.Lt({
                    id: l,
                    parent_id: t,
                    type: R.rbe.MEDIA_THREAD,
                    name: e.title ?? "",
                    guild_id: n ?? "null",
                    ownerId: i,
                    threadMetadata: { archived: !0, autoArchiveDuration: 60, locked: !0, invitable: !1 },
                }),
                messageId: e.id,
            }));
    },
    getIsLoading: (e) => N.A.isLoadingMessages(e.id),
});
var M = n(451909),
    P = n(118517),
    k = n(747926),
    L = n(46653),
    D = n(734057),
    w = n(188567),
    U = n(475815);
let G = (0, n(945810).mj)({
    kind: "user",
    name: "2026-05-clips-media-comments",
    defaultConfig: { enableMediaComments: !1 },
    variations: { 1: { enableMediaComments: !0 } },
});
var F = n(307731),
    B = n(381941),
    V = n(636107),
    H = n(792996),
    W = n(455871);
function z(e, t) {
    let n = t?.current?.currentTime;
    return null == n ? { attachment_id: e, timestamp: 0 } : { attachment_id: e, timestamp: Math.floor(1e3 * n) };
}
function K(e) {
    let {
            controlBarAnimationSpring: t,
            attachment: n,
            channelId: r,
            messageId: s,
            guildId: o,
            hidden: c = !1,
            containerWidth: d,
        } = e,
        m = n.id,
        f = (0, T.QZ)(o),
        I = null != d && d < 460,
        j = f.slice(0, I ? 2 : 3),
        K = (0, u.bG)([N.A], () => N.A.getMessage(r, s), [r, s]),
        q = (0, u.bG)([D.A], () => D.A.getChannel(r), [r]),
        Q = (0, u.bG)([D.A], () => D.A.getChannel(m), [m]),
        { enableMediaComments: $ } = G.useConfig({ location: "ClipEmbedMediaMentionBar" }),
        { activeLayer: X, videoRef: Z } = (0, p.X$)(),
        J = (0, g.Lt)(n.flags ?? 0, R.sbO.HAS_TIMELINE_COMMENTS),
        { data: ee } = O(n, r, o, K?.author.id, $ && J),
        et = l.useRef(null);
    function en(e, t) {
        (e?.stopPropagation(),
            (function (e) {
                if (null == q || null == K || null == s || null == Z?.current?.currentTime) return;
                let t =
                        null != e.id
                            ? !0 === e.animated
                                ? `<a:${e.originalName ?? e.name}:${e.id}>`
                                : `<:${e.originalName ?? e.name}:${e.id}>`
                            : "surrogates" in e && null != e.surrogates
                              ? e.surrogates
                              : e.name,
                    n = K.author.id === L.default.getId();
                b.A.sendMessage(q.id, M.Ay.parse(q, t), !1, {
                    location: B.Hx.MEDIA_MENTION,
                    doNotScroll: !0,
                    messageReference: { channel_id: q.id, guild_id: q.getGuildId() ?? void 0, message_id: s },
                    allowedMentions: { replied_user: !n },
                    mediaMention: z(m, Z),
                });
            })(t));
    }
    let ei = ee?.length ?? 0;
    if (!$ || null == q || null == s) return null;
    let el = H.intl.formatToPlainString(V.default.OYDyt2, { count: ei });
    return (0, i.jsxs)(h.animated.div, {
        className: a()(W.M0, { [W.pd]: c }),
        inert: c,
        style: {
            opacity: (0, h.to)(t.to({ range: [0, 1], output: [0, 1] }), (e) => (c ? 0 : `${e}`)),
            transform: (0, h.to)(
                [t.to({ range: [0, 1], output: [50, 0] })],
                (e) => `translateY(${e}px) translateX(-50%)`,
            ),
        },
        children: [
            (0, i.jsx)("div", {
                className: W.gm,
                children: j.map((e) =>
                    (0, i.jsx)(
                        A.u,
                        {
                            title: H.intl.formatToPlainString(V.default["CZCvn+"], { emoji: e.name }),
                            body: H.intl.string(V.default.wQFVGI),
                            children: (0, i.jsx)("button", {
                                type: "button",
                                className: W.x6,
                                onClick: (t) => en(t, e),
                                children: (0, i.jsx)(y.A, {
                                    emojiId: e.id,
                                    emojiName: null != e.id ? e.name : e.surrogates,
                                    shouldAnimate: !1,
                                    animated: "animated" in e ? e.animated : void 0,
                                    surrogate: "surrogates" in e ? e.surrogates : void 0,
                                }),
                            }),
                        },
                        `${e.id ?? 0}:${e.name}`,
                    ),
                ),
            }),
            (0, i.jsx)(Y, {}),
            (0, i.jsx)(x.Y, {
                layerContext: X,
                targetElementRef: et,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, i.jsx)(S.A, {
                        location: "clip_media_mention",
                        channel: q,
                        closePopout: t,
                        messageId: s,
                        pickerIntention: F.EmojiIntention.CHAT,
                        onSelectEmoji: (e) => {
                            let { emoji: n } = e;
                            null != n && (en(void 0, n), t());
                        },
                    });
                },
                position: "right",
                align: "center",
                clickTrap: !0,
                children: (e) =>
                    (0, i.jsx)(A.u, {
                        title: H.intl.string(V.default["ZEs/pI"]),
                        body: H.intl.string(V.default.K8Khlc),
                        targetElementRef: et,
                        children: (0, i.jsx)("button", {
                            ...e,
                            ref: et,
                            type: "button",
                            className: W.x6,
                            children: (0, i.jsx)(E.ReactionIcon, { size: "sm" }),
                        }),
                    }),
            }),
            (0, i.jsx)(A.u, {
                title: H.intl.string(V.default.y2TE38),
                body: H.intl.string(V.default.c3OIMS),
                children: (0, i.jsx)("button", {
                    type: "button",
                    className: W.x6,
                    onClick: function (e) {
                        if ((e.stopPropagation(), null == q || null == K || null == Z?.current?.currentTime)) return;
                        U._U(Z.current) && U.sP(Z.current);
                        let t = K.author.id === L.default.getId();
                        ((0, P.Yf)({
                            channel: q,
                            message: K,
                            shouldMention: !e.shiftKey && !t,
                            showMentionToggle: !q.isPrivate() && !t,
                            mediaMention: z(m, Z),
                        }),
                            w._.dispatch(R.jej.FOCUS_CHANNEL_TEXT_AREA, { channelId: q.id }));
                    },
                    children: (0, i.jsx)(v.ArrowAngleLeftUpIcon, { size: "sm" }),
                }),
            }),
            ei > 0 &&
                !I &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(Y, {}),
                        (0, i.jsx)(C.D, {
                            className: W.jC,
                            tag: "span",
                            onClick: function (e) {
                                (e.stopPropagation(), null != Q && (U._U(Z.current) && U.sP(Z.current), (0, k.JA)(Q)));
                            },
                            "aria-label": el,
                            children: (0, i.jsx)(_.E, {
                                variant: "body-sm/semibold",
                                color: "text-link",
                                lineClamp: 1,
                                children: el,
                            }),
                        }),
                    ],
                }),
        ],
    });
}
function Y() {
    return (0, i.jsx)("div", { className: W.yF });
}
var q = n(555115),
    Q = n(717421),
    $ = n(534890),
    X = n(646514),
    Z = n(97808),
    J = n(778712),
    ee = n(7584);
let et = /^<(a)?:(\w+):(\d+)>$/;
var en = n(538355),
    ei = n(466491);
function el(e) {
    return { opacity: e ? 1 : 0.4, width: `${e ? 20 : 12}px`, height: `${e ? 20 : 12}px` };
}
function er(e) {
    let {
            controlBarAnimationSpring: t,
            attachment: n,
            durationSeconds: r,
            guildId: a,
            channelId: s,
            messageId: o,
            hidden: c = !1,
        } = e,
        { enableMediaComments: d } = G.useConfig({ location: "ClipEmbedMediaMentionTimeline" }),
        m = (0, g.Lt)(n.flags ?? 0, R.sbO.HAS_TIMELINE_COMMENTS),
        { isActive: f, isControlBarExpanded: A } = (0, p.X$)(),
        x = (0, u.bG)([N.A], () => N.A.getMessage(s, o), [s, o]),
        { data: E } = O(n, s, a, x?.author.id, d && m && f);
    return (l.useEffect(() => {
        f && O.refetch(n, s, a, x?.author.id, d && m && f);
    }, [f, n, s, a, x?.author.id, d, m]),
    !d || null == E || r <= 0)
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  !c && (!f || !A) && (0, i.jsx)("div", { className: ei.s_ }),
                  (0, i.jsx)(h.animated.div, {
                      "data-testid": "clip-media-mention-timeline",
                      className: ei.IO,
                      style: {
                          transform: f
                              ? (0, h.to)([t.to({ range: [0, 1], output: [60, 0] })], (e) => `translateY(${e}px)`)
                              : "translateY(60px)",
                      },
                      children: E.map((e) => (0, i.jsx)(es, { hidden: c, message: e, durationSeconds: r }, e.id)),
                  }),
              ],
          });
}
let ea = { formatInline: !0 };
function es(e) {
    let { message: t, durationSeconds: n, hidden: r } = e,
        a = `${Math.min(100, ((t.mediaMention?.timestamp ?? 0) / 1e3 / n) * 100)}%`,
        s = l.useMemo(
            () =>
                (function (e) {
                    let t = e.trim();
                    if (0 === t.length) return null;
                    let n = t.match(et);
                    return null != n
                        ? { animated: "a" === n[1], emojiName: n[2], emojiId: n[3] }
                        : "" !== ee.Ay.convertSurrogateToName(t, !1)
                          ? { surrogate: t, emojiName: t }
                          : null;
                })(t?.content ?? ""),
            [t?.content],
        ),
        { content: o } = (0, en.A)(t, ea),
        u = "" !== t.content ? o : null,
        { videoRef: c, isActive: d, isControlBarExpanded: m } = (0, p.X$)(),
        [f, g] = l.useState(!1),
        [x, E] = l.useState(!1),
        [v, _] = l.useState(!1);
    l.useEffect(() => {
        let e = c.current;
        if (null != e) return (e.addEventListener("timeupdate", n), () => e.removeEventListener("timeupdate", n));
        function n() {
            if (null == e) return;
            let n = e.currentTime,
                i = t?.mediaMention?.timestamp;
            null != i && g(1e3 >= Math.abs(1e3 * n - i));
        }
    }, [t?.mediaMention?.timestamp, c]);
    let T = f || !d || x,
        [S, I] = (0, Q.z)(() => ({ ...el(T), config: { ...q.n } }));
    if (
        (l.useEffect(() => {
            let e = !1;
            return (
                !(async function () {
                    _(!0);
                    let t = await I(el(T));
                    !e && t.finished && _(!1);
                })(),
                () => {
                    e = !0;
                }
            );
        }, [I, T]),
        null == t)
    )
        return null;
    let j = (0, i.jsx)(C.D, {
        className: ei.xL,
        style: { left: a, display: r ? "none" : "block" },
        inert: r,
        onMouseEnter: () => E(!0),
        onMouseLeave: () => E(!1),
        onClick: function (e) {
            e.stopPropagation();
            let n = t.messageReference?.channel_id,
                i = t.messageReference?.message_id;
            null != n && null != i && b.A.jumpToMessage({ channelId: n, messageId: i, flash: !0 });
        },
        children: (0, i.jsx)(h.animated.div, {
            className: ei.BC,
            style: S,
            children:
                null != s
                    ? (0, i.jsx)(y.A, {
                          emojiId: s.emojiId,
                          emojiName: s.emojiName,
                          shouldAnimate: f,
                          animated: s.animated,
                          surrogate: s.surrogate,
                          className: ei.Zg,
                      })
                    : (0, i.jsx)($.ChatIcon, {
                          colorClass: ei.Or,
                          color: X.A.colors.ICON_OVERLAY_LIGHT,
                          size: "custom",
                          width: "100%",
                          height: "100%",
                      }),
        }),
    });
    return null == u
        ? j
        : (0, i.jsx)(A.u, {
              positionKey: `${m}`,
              forceOpen: f && null == s && !v,
              asset: (0, i.jsx)(Z.eu, {
                  src: t.author.getAvatarURL(void 0, 16),
                  size: J._3.SIZE_16,
                  "aria-hidden": !0,
              }),
              assetSize: 16,
              lineClamp: 1,
              body: u,
              children: j,
          });
}
var eo = n(478531),
    eu = n(194498),
    ec = n(376595),
    ed = n(773503);
let em = [];
function ef(e) {
    let { timeline: t, userIds: n, guildId: r, channelId: a } = e,
        s = l.useMemo(() => ec.H.fromAttachmentTimeline(t), [t]),
        [o, u] = l.useState({ speakingUserIds: [], activeSoundboards: [] }),
        { videoRef: c } = (0, p.X$)();
    return (
        (0, eu.A)(() => {
            let e = c.current;
            if (null == e) return;
            let t = 1e3 * e.currentTime;
            u(s.getEventsAtTimestamp(t));
        }),
        (0, i.jsx)(ed.A, {
            speakingUserIds: o.speakingUserIds,
            activeSoundboards: em,
            userIds: n,
            guildId: r,
            channelId: a,
        })
    );
}
var ep = n(419490),
    eh = n(458977),
    eg = n(42502),
    eA = n(110742),
    ex = n(352527),
    eE = n(996682),
    ev = n(27989);
function eC(e) {
    let {
            size: t = "md",
            width: n,
            height: l,
            color: r = X.A.colors.INTERACTIVE_ICON_DEFAULT,
            colorClass: a = "",
            ...s
        } = e,
        o = (0, ev.J)(t),
        u = o?.width ?? n,
        c = o?.height ?? l;
    return (0, i.jsxs)("svg", {
        ...(0, eE.A)(s),
        width: u,
        height: c,
        viewBox: "0 0 32 32",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
            (0, i.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M28.8334 13.3379C29.1092 13.3381 29.3332 13.562 29.3334 13.8379V25.3379C29.3334 27.5469 27.5423 29.3376 25.3334 29.3379H6.66738C4.45825 29.3379 2.66739 27.547 2.66738 25.3379V13.8379C2.66755 13.5619 2.89134 13.3379 3.16738 13.3379H28.8334ZM14.5853 15.7471C14.0777 15.2396 13.2551 15.2396 12.7475 15.7471L8.74746 19.7471C8.50377 19.9908 8.3666 20.3213 8.3666 20.666C8.3666 20.9676 8.47106 21.2589 8.66054 21.4902L8.74746 21.5849L12.7475 25.5849C13.2551 26.0923 14.0777 26.0924 14.5853 25.5849C15.0927 25.0773 15.0927 24.2547 14.5853 23.7471L12.8041 21.9658H16.0004C18.4117 21.9662 20.3666 23.9216 20.3666 26.333C20.3668 27.0508 20.9495 27.6328 21.6674 27.6328C22.3847 27.6322 22.967 27.0504 22.9672 26.333C22.9672 22.4857 19.8476 19.3666 16.0004 19.3662H12.8041L14.5853 17.5849C15.0927 17.0773 15.0927 16.2547 14.5853 15.7471Z",
                fill: "string" == typeof r ? r : r.css,
                className: a,
            }),
            (0, i.jsx)("path", {
                d: "M9.27675 4.02342C9.67707 3.95309 9.99001 4.3646 9.81484 4.73143L6.81191 11.0146C6.74229 11.1603 6.60667 11.2639 6.44765 11.292L3.27382 11.8515C3.00188 11.8995 2.74267 11.7172 2.69472 11.4453L2.31777 9.31248C1.93416 7.13691 3.38731 5.06133 5.56289 4.67772L9.27675 4.02342Z",
                fill: "string" == typeof r ? r : r.css,
                className: a,
            }),
            (0, i.jsx)("path", {
                d: "M19.7807 2.17088C20.1811 2.10027 20.494 2.51195 20.3187 2.87889L17.3168 9.16209C17.2472 9.30779 17.1116 9.4114 16.9525 9.43944L10.8852 10.5088C10.4848 10.5792 10.1718 10.1676 10.3471 9.80077L13.35 3.51756C13.4197 3.37203 13.5554 3.26921 13.7143 3.2412L19.7807 2.17088Z",
                fill: "string" == typeof r ? r : r.css,
                className: a,
            }),
            (0, i.jsx)("path", {
                d: "M24.2221 1.39745C26.2944 1.17734 28.2121 2.59832 28.5795 4.68163L28.9564 6.81541C29.0042 7.08724 28.822 7.34658 28.5502 7.39452L21.39 8.65721C20.9897 8.72774 20.6769 8.31607 20.8519 7.9492L23.8539 1.66698C23.9239 1.52058 24.0607 1.4146 24.2221 1.39745Z",
                fill: "string" == typeof r ? r : r.css,
                className: a,
            }),
        ],
    });
}
var e_ = n(879241);
function eb(e) {
    let { attachment: t, channelId: n, messageId: r, isControlBarExpanded: s, isPlayerActive: o } = e,
        { enableDistributedClips: c } = eh.A.useConfig({ location: "DistributedClipShareCTA" }),
        d = (0, u.bG)(
            [ep.Ay, L.default],
            () =>
                (function (e, t) {
                    let n,
                        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ep.Ay,
                        l = i.getClips(),
                        r = e.clip_remote_id,
                        a = null != r ? i.getClipByRemoteId(r) : void 0;
                    if (null != a) return a;
                    let s = (0, eA.Vi)(e);
                    if (null == s || null == t || !e.clip_participants?.some((e) => e.id === t)) return;
                    let o = 0;
                    for (let e of Object.values(l)) {
                        let t = (0, eA.Gn)(e);
                        if (null == t) continue;
                        let i = (0, eA.hL)(s, t);
                        null != i && i > o && ((o = i), (n = e));
                    }
                    return n;
                })(t, L.default.getId(), ep.Ay),
            [t],
        ),
        { onShareClick: m } = (0, ex.A)(n),
        f = (0, u.bG)([L.default, N.A], () => {
            let e = N.A.getMessage(n, r);
            return (
                null != e &&
                e.author?.id !== L.default.getId() &&
                (null == e.messageReference ||
                    N.A.getMessage(n, e.messageReference.message_id)?.author?.id !== L.default.getId())
            );
        }),
        p = (0, u.bG)([ep.Ay], () => ep.Ay.hasRepliedWithClip(r), [r]),
        h = l.useCallback(
            (e) => {
                null != d &&
                    (e.stopPropagation(),
                    m({
                        clips: [d],
                        messageReference: { channel_id: n, message_id: r },
                        povTargetInformation: (0, eg.A)(t),
                    }));
            },
            [m, d, n, r, t],
        );
    return c && null != d && !p && f
        ? (0, i.jsxs)("button", {
              className: a()(e_.eZ, { [e_.vu]: s, [e_.jn]: !o }),
              onClick: h,
              children: [
                  (0, i.jsx)(eC, { size: "refresh_sm", color: X.A.colors.WHITE }),
                  (0, i.jsx)(_.E, {
                      variant: "body-xs/semibold",
                      color: "text-overlay-light",
                      children: H.intl.string(V.default.YKst58),
                  }),
              ],
          })
        : null;
}
var ey = n(862649);
function eT(e) {
    let {
            playerState: t,
            controlBarAnimationSpring: n,
            isControlBarExpanded: r,
            isActive: h,
            isVolumeExpanded: g,
            attachment: A,
            guildId: x,
            isFullScreen: E,
            showParticipants: v,
            showTextContent: C,
            channelId: _,
            messageId: b,
            showSpeakingIndicators: y,
            clipUserIds: T,
            durationSeconds: S,
            showTimelineComments: I,
            setIsGridView: j,
            isGridView: N,
        } = e,
        R = l.useContext(m.wH),
        O = (0, u.bG)([f.A], () => f.A.theme),
        { activeLayer: M } = (0, p.X$)(),
        { ref: P, width: k } = (0, s.Ay)();
    return (0, i.jsx)(c.N, {
        theme: o.NJ.ONYX,
        children: (e) =>
            (0, i.jsxs)("div", {
                ref: P,
                className: a()(ey.MU, e),
                children: [
                    (0, i.jsx)(eo.A, {
                        createdAt: null != A.clip_created_at ? Date.parse(A.clip_created_at) : void 0,
                        participantIds: v ? T : [],
                        applicationId: A.application?.id,
                        title: A.title,
                        guildId: x,
                        playerState: t,
                        isControlBarExpanded: r,
                        isFullScreen: E,
                        activeLayer: M,
                        showTextContent: C,
                        isGridView: N,
                        setIsGridView: j,
                    }),
                    !R &&
                        !N &&
                        null != b &&
                        null != _ &&
                        (0, i.jsx)(eb, {
                            isControlBarExpanded: r,
                            isPlayerActive: h,
                            attachment: A,
                            messageId: b,
                            channelId: _,
                        }),
                    !N &&
                        y &&
                        null != A.clip_events_timeline &&
                        null != _ &&
                        (0, i.jsx)(ef, { guildId: x, timeline: A.clip_events_timeline, userIds: T, channelId: _ }),
                    !R &&
                        h &&
                        null != x &&
                        null != _ &&
                        null != b &&
                        (0, i.jsx)(d.N.Provider, {
                            value: O,
                            children: (0, i.jsx)(K, {
                                controlBarAnimationSpring: n,
                                attachment: A,
                                channelId: _,
                                messageId: b,
                                guildId: x,
                                containerWidth: k,
                                hidden: !r || g,
                            }),
                        }),
                    null != x &&
                        null != _ &&
                        null != b &&
                        (0, i.jsx)(er, {
                            controlBarAnimationSpring: n,
                            attachment: A,
                            channelId: _,
                            messageId: b,
                            guildId: x,
                            durationSeconds: A.duration_secs ?? S,
                            hidden: !I,
                        }),
                ],
            }),
    });
}
