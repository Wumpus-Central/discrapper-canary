n.d(t, {
    Ay: () => G,
    Bk: () => U,
    fu: () => P,
    o2: () => M,
    Oj: () => k,
    ZD: () => F,
    ER: () => b,
    de: () => D,
    kZ: () => x,
});
var i,
    r,
    a,
    s,
    l,
    o,
    d,
    u = n(582128),
    c = (((i = {}).NICKNAME_UPDATE = "nickname_update"), (i.NICKNAME_RESET = "nickname_reset"), i),
    _ =
        (((r = {}).BLOCKED = "blocked"),
        (r.FLAGGED = "flagged"),
        (r.DELETED = "deleted"),
        (r.NOT_BLOCKED = "not_blocked"),
        r),
    E = (((a = {}).MODAL = "MODAL"), a),
    f =
        (((s = {}).RULE_NAME = "rule_name"),
        (s.CHANNEL_ID = "channel_id"),
        (s.DECISION_ID = "decision_id"),
        (s.KEYWORD = "keyword"),
        (s.KEYWORD_MATCHED_CONTENT = "keyword_matched_content"),
        (s.FLAGGED_MESSAGE_ID = "flagged_message_id"),
        (s.TIMEOUT_DURATION = "timeout_duration"),
        (s.QUARANTINE_USER = "quarantine_user"),
        (s.QUARANTINE_USER_ACTION = "quarantine_user_action"),
        (s.DECISION_REASON = "decision_reason"),
        (s.ALERT_ACTIONS_EXECUTION = "alert_actions_execution"),
        (s.QUARANTINE_EVENT = "quarantine_event"),
        (s.BLOCK_PROFILE_UPDATE_TYPE = "block_profile_update_type"),
        (s.VOICE_CHANNEL_STATUS_OUTCOME = "voice_channel_status_outcome"),
        (s.APPLICATION_NAME = "application_name"),
        (s.INTERACTION_USER_ID = "interaction_user_id"),
        (s.INTERACTION_CALLBACK_TYPE = "interaction_callback_type"),
        (s.DECISION_OUTCOME = "decision_outcome"),
        (s.GUILD_ROOM_NOTE_OUTCOME = "guild_room_note_outcome"),
        s),
    A = n(385244),
    h =
        (((l = {}).MESSAGE_SEND = "message_send"),
        (l.GUILD_JOIN = "guild_join"),
        (l.USERNAME_UPDATE = "username_update"),
        (l.CLAN_TAG_UPDATE = "clan_tag_update"),
        l),
    I =
        (((o = {}).BLOCK_PROFILE_UPDATE = "block_profile_update"),
        (o.QUARANTINE_USER = "quarantine_user"),
        (o.BLOCK_GUEST_JOIN = "block_guest_join"),
        o),
    p =
        (((d = {}).BIO = "bio"),
        (d.USERNAME = "username"),
        (d.NICKNAME = "nickname"),
        (d.GLOBAL_NAME = "display_name"),
        (d.CLAN_TAG = "clan_tag"),
        d),
    m = n(855986),
    g = n(47167),
    T = n(734057),
    S = n(576705),
    N = n(994500),
    C = n(287809),
    O = n(845625),
    R = n(615550),
    y = n(652215),
    L = n(146587);
function b(e) {
    return e.type === y.lAJ.AUTO_MODERATION_ACTION;
}
function D(e) {
    return e.embeds?.some((e) => {
        let { type: t } = e;
        return t === y.Auw.AUTO_MODERATION_NOTIFICATION;
    });
}
function v(e, t) {
    let [n] = e.embeds ?? [];
    if (null != n && (n.type === y.Auw.AUTO_MODERATION_MESSAGE || n.type === y.Auw.AUTO_MODERATION_NOTIFICATION))
        return n?.fields?.find((e) => {
            let { rawName: n } = e;
            return n === t;
        })?.rawValue;
}
function P(e, t) {
    let n,
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : y.FXj,
        r = arguments.length > 3 ? arguments[3] : void 0,
        a = arguments.length > 4 ? arguments[4] : void 0,
        s = null != t ? (0, g.m1)(t, C.default, N.A) : L.intl.string(L.t.J90oLW),
        l = (function (e) {
            let t = v(e, f.BLOCK_PROFILE_UPDATE_TYPE);
            if (null != t) return t;
        })(e),
        o = (function (e) {
            let t = v(e, f.QUARANTINE_USER_ACTION);
            if (null != t) return t;
        })(e),
        d = (function (e) {
            let t = v(e, f.QUARANTINE_EVENT);
            if (null != t) return t;
        })(e),
        u = (function (e) {
            let t = v(e, f.QUARANTINE_USER);
            if (null != t) return t;
        })(e),
        A = (function (e) {
            let t = v(e, f.DECISION_OUTCOME);
            if (null != t) return t;
        })(e),
        p = v(e, f.INTERACTION_CALLBACK_TYPE),
        m = v(e, f.APPLICATION_NAME);
    if (null != u) {
        let e = (function (e, t, n) {
            switch (t) {
                case I.BLOCK_PROFILE_UPDATE:
                    var i = e;
                    switch (i) {
                        case c.NICKNAME_UPDATE:
                            return L.intl.string(L.t.t98DPb);
                        case c.NICKNAME_RESET:
                            return L.intl.string(L.t["7u/rlU"]);
                        default:
                            return;
                    }
                case I.QUARANTINE_USER:
                    var r = n;
                    switch (r) {
                        case h.MESSAGE_SEND:
                            return L.intl.string(L.t.PmSMMS);
                        case h.GUILD_JOIN:
                            return L.intl.string(L.t.m9wWzo);
                        case h.USERNAME_UPDATE:
                            return L.intl.string(L.t.KNSkC6);
                        case h.CLAN_TAG_UPDATE:
                            return L.intl.string(L.t.qV4K6j);
                        default:
                            return;
                    }
                case I.BLOCK_GUEST_JOIN:
                    return L.intl.string(L.t.MrYeyS);
            }
        })(l, o, d);
        if (null != e) return e;
    }
    let T = S.A.can(y.xBc.VIEW_CHANNEL, t);
    n = null == t ? (e) => e : T ? i : y.FXj;
    let O = (function (e, t, n) {
        let i = v(e, f.VOICE_CHANNEL_STATUS_OUTCOME);
        if (null == i) return null;
        let r = "blocked" === i ? L.t.cLQrqz : L.t.bma6cs;
        return L.intl.format(r, { channelName: t, channelHook: n });
    })(e, s, i);
    if (null != O) return O;
    let R = (function (e, t, n) {
        let i = v(e, f.GUILD_ROOM_NOTE_OUTCOME);
        if (null == i) return null;
        let r = "blocked" === i ? L.t["9x7Jdd"] : L.t["srla2+"];
        return L.intl.format(r, { channelName: t, channelHook: n });
    })(e, s, i);
    return null != R
        ? R
        : null != m
          ? p === E.MODAL && null != a
              ? A !== _.BLOCKED
                  ? L.intl.format(L.t["4xL9Sk"], {
                        applicationName: m,
                        interactionUserHook: a,
                        integrationOwnerHook: r,
                    })
                  : L.intl.format(L.t.S3lNIT, { applicationName: m, interactionUserHook: a, integrationOwnerHook: r })
              : A !== _.BLOCKED
                ? L.intl.format(L.t.AXQufN, {
                      applicationName: m,
                      channelName: s,
                      channelHook: n,
                      integrationOwnerHook: r,
                  })
                : L.intl.format(L.t.s3tjMN, {
                      applicationName: m,
                      channelName: s,
                      channelHook: n,
                      integrationOwnerHook: r,
                  })
          : A !== _.BLOCKED
            ? L.intl.format(L.t.IZg0VQ, { channelName: s, channelHook: n })
            : L.intl.format(L.t.lOIOSK, { channelName: s, channelHook: n });
}
function M(e) {
    switch (e) {
        case p.NICKNAME:
            return L.intl.string(L.t["fkBQa/"]);
        case p.USERNAME:
            return L.intl.string(L.t.pJQVnr);
        case p.GLOBAL_NAME:
            return L.intl.string(L.t.V9eJ85);
        case p.CLAN_TAG:
            return L.intl.string(L.t.Rtum01);
        default:
            return L.intl.string(L.t.pJQVnr);
    }
}
function U(e) {
    let t = v(e, A.E.NOTIFICATION_TYPE),
        n = v(e, A.E.JOIN_ATTEMPTS),
        i = v(e, A.E.RAID_DATETIME),
        r = v(e, A.E.DMS_SENT),
        a = v(e, A.E.RAID_TYPE),
        s = v(e, A.E.RESOLVED_REASON),
        l = v(e, A.E.DECISION_ID),
        o = v(e, A.E.SUSPICIOUS_MENTION_ACTIVITY_UNTIL);
    return {
        notificationType: (null == t ? null : t) ?? void 0,
        joinAttempts: null != n ? parseInt(n) : void 0,
        raidDatetime: null != i ? new Date(i) : void 0,
        dmsSent: null != r ? parseInt(r) : void 0,
        raidType: null != a ? a : void 0,
        resolvedReason: null != s ? s : void 0,
        decisionId: null != l ? l : void 0,
        suspiciousMentionActivityUntil: null != o ? new Date(o) : void 0,
    };
}
function w(e) {
    let t = v(e, f.CHANNEL_ID),
        n = v(e, f.ALERT_ACTIONS_EXECUTION),
        i = (0, O.v)(n);
    return {
        content: (function (e) {
            let [t] = e.embeds ?? [];
            return t?.rawDescription ?? "";
        })(e),
        ruleName: v(e, f.RULE_NAME),
        decisionId: v(e, f.DECISION_ID),
        keyword: v(e, f.KEYWORD),
        keywordMatchedContent: v(e, f.KEYWORD_MATCHED_CONTENT),
        flaggedMessageId: v(e, f.FLAGGED_MESSAGE_ID),
        timeoutDuration: v(e, f.TIMEOUT_DURATION),
        quarantineType: v(e, f.QUARANTINE_USER),
        quarantineAction: v(e, f.QUARANTINE_USER_ACTION),
        decisionReason: v(e, f.DECISION_REASON),
        applicationName: v(e, f.APPLICATION_NAME),
        interactionUserId: v(e, f.INTERACTION_USER_ID),
        interactionCallbackType: v(e, f.INTERACTION_CALLBACK_TYPE),
        embedChannel: T.A.getChannel(t),
        embedChannelId: t,
        alertActionsExecution: i ?? void 0,
    };
}
function G(e) {
    let t = u.useMemo(() => w(e), [e]),
        n = (0, m.bG)([T.A], () => T.A.getChannel(t.embedChannelId), [t.embedChannelId]);
    return { ...t, embedChannel: n };
}
function x(e) {
    if (null == e) return null;
    let { alertActionsExecution: t } = w(e);
    return t ?? null;
}
function k(e) {
    if (null == e) return L.intl.string(L.t.Gh3A0O);
    switch (e) {
        case R.no.LEGITIMATE_ACTIVITY:
            return L.intl.string(L.t["riQ+HH"]);
        case R.no.DM_SPAM:
            return L.intl.string(L.t.j5V0ij);
        case R.no.JOIN_RAID:
            return L.intl.string(L.t.qhaRbG);
        default:
            return L.intl.string(L.t.GPg6JM);
    }
}
function F(e) {
    return v(e, A.E.ACTION_BY_USER_ID);
}
