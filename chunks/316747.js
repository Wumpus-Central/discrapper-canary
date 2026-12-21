let i;
(n.d(t, {
    Au: () => Z,
    Ir: () => J,
    wH: () => X,
    do: () => Q,
    fh: () => en,
    CZ: () => et,
    Ak: () => ee,
    Dv: () => er,
    ND: () => el,
    Ni: () => eo,
    un: () => ea,
    VE: () => ei,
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
    f = n(517846),
    A = n(620632),
    h = n(793574),
    I = n(121681),
    p = n(669700),
    m = n(807348),
    g = n(787763),
    T = n(734057),
    S = n(495867),
    N = n(309010),
    C = n(129230),
    O = n(942875),
    R = n(209932);
n(980504);
var y = n(652215),
    L = n(682901);
function b(e, t, n, i, r) {
    let a = T.A.getChannel(N.Ay.getVoiceChannelId()),
        s = a?.getGuildId(),
        l = S.A.getMediaSessionId(),
        o = S.A.getRTCConnectionId(),
        d = g.Ay.getCurrentGameForAnalytics()?.name,
        c =
            null != n.soundPack
                ? (0, O.M8)(n.soundPack)
                : "0" === n.guildId &&
                  R.A.getPremiumSounds().some((e) => {
                      let { soundId: t } = e;
                      return t === n.soundId;
                  }),
        u = s !== n.guildId && "0" !== n.guildId,
        _ = "0" === n.guildId ? "default" : u ? "custom-external" : "custom",
        E = u && i !== m.ib.ECHO;
    C.default.track(y.HAw.PREMIUM_FEATURE_USAGE, {
        feature_name: L.Ae.SOUNDBOARD_PLAY,
        feature_tier: E ? L.tz.PREMIUM_STANDARD : L.tz.FREE,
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
var D = n(977997),
    v = n(855986),
    P = n(194486);
class M extends v.Ay.PersistedStore {
    static displayName = "VoiceChannelEffectsPersistedStore";
    static persistKey = "VoiceChannelEffectsPersistedStore";
    initialize(e) {
        i = e?.animationType ?? P.B.PREMIUM;
    }
    getState() {
        return { animationType: i };
    }
}
let U = new M(s.h, {
    VOICE_CHANNEL_EFFECT_TOGGLE_ANIMATION_TYPE: function () {
        i = i === P.B.BASIC ? P.B.PREMIUM : P.B.BASIC;
    },
});
var w = n(716365);
function G(e) {
    let t = new AbortController(),
        n = (0, E.throttle)((n) => {
            N.Ay.getVoiceChannelId() !== e && null == D.A.getVoiceStateForChannel(e) && t.abort();
        }, 1e3);
    return { abortController: t, onRequestProgress: n };
}
var x = n(95701),
    k = n(46653),
    F = n(24898),
    B = n(576705),
    V = n(287809),
    H = n(927578),
    j = n(427262),
    W = n(796774),
    Y = n(123973),
    K = n(246042),
    $ = n(984813),
    z = n(698279);
function X() {
    let e = d.dG.getSetting();
    return e?.volume ?? 100;
}
function q(e, t) {
    return (
        t?.guild_id == null || B.A.can(y.xBc.USE_EXTERNAL_SOUNDS, t) || "0" === e.guildId || e.guildId === t?.guild_id
    );
}
function Q(e, t) {
    return (0, O.LS)(t) && (!H.Ay.canUseSoundboardEverywhere(e) || !t.available);
}
function J(e, t, n) {
    let i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
    return (
        !Q(e, t) &&
        (H.Ay.canUseSoundboardEverywhere(e) || t.guildId === n?.guild_id || "0" === t.guildId) &&
        q(t, n) &&
        (!i || t.available)
    );
}
function Z(e) {
    let { mute: t, suppress: n } = (0, _.k)({ channel: e });
    return !t && !n;
}
function ee(e, t, n, i) {
    ((0, W.qP)(t, e),
        (function (e, t, n, i, r) {
            let a = null != t.emojiId ? I.Ay.getCustomEmojiById(t.emojiId) : null,
                { abortController: s, onRequestProgress: l } = G(e),
                o = { sound_id: t.soundId, emoji_id: t.emojiId, emoji_name: t.emojiName ?? a?.name };
            ("0" !== t.guildId && (o.source_guild_id = t.guildId),
                A.Bo.post({
                    url: y.Rsh.SEND_SOUNDBOARD_SOUND(e),
                    body: o,
                    signal: s.signal,
                    onRequestProgress: l,
                    rejectWithError: !0,
                }).then(
                    () => {
                        N.Ay.getVoiceChannelId() === e && (0, p.hs)(f.w.SOUNDBOARD_SOUND_SENT);
                    },
                    () => {
                        if (s.signal.aborted) return;
                    },
                ),
                b(i ?? [], n, t, m.ib.DEFAULT, r));
        })(t, e, __OVERLAY__, n, i),
        s.h.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: e.soundId }));
}
function et(e, t, n) {
    ((0, W.qP)(t, e),
        (function (e, t, n, i) {
            let { abortController: r, onRequestProgress: a } = G(e),
                s = { sound_id: t.soundId, source_guild_id: t.guildId };
            (A.Bo.post({
                url: y.Rsh.SEND_SOUNDBOARD_ECHO(e),
                body: s,
                signal: r.signal,
                onRequestProgress: a,
                rejectWithError: !0,
            }).then(y.FXj, () => {
                if (r.signal.aborted) return;
            }),
                b(i ?? [], n, t, m.ib.ECHO));
        })(t, e, __OVERLAY__, n),
        s.h.dispatch({ type: "SOUNDBOARD_TRACK_USAGE", soundId: e.soundId }));
}
async function en(e) {
    let t = V.default.getCurrentUser(),
        n = (0, o.A)(),
        i = (0, $.z0)(e);
    if (null == n || x.Do.has(n.type) || null == i || !H.Ay.canUseCustomCallSounds(t) || !(0, Y.lI)()) return;
    await (0, W.E7)();
    let r = i.soundId,
        a = "0" === i.guildId ? R.A.getSoundById(r) : R.A.getSound(i.guildId, r);
    if (null != a) {
        var s;
        let e;
        if (
            !q(a, n) ||
            !J(t, a, n, !0) ||
            !Z(n) ||
            ((e = D.A.getVoiceState(n.getGuildId(), k.default.getId())), F.Ay.isDeaf() || e?.isVoiceDeafened() === !0)
        )
            return null;
        ((s = n.id),
            (0, W.qP)(s, a),
            (function (e, t, n) {
                let { abortController: i, onRequestProgress: r } = G(e),
                    a = U.getState().animationType ?? P.B.BASIC,
                    s = { animation_type: a, animation_id: (0, w.oS)(a, w.m4) };
                (A.Bo.post({
                    url: y.Rsh.CUSTOM_CALL_SOUNDS(e),
                    body: s,
                    signal: i.signal,
                    onRequestProgress: r,
                    rejectWithError: !0,
                }).then(y.FXj, () => {
                    if (i.signal.aborted) return;
                }),
                    b([h.A.CHANNEL_CALL], n, t, m.ib.ENTRY));
            })(s, a, __OVERLAY__));
    }
}
function ei(e) {
    let { isSoundboardButtonDisabled: t = !1 } = e,
        n = (0, r.bG)([V.default], () => V.default.getCurrentUser()),
        i = [];
    if (!t && !Object.values(u.A.settings.guilds?.guilds ?? {}).some((e) => null != e.joinSound)) {
        let e = (0, j.G2)(n);
        (H.Ay.canUseCustomCallSounds(n) || e) && i.push(a.M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL);
    }
    return i;
}
function er(e, t) {
    (0, c.TG)(
        e,
        (n) => {
            ((n.joinSound = void 0), es({ guildId: e, changeType: m.Vr.REMOVED, soundType: m.ib.ENTRY, location: t }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function ea(e, t, n) {
    (0, c.TG)(
        e,
        (i) => {
            let r = "0" === t.guildId,
                a = r ? m.FH.DEFAULT : m.FH.CUSTOM,
                s = null != i.joinSound ? m.Vr.UPDATED : m.Vr.ADDED;
            ((i.joinSound = { soundId: t.soundId, guildId: r ? "0" : t.guildId }),
                es({ guildId: e, changeType: s, soundSource: a, soundType: m.ib.ENTRY, location: n }));
        },
        c.Sb.INFREQUENT_USER_ACTION,
    );
}
function es(e) {
    let { guildId: t, changeType: n, soundType: i, soundSource: r, location: a } = e;
    C.default.track(y.HAw.USER_CUSTOM_CALL_SOUND_SETTING_UPDATED, {
        location_stack: a,
        guild_id: "" === t ? 0 : Number(t),
        change_type: n,
        sound_type: i,
        sound_source: r,
    });
}
function el(e) {
    let { location: t } = e;
    C.default.track(y.HAw.USER_CUSTOM_CALL_SOUND_SETTING_GUILD_REMOVED, { location_stack: t });
}
function eo(e) {
    let { sound: t, location: n, section: i } = e;
    l.Ay.trackWithMetadata(y.HAw.EXPRESSION_FAVORITED, {
        location: n,
        expression_type: z.kx.SOUNDBOARD,
        expression_id: t.soundId,
        expression_name: t.name,
        expression_guild_id: t.guildId,
        expression_picker_section: null != i ? (0, K.A)(i) : void 0,
    });
}
