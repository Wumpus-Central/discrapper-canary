(n.d(t, { k: () => R }), n(321073));
var i = n(77729),
    r = n(311043),
    a = n(97770),
    s = n(46653),
    l = n(779559),
    o = n(486925),
    d = n(419490);
let c = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-clips-live-ranking",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var u = n(395378),
    _ = n(627894),
    E = n(45926);
function A(e) {
    return [e.score, e.audioScore, e.gameEventsScore].every(Number.isFinite);
}
class f {
    config;
    gameAxisScoreThreshold;
    axes = [];
    ranking = { allClipsRanked: [], selected: [] };
    constructor(e, t) {
        ((this.config = e), (this.gameAxisScoreThreshold = t));
    }
    eligibility(e) {
        return Object.fromEntries(
            (0, u.sb)([], this.config, 3, this.gameAxisScoreThreshold).map((t) => [t.axis, A(e) && t.eligible(e)]),
        );
    }
    update(e) {
        let t = [...this.ranking.allClipsRanked.filter((t) => t.clip.id !== e.clip.id), e]
                .filter(A)
                .sort((e, t) => t.score - e.score),
            n = (0, u.sb)(t, this.config, 3, this.gameAxisScoreThreshold).map((e) => {
                let t = [];
                for (let n of e.ranked)
                    if (e.eligible(n) && !t.some((e) => (0, u.Tk)(n.clip, e.clip)) && (t.push(n), 3 === t.length))
                        break;
                return { ...e, ranked: t };
            }),
            i = new Set(
                n.flatMap((e) => {
                    let { ranked: t } = e;
                    return t.map((e) => e.clip.id);
                }),
            ),
            r = t.filter((e) => i.has(e.clip.id)).map((e) => ({ ...e, selectedVia: void 0 })),
            a = (0, u._3)(r, this.config, 3, this.gameAxisScoreThreshold),
            s = [];
        for (let i of n) {
            let n = new Set(this.axes.find((e) => e.axis === i.axis)?.ranked.map((e) => e.clip.id)),
                r = new Set(i.ranked.map((e) => e.clip.id)),
                a = (e, n) => {
                    let r = t.find((t) => t.clip.id === e) ?? this.ranking.allClipsRanked.find((t) => t.clip.id === e),
                        a = i.ranked.filter((e) => (0, u.Tk)(r.clip, e.clip)).map((e) => e.clip.id);
                    return {
                        clipId: e,
                        axis: i.axis,
                        action: n,
                        reason: A(r) && i.eligible(r) ? (a.length > 0 ? "overlap" : "rank") : "ineligible",
                        blockingClipIds: a,
                    };
                };
            for (let e of n) r.has(e) || s.push(a(e, "evict"));
            for (let e of r) n.has(e) || s.push({ clipId: e, axis: i.axis, action: "admit" });
            if (!r.has(e.clip.id)) {
                let t = i.ranked.filter((t) => (0, u.Tk)(e.clip, t.clip)).map((e) => e.clip.id);
                s.push({
                    clipId: e.clip.id,
                    axis: i.axis,
                    action: "reject",
                    reason: A(e) && i.eligible(e) ? (t.length > 0 ? "overlap" : "rank") : "ineligible",
                    blockingClipIds: t,
                });
            }
        }
        return ((this.axes = n), (this.ranking = { allClipsRanked: r, selected: a }), s);
    }
    remove(e) {
        let t = this.ranking.allClipsRanked.filter((t) => t.clip.id !== e);
        t.length !== this.ranking.allClipsRanked.length &&
            ((this.axes = this.axes.map((t) => ({ ...t, ranked: t.ranked.filter((t) => t.clip.id !== e) }))),
            (this.ranking = { allClipsRanked: t, selected: this.ranking.selected.filter((t) => t.clip.id !== e) }));
    }
    has(e) {
        return this.ranking.allClipsRanked.some((t) => t.clip.id === e);
    }
    rank() {
        let e = this.ranking.allClipsRanked.map((e) => ({ ...e, selectedVia: void 0 })),
            t = (0, u._3)(e, this.config, 3, this.gameAxisScoreThreshold);
        return { allClipsRanked: e, selected: t };
    }
    get lastGoodRanking() {
        return this.ranking;
    }
}
class h {
    signals;
    localUserId;
    gameId;
    options;
    keepList;
    reportingConfig;
    constructor(e, t, n, i = {}) {
        ((this.signals = e),
            (this.localUserId = t),
            (this.gameId = n),
            (this.options = i),
            (this.reportingConfig = {
                config: { ...(0, E.A)(), ...i.config },
                gameAxisScoreThreshold: (0, u.Q4)(n, [])?.gameAxisScoreThreshold,
            }),
            (this.keepList = new f(this.reportingConfig.config, this.reportingConfig.gameAxisScoreThreshold)));
    }
    score(e) {
        return (0, u.Ly)([e], this.signals, this.localUserId, this.gameId, {
            ...this.options,
            config: this.reportingConfig.config,
            requestedCount: 0,
        }).allClipsRanked[0];
    }
    rank() {
        return this.keepList.rank();
    }
}
function I(e) {
    return { score: e.score, audioScore: e.audioScore, gameEventsScore: e.gameEventsScore };
}
function p(e) {
    return {
        clipIds: e.map((e) => e.id),
        count: e.length,
        bytes: e.reduce((e, t) => e + (t.sizeBytes ?? 0), 0),
        unknownSizeCount: e.filter((e) => null == e.sizeBytes).length,
    };
}
class m {
    schemaVersion = 1;
    candidates = new Map();
    bufferEvents = [];
    errors = [];
    timeline = [];
    startedAtMs = performance.now();
    promotedIds = [];
    budgetEvicted = new Set();
    peakCount = 0;
    peakBytes = 0;
    peakBufferCount = 0;
    peakBufferBytes = 0;
    saved(e, t, n) {
        let i = {
            clip: { ...e, thumbnail: "" },
            requestedWindow: null == t ? null : { ...t },
            returnedWindow: {
                ...(0, u.tA)(e),
                rawStartMs: e.decision.timestamp - e.length,
                rawEndMs: e.decision.timestamp,
                length: e.length,
                trim: null == e.editMetadata ? null : { ...e.editMetadata },
            },
            saveCompletedAtMs: n,
        };
        return (this.candidates.set(e.id, i), i);
    }
    scored(e, t, n) {
        ((t.live = I(e)),
            (t.eligibility = n),
            (t.participantCount = e.clip.max_n_participants ?? 0),
            (t.users = [...(e.clip.users ?? [])]),
            (t.participation = { max_n_participants: t.participantCount, users: t.users }),
            (t.hasAudio = e.hasAudio),
            (t.hasGameEvents = e.hasGameEvents),
            (t.scoresFinite = Object.values(t.live).every(Number.isFinite)),
            (t.scoreCompletedAtMs = performance.now()),
            (t.saveToScoreCompleteMs = t.scoreCompletedAtMs - t.saveCompletedAtMs),
            Object.values(n).some(Boolean) || (t.dropReason = "ineligible"));
    }
    updated(e, t) {
        this.bufferEvents.push(...e.map((e) => ({ ...e, timestampMs: performance.now(), triggeredBy: t })));
    }
    removed(e, t) {
        if (t) {
            this.budgetEvicted.add(e);
            let t = this.candidates.get(e);
            null != t && (t.dropReason = "budget-evicted");
        }
    }
    error(e, t, n) {
        this.errors.push({
            stage: e,
            clipId: n,
            timestampMs: performance.now(),
            message: String(t instanceof Error ? t.message : t),
        });
        let i = null == n ? void 0 : this.candidates.get(n);
        null != i &&
            ("scoring" === e || "buffer" === e) &&
            (i.dropReason = "scoring" === e ? "scoring-error" : "buffer-error");
    }
    storage(e, t, n, i, r) {
        let a = p(t),
            s = new Set(n.map((e) => e.id)),
            l = new Set(i.map((e) => e.id)),
            o = p(t.filter((e) => !s.has(e.id) || l.has(e.id)));
        ((this.peakCount = Math.max(this.peakCount, a.count)),
            (this.peakBytes = Math.max(this.peakBytes, a.bytes)),
            (this.peakBufferCount = Math.max(this.peakBufferCount, o.count)),
            (this.peakBufferBytes = Math.max(this.peakBufferBytes, o.bytes)),
            this.timeline.push({
                timestampMs: performance.now(),
                event: e,
                clipId: r,
                actual: a,
                sessionActual: p(n),
                bufferOnly: o,
                buffer: p(i.filter((e) => t.some((t) => t.id === e.id))),
            }));
    }
    selections(e, t, n, i, r) {
        let a = new Set(
                n.map((e) => {
                    let { clip: t } = e;
                    return t.id;
                }),
            ),
            s = e.map((e) => {
                let { clip: t } = e;
                return t.id;
            }),
            l = t?.map((e) => {
                let { clip: t } = e;
                return t.id;
            });
        for (let e of this.candidates.values()) {
            if (
                ((e.livePickRank = s.includes(e.clip.id) ? s.indexOf(e.clip.id) + 1 : null),
                (e.offlinePickRank = null == l ? void 0 : l.includes(e.clip.id) ? l.indexOf(e.clip.id) + 1 : null),
                this.budgetEvicted.has(e.clip.id) || e.dropReason?.endsWith("-error") || "ineligible" === e.dropReason)
            )
                continue;
            if (null != e.livePickRank) {
                e.dropReason = void 0;
                continue;
            }
            let t = this.bufferEvents.filter((t) => t.clipId === e.clip.id && "admit" !== t.action);
            e.dropReason = a.has(e.clip.id)
                ? "not-selected-at-session-end"
                : t.some((e) => "overlap" === e.reason)
                  ? "evicted-by-overlap"
                  : "evicted-by-rank";
        }
        for (let e of ["live", "offline"]) {
            let t = [...this.candidates.values()]
                    .flatMap((t) =>
                        null == t[e]
                            ? []
                            : [
                                  {
                                      clip: t.clip,
                                      ...t[e],
                                      hasAudio: t.hasAudio ?? !1,
                                      hasGameEvents: t.hasGameEvents ?? !1,
                                      audioEvents: [],
                                  },
                              ],
                    )
                    .sort((e, t) => t.score - e.score),
                n = (0, u.sb)(t, i, 3, r);
            for (let t of this.candidates.values()) {
                let i = Object.fromEntries(
                    n.map((n) => {
                        let i = "live" === e ? t.eligibility : t.offlineEligibility,
                            r = n.ranked
                                .filter((t) =>
                                    "offline" === e
                                        ? this.candidates.get(t.clip.id)?.offlineEligibility?.[n.axis]
                                        : this.candidates.get(t.clip.id)?.eligibility?.[n.axis],
                                )
                                .findIndex((e) => {
                                    let { clip: n } = e;
                                    return n.id === t.clip.id;
                                });
                        return [n.axis, i?.[n.axis] && r >= 0 ? r + 1 : null];
                    }),
                );
                "live" === e ? (t.liveRanks = i) : (t.offlineRanks = i);
            }
        }
    }
    offline(e, t) {
        let n = this.candidates.get(e.clip.id);
        null != n &&
            ((n.offline = I(e)),
            (n.offlineScoresFinite = Object.values(n.offline).every(Number.isFinite)),
            n.offlineScoresFinite || this.error("offline-scoring", Error("Non-finite offline clip scores"), e.clip.id),
            (n.offlineEligibility = t),
            (n.offlineParticipation = {
                max_n_participants: e.clip.max_n_participants ?? 0,
                users: [...(e.clip.users ?? [])],
            }));
    }
    get storageReport() {
        return {
            scope: "ranking-candidates-in-transient-storage; excludes other clips, in-flight writes and filesystem overhead",
            bytesSource: "native sizeBytes; bytes exclude files counted in unknownSizeCount",
            finalScope: "report-ready, before stash copy and non-pick cleanup",
            peak: { count: this.peakCount, bytes: this.peakBytes },
            bufferOnlyPeak: { count: this.peakBufferCount, bytes: this.peakBufferBytes },
            final: this.timeline[this.timeline.length - 1] ?? null,
            timeline: this.timeline,
        };
    }
}
var g = n(335182),
    T = n(598213),
    S = n(799),
    N = n(160330),
    C = n(696016),
    O = n(146587);
class R {
    gameId;
    startedAt;
    id = crypto.randomUUID();
    gameName = (0, N.e)().sourceName;
    status = "active";
    finalization = null;
    savedClipIds = [];
    candidateClipsById = new Map();
    manualClipsSavedCount = 0;
    candidateClipsSavedCount = 0;
    candidateClipsPromotedCount = 0;
    liveRanking;
    liveEnabled;
    candidateProcessing = Promise.resolve();
    scoredClips = new Map();
    testReport;
    sessionEndedAtMs;
    finalizeStartedAtMs;
    clockOriginUnixMs = Date.now() - performance.now();
    constructor(e, t = performance.now()) {
        ((this.gameId = e), (this.startedAt = t));
    }
    get clipIds() {
        return this.savedClipIds;
    }
    get candidates() {
        return [...this.candidateClipsById.values()];
    }
    get isActive() {
        return "active" === this.status;
    }
    get hasClips() {
        return this.savedClipIds.length > 0;
    }
    get manualClipsSaved() {
        return this.manualClipsSavedCount;
    }
    get candidateClipsSaved() {
        return this.candidateClipsSavedCount;
    }
    get candidateClipsPromoted() {
        return this.candidateClipsPromotedCount;
    }
    recordSavedClip(e) {
        if (("manual" === e.clipMethod && (this.manualClipsSavedCount += 1), !0 === e.isCandidate)) {
            ((this.candidateClipsSavedCount += 1),
                this.candidateClipsById.set(e.id, e),
                this.recordLiveStorage("save-complete", e.id));
            return;
        }
        this.savedClipIds = [...this.savedClipIds, e.id];
    }
    recordPromotedClip(e) {
        ((this.candidateClipsPromotedCount += 1),
            this.removeCandidate(e.id),
            (this.savedClipIds = [...this.savedClipIds, e.id]));
    }
    removeCandidate(e) {
        (this.candidateClipsById.delete(e), this.scoredClips.delete(e), this.liveRanking?.keepList.remove(e));
    }
    removeClip(e, t) {
        (this.activeTestReport?.removed(e, "storage-budget" === t),
            this.removeCandidate(e),
            this.recordLiveStorage("storage-budget" === t ? "budget-evicted" : "removed", e),
            (this.savedClipIds = this.savedClipIds.filter((t) => t !== e)));
    }
    getCandidate(e) {
        return this.candidateClipsById.get(e);
    }
    useLiveRanking() {
        return ((this.liveEnabled ??= c.getConfig({ location: "ClipsSession#liveRanking" }).enabled), this.liveEnabled);
    }
    get activeTestReport() {
        return d.Ay.isAutoStashEnabled() ? this.testReport : void 0;
    }
    liveLogSummary(e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : (this.liveRanking?.keepList.lastGoodRanking.selected.length ?? 0);
        return {
            sessionId: this.id,
            stage: e,
            candidateCount: this.candidateClipsSavedCount,
            pickedCount: t,
            schemaVersion: 1,
        };
    }
    liveLogError(e, t, n) {
        return {
            ...this.liveLogSummary(t, n),
            error: e instanceof Error ? { name: e.name, message: e.message } : { name: "UnknownError" },
        };
    }
    recordLiveError(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "scoring",
            i = arguments.length > 3 ? arguments[3] : void 0;
        (this.activeTestReport?.error(n, e, t), C.GU.warn("decider: live ranking failed", this.liveLogError(e, n, i)));
    }
    recordLiveStorage(e, t) {
        let n = this.activeTestReport;
        if (null == n) return;
        let { storageLocation: i } = d.Ay.getSettings(),
            r = "budget-evicted" === e || "removed" === e ? t : void 0,
            a = d.Ay.getClipCandidates().filter((e) => e.id !== r && (0, o.Fk)(e.filepath, i)),
            s = new Set(a.map((e) => e.id));
        n.storage(
            e,
            a,
            this.candidates.filter((e) => s.has(e.id)),
            this.liveRanking?.keepList.lastGoodRanking.allClipsRanked.map((e) => {
                let { clip: t } = e;
                return t;
            }) ?? [],
            t,
        );
    }
    scoreCandidateLive(e, t, n) {
        let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now();
        return this.isActive
            ? ((this.candidateProcessing = this.runScoringJob(this.candidateProcessing, e, t, n, i)),
              this.candidateProcessing)
            : Promise.resolve();
    }
    async runScoringJob(e, t, n, i, r) {
        let a = "scoring";
        try {
            if ((await e, !this.useLiveRanking() || null == this.getCandidate(t.id))) return;
            (this.scoredClips.set(t.id, t), d.Ay.isAutoStashEnabled() && (this.testReport ??= new m()));
            let l = this.activeTestReport?.saved(t, i, r);
            (this.recordLiveStorage("before-score", t.id),
                (this.liveRanking ??= new h(n, s.default.getId(), this.gameId ?? void 0)));
            let o = this.liveRanking.score(t),
                c = this.liveRanking.keepList.eligibility(o);
            (null != l && this.activeTestReport?.scored(o, l, c),
                A(o) || this.recordLiveError(Error("Non-finite live clip scores"), t.id),
                (a = "buffer"));
            let u = this.liveRanking.keepList.update(o);
            (this.activeTestReport?.updated(u, t.id), this.recordLiveStorage("buffer-update", t.id));
        } catch (e) {
            this.recordLiveError(e, t.id, a);
        }
        if (!d.Ay.isAutoStashEnabled()) {
            for (let [e, t] of this.scoredClips)
                if (!this.liveRanking?.keepList.has(e))
                    try {
                        (await (0, _.oH)(t, !1), this.scoredClips.delete(e));
                    } catch (t) {
                        this.recordLiveError(t, e, "delete");
                    }
        }
    }
    recordMontageClip(e) {
        this.savedClipIds = [...this.savedClipIds, e.id];
    }
    end() {
        "active" === this.status && ((this.sessionEndedAtMs = performance.now()), (this.status = "ended"));
    }
    finalize(e) {
        return (
            null != this.finalization ||
                ((this.finalizeStartedAtMs = performance.now()),
                (this.sessionEndedAtMs ??= this.finalizeStartedAtMs),
                (this.status = "finalizing"),
                (this.finalization = this.runFinalization(e).finally(() => {
                    this.status = "ended";
                }))),
            this.finalization
        );
    }
    async runFinalization(e) {
        let t, n;
        await this.candidateProcessing;
        let i = this.candidates;
        C.GU.info(
            `decider: finalizing session \u{2014} sessionId=${this.id} candidates=${i.length} autoStashEnabled=${d.Ay.isAutoStashEnabled()}`,
        );
        let r = this.useLiveRanking(),
            a = !1,
            l = new Map();
        if (r) {
            n = this.liveRanking?.keepList.lastGoodRanking ?? { allClipsRanked: [], selected: [] };
            try {
                n = this.liveRanking?.rank() ?? n;
            } catch (e) {
                this.recordLiveError(e, void 0, "final-selection");
            }
            if (d.Ay.isAutoStashEnabled()) {
                let r;
                this.testReport ??= new m();
                let { config: a, gameAxisScoreThreshold: l } = this.liveRanking?.reportingConfig ?? {
                    config: (0, E.A)(),
                    gameAxisScoreThreshold: (0, u.Q4)(this.gameId ?? void 0, [])?.gameAxisScoreThreshold,
                };
                try {
                    for (let t of (r = (0, u.Ly)(
                        [
                            ...new Map(
                                [
                                    ...i,
                                    ...[...this.testReport.candidates.values()].map((e) => {
                                        let { clip: t } = e;
                                        return t;
                                    }),
                                ].map((e) => [e.id, e]),
                            ).values(),
                        ],
                        e,
                        s.default.getId(),
                        this.gameId ?? void 0,
                    )).allClipsRanked) {
                        let e = Object.fromEntries((0, u.sb)([t], a, 3, l).map((e) => [e.axis, A(t) && e.eligible(t)]));
                        this.testReport.offline(t, e);
                    }
                } catch (e) {
                    this.recordLiveError(e, void 0, "offline-scoring");
                }
                let o = n.selected.map((e) => {
                        let { clip: t } = e;
                        return t.id;
                    }),
                    d = r?.selected.map((e) => {
                        let { clip: t } = e;
                        return t.id;
                    }),
                    c =
                        null != d &&
                        (o.length !== d.length ||
                            o.some((e) => !d.includes(e)) ||
                            [...this.testReport.candidates.values()].some((e) => {
                                let { live: t, offline: n } = e;
                                return (
                                    null != t &&
                                    null != n &&
                                    (Math.abs(t.score - n.score) > 1e-9 ||
                                        Math.abs(t.audioScore - n.audioScore) > 1e-9 ||
                                        Math.abs(t.gameEventsScore - n.gameEventsScore) > 1e-9)
                                );
                            }));
                (c && C.GU.warn("decider: live ranking mismatch", this.liveLogSummary("comparison", o.length)),
                    this.testReport.selections(n.selected, r?.selected, n.allClipsRanked, a, l),
                    (t = {
                        liveSelectedIds: o,
                        offlineSelectedIds: d,
                        picksMatch: null == d ? null : o.length === d.length && o.every((e) => d.includes(e)),
                        rankingConfig: a,
                        gameAxisScoreThreshold: l ?? null,
                        warning: c ? "[Clips] decider: live ranking mismatch" : void 0,
                    }));
            }
        } else {
            if (d.Ay.isAutoStashEnabled())
                try {
                    await this.stashDeciderData(i, e);
                } catch (e) {
                    C.GU.error("decider: auto-stash failed", this.liveLogError(e, "stash"));
                }
            n = (0, u.Ly)(i, e, s.default.getId(), this.gameId ?? void 0);
        }
        C.GU.info("ranked clips:", r ? this.liveLogSummary("selection", n.selected.length) : n);
        let o = null;
        try {
            o = this.createAutoMontage(i, e);
        } catch (e) {
            C.GU.error("decider: auto-montage creation failed", e);
        }
        let c = n.selected;
        if (null != o && c.length > 2) {
            let e = o,
                t = new Map(
                    c.map((t) => [
                        t,
                        (function (e, t) {
                            let { startMs: n, endMs: i } = (0, u.tA)(e.clip),
                                r = 0;
                            for (let a of t.resolved) {
                                if (a.clip.id !== e.clip.id) continue;
                                let t = (0, T.lQ)(a.clip),
                                    s = t + a.videoStartMs;
                                r += Math.max(0, Math.min(i, t + a.videoEndMs) - Math.max(n, s));
                            }
                            return r;
                        })(t, e),
                    ]),
                ),
                n = c.reduce((e, n) => ((t.get(n) ?? 0) > (t.get(e) ?? 0) ? n : e)),
                i = t.get(n) ?? 0,
                r = i > 0 ? n : c.reduce((e, t) => (t.score < e.score ? t : e));
            ((c = c.filter((e) => e !== r)),
                C.GU.info(
                    i > 0
                        ? `decider: auto-montage replaces the selected clip it already covers most (id=${r.clip.id}, score=${r.score}, overlapMs=${i})`
                        : `decider: auto-montage replaces worst selected clip (id=${r.clip.id}, score=${r.score})`,
                ));
        }
        let f = new Set(
            c.map((e) => {
                let { clip: t } = e;
                return t.id;
            }),
        );
        await Promise.all(
            c.map(async (e) => {
                let { clip: t, score: n, audioEvents: i } = e;
                try {
                    let e = await (0, _.K7)(t, n, this, i);
                    r && null != this.testReport && null != e
                        ? (this.activeTestReport?.promotedIds.push(t.id), l.set(t.id, e.filepath))
                        : r &&
                          null === e &&
                          this.activeTestReport?.error(
                              "promotion",
                              Error("Clip promotion did not produce a clip"),
                              t.id,
                          );
                } catch (e) {
                    (this.activeTestReport?.error("promotion", e, t.id),
                        C.GU.error("decider: failed to promote clip candidate", e));
                }
            }),
        );
        let h = Promise.resolve();
        if (null != o)
            try {
                let e = this.buildMontagePlaceholderClip(o, i);
                h = this.startAutoMontageRender(o, e);
            } catch (e) {
                C.GU.error("decider: failed to start the auto-montage render", e);
            }
        if (r && null != t && null != this.testReport) {
            this.recordLiveStorage("report-ready");
            let n = new Set(this.candidates.map((e) => e.id)),
                r = performance.now(),
                s = {
                    schemaVersion: this.testReport.schemaVersion,
                    selectionScope: "ranker picks before montage replacement",
                    promotionSelectedIds: c.map((e) => {
                        let { clip: t } = e;
                        return t.id;
                    }),
                    ...t,
                    candidates: [...this.testReport.candidates.values()],
                    missingClipCandidates: [...this.testReport.candidates.values()]
                        .filter((e) => {
                            let { clip: t } = e;
                            return !n.has(t.id) && !l.has(t.id);
                        })
                        .map((e) => {
                            let { clip: t } = e;
                            return t;
                        }),
                    bufferEvents: this.testReport.bufferEvents,
                    errors: this.testReport.errors,
                    storage: this.testReport.storageReport,
                    promotedIds: this.testReport.promotedIds,
                    timing: {
                        clock: "performance.now milliseconds",
                        finalizeStartedAtMs: this.finalizeStartedAtMs,
                        reportReadyAtMs: r,
                        finalizeDurationMs: r - this.finalizeStartedAtMs,
                        finalizeDurationScope:
                            "through promotions and montage start; excludes stash report IO and background montage render",
                    },
                    context: {
                        experiment: "2026-11-clips-live-ranking",
                        variant: 1,
                        configLookupFailed: !1,
                        gameId: this.gameId,
                        applicationIds: [...new Set(i.map((e) => e.applicationId).filter((e) => null != e))],
                        supportedGame: (0, u.GC)(this.gameId ?? void 0),
                        sessionId: this.id,
                        sessionStartedAtMs: this.startedAt,
                        sessionEndedAtMs: this.sessionEndedAtMs,
                        sessionStartedAtUnixMs: this.clockOriginUnixMs + this.startedAt,
                        sessionEndedAtUnixMs: this.clockOriginUnixMs + this.sessionEndedAtMs,
                        candidateCount: this.candidateClipsSavedCount,
                        comparisonComplete: this.candidateClipsSavedCount === this.testReport.candidates.size,
                        reportedCandidateCount: this.testReport.candidates.size,
                        reportStartedAtMs: this.testReport.startedAtMs,
                        appBuild: "574f889be8054014975e005580755839fa196c0b",
                        releaseChannel: window.GLOBAL_ENV.RELEASE_CHANNEL ?? null,
                    },
                },
                o = i
                    .filter((e) => n.has(e.id) || l.has(e.id))
                    .map((e) => ({ ...e, filepath: l.get(e.id) ?? e.filepath }));
            try {
                await this.stashDeciderData(o, e, s);
            } catch (t) {
                ((a = !0),
                    this.recordLiveError(t, void 0, "stash", c.length),
                    C.GU.error("decider: auto-stash failed", this.liveLogError(t, "stash", c.length)));
                try {
                    await this.stashDeciderData([], e, { ...s, unstashedClipCandidates: o });
                } catch (e) {
                    (this.recordLiveError(e, void 0, "stash", c.length),
                        C.GU.error(
                            "decider: could not persist stash error report",
                            this.liveLogError(e, "stash", c.length),
                        ));
                }
            }
        }
        let I = i.filter((e) => !f.has(e.id));
        h.finally(async function () {
            a ||
                (await Promise.all(
                    I.map(async (e) => {
                        try {
                            await (0, _.oH)(e, !1);
                        } catch (e) {
                            C.GU.error("decider: failed to delete unpromoted clip candidate", e);
                        }
                    }),
                ));
        });
    }
    async stashDeciderData(e, t, n) {
        let r = {
                ...(null == n ? {} : { liveRanking: n }),
                decisionSignals: t,
                clipCandidates: [...e],
                localUserId: s.default.getId(),
                gameId: this.gameId ?? void 0,
                fps: d.Ay.getSettings().clipsQuality.frameRate,
            },
            a = i.A.clips.debugStashClipDeciderData;
        if (null == a) {
            if (null != n) throw Error("Clip decider stash is unavailable");
            return;
        }
        let l = this.buildStashName();
        (await a(r, l), C.GU.info(`stashDeciderData: stashed ${e.length} candidates to ${l}`));
    }
    buildStashName() {
        let e = r.A.getGame(this.gameId)?.name,
            t = null != e ? (0, a.A)(e).slice(0, 40) : "";
        return "" !== t ? `${this.id}_${t}` : this.id;
    }
    createAutoMontage(e, t) {
        if (!l.A.getConfig({ location: "ClipsSession#createAutoMontage" }).enableAutomontage) return null;
        if (null == i.A.clips.renderMontageRecipe)
            return (
                C.GU.warn("decider: auto-montage unavailable (host is missing renderMontageRecipe) \u2014 skipping"),
                null
            );
        let n = {
                clipCandidates: e,
                decisionSignals: t,
                localUserId: s.default.getId(),
                gameId: this.gameId ?? void 0,
                fps: d.Ay.getSettings().clipsQuality.frameRate,
            },
            r = (0, g.$Q)(n);
        return null == r
            ? (C.GU.info("decider: no auto-montage could be built for this session"), null)
            : (C.GU.info(
                  `decider: auto-montage built \u{2014} type=${r.type} sections=${r.resolved.length} skipped=${r.skipped.length} durationMs=${r.durationMs}`,
              ),
              r);
    }
    buildMontagePlaceholderClip(e, t) {
        let n = (0, N.A)("auto", C.nQ.CLIP, [], void 0, this.id),
            a = new Set(e.resolved.map((e) => e.clip.id)),
            s = new Set(n.users);
        for (let e of t) if (a.has(e.id)) for (let t of e.users) s.add(t);
        let l = r.A.getGame(this.gameId)?.name,
            o = i.A.fileManager.join(d.Ay.getSettings().storageLocation, `${e.type}_${n.id}.mp4`);
        return {
            ...n,
            name: O.intl.string(g.qn[e.type]),
            filepath: o,
            type: C.nQ.CLIP,
            applicationName: l ?? n.applicationName,
            applicationId: this.gameId ?? n.applicationId,
            users: Array.from(s),
            length: e.durationMs,
            syncTimestamp: void 0,
            pending: !0,
        };
    }
    resolveClipPath = (e) => {
        let t = d.Ay.getClipById(e.id) ?? this.getCandidate(e.id);
        if (null == t) throw Error(`auto-montage: source clip ${e.id} is no longer in the clips store`);
        return t.filepath;
    };
    startAutoMontageRender(e, t) {
        let n = i.A.clips.renderMontageRecipe;
        return null == n
            ? (C.GU.warn(
                  "decider: auto-montage render unavailable (host is missing renderMontageRecipe) \u2014 skipping",
              ),
              Promise.resolve())
            : ((0, _.ef)(t),
              C.GU.info(
                  `decider: auto-montage render started - type=${e.type} output=${t.filepath} durationMs=${e.durationMs} sections=${e.resolved.length}`,
              ),
              (async () => {
                  try {
                      let i = await (0, S.y)(e, this.resolveClipPath);
                      (await n(JSON.stringify(i), t.filepath, (0, _.h5)(t)),
                          C.GU.info(`decider: auto-montage render succeeded \u{2014} ${t.filepath}`),
                          await (0, _.EM)(t, this));
                  } catch (e) {
                      (C.GU.error("decider: auto-montage failed", e), await (0, _.t9)(t));
                  }
              })());
    }
}
