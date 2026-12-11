let i;
n.d(t, {
    r3: () => M,
    b8: () => D,
    b1: () => S,
    sJ: () => I,
    uA: () => L,
    jJ: () => y,
    V2: () => T,
    pb: () => h,
    NW: () => U,
    Ww: () => R,
    GJ: () => b,
    dy: () => P,
    RV: () => g,
    Rj: () => A,
    RR: () => f,
    V3: () => p,
    bM: () => C,
    _Y: () => v,
    nQ: () => G,
    tJ: () => O,
    LF: () => N,
});
var a = n(149468),
    d = n(446600),
    _ = n(383233),
    r = n(619019),
    l = n(537975),
    o = n(17372),
    u = n(369053),
    c = n(309010);
function s() {
    let e = c.Ay.getVoiceChannelId();
    e !== i?.channelId && (i = null != e ? { channelId: e } : void 0);
}
(c.Ay.addChangeListener(s), s());
var E = n(882276),
    m = n(652215);
function S(e, t, n) {
    (Y(o.t0.GUILD, { guild_id: e.id }, t), (0, E.T)({ name: o.t0.GUILD, record: e }, {}, { onSubmit: n }));
}
function I(e, t) {
    (Y(o.t0.GUILD_DIRECTORY_ENTRY, { channel_id: e.channelId, guild_id: e.guildId }),
        (0, E.T)({ name: o.t0.GUILD_DIRECTORY_ENTRY, record: e }, {}, { onSubmit: t }));
}
function T(e, t, n, i) {
    (Y(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
        (0, E.T)({ name: o.t0.MESSAGE, record: e }, {}, { onSubmit: n, onClose: i }));
}
function A(e, t, n) {
    (Y(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
        (0, E.T)({ name: o.t0.MESSAGE, record: e }, { variant: "staff" }, { onSubmit: n }));
}
function g(e, t, n) {
    (Y(o.t0.GUILD, { guild_id: e.id }),
        (0, E.T)({ name: o.t0.GUILD, record: e }, { variant: "staff" }, { onSubmit: n }));
}
function R(e, t) {
    var n;
    (((n = e.id), i?.channelId === n ? i : void 0)?.reportId == null &&
        Y(o.t0.VOICE_CALL, { channel_id: e.id, guild_id: e.guild_id }, t),
        (0, E.T)({ name: o.t0.VOICE_CALL, record: e }, {}, { isEligibleForFeedback: !1, location: t }));
}
function h(e, t) {
    let n = d.A.getStageInstanceByChannel(e.id);
    null != n &&
        (Y(o.t0.STAGE_CHANNEL, { stage_instance_id: n.id, channel_id: n.channel_id, guild_id: n.guild_id }),
        (0, E.T)({ name: o.t0.STAGE_CHANNEL, record: n }, {}, { onSubmit: t }));
}
function L(e, t) {
    (Y(o.t0.GUILD_SCHEDULED_EVENT, {
        guild_scheduled_event_id: e.id,
        guild_id: e.guild_id,
        channel_id: e.channel_id ?? void 0,
    }),
        (0, E.T)({ name: o.t0.GUILD_SCHEDULED_EVENT, record: e }, {}, { onSubmit: t }));
}
function D(e, t) {
    (Y(o.t0.FIRST_DM, { message_id: e.id, channel_id: e.channel_id }),
        (0, E.T)({ name: o.t0.FIRST_DM, record: e }, {}, { onSubmit: t, isEligibleForFeedback: !1 }));
}
async function O(e, t) {
    try {
        (await (0, u.gP)({ name: o.t0.FIRST_DM, record: e }, { variant: "_first_dm_ham_v1" }), t?.());
    } catch {}
}
function U(e, t, n, i) {
    (Y(o.t0.USER, { reported_user_id: e.id }),
        (0, E.T)({ name: o.t0.USER, record: e, contextualGuildId: t }, {}, { onSubmit: n, appContext: i }));
}
function f(e, t, n, i) {
    (Y(o.t0.USER, { reported_user_id: e.id }),
        (0, E.T)(
            { name: o.t0.USER, record: e, contextualGuildId: t },
            { variant: "staff" },
            { onSubmit: n, isEligibleForFeedback: !1, appContext: i },
        ));
}
function G(e, t) {
    let n = new r.A({});
    (Y(o.tY.USER, { reported_user_id: n.id }),
        (0, E.T)(
            { name: o.tY.USER, record: n },
            {},
            { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
        ));
}
function p(e, t) {
    let n = (0, l.dangerouslyConstructGuildRecordFromUntypedObject)({});
    (Y(o.tY.GUILD, { guild_id: n.id }),
        (0, E.T)(
            { name: o.tY.GUILD, record: n },
            {},
            { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
        ));
}
function v(e, t) {
    (Y(o.tY.MEDIA_TAKEDOWN, {}),
        (0, E.T)(
            { name: o.tY.MEDIA_TAKEDOWN },
            {},
            { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
        ));
}
function C(e, t) {
    let n = new _.Ay({});
    (Y(o.tY.MESSAGE, { message_id: void 0, channel_id: void 0 }),
        (0, E.T)(
            { name: o.tY.MESSAGE, record: n },
            {},
            { onClose: t, isEligibleForFeedback: !1, isAuthenticated: !1, emailToken: e },
        ));
}
async function N(e, t, n) {
    try {
        (await (0, u.gP)({ name: o.t0.MESSAGE, record: e }, { variant: "safety_alerts_headless_v1" }), t?.());
    } catch {
        n?.();
    }
}
function y(e, t) {
    (Y(o.t0.MESSAGE, { message_id: e.id, channel_id: e.channel_id }),
        (0, E.T)({ name: o.t0.MESSAGE, record: e }, { variant: "safety_alerts_v1" }, { onSubmit: t }));
}
function b(e, t, n, i) {
    (0, E.T)({ name: o.t0.WIDGET, widget_id: t.id ?? "", user_id: e, widget: t }, {}, { onSubmit: n, appContext: i });
}
function M(e) {
    let { application: t, entrypoint: n, contextualGuildId: i, contextualChannelId: d, onSubmit: _, appContext: r } = e;
    (a.Ay.trackWithMetadata(m.HAw.REPORT_APPLICATION_CLICKED, { application_id: t.id, location: n }),
        Y(o.t0.APPLICATION, { application_id: t.id, guild_id: i, channel_id: d }),
        (0, E.T)(
            { name: o.t0.APPLICATION, record: t, contextualGuildId: i, contextualChannelId: d, entrypoint: n },
            {},
            { onSubmit: _, appContext: r },
        ));
}
function P(e, t) {
    (0, E.T)({ name: o.Yw.MESSAGE, record: e }, {}, { onSubmit: t, isEligibleForFeedback: !1 });
}
function Y(e, t, n) {
    a.Ay.trackWithMetadata(m.HAw.IAR_MODAL_OPEN, { report_type: e, location: n, ...t });
}
