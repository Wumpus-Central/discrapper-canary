var i = n(439372),
    r = n(400492),
    a = n(312671),
    s = n(470710),
    l = n(803224),
    o = n(351906),
    d = n(977997),
    u = n(607567);
let c = (0, r.aN)("call_calling", a.A.getSoundpack());
class _ extends i.A {
    _initialize() {
        this.stores = new Map()
            .set(s.A, this.handleRingUpdate)
            .set(l.A, this.handleRingUpdate)
            .set(o.A, this.handleRingUpdate)
            .set(d.A, this.handleRingUpdate)
            .set(a.A, this.handleSoundpackUpdate);
    }
    _handleRing = (e) => {
        let t = d.A.getCurrentClientVoiceChannelId(null),
            n = null != t && u.Ay.countVoiceStatesForChannel(t) >= 2;
        null == t || n || !e || l.A.isSoundDisabled("call_calling") || o.A.disableSounds ? c.stop() : c.loop();
    };
    handleSoundpackUpdate = () => {
        (c.stop(), (c = (0, r.aN)("call_calling", a.A.getSoundpack())));
    };
    handleRingUpdate = () => {
        let e = s.A.getCalls().some(
            (e) => e.ringing.length > 0 && d.A.getCurrentClientVoiceChannelId(null) === e.channelId,
        );
        this._handleRing(e);
    };
}
let E = new _();
n.d(t, {}, { A: E });
