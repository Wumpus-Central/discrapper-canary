(n.d(t, { A: () => eQ }), n(801541), n(938796));
var i = n(889137),
    r = n(696292),
    a = n(517846),
    s = n(665260),
    l = n(620632),
    o = n(765178),
    d = n(73153),
    c = n(155718),
    u = n(755364),
    _ = n(870801),
    E = n(149468),
    f = n(723176),
    A = n(154049),
    h = n(152685),
    I = n(354287);
n(695870);
var p = n(53677),
    m = n(409617),
    g = n(76349),
    T = n(167189),
    S = n(780788),
    N = n(626584),
    C = n(390248),
    O = n(448388),
    R = n(607399),
    y = n(309010),
    L = n(967198),
    b = n(129230),
    D = n(652215);
function v(e, t) {
    b.default.track(D.HAw.APP_DIRECTORY_PROFILE_EMBED_SENT, {
        application_id: e,
        device_platform: R.Fr ? "mobile_web" : "desktop_web",
        guild_id: L.A.getGuildId(),
        channel_id: y.Ay.getChannelId(),
        section: t,
    });
}
var P = n(834757),
    M = n(753738),
    U = n(51271),
    w = n(844944),
    G = n(122906),
    x = n(21599),
    k = n(346542),
    F = n(279208),
    B = n(257249),
    V = n(917878),
    H = n(425059),
    j = n(432005),
    W = n(521427),
    Y = n(855986),
    K = n(69114),
    $ = n(322683),
    z = n(734057),
    X = n(498642),
    q = n(544180);
let Q = new N.A("MessageRoundtripTrackerStore");
function J(e) {
    return null != e.apiResponseTimestamp && null != e.gatewaySeenTimestamp;
}
function Z(e) {
    let t = z.A.getBasicChannel(e.channelId);
    if (null == t)
        return void Q.warn(`Ignoring a messageData for channel ${e.channelId} because we can't find that channel.`);
    if (Math.random() > 0.1) return;
    let n = null == e.apiResponseTimestamp ? null : e.apiResponseTimestamp - e.initialSendTimestamp,
        i = null == e.gatewaySeenTimestamp ? null : e.gatewaySeenTimestamp - e.initialSendTimestamp,
        r = (0, $.O)();
    b.default.track(D.HAw.SEND_MESSAGE_ROUNDTRIP, {
        ...(0, K.A)(),
        api_latency_ms: n,
        gateway_latency_ms: i,
        channel_id: t.id,
        channel_type: t.type,
        guild_id: t.guild_id,
        guild_size: X.A.getMemberCount(t.guild_id),
        mobile_network_type: q.A.getType(),
        num_attachments: e.attachmentCount,
        ...(null != r && { mobile_signal_strength_level: r }),
    });
}
class ee extends Y.Ay.Store {
    initialize() {
        this.waitFor(z.A, X.A, q.A);
    }
    pendingMessages = new Map();
    recordMessageSendAttempt(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            i = (n.attachments?.length ?? 0) + (n.attachmentsToUpload?.length ?? 0),
            r = {
                initialSendTimestamp: Date.now(),
                apiResponseTimestamp: null,
                gatewaySeenTimestamp: null,
                channelId: e,
                attachmentCount: i,
            };
        (this.pendingMessages.set(t, r),
            setTimeout(() => {
                let e = this.pendingMessages.get(t);
                null != e && (Z(e), this.pendingMessages.delete(t));
            }, 3e4));
    }
    recordMessageSendApiResponse(e) {
        let t = this.pendingMessages.get(e);
        if (null != t) {
            let n = { ...t, apiResponseTimestamp: Date.now() };
            J(n) ? (Z(n), this.pendingMessages.delete(e)) : this.pendingMessages.set(e, n);
        }
    }
    recordGatewayResponse(e) {
        let t = this.pendingMessages.get(e);
        if (null != t) {
            let n = { ...t, gatewaySeenTimestamp: Date.now() };
            J(n) ? (Z(n), this.pendingMessages.delete(e)) : this.pendingMessages.set(e, n);
        }
    }
}
let et = new ee(d.h, {
    MESSAGE_CREATE: function (e) {
        let { optimistic: t, message: n } = e,
            i = n.nonce;
        t || null == i || et.recordGatewayResponse(i);
    },
});
var en = n(669700);
let ei = { init() {}, donateSentMessage(e, t) {}, deleteAllInteractions() {} };
var er = n(963852),
    ea = n(195880),
    es = n(488004),
    el = n(591563),
    eo = n(3137),
    ed = n(969632),
    ec = n(45787),
    eu = n(308528);
function e_(e) {
    if ("131" !== e) return null;
    let t = z.A.getChannel(e);
    return null == t ? null : eu.default.ensurePrivateChannel(t.recipients);
}
var eE = n(561844),
    ef = n(710969);
n(853145);
var eA = n(9842),
    eh = n(208284),
    eI = n(151282),
    ep = n(859403),
    em = n(898578),
    eg = n(677413),
    eT = n(7909),
    eS = n(935564),
    eN = n(616356),
    eC = n(46653);
n(580745);
var eO = n(71393),
    eR = n(299091),
    ey = n(596344),
    eL = n(576705),
    eb = n(290863),
    eD = n(217366),
    ev = n(101392),
    eP = n(287809),
    eM = n(927813),
    eU = n(45938),
    ew = n(975571),
    eG = n(927578),
    ex = n(661191),
    ek = n(292348),
    eF = n(157559),
    eB = n(768349),
    eV = n(401755),
    eH = n(381941),
    ej = n(146587);
let eW = new N.A("MessageActionCreators"),
    eY = new N.A("MessageQueue"),
    eK = !1;
class e$ {
    completed = !1;
    markComplete() {
        this.completed = !0;
    }
}
function ez(e) {
    let {
            inviteKey: t,
            channelId: n,
            messageId: i,
            location: r,
            inviteAnalyticsMetadata: a,
            overrideProperties: s = {},
        } = e,
        l = eC.default.getId(),
        o = eR.A.getInvite(t),
        d = (0, x.y$)(t),
        c = null != o && (0, k.oK)(o),
        u = o?.target_application?.id;
    null != u && c && (0, I.KL)(u, eB.J.ACTIVITY_INVITE, l);
    let _ = z.A.getChannel(n);
    if (null != _) {
        let e = null;
        _.isMultiUserDM() ? (e = D.G2g.GDM_INVITE) : _.isPrivate() || (e = D.G2g.SERVER_INVITE);
        let t = {};
        if (null != o && o.state === D.elq.RESOLVED && null != o.channel) {
            let n = o.channel;
            ((t.invite_channel_id = n.id),
                (t.invite_guild_id = o.guild?.id),
                (t.invite_channel_type = n.type),
                null != o.inviter && (t.invite_inviter_id = o.inviter.id),
                null != o.target_application && (t.application_id = o.target_application.id));
            let i = eN.A.getLastActiveStream();
            if (null != i && i.channelId === n.id) {
                ((e = D.G2g.STREAM), (t.destination_user_id = i.ownerId));
                let n = (0, P.Ee)(i, eb.A);
                t.application_id = null != n ? n.id : null;
            }
        }
        (null != a &&
            (null != a.suggestionData &&
                ((t.is_suggested = a.suggestionData.isAffinitySuggestion),
                (t.row_num = a.suggestionData.rowNum),
                (t.num_total = a.suggestionData.numTotal),
                (t.num_affinity_connections = a.suggestionData.numAffinityConnections),
                (t.is_filtered = a.suggestionData.isFiltered)),
            (t.source = a.source)),
            (t = {
                ...t,
                location: r,
                invite_type: e,
                invite_code: d.baseCode,
                guild_id: _.getGuildId(),
                channel_id: _.id,
                message_id: i,
                send_type: D.gfq.DIRECT_MESSAGE,
                invite_guild_scheduled_event_id: d.guildScheduledEventId,
                invite_instance_id: (0, x._U)(d.baseCode, i) ?? null,
                ...s,
            }),
            E.Ay.trackWithMetadata(D.HAw.INVITE_SENT, t));
    } else {
        let e = {};
        null != o &&
            o.state === D.elq.RESOLVED &&
            null != o.inviter &&
            ((e.invite_inviter_id = o.inviter.id),
            null != o.target_application && (e.application_id = o.target_application.id),
            (e = {
                ...e,
                location: r,
                invite_type: D.G2g.FRIEND_INVITE,
                invite_code: d.baseCode,
                message_id: i,
                send_type: D.gfq.DIRECT_MESSAGE,
                invite_guild_scheduled_event_id: d.guildScheduledEventId,
                invite_instance_id: (0, x._U)(d.baseCode, i) ?? null,
                ...s,
            }),
            E.Ay.trackWithMetadata(D.HAw.INVITE_SENT, e));
    }
}
let eX = {
        [D.t02.SLOWMODE_RATE_LIMITED]: {
            messageName: "SLOWMODE_RATE_LIMITED",
            messageGetter: (e) => ej.intl.formatToPlainString(ej.t.IWntYg, { seconds: e.rateLimitPerUser }),
        },
        [D.t02.INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS]: {
            messageName: "INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS",
            messageGetter: (e) => {
                let t = ew.A.getArticleURL(D.MVz.DM_COULD_NOT_BE_DELIVERED),
                    n = e.rawRecipients ?? [];
                return e.isDM() && 1 === n.length && n.some((e) => e.bot)
                    ? ej.intl.formatToPlainString(ej.t.SkGL7l, { helpUrl: t })
                    : ej.intl.formatToPlainString(ej.t.llTkqr, { helpUrl: t });
            },
        },
        [D.t02.INVALID_MESSAGE_SEND_USER]: {
            messageName: "INVALID_MESSAGE_SEND_USER",
            messageGetter: () =>
                ej.intl.formatToPlainString(ej.t.SkGL7l, {
                    helpUrl: ew.A.getArticleURL(D.MVz.DM_COULD_NOT_BE_DELIVERED),
                }),
        },
        [D.t02.TOO_MANY_THREADS]: {
            messageName: "TOO_MANY_THREADS",
            messageGetter: (e) =>
                e.isForumLikeChannel() || e.isForumPost()
                    ? ej.intl.string(ej.t["/jUd2+"])
                    : ej.intl.string(ej.t["5EMPA7"]),
        },
        [D.t02.TOO_MANY_ANNOUNCEMENT_THREADS]: {
            messageName: "TOO_MANY_ANNOUNCEMENT_THREADS",
            messageGetter: () => ej.intl.string(ej.t["aY+lLC"]),
        },
        [D.t02.HARMFUL_LINK_MESSAGE_BLOCKED]: {
            messageName: "HARMFUL_LINK_MESSAGE_BLOCKED",
            messageGetter: () => ej.intl.formatToPlainString(ej.t.zSG3Qy, { helpUrl: D.X7G.HARMFUL_LINKS }),
        },
        [D.t02.HARMFUL_URL_BLOCKED]: {
            messageName: "HARMFUL_URL_BLOCKED",
            messageGetter: () => ej.intl.string(ej.t.WxX2Fd),
        },
        [D.t02.EMAIL_VERIFICATION_REQUIRED]: {
            messageName: "BOT_REQUIRES_EMAIL_VERIFICATION",
            messageGetter: () => ej.intl.string(ej.t.k1Cjqr),
        },
        [D.t02.GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED]: {
            messageName: "GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED",
            messageGetter: () => ej.intl.string(ej.t.Z5SUuv),
        },
        [D.t02.RATE_LIMIT_DM_OPEN]: {
            messageName: "BOT_DM_RATE_LIMITED",
            messageGetter: () => ej.intl.string(ej.t.E8nbNb),
        },
        [D.t02.SEND_MESSAGE_TEMPORARILY_DISABLED]: {
            messageName: "BOT_DM_SEND_MESSAGE_TEMPORARILY_DISABLED",
            messageGetter: () => ej.intl.string(ej.t.aRUbah),
        },
        [D.t02.INVALID_MESSAGE_SEND_GAME_FRIEND_DM]: {
            messageName: "BOT_DM_SEND_MESSAGE_INVALID_FOR_GAME_FRIEND",
            messageGetter: () => ej.intl.string(ej.t["/meGhR"]),
        },
        [D.t02.INVALID_MESSAGE_SEND_PROVISIONAL_ACCOUNT_OFFLINE]: {
            messageName: "BOT_DM_SEND_MESSAGE_INVALID_OFFLINE_PROVISIONAL_ACCOUNT",
            messageGetter: () => ej.intl.string(ej.t.Oc1Zjw),
        },
        [D.t02.TOTAL_ATTACHMENT_SIZE_TOO_LARGE]: {
            messageName: "TOTAL_ATTACHMENT_SIZE_TOO_LARGE",
            messageGetter: () => ej.intl.formatToPlainString(ej.t.DYFPg2, { maxSizeMb: ek.YK }),
        },
        [D.t02.CLOUD_UPLOAD_NOT_FOUND]: {
            messageName: "CLOUD_UPLOAD_NOT_FOUND",
            messageGetter: () => ej.intl.string(ej.t.bQldfH),
        },
        [D.t02.INVALID_PERMISSIONS]: {
            messageName: "INVALID_PERMISSIONS",
            messageGetter: () => ej.intl.string(ej.t.zl4Weq),
        },
    },
    eq = {
        receiveMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
            d.h.dispatch({
                type: "MESSAGE_CREATE",
                channelId: e,
                message: t,
                optimistic: n,
                sendMessageOptions: i,
                isPushNotification: !1,
            });
        },
        sendBotMessage(e, t, n, i) {
            (null != n &&
                E.Ay.trackWithMetadata(D.HAw.AUTOMATED_MESSAGE_RECEIVED, { message_author: "Clyde", message_name: n }),
                eq.receiveMessage(e, (0, er.pO)({ messageId: i, channelId: e, content: t, loggingName: n })));
        },
        sendNitroSystemMessage(e, t, n) {
            let i = (0, er.Ay)({
                channelId: e,
                nonce: n,
                type: D.lAJ.NITRO_NOTIFICATION,
                content: t,
                flags: D.pr7.EPHEMERAL,
                author: { id: "1", username: "Nitro Notification", discriminator: "0000", avatar: "nitro", bot: !0 },
            });
            eq.receiveMessage(e, { ...i, state: D.cmJ.SENT, channel_id: e }, !0);
        },
        sendGiftingPromptSystemMessage(e, t) {
            let n = (0, er.Ay)({
                channelId: e,
                type: D.lAJ.GIFTING_PROMPT,
                content: "",
                flags: D.pr7.EPHEMERAL,
                author: {
                    id: "1",
                    username: "Gifting Prompt",
                    discriminator: "0000",
                    avatar: "gifting_prompt",
                    bot: !0,
                },
                giftingPrompt: t,
            });
            eq.receiveMessage(e, { ...n, state: D.cmJ.SENT }, !0);
        },
        sendClydeError(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                n = z.A.getChannel(e);
            if (null == n) return;
            let i = eX[t];
            null == i
                ? eq.sendBotMessage(
                      e,
                      ej.intl.formatToPlainString(ej.t.SkGL7l, {
                          helpUrl: ew.A.getArticleURL(D.MVz.DM_COULD_NOT_BE_DELIVERED),
                      }),
                      `SEND_FAILED (${t})`,
                  )
                : eq.sendBotMessage(e, i.messageGetter(n), i.messageName);
        },
        sendExplicitMediaClydeError(e, t, n) {
            let r = z.A.getChannel(e);
            if (null == r) return;
            let { message: a, messageName: s } = (0, i.YW)({ isDM: r.isDM(), isGDM: r.isGroupDM() })
                    .with({ isDM: !0 }, () => ({
                        message: ej.intl.string(ej.t["mktny/"]),
                        messageName: "BOT_DM_EXPLICIT_CONTENT",
                    }))
                    .with({ isDM: !1, isGDM: !0 }, () => ({
                        message: ej.intl.string(ej.t["mktny/"]),
                        messageName: "BOT_GDM_EXPLICIT_CONTENT",
                    }))
                    .otherwise(() => ({
                        message: ej.intl.string(ej.t.i4AbAS),
                        messageName: "BOT_GUILD_EXPLICIT_CONTENT",
                    })),
                l = (0, ea.m)();
            (eq.sendBotMessage(e, a, s, l),
                (0, C.hv)({
                    action: C.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_CLYDE_MESSAGE_SENT,
                    messageId: l,
                    channelId: e,
                    context: n,
                }),
                null != t &&
                    t.length > 0 &&
                    d.h.dispatch({
                        type: "MESSAGE_EXPLICIT_CONTENT_FP_CREATE",
                        messageId: l,
                        channelId: e,
                        attachments: t,
                    }));
        },
        truncateMessages(e, t, n) {
            d.h.dispatch({ type: "TRUNCATE_MESSAGES", channelId: e, truncateBottom: t, truncateTop: n });
        },
        clearChannel(e) {
            d.h.dispatch({ type: "CLEAR_MESSAGES", channelId: e });
        },
        jumpToPresent(e, t) {
            eq.trackJump(e, null, "Present");
            let n = { present: !0 };
            ey.A.hasPresent(e)
                ? d.h.dispatch({ type: "LOAD_MESSAGES_SUCCESS_CACHED", jump: n, channelId: e, limit: t })
                : eq.fetchMessages({ channelId: e, limit: t, jump: n });
        },
        trackJump(e, t, n, i) {
            E.Ay.trackWithMetadata(D.HAw.JUMP, { context: n, channel_id: e, message_id: t, ...i });
        },
        jumpToMessage(e) {
            let {
                channelId: t,
                messageId: n,
                flash: i = !1,
                offset: r,
                context: a,
                extraProperties: s = null,
                isPreload: l,
                returnMessageId: o,
                skipLocalFetch: d,
                jumpType: c,
                avoidInitialScroll: u,
                onJumpComplete: _,
                nitroPrefetchKey: E,
            } = e;
            return (
                "string" == typeof a && eq.trackJump(t, n, a, s),
                eq.fetchMessages({
                    channelId: t,
                    limit: 30,
                    jump: { messageId: n, flash: i, offset: r, returnMessageId: o, jumpType: c, onJumpComplete: _ },
                    isPreload: l,
                    skipLocalFetch: d,
                    avoidInitialScroll: u,
                    nitroPrefetchKey: E,
                })
            );
        },
        focusMessage(e) {
            let { channelId: t, messageId: n } = e;
            eq.fetchMessages({ channelId: t, limit: 30, focus: { messageId: n } });
        },
        async fetchMessage(e) {
            let { channelId: t, messageId: n } = e,
                i = await l.Bo.get({
                    url: D.Rsh.MESSAGES(t),
                    query: { limit: 1, around: n },
                    retries: 2,
                    oldFormErrors: !0,
                    rejectWithError: (0, l.fT)(),
                });
            if (i.body.length > 0) return (0, j.rh)(i.body[0]);
        },
        fetchMessages(e) {
            let t,
                {
                    channelId: n,
                    before: i,
                    after: r,
                    limit: a,
                    jump: s,
                    focus: o,
                    isPreload: c,
                    skipLocalFetch: _,
                    truncate: E,
                    forICYMI: f,
                    avoidInitialScroll: A,
                    feature: h,
                    fetchKey: I,
                    nitroPrefetchKey: p,
                } = e,
                m = z.A.getChannel(n),
                g = O.A.isConnectedOrOverlay(),
                T = Date.now();
            if (null != m && m.type === D.rbe.GUILD_STORE) return !1;
            if (
                "131" === n ||
                (eW.log(`Fetching messages for ${n} between ${r} and ${i}. jump=${JSON.stringify(s)}`),
                eq._tryFetchMessagesCached({
                    channelId: n,
                    before: i,
                    after: r,
                    limit: a,
                    jump: s,
                    focus: o,
                    truncate: E,
                }))
            )
                return;
            (eS.A.fetchMessages.recordStart(), V.A.recordChannelFetchStart(n, I ?? T, i, r, a));
            let S = s ?? void 0;
            null == S && null != o && (S = { ...o });
            let N = u.A.getOrCreate(n).loadStart(S);
            (u.A.commit(N), d.h.dispatch({ type: "LOAD_MESSAGES" }));
            let C = S?.messageId;
            null != p && (C = void 0);
            let R = new e$();
            return (
                _ || this.fetchLocalMessages(n, I ?? T, i, r, a, R),
                null != p && (t = { prefetchKey: p }),
                l.Bo.get({
                    url: D.Rsh.MESSAGES(n),
                    query: { before: i, after: r, limit: a, around: C, preload: c, feature: h },
                    headers: t,
                    retries: 2,
                    oldFormErrors: !0,
                    rejectWithError: (0, l.fT)(),
                }).then(
                    (e) => (
                        eS.A.fetchMessages.recordEnd(),
                        eS.A.dispatchMessages.measure(() => {
                            let t = e.body,
                                l = null != i,
                                o = null != r,
                                c = null == i && null == r,
                                u = null != C || (t.length === a && (l || c)),
                                _ = null != C || (o && t.length === a);
                            if (null != C) {
                                let e = Math.floor(a / 2),
                                    i = e + (a % 2),
                                    r = [
                                        C,
                                        ...t.map((e) => {
                                            let { id: t } = e;
                                            return t;
                                        }),
                                    ]
                                        .filter((e, t, n) => n.indexOf(e) === t)
                                        .sort(ex.default.compare)
                                        .indexOf(C);
                                if ((r < i - 1 && (u = !1), t.length - r < e && (_ = !1), _ && t.length > 0)) {
                                    let e = eD.Ay.lastMessageId(n);
                                    t[0].id === e && (_ = !1);
                                }
                            }
                            (eW.log(`Fetched ${t.length} messages for ${n} isBefore:${l} isAfter:${o}`),
                                R.markComplete(),
                                d.h.dispatch({
                                    type: "LOAD_MESSAGES_SUCCESS",
                                    channelId: n,
                                    messages: t,
                                    isBefore: l,
                                    isAfter: o,
                                    before: i,
                                    after: r,
                                    hasMoreBefore: u,
                                    hasMoreAfter: _,
                                    limit: a,
                                    jump: s,
                                    forICYMI: f,
                                    isStale: !g || O.A.lastTimeConnectedChanged() >= T,
                                    truncate: E,
                                    avoidInitialScroll: A,
                                    requestStartTime: T,
                                }),
                                V.A.recordChannelFetchedNetwork(n, I ?? T, i, r, a, t));
                        }),
                        !0
                    ),
                    () => (
                        eW.log(`Failed to fetch messages for ${n}`),
                        d.h.dispatch({ type: "LOAD_MESSAGES_FAILURE", channelId: n, jump: s }),
                        !1
                    ),
                )
            );
        },
        async fetchLocalMessages(e, t, n, i, r, a) {
            let s = z.A.getBasicChannel(e),
                l = u.A.getOrCreate(e),
                o = f.A.database();
            if (null == o || null == s || null != n || null != i) return void eS.A.addLocalMessages(e, -1);
            if (l.ready && !l.cached) return void eS.A.addLocalMessages(e, -2);
            let c = await (0, A.kk)(() => h.Ay.load(o, e, r));
            if (null == c) return void eS.A.addLocalMessages(e, -3);
            if (
                (eW.log(
                    `fetched ${c.messages.length} messages from local database (channel_id: ${e}, remote_fetch_completed: ${a.completed})`,
                ),
                eS.A.addLocalMessages(e, c.messages.length),
                !a.completed && c.messages.length > 0)
            ) {
                let a = c.messages.length >= r && c.connectionId === O.A.lastTimeConnectedChanged();
                (V.A.recordChannelFetchedLocal(e, t, n, i, r, c.messages),
                    d.h.dispatch({
                        type: "LOCAL_MESSAGES_LOADED",
                        guildId: s.guild_id,
                        channelId: e,
                        users: c.users,
                        members: c.members,
                        messages: c.messages,
                        stale: !a,
                    }));
            }
        },
        async fetchNewLocalMessages(e, t) {
            let n = z.A.getBasicChannel(e),
                i = f.A.database();
            if (null == i || null == n) return;
            let r = u.A.getOrCreate(e);
            if (r.hasMoreAfter) return;
            let a = await (0, A.kk)(() => h.Ay.load(i, e, t));
            if (null == a) return;
            r = u.A.getOrCreate(e);
            let s = r.last()?.id,
                l = null == s ? a.messages : a.messages.filter((e) => ex.default.compare(e.id, s) > 0);
            (eW.log(`Fetched ${a.messages.length} messages from the cache after foregrounding. ${l.length} are new`),
                0 !== l.length &&
                    d.h.dispatch({
                        type: "LOCAL_MESSAGES_LOADED",
                        guildId: n.guild_id,
                        channelId: e,
                        users: a.users,
                        members: a.members,
                        messages: l,
                        stale: !0,
                    }));
        },
        _tryFetchMessagesCached(e) {
            let { channelId: t, before: n, after: i, limit: r, jump: a, focus: s, truncate: l } = e,
                o = ey.A.getMessages(t);
            if (o.cached || !o.ready) return !1;
            if (a?.messageId != null || s?.messageId != null) {
                if (a?.messageId != null && o.has(a.messageId, !1))
                    return (
                        d.h.dispatch({
                            type: "LOAD_MESSAGES_SUCCESS_CACHED",
                            channelId: t,
                            jump: a,
                            limit: r,
                            truncate: l,
                        }),
                        !0
                    );
                if (s?.messageId != null)
                    if (o.has(s.messageId, !1))
                        return (
                            d.h.dispatch({
                                type: "LOAD_MESSAGES_SUCCESS_CACHED",
                                channelId: t,
                                focus: s,
                                limit: r,
                                truncate: l,
                            }),
                            !0
                        );
                    else a = { ...s };
                let e = a?.messageId != null ? ex.default.extractTimestamp(a?.messageId) : 0,
                    n = o.first(),
                    i = o.last();
                if (
                    (!o.hasMoreBefore && null != n && ex.default.extractTimestamp(n.id) >= e) ||
                    (!o.hasMoreAfter && null != i && ex.default.extractTimestamp(i.id) <= e) ||
                    (null != n &&
                        null != i &&
                        ex.default.extractTimestamp(n.id) < e &&
                        ex.default.extractTimestamp(i.id) > e)
                )
                    return (
                        d.h.dispatch({ type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId: t, jump: a, limit: 30 }), !0
                    );
            } else if (null != n && o.hasBeforeCached(n))
                return (
                    d.h.dispatch({
                        type: "LOAD_MESSAGES_SUCCESS_CACHED",
                        channelId: t,
                        before: n,
                        limit: r,
                        truncate: l,
                    }),
                    !0
                );
            else if (null != i && o.hasAfterCached(i))
                return (
                    d.h.dispatch({
                        type: "LOAD_MESSAGES_SUCCESS_CACHED",
                        channelId: t,
                        after: i,
                        limit: r,
                        truncate: l,
                    }),
                    !0
                );
            return !1;
        },
        async sendMessage(e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                i = arguments.length > 3 ? arguments[3] : void 0;
            if (t.reaction) return Promise.resolve();
            let r = await e_(e);
            if (null != r) return eq.sendMessage(r, t, n, i);
            let a = i.nonce ?? (0, ea.m)();
            i = { ...i, nonce: a };
            let s = function () {
                return eq._sendMessage(e, t, i);
            };
            return (null == i.scheduledTimestamp && et.recordMessageSendAttempt(e, a, i), ey.A.isReady(e))
                ? s()
                : n && "131" !== e
                  ? (eY.info(`Waiting for channel ${e} to be ready before sending.`),
                    new Promise((t, n) => {
                        ey.A.whenReady(e, () => {
                            (eY.info(`Channel ${e} is ready for sending now.`), s().then(t, n));
                        });
                    }))
                  : s();
        },
        getSendMessageOptionsForReply: (e) =>
            null == e
                ? {}
                : {
                      messageReference: {
                          guild_id: e.channel.getGuildId() ?? void 0,
                          channel_id: e.channel.id,
                          message_id: e.message.id,
                      },
                      allowedMentions: e.shouldMention ? void 0 : { parse: Object.values(D.uw8), replied_user: !1 },
                      mediaMention: e.mediaMention,
                  },
        getSendMessageOptionsForStickers(e) {
            let { isGif: t, stickers: n } = e;
            return null == n || 0 === n.length || t ? {} : { stickerIds: n };
        },
        getSendMessageOptionsForScheduledMessage(e) {
            let { scheduledTimestamp: t } = e;
            return null == t ? {} : { scheduledTimestamp: t };
        },
        getSendMessageOptions(e) {
            let t = eq.getSendMessageOptionsForReply(e.pendingReply),
                n = eq.getSendMessageOptionsForStickers({ ...e }),
                i = eq.getSendMessageOptionsForScheduledMessage({ ...e });
            return { ...t, ...n, ...i };
        },
        sendInvite(e, t, n, i, r) {
            let a = (0, F.A)(t);
            return (
                null != r &&
                    (a = `${r}
${a}`),
                eq._sendMessage(
                    e,
                    { content: a, tts: !1, validNonShortcutEmojis: [], invalidEmojis: [] },
                    { location: n, inviteAnalyticsMetadata: i },
                )
            );
        },
        sendActivityBookmark: (e, t, n, i) =>
            eq._sendMessage(
                e,
                { content: t, tts: !1, validNonShortcutEmojis: [], invalidEmojis: [] },
                { location: n, inviteAnalyticsMetadata: i },
            ),
        sendStickers(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
                i = arguments.length > 3 ? arguments[3] : void 0,
                r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
                a =
                    "string" == typeof n
                        ? { content: n, invalidEmojis: [], validNonShortcutEmojis: [], tts: r }
                        : { ...n, tts: n.tts ?? r };
            return eq._sendMessage(e, a, { ...i, stickerIds: t });
        },
        sendGreetMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                { messageReference: i, allowedMentions: r } = n;
            return l.Bo.post({
                url: D.Rsh.MESSAGES_GREET(e),
                body: { sticker_ids: [t], allowed_mentions: r, message_reference: i },
                oldFormErrors: !0,
                failImmediatelyWhenRateLimited: !0,
                rejectWithError: (0, l.fT)(),
                context: { location: eH.Hx.GREET },
            }).then(
                (n) => (
                    ei.donateSentMessage(n.body.content, e),
                    eq.receiveMessage(e, n.body),
                    d.h.dispatch({ type: "STICKER_TRACK_USAGE", stickerIds: [t] }),
                    n
                ),
                (t) => {
                    throw (
                        eW.log("Failed to send greeting"),
                        429 !== t.status && eq.sendClydeError(e, t.body.code),
                        d.h.dispatch({ type: "MESSAGE_SEND_FAILED", messageId: t.body.id, channelId: e }),
                        t
                    );
                },
            );
        },
        sendPollMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return eq._sendMessage(
                e,
                { content: "", tts: !1, validNonShortcutEmojis: [], invalidEmojis: [] },
                { ...n, poll: t, location: eH.Hx.POLL_CREATION },
            );
        },
        validateMessage(e, t, n) {
            let i, r;
            return (
                e.some((e) => e.animated) && !eG.Ay.canUseAnimatedEmojis(t)
                    ? ((i = ej.intl.string(ej.t.msFJy8)), (r = "INVALID_ANIMATED_EMOJI_BODY"))
                    : eL.A.canWithPartialContext(D.xBc.USE_EXTERNAL_EMOJIS, { channelId: n })
                      ? ((i = ej.intl.string(ej.t.FzugNl)), (r = "INVALID_EXTERNAL_EMOJI_BODY_UPGRADE"))
                      : ((i = ej.intl.string(ej.t["Q87rI/"])), (r = "INVALID_EXTERNAL_EMOJI_BODY")),
                { errorMessage: i, errorMessageName: r }
            );
        },
        async _sendMessage(e, t, n) {
            let i,
                l = e_(e);
            if (null != l)
                return (
                    eY.info("Converting channel to a private channel"),
                    l.then(
                        (e) => (eY.info("Finished converting channel to a private channel"), eq._sendMessage(e, t, n)),
                    )
                );
            let o = t.content,
                { invalidEmojis: c, validNonShortcutEmojis: u, tts: f = !1 } = t,
                {
                    activityAction: A,
                    location: h,
                    inviteAnalyticsMetadata: N,
                    stickerIds: O,
                    messageReference: R,
                    allowedMentions: y,
                    poll: L,
                    sharedCustomTheme: P,
                    contentInventoryEntry: x,
                    attachments: k,
                    attachmentsToUpload: F,
                    onAttachmentUploadError: B,
                    announcementSendOptions: V,
                    checkpointCardType: Y,
                    mediaMention: K,
                    scheduledTimestamp: $,
                } = n,
                X = n.flags ?? 0,
                [q, Q] = (0, eg.Ay)(o);
            q && ((o = Q), (X = (0, s.UI)(X, D.pr7.SUPPRESS_NOTIFICATIONS)));
            let J = z.A.getChannel(e),
                Z = eO.A.getGuild(J?.guild_id);
            (0, W.Zv)(Z, J, "_sendMessage") && (X = (0, s.UI)(X, D.pr7.IS_GUILD_OFFICIAL));
            let ee = !1,
                ec = n.messageReference?.type === D.SH7.FORWARD;
            if (
                "" === o &&
                null == A &&
                null == O &&
                null == L &&
                null == P &&
                null == x &&
                !ec &&
                (null == k || 0 === k.length) &&
                null == Y &&
                (null == t.components || 0 === t.components.length)
            )
                if (null == F || !(F.length > 0)) return Promise.resolve();
                else ee = !0;
            let eu = null != R ? D.lAJ.REPLY : D.lAJ.DEFAULT,
                eT = n.nonce ?? (0, ea.m)(),
                eS = (0, er.Ay)({
                    channelId: e,
                    content: o,
                    tts: f,
                    type: eu,
                    messageReference: R,
                    allowedMentions: y,
                    flags: 0 !== X ? X : void 0,
                    nonce: eT,
                    poll: (0, ed.G8)(L),
                    sharedCustomTheme: P,
                    mediaMention: K,
                });
            if (
                (!1 !== n.eagerDispatch &&
                    null == $ &&
                    ((0, el.iq)(e, eS.id),
                    null != O && (eS.sticker_items = O.map((e) => em.A.getStickerById(e)).filter((e) => null != e)),
                    eq.receiveMessage(e, eS, !0, n)),
                !eK && null != c && c.length > 0)
            ) {
                eK = !0;
                let t = eP.default.getCurrentUser(),
                    { errorMessage: n, errorMessageName: i } = eq.validateMessage(c, t, e);
                eq.sendBotMessage(e, n, i);
            }
            let eN = {
                type: null != V ? _.AZ.SEND_ANNOUNCEMENT : _.AZ.SEND,
                message: {
                    channelId: e,
                    content: o,
                    nonce: eT,
                    tts: f,
                    message_reference: R,
                    allowed_mentions: y,
                    flags: X,
                    analyticsLocation: h,
                },
            };
            if (
                (null != t.components && (eN.message.components = t.components),
                null != V &&
                    ((eN.message.create_thread = V.createThread),
                    (eN.message.title = V.threadName),
                    (eN.message.publish = V.publish ?? !1)),
                null != A)
            ) {
                let e,
                    { enabled: t } = eh.A.getConfig({
                        guildId: J?.guild_id ?? "",
                        location: "MessageActionCreators.sendMessage",
                    });
                if (!(t && A.type === D.xL.STREAM_REQUEST) && A?.activity == null)
                    return Promise.reject(Error("Activity is required unless it is a non-game stream request."));
                let n = A?.activity?.session_id;
                if (
                    null !=
                    (e =
                        A.type === D.xL.JOIN_REQUEST || (A.type === D.xL.STREAM_REQUEST && null != n) || null != n
                            ? n
                            : eC.default.getSessionId())
                ) {
                    let t = { type: A.type, session_id: e, target_user_id: A.targetUserId },
                        { activity: n } = A;
                    (n?.party != null && null != n.party.id && (t.party_id = n.party.id),
                        (eN.message.application_id = n?.application_id),
                        (eN.message.activity = t));
                }
            }
            if (
                (null != L && (eN.message.poll = L),
                null != P && (eN.message.shared_client_theme = P),
                null != O && (eN.message.sticker_ids = O),
                eo.A.isEnabled() && (eN.message.has_poggermode_enabled = !0),
                null != Y && (eN.message.checkpoint_card_type = Y),
                null != x && (eN.message.content_inventory_entry = x),
                null != K && (eN.message.media_mention = K),
                null != k && k.length > 0 && (eN.message.attachments = k),
                null != F && F.length > 0)
            )
                try {
                    let t = await (async function (e) {
                        let {
                                channelId: t,
                                message: n,
                                items: i,
                                pendingUploadId: r,
                                shouldUploadFailureSendNotification: a,
                            } = e,
                            s = new H.A();
                        null != r && ((s.id = r), (s._file.id = r));
                        let l = (0, j.rh)({ ...n, id: s._file.id });
                        (s.on("start", (e) => {
                            d.h.dispatch({ type: "UPLOAD_START", channelId: t, file: e, message: l, uploader: s });
                        }),
                            s.on("progress", (e) => {
                                d.h.dispatch({ type: "UPLOAD_PROGRESS", channelId: t, file: e });
                            }),
                            s.on("error", (e, n, i, r) => {
                                d.h.dispatch({
                                    type: "UPLOAD_FAIL",
                                    channelId: t,
                                    file: e,
                                    messageId: l.id,
                                    shouldSendNotification: a,
                                });
                            }),
                            s.on("complete", (e) => {
                                s._aborted &&
                                    d.h.dispatch({ type: "UPLOAD_COMPLETE", channelId: t, file: e, aborted: !0 });
                            }));
                        let o = await s.uploadFiles(i);
                        if (!s._aborted) return { attachments: o, uploader: s };
                    })({
                        channelId: e,
                        nonce: eT,
                        items: F,
                        pendingUploadId: n.pendingUploadId,
                        message: eS,
                        shouldUploadFailureSendNotification: !n.doNotNotifyOnError && void 0,
                    });
                    if (null == t) return;
                    let r = t.attachments;
                    if (((i = t.uploader), ee && (null == r || 0 === r.length))) return;
                    null != r && (eN.message.attachments = r.map((e, t) => (0, ek.OW)(e, t)));
                } catch (r) {
                    let { file: e, code: t, reason: n, responseBody: i } = r;
                    ((0, es.O)({ fileItems: e.items, failureCode: t, errorMessage: n?.msg }), B?.(e, t, n, i));
                    return;
                }
            if (null != $)
                try {
                    let t = await (0, eI.pr)({ channelId: e, scheduledTimestamp: $, messageSendData: eN.message });
                    return (
                        null != i &&
                            d.h.dispatch({ type: "UPLOAD_COMPLETE", channelId: e, file: i._file, aborted: !1 }),
                        (0, ep.c_)($),
                        t
                    );
                } catch (t) {
                    throw (
                        null != i &&
                            d.h.dispatch({
                                type: "UPLOAD_FAIL",
                                channelId: e,
                                file: i._file,
                                messageId: eT,
                                noSendFailed: !0,
                            }),
                        !0 !== n.doNotNotifyOnError && (0, ep.vh)(t),
                        t
                    );
                }
            return new Promise((t, s) => {
                let l = Date.now(),
                    c = _.Ay.length,
                    f = Math.floor(1e4 * Math.random());
                (eY.info(`Queueing message to be sent LogId:${f}`),
                    _.Ay.enqueue(
                        eN,
                        (f) => {
                            let A = Date.now() - l;
                            if (f.ok) {
                                var y, P, k, B, V, H, j;
                                let s;
                                ((null == h ||
                                    h === eH.Hx.CHAT_INPUT ||
                                    h === eH.Hx.GIF_REPLY ||
                                    h === eH.Hx.STICKER_REPLY ||
                                    h === eH.Hx.OVERLAY) &&
                                    (function (e) {
                                        let t,
                                            {
                                                attachments: n,
                                                validNonShortcutEmojis: i,
                                                hasGifMetadata: r,
                                                hasClipUpload: s,
                                                hasStickers: l,
                                            } = e;
                                        if (s) t = a.w.CLIP_SHARED;
                                        else if (r) t = a.w.GIF_MESSAGE_SENT;
                                        else if (l) t = a.w.STICKER_MESSAGE_SENT;
                                        else if (n.length > 0) t = a.w.MESSAGE_ATTACHMENT_SENT;
                                        else {
                                            if (!(i.length > 0)) return;
                                            t = a.w.EMOJI_MESSAGE_SENT;
                                        }
                                        (0, en.hs)(t);
                                    })({
                                        attachments: f.body.attachments ?? [],
                                        validNonShortcutEmojis: u,
                                        hasGifMetadata: null != n.gifMetadata,
                                        hasClipUpload:
                                            F?.some((e) => {
                                                let { clip: t } = e;
                                                return null != t;
                                            }) ?? !1,
                                        hasStickers: (O?.length ?? 0) > 0,
                                    }),
                                    ei.donateSentMessage(o, e),
                                    eq.receiveMessage(e, f.body, !0, {
                                        sendAnalytics: { duration: A, queueSize: c },
                                        poll: L,
                                    }));
                                let l = ex.default.cast(e),
                                    _ = w.A.getRequest(l);
                                if (null != _) {
                                    let { guildId: t, userId: n, applicationStatus: i } = _;
                                    (0, U.cK)({
                                        guildId: t,
                                        channelId: e,
                                        messageId: f.body.id,
                                        joinRequestStatus: i,
                                        joinRequestUserId: n,
                                    });
                                }
                                (et.recordMessageSendApiResponse(eT),
                                    d.h.dispatch({
                                        type: "SLOWMODE_RESET_COOLDOWN",
                                        slowmodeType: ev.R.SendMessage,
                                        channelId: e,
                                    }),
                                    d.h.dispatch({ type: "EMOJI_TRACK_USAGE", emojiUsed: u }),
                                    d.h.dispatch({ type: "STICKER_TRACK_USAGE", stickerIds: O }),
                                    d.h.dispatch({
                                        type: "LOCAL_MESSAGE_CREATE",
                                        message: { channel_id: e, author: eP.default.getCurrentUser() },
                                    }),
                                    (function (e) {
                                        let {
                                                content: t,
                                                channelId: n,
                                                messageId: i,
                                                location: a,
                                                inviteAnalyticsMetadata: s,
                                                overrideProperties: l = {},
                                            } = e,
                                            o = eC.default.getId();
                                        (0, S.Ay)(t).forEach((e) => {
                                            let { type: t, code: d, url: c } = e;
                                            if ((0, g.Yf)(t)) {
                                                let e = (0, g.kK)(t, d, c);
                                                if (null == e) return;
                                                let { applicationId: n } = e;
                                                switch (e.type) {
                                                    case T.I.APP_DIRECTORY_PROFILE:
                                                        (v(n), (0, I.KL)(d, eB.J.APP_DISCOVERY, o));
                                                        break;
                                                    case T.I.APP_DIRECTORY_STOREFRONT:
                                                        v(n, "storefront");
                                                        break;
                                                    case T.I.APP_DIRECTORY_STOREFRONT_SKU:
                                                        v(n, "storefront_sku");
                                                        break;
                                                    case T.I.ACTIVITY_BOOKMARK: {
                                                        let { params: t } = e;
                                                        (0, I.KL)(n, eB.J.ACTIVITY, t.referrerId ?? o, t.customId);
                                                        break;
                                                    }
                                                    case T.I.APP_OAUTH2_LINK:
                                                        ((0, I.KL)(n, eB.J.OAUTH, o),
                                                            E.Ay.trackWithMetadata(
                                                                D.HAw.APP_OAUTH2_LINK_EMBED_URL_SENT,
                                                                { application_id: n },
                                                            ));
                                                }
                                            } else
                                                switch (t) {
                                                    case T.I.INVITE:
                                                        ez({
                                                            inviteKey: d,
                                                            channelId: n,
                                                            messageId: i,
                                                            location: a,
                                                            inviteAnalyticsMetadata: s,
                                                            overrideProperties: l,
                                                        });
                                                        break;
                                                    case T.I.TEMPLATE: {
                                                        let e = G.A.getGuildTemplate(d);
                                                        if (null == e || e.state === eV.QB.RESOLVING) return;
                                                        E.Ay.trackWithMetadata(D.HAw.GUILD_TEMPLATE_LINK_SENT, {
                                                            guild_template_code: d,
                                                            guild_template_name: e.name,
                                                            guild_template_description: e.description,
                                                            guild_template_guild_id: e.sourceGuildId,
                                                        });
                                                        break;
                                                    }
                                                    case T.I.BUILD_OVERRIDE:
                                                    case T.I.EXPERIMENT:
                                                    case T.I.MANUAL_BUILD_OVERRIDE:
                                                    case T.I.EVENT:
                                                    case T.I.CHANNEL_LINK:
                                                        break;
                                                    case T.I.EMBEDDED_ACTIVITY_INVITE:
                                                        (0, I.KL)(d, eB.J.ACTIVITY_INVITE, o);
                                                        break;
                                                    case T.I.GUILD_PRODUCT:
                                                    case T.I.SERVER_SHOP:
                                                    case T.I.SOCIAL_LAYER_STOREFRONT:
                                                    case T.I.SOCIAL_LAYER_STOREFRONT_APP:
                                                        break;
                                                    case T.I.QUESTS_EMBED: {
                                                        let e = (0, ef.L4)(r.u.QUESTS_EMBED),
                                                            t = (0, ef.Gp)(r.u.QUESTS_EMBED, d);
                                                        (0, eE.av)({
                                                            questId: d,
                                                            event: D.HAw.QUEST_LINK_SHARED,
                                                            properties: {
                                                                metadata_sealed: null != e ? e : null,
                                                                traffic_metadata_sealed: t ?? null,
                                                            },
                                                            trackGuildAndChannelMetadata: !0,
                                                            sourceQuestContent: r.u.QUESTS_EMBED,
                                                        });
                                                        break;
                                                    }
                                                    case T.I.GAME_PROFILE:
                                                        b.default.track(D.HAw.GAME_PROFILE_LINK_EMBED_SENT, {
                                                            game_id: d,
                                                        });
                                                        break;
                                                    case T.I.USER_PROFILE:
                                                        E.Ay.trackWithMetadata(D.HAw.USER_PROFILE_LINK_EMBED_SENT, {
                                                            linked_user_id: d,
                                                            channel_id: n,
                                                            message_id: i,
                                                            location: a,
                                                            is_own_profile: d === o,
                                                        });
                                                        break;
                                                    case T.I.COLLECTIBLES_SHOP:
                                                    case T.I.GAME_SERVER_SHARE:
                                                    case T.I.GAME_ORGANIZATION_INVITE:
                                                    case T.I.CONJURE_PROJECT:
                                                    case T.I.USER_WISHLIST:
                                                        break;
                                                    default:
                                                        throw Error(`Unknown coded link type: ${t}`);
                                                }
                                        });
                                    })({
                                        content: o,
                                        channelId: e,
                                        messageId: f.body.id,
                                        location: h ?? "chat_input",
                                        inviteAnalyticsMetadata: N,
                                    }),
                                    (y = o),
                                    (P = f.body.id),
                                    (k = h ?? "chat_input"),
                                    (B = !!n.isGiftLinkSentOnBehalfOfUser),
                                    (0, eU.e7)(y).forEach((t) => {
                                        let n = z.A.getChannel(e);
                                        null != n &&
                                            E.Ay.trackWithMetadata(D.HAw.GIFT_CODE_SENT, {
                                                location: k,
                                                gift_code: t,
                                                guild_id: n.getGuildId(),
                                                channel_id: n.id,
                                                channel_type: n.type,
                                                message_id: P,
                                                automatic_send: B,
                                            });
                                    }),
                                    null != n.gifMetadata &&
                                        ((V = n.gifMetadata),
                                        (H = f.body.id),
                                        (j = h ?? "chat_input"),
                                        null != (s = z.A.getChannel(e)) &&
                                            b.default.track(D.HAw.MESSAGE_SENT_WITH_GIF, {
                                                location: j,
                                                message_id: H,
                                                gif_provider: V.gif_provider,
                                                load_id: V.load_id,
                                                source_object: V.source_object,
                                                gif_url: V.gif_url,
                                                gif_id: V.gif_id,
                                                ...(0, E.H$)(s.getGuildId()),
                                                ...(0, E.dI)(s),
                                            })),
                                    (function (e) {
                                        let {
                                            channelId: t,
                                            messageId: n,
                                            attachments: i,
                                            attachmentsToUpload: r,
                                            messageReference: a,
                                        } = e;
                                        r.some((e) => {
                                            let { clip: t } = e;
                                            return t?.clipMethod === "manual";
                                        }) && (0, m.K)("manual_sent", n);
                                        let s = r.flatMap((e) => {
                                            let { clip: t } = e;
                                            return null != t ? [t.id] : [];
                                        });
                                        if (
                                            (s.length > 0 && d.h.dispatch({ type: "CLIPS_POSTED", clipIds: s }),
                                            i.length !== r.length)
                                        )
                                            return;
                                        let l = z.A.getChannel(t);
                                        if (null == l) return;
                                        let o = eA.A.getMessageByReference(a);
                                        r.forEach((e, r) => {
                                            let { clip: a } = e;
                                            if (null == a) return;
                                            let s =
                                                o.state === eA.a.LOADED &&
                                                o.message.attachments.some((e) => e.clip_remote_id === a.remoteClipId);
                                            b.default.track(D.HAw.CLIP_SHARED, {
                                                ...p.Zy(a),
                                                ...p.lc(),
                                                channel_id: t,
                                                guild_id: l.getGuildId(),
                                                channel_type: l.type,
                                                application_id: a.applicationId,
                                                clip_uuid: a.id,
                                                remote_clip_id: a.remoteClipId,
                                                message_id: n,
                                                attachment_id: i[r].id,
                                                is_distributed_clip_reply: s,
                                            });
                                        });
                                    })({
                                        channelId: e,
                                        messageId: f.body.id,
                                        attachments: f.body.attachments ?? [],
                                        attachmentsToUpload: F ?? [],
                                        messageReference: R,
                                    }),
                                    null != i &&
                                        d.h.dispatch({
                                            type: "UPLOAD_COMPLETE",
                                            channelId: e,
                                            file: i._file,
                                            aborted: !1,
                                        }),
                                    t(f));
                            } else {
                                let t;
                                eW.log("Failed to send message", {
                                    hasErr: f.hasErr,
                                    status: f.hasErr ? void 0 : f.status,
                                    code: f.hasErr ? void 0 : f.body?.code,
                                    error: f.hasErr ? f.err : void 0,
                                });
                                let r = !1;
                                if (f.hasErr) "ABORTED" === f.err.code && (r = !0);
                                else if (f.status >= 400 && f.status < 500 && f.body)
                                    if (f.body.code === D.t02.SLOWMODE_RATE_LIMITED) {
                                        let t = f.body.retry_after;
                                        null != t &&
                                            t > 0 &&
                                            d.h.dispatch({
                                                type: "SLOWMODE_SET_COOLDOWN",
                                                channelId: e,
                                                slowmodeType: ev.R.SendMessage,
                                                cooldownMs: t * eM.A.Millis.SECOND,
                                            });
                                    } else
                                        M.yf.has(f.body.code)
                                            ? d.h.dispatch({
                                                  type: "MESSAGE_SEND_FAILED_AUTOMOD",
                                                  messageData: eN,
                                                  errorResponseBody: { code: f.body.code, message: f.body.message },
                                              })
                                            : f.body.code === D.t02.POGGERMODE_TEMPORARILY_DISABLED
                                              ? d.h.dispatch({ type: "POGGERMODE_TEMPORARILY_DISABLED" })
                                              : f.body.code === D.t02.EXPLICIT_CONTENT
                                                ? (t = eH.ty.EXPLICIT_CONTENT)
                                                : null != L || ec || null != x || eq.sendClydeError(e, f.body.code);
                                (r
                                    ? null != ey.A.getMessage(e, eT) && eq.deleteMessage(e, eT, !0)
                                    : (null != i &&
                                          d.h.dispatch({
                                              type: "UPLOAD_FAIL",
                                              channelId: e,
                                              file: i._file,
                                              messageId: eT,
                                              reason: t,
                                              noSendFailed: !0,
                                          }),
                                      f.hasErr ||
                                          t !== eH.ty.EXPLICIT_CONTENT ||
                                          eq.sendExplicitMediaClydeError(
                                              e,
                                              f.body?.attachments,
                                              C.SW.EXPLICIT_MEDIA_MESSAGE_SEND_BLOCKED,
                                          ),
                                      d.h.dispatch({
                                          type: "MESSAGE_SEND_FAILED",
                                          messageId: eT,
                                          channelId: e,
                                          shouldNotify: !n.doNotNotifyOnError,
                                          reason: t,
                                      }),
                                      (0, es.O)({
                                          failureCode: f.hasErr ? void 0 : f.status,
                                          errorMessage: f.hasErr ? f.err.message : void 0,
                                      }),
                                      _.Ay.cancelPendingSendRequests(e).forEach((e) => {
                                          (eW.log("Cancelling pending message", e.nonce),
                                              d.h.dispatch({
                                                  type: "MESSAGE_SEND_FAILED",
                                                  messageId: e.nonce,
                                                  channelId: e.channelId,
                                              }));
                                      })),
                                    s(f));
                            }
                        },
                        f,
                    ));
            });
        },
        startEditMessage(e, t, n, i) {
            d.h.dispatch({ type: "MESSAGE_START_EDIT", channelId: e, messageId: t, content: n, source: i });
        },
        startEditMessageRecord(e, t, n) {
            if ((0, s.Lt)(t.flags, D.pr7.IS_COMPONENTS_V2)) {
                let i = t.components.filter((e) => e.type === c.I5.TEXT_DISPLAY);
                if (i.length > 0) {
                    let r = i.map((e) => e.content).join("\n");
                    d.h.dispatch({ type: "MESSAGE_START_EDIT", channelId: e, messageId: t.id, content: r, source: n });
                    return;
                }
            }
            d.h.dispatch({ type: "MESSAGE_START_EDIT", channelId: e, messageId: t.id, content: t.content, source: n });
        },
        updateEditMessage(e, t, n) {
            d.h.dispatch({ type: "MESSAGE_UPDATE_EDIT", channelId: e, textValue: t, richValue: n });
        },
        endEditMessage(e, t) {
            d.h.dispatch({ type: "MESSAGE_END_EDIT", channelId: e, response: t });
        },
        async editMessage(e, t, n) {
            let i,
                { content: r, components: s } = n;
            await eT.A.unarchiveThreadIfNecessary(e);
            let l = (function (e, t) {
                    let n = ey.A.getMessage(e, t);
                    if (null == n || n.type !== D.lAJ.REPLY) return;
                    let i = eA.A.getMessageByReference(n.messageReference);
                    if (i.state === eA.a.LOADED && !n.mentions.includes(i.message.author.id))
                        return { parse: Object.values(D.uw8), replied_user: !1 };
                })(e, t),
                c = null != (i = ey.A.getMessage(e, t)) && i.hasFlag(D.pr7.CROSSPOSTED),
                u = ey.A.getMessage(e, t),
                E = !1;
            null != u &&
                (E =
                    u.hasFlag(D.pr7.IS_COMPONENTS_V2) && null != s
                        ? (0, B.kC)(u.components) !== (0, B.kC)(s)
                        : u.content !== r);
            let f = { channelId: e, messageId: t, content: r, isCrossposted: c, allowed_mentions: l, components: s };
            _.Ay.enqueue({ type: _.AZ.EDIT, message: f }, (n) => {
                let i = !n.hasErr && M.yf.has(n.body.code);
                if (i) {
                    let e = { type: _.AZ.EDIT, message: f };
                    d.h.dispatch({
                        type: "MESSAGE_EDIT_FAILED_AUTOMOD",
                        messageData: e,
                        errorResponseBody: { code: n.body.code, message: n.body.message },
                    });
                }
                (i
                    ? o.O.announce(ej.intl.string(ej.t.Hym4ix))
                    : n.hasErr || !n.ok
                      ? o.O.announce(ej.intl.string(ej.t.Atp7FP))
                      : (o.O.announce(ej.intl.string(ej.t["0x1HBD"])), E && (0, en.hs)(a.w.MESSAGE_EDITED)),
                    eq.endEditMessage(e, n.hasErr ? void 0 : n),
                    eq.focusMessage({ channelId: e, messageId: t }));
            });
        },
        async suppressEmbeds(e, t) {
            await eT.A.unarchiveThreadIfNecessary(e);
            let n = ey.A.getMessage(e, t);
            null != n &&
                l.Bo.patch({
                    url: D.Rsh.MESSAGE(e, t),
                    body: { flags: (0, s.lA)(n.flags, D.pr7.SUPPRESS_EMBEDS, !0) },
                    oldFormErrors: !0,
                    rejectWithError: (0, l.fT)(),
                });
        },
        async patchMessageGuildOfficial(e, t, n) {
            await eT.A.unarchiveThreadIfNecessary(e);
            let i = ey.A.getMessage(e, t);
            null != i &&
                l.Bo.patch({
                    url: D.Rsh.MESSAGE(e, t),
                    body: { flags: (0, s.lA)(i.flags, D.pr7.IS_GUILD_OFFICIAL, n) },
                    oldFormErrors: !0,
                    rejectWithError: (0, l.fT)(),
                });
        },
        patchMessageAttachments: async (e, t, n) => (
            await eT.A.unarchiveThreadIfNecessary(e),
            l.Bo.patch({
                url: D.Rsh.MESSAGE(e, t),
                body: { attachments: n },
                oldFormErrors: !0,
                rejectWithError: (0, l.fT)(),
            })
        ),
        async deleteMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            function i() {
                d.h.dispatch({ type: "MESSAGE_DELETE", id: t, channelId: e, local: n }).then(() => {
                    o.O.announce(ej.intl.string(ej.t.RYMs7s));
                });
            }
            n
                ? i()
                : (await eT.A.unarchiveThreadIfNecessary(e),
                  l.Bo.del({ url: D.Rsh.MESSAGE(e, t), oldFormErrors: !0, rejectWithError: (0, l.fT)() }).then(() => {
                      i();
                  }));
        },
        dismissAutomatedMessage(e) {
            (null != e.loggingName &&
                E.Ay.trackWithMetadata(D.HAw.AUTOMATED_MESSAGE_DISMISSED, {
                    message_name: e.loggingName,
                    message_author: e.author.username,
                }),
                (0, ec.np)(e.channel_id, e.id),
                this.deleteMessage(e.channel_id, e.id, !0));
        },
        revealMessage(e, t) {
            d.h.dispatch({ type: "MESSAGE_REVEAL", channelId: e, messageId: t });
        },
        async crosspostMessage(e, t) {
            try {
                return await l.Bo.post({
                    url: D.Rsh.MESSAGE_CROSSPOST(e, t),
                    oldFormErrors: !0,
                    failImmediatelyWhenRateLimited: !0,
                    rejectWithError: (0, l.fT)(),
                });
            } catch (t) {
                let e;
                ((e =
                    429 === t.status
                        ? ej.intl.formatToPlainString(ej.t["77cuqz"], {
                              retryAfter: Math.floor(t.body.retry_after / 60),
                          })
                        : ej.intl.string(ej.t.z2gyNF)),
                    eF.A.show({
                        title: ej.intl.string(ej.t.Vd1hs6),
                        body: e,
                        confirmText: ej.intl.string(ej.t.BddRzS),
                    }));
            }
        },
        trackInvite: ez,
    },
    eQ = eq;
