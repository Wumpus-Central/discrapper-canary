var i = n(439372),
    r = n(933958),
    a = n(626584),
    s = n(616356),
    l = n(495867),
    o = n(723702),
    d = n(253400),
    u = n(628983);
let c = new a.A("CallDisplaySleepManager"),
    _ = null,
    E = !1,
    f = Promise.resolve();
function A() {
    f = f
        .then(async () => {
            if (E) null == _ && (_ = (await d.Ay.blockDisplaySleep()) ?? null);
            else {
                if (null == _) return;
                let e = _;
                ((_ = null), d.Ay.unblockDisplaySleep(e));
            }
        })
        .catch((e) => {
            c.error("Failed to update the display sleep blocker", e);
        });
}
function h() {
    let e,
        t =
            null != (e = l.A.getChannelId()) &&
            (u.A.getVideoParticipants(e).length > 0 ||
                (u.A.getStreamParticipants(e).length > 0 && s.A.getAllActiveStreamsForChannel(e).length > 0) ||
                (u.A.getActivityParticipants(e).length > 0 && null != r.Ay.getSelfEmbeddedActivityForChannel(e)));
    t !== E && ((E = t), A());
}
class I extends i.A {
    _initialize() {
        !o.isPlatformEmbedded ||
            __OVERLAY__ ||
            (this.stores = new Map().set(l.A, h).set(u.A, h).set(s.A, h).set(r.Ay, h));
    }
    _terminate() {
        ((E = !1), A());
    }
}
let p = new I();
n.d(t, {}, { A: p });
