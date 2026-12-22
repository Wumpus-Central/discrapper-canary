var i = n(439372),
    r = n(616356),
    a = n(46653),
    s = n(458977),
    l = n(572164),
    o = n(121862),
    d = n(696016);
class u extends i.A {
    callback = null;
    actions = { CLIPS_REMOTE_TRIGGER: (e) => this.handleRemoteClipTrigger(e) };
    registerCallback(e) {
        this.callback = e;
    }
    unregisterCallback() {
        this.callback = null;
    }
    handleRemoteClipTrigger(e) {
        let { userId: t, applicationId: n, partyId: i, remoteClipId: u } = e;
        !s.A.getConfig({ location: "maybeSendRemoteClipTrigger" }).enableDistributedClips ||
            t === a.default.getId() ||
            (d.GU.info("Received remote clip trigger", { userId: t, applicationId: n, partyId: i }),
            null != (0, o.Ys)().find((e) => e.id === n) &&
                (0, l.T)() &&
                (null == r.A.getCurrentUserActiveStream() || r.A.getStreamerActiveStreamMetadata()?.id === n) &&
                this.callback?.(t, u));
    }
}
let c = new u();
n.d(t, {}, { A: c });
