(n(134528), n(947204));
var i = n(762555),
    r = n(696016);
function a(e) {
    return e.type === r.nQ.CLIP && !e.pending && !e.isCandidate && ("manual" === e.clipMethod || null != e.decision);
}
function s(e) {
    var t, n, a, s;
    let { start: l, end: o } = (0, i.H5)(e),
        d = (0, i.oZ)(e);
    return {
        id: e.id,
        session_id: e.clipsSessionId,
        pov_group_id: e.remoteClipId,
        is_distributed_pov: e.decision?.signal.type === r.Gy.DISTRIBUTED,
        title: e.name ?? e.applicationName,
        game: { name: e.applicationName, application_id: e.applicationId },
        created_at_ms: e.createdAt,
        sync_timestamp_ms: e.syncTimestamp,
        recording_duration_ms: e.length,
        duration_ms: o - l,
        thumbnail: e.thumbnail,
        playback_start_ms: l,
        playback_end_ms: o,
        participant_user_ids: [...e.users],
        speaking_events: (0, i.Kb)(e, !0).map((e) => {
            let { timestamp_ms: t, speaking: n } = e;
            return { user_id: n.user_id, timestamp_ms: t, speaking: (0, i.HC)(n.speaking_flags) };
        }),
        audio_events:
            null == d
                ? []
                : ((t = d.absoluteStart),
                  (n = d.absoluteEnd),
                  e.editMetadata?.voiceAudio === !1
                      ? []
                      : (e.audioEvents ?? []).flatMap((e) =>
                            e.endMs < t || e.startMs > n
                                ? []
                                : [
                                      {
                                          timestamp_ms: Math.max(t, Math.min(n, e.peakMs)) - t,
                                          type: e.type,
                                          start_ms: Math.max(t, e.startMs) - t,
                                          end_ms: Math.min(n, e.endMs) - t,
                                          user_id: e.userId,
                                      },
                                  ],
                        )),
        game_events:
            null == d
                ? []
                : ((a = d.absoluteStart),
                  (s = d.absoluteEnd),
                  e.timeline.flatMap((e) => {
                      let { timestamp: t, signal: n } = e;
                      return n.type !== r.Gy.GAME_EVENT || t < a || t > s
                          ? []
                          : [{ timestamp_ms: t - a, type: n.eventType, name: n.eventName, description: n.description }];
                  })),
        is_favorite: !0 === e.isFavorite,
        clip_method: e.clipMethod,
        decision: (function (e) {
            let { decision: t } = e;
            if (null == t) return;
            let { signal: n } = t;
            return {
                signal_type: n.type,
                importance: n.importance,
                score: n.type === r.Gy.GAME_EVENT ? n.score : void 0,
            };
        })(e),
        guild_id: e.guildId,
        channel_id: e.channelId,
        activity: e.activity,
        is_posted: !0 === e.isPosted,
        max_participants: e.max_n_participants,
    };
}
n.d(
    t,
    {},
    {
        EV: s,
        H0: function (e, t) {
            let n = t.limit ?? 20,
                i = Object.values(e)
                    .filter(
                        (e) =>
                            a(e) &&
                            (!0 !== t.favorites_only || !0 === e.isFavorite) &&
                            (null == t.guild_id || e.guildId === t.guild_id) &&
                            (null == t.application_id || e.applicationId === t.application_id) &&
                            (null == t.game_name || e.applicationName === t.game_name) &&
                            (null == t.created_after_ms || e.createdAt >= t.created_after_ms) &&
                            (null == t.created_before_ms || e.createdAt < t.created_before_ms) &&
                            (null == t.cursor ||
                                e.createdAt < t.cursor.created_at_ms ||
                                (e.createdAt === t.cursor.created_at_ms && e.id < t.cursor.id)),
                    )
                    .sort((e, t) =>
                        e.createdAt !== t.createdAt
                            ? t.createdAt - e.createdAt
                            : e.id < t.id
                              ? 1
                              : e.id > t.id
                                ? -1
                                : 0,
                    ),
                r = i.slice(0, n),
                l = r.at(-1);
            return {
                status: "ok",
                clips: r.map(s),
                next_cursor: i.length > n && null != l ? { created_at_ms: l.createdAt, id: l.id } : void 0,
            };
        },
        w4: a,
    },
);
