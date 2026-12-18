var i = e(115560),
    n = e(201779),
    o = e(719718);
function a() {
    return { completedMs: 0, startedAt: null };
}
function r(t) {
    let { timer: s, isRunning: e } = t;
    e && null == s.startedAt
        ? (s.startedAt = Date.now())
        : e || null == s.startedAt || ((s.completedMs += Date.now() - s.startedAt), (s.startedAt = null));
}
function p(t) {
    return null != t.startedAt ? t.completedMs + Date.now() - t.startedAt : t.completedMs;
}
let m = new (class {
    sessionId = null;
    stepName = null;
    isForeground = !0;
    isStopped = !0;
    sessionTimer = a();
    customizationTimer = a();
    initialize(t) {
        let { isForeground: s } = t;
        ((this.sessionId = (0, i.A)()),
            (this.stepName = null),
            (this.isForeground = s),
            (this.isStopped = !1),
            (this.sessionTimer = a()),
            (this.customizationTimer = a()),
            this.updateTimers());
    }
    setStepName(t) {
        ((this.stepName = t), this.updateTimers());
    }
    getStepName() {
        return this.stepName;
    }
    setForeground(t) {
        ((this.isForeground = t), this.updateTimers());
    }
    stop() {
        ((this.isStopped = !0), this.updateTimers());
    }
    getAnalyticsProperties() {
        return {
            checkpoint_session_id: this.sessionId,
            has_personalized_data: null != o.A.stats,
            checkpoint_availability: o.A.availability,
            checkpoint_compact_assets: o.A.compactAssets,
            time_spent_ms: p(this.sessionTimer),
            customization_time_spent_ms: p(this.customizationTimer),
        };
    }
    updateTimers() {
        let t = !this.isStopped && this.isForeground;
        (r({ timer: this.sessionTimer, isRunning: t }),
            r({ timer: this.customizationTimer, isRunning: t && null != this.stepName && (0, n.Rq)(this.stepName) }));
    }
})();
e.d(s, {}, { A: m });
