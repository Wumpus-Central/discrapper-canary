(n.d(t, { Ay: () => er, zN: () => V, Ww: () => H, U: () => B }), n(321073));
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
    shownAt = null;
    isPlaced;
    visibleAt = null;
    pageWindow;
    paintWindow = null;
    paintRequest = 0;
    isPageHidden;
    wasBackgrounded;
    isOnVisibleCap = !1;
    visibleWaitStartedAt = null;
    launchEndAt = null;
    sdkVersion = null;
    frameReportRequest = "not_sent";
    frameReportRequestNumber = 0;
    frameReport = null;
    timer;
    currentPhase = "started";
    constructor(e) {
        ((this.options = e),
            (this.frameId = e.frameId),
            (this.isPlaced = v(e.poolVisibility)),
            (this.pageWindow = e.mainWindow),
            (this.isPageHidden = e.isPageHidden(this.pageWindow)),
            (this.wasBackgrounded = this.isPageHidden),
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
                    this.recordShimConnected(e.iframeId);
                    return;
                case p.aY.SDK_READY:
                    this.recordReady();
                    return;
                case p.aY.FRAME_SHOWN:
                    this.recordFrameShown(e.view);
                    return;
                case p.aY.FRAME_REPORT:
                    this.recordFrameReportAnswer(e.request, e.timings);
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
    markPoolVisibility(e) {
        if ("closed" === this.currentPhase) return;
        "visible" !== e || this.hasStep(p.aY.FRAME_PLACED) || this.addStep(p.aY.FRAME_PLACED, p.xo.OK);
        let t = this.isPlaced;
        ((this.isPlaced = v(e)), this.isPlaced && !t && this.watchForVisible());
    }
    updatePageVisibility() {
        if ("closed" === this.currentPhase) return;
        let e = this.options.isPageHidden(this.pageWindow);
        e !== this.isPageHidden &&
            ((this.isPageHidden = e),
            e && null == this.launchEndAt && (this.wasBackgrounded = !0),
            this.isOnVisibleCap && this.startVisibleCap());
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
        ((this.loadAt = e.start), null != this.readyAt && null == this.visibleAt && this.startVisibleCap());
    }
    recordFrameShown(e) {
        if (e !== this.pageWindow && null == this.visibleAt) {
            let t = this.isPageHidden;
            ((this.pageWindow = e),
                this.options.watchPageVisibility(e),
                (this.isPageHidden = this.options.isPageHidden(e)),
                null == this.shownAt
                    ? (this.wasBackgrounded = this.isPageHidden)
                    : this.isPageHidden && (this.wasBackgrounded = !0),
                this.isOnVisibleCap && this.isPageHidden !== t && this.startVisibleCap(),
                this.watchForVisible());
        }
        if (null != this.shownAt) return;
        let t = this.addStep(p.aY.FRAME_SHOWN, p.xo.OK);
        ((this.shownAt = t.start), this.watchForVisible());
    }
    watchForVisible() {
        let e = this.pageWindow;
        if (null != this.visibleAt || null == this.shownAt || !this.isPlaced || this.paintWindow === e) return;
        ((this.paintWindow = e), (this.paintRequest += 1));
        let t = this.paintRequest;
        this.options.afterNextPaint(e, () => {
            t !== this.paintRequest ||
                ((this.paintWindow = null),
                "closed" !== this.currentPhase && this.isPlaced && this.recordFrameVisible());
        });
    }
    recordFrameVisible() {
        let e = this.addStep(p.aY.REVEALED, p.xo.OK);
        ((this.visibleAt = e.start), null != this.readyAt && this.endLaunch(e.start));
    }
    recordHandshake(e) {
        this.hasStep(p.aY.HANDSHAKE) || ((this.sdkVersion = e), this.addStep(p.aY.HANDSHAKE, p.xo.OK));
    }
    recordShimConnected(e) {
        if (null == this.shimConnectedAt) {
            let e = this.addStep(p.aY.SHIM_CONNECTED, p.xo.OK);
            this.shimConnectedAt = e.start;
        }
        this.options.detailCollected &&
            "answered" !== this.frameReportRequest &&
            null == this.launchEndAt &&
            ((this.frameReportRequest = "waiting"),
            (this.frameReportRequestNumber += 1),
            this.options.requestFrameReport(this, { iframeId: e, requestNumber: this.frameReportRequestNumber }));
    }
    recordReady() {
        if (null != this.readyAt) return;
        let e = this.addStep(p.aY.SDK_READY, p.xo.OK);
        ((this.readyAt = e.start), null != this.visibleAt)
            ? this.endLaunch(e.start)
            : null == this.loadAt
              ? this.setTimer(3e4, p.Vj.CAPPED)
              : this.startVisibleCap();
    }
    startVisibleCap() {
        let e = performance.now();
        if (((this.visibleWaitStartedAt ??= e), this.isPageHidden)) {
            let t = 3e5 - (e - this.visibleWaitStartedAt);
            this.setTimer(Math.max(0, t), p.Vj.CAPPED);
        } else this.setTimer(1e4, p.Vj.CAPPED);
        this.isOnVisibleCap = !0;
    }
    endLaunch(e) {
        ((this.launchEndAt = e), "waiting" === this.frameReportRequest)
            ? this.setTimer(3e3, p.Vj.CAPPED)
            : this.closeAt({ type: p.Vj.SETTLED }, e);
    }
    recordFrameReportAnswer(e, t) {
        if ("waiting" === this.frameReportRequest && e === this.frameReportRequestNumber) {
            if (null == t && null == this.launchEndAt) {
                this.frameReportRequest = "lost";
                return;
            }
            ((this.frameReportRequest = "answered"),
                null != t &&
                    ((this.frameReport = (0, m.wz)(t, this.startTime, this.readyAt)),
                    this.addStep(p.aY.FRAME_REPORT, p.xo.OK)),
                null != this.launchEndAt && this.finish({ type: p.Vj.SETTLED }));
        }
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
            r,
            a,
            { applicationId: s, surface: l, trigger: o, detailCollected: d, traceGrant: c } = this.options;
        r = null != this.readyAt ? p.nW.READY : R[e.type];
        let u = null;
        e.type === p.Vj.FAILED &&
            (u = (function (e) {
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
        let _ = this.relative(t),
            E = _;
        null != this.launchEndAt
            ? (E = this.relative(this.launchEndAt))
            : null != this.readyAt && null != this.loadAt && (E = this.relative(Math.max(this.readyAt, this.loadAt)));
        let A = this.relative(this.loadAt),
            f = A,
            g = null;
        null != this.loadAt && (g = p.d1.HOST);
        let T = this.steps.map((e) => this.buildStepRecord(e)),
            S =
                ((n = T.find((e) => e.step === p.aY.IFRAME_CREATED)),
                null == (i = n?.resources.find((e) => e.kind === p.tP.IFRAME)) ? null : b(i.startMs + i.durationMs)),
            N = null,
            C = null;
        if (null != this.frameReport) {
            let e = (0, m.YK)(this.frameReport);
            D(e, _) && (S = e);
            let t = (0, m.DA)(this.frameReport);
            D(t, _) && (N = t);
            let n = (0, m.PO)(this.frameReport);
            D(n, _) && ((f = n), (g = p.d1.SHIM));
            let i = (0, m.gw)(this.frameReport);
            D(i, _) && (C = i);
        }
        let O = this.relative(this.visibleAt),
            y = null,
            L = null;
        return (
            null != O && ((y = O), (L = p.EP.REVEALED), null != C && C > O && ((y = C), (L = p.EP.APP_FIRST_PAINT))),
            (a =
                "not_sent" === this.frameReportRequest
                    ? p.Lz.NOT_REQUESTED
                    : null != this.frameReport
                      ? p.Lz.RECEIVED
                      : p.Lz.MISSING),
            {
                launchId: this.launchId,
                frameId: this.frameId,
                applicationId: s,
                surface: l.type,
                trigger: o,
                startedAt: this.startedAt,
                launchStartedMs: this.relative(this.launchStartedAt),
                shimConnectedMs: this.relative(this.shimConnectedAt),
                sdkReadyMs: this.relative(this.readyAt),
                totalMs: E,
                capturedMs: _,
                pageResponseMs: S,
                pageLoadMs: f,
                pageLoadSource: g,
                iframeLoadMs: A,
                appDomReadyMs: N,
                appFirstPaintMs: C,
                revealedMs: O,
                visibleMs: y,
                visibleSource: L,
                outcome: r,
                closedBy: e.type,
                error: u,
                sdkVersion: this.sdkVersion,
                detailCollected: d,
                frameReport: a,
                frame: this.frameReport,
                traceGrant: c,
                backgrounded: this.wasBackgrounded,
                steps: T,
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
        (clearTimeout(this.timer),
            (this.isOnVisibleCap = !1),
            (this.timer = setTimeout(() => this.finish({ type: t }), e)));
    }
    relative(e) {
        return null == e ? null : b(e - this.startTime);
    }
}
function b(e) {
    return Math.round(10 * e) / 10;
}
function D(e, t) {
    return null != e && e >= 0 && e <= t;
}
function v(e) {
    return "hidden" !== e;
}
function P(e, t) {
    e.requestAnimationFrame(() => {
        e.setTimeout(t, 0);
    });
}
let M = [];
var U = n(938822),
    w = n(165610),
    G = n(652215);
let x = new Map(),
    k = new (class {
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
    F = new Set([p.cu.SIDEBAR_MOUSEDOWN, p.cu.NAVIGATION]);
function B(e, t, n, i) {
    var a;
    let s,
        o = x.get(t);
    switch (o?.phase) {
        case void 0:
        case y.CLOSED:
            break;
        case y.STARTED:
            return o;
        case y.LAUNCHED:
            o.finish({ type: p.Vj.SUPERSEDED });
    }
    let d = new L({
        frameId: t,
        applicationId: n,
        surface: i,
        trigger: e,
        detailCollected: (0, U.L)(),
        requestFrameReport: j,
        mainWindow: window,
        afterNextPaint: P,
        isPageHidden: q,
        watchPageVisibility: J,
        poolVisibility: ((a = t), (s = E.A.getFrame(a)), (0, w.x1)(s) ? s.data.poolVisibility : "unpooled"),
        traceGrant: null != (0, U.f)(),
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
                d = S((0, r.TP)() + G.Rsh.APPLICATION_PUBLIC(e));
            return (
                null != d && o.push({ kind: p.tP.APPLICATION, key: d }),
                { [p.aY.PROXY_TICKET]: t, [p.aY.CSP]: a, [p.aY.APPLICATION]: o }
            );
        })(n),
        resourceMatcher: k,
        onClose: W,
    });
    return (x.set(t, d), J(window), d);
}
function V(e) {
    return x.get(e) ?? null;
}
function H(e) {
    let t = E.A.getFrameByIframeId(e);
    return null == t ? null : V(t.id);
}
function j(e, t) {
    let { iframeId: n, requestNumber: i } = t;
    a.h.dispatch({
        type: "FRAME_LAUNCH_REPORT_REQUEST",
        launchId: e.launchId,
        frameId: e.frameId,
        applicationId: e.applicationId,
        iframeId: n,
        requestNumber: i,
    });
}
function W(e, t) {
    (x.get(e.frameId) === e && x.delete(e.frameId),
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
                    if (null != e.visibleMs) {
                        let r = `${n}:visible`;
                        (performance.mark(r, { startTime: t + e.visibleMs }), i.marks.push(r));
                    }
                } catch {}
                for (M.push(i); M.length > 20;) {
                    let e = M.shift();
                    for (let t of e.measures) performance.clearMeasures(t);
                    for (let t of e.marks) performance.clearMarks(t);
                }
            })(t, e.startTime));
}
function Y(e, t) {
    let n = x.get(e);
    return null != n && n.isLaunch(t) ? n : null;
}
function K(e) {
    let { frameId: t, applicationId: n, launchRequestId: i } = e,
        r = x.get(t);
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
function $(e) {
    let { frameId: t, launchRequestId: n } = e;
    Y(t, n)?.markDispatched();
}
function z(e) {
    let { frameId: t, launchRequestId: n, error: i } = e;
    Y(t, n)?.finish({ type: p.Vj.FAILED, error: i });
}
function X(e) {
    let { frameId: t, poolVisibility: n } = e;
    x.get(t)?.markPoolVisibility(n);
}
function q(e) {
    return "hidden" === e.document.visibilityState;
}
let Q = new WeakSet();
function J(e) {
    Q.has(e) || (Q.add(e), e.document.addEventListener("visibilitychange", Z));
}
function Z() {
    for (let e of x.values()) e.updatePageVisibility();
}
function ee(e) {
    let { frameId: t } = e;
    x.get(t)?.finish({ type: p.Vj.STOPPED });
}
function et() {
    for (let e of x.values()) e.drop();
    x.clear();
}
function en(e) {
    let { channelId: t } = e,
        n = null;
    for (let e of (null != t && (n = (0, A.A)(t)), [...x.values()])) {
        let t = null != n && e.frameId === n.frameId,
            i = e.phase === y.STARTED;
        !t && i && F.has(e.trigger) && e.finish({ type: p.Vj.ABANDONED });
    }
    if (null == n || null != E.A.getFrame(n.frameId)) return;
    let i = (0, _.JK)().location.state;
    if ((0, o.rm)() || i?.appChannelClosed === !0 || (0, d.z)(n.frameId)) return;
    let { frameId: r, applicationId: a, surface: s } = n;
    B(p.cu.NAVIGATION, r, a, s);
}
class ei extends s.A {
    actions = {
        FRAME_LAUNCH_START: K,
        FRAME_LAUNCH: $,
        FRAME_LAUNCH_FAIL: z,
        FRAME_POOL_VISIBILITY_UPDATE: X,
        FRAME_STOP: ee,
        LOGOUT: et,
        CHANNEL_SELECT: en,
    };
}
let er = new ei();
