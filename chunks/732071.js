n(321073);
var i,
    r = n(635377),
    a = n.n(r),
    s = n(404598),
    l = n(439372),
    o = n(793574),
    d = n(129230),
    u = n(403362),
    c = n(652215),
    _ =
        (((i = {}).ANNOUNCEMENT = "announcement"),
        (i.APP_EMBED = "app_embed"),
        (i.OFFICIAL_MESSAGE = "official_message"),
        (i.VOICE_INVITE_EMBED = "voice_invite_embed"),
        (i.GAME_ORGANIZATION_INVITE_EMBED = "game_organization_invite_embed"),
        i);
function E(e) {
    return "voice_invite_embed" === e.type || "game_organization_invite_embed" === e.type
        ? `${e.messageId}-${e.inviteCode}-${e.type}`
        : `${e.messageId}-${e.type}`;
}
class f extends l.A {
    currentlyVisibleMessageTimers = {};
    viewsInCurrentChannel = new Set();
    recentViewTimes = new (a())({ max: 500, maxAge: 6e4 });
    batchBuffer = [];
    batchTimerId = null;
    actions = { CHANNEL_SELECT: () => this.handleChannelSelect() };
    handleMessageBecameVisible(e) {
        let t = E(e);
        if (null != this.currentlyVisibleMessageTimers[t] || this.viewsInCurrentChannel.has(t)) return;
        let n = this.recentViewTimes.get(t);
        if (null != n && Date.now() - n < 6e4) return;
        let i = setTimeout(() => {
            (delete this.currentlyVisibleMessageTimers[t],
                this.viewsInCurrentChannel.add(t),
                this.recentViewTimes.set(t, Date.now()),
                this.bufferViewTrack(e));
        }, 1e3);
        this.currentlyVisibleMessageTimers[t] = i;
    }
    handleMessageLostVisibility(e, t, n) {
        let i = null != n ? `${e}-${n}-${t}` : `${e}-${t}`,
            r = this.currentlyVisibleMessageTimers[i];
        null != r && (clearTimeout(r), delete this.currentlyVisibleMessageTimers[i]);
    }
    handleMessageListVisibilityChange(e, t) {
        for (let t of e) this.handleMessageBecameVisible(t);
        let n = Object.keys(this.currentlyVisibleMessageTimers);
        if (n.length > 0) {
            let i = new Set(e.map(E));
            for (let e of n) e.endsWith(`-${t}`) && !i.has(e) && this.clearTimer(e);
        }
    }
    clearTimer(e) {
        let t = this.currentlyVisibleMessageTimers[e];
        null != t && (clearTimeout(t), delete this.currentlyVisibleMessageTimers[e]);
    }
    handleChannelSelect() {
        for (let e of Object.values(this.currentlyVisibleMessageTimers)) clearTimeout(e);
        ((this.currentlyVisibleMessageTimers = {}), this.viewsInCurrentChannel.clear(), this.drainBuffer());
    }
    drainBuffer() {
        for (let e of this.batchBuffer) {
            let t = (function (e) {
                switch (e.type) {
                    case "announcement":
                        return {
                            event: c.HAw.ANNOUNCEMENT_MESSAGE_VIEWED,
                            properties: {
                                message_id: e.messageId,
                                channel_id: e.channelId,
                                guild_id: e.guildId,
                                source_channel_id: e.sourceChannelId,
                                source_guild_id: e.sourceGuildId,
                            },
                        };
                    case "app_embed":
                        return {
                            event: c.HAw.APP_EMBED_VIEWED,
                            properties: {
                                application_id: e.applicationId,
                                link_type: e.linkType,
                                message_id: e.messageId,
                                channel_id: e.channelId,
                                guild_id: e.guildId,
                            },
                        };
                    case "official_message":
                        return {
                            event: c.HAw.OFFICIAL_MESSAGE_VIEWED,
                            properties: { message_id: e.messageId, channel_id: e.channelId, guild_id: e.guildId },
                        };
                    case "voice_invite_embed":
                        return {
                            event: s.ImpressionNames.VOICE_INVITE_EMBED,
                            properties: {
                                impression_type: s.ImpressionTypes.VIEW,
                                invite_code: e.inviteCode,
                                invite_guild_id: e.inviteGuildId,
                                invite_channel_id: e.inviteChannelId,
                                invite_instance_id: e.inviteInstanceId,
                                has_active_stream: e.hasActiveStream,
                                location_stack: [o.A.INVITE_EMBED],
                            },
                        };
                    case "game_organization_invite_embed":
                        return {
                            event: s.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED,
                            properties: {
                                impression_type: s.ImpressionTypes.VIEW,
                                guild_id: e.guildId,
                                channel_id: e.channelId,
                                invite_code: e.inviteCode,
                                application_id: e.applicationId,
                                game_organization_id: e.gameOrganizationId,
                                linked_guild_id: e.linkedGuildId,
                                is_inviter: e.isInviter,
                                cta_state: e.ctaState,
                                character_mode: e.characterMode,
                                error_state: e.errorState,
                                error_code: e.errorCode,
                                status_code: e.statusCode,
                                location_stack: [o.A.GAME_ORGANIZATION_INVITE_EMBED],
                            },
                        };
                    default:
                        return (0, u.xb)(e);
                }
            })(e);
            d.default.track(t.event, t.properties);
        }
        ((this.batchBuffer = []),
            null != this.batchTimerId && (clearTimeout(this.batchTimerId), (this.batchTimerId = null)));
    }
    bufferViewTrack(e) {
        (this.batchBuffer.length >= 10 && this.drainBuffer(),
            this.batchBuffer.push(e),
            null == this.batchTimerId && (this.batchTimerId = setTimeout(() => this.drainBuffer(), 2e3)));
    }
}
let A = new f();
n.d(t, {}, { A: A, K: _ });
