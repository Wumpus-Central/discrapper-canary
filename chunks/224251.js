var i = n(855986),
    r = n(451988),
    a = n(827343),
    s = n(169604),
    l = n(597798),
    o = n(401843),
    d = n(439372),
    c = n(628983),
    u = n(626584),
    _ = n(652896),
    E = n(616356),
    A = n(46653),
    f = n(24898),
    h = n(495867),
    I = n(434349),
    p = n(294176),
    m = n(957658),
    g = n(134294),
    T = n(218189),
    S = n(652215),
    N = n(731854);
let C = "CallTransferManager",
    O = new u.A(C);
function R() {
    return m.p.getConfig({ location: C }, m.O).remoteControls;
}
function y(e) {
    return async (t) => {
        try {
            await e(t);
        } catch (e) {
            O.error("Failed to handle remote voice command", e);
        }
    };
}
class L extends d.A {
    watchedStreamCarry = null;
    watchedStreamCarryTimeout = new r.Ep();
    askedDeviceInfoSessionIds = new Set();
    actions = {
        POST_CONNECTION_OPEN: y(() => {
            (this.askedDeviceInfoSessionIds.clear(), this.queryOtherDeviceInfo());
        }),
        VOICE_STATE_UPDATES: y((e) => this.handleVoiceStateUpdates(e)),
        PASSIVE_UPDATE_V2: y((e) => this.handleVoiceStateUpdates(e)),
        REMOTE_COMMAND_RECEIVED: y((e) => this.handleRemoteCommandReceived(e)),
        CALL_TRANSFER_WATCHED_STREAM_REQUESTED: y((e) => this.handleWatchedStreamRequested(e)),
        RTC_CONNECTION_STATE: y((e) => this.handleRTCConnectionState(e)),
    };
    _terminate() {
        this.clearWatchedStreamCarry();
    }
    handleRemoteCommandReceived = async (e) => {
        let { payload: t } = e,
            n = t.from_session_id;
        switch (t.type) {
            case T.ym.WATCHED_STREAM_QUERY:
                return void (0, I.pk)(
                    n,
                    (function () {
                        let e = A.default.getId(),
                            t = E.A.getAllActiveStreams().filter(
                                (t) => t.ownerId !== e && t.state !== S.XYD.ENDED && t.state !== S.XYD.FAILED,
                            );
                        if (0 === t.length) return null;
                        let n = c.A.getSelectedParticipantId(t[0].channelId),
                            i = t.find((e) => (0, _._z)(e) === n);
                        return (0, _._z)(i ?? t[0]);
                    })(),
                );
            case T.ym.DEVICE_INFO_QUERY:
                return void (0, I.rY)(n, await (0, p.H)(), R());
            case T.ym.VOICE_STATE_UPDATE: {
                let { self_mute: e, self_deaf: n } = t;
                if ("boolean" != typeof e || "boolean" != typeof n || !R() || null == h.A.getChannelId()) return;
                i.Ay.Emitter.batched(() => {
                    (n !== f.Ay.isSelfDeaf() && a.default.toggleSelfDeaf({ syncRemote: !1, location: C }),
                        n || e === f.Ay.getSettings().mute || a.default.setSelfMute(N.x.DEFAULT, e));
                });
                return;
            }
            case T.ym.DISCONNECT:
                if (!R() || null == h.A.getChannelId()) return;
                l.default.disconnect();
                return;
            case T.ym.WATCHED_STREAM_STATE: {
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
            return t === A.default.getId();
        }) && this.queryOtherDeviceInfo();
    };
    queryOtherDeviceInfo() {
        let e = (0, g.hW)();
        null == e ||
            !m.p.getConfig({ location: C }, m.O).enabled ||
            (null != h.A.getRemoteDisconnectVoiceChannelId() && s.A.clearRemoteDisconnectVoiceChannelId(),
            this.askedDeviceInfoSessionIds.has(e.sessionId) ||
                (this.askedDeviceInfoSessionIds.add(e.sessionId), (0, I.NZ)(e.sessionId)));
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
        t === N.x.DEFAULT && (this.maybeWatchCarriedStream(), this.queryOtherDeviceInfo());
    };
    maybeWatchCarriedStream() {
        let e = this.watchedStreamCarry;
        if (e?.streamKey == null || h.A.getChannelId() !== e.channelId || h.A.getState() !== S.S7L.RTC_CONNECTED)
            return;
        let { streamKey: t } = e;
        this.clearWatchedStreamCarry();
        let { ownerId: n, guildId: i } = (0, _.Iy)(t),
            r = E.A.getStreamForUser(n, i);
        null != r && (0, _._z)(r) === t && null == E.A.getActiveStreamForStreamKey(t) && (0, o.A9)(r);
    }
}
let b = new L();
n.d(t, {}, { A: b });
