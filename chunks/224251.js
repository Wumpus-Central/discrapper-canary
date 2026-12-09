var i = n(451988),
    r = n(169604),
    a = n(401843),
    s = n(439372),
    l = n(628983),
    o = n(626584),
    d = n(652896),
    c = n(616356),
    u = n(46653),
    _ = n(495867),
    E = n(434349),
    A = n(294176),
    f = n(957658),
    h = n(134294),
    I = n(218189),
    p = n(652215),
    m = n(731854);
let g = "CallTransferManager",
    T = new o.A(g);
function S(e) {
    return async (t) => {
        try {
            await e(t);
        } catch (e) {
            T.error("Failed to handle remote voice command", e);
        }
    };
}
class N extends s.A {
    watchedStreamCarry = null;
    watchedStreamCarryTimeout = new i.Ep();
    askedDeviceInfoSessionIds = new Set();
    actions = {
        POST_CONNECTION_OPEN: S(() => {
            (this.askedDeviceInfoSessionIds.clear(), this.queryOtherDeviceInfo());
        }),
        VOICE_STATE_UPDATES: S((e) => this.handleVoiceStateUpdates(e)),
        PASSIVE_UPDATE_V2: S((e) => this.handleVoiceStateUpdates(e)),
        REMOTE_COMMAND_RECEIVED: S((e) => this.handleRemoteCommandReceived(e)),
        CALL_TRANSFER_WATCHED_STREAM_REQUESTED: S((e) => this.handleWatchedStreamRequested(e)),
        RTC_CONNECTION_STATE: S((e) => this.handleRTCConnectionState(e)),
    };
    _terminate() {
        this.clearWatchedStreamCarry();
    }
    handleRemoteCommandReceived = async (e) => {
        let { payload: t } = e,
            n = t.from_session_id;
        switch (t.type) {
            case I.ym.WATCHED_STREAM_QUERY:
                return void (0, E.pk)(
                    n,
                    (function () {
                        let e = u.default.getId(),
                            t = c.A.getAllActiveStreams().filter(
                                (t) => t.ownerId !== e && t.state !== p.XYD.ENDED && t.state !== p.XYD.FAILED,
                            );
                        if (0 === t.length) return null;
                        let n = l.A.getSelectedParticipantId(t[0].channelId),
                            i = t.find((e) => (0, d._z)(e) === n);
                        return (0, d._z)(i ?? t[0]);
                    })(),
                );
            case I.ym.DEVICE_INFO_QUERY:
                return void (0, E.rY)(n, await (0, A.H)());
            case I.ym.WATCHED_STREAM_STATE: {
                let e = this.watchedStreamCarry,
                    { stream_key: i } = t;
                if (null == e || e.sessionId !== n) return;
                if ("string" != typeof i) return void this.clearWatchedStreamCarry();
                ((e.streamKey = i), this.maybeWatchCarriedStream());
                return;
            }
        }
    };
    handleVoiceStateUpdates = (e) => {
        let { voiceStates: t } = e;
        t.some((e) => {
            let { userId: t } = e;
            return t === u.default.getId();
        }) && this.queryOtherDeviceInfo();
    };
    queryOtherDeviceInfo() {
        let e = (0, h.hW)();
        null == e ||
            !f.p.getConfig({ location: g }, f.O).enabled ||
            (null != _.A.getRemoteDisconnectVoiceChannelId() && r.A.clearRemoteDisconnectVoiceChannelId(),
            this.askedDeviceInfoSessionIds.has(e.sessionId) ||
                (this.askedDeviceInfoSessionIds.add(e.sessionId), (0, E.NZ)(e.sessionId)));
    }
    clearWatchedStreamCarry() {
        ((this.watchedStreamCarry = null), this.watchedStreamCarryTimeout.stop());
    }
    handleWatchedStreamRequested = (e) => {
        let { sessionId: t, channelId: n } = e;
        ((this.watchedStreamCarry = { sessionId: t, channelId: n }),
            this.watchedStreamCarryTimeout.start(15e3, () => this.clearWatchedStreamCarry()));
    };
    handleRTCConnectionState = (e) => {
        let { context: t } = e;
        t === m.x.DEFAULT && (this.maybeWatchCarriedStream(), this.queryOtherDeviceInfo());
    };
    maybeWatchCarriedStream() {
        let e = this.watchedStreamCarry;
        if (e?.streamKey == null || _.A.getChannelId() !== e.channelId || _.A.getState() !== p.S7L.RTC_CONNECTED)
            return;
        let { streamKey: t } = e;
        this.clearWatchedStreamCarry();
        let { ownerId: n, guildId: i } = (0, d.Iy)(t),
            r = c.A.getStreamForUser(n, i);
        null != r && (0, d._z)(r) === t && null == c.A.getActiveStreamForStreamKey(t) && (0, a.A9)(r);
    }
}
let C = new N();
n.d(t, {}, { A: C });
