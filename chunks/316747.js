let i;
(n.d(t, {
    Au: () => Q,
    Ir: () => q,
    wH: () => $,
    do: () => X,
    fh: () => ee,
    CZ: () => Z,
    Ak: () => J,
    Dv: () => en,
    ND: () => ea,
    Ni: () => es,
    un: () => ei,
    VE: () => et,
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
    S = n(129230),
    N = n(942875),
    C = n(209932);
n(980504);
var O = n(652215),
    R = n(682901);
function y(e, t, n, i, r) {
    let a = m.A.getChannel(T.Ay.getVoiceChannelId()),
        s = a?.getGuildId(),
        l = g.A.getMediaSessionId(),
        o = g.A.getRTCConnectionId(),
        d = p.Ay.getCurrentGameForAnalytics()?.name,
        c =
            null != n.soundPack
                ? (0, N.M8)(n.soundPack)
                : "0" === n.guildId &&
                  C.A.getPremiumSounds().some((e) => {
                      let { soundId: t } = e;
                      return t === n.soundId;
                  }),
        u = s !== n.guildId && "0" !== n.guildId,
        _ = "0" === n.guildId ? "default" : u ? "custom-external" : "custom",
        E = u && i !== I.ib.ECHO;
    S.default.track(O.HAw.PREMIUM_FEATURE_USAGE, {
        feature_name: R.Ae.SOUNDBOARD_PLAY,
        feature_tier: E ? R.tz.PREMIUM_STANDARD : R.tz.FREE,
        guild_id: s,
        home_guild_id: n.guildId,
        location_stack: e,
        rtc_connection_id: o,
        media_session_id: l,
        in_overlay: t,
        application_name: d,
        emoji_count: +(null != n.emojiId || null != n.emojiName),
        feature_selection: _,
        feature_selection_id: n.soundId,
        sound_type: i,
        sequence_number: null != r ? r + 1 : null,
        is_premium_default: c,
    });
}
var L = n(977997),
    b = n(855986),
    D = n(194486);
class v extends b.Ay.PersistedStore {
    static displayName = "VoiceChannelEffectsPersistedStore";
    static persistKey = "VoiceChannelEffectsPersistedStore";
    initialize(e) {
        i = e?.animationType ?? D.B.PREMIUM;
    }
    getState() {
        return { animationType: i };
    }
}
let P = new v(s.h, {
    VOICE_CHANNEL_EFFECT_TOGGLE_ANIMATION_TYPE: function () {
        i = i === D.B.BASIC ? D.B.PREMIUM : D.B.BASIC;
    },
});
var M = n(716365);
function U(e) {
    let t = new AbortController(),
        n = (0, E.throttle)((n) => {
            T.Ay.getVoiceChannelId() !== e && null == L.A.getVoiceStateForChannel(e) && t.abort();
        }, 1e3);
    return { abortController: t, onRequestProgress: n };
}
var w = n(95701),
    G = n(46653),
    x = n(24898),
    k = n(576705),
    F = n(287809),
    B = n(927578),
    V = n(427262),
    H = n(796774),
    j = n(123973),
    W = n(246042),
    Y = n(984813),
    K = n(698279);
function $() {
    let e = d.dG.getSetting();
    return e?.volume ?? 100;
}
function z(e, t) {
    return (
        t?.guild_id == null || k.A.can(O.xBc.USE_EXTERNAL_SOUNDS, t) || "0" === e.guildId || e.guildId === t?.guild_id
    );
}
function X(e, t) {
    return (0, N.LS)(t) && (!B.Ay.canUseSoundboardEverywhere(e) || !t.available);
}
function q(e, t, n) {
    let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
    return (
        !X(e, t) &&
        (B.Ay.canUseSoundboardEverywhere(e) || t.guildId === n?.guild_id || "0" === t.guildId) &&
        z(t, n) &&
        (!i || t.available)
    );
}
function Q(e) {
    let { mute: t, suppress: n } = (0, _.k)({ channel: e });
    return !t && !n;
}
function J(e, t, n, i) {
    ((0, H.qP)(t, e),
        (function (e, t, n, i, r) {
            let a = null != t.emojiId ? h.Ay.getCustomEmojiById(t.emojiId) : null,
                { abortController: s, onRequestProgress: l } = U(e),
                o = { sound_id: t.soundId, emoji_id: t.emojiId, emoji_name: t.emojiName ?? a?.name };
            ("0" !== t.guildId && (o.source_guild_id = t.guildId),
                A.Bo.post({
                    url: O.Rsh.SEND_SOUNDBOARD_SOUND(e),
                    body: o,
                    signal: s.signal,
                    onRequestProgress: l,
                    rejectWithError: !0,
                }).then(O.FXj, () => {
                    if (s.signal.aborted) return;
                }),
                y(i ?? [], n, t, I.ib.DEFAULT, r));
        })(t, e, __OVERLAY__, n, i),
        s.h.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: e.soundId }));
}
function Z(e, t, n) {
    ((0, H.qP)(t, e),
        (function (e, t, n, i) {
            let { abortController: r, onRequestProgress: a } = U(e),
                s = { sound_id: t.soundId, source_guild_id: t.guildId };
            (A.Bo.post({
                url: O.Rsh.SEND_SOUNDBOARD_ECHO(e),
                body: s,
                signal: r.signal,
                onRequestProgress: a,
                rejectWithError: !0,
            }).then(O.FXj, () => {
                if (r.signal.aborted) return;
            }),
                y(i ?? [], n, t, I.ib.ECHO));
        })(t, e, __OVERLAY__, n),
        s.h.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: e.soundId }));
}
async function ee(e) {
    let t = F.default.getCurrentUser(),
        n = (0, o.A)(),
        i = (0, Y.z0)(e);
    if (null == n || w.Do.has(n.type) || null == i || !B.Ay.canUseCustomCallSounds(t) || !(0, j.lI)()) return;
    await (0, H.E7)();
    let r = i.soundId,
        a = "0" === i.guildId ? C.A.getSoundById(r) : C.A.getSound(i.guildId, r);
    if (null != a) {
        var s;
        let e;
        if (
            !z(a, n) ||
            !q(t, a, n, !0) ||
            !Q(n) ||
            ((e = L.A.getVoiceState(n.getGuildId(), G.default.getId())), x.Ay.isDeaf() || e?.isVoiceDeafened() === !0)
        )
            return null;
        ((s = n.id),
            (0, H.qP)(s, a),
            (function (e, t, n) {
                let { abortController: i, onRequestProgress: r } = U(e),
                    a = P.getState().animationType ?? D.B.BASIC,
                    s = { animation_type: a, animation_id: (0, M.oS)(a, M.m4) };
                (A.Bo.post({
                    url: O.Rsh.CUSTOM_CALL_SOUNDS(e),
                    body: s,
                    signal: i.signal,
                    onRequestProgress: r,
                    rejectWithError: !0,
                }).then(O.FXj, () => {
                    if (i.signal.aborted) return;
                }),
                    y([f.A.CHANNEL_CALL], n, t, I.ib.ENTRY));
            })(s, a, __OVERLAY__));
    }
}
function et(e) {
    let { isSoundboardButtonDisabled: t = !1 } = e,
        n = (0, r.bG)([F.default], () => F.default.getCurrentUser()),
        i = [];
    if (!t && !Object.values(u.A.settings.guilds?.guilds ?? {}).some((e) => null != e.joinSound)) {
        let e = (0, V.G2)(n);
        (B.Ay.canUseCustomCallSounds(n) || e) && i.push(a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL);
    }
    return i;
}
function en(e, t) {
    (0, c.TG)(
        e,
        (n) => {
            ((n.joinSound = void 0), er({ guildId: e, changeType: I.Vr.REMOVED, soundType: I.ib.ENTRY, location: t }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function ei(e, t, n) {
    (0, c.TG)(
        e,
        (i) => {
            let r = "0" === t.guildId,
                a = r ? I.FH.DEFAULT : I.FH.CUSTOM,
                s = null != i.joinSound ? I.Vr.UPDATED : I.Vr.ADDED;
            ((i.joinSound = { soundId: t.soundId, guildId: r ? "0" : t.guildId }),
                er({ guildId: e, changeType: s, soundSource: a, soundType: I.ib.ENTRY, location: n }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function er(e) {
    let { guildId: t, changeType: n, soundType: i, soundSource: r, location: a } = e;
    S.default.track(O.HAw.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, {
        location_stack: a,
        guild_id: "" === t ? 0 : Number(t),
        change_type: n,
        sound_type: i,
        sound_source: r,
    });
}
function ea(e) {
    let { location: t } = e;
    S.default.track(O.HAw.USER_CUSTOM_CALL_SOUND_SETTING_GUILD_REMOVED, { location_stack: t });
}
function es(e) {
    let { sound: t, location: n, section: i } = e;
    l.Ay.trackWithMetadata(O.HAw.EXPRESSION_FAVORITED, {
        location: n,
        expression_type: K.kx.SOUNDBOARD,
        expression_id: t.soundId,
        expression_name: t.name,
        expression_guild_id: t.guildId,
        expression_picker_section: null != i ? (0, W.A)(i) : void 0,
    });
}
