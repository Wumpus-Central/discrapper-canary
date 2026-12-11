(n.d(t, { i: () => G, A: () => x }), n(321073));
var i = n(284009),
    r = n.n(i),
    a = n(205693),
    s = n(451988),
    l = n(439372),
    o = n(77729),
    d = n(608960),
    c = n(787763),
    u = n(209932),
    _ = n(46653),
    E = n(734057),
    A = n(24898),
    f = n(495867),
    h = n(309010),
    I = n(485296),
    p = n(977997),
    m = n(507868),
    g = n(419490);
class T {
    timeline = [];
    timelineLength;
    clipNow;
    constructor(e = 3e5, t) {
        ((this.timelineLength = e), (this.clipNow = t));
    }
    clear() {
        this.timeline.length = 0;
    }
    updateLength(e) {
        ((this.timelineLength = e), this.cull());
    }
    add(e) {
        if (0 === this.timeline.length || this.timeline[this.timeline.length - 1].timestamp <= e.timestamp) {
            (this.timeline.push(e), this.cull());
            return;
        }
        let t = this.timeline.length;
        for (let n = this.timeline.length - 1; n >= 0; n--)
            if (this.timeline[n].timestamp <= e.timestamp) {
                t = n + 1;
                break;
            }
        (t === this.timeline.length && this.timeline[0].timestamp > e.timestamp && (t = 0),
            this.timeline.splice(t, 0, e),
            this.cull());
    }
    read(e, t) {
        return (this.cull(), this.timeline.filter((n) => n.timestamp >= e && n.timestamp <= t));
    }
    cull() {
        let e = this.clipNow() - this.timelineLength;
        for (; this.timeline.length > 0 && this.timeline[0].timestamp < e;) this.timeline.shift();
    }
}
var S = n(732752),
    N = n(572164),
    C = n(395378);
class O {
    closed = [];
    active = new Map();
    update(e, t) {
        for (let [n, i] of this.active)
            !e.has(n) && ((i.endMs = t), this.active.delete(n), i.endMs > i.startMs && this.closed.push(i));
        for (let n of e) this.active.has(n) || this.active.set(n, { userId: n, startMs: t });
    }
    pruneEndedBefore(e) {
        0 === this.closed.length ||
            (this.closed[0].endMs ?? 1 / 0) >= e ||
            (this.closed = this.closed.filter((t) => (t.endMs ?? 1 / 0) >= e));
    }
    activeAt(e, t) {
        let n = this.active.get(e);
        return null != n && n.startMs <= t
            ? n
            : this.closed.find((n) => n.userId === e && n.startMs <= t && (n.endMs ?? 1 / 0) > t);
    }
    get intervals() {
        return [...this.closed, ...this.active.values()];
    }
}
class R {
    reach = new O();
    speaking = new O();
    consent = new O();
    remoteDepartedAtMs = new Map();
    retainedFrom = new Set();
    update(e, t, n, i) {
        let r = new Set();
        for (let t of e.states) t.userId !== e.localUserId && r.add(t.userId);
        for (let e of r) this.remoteDepartedAtMs.set(e, null);
        for (let [e, t] of this.remoteDepartedAtMs) null != t || r.has(e) || this.remoteDepartedAtMs.set(e, n);
        let a = n - i;
        for (let { fromMs: e } of this.retainedFrom) a = Math.min(a, e);
        for (let [e, t] of this.remoteDepartedAtMs) null != t && t < a && this.remoteDepartedAtMs.delete(e);
        let s = (function (e) {
            let t = new Set();
            if (e.voiceRecordingDisabled) return t;
            for (let n of e.states) {
                if (!n.selfMute && !n.mute && !n.selfDeaf && !n.deaf && !n.suppress) {
                    if (n.userId === e.localUserId) {
                        e.localMuted || e.localDeafened || !e.localHasInputDevice || t.add(n.userId);
                        continue;
                    }
                    !e.localDeafened &&
                        !e.isLocallyMuted(n.userId) &&
                        e.allowsVoiceRecording(n.userId) &&
                        t.add(n.userId);
                }
            }
            return t;
        })(e);
        (this.reach.update(s, n),
            this.speaking.update(new Set(Array.from(s).filter(t)), n),
            this.consent.update(
                new Set(Array.from(this.remoteDepartedAtMs.keys()).filter((t) => e.allowsVoiceRecording(t))),
                n,
            ),
            this.reach.pruneEndedBefore(a),
            this.speaking.pruneEndedBefore(a),
            this.consent.pruneEndedBefore(a));
    }
    deactivate(e) {
        for (let [t, n] of (this.reach.update(new Set(), e),
        this.speaking.update(new Set(), e),
        this.remoteDepartedAtMs))
            null == n && this.remoteDepartedAtMs.set(t, e);
    }
    retainFrom(e) {
        let t = { fromMs: e };
        return (this.retainedFrom.add(t), () => this.retainedFrom.delete(t));
    }
    capture(e, t, n, i, r) {
        let a = new Map();
        for (let e of this.remoteDepartedAtMs.keys()) {
            if (r?.(e) === !1) continue;
            let n = this.consent.activeAt(e, t);
            null != n && a.set(e, n.startMs);
        }
        function s(t) {
            return t.flatMap((t) => {
                let n = Math.max(t.startMs, e);
                if (t.userId !== i) {
                    let e = a.get(t.userId);
                    if (null == e) return [];
                    n = Math.max(n, e);
                }
                return n >= (t.endMs ?? 1 / 0) ? [] : [{ userId: t.userId, startMs: n, endMs: t.endMs }];
            });
        }
        return { reach: s(this.reach.intervals), speaking: s(this.speaking.intervals), triggeredAtMs: n };
    }
}
var y = n(627894),
    L = n(31048),
    b = n(997649),
    D = n(520643),
    v = n(335182),
    P = n(598213),
    M = n(799),
    U = n(696016);
function w() {
    return Math.max(g.Ay.getSettings().clipsLength, 6e4);
}
class G extends l.A {
    participation;
    participationActive = !1;
    pendingHistoryReleases = new Set();
    timeline;
    scheduledClips = [];
    decisionSignals = (0, b.AS)();
    sessionEndTimeout = new s.Ep();
    currentSessionGameKey = null;
    pendingSessionGameKey = null;
    sessionRestart = null;
    constructor() {
        (super(), (this.timeline = new T(w(), L.l)));
    }
    actions = {
        CLIPS_SIGNAL_CREATED: (e) => this.handleClipsSignalCreated(e.signal, e.timestamp),
        CLIPS_ML_DETECTION: (e) => this.handleMlDetection(e.detections),
        SPEAKING: (e) => this.handleSpeaking(e),
        GUILD_SOUNDBOARD_SOUND_PLAY_START: (e) => this.handleSoundboardPlayStart(e),
        GUILD_SOUNDBOARD_SOUND_PLAY_END: (e) => this.handleSoundboardPlayEnd(e),
        RUNNING_GAMES_CHANGE: () => {
            this.handleRunningGamesChange().catch((e) => U.GU.error("decider: handleRunningGamesChange failed", e));
        },
        VOICE_CHANNEL_SELECT: () => {
            this.handleVoiceChannelSelect().catch((e) => U.GU.error("decider: handleVoiceChannelSelect failed", e));
        },
        CLIPS_SETTINGS_UPDATE: () => this.handleSettingsUpdate(),
        CLIPS_SESSION_END_REQUESTED: () => {
            this.restartActiveSession().catch((e) => U.GU.error("decider: restartActiveSession failed", e));
        },
    };
    stores = new Map()
        .set(p.A, () => this.updateParticipation())
        .set(A.Ay, () => this.updateParticipation())
        .set(f.A, () => this.updateParticipation())
        .set(I.A, () => this.updateParticipation())
        .set(g.Ay, () => this.updateParticipation());
    updateParticipation() {
        let e = f.A.getChannelId();
        if (
            !(0, N.T)() ||
            !g.Ay.getEnableAutoclipping() ||
            null == e ||
            E.A.getChannel(e)?.isGuildStageVoice() === !0
        ) {
            (this.participationActive && this.participation?.deactivate((0, L.l)()), (this.participationActive = !1));
            return;
        }
        ((this.participationActive = !0), (this.participation ??= new R()));
        let t = Object.values(p.A.getVoiceStatesForChannel(e));
        this.participation.update(
            {
                states: t,
                localUserId: _.default.getId(),
                localMuted: A.Ay.isMute(),
                localDeafened: A.Ay.isDeaf(),
                localHasInputDevice: Object.values(A.Ay.getInputDevices()).some((e) => !e.disabled),
                voiceRecordingDisabled: !1,
                isLocallyMuted: (e) => A.Ay.isLocalMute(e),
                allowsVoiceRecording: (e) => g.Ay.isVoiceRecordingAllowedForUser(e),
            },
            (e) => I.A.isSpeaking(e),
            (0, L.l)(),
            w(),
        );
    }
    handleClipsSignalCreated(e, t) {
        this.isSignalEnabled(e.type) && this.process(e, t);
    }
    handleMlDetection(e) {
        for (let t of e) {
            let e = this.decisionSignals.audioModelDataPerUser[t.user_id];
            for (let n of (null == e &&
                ((e = { laughterData: [], shoutingData: [], rmsData: [] }),
                (this.decisionSignals.audioModelDataPerUser[t.user_id] = e)),
            t.data_points))
                "laughter" === n.label
                    ? (e.laughterData.push({ timestamp_ms: n.timestamp_ms, value: n.confidence }),
                      (0, b.Ll)(e.laughterData, 0.5) &&
                          this.process(
                              { type: U.Gy.LAUGHTER, userId: t.user_id, confidence: n.confidence },
                              n.timestamp_ms,
                          ))
                    : "shouting" === n.label
                      ? (e.shoutingData.push({ timestamp_ms: n.timestamp_ms, value: n.confidence }),
                        (0, b.Ll)(e.shoutingData, 0.35) &&
                            this.process(
                                { type: U.Gy.SHOUTING, userId: t.user_id, confidence: n.confidence },
                                n.timestamp_ms,
                            ))
                      : "rms" === n.label && e.rmsData.push({ timestamp_ms: n.timestamp_ms, value: n.confidence });
        }
    }
    handleSpeaking(e) {
        (0, N.T)() &&
            e.context === a.x.DEFAULT &&
            this.process({ type: U.Gy.SPEAKING, speakingFlags: e.speakingFlags, userId: e.userId });
    }
    handleSoundboardPlayStart(e) {
        if (!(0, N.T)()) return;
        let t = u.A.getSoundById(e.soundId);
        if (null == t) return;
        let n = d.A.getGuildEmojis(t.guildId)?.[t.emojiId ?? ""];
        this.process({
            type: U.Gy.SOUNDBOARD,
            playing: !0,
            soundboardId: e.soundId,
            emojiId: n?.id,
            emojiAnimated: n?.animated,
            emojiName: n?.name ?? t.emojiName,
            name: t.name,
            userId: e.userId,
        });
    }
    handleSoundboardPlayEnd(e) {
        if (!(0, N.T)()) return;
        let t = u.A.getSoundById(e.soundId);
        if (null == t) return;
        let n = d.A.getGuildEmojis(t.guildId)?.[t.emojiId ?? ""];
        this.process({
            type: U.Gy.SOUNDBOARD,
            playing: !1,
            soundboardId: e.soundId,
            emojiId: n?.id,
            emojiAnimated: n?.animated,
            emojiName: n?.name,
            name: t.name,
            userId: e.userId,
        });
    }
    isSignalEnabled(e) {
        switch (e) {
            case U.Gy.DISTRIBUTED:
                return g.Ay.getSettings().clipSignals.enableDistributedSignals;
            case U.Gy.GAME_EVENT:
                return g.Ay.getSettings().clipSignals.enableGameSignals;
            default:
                return !0;
        }
    }
    calculateAutoclipRequest(e) {
        let t = e - 3e4,
            n = Math.round(t + 15e3);
        return { startMs: n - 3e4, endMs: n + 3e4, trimStartMs: t, trimEndMs: e };
    }
    calculateWindowedAutoclipRequest(e) {
        let t = e.endMs - e.startMs <= 3e4 ? (e.startMs + e.endMs + 3e4) / 2 : e.endMs,
            n = Math.max(Math.min(t + 15e3, e.startMs + 6e4), t, (0, L.l)()),
            i = n - 6e4;
        return {
            startMs: Math.round(i),
            endMs: Math.round(n),
            trimStartMs: Math.round(Math.max(t - 3e4, i)),
            trimEndMs: Math.round(t),
        };
    }
    adjustTrimForRms(e) {
        let { startMs: t, endMs: n } = e,
            { trimStartMs: i, trimEndMs: a } = e,
            s = new Map();
        for (let e of Object.values(this.decisionSignals.audioModelDataPerUser))
            for (let i of (0, C.Tv)(e.rmsData, t, n)) {
                r()(i.timestamp_ms % 1e3 == 0, "bad rms data");
                let e = s.get(i.timestamp_ms) ?? 0;
                s.set(i.timestamp_ms, e + i.value);
            }
        function l(e, t, n) {
            let i = null,
                r = Number.MAX_VALUE;
            for (let a = e; a <= t; a += 1e3) {
                let e = s.get(a) ?? 0;
                ((n && e < r) || (!n && e <= r)) && ((r = e), (i = a), !n && e < 0.001 && (i = Math.min(i + 2e3, t)));
            }
            return i;
        }
        let o = (0, b.pY)(this.decisionSignals.gameEventData, i, a);
        {
            let e = o.length > 0 ? Math.min(...o.map((e) => e.timestamp_ms)) : null,
                t = i + 5e3;
            (null != e && (t = Math.min(t, e - 3e3)), (i = l(1e3 * Math.floor((i - 5e3) / 1e3), t, !1) ?? i));
        }
        {
            let e = o.length > 0 ? Math.max(...o.map((e) => e.timestamp_ms)) : null,
                t = a - 5e3;
            (null != e && (t = Math.max(t, e + 3e3)), (a = l(1e3 * Math.ceil(t / 1e3), a + 5e3, !0) ?? a));
        }
        return (
            (i = Math.max(i, t)) >= (a = Math.min(a, n)) && ((i = e.startMs), (a = e.endMs)),
            { startMs: t, endMs: n, trimStartMs: i, trimEndMs: a }
        );
    }
    process(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, L.l)(),
            n = (0, S.A)(e);
        if (null != n)
            switch (((e = n), this.timeline.add({ signal: e, timestamp: t }), e.type)) {
                case U.Gy.MANUAL:
                case U.Gy.DISTRIBUTED:
                    this.scheduleClip(e, t);
                    break;
                case U.Gy.SHOUTING:
                case U.Gy.LAUGHTER:
                case U.Gy.GAME_EVENT: {
                    let n,
                        i = null;
                    if (e.type === U.Gy.GAME_EVENT) {
                        if ((this.decisionSignals.gameEventData.push({ ...e, timestamp_ms: t }), 1 !== e.importance))
                            break;
                        n =
                            null != (i = e.clipWindow ?? null)
                                ? this.calculateWindowedAutoclipRequest(i)
                                : this.calculateAutoclipRequest(Math.max((0, L.l)(), t + 1e4));
                    } else n = this.calculateAutoclipRequest((0, L.l)() + 1e4);
                    if (
                        this.scheduledClips.some(
                            (e) =>
                                (e.signal.type === U.Gy.GAME_EVENT ||
                                    e.signal.type === U.Gy.LAUGHTER ||
                                    e.signal.type === U.Gy.SHOUTING) &&
                                (null != i
                                    ? i.startMs >= e.request.trimStartMs && i.endMs <= e.request.trimEndMs
                                    : t >= e.request.trimStartMs && t <= e.request.trimEndMs),
                        )
                    ) {
                        U.GU.info(
                            `decider: suppressing ${e.type} clip \u{2014} already covered by an existing scheduled candidate's trimmed range`,
                        );
                        break;
                    }
                    this.scheduleClip(e, t, n, !0, !0);
                }
            }
    }
    async finalizeActiveSession() {
        for (let e of (this.unscheduleClip(), this.pendingHistoryReleases)) e();
        let e = g.Ay.getActiveClipsSession(),
            t = this.decisionSignals;
        ((this.decisionSignals = (0, b.AS)()), await e?.finalize(t));
    }
    async clear() {
        (U.GU.info(
            `decider: clear() called \u{2014} currentSessionGameKey=${this.currentSessionGameKey} currentSessionId=${g.Ay.getActiveClipsSession()?.id} pendingSessionGameKey=${this.pendingSessionGameKey} candidates=${g.Ay.getClipCandidates().length}`,
        ),
            this.sessionEndTimeout.stop(),
            await this.finalizeActiveSession(),
            (this.currentSessionGameKey = null),
            (this.pendingSessionGameKey = null),
            await (0, D.YV)(),
            this.timeline.clear());
    }
    unscheduleClip() {
        for (let e of this.scheduledClips) e.timeout.stop();
        this.scheduledClips = [];
    }
    canScheduleClipCandidate(e, t) {
        return (
            null != t &&
            !!m.A.isGameAllowed(t.gameId) &&
            c.Ay.getVisibleGame()?.isLauncher !== !0 &&
            (null != h.Ay.getVoiceChannelId() || (e.type === U.Gy.GAME_EVENT && (0, C.GC)(t.gameId ?? void 0)))
        );
    }
    scheduleClip(e, t, n) {
        let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
            a = g.Ay.getActiveClipsSession();
        if (i && !this.canScheduleClipCandidate(e, a)) return;
        let l = (0, L.l)(),
            o = n?.endMs != null ? n.endMs : l,
            d = n?.startMs != null ? n.startMs : o - Number(g.Ay.getSettings().clipsLength),
            c = {
                startMs: d,
                endMs: o,
                trimStartMs: n?.trimStartMs != null ? n.trimStartMs : d,
                trimEndMs: n?.trimEndMs != null ? n.trimEndMs : o,
            };
        U.GU.info(`decider: scheduleClip signal=${e.type}, request=${JSON.stringify(n)}`);
        let u = { timeout: new s.Ep(), request: c, signal: e };
        (this.scheduledClips.push(u),
            u.timeout.start(o > l ? o - l : 0, async () => {
                let n,
                    s = i ? this.decisionSignals : void 0,
                    l = null != s ? this.participation?.retainFrom(c.startMs) : null,
                    o = () => {
                        (l?.(), this.pendingHistoryReleases.delete(o));
                    };
                null != l && this.pendingHistoryReleases.add(o);
                try {
                    let l = r ? this.adjustTrimForRms(c) : c;
                    (U.GU.info(
                        `decider: scheduled timeout fired \u{2014} saving clip (signal=${e.type}, finalRequest=${JSON.stringify(l)})`,
                    ),
                        await (0, y.yd)({
                            clipMethod: e.type === U.Gy.MANUAL ? "manual" : "auto",
                            request: l,
                            timeline: [...this.timeline.read(l.startMs, l.endMs)],
                            decision: { signal: e, timestamp: (0, L.l)() },
                            isCandidate: i,
                            session: a,
                            decisionSignals: s,
                            onNativeSaveStart:
                                null != s
                                    ? () => {
                                          (this.updateParticipation(),
                                              (n = this.participation?.capture(
                                                  c.startMs,
                                                  (0, L.l)(),
                                                  t,
                                                  _.default.getId(),
                                                  (e) => g.Ay.isVoiceRecordingAllowedForUser(e),
                                              )),
                                              o());
                                      }
                                    : void 0,
                            onCandidateSaved: (e) => {
                                null != s && null != n && (s.participationByClipId[e.id] = n);
                            },
                        }));
                } finally {
                    o();
                    let e = this.scheduledClips.indexOf(u);
                    -1 !== e && this.scheduledClips.splice(e, 1);
                }
            }));
    }
    async handleVoiceChannelSelect() {
        await this.clear();
        let e = c.Ay.getVisibleGame();
        if (null == e) return;
        this.currentSessionGameKey = (0, c.Es)(e);
        let t = (0, D.mN)(e.id ?? null);
        U.GU.info(
            `decider: handleVoiceChannelSelect \u{2014} new gaming session id: ${t.id}, for game: ${this.currentSessionGameKey}`,
        );
    }
    async handleRunningGamesChange() {
        let e = c.Ay.getVisibleGame(),
            t = null != e ? (0, c.Es)(e) : null;
        if (
            (U.GU.info(
                `decider: handleRunningGamesChange visibleGame=${e?.name ?? "null"} newPrimaryKey=${t} currentSessionGameKey=${this.currentSessionGameKey} currentSessionId=${g.Ay.getActiveClipsSession()?.id} pendingSessionGameKey=${this.pendingSessionGameKey}`,
            ),
            null === this.currentSessionGameKey)
        ) {
            if (null != t) {
                this.currentSessionGameKey = t;
                let n = (0, D.mN)(e?.id ?? null);
                U.GU.info(`decider: handleRunningGamesChange \u{2014} starting session for ${t} (id=${n.id})`);
            } else U.GU.info(`decider: handleRunningGamesChange \u{2014} not starting session (newPrimaryKey=${t})`);
            return;
        }
        if (t === this.currentSessionGameKey) {
            (U.GU.info("decider: handleRunningGamesChange \u2014 same primary, cancelling pending end"),
                this.sessionEndTimeout.stop(),
                (this.pendingSessionGameKey = null));
            return;
        }
        if (null === t) {
            (U.GU.info(
                "decider: handleRunningGamesChange \u2014 visible game became null, finalizing session immediately",
            ),
                this.sessionEndTimeout.stop(),
                await this.finalizeActiveSession(),
                (this.currentSessionGameKey = null),
                await (0, D.YV)(),
                (this.pendingSessionGameKey = null));
            return;
        }
        this.pendingSessionGameKey === t
            ? U.GU.info("decider: handleRunningGamesChange \u2014 already debouncing for this key")
            : (U.GU.info(
                  `decider: handleRunningGamesChange \u{2014} primary game changed from ${this.currentSessionGameKey} to ${t}, debouncing 30000ms`,
              ),
              (this.pendingSessionGameKey = t),
              this.sessionEndTimeout.start(3e4, async () => {
                  try {
                      await this.rotateSession(t, e?.id ?? null);
                  } catch (e) {
                      U.GU.error("decider: sessionEndTimeout failed", e);
                  }
              }));
    }
    async restartActiveSession() {
        if (null != this.sessionRestart) return this.sessionRestart;
        let e = g.Ay.getActiveClipsSession();
        if (null != e) {
            this.sessionRestart = this.restartSession(e);
            try {
                await this.sessionRestart;
            } finally {
                this.sessionRestart = null;
            }
        }
    }
    async restartSession(e) {
        (this.sessionEndTimeout.stop(), (this.pendingSessionGameKey = null));
        try {
            await this.finalizeActiveSession();
        } catch (e) {
            U.GU.error("decider: restartActiveSession finalization failed", e);
        }
        if (g.Ay.getActiveClipsSession() !== e || (await (0, D.YV)(), null != g.Ay.getActiveClipsSession())) return;
        let t = c.Ay.getVisibleGame();
        if (((this.currentSessionGameKey = null != t ? (0, c.Es)(t) : null), null == t)) return;
        let n = (0, D.mN)(t.id ?? null);
        U.GU.info(`decider: restartActiveSession \u{2014} started session ${n.id} for ${this.currentSessionGameKey}`);
    }
    async rotateSession(e, t) {
        (await this.finalizeActiveSession(), (this.currentSessionGameKey = e));
        let n = (0, D.mN)(t);
        ((this.pendingSessionGameKey = null),
            U.GU.info(
                `decider: sessionEndTimeout fired after debounce \u{2014} finalizing previous session, started new session (newPrimaryKey=${e}, id=${n.id})`,
            ));
    }
    static async debugRerunRanking(e) {
        U.GU.info(`DEBUG RERUN RANKING${null != e ? ` (${e})` : ""}`);
        let t = o.A.clips.debugReadStashedClipDeciderData;
        if (null == t) return;
        let n = await t(e),
            i = (0, C.Ly)(n.clipCandidates, n.decisionSignals, n.localUserId, n.gameId);
        (U.GU.info("ranked clips:", i),
            i.selected.forEach((e, t) => {
                U.GU.info(`Clip ${t + 1} score ${e.score}, ${o.A.fileManager.basename(e.clip.filepath)}`);
            }));
    }
    static async debugRunAutoMontage(e) {
        U.GU.info(`DEBUG RUN AUTO-MONTAGE${null != e ? ` (${e})` : ""}`);
        let t = o.A.clips.debugReadStashedClipDeciderData,
            n = o.A.clips.renderMontageRecipe;
        if (null == t || null == n)
            return void U.GU.warn("debugRunAutoMontage: stash read or render bridge unavailable on this host");
        let i = await t(e),
            r = {
                clipCandidates: i.clipCandidates,
                decisionSignals: i.decisionSignals,
                localUserId: i.localUserId,
                gameId: i.gameId,
                fps: i.fps ?? P.yC.fps,
            },
            a = performance.now(),
            s = (0, v.$Q)(r),
            l = performance.now() - a;
        if (null == s) return void U.GU.info(`debugRunAutoMontage: no montage could be built (took ${l.toFixed(1)}ms)`);
        U.GU.info(
            `debugRunAutoMontage: montage built in ${l.toFixed(1)}ms \u{2014} type=${s.type} sections=${s.resolved.length} skipped=${s.skipped.length} durationMs=${s.durationMs}`,
        );
        let d = await (0, M.y)(s, (e) => e.filepath),
            c = o.A.fileManager.dirname(d.inputs[0].path),
            u = o.A.fileManager.join(c, `automontage_${s.type}_${Date.now()}.mp4`);
        U.GU.info(`debugRunAutoMontage: rendering \u{2014} output=${u}`);
        let _ = performance.now();
        (await n(JSON.stringify(d), u, ""),
            U.GU.info(`debugRunAutoMontage: video rendered in ${(performance.now() - _).toFixed(1)}ms \u{2014} ${u}`));
    }
    debugCreateRankableLaughterClip() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : _.default.getId(),
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4,
            n = (0, L.l)(),
            i = this.decisionSignals.audioModelDataPerUser[e];
        if (null != i) {
            for (let e of i.laughterData) e.timestamp_ms >= n - t && (e.value = 1);
            for (let e of i.rmsData) e.timestamp_ms >= n - t && (e.value = 0.9);
        } else
            U.GU.warn(
                "debugCreateRankableLaughterClip: no ML audio samples for the local user yet \u2014 join a VC and wait a moment before invoking",
            );
        this.process({ type: U.Gy.LAUGHTER, userId: e, confidence: 1 });
    }
    handleSettingsUpdate() {
        this.timeline.updateLength(w());
    }
}
let x = new G();
