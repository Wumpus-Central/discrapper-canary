var i = n(855986),
    r = n(451988),
    a = n(827343),
    s = n(169604),
    l = n(597798),
    o = n(401843),
    d = n(439372),
    u = n(628983),
    c = n(626584),
    _ = n(652896),
    E = n(674966),
    f = n(796774),
    A = n(209932),
    h = n(316747),
    I = n(123973),
    p = n(616356),
    m = n(46653),
    g = n(734057),
    T = n(24898),
    S = n(495867),
    N = n(287809),
    C = n(434349),
    O = n(294176),
    R = n(957658),
    y = n(134294),
    L = n(218189),
    b = n(652215),
    D = n(765682),
    v = n(731854);
let P = "CallTransferManager",
    M = new c.A(P);
function U() {
    return R.p.getConfig({ location: P }, R.O).remoteControls;
}
function w() {
    return U() && null != S.A.getChannelId();
}
function G(e) {
    return async (t) => {
        try {
            await e(t);
        } catch (e) {
            M.error("Failed to handle remote voice command", e);
        }
    };
}
class x extends d.A {
    watchedStreamCarry = null;
    watchedStreamCarryTimeout = new r.Ep();
    askedDeviceInfoSessionIds = new Set();
    actions = {
        POST_CONNECTION_OPEN: G(() => {
            (this.askedDeviceInfoSessionIds.clear(), this.queryOtherDeviceInfo());
        }),
        VOICE_STATE_UPDATES: G((e) => this.handleVoiceStateUpdates(e)),
        PASSIVE_UPDATE_V2: G((e) => this.handleVoiceStateUpdates(e)),
        REMOTE_COMMAND_RECEIVED: G((e) => this.handleRemoteCommandReceived(e)),
        CALL_TRANSFER_WATCHED_STREAM_REQUESTED: G((e) => this.handleWatchedStreamRequested(e)),
        RTC_CONNECTION_STATE: G((e) => this.handleRTCConnectionState(e)),
    };
    _terminate() {
        this.clearWatchedStreamCarry();
    }
    handleRemoteCommandReceived = async (e) => {
        let { payload: t } = e,
            n = t.from_session_id;
        switch (t.type) {
            case L.ym.WATCHED_STREAM_QUERY:
                return void (0, C.pk)(
                    n,
                    (function () {
                        let e = m.default.getId(),
                            t = p.A.getAllActiveStreams().filter(
                                (t) => t.ownerId !== e && t.state !== b.XYD.ENDED && t.state !== b.XYD.FAILED,
                            );
                        if (0 === t.length) return null;
                        let n = u.A.getSelectedParticipantId(t[0].channelId),
                            i = t.find((e) => (0, _._z)(e) === n);
                        return (0, _._z)(i ?? t[0]);
                    })(),
                );
            case L.ym.DEVICE_INFO_QUERY:
                return void (0, C.rY)(n, await (0, O.H)(), {
                    remoteControls: U(),
                    micUnavailable: !T.Ay.isEnabled() || !E.A.didHavePermission(D.iL.AUDIO),
                });
            case L.ym.VOICE_STATE_UPDATE: {
                let { self_mute: e, self_deaf: n } = t;
                if ("boolean" != typeof e || "boolean" != typeof n || !w()) return;
                i.Ay.Emitter.batched(() => {
                    let t = T.Ay.isSelfDeaf();
                    (n !== t && a.default.toggleSelfDeaf({ syncRemote: !1, location: P }),
                        n || (t && e) || e === T.Ay.getSettings().mute || a.default.setSelfMute(v.x.DEFAULT, e));
                });
                return;
            }
            case L.ym.DISCONNECT:
                if (!w()) return;
                l.default.disconnect();
                return;
            case L.ym.SOUNDBOARD_PLAY: {
                let { guild_id: e, sound_id: n } = t;
                if ("string" != typeof e || "string" != typeof n || !w()) return;
                await (async function (e, t) {
                    await (0, f.E7)({ disableAnalytics: !0 });
                    let n = A.A.getSound(e, t),
                        i = g.A.getChannel(S.A.getChannelId());
                    null != n &&
                        null != i &&
                        (0, I.Ay)(i) &&
                        (0, h.Au)(i) &&
                        (0, h.Ir)(N.default.getCurrentUser(), n, i) &&
                        ((0, h.v6)(i) || (0, h.Ak)(n, i.id));
                })(e, n);
                return;
            }
            case L.ym.WATCHED_STREAM_STATE: {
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
            return t === m.default.getId();
        }) && this.queryOtherDeviceInfo();
    };
    queryOtherDeviceInfo() {
        let e = (0, y.hW)();
        null == e ||
            !R.p.getConfig({ location: P }, R.O).enabled ||
            (null != S.A.getRemoteDisconnectVoiceChannelId() && s.A.clearRemoteDisconnectVoiceChannelId(),
            this.askedDeviceInfoSessionIds.has(e.sessionId) ||
                (this.askedDeviceInfoSessionIds.add(e.sessionId), (0, C.NZ)(e.sessionId)));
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
        t === v.x.DEFAULT && (this.maybeWatchCarriedStream(), this.queryOtherDeviceInfo());
    };
    maybeWatchCarriedStream() {
        let e = this.watchedStreamCarry;
        if (e?.streamKey == null || S.A.getChannelId() !== e.channelId || S.A.getState() !== b.S7L.RTC_CONNECTED)
            return;
        let { streamKey: t } = e;
        this.clearWatchedStreamCarry();
        let { ownerId: n, guildId: i } = (0, _.Iy)(t),
            r = p.A.getStreamForUser(n, i);
        null != r && (0, _._z)(r) === t && null == p.A.getActiveStreamForStreamKey(t) && (0, o.A9)(r);
    }
}
let k = new x();
n.d(t, {}, { A: k });
