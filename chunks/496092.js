var i = n(517846),
    r = n(620632),
    a = n(73153),
    s = n(597798),
    l = n(669700),
    o = n(976860),
    d = n(46653),
    c = n(661191),
    u = n(371794),
    _ = n(698441),
    E = n(955817),
    f = n(444092),
    A = n(794782),
    h = n(929267),
    I = n(988794),
    p = n(652215);
n.d(
    t,
    {},
    {
        default: {
            startEvent: (e, t) =>
                r.Bo.patch({
                    url: p.Rsh.GUILD_EVENT(t, e),
                    body: { status: I.XG.ACTIVE },
                    rejectWithError: (0, r.fT)(),
                }),
            endEvent: (e, t) =>
                r.Bo.patch({
                    url: p.Rsh.GUILD_EVENT(t, e),
                    body: { status: I.XG.COMPLETED },
                    rejectWithError: (0, r.fT)(),
                }),
            joinVoiceEvent(e, t) {
                (s.default.selectVoiceChannel(t), (0, o.pX)(p.BVt.CHANNEL(e, t)));
            },
            saveEvent(e, t, n) {
                let i = I.GW.has(t.entityType) ? t.channelId : null,
                    a = I.o_.has(t.entityType) ? t.entityMetadata : null,
                    s = null != t.image && !1 === /^data:/.test(t.image) ? void 0 : t.image,
                    l = {
                        name: t.name,
                        description: t.description,
                        image: s,
                        privacy_level: t.privacyLevel,
                        scheduled_start_time: t.scheduledStartTime,
                        scheduled_end_time: t.scheduledEndTime,
                        entity_type: t.entityType,
                        channel_id: i,
                        entity_metadata: a,
                        recurrence_rule: (0, A.RX)(t.recurrenceRule),
                    };
                return r.Bo.patch({ url: p.Rsh.GUILD_EVENT(n, e), body: l, rejectWithError: (0, r.fT)() });
            },
            createGuildEvent(e, t) {
                let n = {
                    name: e.name,
                    description: e.description,
                    image: e.image,
                    privacy_level: e.privacyLevel,
                    scheduled_start_time: e.scheduledStartTime,
                    scheduled_end_time: e.scheduledEndTime,
                    entity_type: e.entityType,
                    channel_id: e.channelId,
                    entity_metadata: e.entityMetadata,
                    recurrence_rule: (0, A.RX)(e.recurrenceRule),
                };
                return r.Bo.post({ url: p.Rsh.GUILD_EVENTS_FOR_GUILD(t), body: n, rejectWithError: (0, r.fT)() });
            },
            fetchGuildEvent(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                async function i() {
                    let { body: n } = await (0, u.aP)({ url: p.Rsh.GUILD_EVENT(e, t), rejectWithError: (0, r.fT)() });
                    return (a.h.dispatch({ type: "FETCH_GUILD_EVENT", guildScheduledEvent: n }), n);
                }
                return (0, f.bL)(
                    e,
                    t,
                    () =>
                        "foreground" === n.priority
                            ? i()
                            : (0, E.xJ)(() => {
                                  let e = _.Ay.getGuildScheduledEvent(t);
                                  return null != e ? Promise.resolve(e) : i();
                              }),
                    n,
                );
            },
            async fetchGuildEventsForGuild(e) {
                let t = { url: p.Rsh.GUILD_EVENTS_FOR_GUILD(e), rejectWithError: (0, r.fT)() },
                    { body: n } = await (0, u.aP)(t);
                return (a.h.dispatch({ type: "FETCH_GUILD_EVENTS_FOR_GUILD", guildId: e, guildScheduledEvents: n }), n);
            },
            async fetchGuildEventUserCounts(e, t, n) {
                let i = {
                        url: p.Rsh.GUILD_EVENT_USER_COUNTS(e, t),
                        query: { guild_scheduled_event_exception_ids: n },
                        rejectWithError: (0, r.fT)(),
                    },
                    {
                        body: { guild_scheduled_event_count: s, guild_scheduled_event_exception_counts: l },
                    } = await r.Bo.get(i),
                    o = { eventCount: s, recurrenceCounts: l };
                return (
                    a.h.dispatch({
                        type: "GUILD_SCHEDULED_EVENT_USER_COUNTS_FETCH_SUCCESS",
                        guildId: e,
                        eventId: t,
                        counts: o,
                    }),
                    o
                );
            },
            cancelGuildEvent: (e, t) =>
                r.Bo.patch({
                    url: p.Rsh.GUILD_EVENT(t, e),
                    body: { status: I.XG.CANCELED },
                    rejectWithError: (0, r.fT)(),
                }),
            deleteGuildEvent: (e, t) => r.Bo.del({ url: p.Rsh.GUILD_EVENT(t, e), rejectWithError: (0, r.fT)() }),
            async getGuildEventsForCurrentUser(e) {
                let { body: t } = await r.Bo.get({
                    url: p.Rsh.USER_GUILD_EVENTS,
                    query: { guild_ids: [e] },
                    rejectWithError: (0, r.fT)(),
                });
                a.h.dispatch({
                    type: "GUILD_SCHEDULED_EVENT_RSVPS_FETCH_SUCESS",
                    guildScheduledEventUsers: t,
                    guildId: e,
                });
            },
            async createRsvpForGuildEvent(e, t, n, s) {
                let o = d.default.getId(),
                    c = _.Ay.getRsvp(e, t, o);
                try {
                    a.h.dispatch({
                        type: "GUILD_SCHEDULED_EVENT_USER_ADD",
                        userId: o,
                        guildId: n,
                        guildEventId: e,
                        guildEventExceptionId: t,
                        response: s,
                    });
                    let d = await r.Bo.put({
                        url: p.Rsh.USER_GUILD_EVENT(n, e, t),
                        body: { response: s },
                        rejectWithError: (0, r.fT)(),
                    });
                    return (c?.response !== s && (0, l.hs)(i.w.EVENT_RSVPED), d);
                } catch (i) {
                    throw (
                        a.h.dispatch({
                            type: "GUILD_SCHEDULED_EVENT_USER_REMOVE",
                            userId: o,
                            guildId: n,
                            guildEventId: e,
                            guildEventExceptionId: t,
                            response: s,
                        }),
                        i
                    );
                }
            },
            async deleteRsvpForGuildEvent(e, t, n) {
                let i = d.default.getId(),
                    s = _.Ay.getRsvp(e, t, i);
                if (null != s)
                    try {
                        return (
                            a.h.dispatch({
                                type: "GUILD_SCHEDULED_EVENT_USER_REMOVE",
                                userId: i,
                                guildId: n,
                                guildEventId: e,
                                guildEventExceptionId: t,
                                response: s.response,
                            }),
                            await r.Bo.del({ url: p.Rsh.USER_GUILD_EVENT(n, e, t), rejectWithError: (0, r.fT)() })
                        );
                    } catch (r) {
                        throw (
                            a.h.dispatch({
                                type: "GUILD_SCHEDULED_EVENT_USER_ADD",
                                userId: i,
                                guildId: n,
                                guildEventId: e,
                                guildEventExceptionId: t,
                                response: s.response,
                            }),
                            r
                        );
                    }
            },
            async updateRsvp(e, t, n, i, r) {
                if (null != (0, h.TS)(e, t))
                    try {
                        (await this.deleteRsvpForGuildEvent(e, t, n), r?.());
                    } catch (e) {
                        r?.(e);
                    }
                else
                    try {
                        (await this.createRsvpForGuildEvent(e, t, n, i), r?.());
                    } catch (e) {
                        r?.(e);
                    }
            },
            async fetchUsersForGuildEvent(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100;
                if (null == e || null == n) return [];
                let s = await r.Bo.get({
                    url: p.Rsh.GUILD_EVENT_USERS(n, e, t),
                    query: { limit: i, with_member: !0 },
                    rejectWithError: (0, r.fT)(),
                });
                return (
                    a.h.dispatch({
                        type: "GUILD_SCHEDULED_EVENT_USERS_FETCH_SUCCESS",
                        guildEventId: e,
                        guildScheduledEventUsers: s.body,
                        guildId: n,
                        guildEventExceptionId: t,
                    }),
                    s.body.users
                );
            },
            createGuildEventException(e, t, n) {
                let {
                    original_scheduled_start_time: i,
                    scheduled_start_time: a,
                    scheduled_end_time: s,
                    is_canceled: l,
                } = e;
                return r.Bo.post({
                    url: p.Rsh.GUILD_EVENT_EXCEPTIONS(t, n),
                    body: {
                        original_scheduled_start_time: i,
                        scheduled_start_time: a,
                        scheduled_end_time: s,
                        is_canceled: l,
                    },
                    rejectWithError: (0, r.fT)(),
                });
            },
            updateGuildEventException(e, t, n, i) {
                let { scheduled_start_time: a, scheduled_end_time: s, is_canceled: l } = e;
                return r.Bo.patch({
                    url: p.Rsh.GUILD_EVENT_EXCEPTION(t, n, i),
                    body: { scheduled_start_time: a, scheduled_end_time: s, is_canceled: l },
                    rejectWithError: (0, r.fT)(),
                });
            },
            deleteGuildEventException: (e, t, n) =>
                r.Bo.del({ url: p.Rsh.GUILD_EVENT_EXCEPTION(e, t, n), rejectWithError: (0, r.fT)() }),
            deleteRecurrence(e, t, n, i) {
                if (null != i)
                    return this.updateGuildEventException(
                        {
                            scheduled_start_time: i.scheduled_start_time,
                            scheduled_end_time: i.scheduled_end_time,
                            is_canceled: !0,
                        },
                        e,
                        t,
                        n,
                    );
                {
                    let i = c.default.extractTimestamp(n);
                    return this.createGuildEventException(
                        { original_scheduled_start_time: new Date(i).toISOString(), is_canceled: !0 },
                        e,
                        t,
                    );
                }
            },
        },
    },
);
