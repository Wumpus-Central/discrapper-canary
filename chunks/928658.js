var i = t(149468),
    a = t(446600),
    d = t(383233),
    r = t(619019),
    _ = t(537975),
    o = t(17372),
    l = t(369053),
    u = t(592774),
    c = t(66802),
    s = t(652215);
function E(e, n, t) {
    i.Ay.trackWithMetadata(s.HAw.IAR_MODAL_OPEN, { report_type: e, location: t, ...n });
}
t.d(
    n,
    {},
    {
        GJ: function (e, n, t, i) {
            (0, c.T)(
                { name: o.t0.WIDGET, widget_id: n.id ?? "", user_id: e, widget: n },
                {},
                { onSubmit: t, appContext: i },
            );
        },
        LF: async function (e, n, t) {
            try {
                (await (0, l.gP)({ name: o.t0.MESSAGE, record: e }, { variant: "safety_alerts_headless_v1" }), n?.());
            } catch {
                t?.();
            }
        },
        NW: function (e, n, t, i) {
            (E(o.t0.USER, { reported_user_id: e.id }),
                (0, c.T)({ name: o.t0.USER, record: e, contextualGuildId: n }, {}, { onSubmit: t, appContext: i }));
        },
        RR: function (e, n, t, i) {
            (E(o.t0.USER, { reported_user_id: e.id }),
                (0, c.T)(
                    { name: o.t0.USER, record: e, contextualGuildId: n },
                    { variant: "staff" },
                    { onSubmit: t, isEligibleForFeedback: !1, appContext: i },
                ));
        },
        RV: function (e, n, t) {
            (E(o.t0.GUILD, { guild_id: e.id }),
                (0, c.T)({ name: o.t0.GUILD, record: e }, { variant: "staff" }, { onSubmit: t }));
        },
        Rj: function (e, n, t) {
            (E(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.MESSAGE, record: e }, { variant: "staff" }, { onSubmit: t }));
        },
        V2: function (e, n, t, i) {
            (E(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.MESSAGE, record: e }, {}, { onSubmit: t, onClose: i }));
        },
        V3: function (e, n) {
            let t = (0, _.dangerouslyConstructGuildRecordFromUntypedObject)({});
            (E(o.tY.GUILD, { guild_id: t.id }),
                (0, c.T)(
                    { name: o.tY.GUILD, record: t },
                    {},
                    { onClose: n, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        Ww: function (e, n) {
            ((0, u.$)(e.id)?.reportId == null && E(o.t0.VOICE_CALL, { channel_id: e.id, guild_id: e.guild_id }, n),
                (0, c.T)({ name: o.t0.VOICE_CALL, record: e }, {}, { isEligibleForFeedback: !1, location: n }));
        },
        _Y: function (e, n) {
            (E(o.tY.MEDIA_TAKEDOWN, {}),
                (0, c.T)(
                    { name: o.tY.MEDIA_TAKEDOWN },
                    {},
                    { onClose: n, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        b1: function (e, n, t) {
            (E(o.t0.GUILD, { guild_id: e.id }, n), (0, c.T)({ name: o.t0.GUILD, record: e }, {}, { onSubmit: t }));
        },
        b8: function (e, n) {
            (E(o.t0.FIRST_DM, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.FIRST_DM, record: e }, {}, { onSubmit: n, isEligibleForFeedback: !1 }));
        },
        bM: function (e, n) {
            let t = new d.Ay({});
            (E(o.tY.MESSAGE, { message_id: void 0, channel_id: void 0 }),
                (0, c.T)(
                    { name: o.tY.MESSAGE, record: t },
                    {},
                    { onClose: n, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        dy: function (e, n) {
            (0, c.T)({ name: o.Yw.MESSAGE, record: e }, {}, { onSubmit: n, isEligibleForFeedback: !1 });
        },
        jJ: function (e, n) {
            (E(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
                (0, c.T)({ name: o.t0.MESSAGE, record: e }, { variant: "safety_alerts_v1" }, { onSubmit: n }));
        },
        nQ: function (e, n) {
            let t = new r.A({});
            (E(o.tY.USER, { reported_user_id: t.id }),
                (0, c.T)(
                    { name: o.tY.USER, record: t },
                    {},
                    { onClose: n, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
                ));
        },
        pb: function (e, n) {
            let t = a.A.getStageInstanceByChannel(e.id);
            null != t &&
                (E(o.t0.STAGE_CHANNEL, { stage_instance_id: t.id, channel_id: t.channel_id, guild_id: t.guild_id }),
                (0, c.T)({ name: o.t0.STAGE_CHANNEL, record: t }, {}, { onSubmit: n }));
        },
        r3: function (e) {
            let {
                application: n,
                entrypoint: t,
                contextualGuildId: a,
                contextualChannelId: d,
                onSubmit: r,
                appContext: _,
            } = e;
            (i.Ay.trackWithMetadata(s.HAw.REPORT_APPLICATION_CLICKED, { application_id: n.id, location: t }),
                E(o.t0.APPLICATION, { application_id: n.id, guild_id: a, channel_id: d }),
                (0, c.T)(
                    { name: o.t0.APPLICATION, record: n, contextualGuildId: a, contextualChannelId: d, entrypoint: t },
                    {},
                    { onSubmit: r, appContext: _ },
                ));
        },
        sJ: function (e, n) {
            (E(o.t0.GUILD_DIRECTORY_ENTRY, { channel_id: e.channelId, guild_id: e.guildId }),
                (0, c.T)({ name: o.t0.GUILD_DIRECTORY_ENTRY, record: e }, {}, { onSubmit: n }));
        },
        tJ: async function (e, n) {
            try {
                (await (0, l.gP)({ name: o.t0.FIRST_DM, record: e }, { variant: "_first_dm_ham_v1" }), n?.());
            } catch {}
        },
        uA: function (e, n) {
            (E(o.t0.GUILD_SCHEDULED_EVENT, {
                guild_scheduled_event_id: e.id,
                guild_id: e.guild_id,
                channel_id: e.channel_id ?? void 0,
            }),
                (0, c.T)({ name: o.t0.GUILD_SCHEDULED_EVENT, record: e }, {}, { onSubmit: n }));
        },
    },
);
