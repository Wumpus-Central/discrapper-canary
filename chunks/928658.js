var i = n(149468),
    r = n(446600),
    a = n(383233),
    d = n(619019),
    _ = n(537975),
    o = n(17372),
    l = n(369053),
    u = n(124321),
    c = n(66802),
    s = n(652215);
function E(e, t, n) {
    i.Ay.trackWithMetadata(s.HAw.IAR_MODAL_OPEN, { report_type: e, location: n, ...t });
}
n.d(
    t,
    {},
    {
        GJ: function (e, t, n, i) {
            (0, c.T)(
                { name: o.t0.WIDGET, widget_id: t.id ?? "", user_id: e, widget: t },
                {},
                { onSubmit: n, appContext: i },
            );
        },
        LF: async function (e, t, n) {
            try {
                (await (0, l.gP)({ name: o.t0.MESSAGE, record: e }, { variant: "safety_alerts_headless_v1" }), t?.());
            } catch {
                n?.();
            }
        },
        NW: function (e, t, n, i) {
            (E(o.t0.USER, { reported_user_id: e.id }),
                (0, c.T)({ name: o.t0.USER, record: e, contextualGuildId: t }, {}, { onSubmit: n, appContext: i }));
        },
        RR: function (e, t, n, i) {
            (E(o.t0.USER, { reported_user_id: e.id }),
                (0, c.T)(
                    { name: o.t0.USER, record: e, contextualGuildId: t },
                    { variant: "staff" },
                    { onSubmit: n, isEligibleForFeedback: !1, appContext: i },
                ));
        },
        RV: function (e, t, n) {
            (E(o.t0.GUILD, { guild_id: e.id }),
                (0, c.T)({ name: o.t0.GUILD, record: e }, { variant: "staff" }, { onSubmit: n }));
        },
        Rj: function (e, t, n) {
            (E(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.MESSAGE, record: e }, { variant: "staff" }, { onSubmit: n }));
        },
        V2: function (e, t, n, i) {
            (E(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.MESSAGE, record: e }, {}, { onSubmit: n, onClose: i }));
        },
        V3: function (e, t) {
            let n = (0, _.dangerouslyConstructGuildRecordFromUntypedObject)({});
            (E(o.tY.GUILD, { guild_id: n.id }),
                (0, c.T)(
                    { name: o.tY.GUILD, record: n },
                    {},
                    { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        Ww: function (e, t) {
            let n = (0, u.O1)(e.id);
            (null == u.Ay.getReportId(n) &&
                E(o.t0.VOICE_CALL, { channel_id: e.id, guild_id: e.guild_id, media_session_id: n }, t),
                (0, c.T)(
                    { name: o.t0.VOICE_CALL, record: e, location: t },
                    {},
                    { isEligibleForFeedback: !1, location: t },
                ));
        },
        _Y: function (e, t) {
            (E(o.tY.MEDIA_TAKEDOWN, {}),
                (0, c.T)(
                    { name: o.tY.MEDIA_TAKEDOWN },
                    {},
                    { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        b1: function (e, t, n) {
            (E(o.t0.GUILD, { guild_id: e.id }, t), (0, c.T)({ name: o.t0.GUILD, record: e }, {}, { onSubmit: n }));
        },
        b8: function (e, t) {
            (E(o.t0.FIRST_DM, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.FIRST_DM, record: e }, {}, { onSubmit: t, isEligibleForFeedback: !1 }));
        },
        bM: function (e, t) {
            let n = new a.Ay({});
            (E(o.tY.MESSAGE, { message_id: void 0, channel_id: void 0 }),
                (0, c.T)(
                    { name: o.tY.MESSAGE, record: n },
                    {},
                    { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        dy: function (e, t) {
            (0, c.T)({ name: o.Yw.MESSAGE, record: e }, {}, { onSubmit: t, isEligibleForFeedback: !1 });
        },
        jJ: function (e, t) {
            (E(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.MESSAGE, record: e }, { variant: "safety_alerts_v1" }, { onSubmit: t }));
        },
        nQ: function (e, t) {
            let n = new d.A({});
            (E(o.tY.USER, { reported_user_id: n.id }),
                (0, c.T)(
                    { name: o.tY.USER, record: n },
                    {},
                    { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        pb: function (e, t) {
            let n = r.A.getStageInstanceByChannel(e.id);
            null != n &&
                (E(o.t0.STAGE_CHANNEL, { stage_instance_id: n.id, channel_id: n.channel_id, guild_id: n.guild_id }),
                (0, c.T)({ name: o.t0.STAGE_CHANNEL, record: n }, {}, { onSubmit: t }));
        },
        r3: function (e) {
            let {
                application: t,
                entrypoint: n,
                contextualGuildId: r,
                contextualChannelId: a,
                onSubmit: d,
                appContext: _,
            } = e;
            (i.Ay.trackWithMetadata(s.HAw.REPORT_APPLICATION_CLICKED, { application_id: t.id, location: n }),
                E(o.t0.APPLICATION, { application_id: t.id, guild_id: r, channel_id: a }),
                (0, c.T)(
                    { name: o.t0.APPLICATION, record: t, contextualGuildId: r, contextualChannelId: a, entrypoint: n },
                    {},
                    { onSubmit: d, appContext: _ },
                ));
        },
        sJ: function (e, t) {
            (E(o.t0.GUILD_DIRECTORY_ENTRY, { channel_id: e.channelId, guild_id: e.guildId }),
                (0, c.T)({ name: o.t0.GUILD_DIRECTORY_ENTRY, record: e }, {}, { onSubmit: t }));
        },
        tJ: async function (e, t) {
            try {
                (await (0, l.gP)({ name: o.t0.FIRST_DM, record: e }, { variant: "_first_dm_ham_v1" }), t?.());
            } catch {}
        },
        uA: function (e, t) {
            (E(o.t0.GUILD_SCHEDULED_EVENT, {
                guild_scheduled_event_id: e.id,
                guild_id: e.guild_id,
                channel_id: e.channel_id ?? void 0,
            }),
                (0, c.T)({ name: o.t0.GUILD_SCHEDULED_EVENT, record: e }, {}, { onSubmit: t }));
        },
    },
);
