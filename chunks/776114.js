(n.d(t, { i: () => U, A: () => w }), n(321073));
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
    I = n(977997),
    p = n(507868),
    m = n(419490);
class g {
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
var T = n(732752),
    S = n(572164),
    N = n(395378),
    C = n(839848),
    O = n(627894),
    R = n(31048),
    y = n(997649),
    L = n(520643),
    b = n(335182),
    D = n(598213),
    v = n(799),
    P = n(696016);
function M() {
    return Math.max(m.Ay.getSettings().clipsLength, 6e4);
}
class U extends l.A {
    participation;
    participationActive = !1;
    timeline;
    scheduledClips = [];
    decisionSignals = (0, y.AS)();
    sessionEndTimeout = new s.Ep();
    currentSessionGameKey = null;
    pendingSessionGameKey = null;
    sessionRestart = null;
    constructor() {
        (super(), (this.timeline = new g(M(), R.l)));
    }
    actions = {
        CLIPS_SIGNAL_CREATED: (e) => this.handleClipsSignalCreated(e.signal, e.timestamp),
        CLIPS_ML_DETECTION: (e) => this.handleMlDetection(e.detections),
        SPEAKING: (e) => this.handleSpeaking(e),
        GUILD_SOUNDBOARD_SOUND_PLAY_START: (e) => this.handleSoundboardPlayStart(e),
        GUILD_SOUNDBOARD_SOUND_PLAY_END: (e) => this.handleSoundboardPlayEnd(e),
        RUNNING_GAMES_CHANGE: () => {
            this.handleRunningGamesChange().catch((e) => P.GU.error("decider: handleRunningGamesChange failed", e));
        },
        VOICE_CHANNEL_SELECT: () => {
            this.handleVoiceChannelSelect().catch((e) => P.GU.error("decider: handleVoiceChannelSelect failed", e));
        },
        CLIPS_SETTINGS_UPDATE: () => this.handleSettingsUpdate(),
        CLIPS_SESSION_END_REQUESTED: () => {
            this.restartActiveSession().catch((e) => P.GU.error("decider: restartActiveSession failed", e));
        },
    };
    stores = new Map()
        .set(I.A, () => this.updateParticipation())
        .set(A.Ay, () => this.updateParticipation())
        .set(f.A, () => this.updateParticipation())
        .set(m.Ay, () => this.updateParticipation());
    updateParticipation() {
        let e = f.A.getChannelId();
        if (
            !(0, S.T)() ||
            !m.Ay.getEnableAutoclipping() ||
            null == e ||
            E.A.getChannel(e)?.isGuildStageVoice() === !0
        ) {
            (this.participationActive && this.participation.deactivate((0, R.l)()), (this.participationActive = !1));
            return;
        }
        ((this.participationActive = !0), (this.participation ??= new C.AU()));
        let t = Object.values(I.A.getVoiceStatesForChannel(e));
        this.participation.update(
            {
                states: t,
                localUserId: _.default.getId(),
                localMuted: A.Ay.isMute(),
                localDeafened: A.Ay.isDeaf(),
                localHasInputDevice: (0, C.zS)(Object.values(A.Ay.getInputDevices())),
                isLocallyMuted: (e) => A.Ay.isLocalMute(e),
                allowsVoiceRecording: (e) => m.Ay.isVoiceRecordingAllowedForUser(e),
            },
            (0, R.l)(),
            M(),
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
                      (0, y.Ll)(e.laughterData, 0.5) &&
                          this.process(
                              { type: P.Gy.LAUGHTER, userId: t.user_id, confidence: n.confidence },
                              n.timestamp_ms,
                          ))
                    : "shouting" === n.label
                      ? (e.shoutingData.push({ timestamp_ms: n.timestamp_ms, value: n.confidence }),
                        (0, y.Ll)(e.shoutingData, 0.35) &&
                            this.process(
                                { type: P.Gy.SHOUTING, userId: t.user_id, confidence: n.confidence },
                                n.timestamp_ms,
                            ))
                      : "rms" === n.label && e.rmsData.push({ timestamp_ms: n.timestamp_ms, value: n.confidence });
        }
    }
    handleSpeaking(e) {
        (0, S.T)() &&
            e.context === a.x.DEFAULT &&
            this.process({ type: P.Gy.SPEAKING, speakingFlags: e.speakingFlags, userId: e.userId });
    }
    handleSoundboardPlayStart(e) {
        if (!(0, S.T)()) return;
        let t = u.A.getSoundById(e.soundId);
        if (null == t) return;
        let n = d.A.getGuildEmojis(t.guildId)?.[t.emojiId ?? ""];
        this.process({
            type: P.Gy.SOUNDBOARD,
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
        if (!(0, S.T)()) return;
        let t = u.A.getSoundById(e.soundId);
        if (null == t) return;
        let n = d.A.getGuildEmojis(t.guildId)?.[t.emojiId ?? ""];
        this.process({
            type: P.Gy.SOUNDBOARD,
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
            case P.Gy.DISTRIBUTED:
                return m.Ay.getSettings().clipSignals.enableDistributedSignals;
            case P.Gy.GAME_EVENT:
                return m.Ay.getSettings().clipSignals.enableGameSignals;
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
            n = Math.max(Math.min(t + 15e3, e.startMs + 6e4), t, (0, R.l)()),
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
            for (let i of (0, N.Tv)(e.rmsData, t, n)) {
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
        let o = (0, y.pY)(this.decisionSignals.gameEventData, i, a);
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
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, R.l)(),
            n = (0, T.A)(e);
        if (null != n)
            switch (((e = n), this.timeline.add({ signal: e, timestamp: t }), e.type)) {
                case P.Gy.MANUAL:
                case P.Gy.DISTRIBUTED:
                    this.scheduleClip(e);
                    break;
                case P.Gy.SHOUTING:
                case P.Gy.LAUGHTER:
                case P.Gy.GAME_EVENT: {
                    let n,
                        i = null;
                    if (e.type === P.Gy.GAME_EVENT) {
                        if ((this.decisionSignals.gameEventData.push({ ...e, timestamp_ms: t }), 1 !== e.importance))
                            break;
                        n =
                            null != (i = e.clipWindow ?? null)
                                ? this.calculateWindowedAutoclipRequest(i)
                                : this.calculateAutoclipRequest(Math.max((0, R.l)(), t + 1e4));
                    } else n = this.calculateAutoclipRequest((0, R.l)() + 1e4);
                    if (
                        this.scheduledClips.some(
                            (e) =>
                                (e.signal.type === P.Gy.GAME_EVENT ||
                                    e.signal.type === P.Gy.LAUGHTER ||
                                    e.signal.type === P.Gy.SHOUTING) &&
                                (null != i
                                    ? i.startMs >= e.request.trimStartMs && i.endMs <= e.request.trimEndMs
                                    : t >= e.request.trimStartMs && t <= e.request.trimEndMs),
                        )
                    ) {
                        P.GU.info(
                            `decider: suppressing ${e.type} clip \u{2014} already covered by an existing scheduled candidate's trimmed range`,
                        );
                        break;
                    }
                    this.scheduleClip(e, n, !0, !0);
                }
            }
    }
    async finalizeActiveSession() {
        this.unscheduleClip();
        let e = m.Ay.getActiveClipsSession(),
            t = this.decisionSignals;
        ((this.decisionSignals = (0, y.AS)()), await e?.finalize(t));
    }
    async clear() {
        (P.GU.info(
            `decider: clear() called \u{2014} currentSessionGameKey=${this.currentSessionGameKey} currentSessionId=${m.Ay.getActiveClipsSession()?.id} pendingSessionGameKey=${this.pendingSessionGameKey} candidates=${m.Ay.getClipCandidates().length}`,
        ),
            this.sessionEndTimeout.stop(),
            await this.finalizeActiveSession(),
            (this.currentSessionGameKey = null),
            (this.pendingSessionGameKey = null),
            await (0, L.YV)(),
            this.timeline.clear());
    }
    unscheduleClip() {
        for (let e of this.scheduledClips) e.timeout.stop();
        this.scheduledClips = [];
    }
    canScheduleClipCandidate(e, t) {
        return (
            null != t &&
            !!p.A.isGameAllowed(t.gameId) &&
            c.Ay.getVisibleGame()?.isLauncher !== !0 &&
            (null != h.Ay.getVoiceChannelId() || (e.type === P.Gy.GAME_EVENT && (0, N.GC)(t.gameId ?? void 0)))
        );
    }
    scheduleClip(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
            i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            r = m.Ay.getActiveClipsSession();
        if (n && !this.canScheduleClipCandidate(e, r)) return;
        let a = (0, R.l)(),
            l = t?.endMs != null ? t.endMs : a,
            o = t?.startMs != null ? t.startMs : l - Number(m.Ay.getSettings().clipsLength),
            d = {
                startMs: o,
                endMs: l,
                trimStartMs: t?.trimStartMs != null ? t.trimStartMs : o,
                trimEndMs: t?.trimEndMs != null ? t.trimEndMs : l,
            };
        P.GU.info(`decider: scheduleClip signal=${e.type}, request=${JSON.stringify(t)}`);
        let c = { timeout: new s.Ep(), request: d, signal: e };
        (this.scheduledClips.push(c),
            c.timeout.start(l > a ? l - a : 0, async () => {
                let t = n ? this.decisionSignals : void 0;
                try {
                    let a = i ? this.adjustTrimForRms(d) : d,
                        s = null != t ? this.participation?.capture(a.startMs, a.endMs) : void 0;
                    (P.GU.info(
                        `decider: scheduled timeout fired \u{2014} saving clip (signal=${e.type}, finalRequest=${JSON.stringify(a)})`,
                    ),
                        await (0, O.yd)({
                            clipMethod: e.type === P.Gy.MANUAL ? "manual" : "auto",
                            request: a,
                            timeline: [...this.timeline.read(a.startMs, a.endMs)],
                            decision: { signal: e, timestamp: (0, R.l)() },
                            isCandidate: n,
                            session: r,
                            decisionSignals: t,
                            onCandidateSaved: (e) => {
                                null != s && (t.participationByClipId[e.id] = s);
                            },
                        }));
                } finally {
                    let e = this.scheduledClips.indexOf(c);
                    -1 !== e && this.scheduledClips.splice(e, 1);
                }
            }));
    }
    async handleVoiceChannelSelect() {
        await this.clear();
        let e = c.Ay.getVisibleGame();
        if (null == e) return;
        this.currentSessionGameKey = (0, c.Es)(e);
        let t = (0, L.mN)(e.id ?? null);
        P.GU.info(
            `decider: handleVoiceChannelSelect \u{2014} new gaming session id: ${t.id}, for game: ${this.currentSessionGameKey}`,
        );
    }
    async handleRunningGamesChange() {
        let e = c.Ay.getVisibleGame(),
            t = null != e ? (0, c.Es)(e) : null;
        if (
            (P.GU.info(
                `decider: handleRunningGamesChange visibleGame=${e?.name ?? "null"} newPrimaryKey=${t} currentSessionGameKey=${this.currentSessionGameKey} currentSessionId=${m.Ay.getActiveClipsSession()?.id} pendingSessionGameKey=${this.pendingSessionGameKey}`,
            ),
            null === this.currentSessionGameKey)
        ) {
            if (null != t) {
                this.currentSessionGameKey = t;
                let n = (0, L.mN)(e?.id ?? null);
                P.GU.info(`decider: handleRunningGamesChange \u{2014} starting session for ${t} (id=${n.id})`);
            } else P.GU.info(`decider: handleRunningGamesChange \u{2014} not starting session (newPrimaryKey=${t})`);
            return;
        }
        if (t === this.currentSessionGameKey) {
            (P.GU.info("decider: handleRunningGamesChange \u2014 same primary, cancelling pending end"),
                this.sessionEndTimeout.stop(),
                (this.pendingSessionGameKey = null));
            return;
        }
        if (null === t) {
            (P.GU.info(
                "decider: handleRunningGamesChange \u2014 visible game became null, finalizing session immediately",
            ),
                this.sessionEndTimeout.stop(),
                await this.finalizeActiveSession(),
                (this.currentSessionGameKey = null),
                await (0, L.YV)(),
                (this.pendingSessionGameKey = null));
            return;
        }
        this.pendingSessionGameKey === t
            ? P.GU.info("decider: handleRunningGamesChange \u2014 already debouncing for this key")
            : (P.GU.info(
                  `decider: handleRunningGamesChange \u{2014} primary game changed from ${this.currentSessionGameKey} to ${t}, debouncing 30000ms`,
              ),
              (this.pendingSessionGameKey = t),
              this.sessionEndTimeout.start(3e4, async () => {
                  try {
                      await this.rotateSession(t, e?.id ?? null);
                  } catch (e) {
                      P.GU.error("decider: sessionEndTimeout failed", e);
                  }
              }));
    }
    async restartActiveSession() {
        if (null != this.sessionRestart) return this.sessionRestart;
        let e = m.Ay.getActiveClipsSession();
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
            P.GU.error("decider: restartActiveSession finalization failed", e);
        }
        if (m.Ay.getActiveClipsSession() !== e || (await (0, L.YV)(), null != m.Ay.getActiveClipsSession())) return;
        let t = c.Ay.getVisibleGame();
        if (((this.currentSessionGameKey = null != t ? (0, c.Es)(t) : null), null == t)) return;
        let n = (0, L.mN)(t.id ?? null);
        P.GU.info(`decider: restartActiveSession \u{2014} started session ${n.id} for ${this.currentSessionGameKey}`);
    }
    async rotateSession(e, t) {
        (await this.finalizeActiveSession(), (this.currentSessionGameKey = e));
        let n = (0, L.mN)(t);
        ((this.pendingSessionGameKey = null),
            P.GU.info(
                `decider: sessionEndTimeout fired after debounce \u{2014} finalizing previous session, started new session (newPrimaryKey=${e}, id=${n.id})`,
            ));
    }
    static async debugRerunRanking(e) {
        P.GU.info(`DEBUG RERUN RANKING${null != e ? ` (${e})` : ""}`);
        let t = o.A.clips.debugReadStashedClipDeciderData;
        if (null == t) return;
        let n = await t(e),
            i = (0, N.Ly)(n.clipCandidates, n.decisionSignals, n.localUserId, n.gameId);
        (P.GU.info("ranked clips:", i),
            i.selected.forEach((e, t) => {
                P.GU.info(`Clip ${t + 1} score ${e.score}, ${o.A.fileManager.basename(e.clip.filepath)}`);
            }));
    }
    static async debugRunAutoMontage(e) {
        P.GU.info(`DEBUG RUN AUTO-MONTAGE${null != e ? ` (${e})` : ""}`);
        let t = o.A.clips.debugReadStashedClipDeciderData,
            n = o.A.clips.renderMontageRecipe;
        if (null == t || null == n)
            return void P.GU.warn("debugRunAutoMontage: stash read or render bridge unavailable on this host");
        let i = await t(e),
            r = {
                clipCandidates: i.clipCandidates,
                decisionSignals: i.decisionSignals,
                localUserId: i.localUserId,
                gameId: i.gameId,
                fps: i.fps ?? D.yC.fps,
            },
            a = performance.now(),
            s = (0, b.$Q)(r),
            l = performance.now() - a;
        if (null == s) return void P.GU.info(`debugRunAutoMontage: no montage could be built (took ${l.toFixed(1)}ms)`);
        P.GU.info(
            `debugRunAutoMontage: montage built in ${l.toFixed(1)}ms \u{2014} type=${s.type} sections=${s.resolved.length} skipped=${s.skipped.length} durationMs=${s.durationMs}`,
        );
        let d = await (0, v.y)(s, (e) => e.filepath),
            c = o.A.fileManager.dirname(d.inputs[0].path),
            u = o.A.fileManager.join(c, `automontage_${s.type}_${Date.now()}.mp4`);
        P.GU.info(`debugRunAutoMontage: rendering \u{2014} output=${u}`);
        let _ = performance.now();
        (await n(JSON.stringify(d), u, ""),
            P.GU.info(`debugRunAutoMontage: video rendered in ${(performance.now() - _).toFixed(1)}ms \u{2014} ${u}`));
    }
    debugCreateRankableLaughterClip() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : _.default.getId(),
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4,
            n = (0, R.l)(),
            i = this.decisionSignals.audioModelDataPerUser[e];
        if (null != i) {
            for (let e of i.laughterData) e.timestamp_ms >= n - t && (e.value = 1);
            for (let e of i.rmsData) e.timestamp_ms >= n - t && (e.value = 0.9);
        } else
            P.GU.warn(
                "debugCreateRankableLaughterClip: no ML audio samples for the local user yet \u2014 join a VC and wait a moment before invoking",
            );
        this.process({ type: P.Gy.LAUGHTER, userId: e, confidence: 1 });
    }
    handleSettingsUpdate() {
        this.timeline.updateLength(M());
    }
}
let w = new U();
