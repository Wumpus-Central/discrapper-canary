(n.d(t, { A: () => eq }), n(801541), n(938796));
var i = n(889137),
    r = n(696292),
    a = n(665260),
    s = n(620632),
    l = n(765178),
    o = n(73153),
    d = n(155718),
    c = n(755364),
    u = n(870801),
    _ = n(149468),
    E = n(723176),
    f = n(154049),
    A = n(152685),
    h = n(354287);
n(695870);
var I = n(53677),
    p = n(409617),
    m = n(76349),
    g = n(167189),
    T = n(780788),
    S = n(626584),
    N = n(390248),
    C = n(448388),
    O = n(607399),
    R = n(309010),
    y = n(967198),
    L = n(129230),
    b = n(652215);
function D(e, t) {
    L.default.track(b.HAw.APP_DIRECTORY_PROFILE_EMBED_SENT, {
        application_id: e,
        device_platform: O.Fr ? "mobile_web" : "desktop_web",
        guild_id: y.A.getGuildId(),
        channel_id: R.Ay.getChannelId(),
        section: t,
    });
}
var v = n(834757),
    P = n(753738),
    M = n(51271),
    U = n(844944),
    w = n(122906),
    G = n(21599),
    x = n(346542),
    k = n(279208),
    F = n(917878),
    B = n(425059),
    V = n(432005),
    H = n(521427),
    j = n(855986),
    W = n(69114),
    Y = n(322683),
    K = n(734057),
    $ = n(498642),
    z = n(544180);
let X = new S.A("MessageRoundtripTrackerStore");
function q(e) {
    return null != e.apiResponseTimestamp && null != e.gatewaySeenTimestamp;
}
function Q(e) {
    let t = K.A.getBasicChannel(e.channelId);
    if (null == t)
        return void X.warn(`Ignoring a messageData for channel ${e.channelId} because we can't find that channel.`);
    if (Math.random() > 0.1) return;
    let n = null == e.apiResponseTimestamp ? null : e.apiResponseTimestamp - e.initialSendTimestamp,
        i = null == e.gatewaySeenTimestamp ? null : e.gatewaySeenTimestamp - e.initialSendTimestamp,
        r = (0, Y.O)();
    L.default.track(b.HAw.SEND_MESSAGE_ROUNDTRIP, {
        ...(0, W.A)(),
        api_latency_ms: n,
        gateway_latency_ms: i,
        channel_id: t.id,
        channel_type: t.type,
        guild_id: t.guild_id,
        guild_size: $.A.getMemberCount(t.guild_id),
        mobile_network_type: z.A.getType(),
        num_attachments: e.attachmentCount,
        ...(null != r && { mobile_signal_strength_level: r }),
    });
}
class J extends j.Ay.Store {
    initialize() {
        this.waitFor(K.A, $.A, z.A);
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
                null != e && (Q(e), this.pendingMessages.delete(t));
            }, 3e4));
    }
    recordMessageSendApiResponse(e) {
        let t = this.pendingMessages.get(e);
        if (null != t) {
            let n = { ...t, apiResponseTimestamp: Date.now() };
            q(n) ? (Q(n), this.pendingMessages.delete(e)) : this.pendingMessages.set(e, n);
        }
    }
    recordGatewayResponse(e) {
        let t = this.pendingMessages.get(e);
        if (null != t) {
            let n = { ...t, gatewaySeenTimestamp: Date.now() };
            q(n) ? (Q(n), this.pendingMessages.delete(e)) : this.pendingMessages.set(e, n);
        }
    }
}
let Z = new J(o.h, {
    MESSAGE_CREATE: function (e) {
        let { optimistic: t, message: n } = e,
            i = n.nonce;
        t || null == i || Z.recordGatewayResponse(i);
    },
});
var ee = n(517846),
    et = n(669700);
let en = { init() {}, donateSentMessage(e, t) {}, deleteAllInteractions() {} };
var ei = n(963852),
    er = n(195880),
    ea = n(488004),
    es = n(591563),
    el = n(3137),
    eo = n(969632),
    ed = n(45787),
    ec = n(308528);
function eu(e) {
    if ("131" !== e) return null;
    let t = K.A.getChannel(e);
    return null == t ? null : ec.A.ensurePrivateChannel(t.recipients);
}
var e_ = n(561844),
    eE = n(710969);
n(853145);
var ef = n(9842),
    eA = n(208284),
    eh = n(151282),
    eI = n(859403),
    ep = n(898578),
    em = n(677413),
    eg = n(7909),
    eT = n(935564),
    eS = n(616356),
    eN = n(46653);
n(580745);
var eC = n(71393),
    eO = n(299091),
    eR = n(596344),
    ey = n(576705),
    eL = n(290863),
    eb = n(217366),
    eD = n(101392),
    ev = n(287809),
    eP = n(927813),
    eM = n(45938),
    eU = n(975571),
    ew = n(927578),
    eG = n(661191),
    ex = n(292348),
    ek = n(157559),
    eF = n(768349),
    eB = n(401755),
    eV = n(381941),
    eH = n(146587);
let ej = new S.A("MessageActionCreators"),
    eW = new S.A("MessageQueue"),
    eY = !1;
class eK {
    completed = !1;
    markComplete() {
        this.completed = !0;
    }
}
function e$(e) {
    let {
            inviteKey: t,
            channelId: n,
            messageId: i,
            location: r,
            inviteAnalyticsMetadata: a,
            overrideProperties: s = {},
        } = e,
        l = eN.default.getId(),
        o = eO.A.getInvite(t),
        d = (0, G.y$)(t),
        c = null != o && (0, x.oK)(o),
        u = o?.target_application?.id;
    null != u && c && (0, h.KL)(u, eF.J.ACTIVITY_INVITE, l);
    let E = K.A.getChannel(n);
    if (null != E) {
        let e = null;
        E.isMultiUserDM() ? (e = b.G2g.GDM_INVITE) : E.isPrivate() || (e = b.G2g.SERVER_INVITE);
        let t = {};
        if (null != o && o.state === b.elq.RESOLVED && null != o.channel) {
            let n = o.channel;
            ((t.invite_channel_id = n.id),
                (t.invite_guild_id = o.guild?.id),
                (t.invite_channel_type = n.type),
                null != o.inviter && (t.invite_inviter_id = o.inviter.id),
                null != o.target_application && (t.application_id = o.target_application.id));
            let i = eS.A.getLastActiveStream();
            if (null != i && i.channelId === n.id) {
                ((e = b.G2g.STREAM), (t.destination_user_id = i.ownerId));
                let n = (0, v.Ee)(i, eL.A);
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
                guild_id: E.getGuildId(),
                channel_id: E.id,
                message_id: i,
                send_type: b.gfq.DIRECT_MESSAGE,
                invite_guild_scheduled_event_id: d.guildScheduledEventId,
                invite_instance_id: (0, G._U)(d.baseCode, i) ?? null,
                ...s,
            }),
            _.Ay.trackWithMetadata(b.HAw.INVITE_SENT, t));
    } else {
        let e = {};
        null != o &&
            o.state === b.elq.RESOLVED &&
            null != o.inviter &&
            ((e.invite_inviter_id = o.inviter.id),
            null != o.target_application && (e.application_id = o.target_application.id),
            (e = {
                ...e,
                location: r,
                invite_type: b.G2g.FRIEND_INVITE,
                invite_code: d.baseCode,
                message_id: i,
                send_type: b.gfq.DIRECT_MESSAGE,
                invite_guild_scheduled_event_id: d.guildScheduledEventId,
                invite_instance_id: (0, G._U)(d.baseCode, i) ?? null,
                ...s,
            }),
            _.Ay.trackWithMetadata(b.HAw.INVITE_SENT, e));
    }
}
let ez = {
        [b.t02.SLOWMODE_RATE_LIMITED]: {
            messageName: "SLOWMODE_RATE_LIMITED",
            messageGetter: (e) => eH.intl.formatToPlainString(eH.t.IWntYg, { seconds: e.rateLimitPerUser }),
        },
        [b.t02.INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS]: {
            messageName: "INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS",
            messageGetter: (e) => {
                let t = eU.A.getArticleURL(b.MVz.DM_COULD_NOT_BE_DELIVERED),
                    n = e.rawRecipients ?? [];
                return e.isDM() && 1 === n.length && n.some((e) => e.bot)
                    ? eH.intl.formatToPlainString(eH.t.SkGL7l, { helpUrl: t })
                    : eH.intl.formatToPlainString(eH.t.llTkqr, { helpUrl: t });
            },
        },
        [b.t02.INVALID_MESSAGE_SEND_USER]: {
            messageName: "INVALID_MESSAGE_SEND_USER",
            messageGetter: () =>
                eH.intl.formatToPlainString(eH.t.SkGL7l, {
                    helpUrl: eU.A.getArticleURL(b.MVz.DM_COULD_NOT_BE_DELIVERED),
                }),
        },
        [b.t02.TOO_MANY_THREADS]: {
            messageName: "TOO_MANY_THREADS",
            messageGetter: (e) =>
                e.isForumLikeChannel() || e.isForumPost()
                    ? eH.intl.string(eH.t["/jUd2+"])
                    : eH.intl.string(eH.t["5EMPA7"]),
        },
        [b.t02.TOO_MANY_ANNOUNCEMENT_THREADS]: {
            messageName: "TOO_MANY_ANNOUNCEMENT_THREADS",
            messageGetter: () => eH.intl.string(eH.t["aY+lLC"]),
        },
        [b.t02.HARMFUL_LINK_MESSAGE_BLOCKED]: {
            messageName: "HARMFUL_LINK_MESSAGE_BLOCKED",
            messageGetter: () => eH.intl.formatToPlainString(eH.t.zSG3Qy, { helpUrl: b.X7G.HARMFUL_LINKS }),
        },
        [b.t02.HARMFUL_URL_BLOCKED]: {
            messageName: "HARMFUL_URL_BLOCKED",
            messageGetter: () => eH.intl.string(eH.t.WxX2Fd),
        },
        [b.t02.EMAIL_VERIFICATION_REQUIRED]: {
            messageName: "BOT_REQUIRES_EMAIL_VERIFICATION",
            messageGetter: () => eH.intl.string(eH.t.k1Cjqr),
        },
        [b.t02.GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED]: {
            messageName: "GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED",
            messageGetter: () => eH.intl.string(eH.t.Z5SUuv),
        },
        [b.t02.RATE_LIMIT_DM_OPEN]: {
            messageName: "BOT_DM_RATE_LIMITED",
            messageGetter: () => eH.intl.string(eH.t.E8nbNb),
        },
        [b.t02.SEND_MESSAGE_TEMPORARILY_DISABLED]: {
            messageName: "BOT_DM_SEND_MESSAGE_TEMPORARILY_DISABLED",
            messageGetter: () => eH.intl.string(eH.t.aRUbah),
        },
        [b.t02.INVALID_MESSAGE_SEND_GAME_FRIEND_DM]: {
            messageName: "BOT_DM_SEND_MESSAGE_INVALID_FOR_GAME_FRIEND",
            messageGetter: () => eH.intl.string(eH.t["/meGhR"]),
        },
        [b.t02.INVALID_MESSAGE_SEND_PROVISIONAL_ACCOUNT_OFFLINE]: {
            messageName: "BOT_DM_SEND_MESSAGE_INVALID_OFFLINE_PROVISIONAL_ACCOUNT",
            messageGetter: () => eH.intl.string(eH.t.Oc1Zjw),
        },
        [b.t02.TOTAL_ATTACHMENT_SIZE_TOO_LARGE]: {
            messageName: "TOTAL_ATTACHMENT_SIZE_TOO_LARGE",
            messageGetter: () => eH.intl.formatToPlainString(eH.t.DYFPg2, { maxSizeMb: ex.YK }),
        },
        [b.t02.CLOUD_UPLOAD_NOT_FOUND]: {
            messageName: "CLOUD_UPLOAD_NOT_FOUND",
            messageGetter: () => eH.intl.string(eH.t.bQldfH),
        },
        [b.t02.INVALID_PERMISSIONS]: {
            messageName: "INVALID_PERMISSIONS",
            messageGetter: () => eH.intl.string(eH.t.zl4Weq),
        },
    },
    eX = {
        receiveMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
            o.h.dispatch({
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
                _.Ay.trackWithMetadata(b.HAw.AUTOMATED_MESSAGE_RECEIVED, { message_author: "Clyde", message_name: n }),
                eX.receiveMessage(e, (0, ei.pO)({ messageId: i, channelId: e, content: t, loggingName: n })));
        },
        sendNitroSystemMessage(e, t, n) {
            let i = (0, ei.Ay)({
                channelId: e,
                nonce: n,
                type: b.lAJ.NITRO_NOTIFICATION,
                content: t,
                flags: b.pr7.EPHEMERAL,
                author: { id: "1", username: "Nitro Notification", discriminator: "0000", avatar: "nitro", bot: !0 },
            });
            eX.receiveMessage(e, { ...i, state: b.cmJ.SENT, channel_id: e }, !0);
        },
        sendGiftingPromptSystemMessage(e, t) {
            let n = (0, ei.Ay)({
                channelId: e,
                type: b.lAJ.GIFTING_PROMPT,
                content: "",
                flags: b.pr7.EPHEMERAL,
                author: {
                    id: "1",
                    username: "Gifting Prompt",
                    discriminator: "0000",
                    avatar: "gifting_prompt",
                    bot: !0,
                },
                giftingPrompt: t,
            });
            eX.receiveMessage(e, { ...n, state: b.cmJ.SENT }, !0);
        },
        sendClydeError(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                n = K.A.getChannel(e);
            if (null == n) return;
            let i = ez[t];
            null == i
                ? eX.sendBotMessage(
                      e,
                      eH.intl.formatToPlainString(eH.t.SkGL7l, {
                          helpUrl: eU.A.getArticleURL(b.MVz.DM_COULD_NOT_BE_DELIVERED),
                      }),
                      `SEND_FAILED (${t})`,
                  )
                : eX.sendBotMessage(e, i.messageGetter(n), i.messageName);
        },
        sendExplicitMediaClydeError(e, t, n) {
            let r = K.A.getChannel(e);
            if (null == r) return;
            let { message: a, messageName: s } = (0, i.YW)({ isDM: r.isDM(), isGDM: r.isGroupDM() })
                    .with({ isDM: !0 }, () => ({
                        message: eH.intl.string(eH.t["mktny/"]),
                        messageName: "BOT_DM_EXPLICIT_CONTENT",
                    }))
                    .with({ isDM: !1, isGDM: !0 }, () => ({
                        message: eH.intl.string(eH.t["mktny/"]),
                        messageName: "BOT_GDM_EXPLICIT_CONTENT",
                    }))
                    .otherwise(() => ({
                        message: eH.intl.string(eH.t.i4AbAS),
                        messageName: "BOT_GUILD_EXPLICIT_CONTENT",
                    })),
                l = (0, er.m)();
            (eX.sendBotMessage(e, a, s, l),
                (0, N.hv)({
                    action: N.rY.EXPLICIT_MEDIA_FALSE_POSITIVE_CLYDE_MESSAGE_SENT,
                    messageId: l,
                    channelId: e,
                    context: n,
                }),
                null != t &&
                    t.length > 0 &&
                    o.h.dispatch({
                        type: "MESSAGE_EXPLICIT_CONTENT_FP_CREATE",
                        messageId: l,
                        channelId: e,
                        attachments: t,
                    }));
        },
        truncateMessages(e, t, n) {
            o.h.dispatch({ type: "TRUNCATE_MESSAGES", channelId: e, truncateBottom: t, truncateTop: n });
        },
        clearChannel(e) {
            o.h.dispatch({ type: "CLEAR_MESSAGES", channelId: e });
        },
        jumpToPresent(e, t) {
            eX.trackJump(e, null, "Present");
            let n = { present: !0 };
            eR.A.hasPresent(e)
                ? o.h.dispatch({ type: "LOAD_MESSAGES_SUCCESS_CACHED", jump: n, channelId: e, limit: t })
                : eX.fetchMessages({ channelId: e, limit: t, jump: n });
        },
        trackJump(e, t, n, i) {
            _.Ay.trackWithMetadata(b.HAw.JUMP, { context: n, channel_id: e, message_id: t, ...i });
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
                "string" == typeof a && eX.trackJump(t, n, a, s),
                eX.fetchMessages({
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
            eX.fetchMessages({ channelId: t, limit: 30, focus: { messageId: n } });
        },
        async fetchMessage(e) {
            let { channelId: t, messageId: n } = e,
                i = await s.Bo.get({
                    url: b.Rsh.MESSAGES(t),
                    query: { limit: 1, around: n },
                    retries: 2,
                    oldFormErrors: !0,
                    rejectWithError: (0, s.fT)(),
                });
            if (i.body.length > 0) return (0, V.rh)(i.body[0]);
        },
        fetchMessages(e) {
            let t,
                {
                    channelId: n,
                    before: i,
                    after: r,
                    limit: a,
                    jump: l,
                    focus: d,
                    isPreload: u,
                    skipLocalFetch: _,
                    truncate: E,
                    forICYMI: f,
                    avoidInitialScroll: A,
                    feature: h,
                    fetchKey: I,
                    nitroPrefetchKey: p,
                } = e,
                m = K.A.getChannel(n),
                g = C.A.isConnectedOrOverlay(),
                T = Date.now();
            if (null != m && m.type === b.rbe.GUILD_STORE) return !1;
            if (
                "131" === n ||
                (ej.log(`Fetching messages for ${n} between ${r} and ${i}. jump=${JSON.stringify(l)}`),
                eX._tryFetchMessagesCached({
                    channelId: n,
                    before: i,
                    after: r,
                    limit: a,
                    jump: l,
                    focus: d,
                    truncate: E,
                }))
            )
                return;
            (eT.A.fetchMessages.recordStart(), F.A.recordChannelFetchStart(n, I ?? T, i, r, a));
            let S = l ?? void 0;
            null == S && null != d && (S = { ...d });
            let N = c.A.getOrCreate(n).loadStart(S);
            (c.A.commit(N), o.h.dispatch({ type: "LOAD_MESSAGES" }));
            let O = S?.messageId;
            null != p && (O = void 0);
            let R = new eK();
            return (
                _ || this.fetchLocalMessages(n, I ?? T, i, r, a, R),
                null != p && (t = { prefetchKey: p }),
                s.Bo.get({
                    url: b.Rsh.MESSAGES(n),
                    query: { before: i, after: r, limit: a, around: O, preload: u, feature: h },
                    headers: t,
                    retries: 2,
                    oldFormErrors: !0,
                    rejectWithError: (0, s.fT)(),
                }).then(
                    (e) => (
                        eT.A.fetchMessages.recordEnd(),
                        eT.A.dispatchMessages.measure(() => {
                            let t = e.body,
                                s = null != i,
                                d = null != r,
                                c = null == i && null == r,
                                u = null != O || (t.length === a && (s || c)),
                                _ = null != O || (d && t.length === a);
                            if (null != O) {
                                let e = Math.floor(a / 2),
                                    i = e + (a % 2),
                                    r = [
                                        O,
                                        ...t.map((e) => {
                                            let { id: t } = e;
                                            return t;
                                        }),
                                    ]
                                        .filter((e, t, n) => n.indexOf(e) === t)
                                        .sort(eG.default.compare)
                                        .indexOf(O);
                                if ((r < i - 1 && (u = !1), t.length - r < e && (_ = !1), _ && t.length > 0)) {
                                    let e = eb.Ay.lastMessageId(n);
                                    t[0].id === e && (_ = !1);
                                }
                            }
                            (ej.log(`Fetched ${t.length} messages for ${n} isBefore:${s} isAfter:${d}`),
                                R.markComplete(),
                                o.h.dispatch({
                                    type: "LOAD_MESSAGES_SUCCESS",
                                    channelId: n,
                                    messages: t,
                                    isBefore: s,
                                    isAfter: d,
                                    before: i,
                                    after: r,
                                    hasMoreBefore: u,
                                    hasMoreAfter: _,
                                    limit: a,
                                    jump: l,
                                    forICYMI: f,
                                    isStale: !g || C.A.lastTimeConnectedChanged() >= T,
                                    truncate: E,
                                    avoidInitialScroll: A,
                                    requestStartTime: T,
                                }),
                                F.A.recordChannelFetchedNetwork(n, I ?? T, i, r, a, t));
                        }),
                        !0
                    ),
                    () => (
                        ej.log(`Failed to fetch messages for ${n}`),
                        o.h.dispatch({ type: "LOAD_MESSAGES_FAILURE", channelId: n, jump: l }),
                        !1
                    ),
                )
            );
        },
        async fetchLocalMessages(e, t, n, i, r, a) {
            let s = K.A.getBasicChannel(e),
                l = c.A.getOrCreate(e),
                d = E.A.database();
            if (null == d || null == s || null != n || null != i) return void eT.A.addLocalMessages(e, -1);
            if (l.ready && !l.cached) return void eT.A.addLocalMessages(e, -2);
            let u = await (0, f.kk)(() => A.Ay.load(d, e, r));
            if (null == u) return void eT.A.addLocalMessages(e, -3);
            if (
                (ej.log(
                    `fetched ${u.messages.length} messages from local database (channel_id: ${e}, remote_fetch_completed: ${a.completed})`,
                ),
                eT.A.addLocalMessages(e, u.messages.length),
                !a.completed && u.messages.length > 0)
            ) {
                let a = u.messages.length >= r && u.connectionId === C.A.lastTimeConnectedChanged();
                (F.A.recordChannelFetchedLocal(e, t, n, i, r, u.messages),
                    o.h.dispatch({
                        type: "LOCAL_MESSAGES_LOADED",
                        guildId: s.guild_id,
                        channelId: e,
                        users: u.users,
                        members: u.members,
                        messages: u.messages,
                        stale: !a,
                    }));
            }
        },
        async fetchNewLocalMessages(e, t) {
            let n = K.A.getBasicChannel(e),
                i = E.A.database();
            if (null == i || null == n) return;
            let r = c.A.getOrCreate(e);
            if (r.hasMoreAfter) return;
            let a = await (0, f.kk)(() => A.Ay.load(i, e, t));
            if (null == a) return;
            r = c.A.getOrCreate(e);
            let s = r.last()?.id,
                l = null == s ? a.messages : a.messages.filter((e) => eG.default.compare(e.id, s) > 0);
            (ej.log(`Fetched ${a.messages.length} messages from the cache after foregrounding. ${l.length} are new`),
                0 !== l.length &&
                    o.h.dispatch({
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
                d = eR.A.getMessages(t);
            if (d.cached || !d.ready) return !1;
            if (a?.messageId != null || s?.messageId != null) {
                if (a?.messageId != null && d.has(a.messageId, !1))
                    return (
                        o.h.dispatch({
                            type: "LOAD_MESSAGES_SUCCESS_CACHED",
                            channelId: t,
                            jump: a,
                            limit: r,
                            truncate: l,
                        }),
                        !0
                    );
                if (s?.messageId != null)
                    if (d.has(s.messageId, !1))
                        return (
                            o.h.dispatch({
                                type: "LOAD_MESSAGES_SUCCESS_CACHED",
                                channelId: t,
                                focus: s,
                                limit: r,
                                truncate: l,
                            }),
                            !0
                        );
                    else a = { ...s };
                let e = a?.messageId != null ? eG.default.extractTimestamp(a?.messageId) : 0,
                    n = d.first(),
                    i = d.last();
                if (
                    (!d.hasMoreBefore && null != n && eG.default.extractTimestamp(n.id) >= e) ||
                    (!d.hasMoreAfter && null != i && eG.default.extractTimestamp(i.id) <= e) ||
                    (null != n &&
                        null != i &&
                        eG.default.extractTimestamp(n.id) < e &&
                        eG.default.extractTimestamp(i.id) > e)
                )
                    return (
                        o.h.dispatch({ type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId: t, jump: a, limit: 30 }), !0
                    );
            } else if (null != n && d.hasBeforeCached(n))
                return (
                    o.h.dispatch({
                        type: "LOAD_MESSAGES_SUCCESS_CACHED",
                        channelId: t,
                        before: n,
                        limit: r,
                        truncate: l,
                    }),
                    !0
                );
            else if (null != i && d.hasAfterCached(i))
                return (
                    o.h.dispatch({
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
            let r = await eu(e);
            if (null != r) return eX.sendMessage(r, t, n, i);
            let a = i.nonce ?? (0, er.m)();
            i = { ...i, nonce: a };
            let s = function () {
                return eX._sendMessage(e, t, i);
            };
            return (null == i.scheduledTimestamp && Z.recordMessageSendAttempt(e, a, i), eR.A.isReady(e))
                ? s()
                : n && "131" !== e
                  ? (eW.info(`Waiting for channel ${e} to be ready before sending.`),
                    new Promise((t, n) => {
                        eR.A.whenReady(e, () => {
                            (eW.info(`Channel ${e} is ready for sending now.`), s().then(t, n));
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
                      allowedMentions: e.shouldMention ? void 0 : { parse: Object.values(b.uw8), replied_user: !1 },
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
            let t = eX.getSendMessageOptionsForReply(e.pendingReply),
                n = eX.getSendMessageOptionsForStickers({ ...e }),
                i = eX.getSendMessageOptionsForScheduledMessage({ ...e });
            return { ...t, ...n, ...i };
        },
        sendInvite(e, t, n, i, r) {
            let a = (0, k.A)(t);
            return (
                null != r &&
                    (a = `${r}
${a}`),
                eX._sendMessage(
                    e,
                    { content: a, tts: !1, validNonShortcutEmojis: [], invalidEmojis: [] },
                    { location: n, inviteAnalyticsMetadata: i },
                )
            );
        },
        sendActivityBookmark: (e, t, n, i) =>
            eX._sendMessage(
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
            return eX._sendMessage(e, a, { ...i, stickerIds: t });
        },
        sendGreetMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                { messageReference: i, allowedMentions: r } = n;
            return s.Bo.post({
                url: b.Rsh.MESSAGES_GREET(e),
                body: { sticker_ids: [t], allowed_mentions: r, message_reference: i },
                oldFormErrors: !0,
                failImmediatelyWhenRateLimited: !0,
                rejectWithError: (0, s.fT)(),
                context: { location: eV.Hx.GREET },
            }).then(
                (n) => (
                    en.donateSentMessage(n.body.content, e),
                    eX.receiveMessage(e, n.body),
                    o.h.dispatch({ type: "STICKER_TRACK_USAGE", stickerIds: [t] }),
                    n
                ),
                (t) => {
                    throw (
                        ej.log("Failed to send greeting"),
                        429 !== t.status && eX.sendClydeError(e, t.body.code),
                        o.h.dispatch({ type: "MESSAGE_SEND_FAILED", messageId: t.body.id, channelId: e }),
                        t
                    );
                },
            );
        },
        sendPollMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return eX._sendMessage(
                e,
                { content: "", tts: !1, validNonShortcutEmojis: [], invalidEmojis: [] },
                { ...n, poll: t, location: eV.Hx.POLL_CREATION },
            );
        },
        validateMessage(e, t, n) {
            let i, r;
            return (
                e.some((e) => e.animated) && !ew.Ay.canUseAnimatedEmojis(t)
                    ? ((i = eH.intl.string(eH.t.msFJy8)), (r = "INVALID_ANIMATED_EMOJI_BODY"))
                    : ey.A.canWithPartialContext(b.xBc.USE_EXTERNAL_EMOJIS, { channelId: n })
                      ? ((i = eH.intl.string(eH.t.FzugNl)), (r = "INVALID_EXTERNAL_EMOJI_BODY_UPGRADE"))
                      : ((i = eH.intl.string(eH.t["Q87rI/"])), (r = "INVALID_EXTERNAL_EMOJI_BODY")),
                { errorMessage: i, errorMessageName: r }
            );
        },
        async _sendMessage(e, t, n) {
            let i,
                s = eu(e);
            if (null != s)
                return (
                    eW.info("Converting channel to a private channel"),
                    s.then(
                        (e) => (eW.info("Finished converting channel to a private channel"), eX._sendMessage(e, t, n)),
                    )
                );
            let l = t.content,
                { invalidEmojis: d, validNonShortcutEmojis: c, tts: E = !1 } = t,
                {
                    activityAction: f,
                    location: A,
                    inviteAnalyticsMetadata: S,
                    stickerIds: C,
                    messageReference: O,
                    allowedMentions: R,
                    poll: y,
                    sharedCustomTheme: v,
                    contentInventoryEntry: G,
                    attachments: x,
                    attachmentsToUpload: k,
                    onAttachmentUploadError: F,
                    announcementSendOptions: j,
                    checkpointCardType: W,
                    mediaMention: Y,
                    scheduledTimestamp: $,
                } = n,
                z = n.flags ?? 0,
                [X, q] = (0, em.Ay)(l);
            X && ((l = q), (z = (0, a.UI)(z, b.pr7.SUPPRESS_NOTIFICATIONS)));
            let Q = K.A.getChannel(e),
                J = eC.A.getGuild(Q?.guild_id);
            (0, H.Zv)(J, Q, "_sendMessage") && (z = (0, a.UI)(z, b.pr7.IS_GUILD_OFFICIAL));
            let ed = !1,
                ec = n.messageReference?.type === b.SH7.FORWARD;
            if (
                "" === l &&
                null == f &&
                null == C &&
                null == y &&
                null == v &&
                null == G &&
                !ec &&
                (null == x || 0 === x.length) &&
                null == W &&
                (null == t.components || 0 === t.components.length)
            )
                if (null == k || !(k.length > 0)) return Promise.resolve();
                else ed = !0;
            let eg = null != O ? b.lAJ.REPLY : b.lAJ.DEFAULT,
                eT = n.nonce ?? (0, er.m)(),
                eS = (0, ei.Ay)({
                    channelId: e,
                    content: l,
                    tts: E,
                    type: eg,
                    messageReference: O,
                    allowedMentions: R,
                    flags: 0 !== z ? z : void 0,
                    nonce: eT,
                    poll: (0, eo.G8)(y),
                    sharedCustomTheme: v,
                    mediaMention: Y,
                });
            if (
                (!1 !== n.eagerDispatch &&
                    null == $ &&
                    ((0, es.iq)(e, eS.id),
                    null != C && (eS.sticker_items = C.map((e) => ep.A.getStickerById(e)).filter((e) => null != e)),
                    eX.receiveMessage(e, eS, !0, n)),
                !eY && null != d && d.length > 0)
            ) {
                eY = !0;
                let t = ev.default.getCurrentUser(),
                    { errorMessage: n, errorMessageName: i } = eX.validateMessage(d, t, e);
                eX.sendBotMessage(e, n, i);
            }
            let eO = {
                type: null != j ? u.AZ.SEND_ANNOUNCEMENT : u.AZ.SEND,
                message: {
                    channelId: e,
                    content: l,
                    nonce: eT,
                    tts: E,
                    message_reference: O,
                    allowed_mentions: R,
                    flags: z,
                    analyticsLocation: A,
                },
            };
            if (
                (null != t.components && (eO.message.components = t.components),
                null != j &&
                    ((eO.message.create_thread = j.createThread),
                    (eO.message.title = j.threadName),
                    (eO.message.publish = j.publish ?? !1)),
                null != f)
            ) {
                let e,
                    { enabled: t } = eA.A.getConfig({
                        guildId: Q?.guild_id ?? "",
                        location: "MessageActionCreators.sendMessage",
                    });
                if (!(t && f.type === b.xL.STREAM_REQUEST) && f?.activity == null)
                    return Promise.reject(Error("Activity is required unless it is a non-game stream request."));
                let n = f?.activity?.session_id;
                if (
                    null !=
                    (e =
                        f.type === b.xL.JOIN_REQUEST || (f.type === b.xL.STREAM_REQUEST && null != n) || null != n
                            ? n
                            : eN.default.getSessionId())
                ) {
                    let t = { type: f.type, session_id: e, target_user_id: f.targetUserId },
                        { activity: n } = f;
                    (n?.party != null && null != n.party.id && (t.party_id = n.party.id),
                        (eO.message.application_id = n?.application_id),
                        (eO.message.activity = t));
                }
            }
            if (
                (null != y && (eO.message.poll = y),
                null != v && (eO.message.shared_client_theme = v),
                null != C && (eO.message.sticker_ids = C),
                el.A.isEnabled() && (eO.message.has_poggermode_enabled = !0),
                null != W && (eO.message.checkpoint_card_type = W),
                null != G && (eO.message.content_inventory_entry = G),
                null != Y && (eO.message.media_mention = Y),
                null != x && x.length > 0 && (eO.message.attachments = x),
                null != k && k.length > 0)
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
                            s = new B.A();
                        null != r && ((s.id = r), (s._file.id = r));
                        let l = (0, V.rh)({ ...n, id: s._file.id });
                        (s.on("start", (e) => {
                            o.h.dispatch({ type: "UPLOAD_START", channelId: t, file: e, message: l, uploader: s });
                        }),
                            s.on("progress", (e) => {
                                o.h.dispatch({ type: "UPLOAD_PROGRESS", channelId: t, file: e });
                            }),
                            s.on("error", (e, n, i, r) => {
                                o.h.dispatch({
                                    type: "UPLOAD_FAIL",
                                    channelId: t,
                                    file: e,
                                    messageId: l.id,
                                    shouldSendNotification: a,
                                });
                            }),
                            s.on("complete", (e) => {
                                s._aborted &&
                                    o.h.dispatch({ type: "UPLOAD_COMPLETE", channelId: t, file: e, aborted: !0 });
                            }));
                        let d = await s.uploadFiles(i);
                        if (!s._aborted) return { attachments: d, uploader: s };
                    })({
                        channelId: e,
                        nonce: eT,
                        items: k,
                        pendingUploadId: n.pendingUploadId,
                        message: eS,
                        shouldUploadFailureSendNotification: !n.doNotNotifyOnError && void 0,
                    });
                    if (null == t) return;
                    let r = t.attachments;
                    if (((i = t.uploader), ed && (null == r || 0 === r.length))) return;
                    null != r && (eO.message.attachments = r.map((e, t) => (0, ex.OW)(e, t)));
                } catch (r) {
                    let { file: e, code: t, reason: n, responseBody: i } = r;
                    ((0, ea.O)({ fileItems: e.items, failureCode: t, errorMessage: n?.msg }), F?.(e, t, n, i));
                    return;
                }
            if (null != $)
                try {
                    let t = await (0, eh.pr)({ channelId: e, scheduledTimestamp: $, messageSendData: eO.message });
                    return (
                        null != i &&
                            o.h.dispatch({ type: "UPLOAD_COMPLETE", channelId: e, file: i._file, aborted: !1 }),
                        (0, eI.c_)($),
                        t
                    );
                } catch (t) {
                    throw (
                        null != i &&
                            o.h.dispatch({
                                type: "UPLOAD_FAIL",
                                channelId: e,
                                file: i._file,
                                messageId: eT,
                                noSendFailed: !0,
                            }),
                        !0 !== n.doNotNotifyOnError && (0, eI.vh)(t),
                        t
                    );
                }
            return new Promise((t, a) => {
                let s = Date.now(),
                    d = u.Ay.length,
                    E = Math.floor(1e4 * Math.random());
                (eW.info(`Queueing message to be sent LogId:${E}`),
                    u.Ay.enqueue(
                        eO,
                        (E) => {
                            let f = Date.now() - s;
                            if (E.ok) {
                                var R, v, x, F, B, V, H;
                                let a;
                                ((null == A ||
                                    A === eV.Hx.CHAT_INPUT ||
                                    A === eV.Hx.GIF_REPLY ||
                                    A === eV.Hx.STICKER_REPLY ||
                                    A === eV.Hx.OVERLAY) &&
                                    (function (e) {
                                        let t,
                                            {
                                                attachments: n,
                                                validNonShortcutEmojis: i,
                                                hasGifMetadata: r,
                                                hasClipUpload: a,
                                                hasStickers: s,
                                            } = e;
                                        if (a) t = ee.w.CLIP_SHARED;
                                        else if (r) t = ee.w.GIF_MESSAGE_SENT;
                                        else if (s) t = ee.w.STICKER_MESSAGE_SENT;
                                        else if (n.length > 0) t = ee.w.MESSAGE_ATTACHMENT_SENT;
                                        else {
                                            if (!(i.length > 0)) return;
                                            t = ee.w.EMOJI_MESSAGE_SENT;
                                        }
                                        (0, et.hs)(t);
                                    })({
                                        attachments: E.body.attachments ?? [],
                                        validNonShortcutEmojis: c,
                                        hasGifMetadata: null != n.gifMetadata,
                                        hasClipUpload:
                                            k?.some((e) => {
                                                let { clip: t } = e;
                                                return null != t;
                                            }) ?? !1,
                                        hasStickers: (C?.length ?? 0) > 0,
                                    }),
                                    en.donateSentMessage(l, e),
                                    eX.receiveMessage(e, E.body, !0, {
                                        sendAnalytics: { duration: f, queueSize: d },
                                        poll: y,
                                    }));
                                let s = eG.default.cast(e),
                                    u = U.A.getRequest(s);
                                if (null != u) {
                                    let { guildId: t, userId: n, applicationStatus: i } = u;
                                    (0, M.cK)({
                                        guildId: t,
                                        channelId: e,
                                        messageId: E.body.id,
                                        joinRequestStatus: i,
                                        joinRequestUserId: n,
                                    });
                                }
                                (Z.recordMessageSendApiResponse(eT),
                                    o.h.dispatch({
                                        type: "SLOWMODE_RESET_COOLDOWN",
                                        slowmodeType: eD.R.SendMessage,
                                        channelId: e,
                                    }),
                                    o.h.dispatch({ type: "EMOJI_TRACK_USAGE", emojiUsed: c }),
                                    o.h.dispatch({ type: "STICKER_TRACK_USAGE", stickerIds: C }),
                                    o.h.dispatch({
                                        type: "LOCAL_MESSAGE_CREATE",
                                        message: { channel_id: e, author: ev.default.getCurrentUser() },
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
                                            o = eN.default.getId();
                                        (0, T.Ay)(t).forEach((e) => {
                                            let { type: t, code: d, url: c } = e;
                                            if ((0, m.Yf)(t)) {
                                                let e = (0, m.kK)(t, d, c);
                                                if (null == e) return;
                                                let { applicationId: n } = e;
                                                switch (e.type) {
                                                    case g.I.APP_DIRECTORY_PROFILE:
                                                        (D(n), (0, h.KL)(d, eF.J.APP_DISCOVERY, o));
                                                        break;
                                                    case g.I.APP_DIRECTORY_STOREFRONT:
                                                        D(n, "storefront");
                                                        break;
                                                    case g.I.APP_DIRECTORY_STOREFRONT_SKU:
                                                        D(n, "storefront_sku");
                                                        break;
                                                    case g.I.ACTIVITY_BOOKMARK: {
                                                        let { params: t } = e;
                                                        (0, h.KL)(n, eF.J.ACTIVITY, t.referrerId ?? o, t.customId);
                                                        break;
                                                    }
                                                    case g.I.APP_OAUTH2_LINK:
                                                        ((0, h.KL)(n, eF.J.OAUTH, o),
                                                            _.Ay.trackWithMetadata(
                                                                b.HAw.APP_OAUTH2_LINK_EMBED_URL_SENT,
                                                                { application_id: n },
                                                            ));
                                                }
                                            } else
                                                switch (t) {
                                                    case g.I.INVITE:
                                                        e$({
                                                            inviteKey: d,
                                                            channelId: n,
                                                            messageId: i,
                                                            location: a,
                                                            inviteAnalyticsMetadata: s,
                                                            overrideProperties: l,
                                                        });
                                                        break;
                                                    case g.I.TEMPLATE: {
                                                        let e = w.A.getGuildTemplate(d);
                                                        if (null == e || e.state === eB.QB.RESOLVING) return;
                                                        _.Ay.trackWithMetadata(b.HAw.GUILD_TEMPLATE_LINK_SENT, {
                                                            guild_template_code: d,
                                                            guild_template_name: e.name,
                                                            guild_template_description: e.description,
                                                            guild_template_guild_id: e.sourceGuildId,
                                                        });
                                                        break;
                                                    }
                                                    case g.I.BUILD_OVERRIDE:
                                                    case g.I.EXPERIMENT:
                                                    case g.I.MANUAL_BUILD_OVERRIDE:
                                                    case g.I.EVENT:
                                                    case g.I.CHANNEL_LINK:
                                                        break;
                                                    case g.I.EMBEDDED_ACTIVITY_INVITE:
                                                        (0, h.KL)(d, eF.J.ACTIVITY_INVITE, o);
                                                        break;
                                                    case g.I.GUILD_PRODUCT:
                                                    case g.I.SERVER_SHOP:
                                                    case g.I.SOCIAL_LAYER_STOREFRONT:
                                                    case g.I.SOCIAL_LAYER_STOREFRONT_APP:
                                                        break;
                                                    case g.I.QUESTS_EMBED: {
                                                        let e = (0, eE.L4)(r.u.QUESTS_EMBED),
                                                            t = (0, eE.Gp)(r.u.QUESTS_EMBED, d);
                                                        (0, e_.av)({
                                                            questId: d,
                                                            event: b.HAw.QUEST_LINK_SHARED,
                                                            properties: {
                                                                metadata_sealed: null != e ? e : null,
                                                                traffic_metadata_sealed: t ?? null,
                                                            },
                                                            trackGuildAndChannelMetadata: !0,
                                                            sourceQuestContent: r.u.QUESTS_EMBED,
                                                        });
                                                        break;
                                                    }
                                                    case g.I.GAME_PROFILE:
                                                        L.default.track(b.HAw.GAME_PROFILE_LINK_EMBED_SENT, {
                                                            game_id: d,
                                                        });
                                                        break;
                                                    case g.I.USER_PROFILE:
                                                        _.Ay.trackWithMetadata(b.HAw.USER_PROFILE_LINK_EMBED_SENT, {
                                                            linked_user_id: d,
                                                            channel_id: n,
                                                            message_id: i,
                                                            location: a,
                                                            is_own_profile: d === o,
                                                        });
                                                        break;
                                                    case g.I.COLLECTIBLES_SHOP:
                                                    case g.I.GAME_SERVER_SHARE:
                                                    case g.I.GAME_ORGANIZATION_INVITE:
                                                    case g.I.CONJURE_PROJECT:
                                                    case g.I.USER_WISHLIST:
                                                        break;
                                                    default:
                                                        throw Error(`Unknown coded link type: ${t}`);
                                                }
                                        });
                                    })({
                                        content: l,
                                        channelId: e,
                                        messageId: E.body.id,
                                        location: A ?? "chat_input",
                                        inviteAnalyticsMetadata: S,
                                    }),
                                    (R = l),
                                    (v = E.body.id),
                                    (x = A ?? "chat_input"),
                                    (F = !!n.isGiftLinkSentOnBehalfOfUser),
                                    (0, eM.e7)(R).forEach((t) => {
                                        let n = K.A.getChannel(e);
                                        null != n &&
                                            _.Ay.trackWithMetadata(b.HAw.GIFT_CODE_SENT, {
                                                location: x,
                                                gift_code: t,
                                                guild_id: n.getGuildId(),
                                                channel_id: n.id,
                                                channel_type: n.type,
                                                message_id: v,
                                                automatic_send: F,
                                            });
                                    }),
                                    null != n.gifMetadata &&
                                        ((B = n.gifMetadata),
                                        (V = E.body.id),
                                        (H = A ?? "chat_input"),
                                        null != (a = K.A.getChannel(e)) &&
                                            L.default.track(b.HAw.MESSAGE_SENT_WITH_GIF, {
                                                location: H,
                                                message_id: V,
                                                gif_provider: B.gif_provider,
                                                load_id: B.load_id,
                                                source_object: B.source_object,
                                                gif_url: B.gif_url,
                                                gif_id: B.gif_id,
                                                ...(0, _.H$)(a.getGuildId()),
                                                ...(0, _.dI)(a),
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
                                        }) && (0, p.K)("manual_sent", n);
                                        let s = r.flatMap((e) => {
                                            let { clip: t } = e;
                                            return null != t ? [t.id] : [];
                                        });
                                        if (
                                            (s.length > 0 && o.h.dispatch({ type: "CLIPS_POSTED", clipIds: s }),
                                            i.length !== r.length)
                                        )
                                            return;
                                        let l = K.A.getChannel(t);
                                        if (null == l) return;
                                        let d = ef.A.getMessageByReference(a);
                                        r.forEach((e, r) => {
                                            let { clip: a } = e;
                                            if (null == a) return;
                                            let s =
                                                d.state === ef.a.LOADED &&
                                                d.message.attachments.some((e) => e.clip_remote_id === a.remoteClipId);
                                            L.default.track(b.HAw.CLIP_SHARED, {
                                                ...I.Zy(a),
                                                ...I.lc(),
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
                                        messageId: E.body.id,
                                        attachments: E.body.attachments ?? [],
                                        attachmentsToUpload: k ?? [],
                                        messageReference: O,
                                    }),
                                    null != i &&
                                        o.h.dispatch({
                                            type: "UPLOAD_COMPLETE",
                                            channelId: e,
                                            file: i._file,
                                            aborted: !1,
                                        }),
                                    t(E));
                            } else {
                                let t;
                                ej.log("Failed to send message", {
                                    hasErr: E.hasErr,
                                    status: E.hasErr ? void 0 : E.status,
                                    code: E.hasErr ? void 0 : E.body?.code,
                                    error: E.hasErr ? E.err : void 0,
                                });
                                let r = !1;
                                if (E.hasErr) "ABORTED" === E.err.code && (r = !0);
                                else if (E.status >= 400 && E.status < 500 && E.body)
                                    if (E.body.code === b.t02.SLOWMODE_RATE_LIMITED) {
                                        let t = E.body.retry_after;
                                        null != t &&
                                            t > 0 &&
                                            o.h.dispatch({
                                                type: "SLOWMODE_SET_COOLDOWN",
                                                channelId: e,
                                                slowmodeType: eD.R.SendMessage,
                                                cooldownMs: t * eP.A.Millis.SECOND,
                                            });
                                    } else
                                        P.yf.has(E.body.code)
                                            ? o.h.dispatch({
                                                  type: "MESSAGE_SEND_FAILED_AUTOMOD",
                                                  messageData: eO,
                                                  errorResponseBody: { code: E.body.code, message: E.body.message },
                                              })
                                            : E.body.code === b.t02.POGGERMODE_TEMPORARILY_DISABLED
                                              ? o.h.dispatch({ type: "POGGERMODE_TEMPORARILY_DISABLED" })
                                              : E.body.code === b.t02.EXPLICIT_CONTENT
                                                ? (t = eV.ty.EXPLICIT_CONTENT)
                                                : null != y || ec || null != G || eX.sendClydeError(e, E.body.code);
                                (r
                                    ? null != eR.A.getMessage(e, eT) && eX.deleteMessage(e, eT, !0)
                                    : (null != i &&
                                          o.h.dispatch({
                                              type: "UPLOAD_FAIL",
                                              channelId: e,
                                              file: i._file,
                                              messageId: eT,
                                              reason: t,
                                              noSendFailed: !0,
                                          }),
                                      E.hasErr ||
                                          t !== eV.ty.EXPLICIT_CONTENT ||
                                          eX.sendExplicitMediaClydeError(
                                              e,
                                              E.body?.attachments,
                                              N.SW.EXPLICIT_MEDIA_MESSAGE_SEND_BLOCKED,
                                          ),
                                      o.h.dispatch({
                                          type: "MESSAGE_SEND_FAILED",
                                          messageId: eT,
                                          channelId: e,
                                          shouldNotify: !n.doNotNotifyOnError,
                                          reason: t,
                                      }),
                                      (0, ea.O)({
                                          failureCode: E.hasErr ? void 0 : E.status,
                                          errorMessage: E.hasErr ? E.err.message : void 0,
                                      }),
                                      u.Ay.cancelPendingSendRequests(e).forEach((e) => {
                                          (ej.log("Cancelling pending message", e.nonce),
                                              o.h.dispatch({
                                                  type: "MESSAGE_SEND_FAILED",
                                                  messageId: e.nonce,
                                                  channelId: e.channelId,
                                              }));
                                      })),
                                    a(E));
                            }
                        },
                        E,
                    ));
            });
        },
        startEditMessage(e, t, n, i) {
            o.h.dispatch({ type: "MESSAGE_START_EDIT", channelId: e, messageId: t, content: n, source: i });
        },
        startEditMessageRecord(e, t, n) {
            if ((0, a.Lt)(t.flags, b.pr7.IS_COMPONENTS_V2)) {
                let i = t.components.filter((e) => e.type === d.I5.TEXT_DISPLAY);
                if (i.length > 0) {
                    let r = i.map((e) => e.content).join("\n");
                    o.h.dispatch({ type: "MESSAGE_START_EDIT", channelId: e, messageId: t.id, content: r, source: n });
                    return;
                }
            }
            o.h.dispatch({ type: "MESSAGE_START_EDIT", channelId: e, messageId: t.id, content: t.content, source: n });
        },
        updateEditMessage(e, t, n) {
            o.h.dispatch({ type: "MESSAGE_UPDATE_EDIT", channelId: e, textValue: t, richValue: n });
        },
        endEditMessage(e, t) {
            o.h.dispatch({ type: "MESSAGE_END_EDIT", channelId: e, response: t });
        },
        async editMessage(e, t, n) {
            let i,
                { content: r, components: a } = n;
            await eg.A.unarchiveThreadIfNecessary(e);
            let s = (function (e, t) {
                    let n = eR.A.getMessage(e, t);
                    if (null == n || n.type !== b.lAJ.REPLY) return;
                    let i = ef.A.getMessageByReference(n.messageReference);
                    if (i.state === ef.a.LOADED && !n.mentions.includes(i.message.author.id))
                        return { parse: Object.values(b.uw8), replied_user: !1 };
                })(e, t),
                d = null != (i = eR.A.getMessage(e, t)) && i.hasFlag(b.pr7.CROSSPOSTED),
                c = { channelId: e, messageId: t, content: r, isCrossposted: d, allowed_mentions: s, components: a };
            u.Ay.enqueue({ type: u.AZ.EDIT, message: c }, (n) => {
                let i = !n.hasErr && P.yf.has(n.body.code);
                if (i) {
                    let e = { type: u.AZ.EDIT, message: c };
                    o.h.dispatch({
                        type: "MESSAGE_EDIT_FAILED_AUTOMOD",
                        messageData: e,
                        errorResponseBody: { code: n.body.code, message: n.body.message },
                    });
                }
                (n.hasErr
                    ? l.O.announce(eH.intl.string(eH.t.Atp7FP))
                    : i
                      ? l.O.announce(eH.intl.string(eH.t.Hym4ix))
                      : l.O.announce(eH.intl.string(eH.t["0x1HBD"])),
                    eX.endEditMessage(e, n.hasErr ? void 0 : n),
                    eX.focusMessage({ channelId: e, messageId: t }));
            });
        },
        async suppressEmbeds(e, t) {
            await eg.A.unarchiveThreadIfNecessary(e);
            let n = eR.A.getMessage(e, t);
            null != n &&
                s.Bo.patch({
                    url: b.Rsh.MESSAGE(e, t),
                    body: { flags: (0, a.lA)(n.flags, b.pr7.SUPPRESS_EMBEDS, !0) },
                    oldFormErrors: !0,
                    rejectWithError: (0, s.fT)(),
                });
        },
        async patchMessageGuildOfficial(e, t, n) {
            await eg.A.unarchiveThreadIfNecessary(e);
            let i = eR.A.getMessage(e, t);
            null != i &&
                s.Bo.patch({
                    url: b.Rsh.MESSAGE(e, t),
                    body: { flags: (0, a.lA)(i.flags, b.pr7.IS_GUILD_OFFICIAL, n) },
                    oldFormErrors: !0,
                    rejectWithError: (0, s.fT)(),
                });
        },
        patchMessageAttachments: async (e, t, n) => (
            await eg.A.unarchiveThreadIfNecessary(e),
            s.Bo.patch({
                url: b.Rsh.MESSAGE(e, t),
                body: { attachments: n },
                oldFormErrors: !0,
                rejectWithError: (0, s.fT)(),
            })
        ),
        async deleteMessage(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            function i() {
                o.h.dispatch({ type: "MESSAGE_DELETE", id: t, channelId: e, local: n }).then(() => {
                    l.O.announce(eH.intl.string(eH.t.RYMs7s));
                });
            }
            n
                ? i()
                : (await eg.A.unarchiveThreadIfNecessary(e),
                  s.Bo.del({ url: b.Rsh.MESSAGE(e, t), oldFormErrors: !0, rejectWithError: (0, s.fT)() }).then(() => {
                      i();
                  }));
        },
        dismissAutomatedMessage(e) {
            (null != e.loggingName &&
                _.Ay.trackWithMetadata(b.HAw.AUTOMATED_MESSAGE_DISMISSED, {
                    message_name: e.loggingName,
                    message_author: e.author.username,
                }),
                (0, ed.np)(e.channel_id, e.id),
                this.deleteMessage(e.channel_id, e.id, !0));
        },
        revealMessage(e, t) {
            o.h.dispatch({ type: "MESSAGE_REVEAL", channelId: e, messageId: t });
        },
        async crosspostMessage(e, t) {
            try {
                return await s.Bo.post({
                    url: b.Rsh.MESSAGE_CROSSPOST(e, t),
                    oldFormErrors: !0,
                    failImmediatelyWhenRateLimited: !0,
                    rejectWithError: (0, s.fT)(),
                });
            } catch (t) {
                let e;
                ((e =
                    429 === t.status
                        ? eH.intl.formatToPlainString(eH.t["77cuqz"], {
                              retryAfter: Math.floor(t.body.retry_after / 60),
                          })
                        : eH.intl.string(eH.t.z2gyNF)),
                    ek.A.show({
                        title: eH.intl.string(eH.t.Vd1hs6),
                        body: e,
                        confirmText: eH.intl.string(eH.t.BddRzS),
                    }));
            }
        },
        trackInvite: e$,
    },
    eq = eX;
