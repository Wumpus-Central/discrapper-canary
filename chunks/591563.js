n.d(t, { Nu: () => p, oG: () => I, iq: () => m, O9: () => h });
var i = n(73153),
    r = n(46653),
    a = n(3137),
    s = n(559908),
    l = n(435558),
    o = n.n(l),
    d = n(129230),
    u = n(31408),
    c = n(652215);
function _(e) {
    switch (e) {
        case u.uD.CHAT_INPUT:
            return "chat_input";
        case u.uD.MENTION:
            return "mention";
        case u.uD.VOICE_USER:
            return "voice_user";
    }
}
function E(e) {
    switch (e) {
        case u.k.CHAT_INPUT:
            return "chat_input";
        case u.k.MEMBER_USER:
            return "member_user";
        case u.k.REACTION:
            return "reaction";
        case u.k.CALL_TILE:
            return "call_tile";
    }
}
function f(e, t) {
    return Object.entries(e)
        .filter((e) => {
            let [t, n] = e;
            return n;
        })
        .map((e) => {
            let [n] = e;
            return t(Number.parseInt(n));
        });
}
let A = o().throttle((e) => {
    let {
        enabled: t,
        combosEnabled: n,
        combosRequiredCount: i,
        screenshakeEnabled: r,
        shakeIntensity: a,
        screenshakeEnabledLocations: s,
        confettiEnabled: l,
        confettiSize: o,
        confettiCount: u,
        confettiEnabledLocations: A,
    } = e;
    d.default.track(c.HAw.POGGERMODE_SETTINGS_UPDATED, {
        enabled: t,
        combos_enabled: n,
        combos_required_count: i,
        screenshake_enabled: r,
        shake_intensity: a,
        screenshake_enabled_locations: f(s, _),
        confetti_enabled: l,
        confetti_size: o,
        confetti_count: u,
        confetti_enabled_locations: f(A, E),
    });
}, 5e3);
function h(e) {
    (i.h.dispatch({ type: "POGGERMODE_SETTINGS_UPDATE", settings: e }), A({ ...a.A.getState(), ...e }));
}
function I(e) {
    i.h.dispatch({ type: "POGGERMODE_UPDATE_COMBO", ...e });
}
function p(e) {
    i.h.dispatch({ type: "POGGERMODE_UPDATE_MESSAGE_COMBO", comboMessage: { ...e, displayed: !0 } });
}
function m(e, t) {
    let n = r.default.getId(),
        a = s.Ay.getUserCombo(n, e);
    null != a &&
        i.h.dispatch({
            type: "POGGERMODE_UPDATE_MESSAGE_COMBO",
            comboMessage: { combo: a, channelId: e, messageId: t, displayed: !1 },
        });
    let l = null != a && a?.value > 0 ? (a?.multiplier ?? 0) + 1 : 1;
    i.h.dispatch({ type: "POGGERMODE_UPDATE_COMBO", channelId: e, userId: n, multiplier: l, value: 0 });
}
