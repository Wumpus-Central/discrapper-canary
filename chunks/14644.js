n.d(t, { A: () => I });
var i = n(439372),
    r = n(674966),
    a = n(312006),
    s = n(105530),
    l = n(288737),
    o = n(46653),
    d = n(734057),
    u = n(24898),
    c = n(495867),
    _ = n(652215),
    E = n(765682);
let f = null;
function A() {
    (r.A.requestPermission(E.iL.AUDIO).then((e) => {}),
        u.Ay.getMode() === _.TBI.PUSH_TO_TALK && r.A.requestPermission(E.iL.INPUT_MONITORING));
}
class h extends i.A {
    actions = {
        VOICE_STATE_UPDATES: this.handleVoiceStateUpdates,
        VOICE_CHANNEL_SELECT: this.handleVoiceChannelSelect,
    };
    handleVoiceChannelSelect(e) {
        let { channelId: t } = e;
        null == t && (f = null);
    }
    handleVoiceStateUpdates(e) {
        let { voiceStates: t } = e;
        t.forEach((e) => {
            var t;
            let { userId: n, channelId: i } = e;
            if (null != i && o.default.getId() === n && null != c.A.getRTCConnectionId() && f !== i) {
                if (!d.A.getChannel(i)?.isListenModeCapable() || a.Ay.isSpeaker(n, i)) {
                    ((f = i), A());
                    return;
                }
                ((t = new l.A(e)), (0, s.eY)(t) === s.zF.REQUESTED_TO_SPEAK_AND_AWAITING_USER_ACK && ((f = i), A()));
            }
        });
    }
}
let I = new h();
