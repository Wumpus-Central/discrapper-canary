n.d(t, { A: () => A });
var i = n(192308),
    r = n(186111),
    a = n(723702),
    s = n(517846),
    l = n(439372),
    o = n(426620),
    d = n(31717),
    c = n(309010),
    u = n(274184),
    _ = n(669700);
class E extends l.A {
    timer = null;
    fired = !1;
    enabled;
    isPlatformBusy;
    constructor({ enabled: e = !0, isPlatformBusy: t }) {
        (super(), (this.enabled = e), (this.isPlatformBusy = t));
    }
    actions = { POST_CONNECTION_OPEN: () => this.schedule(6e4), LOGOUT: () => this.reset() };
    _initialize() {
        this.schedule(6e4);
    }
    _terminate() {
        this.reset();
    }
    schedule(e) {
        this.enabled &&
            !this.fired &&
            null == this.timer &&
            (this.timer = setTimeout(() => {
                ((this.timer = null), this.fireIfQuiet());
            }, e));
    }
    reset() {
        (null != this.timer && clearTimeout(this.timer), (this.timer = null), (this.fired = !1));
    }
    isUserBusy() {
        let e = c.Ay.getChannelId();
        return (
            null != c.Ay.getVoiceChannelId() ||
            (null != e && "" !== d.A.getDraft(e, d.C.ChannelMessage)) ||
            null != o.A.getType() ||
            null != u.Ay.getCurrentSurvey() ||
            this.isPlatformBusy()
        );
    }
    fireIfQuiet() {
        this.isUserBusy() ? this.schedule(3e4) : ((this.fired = !0), (0, _.hs)(s.w.NPS_TRIGGER));
    }
}
let A = new E({ enabled: (0, a.xl)() && !__OVERLAY__, isPlatformBusy: () => (0, i.ue)() || r.A.hasLayers() });
