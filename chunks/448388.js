n.d(t, { A: () => to });
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(506774),
    l = n(73153),
    o = n(597798),
    d = n(183636),
    c = n(626584),
    u = n(652896),
    _ = n(771011),
    E = n(308877),
    A = n(617617),
    f = n(929921),
    h = n(46653),
    I = n(470710),
    p = n(734057),
    m = n(24898),
    g = n(495867),
    T = n(873985),
    S = n(309010),
    N = n(894768),
    C = n(86596),
    O = n(723702),
    R = n(175306),
    y = n(77729),
    L = n(376463),
    b = n(129230),
    D = n(209489),
    v = n(532178),
    P = n(812729),
    M = n.n(P);
class U {
    alwaysUpdateState;
    dirty = !1;
    state = this.getInitialState();
    constructor(e = !0) {
        this.alwaysUpdateState = e;
    }
    shouldCommit() {
        return !0;
    }
    setState(e) {
        this.state = { ...this.state, ...e };
    }
    getState() {
        return this.state;
    }
    reset() {
        ((this.dirty = !1), (this.state = this.getInitialState()));
    }
    update() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = this.getNextState({ ...this.state, ...e });
        if (t) this.dirty = !M()(n, this.getInitialState());
        else for (let e of Object.keys(n)) this.dirty = this.dirty || !M()(this.state[e], n[e]);
        let i = this.dirty && this.shouldCommit();
        return (
            (i || this.alwaysUpdateState) && (this.state = n),
            !!i && ((this.dirty = !1), this.didCommit(this.state), !0)
        );
    }
    forceUpdate() {
        ((this.dirty = !1), this.didCommit(this.state));
    }
}
(n(321073), n(938796));
var w = n(665260),
    G = n(572164),
    x = n(174100),
    k = n(310685),
    F = n(253932),
    B = n(71393),
    V = n(652215),
    H = n(55010),
    j = n(469177);
let W = new c.A("ConnectionStore"),
    Y = new v.A(),
    K = new (class extends U {
        socket;
        switchingAccounts = !1;
        constructor(e) {
            (super(!1), (this.socket = e));
        }
        getInitialState() {
            return N.A.getLocalPresence();
        }
        getNextState() {
            return N.A.getLocalPresence();
        }
        shouldCommit() {
            return this.socket.isSessionEstablished();
        }
        didCommit = (function (e) {
            let t,
                n = [];
            return function i() {
                for (var r = arguments.length, a = Array(r), s = 0; s < r; s++) a[s] = arguments[s];
                let l = Date.now();
                for (null != t && (clearTimeout(t), (t = null)); n.length > 0 && n[0] <= l;) n.shift();
                n.length < 5 ? (n.push(l + 2e4), e(...a)) : (t = setTimeout(() => i(...a), n[0] - l));
            };
        })(this.emitPresenceUpdate.bind(this));
        emitPresenceUpdate(e) {
            let { status: t, since: n, activities: i, afk: r } = e;
            this.socket.presenceUpdate(t, n, i, r);
        }
        handleConnectionOpen() {
            let e = !this.switchingAccounts;
            (this.update({}, e), (this.switchingAccounts = !1));
        }
        handleAccountSwitch() {
            ((this.switchingAccounts = !0), this.reset(), this.emitPresenceUpdate(this.getState()));
        }
    })(Y),
    $ = new (class extends U {
        socket;
        constructor(e) {
            (super(), (this.socket = e));
        }
        get guildId() {
            return this.getState().guildId;
        }
        get channelId() {
            return this.getState().channelId;
        }
        computeVoiceFlags(e, t) {
            let n = 0,
                i = F.Q$.getSetting();
            return (
                (n = (0, w.lA)(n, V.Ajs.ALLOW_VOICE_RECORDING, i)),
                (n = (0, w.lA)(n, V.Ajs.CLIPS_ENABLED, (0, G.T)())),
                (n = (0, w.lA)(
                    n,
                    V.Ajs.PASS_THE_CONTROLLER_HOST,
                    null != t &&
                        _.A.isSelfPassingController(
                            (0, u._z)({
                                streamType: null != e ? H.U4.GUILD : H.U4.CALL,
                                guildId: e,
                                channelId: t,
                                ownerId: h.default.getId(),
                            }),
                        ),
                )),
                (n = (0, w.lA)(
                    n,
                    V.Ajs.ALLOW_STREAM_DRAWING,
                    (0, x.HB)(p.A.getChannel(t), B.A.getGuild(e)) &&
                        (0, k.qQ)(t, "LocalVoiceStateManager", !1) &&
                        f.A.getState().streamDrawingEnabled,
                ))
            );
        }
        getInitialState() {
            return {
                guildId: null,
                channelId: null,
                selfMute: m.Ay.isSelfMute(),
                selfDeaf: m.Ay.isSelfDeaf(),
                selfVideo: m.Ay.isVideoEnabled(),
                preferredRegion: null,
                preferredRegions: null,
                videoStreamParameters: null,
                flags: 0,
            };
        }
        getNextState(e) {
            let { guildId: t, channelId: n } = e;
            return {
                guildId: t,
                channelId: n,
                selfMute: m.Ay.isSelfMute(),
                selfDeaf: m.Ay.isSelfDeaf(),
                selfVideo: m.Ay.isVideoEnabled(),
                preferredRegion: T.A.getPreferredRegion(),
                preferredRegions: T.A.getPreferredRegions(),
                videoStreamParameters: m.Ay.getVideoStreamParameters(),
                flags: this.computeVoiceFlags(t, n),
            };
        }
        shouldCommit() {
            return this.socket.isSessionEstablished();
        }
        didCommit(e) {
            let {
                guildId: t,
                channelId: n,
                selfMute: i,
                selfDeaf: r,
                selfVideo: a,
                preferredRegion: s,
                preferredRegions: l,
                videoStreamParameters: o,
                flags: d = 0,
            } = e;
            a && p.A.getChannel(n)?.type === V.rbe.GUILD_STAGE_VOICE
                ? this.socket.voiceStateUpdate({
                      guildId: t,
                      channelId: n,
                      selfMute: i,
                      selfDeaf: r,
                      selfVideo: a,
                      preferredRegion: s,
                      preferredRegions: l,
                      videoStreamParameters: o,
                      flags: d,
                  })
                : this.socket.voiceStateUpdate({
                      guildId: t,
                      channelId: n,
                      selfMute: i,
                      selfDeaf: r,
                      selfVideo: a,
                      preferredRegion: s,
                      preferredRegions: l,
                      flags: d,
                  });
        }
    })(Y);
((Y.handleIdentify = () => {
    let e = h.default.getToken();
    if ((W.verbose("handleIdentify called", { hasToken: null != e }), null == e)) return null;
    let t = d.A.getState(),
        n = h.default.getInstallationForTracking();
    return {
        token: e,
        userId: h.default.getId() ?? L.A.getTargetUserId(),
        properties: {
            ...b.default.getSuperProperties(),
            client_app_state: t,
            is_fast_connect: !1,
            gateway_connect_reasons: j.L7(),
            ...(null != n ? { installation_id: n } : {}),
        },
        presence: K.getInitialState(),
    };
}),
    (0, O.xl)() &&
        y.A.powerMonitor.on("resume", () => {
            Y.expeditedHeartbeat(5e3, "power monitor resumed");
        }),
    D.A.addOfflineCallback(() => {
        Y.networkStateChange(15e3, "network detected offline.", !1);
    }),
    D.A.addOnlineCallback(() => {
        Y.networkStateChange(5e3, "network detected online.");
    }),
    Y.on("disconnect", (e) => {
        let { code: t, reason: n } = e;
        l.h.dispatch({ type: "CONNECTION_CLOSED", code: t, reason: n });
    }),
    Y.on("close", (e) => {
        let { code: t, reason: n } = e;
        l.h.dispatch({ type: "CONNECTION_INTERRUPTED", code: t, reason: n });
    }),
    Y.on("reconnect_scheduled", (e) => {
        let { delayMs: t } = e;
        l.h.dispatch({ type: "CONNECTION_RECONNECT_SCHEDULED", retryAt: Date.now() + t });
    }));
var z = n(33282),
    X = n(350835);
n(237751);
var q = n(73825),
    Q = n(803306),
    J = n(994500);
function Z(e) {
    let t = h.default.getId(),
        n = e[t];
    if (null == n || !J.A.isBlockedOrIgnored(n)) return e;
    let { [t]: i, ...r } = e;
    return r;
}
var ee = n(821956),
    et = n(628856),
    en = n(870600),
    ei = n(501803),
    er = n(996512),
    ea = n(518782),
    es = n(257249),
    el = n(505527),
    eo = n(894139),
    ed = n(761821);
function ec(e) {
    return (0, ed.ii)(eo.ej, e);
}
((0, n(945810).mj)({
    name: "2026-09-declarative-notification-settings-redesign",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
}),
    n(499724),
    n(405018));
var eu = n(159993),
    e_ = n(756377),
    eE = n(736130),
    eA = n(935564),
    ef = n(843010),
    eh = n(95701),
    eI = n(545934),
    ep = n(619019),
    em = n(696451),
    eg = n(287809),
    eT = n(977997),
    eS = n(97352),
    eN = n(166403),
    eC = n(107351),
    eO = n(284009),
    eR = n.n(eO),
    ey = n(723176),
    eL = n(766034),
    eb = n(958824),
    eD = n(531743),
    ev = n(732040),
    eP = n(937724);
let eM = null,
    eU = {};
function ew(e, t, n) {
    return null == eM || eM.identifyTime !== e || (null != t && t.some((e) => e.id === eM.guild.id))
        ? null
        : n(eM.guild);
}
function eG(e, t) {
    let n = [];
    return (
        t?.forEach((t) => {
            if (null == t) return;
            let i = t.user_id;
            (null != i && (eR()(null != e[i], `Missing user[${i}] in compressed ready payload`), (t.user = e[i])),
                delete t.user_id,
                n.push(t));
        }),
        n
    );
}
function ex(e) {
    return "partial" !== e.data_mode
        ? {
              id: e.id,
              dataMode: e.data_mode,
              emojis: { op: "full_sync", items: e.emojis },
              guild_scheduled_events: e.guild_scheduled_events,
              experiments: e.experiments,
              joined_at: e.joined_at,
              lastMessages: e.last_messages,
              member_count: e.member_count,
              members: e.members,
              premium_subscription_count: e.premium_subscription_count,
              properties: e.properties,
              roles: { op: "full_sync", items: e.roles },
              stage_instances: e.stage_instances,
              stickers: { op: "full_sync", items: e.stickers },
              threads: e.threads?.map((t) => (0, eh.UE)(t, e.id)) ?? [],
              threadMessages: eF(e.threads),
              channels: { op: "full_sync", items: e.channels.map((t) => ((t.guild_id = e.id), (0, eh.UE)(t, e.id))) },
              version: e.version,
              hasThreadsSubscription: e.has_threads_subscription,
          }
        : {
              id: e.id,
              dataMode: e.data_mode,
              channels: {
                  op: "update",
                  writes: e.partial_updates.channels?.map((t) => (0, eh.UE)(t, e.id)) ?? [],
                  deletes: e.partial_updates.deleted_channel_ids ?? [],
              },
              channelTimestampUpdates: e.channel_updates,
              emojis: {
                  op: "update",
                  writes: e.partial_updates.emojis ?? [],
                  deletes: e.partial_updates.deleted_emoji_ids ?? [],
              },
              guild_scheduled_events: e.guild_scheduled_events,
              experiments: e.experiments,
              joined_at: e.joined_at,
              lastMessages: e.last_messages,
              member_count: e.member_count,
              members: e.members,
              premium_subscription_count: e.premium_subscription_count,
              properties: e.properties ?? null,
              roles: {
                  op: "update",
                  writes: e.partial_updates.roles ?? [],
                  deletes: e.partial_updates.deleted_role_ids ?? [],
              },
              stage_instances: e.stage_instances,
              stickers: {
                  op: "update",
                  writes: e.partial_updates.stickers ?? [],
                  deletes: e.partial_updates.deleted_sticker_ids ?? [],
              },
              unableToSyncDeletes: e.unable_to_sync_deletes,
              threads: e.threads?.map((t) => (0, eh.UE)(t, e.id)) ?? [],
              threadMessages: eF(e.threads),
              version: e.version,
              hasThreadsSubscription: e.has_threads_subscription,
          };
}
function ek(e) {
    return "partial" !== e.data_mode
        ? {
              id: e.id,
              guild_scheduled_events: e.guild_scheduled_events,
              experiments: e.experiments,
              joined_at: e.joined_at,
              lastMessages: e.last_messages,
              member_count: e.member_count,
              members: e.members,
              premium_subscription_count: e.premium_subscription_count,
              properties: e.properties,
              roles: { op: "full_sync", items: e.roles },
              stage_instances: e.stage_instances,
              threads: e.threads?.map((t) => (0, eh.UE)(t, e.id)) ?? [],
              threadMessages: eF(e.threads),
              presences: e.presences,
              activity_instances: e.activity_instances,
              voice_states: e.voice_states,
              version: e.version,
              hasThreadsSubscription: e.has_threads_subscription,
              emojis: { op: "full_sync", items: e.emojis },
              stickers: { op: "full_sync", items: e.stickers },
              channels: { op: "full_sync", items: e.channels.map((t) => ((t.guild_id = e.id), (0, eh.UE)(t, e.id))) },
          }
        : {
              id: e.id,
              channels: {
                  op: "update",
                  writes: e.partial_updates.channels?.map((t) => (0, eh.UE)(t, e.id)) ?? [],
                  deletes: e.partial_updates.deleted_channel_ids ?? [],
              },
              channelTimestampUpdates: e.channel_updates,
              activity_instances: e.activity_instances,
              emojis: {
                  op: "update",
                  writes: e.partial_updates.emojis ?? [],
                  deletes: e.partial_updates.deleted_emoji_ids ?? [],
              },
              guild_scheduled_events: e.guild_scheduled_events,
              experiments: e.experiments,
              joined_at: e.joined_at,
              lastMessages: e.last_messages,
              member_count: e.member_count,
              members: e.members,
              premium_subscription_count: e.premium_subscription_count,
              presences: e.presences,
              properties: e.properties ?? null,
              roles: {
                  op: "update",
                  writes: e.partial_updates.roles ?? [],
                  deletes: e.partial_updates.deleted_role_ids ?? [],
              },
              stage_instances: e.stage_instances,
              stickers: {
                  op: "update",
                  writes: e.partial_updates.stickers ?? [],
                  deletes: e.partial_updates.deleted_sticker_ids ?? [],
              },
              unableToSyncDeletes: e.unable_to_sync_deletes,
              threads: e.threads?.map((t) => (0, eh.UE)(t, e.id)) ?? [],
              threadMessages: eF(e.threads),
              voice_states: e.voice_states,
              version: e.version,
              hasThreadsSubscription: e.has_threads_subscription,
          };
}
function eF(e) {
    let t = [];
    if (null != e) for (let n of e) null != n.most_recent_message && t.push(n.most_recent_message);
    return t;
}
var eB = n(877166);
let eV = new c.A("ConnectionStore");
function eH(e) {
    return e.map((e) => {
        let t = e.timestamps?.end,
            n = e.created_at;
        return null != t && null != n
            ? { ...e, timestamps: { ...e.timestamps, isCountDown: t > n && e.type !== X.$.LISTENING } }
            : e;
    });
}
let ej = new eB.A(
        Y,
        (e, t) => {
            e = e ?? { type: "CHANNEL_UPDATES", channels: [] };
            let n = (0, eh.UE)(t),
                i = p.A.getChannel(t.id),
                r = i?.merge({ ...n, recipients: i.recipients, bitrate: n.bitrate ?? i.bitrate });
            return (e.channels.push(r ?? n), e);
        },
        (e) => "CHANNEL_UPDATE" !== e,
    ),
    eW = new eB.A(
        Y,
        (e, t) => (
            (e = null == e ? { type: "SOUNDBOARD_SOUNDS_RECEIVED", updates: [] } : e).updates.push({
                guildId: t.guild_id,
                sounds: t.soundboard_sounds.map((e) => ({
                    name: e.name,
                    soundId: e.sound_id,
                    emojiName: e.emoji_name,
                    emojiId: e.emoji_id,
                    userId: e.user_id,
                    volume: e.volume,
                    available: e.available,
                    guildId: t.guild_id,
                })),
            }),
            e
        ),
        (e) => "SOUNDBOARD_SOUNDS" !== e,
    ),
    eY = new eB.A(
        Y,
        (e, t) => ((e = e ?? { type: "GUILD_MEMBERS_CHUNK_BATCH", chunks: [] }).chunks.push(t), e),
        (e) => "GUILD_MEMBERS_CHUNK" !== e,
    ),
    eK = new eB.A(
        Y,
        (e, t) => ((e = null == e ? { type: "PRESENCE_UPDATES", updates: [] } : e).updates.push(t), e),
        (e) => "PRESENCE_UPDATE" !== e && "GUILD_MEMBERS_CHUNK" !== e,
    ),
    e$ = {};
function ez(e, t) {
    for (let n of e) e$[n] = { preload: () => null, dispatch: t };
}
function eX(e, t, n) {
    for (let i of e) e$[i] = { preload: t, dispatch: n };
}
function eq(e, t) {
    let n = [];
    for (let t of e)
        (null != t.member && eJ(t.guild_id, t.member.user, t.member),
            n.push({
                userId: t.user_id,
                guildId: t.guild_id,
                sessionId: t.session_id,
                channelId: t.channel_id,
                mute: t.mute,
                deaf: t.deaf,
                selfMute: t.self_mute,
                selfDeaf: t.self_deaf,
                selfVideo: t.self_video || !1,
                suppress: t.suppress,
                selfStream: t.self_stream || !1,
                requestToSpeakTimestamp: t.request_to_speak_timestamp ?? null,
                discoverable: t.discoverable ?? !0,
                oldChannelId: eT.A.getUserVoiceChannelId(t.guild_id, t.user_id),
                connectedAt: t.connected_at,
            }));
    eQ({ type: "VOICE_STATE_UPDATES", voiceStates: n, receivedAt: t });
}
function eQ(e) {
    l.h.dispatch(e).catch((t) => {
        (eV.error(`dispatchOrResetSocket error during ${e.type}:`, t),
            Y.resetSocketOnDispatchError({ error: t, action: e.type }));
    });
}
function eJ(e, t, n) {
    let {
            roles: i,
            nick: a,
            avatar: s,
            avatar_decoration_data: l,
            flags: o,
            premium_since: d,
            pending: c,
            joined_at: u,
            communication_disabled_until: _,
            unusual_dm_activity_until: E,
            collectibles: A,
            display_name_styles: f,
            member_gaming_leaderboard_data: h,
        } = n,
        I = em.Ay.getMember(e, t.id),
        p = (0, et.t)(A),
        m = (0, ei.mT)(f),
        g = (0, ea.Rt)(h);
    (null != I &&
        I.nick === a &&
        I.avatar === s &&
        r().isEqual(I.roles, i) &&
        (0, ee.kn)(I.avatarDecoration ?? null, l ?? null) &&
        I.premiumSince === d &&
        I.isPending === c &&
        I.joinedAt === u &&
        I.communicationDisabledUntil === _ &&
        I.flags === o &&
        (I.unusualDMActivityUntil ?? null) === (E ?? null) &&
        r().isEqual(I.collectibles ?? null, p ?? null) &&
        r().isEqual(I.displayNameStyles ?? null, m ?? null) &&
        r().isEqual(I.gamingLeaderboardData ?? null, g ?? null)) ||
        eQ({
            type: "GUILD_MEMBER_ADD",
            guildId: e,
            user: t,
            roles: i,
            nick: a,
            avatar: s,
            avatarDecoration: l,
            premiumSince: d,
            isPending: c,
            joinedAt: u,
            communicationDisabledUntil: _,
            unusualDMActivityUntil: E,
            flags: o,
            collectibles: p,
            displayNameStyles: m,
            gamingLeaderboardData: g,
        });
}
function eZ(e) {
    let { member: t, mentions: n, author: i, guild_id: r } = e;
    (null != t && null != r && eJ(r, i, t),
        null != n &&
            n.forEach((e) => {
                if (null != e.member && null != r) {
                    let { member: t } = e;
                    (delete e.member, eJ(r, e, t));
                }
            }));
}
function e0(e) {
    return e.map((e) => ({
        sessionId: e.session_id,
        status: e.status,
        activities: eH(e.activities ?? []),
        hiddenActivities: e.hidden_activities ?? [],
        active: !0 === e.active,
        clientInfo: e.client_info,
    }));
}
function e1(e, t) {
    return e.map((e) => e2(e, t));
}
function e2(e, t) {
    let n = (function (e, t) {
        let n = [],
            i = [];
        for (let t of e) (0, eu.Q)(t.content_classification) ? i.push(t) : n.push(t);
        return 0 === i.length
            ? { activities: e, hiddenActivities: t }
            : { activities: n, hiddenActivities: [...t, ...i] };
    })(e.activities ?? [], e.hidden_activities ?? []);
    return {
        user: e.user,
        status: e.status,
        clientStatus: e.client_status,
        activities: eH(n.activities),
        hiddenActivities: n.hiddenActivities,
        guildId: t,
        processedAtTimestamp: e.processed_at_timestamp,
    };
}
function e3(e) {
    eK.add(e);
}
(eX(
    ["INITIAL_GUILD"],
    (e) => ("full" === e.data_mode ? null : p.D.loadGuildIds([e.id])),
    (e) => {
        eA.A.initialGuild.measure(() => {
            a.Ay.Emitter.batched(() => {
                var t;
                let n,
                    i = ((t = Y.identifyStartTime), (n = ek(e)), (eM = { guild: e, identifyTime: t }), n);
                null != eg.default.getCurrentUser() &&
                    (eQ({ type: "GUILD_CREATE", guild: i }),
                    eQ({
                        type: "VOICE_STATE_UPDATES",
                        voiceStates: i.voice_states.map((e) => ({
                            userId: e.user_id,
                            guildId: i.id,
                            sessionId: e.session_id,
                            channelId: e.channel_id,
                            mute: e.mute,
                            deaf: e.deaf,
                            selfMute: e.self_mute,
                            selfDeaf: e.self_deaf,
                            selfVideo: e.self_video || !1,
                            suppress: e.suppress,
                            selfStream: e.self_stream || !1,
                            requestToSpeakTimestamp: e.request_to_speak_timestamp ?? null,
                            discoverable: e.discoverable ?? !0,
                            connectedAt: e.connected_at,
                        })),
                    }),
                    eV.log(`Dispatched INITIAL_GUILD ${e.id}`));
            });
        });
    },
),
    ez(["READY_SUPPLEMENTAL"], (e) => {
        (eA.A.readySupplemental.measure(() => {
            a.Ay.Emitter.batched(() => {
                let t = (e = eA.A.hydrateReadySupplemental.measure(() =>
                    (function (e, t) {
                        let { guilds: n, merged_members: i, merged_presences: r, ...a } = e,
                            s = eG(eU, r?.friends),
                            l =
                                n?.map((e, t) => {
                                    let n = eG(eU, r?.guilds[t]),
                                        a = eG(eU, i?.[t]);
                                    return { ...e, unavailable: void 0 === e.voice_states, presences: n, members: a };
                                }) ?? [],
                            o = ew(t, n, (e) => ({
                                id: e.id,
                                members: e.members,
                                presences: e.presences,
                                activity_instances: e.activity_instances,
                                voice_states: e.voice_states,
                                unavailable: !1,
                            }));
                        return (null != o && l.push(o), (eU = {}), { ...a, presences: s, guilds: l });
                    })(e, Y.identifyStartTime),
                )).guilds.filter((e) => !0 !== e.unavailable);
                t.forEach((e) => {
                    e.presences = e1(e.presences || [], e.id);
                });
                let n = e1(e.presences ?? [], void 0),
                    i = (e.lazy_private_channels ?? []).map((e) => (0, eh.UE)(e));
                eA.A.dispatchReadySupplemental.measure(() => {
                    eQ({ type: "CONNECTION_OPEN_SUPPLEMENTAL", guilds: t, presences: n, lazyPrivateChannels: i });
                });
                let r = [];
                (t.forEach((e) => {
                    e.voice_states.forEach((t) => {
                        r.push({
                            userId: t.user_id,
                            guildId: e.id,
                            sessionId: t.session_id,
                            channelId: t.channel_id,
                            mute: t.mute,
                            deaf: t.deaf,
                            selfMute: t.self_mute,
                            selfDeaf: t.self_deaf,
                            selfVideo: t.self_video || !1,
                            suppress: t.suppress,
                            selfStream: t.self_stream || !1,
                            requestToSpeakTimestamp: t.request_to_speak_timestamp ?? null,
                            discoverable: t.discoverable ?? !0,
                            connectedAt: t.connected_at,
                        });
                    });
                }),
                    eQ({ type: "VOICE_STATE_UPDATES", voiceStates: r, initial: !0 }),
                    $.update());
            });
        }),
            setTimeout(() => eQ({ type: "POST_CONNECTION_OPEN" }), 2e3));
    }),
    eX(
        ["READY"],
        (e) => {
            let t,
                n,
                i =
                    ((t = ey.A.database()),
                    (n = (0, eP.O)() ? eL.A.getCommittedVersions() : Promise.resolve({})),
                    Promise.all([
                        n,
                        (0, eP.O)() ? eD.A.getGuildIds() : Promise.resolve(new Set()),
                        null != t ? eb.A.okAsync(t) : Promise.resolve(!1),
                    ]).then((e) => {
                        let [t, n, i] = e;
                        return { guildVersions: t, guildChannels: n, databaseOk: i };
                    })),
                r = e.guilds
                    .filter(
                        (e) =>
                            !e.unavailable &&
                            "partial" === e.data_mode &&
                            ((e.partial_updates.channels ?? []).length > 0 ||
                                (e.partial_updates.deleted_channel_ids ?? []).length > 0 ||
                                void 0),
                    )
                    .map((e) => e.id);
            return Promise.all([i, p.D.loadGuildIds(r) ?? Promise.resolve()]).then((e) => {
                let [t] = e;
                return t;
            });
        },
        (e, t, n, i, s) => {
            e.user.bot
                ? eQ({ type: "LOGOUT" })
                : eA.A.ready.measure(() => {
                      a.Ay.Emitter.batched(() => {
                          var t;
                          let i = (e = eA.A.hydrateReady.measure(() =>
                                  (function (e, t, n) {
                                      let { users: i, private_channels: a, merged_members: s, guilds: l, ...o } = e;
                                      (null != ey.A.database() &&
                                          !1 === n.databaseOk &&
                                          ev.A.replaceDisableAllDatabases("ReadyPayloadUtils: database was not ok"),
                                          (eU = r().keyBy(i, (e) => e.id)),
                                          a?.forEach((e) => {
                                              let t = e.recipient_ids;
                                              (null != t &&
                                                  (e.recipients = t.map(
                                                      (e) => (
                                                          eR()(
                                                              null != eU[e],
                                                              "Missing user in compressed ready payload",
                                                          ),
                                                          eU[e]
                                                      ),
                                                  )),
                                                  delete e.recipient_ids);
                                          }));
                                      let d =
                                              l?.map((e, t) =>
                                                  !0 === e.unavailable ? e : ((e.members = eG(eU, s?.[t])), ex(e)),
                                              ) ?? [],
                                          c = ew(t, l, (e) => ex(e));
                                      return (
                                          null != c && d.push(c),
                                          { ...o, users: i, presences: [], guilds: d, private_channels: a ?? [] }
                                      );
                                  })(e, Y.identifyStartTime, n),
                              )).private_channels.map((e) => (0, eh.UE)(e)),
                              a = e.guilds
                                  .filter((e) => !0 === e.unavailable && !0 !== e.geo_restricted)
                                  .map((e) => e.id),
                              l = e.guilds.filter((e) => !0 !== e.unavailable),
                              o = e.guilds.filter((e) => !0 === e.geo_restricted),
                              d = null == e.user_settings_proto ? void 0 : (0, ed.Gd)(e.user_settings_proto),
                              c =
                                  e.notification_settings?.declarative_settings_proto == null
                                      ? void 0
                                      : ec(e.notification_settings.declarative_settings_proto);
                          (eA.A.dispatchReady.measure(() => {
                              eQ({
                                  type: "CONNECTION_OPEN",
                                  sessionId: e.session_id,
                                  authSessionIdHash: e.auth_session_id_hash,
                                  staticAuthSessionId: e.static_client_session_id,
                                  user: e.user,
                                  users: e.users,
                                  guilds: l,
                                  initialPrivateChannels: i,
                                  unavailableGuilds: a,
                                  readState: e.read_state,
                                  userGuildSettings: e.user_guild_settings,
                                  tutorial: e.tutorial,
                                  relationships: e.relationships ?? [],
                                  gameRelationships: e.game_relationships,
                                  friendSuggestionCount: e.friend_suggestion_count,
                                  analyticsToken: e.analytics_token,
                                  experiments: e.experiments,
                                  connectedAccounts: e.connected_accounts,
                                  guildExperiments: e.guild_experiments,
                                  apexExperiments: e.apex_experiments ?? void 0,
                                  previousInstallation: s,
                                  requiredAction: e.required_action,
                                  consents: e.consents,
                                  sessions: e0(e.sessions ?? []),
                                  pendingPayments: e.pending_payments,
                                  countryCode: e.country_code ?? void 0,
                                  guildJoinRequests: e.guild_join_requests ?? [],
                                  userSettingsProto: d,
                                  apiCodeVersion: e.api_code_version,
                                  auth: e.auth,
                                  notificationSettings: {
                                      flags: e.notification_settings.flags,
                                      declarativeSettings: c,
                                  },
                                  geoRestrictedGuilds: o,
                                  explicitContentScanVersion: e.explicit_content_scan_version,
                                  failedStates: e.failed_states,
                                  linkedUsers: e.linked_users ?? void 0,
                                  regionalFeatureConfig: e.regional_feature_config ?? void 0,
                                  qosToken: e.qos_token ?? void 0,
                              });
                          }),
                              null != e.auth_token &&
                                  eQ({ type: "UPDATE_TOKEN", token: e.auth_token, userId: e.user.id }),
                              null != e.ad_personalization_toggles_disabled &&
                                  eQ({
                                      type: "AD_PERSONALIZATION_TOGGLES_RESTRICTED",
                                      disabled: e.ad_personalization_toggles_disabled,
                                  }),
                              eQ({
                                  type: "PINOT_MEMBER_SETTING_STATE",
                                  locked: (t = e).swp_message_promotion_locked ?? !0,
                                  defaultOptedOut: t.swp_message_promotion_default_opted_out ?? null,
                              }),
                              K.update(),
                              $.update());
                      });
                  });
        },
    ),
    ez(["STATE_UPDATE"], (e, t, n, i, r) => {
        eQ({
            type: "CONNECTION_OPEN_STATE_UPDATE",
            apexExperiments: e.apex_experiments ?? void 0,
            previousInstallation: r,
        });
    }),
    ez(["EXPERIMENT_SESSION_OVERRIDE_CREATE"], (e) => {
        l.h.dispatch({
            type: "APEX_EXPERIMENT_SESSION_OVERRIDE_CREATE",
            experimentName: e.experiment_name,
            variantId: e.variant_id,
        });
    }),
    ez(["EXPERIMENT_SESSION_OVERRIDE_DELETE"], (e) => {
        l.h.dispatch({ type: "APEX_EXPERIMENT_SESSION_OVERRIDE_DELETE", experimentName: e.experiment_name });
    }),
    ez(["RESUMED"], () => {
        (K.forceUpdate(), $.forceUpdate(), eQ({ type: "CONNECTION_RESUMED" }));
    }),
    ez(["TYPING_START"], (e) => {
        (null != e.member && eJ(e.guild_id, e.member.user, e.member),
            eQ({
                type: "TYPING_START",
                guildId: e.guild_id,
                channelId: e.channel_id,
                userId: e.user_id,
                customTypingIndicatorConfig: (0, en.cE)(e.typing_indicator_style),
            }));
    }),
    ez(["ACTIVITY_START"], (e) => {
        eQ({ type: "ACTIVITY_START", userId: e.user_id, activity: e.activity });
    }),
    ez(["ACTIVITY_USER_ACTION"], (e) => {
        eQ({
            type: "ACTIVITY_USER_ACTION",
            actionType: e.action_type,
            user: e.user,
            applicationId: e.application_id,
            channelId: e.channel_id,
            messageId: e.message_id,
        });
    }),
    eX(
        ["MESSAGE_CREATE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            (eZ(e),
                null != e.author &&
                    eQ({
                        type: "MESSAGE_CREATE",
                        guildId: e.guild_id,
                        channelId: e.channel_id,
                        message: e,
                        optimistic: !1,
                        isPushNotification: !1,
                    }));
        },
    ),
    eX(
        ["MESSAGE_UPDATE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            (eZ(e), eQ({ type: "MESSAGE_UPDATE", guildId: e.guild_id, message: e }));
        },
    ),
    eX(
        ["MESSAGE_DELETE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({ type: "MESSAGE_DELETE", guildId: e.guild_id, id: e.id, channelId: e.channel_id });
        },
    ),
    eX(
        ["MESSAGE_DELETE_BULK"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({ type: "MESSAGE_DELETE_BULK", guildId: e.guild_id, ids: e.ids, channelId: e.channel_id });
        },
    ),
    eX(
        ["MESSAGE_ACK"],
        (e) => p.D.loadGuildFromChannelId(e.channel_id),
        (e) => {
            eQ({
                type: "MESSAGE_ACK",
                channelId: e.channel_id,
                messageId: e.message_id,
                manual: e.manual,
                newMentionCount: e.mention_count,
                version: e.version,
            });
        },
    ),
    ez(["GUILD_FEATURE_ACK"], (e) => {
        eQ({ type: "GUILD_FEATURE_ACK", id: e.resource_id, ackType: e.ack_type, ackedId: e.entity_id });
    }),
    ez(["USER_NON_CHANNEL_ACK"], (e) => {
        eQ({ type: "USER_NON_CHANNEL_ACK", ackType: e.ack_type, ackedId: e.entity_id });
    }),
    ez(["CONJURING_PROJECT_CREATE_PROGRESS"], (e) => {
        eQ({ type: "CONJURE_PROJECT_CREATE_PROGRESS", nonce: e.nonce, projectId: e.project_id, wsTicket: e.ws_ticket });
    }),
    ez(["CONJURING_PROJECT_UPDATE"], (e) => {
        eQ({
            type: "CONJURE_PROJECT_UPDATE",
            projectId: e.project_id,
            running: !0 === e.running,
            project: e.project ?? null,
            removed: !0 === e.removed,
        });
    }),
    ez(["APPLICATION_FRAME_UPDATE"], (e) => {
        eQ({
            type: "APPLICATION_FRAME_UPDATE",
            projectId: e.project_id,
            applicationId: e.application_id,
            updatedAt: e.updated_at,
        });
    }),
    ez(["CONJURING_TURN_SETTLED"], (e) => {
        eQ({
            type: "CONJURE_TURN_SETTLED",
            projectId: e.project_id,
            guildId: e.guild_id,
            entityId: e.entity_id,
            title: e.title,
            body: e.body,
            nonce: e.nonce ?? null,
            badgeCount: e.badge_count ?? null,
        });
    }),
    eX(
        ["CHANNEL_PINS_ACK"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({ type: "CHANNEL_PINS_ACK", channelId: e.channel_id, timestamp: e.timestamp, version: e.version });
        },
    ),
    eX(
        ["CHANNEL_PINS_UPDATE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({ type: "CHANNEL_PINS_UPDATE", channelId: e.channel_id, lastPinTimestamp: e.last_pin_timestamp });
        },
    ),
    eX(
        ["CHANNEL_CREATE", "CHANNEL_DELETE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e, t) => {
            eQ({ type: t, channel: (0, eh.UE)(e) });
        },
    ),
    ez(["VOICE_CHANNEL_STATUS_UPDATE"], (e, t) => {
        eQ({ type: t, id: e.id, guildId: e.guild_id, status: e.status });
    }),
    ez(["VOICE_CHANNEL_START_TIME_UPDATE"], (e, t) => {
        eQ({ type: t, id: e.id, guildId: e.guild_id, voiceStartTime: e.voice_start_time ?? void 0 });
    }),
    ez(["CHANNEL_INFO"], (e, t) => {
        eQ({
            type: t,
            guildId: e.guild_id,
            channels: e.channels.map((e) => ({ id: e.id, status: e.status, voiceStartTime: e.voice_start_time })),
        });
    }),
    ez(["CHANNEL_MEMBER_COUNT_UPDATE"], (e, t) => {
        eQ({ type: t, guildId: e.guild_id, channelId: e.channel_id, online: e.presence_count, total: e.member_count });
    }),
    eX(
        ["CHANNEL_UPDATE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            ej.add(e);
        },
    ),
    eX(
        ["THREAD_CREATE", "THREAD_UPDATE", "THREAD_DELETE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e, t) => {
            let { newly_created: n, ...i } = e;
            eQ({ type: t, isNewlyCreated: n, channel: (0, eh.UE)(i) });
        },
    ),
    eX(
        ["THREAD_LIST_SYNC"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({
                type: "THREAD_LIST_SYNC",
                guildId: e.guild_id,
                threads: e.threads.map((e) => {
                    let t = p.A.getChannel(e.parent_id);
                    return (null != t && ((e.nsfw = t.nsfw), (e.parentChannelThreadType = t.type)), (0, eh.UE)(e));
                }),
                mostRecentMessages: e.most_recent_messages,
                members: e.members ? r().map(e.members, eE.A) : void 0,
                channelIds: e.channel_ids,
            });
        },
    ),
    ez(["THREAD_MEMBER_UPDATE"], (e) => {
        eQ({
            type: "THREAD_MEMBER_UPDATE",
            id: e.id,
            guildId: e.guild_id,
            userId: e.user_id,
            flags: e.flags,
            muted: e.muted,
            muteConfig: e.mute_config,
            joinTimestamp: e.join_timestamp,
        });
    }),
    ez(["THREAD_MEMBERS_UPDATE"], (e) => {
        eQ({
            type: "THREAD_MEMBERS_UPDATE",
            id: e.id,
            guildId: e.guild_id,
            memberCount: e.member_count,
            addedMembers: e.added_members?.map((t) => ({
                id: t.id,
                guildId: e.guild_id,
                userId: t.user_id,
                flags: t.flags,
                joinTimestamp: t.join_timestamp,
            })),
            removedMemberIds: e.removed_member_ids,
            memberIdsPreview: e.member_ids_preview,
        });
    }),
    ez(["FORUM_UNREADS"], (e) => {
        e.permission_denied ||
            eQ({
                type: "FORUM_UNREADS",
                channelId: e.channel_id,
                threads: e.threads.map((e) => ({ threadId: e.thread_id, missing: e.missing, count: e.count })),
            });
    }),
    ez(["SOUNDBOARD_SOUNDS"], (e) => {
        eW.add(e);
    }),
    ez(["CHANNEL_RECIPIENT_ADD", "CHANNEL_RECIPIENT_REMOVE"], (e, t) => {
        let n = p.A.getBasicChannel(e.channel_id);
        eQ({ type: t, channelId: e.channel_id, user: e.user, nick: e.nick, isMember: null != n });
    }),
    eX(
        ["GUILD_CREATE"],
        (e) => ("full" === e.data_mode ? null : p.D.loadGuildIds([e.id])),
        (e) => {
            if (e.unavailable) eQ({ type: "GUILD_UNAVAILABLE", guildId: e.id });
            else {
                let t = ek(e);
                (eQ({ type: "GUILD_CREATE", guild: t }),
                    eQ({
                        type: "VOICE_STATE_UPDATES",
                        voiceStates: t.voice_states.map((e) => ({
                            userId: e.user_id,
                            guildId: t.id,
                            sessionId: e.session_id,
                            channelId: e.channel_id,
                            mute: e.mute,
                            deaf: e.deaf,
                            selfMute: e.self_mute,
                            selfDeaf: e.self_deaf,
                            selfVideo: e.self_video || !1,
                            suppress: e.suppress,
                            selfStream: e.self_stream || !1,
                            requestToSpeakTimestamp: e.request_to_speak_timestamp ?? null,
                            discoverable: e.discoverable ?? !0,
                            connectedAt: e.connected_at,
                        })),
                    }));
            }
        },
    ),
    ez(["GUILD_UPDATE"], (e) => {
        (eQ({ type: "GUILD_UPDATE", guild: e }), e.unavailable && eQ({ type: "GUILD_UNAVAILABLE", guildId: e.id }));
    }),
    ez(["GUILD_PRUNE_UPDATE"], (e) => {
        eQ({
            type: "GUILD_PRUNE_UPDATE",
            guildId: e.guild_id,
            prune: {
                isPreview: e.prune.is_preview,
                isFinished: e.prune.is_finished,
                days: e.prune.days,
                pruneCount: e.prune.prune_count,
                includeRoles: e.prune.include_roles,
            },
        });
    }),
    ez(["GUILD_BULK_BAN_UPDATE"], (e) => {
        eQ({
            type: "GUILD_BULK_BAN_UPDATE",
            guildId: e.guild_id,
            bulkBan: { bannedUsers: e.bulk_ban?.banned_users ?? [], failedUsers: e.bulk_ban?.failed_users ?? [] },
        });
    }),
    ez(["GUILD_DELETE"], (e) => {
        (eQ({ type: "GUILD_DELETE", guild: e }),
            e.geo_restricted
                ? eQ({ type: "GUILD_GEO_RESTRICTED", guildId: e.id, icon: e.icon, name: e.name })
                : e.unavailable && eQ({ type: "GUILD_UNAVAILABLE", guildId: e.id }));
    }),
    ez(["GUILD_MEMBERS_CHUNK"], (e) => {
        a.Ay.Emitter.batched(() => {
            (eY.add({ guildId: e.guild_id, members: e.members, notFound: e.not_found, nonce: e.nonce }),
                null != e.presences && e1(e.presences, e.guild_id).forEach(e3),
                eB.A.flush("GUILD_MEMBERS_CHUNK"));
        });
    }),
    ez(["THREAD_MEMBER_LIST_UPDATE"], (e) => {
        a.Ay.Emitter.batched(() => {
            (eQ({ type: "THREAD_MEMBER_LIST_UPDATE", guildId: e.guild_id, threadId: e.thread_id, members: e.members }),
                null != e.presences && e1(e.presences, e.guild_id).forEach(e3),
                eB.A.flush());
        });
    }),
    ez(
        ["GUILD_BAN_ADD", "GUILD_BAN_REMOVE", "GUILD_MEMBER_ADD", "GUILD_MEMBER_UPDATE", "GUILD_MEMBER_REMOVE"],
        (e, t) => {
            eQ({
                type: t,
                guildId: e.guild_id,
                user: e.user,
                avatar: e.avatar,
                avatarDecoration: e.avatar_decoration_data,
                roles: e.roles,
                nick: e.nick,
                premiumSince: e.premium_since,
                isPending: e.pending,
                joinedAt: e.joined_at,
                communicationDisabledUntil: e.communication_disabled_until,
                unusualDMActivityUntil: e.unusual_dm_activity_until,
                flags: e.flags,
                collectibles: (0, et.t)(e.collectibles),
                displayNameStyles: (0, ei.mT)(e.display_name_styles),
                gamingLeaderboardData: (0, ea.Rt)(e.member_gaming_leaderboard_data),
            });
        },
    ),
    eX(
        ["GUILD_ROLE_CREATE", "GUILD_ROLE_UPDATE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e, t) => {
            eQ({ type: t, guildId: e.guild_id, role: e.role });
        },
    ),
    eX(
        ["GUILD_ROLE_DELETE"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({ type: "GUILD_ROLE_DELETE", guildId: e.guild_id, roleId: e.role_id, version: e.version });
        },
    ),
    ez(["GUILD_EMOJIS_UPDATE"], (e) => {
        eQ({ type: "GUILD_EMOJIS_UPDATE", guildId: e.guild_id, emojis: e.emojis });
    }),
    ez(["GUILD_STICKERS_UPDATE"], (e) => {
        eQ({ type: "GUILD_STICKERS_UPDATE", guildId: e.guild_id, stickers: e.stickers });
    }),
    ez(["GUILD_INTEGRATIONS_UPDATE"], (e) => {
        eQ({ type: "GUILD_INTEGRATIONS_UPDATE", guildId: e.guild_id });
    }),
    ez(["INTEGRATION_CREATE"], (e) => {
        eQ({ type: "INTEGRATION_CREATE", application: e.application, guildId: e.guild_id });
    }),
    ez(["INTEGRATION_UPDATE"], (e) => {
        eQ({ type: "INTEGRATION_UPDATE", application: e.application, guildId: e.guild_id });
    }),
    ez(["INTEGRATION_DELETE"], (e) => {
        eQ({ type: "INTEGRATION_DELETE", applicationId: e.application_id, guildId: e.guild_id });
    }),
    ez(["USER_UPDATE"], (e) => {
        eQ({ type: "CURRENT_USER_UPDATE", user: e });
    }),
    ez(["USER_SETTINGS_PROTO_UPDATE"], (e) => {
        let t = (0, ed.Y5)(e.settings.type, e.settings.proto);
        if (null != t) {
            if ("string" == typeof t)
                throw (
                    console.error(`Invalid proto: |${t}| |${e.settings.proto}|`),
                    console.error({ parsed: t, wire: e.settings.proto, type: e.settings.type }),
                    Error("UserSettingsProto must not be a string")
                );
            eQ({
                type: "USER_SETTINGS_PROTO_UPDATE",
                settings: { proto: t, type: e.settings.type },
                partial: e.partial,
            });
        }
    }),
    ez(["USER_GUILD_SETTINGS_UPDATE"], (e) => {
        eQ({ type: "USER_GUILD_SETTINGS_FULL_UPDATE", userGuildSettings: [e] });
    }),
    ez(["USER_CONNECTIONS_UPDATE"], () => {
        eQ({ type: "USER_CONNECTIONS_UPDATE" });
    }),
    ez(["USER_REQUIRED_ACTION_UPDATE"], (e) => {
        eQ({ type: "USER_REQUIRED_ACTION_UPDATE", requiredAction: e.required_action });
    }),
    ez(["USER_NOTE_UPDATE"], (e) => {
        eQ({ type: "USER_NOTE_UPDATE", ...e });
    }),
    ez(["RELATIONSHIP_ADD"], (e) => {
        eQ({
            type: "RELATIONSHIP_ADD",
            relationship: {
                id: e.id,
                type: e.type,
                user: e.user,
                since: e.since,
                nickname: e.nickname,
                isSpamRequest: e.is_spam_request || !1,
                isStrangerRequest: e.is_stranger_request || !1,
                userIgnored: e.user_ignored || !1,
                originApplicationId: e.origin_application_id,
                note: e.note,
            },
            shouldNotify: !0 === e.should_notify,
        });
    }),
    ez(["RELATIONSHIP_REMOVE"], (e) => {
        eQ({
            type: "RELATIONSHIP_REMOVE",
            relationship: { ...e, id: e.id, type: e.type, userIgnored: e.user_ignored || !1 },
        });
    }),
    ez(["RELATIONSHIP_UPDATE"], (e) => {
        eQ({
            type: "RELATIONSHIP_UPDATE",
            relationship: {
                id: e.id,
                type: e.type,
                user: e.user,
                nickname: e.nickname,
                since: e.since,
                isSpamRequest: e.is_spam_request || !1,
                isStrangerRequest: e.is_stranger_request || !1,
                userIgnored: e.user_ignored || !1,
                originApplicationId: e.origin_application_id,
                note: e.note,
            },
        });
    }),
    ez(["GAME_RELATIONSHIP_ADD"], (e) => {
        eQ({
            type: "GAME_RELATIONSHIP_ADD",
            gameRelationship: {
                id: e.id,
                applicationId: e.application_id,
                type: e.type,
                since: e.since,
                dmAccessType: e.dm_access_type,
                user: e.user,
            },
        });
    }),
    ez(["GAME_RELATIONSHIP_REMOVE"], (e) => {
        eQ({ type: "GAME_RELATIONSHIP_REMOVE", userId: e.id, applicationId: e.application_id });
    }),
    ez(["PRESENCE_UPDATE"], (e) => {
        e3(e2(e, e.guild_id));
    }),
    ez(["PRESENCES_REPLACE"], (e) => {
        eQ({ type: "PRESENCES_REPLACE", presences: e1(e, void 0) });
    }),
    ez(["SESSIONS_REPLACE"], (e) => {
        eQ({ type: "SESSIONS_REPLACE", sessions: e0(e) });
    }),
    ez(["VOICE_STATE_UPDATE"], (e, t, n, i) => {
        eq([e], i);
    }),
    ez(["VOICE_STATE_UPDATE_BATCH"], (e, t, n, i) => {
        eq(e.voice_states, i);
    }),
    ez(["VOICE_SERVER_UPDATE"], (e) => {
        eQ({
            type: "VOICE_SERVER_UPDATE",
            guildId: e.guild_id,
            channelId: e.channel_id,
            endpoint: e.endpoint,
            token: e.token,
        });
    }),
    ez(["CALL_CREATE"], (e) => {
        eQ({
            type: "CALL_CREATE",
            channelId: e.channel_id,
            messageId: e.message_id,
            region: e.region,
            ongoingRings: Z(e.ongoing_rings),
        });
        let t = e.voice_states;
        null != t &&
            eQ({
                type: "VOICE_STATE_UPDATES",
                voiceStates: t.map((e) => ({
                    userId: e.user_id,
                    guildId: null,
                    sessionId: e.session_id,
                    channelId: e.channel_id,
                    mute: e.mute,
                    deaf: e.deaf,
                    selfMute: e.self_mute,
                    selfDeaf: e.self_deaf,
                    selfVideo: e.self_video || !1,
                    suppress: e.suppress,
                    selfStream: e.self_stream || !1,
                    requestToSpeakTimestamp: e.request_to_speak_timestamp ?? null,
                    discoverable: e.discoverable ?? !0,
                    connectedAt: e.connected_at,
                })),
            });
    }),
    ez(["CALL_UPDATE"], (e) => {
        eQ({
            type: "CALL_UPDATE",
            channelId: e.channel_id,
            messageId: e.message_id,
            region: e.region,
            ongoingRings: Z(e.ongoing_rings),
        });
    }),
    ez(["CALL_DELETE"], (e) => {
        eQ({ type: "CALL_DELETE", channelId: e.channel_id, unavailable: e.unavailable });
    }),
    ez(["OAUTH2_TOKEN_CREATE"], (e) => {
        eQ({ type: "OAUTH2_TOKEN_CREATE", id: e.id, scopes: e.scopes, application: e.application });
    }),
    ez(["OAUTH2_TOKEN_DELETE"], (e) => {
        eQ({ type: "OAUTH2_TOKEN_DELETE", id: e.id, applicationId: e.application_id });
    }),
    ez(["OAUTH2_TOKEN_REVOKE"], (e) => {
        eQ({ type: "OAUTH2_TOKEN_REVOKE", accessToken: e.access_token });
    }),
    ez(["RECENT_MENTION_DELETE"], (e) => {
        eQ({ type: "RECENT_MENTION_DELETE", id: e.message_id });
    }),
    ez(["SAVED_MESSAGE_CREATE"], (e) => {
        eQ({ type: "SAVED_MESSAGE_CREATE", savedMessage: (0, e_.iz)(e), messages: (0, e_.wX)([e]) });
    }),
    ez(["SAVED_MESSAGE_DELETE"], (e) => {
        eQ({ type: "SAVED_MESSAGE_DELETE", savedMessageData: (0, e_.x6)(e) });
    }),
    ez(["FRIEND_SUGGESTION_CREATE"], (e) => {
        eQ({ type: "FRIEND_SUGGESTION_CREATE", suggestion: e });
    }),
    ez(["FRIEND_SUGGESTION_DELETE"], (e) => {
        eQ({ type: "FRIEND_SUGGESTION_DELETE", suggestedUserId: e.suggested_user_id });
    }),
    ez(["WEBHOOKS_UPDATE"], (e) => {
        eQ({ type: "WEBHOOKS_UPDATE", guildId: e.guild_id, channelId: e.channel_id });
    }),
    ez(["MESSAGE_REACTION_ADD", "MESSAGE_REACTION_REMOVE"], (e, t) => {
        e.type === el.v6.SOUND ||
            (el.H2.has(e.type) &&
                eQ({
                    type: t,
                    channelId: e.channel_id,
                    messageId: e.message_id,
                    userId: e.user_id,
                    emoji: e.emoji,
                    colors: e.burst_colors,
                    reactionType: e.type,
                    messageAuthorId: e.message_author_id,
                }));
    }),
    ez(["MESSAGE_POLL_VOTE_ADD", "MESSAGE_POLL_VOTE_REMOVE"], (e, t) => {
        eQ({
            type: "MESSAGE_POLL_VOTE_ADD" === t ? "MESSAGE_REACTION_ADD" : "MESSAGE_REACTION_REMOVE",
            channelId: e.channel_id,
            messageId: e.message_id,
            userId: e.user_id,
            emoji: { id: e.answer_id, name: "" },
            reactionType: el.v6.VOTE,
        });
    }),
    ez(["MESSAGE_POLL_VOTE_ADD_MANY"], (e) => {
        eQ({
            type: "MESSAGE_REACTION_ADD_MANY",
            channelId: e.channel_id,
            messageId: e.message_id,
            reactions: e.votes.map((e) => ({ ...e, emoji: { id: e.answer_id, name: "" }, reactionType: el.v6.VOTE })),
        });
    }),
    ez(["MESSAGE_REACTION_REMOVE_ALL"], (e) => {
        eQ({ type: "MESSAGE_REACTION_REMOVE_ALL", channelId: e.channel_id, messageId: e.message_id });
    }),
    ez(["MESSAGE_REACTION_REMOVE_EMOJI"], (e) => {
        eQ({ type: "MESSAGE_REACTION_REMOVE_EMOJI", channelId: e.channel_id, messageId: e.message_id, emoji: e.emoji });
    }),
    ez(["MESSAGE_REACTION_ADD_MANY"], (e) => {
        eQ({
            type: "MESSAGE_REACTION_ADD_MANY",
            channelId: e.channel_id,
            messageId: e.message_id,
            reactions: e.reactions,
        });
    }),
    ez(["PAYMENT_UPDATE"], (e) => {
        eQ({ type: "PAYMENT_UPDATE", payment: e });
    }),
    ez(["ORDER_UPDATE"], (e) => {
        eQ({ type: "ORDER_UPDATE", orderId: e.order_id, revision: e.revision });
    }),
    ez(["ENTITLEMENT_CREATE", "ENTITLEMENT_UPDATE", "ENTITLEMENT_DELETE"], (e, t) => {
        eQ({ type: t, entitlement: e });
    }),
    ez(["USER_PAYMENT_SOURCES_UPDATE"], () => {
        (eQ({ type: "USER_PAYMENT_SOURCES_UPDATE" }), (0, ef.f)() && (n(669815).$o(), q.jv(eS.A.getFetchedSKUIDs())));
    }),
    ez(["USER_SUBSCRIPTIONS_UPDATE"], () => {
        (Q.rQ(), (0, ef.f)() && n(669815).hP());
    }),
    ez(["WISHLIST_ITEM_PURCHASED"], (e) => {
        eQ({ type: "WISHLIST_ITEM_PURCHASED", recipientId: e.recipient_id, skuId: e.sku_id });
    }),
    ez(["USER_BADGE_STATE_UPDATE"], (e) => {
        n(682618).o0(e.badge_id);
    }),
    ez(["USER_PREMIUM_GUILD_SUBSCRIPTION_SLOT_CREATE"], (e) => {
        eQ({
            type: "GUILD_BOOST_SLOT_CREATE",
            guildBoostSlot: eI.A.createFromServer(e, eN.A.getSubscriptionById(e.subscription_id)),
        });
    }),
    ez(["USER_PREMIUM_GUILD_SUBSCRIPTION_SLOT_UPDATE"], (e) => {
        eQ({
            type: "GUILD_BOOST_SLOT_UPDATE",
            guildBoostSlot: eI.A.createFromServer(e, eN.A.getSubscriptionById(e.subscription_id)),
        });
    }),
    ez(["BILLING_POPUP_BRIDGE_CALLBACK"], (e) => {
        eQ({
            type: "BILLING_POPUP_BRIDGE_CALLBACK",
            paymentSourceType: e.payment_source_type,
            state: e.state,
            path: e.path,
            query: e.query,
        });
    }),
    ez(["USER_PAYMENT_BROWSER_CHECKOUT_DONE"], (e) => {
        eQ({
            type: "USER_PAYMENT_BROWSER_CHECKOUT_DONE",
            loadId: e.load_id,
            skuId: e.sku_id,
            skuSubscriptionPlanId: e.sku_subscription_plan_id,
        });
    }),
    ez(["USER_PAYMENT_CLIENT_ADD"], (e) => {
        (0, eC.D)().then((t) => {
            let n = e.purchase_token_hash;
            n === t && eQ({ type: "USER_PAYMENT_CLIENT_ADD", purchaseTokenHash: n, expiresAt: e.expires_at });
        });
    }),
    ez(["GUILD_MEMBER_LIST_UPDATE"], (e) => {
        a.Ay.Emitter.batched(() => {
            function t(t) {
                if (null == t.member) return;
                let { member: n } = t;
                if ((eJ(e.guild_id, n.user, n), null == n.presence)) return;
                let { presence: i } = n;
                e3(e2(i, e.guild_id));
            }
            (e.ops.forEach((e) => {
                switch (e.op) {
                    case "SYNC":
                        e.items.forEach(t);
                        break;
                    case "UPDATE":
                    case "INSERT":
                        t(e.item);
                }
            }),
                eB.A.flush(),
                eQ({
                    type: "GUILD_MEMBER_LIST_UPDATE",
                    guildId: e.guild_id,
                    id: e.id,
                    ops: e.ops,
                    groups: e.groups,
                    memberCount: e.member_count,
                    onlineCount: e.online_count,
                }));
        });
    }),
    ez(["GIFT_CODE_UPDATE"], (e) => {
        eQ({ type: "GIFT_CODE_UPDATE", uses: e.uses, code: e.code });
    }),
    ez(["GIFT_CODE_CREATE"], (e) => {
        eQ({ type: "GIFT_CODE_CREATE", giftCode: e });
    }),
    ez(["LIBRARY_APPLICATION_UPDATE"], (e) => {
        eQ({ type: "LIBRARY_APPLICATION_UPDATE", libraryApplication: e });
    }),
    ez(["STREAM_CREATE"], (e) => {
        eQ({
            type: "STREAM_CREATE",
            streamKey: e.stream_key,
            region: e.region,
            viewerIds: e.viewer_ids,
            rtcServerId: e.rtc_server_id,
            rtcChannelId: e.rtc_channel_id,
            paused: e.paused,
        });
    }),
    ez(["STREAM_SERVER_UPDATE"], (e) => {
        eQ({ type: "STREAM_SERVER_UPDATE", streamKey: e.stream_key, endpoint: e.endpoint, token: e.token });
    }),
    ez(["STREAM_UPDATE"], (e) => {
        eQ({
            type: "STREAM_UPDATE",
            streamKey: e.stream_key,
            region: e.region,
            viewerIds: e.viewer_ids,
            paused: e.paused,
        });
    }),
    ez(["STREAM_DELETE"], (e) => {
        eQ({ type: "STREAM_DELETE", streamKey: e.stream_key, unavailable: e.unavailable, reason: e.reason });
    }),
    ez(["GENERIC_PUSH_NOTIFICATION_SENT"], (e) => {
        eQ({
            type: "GENERIC_PUSH_NOTIFICATION_SENT",
            title: e.title,
            body: e.body,
            trackingType: e.tracking_type,
            icon: e.icon,
            route: e.route,
            tag: e.tag,
        });
    }),
    ez(["REACTION_NOTIFICATION_SENT"], (e) => {
        eQ({
            type: "REACTION_NOTIFICATION_SENT",
            route: e.route,
            message: e.message,
            emoji: e.emoji,
            reactorUserId: e.reactor_user_id,
            title: e.title,
            body: e.body,
            trackingType: e.tracking_type,
            icon: e.icon,
        });
    }),
    ez(["NOTIFICATION_CENTER_ITEM_CREATE"], (e) => {
        eQ({ type: "NOTIFICATION_CENTER_ITEM_CREATE", item: e });
    }),
    ez(["NOTIFICATION_CENTER_ITEM_DELETE"], (e) => {
        eQ({ type: "NOTIFICATION_CENTER_ITEM_DELETE", id: e.id });
    }),
    ez(["NOTIFICATION_CENTER_ITEMS_ACK"], (e) => {
        eQ({ type: "NOTIFICATION_CENTER_ITEMS_ACK", ids: [e.id], optimistic: !1 });
    }),
    ez(["NOTIFICATION_CENTER_ITEM_COMPLETED"], (e) => {
        eQ({ type: "NOTIFICATION_CENTER_ITEM_COMPLETED", item_enum: e.item_enum });
    }),
    ez(["QUESTS_USER_STATUS_UPDATE"], (e) => {
        eQ({ type: "QUESTS_USER_STATUS_UPDATE", user_status: e.user_status });
    }),
    ez(["ORBS_ARCADE_GAME_STATE_UPDATE"], (e) => {
        eQ({ type: "ORBS_ARCADE_GAME_STATE_UPDATE", game_id: e.game_id, game_state: e.game_state });
    }),
    ez(["QUESTS_USER_COMPLETION_UPDATE"], (e) => {
        eQ({ type: "QUESTS_USER_COMPLETION_UPDATE", quest_enrollment_blocked_until: e.quest_enrollment_blocked_until });
    }),
    ez(["QUEST_PREVIEW_UPDATE"], (e) => {
        eQ({ type: "QUEST_PREVIEW_UPDATE", quest_id: e.quest_id });
    }),
    ez(["APPLICATION_COMMAND_PERMISSIONS_UPDATE"], (e, t) => {
        eQ({ type: t, guildId: e.guild_id });
    }),
    ez(["GUILD_APPLICATION_COMMAND_INDEX_UPDATE"], (e) => {
        eQ({ type: "GUILD_APPLICATION_COMMAND_INDEX_UPDATE", guildId: e.guild_id, version: e.version });
    }),
    ez(["GUILD_JOIN_REQUEST_CREATE"], (e) => {
        eQ({ type: "GUILD_JOIN_REQUEST_CREATE", request: e.request, status: e.status, guildId: e.guild_id });
    }),
    ez(["GUILD_JOIN_REQUEST_UPDATE"], (e) => {
        eQ({ type: "GUILD_JOIN_REQUEST_UPDATE", request: e.request, status: e.status, guildId: e.guild_id });
    }),
    ez(["GUILD_JOIN_REQUEST_DELETE"], (e) => {
        eQ({ type: "GUILD_JOIN_REQUEST_DELETE", id: e.id, userId: e.user_id, guildId: e.guild_id });
    }),
    ez(["INTERACTION_CREATE"], (e) => {
        eQ({ type: "INTERACTION_CREATE", interactionId: e.id, nonce: e.nonce });
    }),
    ez(["INTERACTION_SUCCESS"], (e) => {
        eQ({ type: "INTERACTION_SUCCESS", interactionId: e.id, nonce: e.nonce });
    }),
    ez(["INTERACTION_FAILURE"], (e) => {
        eQ({ type: "INTERACTION_FAILURE", interactionId: e.id, nonce: e.nonce, reasonCode: e.reason_code });
    }),
    ez(["APPLICATION_COMMAND_AUTOCOMPLETE_RESPONSE"], (e) => {
        eQ({ type: "APPLICATION_COMMAND_AUTOCOMPLETE_RESPONSE", choices: e.choices, nonce: e.nonce });
    }),
    ez(["INTERACTION_MODAL_CREATE"], (e) => {
        eQ({
            type: "INTERACTION_MODAL_CREATE",
            id: e.id,
            channelId: e.channel_id,
            customId: e.custom_id,
            application: e.application,
            title: e.title,
            components: (0, es.ZV)(e.components),
            nonce: e.nonce,
            resolved: e.resolved,
        });
    }),
    ez(["INTERACTION_IFRAME_MODAL_CREATE"], (e) => {
        eQ({
            type: "INTERACTION_IFRAME_MODAL_CREATE",
            id: e.id,
            channelId: e.channel_id,
            customId: e.custom_id,
            application: e.application,
            title: e.title,
            iframePath: e.iframe_path,
            modalSize: e.modal_size,
            nonce: e.nonce,
        });
    }),
    ez(["STAGE_INSTANCE_CREATE"], (e) => {
        eQ({ type: "STAGE_INSTANCE_CREATE", instance: e });
    }),
    ez(["STAGE_INSTANCE_UPDATE"], (e) => {
        eQ({ type: "STAGE_INSTANCE_UPDATE", instance: e });
    }),
    ez(["STAGE_INSTANCE_DELETE"], (e) => {
        eQ({ type: "STAGE_INSTANCE_DELETE", instance: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_CREATE"], (e) => {
        eQ({ type: "GUILD_SCHEDULED_EVENT_CREATE", guildScheduledEvent: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_UPDATE"], (e) => {
        eQ({ type: "GUILD_SCHEDULED_EVENT_UPDATE", guildScheduledEvent: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_DELETE"], (e) => {
        eQ({ type: "GUILD_SCHEDULED_EVENT_DELETE", guildScheduledEvent: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_EXCEPTION_CREATE"], (e) => {
        eQ({ type: "GUILD_SCHEDULED_EVENT_EXCEPTION_CREATE", eventException: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_EXCEPTION_UPDATE"], (e) => {
        eQ({ type: "GUILD_SCHEDULED_EVENT_EXCEPTION_UPDATE", eventException: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_EXCEPTION_DELETE"], (e) => {
        eQ({ type: "GUILD_SCHEDULED_EVENT_EXCEPTION_DELETE", eventException: e });
    }),
    ez(["GUILD_SCHEDULED_EVENT_USER_ADD"], (e) => {
        eQ({
            type: "GUILD_SCHEDULED_EVENT_USER_ADD",
            userId: e.user_id,
            guildId: e.guild_id,
            guildEventId: e.guild_scheduled_event_id,
            guildEventExceptionId: e.guild_scheduled_event_exception_id,
            response: e.response,
        });
    }),
    ez(["GUILD_SCHEDULED_EVENT_USER_REMOVE"], (e) => {
        eQ({
            type: "GUILD_SCHEDULED_EVENT_USER_REMOVE",
            userId: e.user_id,
            guildId: e.guild_id,
            guildEventId: e.guild_scheduled_event_id,
            guildEventExceptionId: e.guild_scheduled_event_exception_id,
            response: e.response,
        });
    }),
    ez(["GUILD_DIRECTORY_ENTRY_CREATE"], (e) => {
        eQ({ type: "GUILD_DIRECTORY_ENTRY_CREATE", channelId: e.directory_channel_id, entry: e });
    }),
    ez(["GUILD_DIRECTORY_ENTRY_UPDATE"], (e) => {
        eQ({ type: "GUILD_DIRECTORY_ENTRY_UPDATE", channelId: e.directory_channel_id, entry: e });
    }),
    ez(["GUILD_DIRECTORY_ENTRY_DELETE"], (e) => {
        eQ({ type: "GUILD_DIRECTORY_ENTRY_DELETE", channelId: e.directory_channel_id, guildId: e.entity_id });
    }),
    ez(["AUTO_MODERATION_MENTION_RAID_DETECTION"], (e) => {
        eQ({
            type: "AUTO_MODERATION_MENTION_RAID_DETECTION",
            guildId: e.guild_id,
            decisionId: e.decision_id,
            suspiciousMentionActivityUntil: e.suspicious_mention_activity_until,
        });
    }),
    ez(["AUTO_MODERATION_CONTENT_DELETED"], (e) => {
        eQ({
            type: "AUTO_MODERATION_CONTENT_DELETED",
            guildId: e.guild_id,
            channelId: e.channel_id,
            notice: e.notice,
            message: e.message,
            thread: e.thread,
        });
    }),
    ez(["VOICE_CHANNEL_EFFECT_SEND"], (e) => {
        eQ({
            type: "VOICE_CHANNEL_EFFECT_SEND",
            emoji: e.emoji,
            channelId: e.channel_id,
            userId: e.user_id,
            animationType: e.animation_type,
            animationId: e.animation_id,
            soundId: e.sound_id,
            soundVolume: e.sound_volume,
            soundName: e.name,
            sourceGuildId: e.source_guild_id,
            isEcho: e.is_echo,
            authorId: e.author_id,
        });
    }),
    ez(["CLIPS_REMOTE_TRIGGER"], (e) => {
        eQ({
            type: "CLIPS_REMOTE_TRIGGER",
            userId: e.user_id,
            applicationId: e.application_id,
            partyId: e.party_id ?? null,
            remoteClipId: e.remote_clip_id,
        });
    }),
    ez(["REMOTE_COMMAND"], (e) => {
        let t = e?.from_session_id;
        "string" == typeof t && t !== h.default.getSessionId() && eQ({ type: "REMOTE_COMMAND_RECEIVED", payload: e });
    }),
    ez(["GUILD_SOUNDBOARD_SOUND_CREATE"], (e) => {
        eQ({
            type: "GUILD_SOUNDBOARD_SOUND_CREATE",
            sound: {
                guildId: e.guild_id,
                name: e.name,
                soundId: e.sound_id,
                user: new ep.A(e.user),
                userId: e.user_id,
                volume: e.volume,
                emojiId: e.emoji_id,
                emojiName: e.emoji_name,
                available: e.available,
            },
        });
    }),
    ez(["GUILD_SOUNDBOARD_SOUND_UPDATE"], (e) => {
        eQ({
            type: "GUILD_SOUNDBOARD_SOUND_UPDATE",
            sound: {
                guildId: e.guild_id,
                name: e.name,
                soundId: e.sound_id,
                user: new ep.A(e.user),
                userId: e.user_id,
                volume: e.volume,
                emojiId: e.emoji_id,
                emojiName: e.emoji_name,
                available: e.available,
            },
        });
    }),
    ez(["GUILD_SOUNDBOARD_SOUND_DELETE"], (e) => {
        eQ({ type: "GUILD_SOUNDBOARD_SOUND_DELETE", guildId: e.guild_id, soundId: e.sound_id });
    }),
    ez(["GUILD_SOUNDBOARD_SOUNDS_UPDATE"], (e) => {
        eQ({
            type: "GUILD_SOUNDBOARD_SOUNDS_UPDATE",
            guildId: e.guild_id,
            soundboardSounds: e.soundboard_sounds.map((t) => ({
                name: t.name,
                soundId: t.sound_id,
                emojiName: t.emoji_name,
                emojiId: t.emoji_id,
                userId: t.user_id,
                volume: t.volume,
                available: t.available,
                guildId: e.guild_id,
            })),
        });
    }),
    eX(
        ["EMBEDDED_ACTIVITY_UPDATE_V2"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({
                type: "EMBEDDED_ACTIVITY_UPDATE_V2",
                instance: {
                    application_id: e.application_id,
                    launch_id: e.launch_id,
                    composite_instance_id: e.composite_instance_id,
                    location: e.location,
                    participants: e.participants ?? [],
                    content_classification: e.content_classification,
                },
            });
        },
    ),
    ez(["AUTH_SESSION_CHANGE"], (e) => {
        eQ({ type: "AUTH_SESSION_CHANGE", authSessionIdHash: e.auth_session_id_hash });
    }),
    ez(["USER_CONNECTIONS_LINK_CALLBACK"], (e) => {
        eQ({
            type: "USER_CONNECTIONS_LINK_CALLBACK",
            provider: e.provider,
            callbackCode: e.callback_code,
            callbackState: e.callback_state,
        });
    }),
    ez(["USER_CONNECTIONS_CALLBACK"], (e) => {
        eQ({
            type: "USER_CONNECTIONS_CALLBACK",
            provider: e.provider,
            code: e.code,
            state: e.state,
            openid_params: e.openid_params,
        });
    }),
    ez(["DELETED_ENTITY_IDS"], (e) => {
        eQ({ type: "DELETED_ENTITY_IDS", ...e });
    }),
    eX(
        ["CHANNEL_SYNC"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            (e.integrity_check ||
                e.channels.forEach((e) => {
                    ej.add(e);
                }),
                eQ({
                    type: "CHANNEL_SYNC",
                    guild_id: e.guild_id,
                    channels: e.channels,
                    integrity_check: e.integrity_check,
                }));
        },
    ),
    ez(["CONSOLE_COMMAND_UPDATE"], (e) => {
        eQ({ type: "CONSOLE_COMMAND_UPDATE", id: e.id, result: e.result, error: e.error });
    }),
    eX(
        ["PASSIVE_UPDATE_V2"],
        (e) => p.D.loadGuildIds([e.guild_id]),
        (e) => {
            eQ({
                type: "PASSIVE_UPDATE_V2",
                guildId: e.guild_id,
                members: e.updated_members,
                channels: e.updated_channels.map((e) => ({
                    id: e.id,
                    lastMessageId: e.last_message_id,
                    lastPinTimestamp: e.last_pin_timestamp,
                })),
                voiceStates: e.updated_voice_states.map((e) => ({
                    channelId: e.channel_id,
                    deaf: e.deaf || !1,
                    mute: e.mute || !1,
                    requestToSpeakTimestamp: e.request_to_speak_timestamp ?? null,
                    selfDeaf: e.self_deaf || !1,
                    selfMute: e.self_mute || !1,
                    selfStream: e.self_stream || !1,
                    selfVideo: e.self_video || !1,
                    sessionId: e.session_id,
                    suppress: e.suppress,
                    userId: e.user_id,
                    discoverable: e.discoverable ?? !0,
                    connectedAt: e.connected_at,
                })),
                removedVoiceStateUsers: e.removed_voice_states,
            });
        },
    ),
    ez(["CREATOR_MONETIZATION_RESTRICTIONS_UPDATE"], (e) => {
        eQ({
            type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS_SUCCESS",
            guildId: e.guild_id,
            restrictions: e.restrictions,
        });
    }),
    ez(["BILLING_REFERRAL_TRIAL_OFFER_UPDATE"], (e) => {
        eQ({
            type: "BILLING_REFERRAL_TRIAL_OFFER_UPDATE",
            userTrialOfferId: e.user_trial_offer_id,
            recipientId: e.recipient_id,
        });
    }),
    ez(["LAST_MESSAGES"], (e) => {
        eQ({ type: "MESSAGE_PREVIEWS_LOADED", guildId: e.guild_id, messages: e.messages });
    }),
    ez(["AUTHENTICATOR_UPDATE"], (e) => {
        eQ({ type: "AUTHENTICATOR_UPDATE", credential: e });
    }),
    ez(["AUTHENTICATOR_CREATE"], (e) => {
        eQ({ type: "AUTHENTICATOR_CREATE", credential: e });
    }),
    ez(["AUTHENTICATOR_DELETE"], (e) => {
        eQ({ type: "AUTHENTICATOR_DELETE", credential: e });
    }),
    ez(["NOTIFICATION_SETTINGS_UPDATE"], (e) => {
        let t = e?.declarative_settings_proto == null ? void 0 : ec(e.declarative_settings_proto);
        eQ({ type: "NOTIFICATION_SETTINGS_UPDATE", settings: { flags: e.flags, declarativeSettings: t } });
    }),
    ez(["CONVERSATION_SUMMARY_UPDATE"], (e) => {
        eQ({ type: "CONVERSATION_SUMMARY_UPDATE", ...e });
    }),
    ez(["PREMIUM_MARKETING_PREVIEW"], (e) => {
        eQ({ type: "PREMIUM_MARKETING_PREVIEW", data: e });
    }),
    ez(["USER_APPLICATION_UPDATE"], (e) => {
        eQ({ type: "USER_APPLICATION_UPDATE", applicationId: e.application_id });
    }),
    ez(["USER_APPLICATION_REMOVE"], (e) => {
        eQ({ type: "USER_APPLICATION_REMOVE", applicationId: e.application_id });
    }),
    ez(["DM_SETTINGS_UPSELL_SHOW"], (e) => {
        eQ({ type: "DM_SETTINGS_UPSELL_SHOW", guildId: e.guild_id });
    }),
    ez(["CONTENT_INVENTORY_INBOX_STALE"], (e) => {
        eQ({ type: "CONTENT_INVENTORY_INBOX_STALE", refreshAfterMs: e.refresh_after_ms });
    }),
    ez(["VIRTUAL_CURRENCY_BALANCE_UPDATE"], (e) => {
        eQ({ type: "VIRTUAL_CURRENCY_BALANCE_UPDATE", balance: e.balance, totalRedeemed: e.total_redeemed });
    }),
    ez(["USER_DISCORD_ACHIEVEMENT_STATE_UPDATE"], (e) => {
        eQ({ type: "USER_DISCORD_ACHIEVEMENT_STATE_UPDATE", payload: e });
    }),
    ez(["WALLET_BALANCE_UPDATE"], (e) => {
        eQ({
            type: "WALLET_BALANCE_UPDATE",
            paymentSourceId: e.payment_source_id,
            balance: e.balance,
            currency: e.currency,
        });
    }),
    ez(["GUILD_POWERUP_ENTITLEMENTS_CREATE", "GUILD_POWERUP_ENTITLEMENTS_DELETE"], (e, t) => {
        eQ({ type: t, guildId: e.guild_id, entitlements: e.entitlements });
    }),
    ez(["GAME_SERVER_CREATE", "GAME_SERVER_UPDATE"], (e, t) => {
        eQ({ type: t, guildId: e.guild_id, gameServer: e.game_server });
    }),
    ez(["GAME_SERVER_DELETE"], (e, t) => {
        eQ({ type: t, guildId: e.guild_id, gameServerId: e.game_server_id });
    }),
    ez(["GUILD_APPLIED_BOOSTS_UPDATE"], (e, t) => {
        eQ({ type: t, guildId: e.guild_id });
    }),
    ez(["USER_APPLICATION_IDENTITY_UPDATE"], (e, t) => {
        eQ({
            type: t,
            user_id: e.user_id,
            application_id: e.application_id,
            username: e.username,
            avatar_hash: e.avatar_hash,
            metadata: e.metadata,
        });
    }),
    ez(["USER_APPLICATION_IDENTITY_REMOVE"], (e, t) => {
        eQ({ type: t, user_id: e.user_id, application_id: e.application_id });
    }),
    ez(["SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_RESPONSE"], (e) => {
        eQ({
            type: "SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_RESPONSE",
            interactionId: e.interaction_id,
            applicationId: e.application_id,
            skuId: e.sku_id,
            recipientId: e.recipient_id,
            eligible: e.eligible,
            ineligibleReason: e.ineligible_reason,
        });
    }),
    ez(["GUILD_ROOM_CONNECT"], (e, t) => {
        eQ({ type: t, room: (0, er.S)(e) });
    }),
    ez(["GUILD_ROOM_DISCONNECT"], (e, t) => {
        eQ({ type: t, userId: e.user_id, roomId: e.room_id });
    }),
    ez(["GUILD_ROOM_UPDATE"], (e, t) => {
        eQ({ type: t, room: (0, er.S)(e) });
    }),
    ez(["GUILD_OFFICIAL_GAME_APPLICATIONS_UPDATE"], (e, t) => {
        eQ({ type: t, gameApplicationIds: e.game_application_ids, guildId: e.guild_id });
    }),
    ez(["MESSAGE_REQUEST_NOTIFICATION_SENT"], (e) => {
        eQ({
            type: "MESSAGE_REQUEST_NOTIFICATION_SENT",
            triggeringUserId: e.triggering_user_id,
            numMutualGuilds: e.num_mutual_guilds,
        });
    }));
var e6 = n(355097),
    e5 = n(731854);
let e4 = window.DiscordNative;
Y.dispatcher.getDispatchHandler = function (e) {
    return e$[e];
};
let e8 = new c.A("ConnectionStore"),
    e7 = 0,
    e9 = null,
    te = !0,
    tt = null,
    tn = null;
function ti() {
    $.update();
}
function tr() {
    return ($.update(), !1);
}
function ta() {
    return (K.update(), !1);
}
function ts(e) {
    Y.isSessionEstablished() && Y.streamDelete(e);
}
class tl extends a.Ay.Store {
    static displayName = "GatewayConnectionStore";
    initialize() {
        (this.waitFor(f.A, h.default, I.A, p.A, m.Ay, _.A, g.A, T.A, S.Ay, N.A, C.A, A.A),
            this.syncWith([m.Ay], tr),
            this.syncWith([N.A], ta));
    }
    getSocket() {
        return Y;
    }
    isTryingToConnect() {
        return !Y.isClosed();
    }
    isConnected() {
        return Y.isSessionEstablished();
    }
    isConnectedOrOverlay() {
        return Y.isSessionEstablished() || __OVERLAY__;
    }
    lastTimeConnectedChanged() {
        return e7;
    }
}
let to = new tl(l.h, {
    START_SESSION: function () {
        return Y.isClosed()
            ? (e8.verbose("Socket is reconnecting because of starting new session"), Y.connect())
            : (e8.verbose("Socket is not reconnecting during a new session because it is not closed"), !1);
    },
    LOGIN_SUCCESS: function () {
        return (
            e8.verbose("session refresh dispatched", { isEstablished: Y.isSessionEstablished() }),
            !!Y.isSessionEstablished() && (Y.close(), Y.connect())
        );
    },
    LOGOUT: function (e) {
        (e.isSwitchingAccount && K.handleAccountSwitch(), e8.verbose("Closing socket because of logout"), Y.close());
    },
    CLEAR_CACHES: function (e) {
        return (
            e.resetSocket &&
                (Y.close(),
                Y.dispatcher.clear(),
                ((0, O.un)() && d.A.getState() === V.g6G.BACKGROUND && null == $.channelId) || (z.V(!1), Y.connect())),
            !1
        );
    },
    CONNECTION_OPEN: (e) => {
        !(async function (e) {
            ((e7 = Date.now()), (e9 = e.sessionId), K.handleConnectionOpen());
            let t = {},
                n = s.w.get("discord_update_restart_timestamp"),
                i = null != n && Date.now() - parseInt(n, 10) < 3e5;
            s.w.remove("discord_update_restart_timestamp");
            let r = S.Ay.getVoiceChannelId();
            if (null != r) {
                let e = s.w.get("discord_watchdog_restart_timestamp"),
                    n = null != e && Date.now() - parseInt(e, 10) < 6e4;
                if (
                    (s.w.remove("discord_watchdog_restart_timestamp"),
                    (!(
                        window?.performance?.getEntriesByType?.("navigation")?.[0]?.type === "reload" ||
                        n ||
                        i ||
                        (await e4?.processUtils?.getLastCrash?.())?.rendererCrashReason != null
                    ) &&
                        te) ||
                        0)
                )
                    (g.A.setLastSessionVoiceChannelId(null != r ? r : null), o.default.selectVoiceChannel(null));
                else {
                    let e = p.A.getChannel(r);
                    null != e && ((t = { guildId: e.getGuildId(), channelId: r }), (0, E.A)(r));
                }
            }
            ($.update(t, !0), (te = !1), (tn = null));
        })(e);
    },
    CONNECTION_RESUMED: function () {
        tn = null;
    },
    CONNECTION_CLOSED: function () {
        (e8.verbose("connection closed dispatched"), (e7 = Date.now()));
    },
    RTC_CONNECTION_STATE: function (e) {
        if ((e.context === e5.x.DEFAULT && e.state === V.S7L.RTC_CONNECTED && ti(), e.state !== V.S7L.DISCONNECTED))
            return !1;
        e.willReconnect && (null != e.streamKey ? Y.streamPing(e.streamKey) : Y.voiceServerPing());
    },
    VOICE_CHANNEL_SELECT: function (e) {
        return (
            $.update({ guildId: e.guildId, channelId: e.channelId }),
            (tn = e.lockVoiceStateForResume && null != e.channelId ? e.channelId : null),
            (0, O.un)() &&
                tt === V.g6G.BACKGROUND &&
                (null == e.channelId ? Y.close(!0) : Y.isClosed() && (z.V(!1), Y.connect())),
            !1
        );
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e;
        return t.reduce((e, t) => {
            if (h.default.getId() !== t.userId) return e;
            if (t.sessionId === e9) {
                if (null != tn)
                    return (e8.verbose("Ignoring voice state for own session due to VSU lock on channel:", tn), e);
                $.setState({ guildId: t.guildId, channelId: t.channelId });
            } else {
                if (t.guildId !== $.guildId) return e;
                $.setState({ guildId: null, channelId: null });
            }
            return !0;
        }, !1);
    },
    VOICE_SERVER_UPDATE: ti,
    GUILD_DELETE: function (e) {
        e.guild.id === $.guildId && $.setState({ guildId: null, channelId: null });
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e;
        t.id === $.channelId && $.setState({ guildId: null, channelId: null });
    },
    CALL_DELETE: function (e) {
        let { channelId: t } = e;
        if (t === $.channelId) {
            if (tn === t) return !1;
            $.setState({ guildId: null, channelId: null });
        }
    },
    APP_STATE_UPDATE: function (e) {
        return (
            (0, O.un)()
                ? (h.default.isAuthenticated() &&
                      (tt === V.g6G.INACTIVE && e.state === V.g6G.BACKGROUND && null == $.channelId
                          ? Y.close(!0)
                          : tt === V.g6G.BACKGROUND &&
                            e.state === V.g6G.ACTIVE &&
                            Y.isClosed() &&
                            (z.V(!1), Y.connect())),
                  (tt = e.state))
                : e.state === V.g6G.ACTIVE &&
                  (z.V(!1), h.default.isAuthenticated() && Y.resetBackoff("App state is active")),
            !1
        );
    },
    GUILD_MEMBERS_REQUEST: function (e) {
        return (
            Y.isSessionEstablished() &&
                ("userIds" in e
                    ? r()(e.userIds)
                          .chunk(100)
                          .forEach((t) => {
                              Y.requestGuildMembers(e.guildIds, {
                                  userIds: t,
                                  presences: !!e.presences,
                                  nonce: e.nonce,
                              });
                          })
                    : Y.requestGuildMembers(e.guildIds, { query: e.query, limit: e.limit, presences: !!e.presences })),
            !1
        );
    },
    GUILD_SEARCH_RECENT_MEMBERS: function (e) {
        let { guildId: t, query: n, continuationToken: i } = e;
        Y.isSessionEstablished() && Y.searchRecentMembers(t, { query: n, continuationToken: i });
    },
    GUILD_SUBSCRIPTIONS_FLUSH: function (e) {
        let { subscriptions: t } = e;
        return (Y.isSessionEstablished() && Y.updateGuildSubscriptions(t), !1);
    },
    CALL_CONNECT: function (e) {
        let { channelId: t } = e;
        return (Y.isSessionEstablished() && Y.callConnect(t), !1);
    },
    CALL_CONNECT_MULTIPLE: function (e) {
        let { channelIds: t } = e;
        return (
            Y.isSessionEstablished() &&
                t.forEach((e) => {
                    Y.callConnect(e);
                }),
            !1
        );
    },
    STREAM_CREATE: ti,
    STREAM_UPDATE_SETTINGS: ti,
    STREAM_START: function (e) {
        let { streamType: t, guildId: n, channelId: i } = e;
        if (Y.isSessionEstablished()) {
            let e = null != n ? p.A.getChannel(i)?.rtcRegion : I.A.getCall(i)?.region;
            Y.streamCreate(t, n, i, e ?? T.A.getPreferredRegion());
        }
        return (ti(), !1);
    },
    STREAM_WATCH: function (e) {
        let { streamKey: t, allowMultiple: n } = e;
        if (Y.isSessionEstablished()) {
            if (n);
            else {
                let e;
                ((e = C.A.getAllActiveStreamKeys().find((e) => (0, u.Iy)(e).ownerId === h.default.getId())),
                    C.A.getAllActiveStreamKeys()
                        .filter((t) => t !== e)
                        .forEach((e) => ts(e)));
            }
            Y.streamWatch(t);
        }
        return !1;
    },
    STREAM_STOP: function (e) {
        let { streamKey: t } = e;
        return (ts(t), ti(), !1);
    },
    STREAM_SET_PAUSED: function (e) {
        let { streamKey: t, paused: n } = e;
        Y.isSessionEstablished() && Y.streamSetPaused(t, n);
    },
    PUSH_NOTIFICATION_CLICK: function () {
        return (Y.expeditedHeartbeat(5e3, "user clicked on notification", !0), !1);
    },
    REQUEST_FORUM_UNREADS: function (e) {
        let { guildId: t, channelId: n, threads: i } = e;
        Y.requestForumUnreads(t, n, i);
    },
    REQUEST_SOUNDBOARD_SOUNDS: function (e) {
        let { guildIds: t } = e;
        Y.requestSoundboardSounds(t);
    },
    REMOTE_COMMAND: function (e) {
        let { sessionId: t, payload: n } = e;
        return (Y.isSessionEstablished() && Y.remoteCommand(t, n), !1);
    },
    RESET_SOCKET: function (e) {
        Y.connectionState !== R.A.WILL_RECONNECT && Y.resetSocketAndClearCacheOnError(e.args);
    },
    CLIPS_SETTINGS_UPDATE: ti,
    RUNNING_GAMES_CHANGE: ti,
    USER_SETTINGS_PROTO_UPDATE: function (e) {
        e.settings.type === e6.oD.PRELOADED_USER_SETTINGS &&
            e.settings.proto.clips?.allowVoiceRecording != null &&
            ti();
    },
    PASS_THE_CONTROLLER_UPDATE: ti,
});
