n(321073);
var i = n(73153),
    r = n(272355),
    l = n(400492),
    s = n(312671),
    a = n(46653),
    o = n(495867),
    c = n(309010),
    u = n(741961),
    d = n(3137),
    h = n(559908),
    _ = n(652215);
let A = (0, l.aN)("poggermode_applause", s.A.getSoundpack()),
    C = !1,
    E = !1,
    f = [],
    g = null;
function T() {
    (A.stop(), (C = !1));
}
function p() {
    let e = d.A.isEnabled(),
        t = d.A.comboSoundsEnabled;
    return !!e && !!t && null != c.Ay.getChannelId();
}
function m() {
    if (0 === f.length || !p() || E) return;
    E = !0;
    let [e, t] = f[f.length - 1];
    ((0, l.Ak)(e, t), (g = setTimeout(S, 1e3)));
}
function S() {
    (f.pop(), (E = !1), m());
}
class N extends r.A {
    _initialize() {
        (h.Ay.addChangeListener(this.startAudio),
            i.h.subscribe("RTC_CONNECTION_STATE", this.setVolume),
            i.h.subscribe("TYPING_STOP", this.stopAudio),
            i.h.subscribe("TYPING_STOP_LOCAL", this.stopAudio),
            i.h.subscribe("CHANNEL_SELECT", this.stopAudio),
            i.h.subscribe("POGGERMODE_SETTINGS_UPDATE", this.stopAudio));
    }
    _terminate() {
        (h.Ay.removeChangeListener(this.startAudio),
            i.h.unsubscribe("RTC_CONNECTION_STATE", this.setVolume),
            i.h.unsubscribe("TYPING_STOP", this.stopAudio),
            i.h.unsubscribe("TYPING_STOP_LOCAL", this.stopAudio),
            i.h.unsubscribe("CHANNEL_SELECT", this.stopAudio),
            i.h.unsubscribe("POGGERMODE_SETTINGS_UPDATE", this.stopAudio),
            clearTimeout(g));
    }
    setVolume(e) {
        let { state: t } = e;
        t === _.S7L.RTC_CONNECTED ? (A.volume = 0.1) : (A.volume = 1);
    }
    handleTypingStop(e) {
        let { userId: t } = e;
        a.default.getId() === t && T();
    }
    stopAudio() {
        T();
    }
    startAudio() {
        if (!p()) return;
        let e = c.Ay.getChannelId();
        if (null == e) return;
        let t = a.default.getId(),
            n = u.A.isTyping(e, t),
            i = h.Ay.getUserCombo(t, e),
            r = i?.multiplier ?? 1;
        n && r >= 7 ? C || (A.loop(), (C = !0)) : T();
    }
    playAchievementUnlockSound() {
        p() &&
            (function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                    n = o.A.isConnected();
                (f.push([e, t * (n ? 0.1 : 1)]), m());
            })("poggermode_achievement_unlock");
    }
}
let I = new N();
n.d(t, {}, { A: I });
