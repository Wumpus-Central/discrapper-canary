let i;
(n.d(t, {
    Au: () => z,
    Ir: () => $,
    wH: () => W,
    do: () => K,
    fh: () => Q,
    CZ: () => q,
    Ak: () => X,
    Dv: () => J,
    ND: () => en,
    Ni: () => ei,
    un: () => ee,
    VE: () => Z,
}),
    n(321073));
var r = n(164636),
    a = n(554146),
    s = n(73153),
    l = n(149468),
    o = n(693806),
    d = n(253932),
    c = n(594061),
    u = n(617617),
    _ = n(173660),
    E = n(435558),
    A = n(620632),
    f = n(793574),
    h = n(121681),
    I = n(807348),
    p = n(787763),
    m = n(734057),
    g = n(495867),
    T = n(309010),
    S = n(129230);
n(980504);
var N = n(652215),
    C = n(682901);
function O(e, t, n, i, r) {
    let a = m.A.getChannel(T.Ay.getVoiceChannelId()),
        s = a?.getGuildId(),
        l = g.A.getMediaSessionId(),
        o = g.A.getRTCConnectionId(),
        d = p.Ay.getCurrentGameForAnalytics()?.name,
        c = s !== n.guildId && "0" !== n.guildId,
        u = "0" === n.guildId ? "default" : c ? "custom-external" : "custom",
        _ = c && i !== I.ib.ECHO;
    S.default.track(N.HAw.PREMIUM_FEATURE_USAGE, {
        feature_name: C.Ae.SOUNDBOARD_PLAY,
        feature_tier: _ ? C.tz.PREMIUM_STANDARD : C.tz.FREE,
        guild_id: s,
        home_guild_id: n.guildId,
        location_stack: e,
        rtc_connection_id: o,
        media_session_id: l,
        in_overlay: t,
        application_name: d,
        emoji_count: +(null != n.emojiId || null != n.emojiName),
        feature_selection: u,
        feature_selection_id: n.soundId,
        sound_type: i,
        sequence_number: null != r ? r + 1 : null,
    });
}
var R = n(977997),
    y = n(855986),
    L = n(194486);
class b extends y.Ay.PersistedStore {
    static displayName = "VoiceChannelEffectsPersistedStore";
    static persistKey = "VoiceChannelEffectsPersistedStore";
    initialize(e) {
        i = e?.animationType ?? L.B.PREMIUM;
    }
    getState() {
        return { animationType: i };
    }
}
let D = new b(s.h, {
    VOICE_CHANNEL_EFFECT_TOGGLE_ANIMATION_TYPE: function () {
        i = i === L.B.BASIC ? L.B.PREMIUM : L.B.BASIC;
    },
});
var v = n(716365);
function P(e) {
    let t = new AbortController(),
        n = (0, E.throttle)((n) => {
            T.Ay.getVoiceChannelId() !== e && null == R.A.getVoiceStateForChannel(e) && t.abort();
        }, 1e3);
    return { abortController: t, onRequestProgress: n };
}
var M = n(95701),
    U = n(576705),
    w = n(287809),
    G = n(927578),
    x = n(427262),
    k = n(942875),
    F = n(796774),
    B = n(209932),
    V = n(123973),
    H = n(984813),
    j = n(698279);
function W() {
    let e = d.dG.getSetting();
    return e?.volume ?? 100;
}
function Y(e, t) {
    return (
        t?.guild_id == null || U.A.can(N.xBc.USE_EXTERNAL_SOUNDS, t) || "0" === e.guildId || e.guildId === t?.guild_id
    );
}
function K(e, t) {
    return (0, k.LS)(t) && (!G.Ay.canUseSoundboardEverywhere(e) || !t.available);
}
function $(e, t, n) {
    let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
    return (
        !K(e, t) &&
        (G.Ay.canUseSoundboardEverywhere(e) || t.guildId === n?.guild_id || "0" === t.guildId) &&
        Y(t, n) &&
        (!i || t.available)
    );
}
function z(e) {
    let { mute: t, suppress: n } = (0, _.k)({ channel: e });
    return !t && !n;
}
function X(e, t, n, i) {
    ((0, F.qP)(t, e),
        (function (e, t, n, i, r) {
            let a = null != t.emojiId ? h.Ay.getCustomEmojiById(t.emojiId) : null,
                { abortController: s, onRequestProgress: l } = P(e),
                o = { sound_id: t.soundId, emoji_id: t.emojiId, emoji_name: t.emojiName ?? a?.name };
            ("0" !== t.guildId && (o.source_guild_id = t.guildId),
                A.Bo.post({
                    url: N.Rsh.SEND_SOUNDBOARD_SOUND(e),
                    body: o,
                    signal: s.signal,
                    onRequestProgress: l,
                    rejectWithError: !0,
                }).then(N.FXj, () => {
                    if (s.signal.aborted) return;
                }),
                O(i ?? [], n, t, I.ib.DEFAULT, r));
        })(t, e, __OVERLAY__, n, i),
        s.h.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: e.soundId }));
}
function q(e, t, n) {
    ((0, F.qP)(t, e),
        (function (e, t, n, i) {
            let { abortController: r, onRequestProgress: a } = P(e),
                s = { sound_id: t.soundId, source_guild_id: t.guildId };
            (A.Bo.post({
                url: N.Rsh.SEND_SOUNDBOARD_ECHO(e),
                body: s,
                signal: r.signal,
                onRequestProgress: a,
                rejectWithError: !0,
            }).then(N.FXj, () => {
                if (r.signal.aborted) return;
            }),
                O(i ?? [], n, t, I.ib.ECHO));
        })(t, e, __OVERLAY__, n),
        s.h.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: e.soundId }));
}
async function Q(e) {
    let t = w.default.getCurrentUser(),
        n = (0, o.A)(),
        i = (0, H.z0)(e);
    if (null == n || M.Do.has(n.type) || null == i || !G.Ay.canUseCustomCallSounds(t) || !(0, V.lI)()) return;
    await (0, F.E7)();
    let r = i.soundId,
        a = "0" === i.guildId ? B.A.getSoundById(r) : B.A.getSound(i.guildId, r);
    if (null != a) {
        var s;
        if (!Y(a, n) || !$(t, a, n, !0) || !z(n)) return null;
        ((s = n.id),
            (0, F.qP)(s, a),
            (function (e, t, n) {
                let { abortController: i, onRequestProgress: r } = P(e),
                    a = D.getState().animationType ?? L.B.BASIC,
                    s = { animation_type: a, animation_id: (0, v.oS)(a, v.m4) };
                (A.Bo.post({
                    url: N.Rsh.CUSTOM_CALL_SOUNDS(e),
                    body: s,
                    signal: i.signal,
                    onRequestProgress: r,
                    rejectWithError: !0,
                }).then(N.FXj, () => {
                    if (i.signal.aborted) return;
                }),
                    O([f.A.CHANNEL_CALL], n, t, I.ib.ENTRY));
            })(s, a, __OVERLAY__));
    }
}
function Z(e) {
    let { isSoundboardButtonDisabled: t = !1 } = e,
        n = (0, r.bG)([w.default], () => w.default.getCurrentUser()),
        i = [];
    if (!t && !Object.values(u.A.settings.guilds?.guilds ?? {}).some((e) => null != e.joinSound)) {
        let e = (0, x.G2)(n);
        (G.Ay.canUseCustomCallSounds(n) || e) && i.push(a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL);
    }
    return i;
}
function J(e, t) {
    (0, c.TG)(
        e,
        (n) => {
            ((n.joinSound = void 0), et({ guildId: e, changeType: I.Vr.REMOVED, soundType: I.ib.ENTRY, location: t }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function ee(e, t, n) {
    (0, c.TG)(
        e,
        (i) => {
            let r = "0" === t.guildId,
                a = r ? I.FH.DEFAULT : I.FH.CUSTOM,
                s = null != i.joinSound ? I.Vr.UPDATED : I.Vr.ADDED;
            ((i.joinSound = { soundId: t.soundId, guildId: r ? "0" : t.guildId }),
                et({ guildId: e, changeType: s, soundSource: a, soundType: I.ib.ENTRY, location: n }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function et(e) {
    let { guildId: t, changeType: n, soundType: i, soundSource: r, location: a } = e;
    S.default.track(N.HAw.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, {
        location_stack: a,
        guild_id: "" === t ? 0 : Number(t),
        change_type: n,
        sound_type: i,
        sound_source: r,
    });
}
function en(e) {
    let { location: t } = e;
    S.default.track(N.HAw.USER_CUSTOM_CALL_SOUND_SETTING_GUILD_REMOVED, { location_stack: t });
}
function ei(e) {
    let { sound: t, location: n } = e;
    l.Ay.trackWithMetadata(N.HAw.EXPRESSION_FAVORITED, {
        location: n,
        expression_type: j.kx.SOUNDBOARD,
        expression_id: t.soundId,
        expression_name: t.name,
        expression_guild_id: t.guildId,
    });
}
