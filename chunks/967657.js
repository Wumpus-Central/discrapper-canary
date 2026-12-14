(n.d(t, { Ay: () => q, zN: () => k, Ww: () => F, U: () => x }), n(321073));
var i,
    r = n(620632),
    a = n(73153),
    s = n(439372),
    l = n(730602),
    o = n(964167),
    d = n(41234),
    c = n(587895),
    u = n(982844),
    _ = n(976860),
    E = n(91242),
    A = n(218583);
n(747653);
var f = n(115560),
    h = n(744230),
    I = n(113267),
    p = n(182025),
    m = n(418644);
(n(323874), n(14289), n(35956));
var g = n(807880),
    T = n(194139);
function S(e) {
    try {
        let t = new URL(e, location.href);
        return t.origin + t.pathname;
    } catch {
        return null;
    }
}
function N(e) {
    return Math.round(10 * e) / 10;
}
var C = n(700224);
let O = new Set([
        p.xo.CACHED,
        p.xo.SKIPPED,
        p.xo.PREFETCHED,
        p.xo.IN_FLIGHT,
        p.xo.HOVER_PREFETCHED,
        p.xo.HOVER_IN_FLIGHT,
    ]),
    R = {
        [p.Vj.SETTLED]: p.nW.READY,
        [p.Vj.CAPPED]: p.nW.READY,
        [p.Vj.FAILED]: p.nW.FAILED,
        [p.Vj.TIMEOUT]: p.nW.TIMEOUT,
        [p.Vj.SUPERSEDED]: p.nW.SUPERSEDED,
        [p.Vj.STOPPED]: p.nW.STOPPED,
        [p.Vj.REUSED]: p.nW.REUSED,
        [p.Vj.ABANDONED]: p.nW.ABANDONED,
    };
var y = (((i = {}).STARTED = "started"), (i.LAUNCHED = "launched"), (i.CLOSED = "closed"), i);
class L {
    launchId = (0, f.A)();
    frameId;
    startTime = performance.now();
    startedAt = Date.now();
    options;
    steps = [];
    iframeIds = [];
    launchRequestId = null;
    launchStartedAt = null;
    shimConnectedAt = null;
    readyAt = null;
    loadAt = null;
    launchEndAt = null;
    sdkVersion = null;
    frameReportRequest = "not_sent";
    frameReport = null;
    timer;
    currentPhase = "started";
    constructor(e) {
        ((this.options = e),
            (this.frameId = e.frameId),
            (this.timer = setTimeout(() => this.finish({ type: p.Vj.ABANDONED }), 6e4)));
    }
    get phase() {
        return this.currentPhase;
    }
    get trigger() {
        return this.options.trigger;
    }
    get applicationId() {
        return this.options.applicationId;
    }
    isLaunch(e) {
        return null != e && e === this.launchRequestId;
    }
    hasStep(e) {
        return this.steps.some((t) => t.step === e);
    }
    span(e, t) {
        if ("closed" === this.currentPhase) return t(C.U);
        let n = this.startSpan(e);
        return this.runSpan(n, t);
    }
    event(e) {
        if ("closed" !== this.currentPhase)
            switch (e.step) {
                case p.aY.IFRAME_CREATED:
                    this.recordIframeCreated(e.iframeId, e.url);
                    return;
                case p.aY.IFRAME_LOAD:
                    this.recordIframeLoad();
                    return;
                case p.aY.HANDSHAKE:
                    this.recordHandshake(e.sdkVersion);
                    return;
                case p.aY.SHIM_CONNECTED:
                    this.recordShimConnected();
                    return;
                case p.aY.READY:
                    this.recordReady(e.iframeId);
                    return;
                case p.aY.FRAME_REPORT:
                    this.recordFrameReportAnswer(e.timings);
                    return;
            }
    }
    markLaunchStarted(e) {
        if ("started" !== this.currentPhase) return;
        ((this.currentPhase = "launched"), (this.launchRequestId = e ?? null));
        let t = this.addStep(p.aY.LAUNCH_STARTED, p.xo.OK);
        ((this.launchStartedAt = t.start), this.setTimer(3e4, p.Vj.TIMEOUT));
    }
    markDispatched() {
        "closed" !== this.currentPhase && this.addStep(p.aY.DISPATCHED, p.xo.OK);
    }
    finish(e) {
        let t = performance.now();
        this.closeAt(e, t);
    }
    drop() {
        "closed" !== this.currentPhase &&
            ((this.currentPhase = "closed"), clearTimeout(this.timer), this.releaseClaims());
    }
    closeAt(e, t) {
        if ("closed" === this.currentPhase || (e.type === p.Vj.REUSED && "launched" === this.currentPhase)) return;
        ((this.currentPhase = "closed"), clearTimeout(this.timer), this.options.resourceMatcher.flush());
        let n = this.buildRecord(e, t);
        (this.options.onClose(this, n), this.releaseClaims());
    }
    startSpan(e) {
        let t = this.addStep(e, null);
        for (let { kind: n, key: i } of this.options.resources[e] ?? []) this.claim(t, n, i);
        return t;
    }
    async runSpan(e, t) {
        let n;
        try {
            n = await t({
                setStatus: (t) => {
                    e.status = t;
                },
            });
        } catch (t) {
            throw (this.endStep(e, p.xo.FAILED), t);
        }
        return (this.endStep(e, p.xo.OK), n);
    }
    recordIframeCreated(e, t) {
        this.iframeIds.push(e);
        let n = this.addStep(p.aY.IFRAME_CREATED, p.xo.OK),
            i = (function (e) {
                try {
                    return new URL(e, location.href).href;
                } catch {
                    return null;
                }
            })(t);
        null != i && this.claim(n, p.tP.IFRAME, i, this.startTime);
    }
    recordIframeLoad() {
        if (null != this.loadAt) return;
        let e = this.addStep(p.aY.IFRAME_LOAD, p.xo.OK);
        ((this.loadAt = e.start), null != this.readyAt && this.endLaunch(e.start));
    }
    recordHandshake(e) {
        this.hasStep(p.aY.HANDSHAKE) || ((this.sdkVersion = e), this.addStep(p.aY.HANDSHAKE, p.xo.OK));
    }
    recordShimConnected() {
        if (null != this.shimConnectedAt) return;
        let e = this.addStep(p.aY.SHIM_CONNECTED, p.xo.OK);
        this.shimConnectedAt = e.start;
    }
    recordReady(e) {
        if (null != this.readyAt) return;
        let t = this.addStep(p.aY.READY, p.xo.OK);
        ((this.readyAt = t.start),
        this.options.detailCollected &&
            ((this.frameReportRequest = "waiting"), this.options.requestFrameReport(this, e)),
        null == this.loadAt)
            ? this.setTimer(3e4, p.Vj.CAPPED)
            : this.endLaunch(t.start);
    }
    endLaunch(e) {
        ((this.launchEndAt = e), "waiting" === this.frameReportRequest)
            ? this.setTimer(3e3, p.Vj.CAPPED)
            : this.closeAt({ type: p.Vj.SETTLED }, e);
    }
    recordFrameReportAnswer(e) {
        "waiting" === this.frameReportRequest &&
            ((this.frameReportRequest = "answered"),
            null != e &&
                ((this.frameReport = (0, m.wz)(e, this.startTime, this.readyAt)),
                this.addStep(p.aY.FRAME_REPORT, p.xo.OK)),
            null != this.launchEndAt && this.finish({ type: p.Vj.SETTLED }));
    }
    releaseClaims() {
        for (let e of this.steps) this.releaseStepClaims(e);
    }
    releaseStepClaims(e) {
        for (let t of e.claims) this.options.resourceMatcher.removeClaim(t);
        e.claims = [];
    }
    buildRecord(e, t) {
        let n,
            i,
            { applicationId: r, surface: a, trigger: s, detailCollected: l, traceGrant: o } = this.options;
        n = null != this.readyAt ? p.nW.READY : R[e.type];
        let d = null;
        e.type === p.Vj.FAILED &&
            (d = (function (e) {
                let t;
                if (e instanceof h.A) {
                    let n = h.A.Reasons[e.reason] ?? e.reason;
                    t = `EmbeddedActivityClientError: ${n}`;
                } else if (e instanceof I.A) {
                    let n = I.A.ReasonCodes[e.reason] ?? e.reason;
                    t = `InteractionCallbackError: ${n}`;
                } else
                    e instanceof Error
                        ? (t = `${e.name}: ${e.message}`)
                        : "object" == typeof e && null != e && "status" in e
                          ? ((t = `HTTP ${String(e.status)}`),
                            "code" in e && null != e.code && (t += ` code ${String(e.code)}`))
                          : (t = "unknown error");
                return t.slice(0, 200);
            })(e.error));
        let c = this.relative(t),
            u = c;
        null != this.launchEndAt && (u = this.relative(this.launchEndAt));
        let _ = this.relative(this.loadAt),
            E = null;
        null != this.loadAt && (E = p.d1.HOST);
        let A = null;
        if (null != this.frameReport) {
            let e = (0, m.PO)(this.frameReport);
            null != e && e >= 0 && e <= c && ((_ = e), (E = p.d1.SHIM));
            let t = (0, m.gw)(this.frameReport);
            null != t && t >= 0 && t <= c && (A = t);
        }
        return (
            (i =
                "not_sent" === this.frameReportRequest
                    ? p.Lz.NOT_REQUESTED
                    : null != this.frameReport
                      ? p.Lz.RECEIVED
                      : p.Lz.MISSING),
            {
                launchId: this.launchId,
                frameId: this.frameId,
                applicationId: r,
                surface: a.type,
                trigger: s,
                startedAt: this.startedAt,
                launchStartedMs: this.relative(this.launchStartedAt),
                shimConnectedMs: this.relative(this.shimConnectedAt),
                readyMs: this.relative(this.readyAt),
                totalMs: u,
                capturedMs: c,
                pageLoadMs: _,
                pageLoadSource: E,
                firstContentfulPaintMs: A,
                outcome: n,
                closedBy: e.type,
                error: d,
                sdkVersion: this.sdkVersion,
                detailCollected: l,
                frameReport: i,
                frame: this.frameReport,
                traceGrant: o,
                steps: this.steps.map((e) => this.buildStepRecord(e)),
                iframeIds: this.iframeIds,
            }
        );
    }
    buildStepRecord(e) {
        let t = null;
        null != e.end && (t = b(e.end - e.start));
        let n = [];
        for (let { kind: t, entry: i } of e.claims)
            null != i &&
                n.push(
                    (function (e, t, n) {
                        let i = (0, g.O)(t),
                            r = [];
                        return (
                            i ||
                                null == t.serverTiming ||
                                (r = t.serverTiming.map((e) => {
                                    let { name: t, duration: n, description: i } = e;
                                    return { name: t, duration: n, description: i };
                                })),
                            {
                                kind: e,
                                path: (function (e) {
                                    try {
                                        return new URL(e, location.href).pathname;
                                    } catch {
                                        return "";
                                    }
                                })(t.name),
                                fromBrowserCache: i,
                                startMs: N(t.startTime - n),
                                durationMs: N(t.duration),
                                phases: (0, T.K)(t),
                                connectionReused: (0, T.D)(t, i),
                                transferSize: t.transferSize,
                                protocol: t.nextHopProtocol,
                                serverTiming: r,
                            }
                        );
                    })(t, i, this.startTime),
                );
        return {
            step: e.step,
            status: e.status ?? p.xo.PENDING,
            startMs: this.relative(e.start),
            durationMs: t,
            resources: n,
        };
    }
    addStep(e, t) {
        let n = { step: e, status: t, start: performance.now(), end: null, claims: [] };
        return (this.steps.push(n), n);
    }
    endStep(e, t) {
        "closed" !== this.currentPhase &&
            ((e.end = performance.now()), (e.status ??= t), O.has(e.status) && this.releaseStepClaims(e));
    }
    claim(e, t, n) {
        let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e.start,
            r = { kind: t, key: n, startTime: i, entry: null };
        (e.claims.push(r), this.options.resourceMatcher.addClaim(r));
    }
    setTimer(e, t) {
        (clearTimeout(this.timer), (this.timer = setTimeout(() => this.finish({ type: t }), e)));
    }
    relative(e) {
        return null == e ? null : b(e - this.startTime);
    }
}
function b(e) {
    return Math.round(10 * e) / 10;
}
var D = n(430593),
    v = n(400421);
let P = [];
var M = n(652215);
let U = new Map(),
    w = new (class {
        claimsByKey = new Map();
        observer = null;
        addClaim(e) {
            let t = this.claimsByKey.get(e.key);
            (null == t && ((t = new Set()), this.claimsByKey.set(e.key, t)), t.add(e), this.connect());
        }
        removeClaim(e) {
            let t = this.claimsByKey.get(e.key);
            null != t &&
                (t.delete(e),
                0 === t.size && this.claimsByKey.delete(e.key),
                0 === this.claimsByKey.size && this.disconnect());
        }
        flush() {
            if (null != this.observer)
                try {
                    this.matchEntries(this.observer.takeRecords());
                } catch {}
        }
        connect() {
            if (null == this.observer && "u" > typeof PerformanceObserver)
                try {
                    let e = new PerformanceObserver((e) => {
                        try {
                            this.matchEntries(e.getEntries());
                        } catch {}
                    });
                    (e.observe({ type: "resource" }), (this.observer = e));
                } catch {}
        }
        disconnect() {
            (this.observer?.disconnect(), (this.observer = null));
        }
        matchEntries(e) {
            for (let t of e) {
                let e;
                e =
                    "iframe" === t.initiatorType
                        ? t.name
                        : (function (e) {
                              let t = e.search(/[?#]/);
                              return -1 === t ? e : e.slice(0, t);
                          })(t.name);
                let n = this.claimsByKey.get(e);
                null != n &&
                    (function (e, t) {
                        let n = null;
                        for (let i of e) {
                            let e = null == i.entry,
                                r = i.startTime <= t.startTime,
                                a = null != n ? n.startTime : -1;
                            e && r && i.startTime >= a && (n = i);
                        }
                        null != n && (n.entry = t);
                    })(n, t);
            }
        }
    })(),
    G = new Set([p.cu.SIDEBAR_MOUSEDOWN, p.cu.NAVIGATION]);
function x(e, t, n, i) {
    let a = U.get(t);
    switch (a?.phase) {
        case void 0:
        case y.CLOSED:
            break;
        case y.STARTED:
            return a;
        case y.LAUNCHED:
            a.finish({ type: p.Vj.SUPERSEDED });
    }
    let s = new L({
        frameId: t,
        applicationId: n,
        surface: i,
        trigger: e,
        detailCollected: (0, v.K4)() || null != D.A.getGrant(),
        requestFrameReport: B,
        traceGrant: null != D.A.getGrant(),
        resources: (function (e) {
            let t = [],
                n = S((0, l.SR)(e));
            null != n && t.push({ kind: p.tP.PROXY_TICKET, key: n });
            let i = (0, l.ah)(e);
            if (null != i) {
                let e = S(i);
                null != e && t.push({ kind: p.tP.PREWARM, key: e });
            }
            let a = [],
                s = (0, u.pl)(e);
            if (null != s) {
                let e = S(s);
                null != e && a.push({ kind: p.tP.CSP, key: e });
            }
            let o = [],
                d = S((0, r.TP)() + M.Rsh.APPLICATION_PUBLIC(e));
            return (
                null != d && o.push({ kind: p.tP.APPLICATION, key: d }),
                { [p.aY.PROXY_TICKET]: t, [p.aY.CSP]: a, [p.aY.APPLICATION]: o }
            );
        })(n),
        resourceMatcher: w,
        onClose: V,
    });
    return (U.set(t, s), s);
}
function k(e) {
    return U.get(e) ?? null;
}
function F(e) {
    let t = E.A.getFrameByIframeId(e);
    return null == t ? null : k(t.id);
}
function B(e, t) {
    a.h.dispatch({
        type: "FRAME_LAUNCH_REPORT_REQUEST",
        launchId: e.launchId,
        frameId: e.frameId,
        applicationId: e.applicationId,
        iframeId: t,
    });
}
function V(e, t) {
    (U.get(e.frameId) === e && U.delete(e.frameId),
        a.h.dispatch({ type: "FRAME_LAUNCH_TIMING_CLOSED", record: t }),
        t.detailCollected &&
            (function (e, t) {
                let n = `frame-launch:${e.launchId}`,
                    i = { measures: [n], marks: [] };
                try {
                    if (
                        (performance.measure(n, { start: t, duration: e.totalMs, detail: e }), e.capturedMs > e.totalMs)
                    ) {
                        let r = `${n}:captured`;
                        (performance.measure(r, { start: t, duration: e.capturedMs }), i.measures.push(r));
                    }
                    for (let r of e.steps) {
                        let e = `${n}:${r.step}`,
                            a = t + r.startMs;
                        null != r.durationMs
                            ? (performance.measure(e, { start: a, duration: r.durationMs }), i.measures.push(e))
                            : (performance.mark(e, { startTime: a }), i.marks.push(e));
                    }
                } catch {}
                for (P.push(i); P.length > 20;) {
                    let e = P.shift();
                    for (let t of e.measures) performance.clearMeasures(t);
                    for (let t of e.marks) performance.clearMarks(t);
                }
            })(t, e.startTime));
}
function H(e, t) {
    let n = U.get(e);
    return null != n && n.isLaunch(t) ? n : null;
}
function j(e) {
    let { frameId: t, applicationId: n, launchRequestId: i } = e,
        r = U.get(t);
    null == r ||
        r.phase !== y.STARTED ||
        (r.markLaunchStarted(i),
        r.hasStep(p.aY.APPLICATION) ||
            r.span(p.aY.APPLICATION, (e) => {
                var t, i;
                return c.A.isHydrated(n)
                    ? (e.setStatus(p.xo.CACHED), Promise.resolve())
                    : ((t = r),
                      (i = n),
                      new Promise((e) => {
                          c.A.addConditionalChangeListener(
                              () => t.phase !== y.CLOSED && (!c.A.isHydrated(i) || (e(), !1)),
                              !1,
                          );
                      }));
            }));
}
function W(e) {
    let { frameId: t, launchRequestId: n } = e;
    H(t, n)?.markDispatched();
}
function Y(e) {
    let { frameId: t, launchRequestId: n, error: i } = e;
    H(t, n)?.finish({ type: p.Vj.FAILED, error: i });
}
function K(e) {
    let { frameId: t } = e;
    U.get(t)?.finish({ type: p.Vj.STOPPED });
}
function $() {
    for (let e of U.values()) e.drop();
    U.clear();
}
function z(e) {
    let { channelId: t } = e,
        n = null;
    for (let e of (null != t && (n = (0, A.A)(t)), [...U.values()])) {
        let t = null != n && e.frameId === n.frameId,
            i = e.phase === y.STARTED;
        !t && i && G.has(e.trigger) && e.finish({ type: p.Vj.ABANDONED });
    }
    if (null == n || null != E.A.getFrame(n.frameId)) return;
    let i = (0, _.JK)().location.state;
    if ((0, o.rm)() || i?.appChannelClosed === !0 || (0, d.z)(n.frameId)) return;
    let { frameId: r, applicationId: a, surface: s } = n;
    x(p.cu.NAVIGATION, r, a, s);
}
class X extends s.A {
    actions = {
        FRAME_LAUNCH_START: j,
        FRAME_LAUNCH: W,
        FRAME_LAUNCH_FAIL: Y,
        FRAME_STOP: K,
        LOGOUT: $,
        CHANNEL_SELECT: z,
    };
}
let q = new X();
