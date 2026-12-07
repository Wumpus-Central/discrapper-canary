let i;
(n.d(t, {
    Au: () => $,
    Ir: () => K,
    wH: () => j,
    do: () => Y,
    fh: () => q,
    CZ: () => X,
    Ak: () => z,
    Dv: () => J,
    ND: () => et,
    Ni: () => en,
    un: () => Z,
    VE: () => Q,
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
var R = n(855986),
    L = n(194486);
class y extends R.Ay.PersistedStore {
    static displayName = "VoiceChannelEffectsPersistedStore";
    static persistKey = "VoiceChannelEffectsPersistedStore";
    initialize(e) {
        i = e?.animationType ?? L.B.PREMIUM;
    }
    getState() {
        return { animationType: i };
    }
}
let D = new y(s.h, {
    VOICE_CHANNEL_EFFECT_TOGGLE_ANIMATION_TYPE: function () {
        i = i === L.B.BASIC ? L.B.PREMIUM : L.B.BASIC;
    },
});
var b = n(716365);
function v(e) {
    let t = new AbortController(),
        n = (0, E.throttle)((n) => {
            T.Ay.getVoiceChannelId() !== e && t.abort();
        }, 1e3);
    return { abortController: t, onRequestProgress: n };
}
var P = n(95701),
    M = n(576705),
    U = n(287809),
    w = n(448645),
    G = n(427262),
    x = n(942875),
    k = n(796774),
    F = n(209932),
    B = n(123973),
    V = n(984813),
    H = n(698279);
function j() {
    let e = d.dG.getSetting();
    return e?.volume ?? 100;
}
function W(e, t) {
    return (
        t?.guild_id == null || M.A.can(N.xBc.USE_EXTERNAL_SOUNDS, t) || "0" === e.guildId || e.guildId === t?.guild_id
    );
}
function Y(e, t) {
    return (0, x.LS)(t) && (!w.Ay.canUseSoundboardEverywhere(e) || !t.available);
}
function K(e, t, n) {
    let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
    return (
        !Y(e, t) &&
        (w.Ay.canUseSoundboardEverywhere(e) || t.guildId === n?.guild_id || "0" === t.guildId) &&
        W(t, n) &&
        (!i || t.available)
    );
}
function $(e) {
    let { mute: t, suppress: n } = (0, _.k)({ channel: e });
    return !t && !n;
}
function z(e, t, n, i) {
    ((0, k.qP)(t, e),
        (function (e, t, n, i, r) {
            let a = null != t.emojiId ? h.Ay.getCustomEmojiById(t.emojiId) : null,
                { abortController: s, onRequestProgress: l } = v(e),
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
function X(e, t, n) {
    ((0, k.qP)(t, e),
        (function (e, t, n, i) {
            let { abortController: r, onRequestProgress: a } = v(e),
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
async function q(e) {
    let t = U.default.getCurrentUser(),
        n = (0, o.A)(),
        i = (0, V.z0)(e);
    if (null == n || P.Do.has(n.type) || null == i || !w.Ay.canUseCustomCallSounds(t) || !(0, B.lI)()) return;
    await (0, k.E7)();
    let r = "0" === i.guildId ? "0" : i.guildId,
        a = F.A.getSound(r, i.soundId);
    if (null != a) {
        var s;
        if (!W(a, n) || !K(t, a, n, !0) || !$(n)) return null;
        ((s = n.id),
            (0, k.qP)(s, a),
            (function (e, t, n) {
                let { abortController: i, onRequestProgress: r } = v(e),
                    a = D.getState().animationType ?? L.B.BASIC,
                    s = { animation_type: a, animation_id: (0, b.oS)(a, b.m4) };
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
function Q(e) {
    let { isSoundboardButtonDisabled: t = !1 } = e,
        n = (0, r.bG)([U.default], () => U.default.getCurrentUser()),
        i = [];
    if (!t && !Object.values(u.A.settings.guilds?.guilds ?? {}).some((e) => null != e.joinSound)) {
        let e = (0, G.G2)(n);
        (w.Ay.canUseCustomCallSounds(n) || e) && i.push(a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL);
    }
    return i;
}
function J(e, t) {
    (0, c.TG)(
        e,
        (n) => {
            ((n.joinSound = void 0), ee({ guildId: e, changeType: I.Vr.REMOVED, soundType: I.ib.ENTRY, location: t }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function Z(e, t, n) {
    (0, c.TG)(
        e,
        (i) => {
            let r = "0" === t.guildId,
                a = r ? I.FH.DEFAULT : I.FH.CUSTOM,
                s = null != i.joinSound ? I.Vr.UPDATED : I.Vr.ADDED;
            ((i.joinSound = { soundId: t.soundId, guildId: r ? "0" : t.guildId }),
                ee({ guildId: e, changeType: s, soundSource: a, soundType: I.ib.ENTRY, location: n }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function ee(e) {
    let { guildId: t, changeType: n, soundType: i, soundSource: r, location: a } = e;
    S.default.track(N.HAw.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, {
        location_stack: a,
        guild_id: "" === t ? 0 : Number(t),
        change_type: n,
        sound_type: i,
        sound_source: r,
    });
}
function et(e) {
    let { location: t } = e;
    S.default.track(N.HAw.USER_CUSTOM_CALL_SOUND_SETTING_GUILD_REMOVED, { location_stack: t });
}
function en(e) {
    let { sound: t, location: n } = e;
    l.Ay.trackWithMetadata(N.HAw.EXPRESSION_FAVORITED, {
        location: n,
        expression_type: H.kx.SOUNDBOARD,
        expression_id: t.soundId,
        expression_name: t.name,
        expression_guild_id: t.guildId,
    });
}
