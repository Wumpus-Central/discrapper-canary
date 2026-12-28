(n.d(t, { Ay: () => es, zN: () => H, Ww: () => j, U: () => V }), n(321073));
var i,
    r = n(620632),
    a = n(73153),
    s = n(439372),
    l = n(730602),
    o = n(964167),
    d = n(587895),
    u = n(982844),
    c = n(976860),
    _ = n(91242),
    E = n(218583);
n(747653);
var f = n(115560),
    A = n(744230),
    h = n(113267),
    I = n(182025),
    p = n(418644);
(n(323874), n(14289), n(35956));
var m = n(807880),
    g = n(194139),
    T = n(652215);
let S = "iframe";
function N(e) {
    try {
        let t = new URL(e, location.href);
        return t.origin + t.pathname;
    } catch {
        return null;
    }
}
function C(e) {
    return Math.round(10 * e) / 10;
}
var O = n(700224);
let R = new Set([
        I.xo.CACHED,
        I.xo.SKIPPED,
        I.xo.PREFETCHED,
        I.xo.IN_FLIGHT,
        I.xo.HOVER_PREFETCHED,
        I.xo.HOVER_IN_FLIGHT,
    ]),
    y = {
        [I.Vj.SETTLED]: I.nW.READY,
        [I.Vj.CAPPED]: I.nW.READY,
        [I.Vj.FAILED]: I.nW.FAILED,
        [I.Vj.TIMEOUT]: I.nW.TIMEOUT,
        [I.Vj.SUPERSEDED]: I.nW.SUPERSEDED,
        [I.Vj.STOPPED]: I.nW.STOPPED,
        [I.Vj.REUSED]: I.nW.REUSED,
        [I.Vj.ABANDONED]: I.nW.ABANDONED,
    };
var L = (((i = {}).STARTED = "started"), (i.LAUNCHED = "launched"), (i.CLOSED = "closed"), i);
class b {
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
            (this.isPlaced = P(e.poolVisibility)),
            (this.pageWindow = e.mainWindow),
            (this.isPageHidden = e.isPageHidden(this.pageWindow)),
            (this.wasBackgrounded = this.isPageHidden),
            (this.timer = setTimeout(() => this.finish({ type: I.Vj.ABANDONED }), 3e4)));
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
        if ("closed" === this.currentPhase) return t(O.U);
        if (e === I.aY.APPLICATION) return (this.startApplicationStep(), t(O.U));
        let n = this.startSpan(e);
        return this.runSpan(n, t);
    }
    event(e) {
        if ("closed" !== this.currentPhase)
            switch (e.step) {
                case I.aY.IFRAME_CREATED:
                    this.recordIframeCreated(e.iframeId, e.url);
                    return;
                case I.aY.IFRAME_LOAD:
                    this.recordIframeLoad();
                    return;
                case I.aY.HANDSHAKE:
                    this.recordHandshake(e.sdkVersion);
                    return;
                case I.aY.SHIM_CONNECTED:
                    this.recordShimConnected(e.iframeId);
                    return;
                case I.aY.SDK_READY:
                    this.recordReady();
                    return;
                case I.aY.FRAME_SHOWN:
                    this.recordFrameShown(e.view);
                    return;
                case I.aY.FRAME_REPORT:
                    this.recordFrameReportAnswer(e.request, e.timings);
                    return;
            }
    }
    markLaunchStarted(e) {
        if ("started" !== this.currentPhase) return;
        ((this.currentPhase = "launched"), (this.launchRequestId = e ?? null));
        let t = this.addStep(I.aY.LAUNCH_STARTED, I.xo.OK);
        ((this.launchStartedAt = t.start), this.startApplicationStep(), this.setTimer(3e4, I.Vj.TIMEOUT));
    }
    markDispatched() {
        "closed" !== this.currentPhase && this.addStep(I.aY.DISPATCHED, I.xo.OK);
    }
    markPoolVisibility(e) {
        if ("closed" === this.currentPhase) return;
        "visible" !== e || this.hasStep(I.aY.FRAME_PLACED) || this.addStep(I.aY.FRAME_PLACED, I.xo.OK);
        let t = this.isPlaced;
        ((this.isPlaced = P(e)), this.isPlaced && !t && this.watchForVisible());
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
        if ("closed" === this.currentPhase || (e.type === I.Vj.REUSED && "launched" === this.currentPhase)) return;
        ((this.currentPhase = "closed"), clearTimeout(this.timer), this.options.resourceMatcher.flush());
        let n = this.buildRecord(e, t);
        (this.options.onClose(this, n), this.releaseClaims());
    }
    startApplicationStep() {
        if (this.hasStep(I.aY.APPLICATION)) return;
        let e = this.startSpan(I.aY.APPLICATION);
        this.options.watchApplication(this, (t) => this.endStep(e, t));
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
            throw (this.endStep(e, I.xo.FAILED), t);
        }
        return (this.endStep(e, I.xo.OK), n);
    }
    recordIframeCreated(e, t) {
        this.iframeIds.push(e);
        let n = this.addStep(I.aY.IFRAME_CREATED, I.xo.OK),
            i = (function (e) {
                try {
                    return new URL(e, location.href).href;
                } catch {
                    return null;
                }
            })(t);
        null != i && this.claim(n, I.tP.IFRAME, i, this.startTime);
    }
    recordIframeLoad() {
        if (null != this.loadAt) return;
        let e = this.addStep(I.aY.IFRAME_LOAD, I.xo.OK);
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
        let t = this.addStep(I.aY.FRAME_SHOWN, I.xo.OK);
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
        let e = this.addStep(I.aY.REVEALED, I.xo.OK);
        ((this.visibleAt = e.start), null != this.readyAt && this.endLaunch(e.start));
    }
    recordHandshake(e) {
        this.hasStep(I.aY.HANDSHAKE) || ((this.sdkVersion = e), this.addStep(I.aY.HANDSHAKE, I.xo.OK));
    }
    recordShimConnected(e) {
        if (null == this.shimConnectedAt) {
            let e = this.addStep(I.aY.SHIM_CONNECTED, I.xo.OK);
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
        let e = this.addStep(I.aY.SDK_READY, I.xo.OK);
        ((this.readyAt = e.start), null != this.visibleAt)
            ? this.endLaunch(e.start)
            : null == this.loadAt
              ? this.setTimer(3e4, I.Vj.CAPPED)
              : this.startVisibleCap();
    }
    startVisibleCap() {
        let e = performance.now();
        if (((this.visibleWaitStartedAt ??= e), this.isPageHidden)) {
            let t = 3e5 - (e - this.visibleWaitStartedAt);
            this.setTimer(Math.max(0, t), I.Vj.CAPPED);
        } else this.setTimer(1e4, I.Vj.CAPPED);
        this.isOnVisibleCap = !0;
    }
    endLaunch(e) {
        ((this.launchEndAt = e), "waiting" === this.frameReportRequest)
            ? this.setTimer(3e3, I.Vj.CAPPED)
            : this.closeAt({ type: I.Vj.SETTLED }, e);
    }
    recordFrameReportAnswer(e, t) {
        if ("waiting" === this.frameReportRequest && e === this.frameReportRequestNumber) {
            if (null == t && null == this.launchEndAt) {
                this.frameReportRequest = "lost";
                return;
            }
            ((this.frameReportRequest = "answered"),
                null != t &&
                    ((this.frameReport = (0, p.wz)(t, this.startTime, this.readyAt)),
                    this.addStep(I.aY.FRAME_REPORT, I.xo.OK)),
                null != this.launchEndAt && this.finish({ type: I.Vj.SETTLED }));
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
            { applicationId: s, surface: l, trigger: o, detailCollected: d, traceGrant: u } = this.options;
        r = null != this.readyAt ? I.nW.READY : y[e.type];
        let c = null;
        e.type === I.Vj.FAILED &&
            (c = (function (e) {
                let t;
                if (e instanceof A.A) {
                    let n = A.A.Reasons[e.reason] ?? e.reason;
                    t = `EmbeddedActivityClientError: ${n}`;
                } else if (e instanceof h.A) {
                    let n = h.A.ReasonCodes[e.reason] ?? e.reason;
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
        let f = this.relative(this.loadAt),
            m = f,
            g = null;
        null != this.loadAt && (g = I.d1.HOST);
        let T = this.steps.map((e) => this.buildStepRecord(e)),
            S =
                ((n = T.find((e) => e.step === I.aY.IFRAME_CREATED)),
                null == (i = n?.resources.find((e) => e.kind === I.tP.IFRAME)) ? null : D(i.startMs + i.durationMs)),
            N = null,
            C = null;
        if (null != this.frameReport) {
            let e = (0, p.YK)(this.frameReport);
            v(e, _) && (S = e);
            let t = (0, p.DA)(this.frameReport);
            v(t, _) && (N = t);
            let n = (0, p.PO)(this.frameReport);
            v(n, _) && ((m = n), (g = I.d1.SHIM));
            let i = (0, p.gw)(this.frameReport);
            v(i, _) && (C = i);
        }
        let O = this.relative(this.visibleAt),
            R = null,
            L = null;
        return (
            null != O && ((R = O), (L = I.EP.REVEALED), null != C && C > O && ((R = C), (L = I.EP.APP_FIRST_PAINT))),
            (a =
                "not_sent" === this.frameReportRequest
                    ? I.Lz.NOT_REQUESTED
                    : null != this.frameReport
                      ? I.Lz.RECEIVED
                      : I.Lz.MISSING),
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
                pageLoadMs: m,
                pageLoadSource: g,
                iframeLoadMs: f,
                appDomReadyMs: N,
                appFirstPaintMs: C,
                revealedMs: O,
                visibleMs: R,
                visibleSource: L,
                outcome: r,
                closedBy: e.type,
                error: c,
                sdkVersion: this.sdkVersion,
                detailCollected: d,
                frameReport: a,
                frame: this.frameReport,
                traceGrant: u,
                backgrounded: this.wasBackgrounded,
                steps: T,
                iframeIds: this.iframeIds,
            }
        );
    }
    buildStepRecord(e) {
        let t = null;
        null != e.end && (t = D(e.end - e.start));
        let n = [];
        for (let { kind: t, entry: i } of e.claims)
            null != i &&
                n.push(
                    (function (e, t, n) {
                        let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n,
                            r = e === I.tP.APPLICATION ? Math.max(i, t.startTime) : t.startTime,
                            a = r - t.startTime,
                            s = (0, m.O)(t),
                            l = [];
                        return (
                            s ||
                                null == t.serverTiming ||
                                (l = t.serverTiming.map((e) => {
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
                                fromBrowserCache: s,
                                startMs: C(r - n),
                                durationMs: C(t.duration - a),
                                ...(a > 0 ? { startedBeforeStepMs: C(a) } : {}),
                                phases: (0, g.K)(t, r),
                                connectionReused: (0, g.D)(t, s),
                                transferSize: t.transferSize,
                                protocol: t.nextHopProtocol,
                                serverTiming: l,
                            }
                        );
                    })(t, i, this.startTime, e.start),
                );
        return {
            step: e.step,
            status: e.status ?? I.xo.PENDING,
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
        if ("closed" !== this.currentPhase) {
            for (let n of ((e.end = performance.now()), (e.status ??= t), e.claims)) n.endTime = e.end;
            R.has(e.status) && this.releaseStepClaims(e);
        }
    }
    claim(e, t, n) {
        let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e.start,
            r = { kind: t, key: n, startTime: i, endTime: null, entry: null };
        (e.claims.push(r), this.options.resourceMatcher.addClaim(r));
    }
    setTimer(e, t) {
        (clearTimeout(this.timer),
            (this.isOnVisibleCap = !1),
            (this.timer = setTimeout(() => this.finish({ type: t }), e)));
    }
    relative(e) {
        return null == e ? null : D(e - this.startTime);
    }
}
function D(e) {
    return Math.round(10 * e) / 10;
}
function v(e, t) {
    return null != e && e >= 0 && e <= t;
}
function P(e) {
    return "hidden" !== e;
}
function M(e, t) {
    e.requestAnimationFrame(() => {
        e.setTimeout(t, 0);
    });
}
var U = n(143454);
let w = [];
var G = n(938822),
    x = n(165610);
let k = new Map(),
    F = new (class {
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
                if (
                    (e =
                        t.initiatorType === S
                            ? t.name
                            : (function (e) {
                                  let t = e.search(/[?#]/);
                                  return -1 === t ? e : e.slice(0, t);
                              })(t.name)).endsWith(T.Rsh.APPLICATIONS_PUBLIC) &&
                    t.initiatorType !== S
                ) {
                    let n = e.slice(0, -T.Rsh.APPLICATIONS_PUBLIC.length);
                    for (let i of new URLSearchParams(t.name.slice(e.length)).getAll("application_ids"))
                        this.matchEntry(n + T.Rsh.APPLICATION_PUBLIC(i), t);
                } else this.matchEntry(e, t);
            }
        }
        matchEntry(e, t) {
            let n = this.claimsByKey.get(e);
            null != n &&
                (function (e, t) {
                    let n = null;
                    for (let i of e) {
                        if (i.kind === I.tP.APPLICATION) {
                            if (
                                t.responseEnd <= i.startTime ||
                                t.responseStatus >= 400 ||
                                (null != i.endTime && t.responseEnd > i.endTime)
                            )
                                continue;
                            let e = i.entry;
                            (null == e ||
                                (0 === e.responseStatus && (t.responseStatus > 0 || t.responseEnd > e.responseEnd))) &&
                                (i.entry = t);
                            continue;
                        }
                        let e = null == i.entry,
                            r = i.startTime <= t.startTime,
                            a = null != n ? n.startTime : -1;
                        e && r && i.startTime >= a && (n = i);
                    }
                    null != n && (n.entry = t);
                })(n, t);
        }
    })(),
    B = new Set([I.cu.SIDEBAR_MOUSEDOWN, I.cu.NAVIGATION]);
function V(e, t, n, i) {
    var a;
    let s,
        o = k.get(t);
    switch (o?.phase) {
        case void 0:
        case L.CLOSED:
            break;
        case L.STARTED:
            return o;
        case L.LAUNCHED:
            o.finish({ type: I.Vj.SUPERSEDED });
    }
    let d = new b({
        frameId: t,
        applicationId: n,
        surface: i,
        trigger: e,
        detailCollected: (0, G.L)(),
        requestFrameReport: W,
        watchApplication: z,
        mainWindow: window,
        afterNextPaint: M,
        isPageHidden: J,
        watchPageVisibility: ee,
        poolVisibility: ((a = t), (s = _.A.getFrame(a)), (0, x.x1)(s) ? s.data.poolVisibility : "unpooled"),
        traceGrant: null != (0, G.f)(),
        resources: (function (e) {
            let t = [],
                n = N((0, l.SR)(e));
            null != n && t.push({ kind: I.tP.PROXY_TICKET, key: n });
            let i = (0, l.ah)(e);
            if (null != i) {
                let e = N(i);
                null != e && t.push({ kind: I.tP.PREWARM, key: e });
            }
            let a = [],
                s = (0, u.pl)(e);
            if (null != s) {
                let e = N(s);
                null != e && a.push({ kind: I.tP.CSP, key: e });
            }
            let o = [],
                d = N((0, r.TP)() + T.Rsh.APPLICATION_PUBLIC(e));
            return (
                null != d && o.push({ kind: I.tP.APPLICATION, key: d }),
                { [I.aY.PROXY_TICKET]: t, [I.aY.CSP]: a, [I.aY.APPLICATION]: o }
            );
        })(n),
        resourceMatcher: F,
        onClose: Y,
    });
    return (k.set(t, d), ee(window), d);
}
function H(e) {
    return k.get(e) ?? null;
}
function j(e) {
    let t = _.A.getFrameByIframeId(e);
    return null == t ? null : H(t.id);
}
function W(e, t) {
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
function Y(e, t) {
    (k.get(e.frameId) === e && k.delete(e.frameId),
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
                for (w.push(i); w.length > 20;) {
                    let e = w.shift();
                    for (let t of e.measures) performance.clearMeasures(t);
                    for (let t of e.marks) performance.clearMarks(t);
                }
            })(t, e.startTime));
}
function K(e, t) {
    let n = k.get(e);
    return null != n && n.isLaunch(t) ? n : null;
}
function $(e) {
    let { frameId: t, launchRequestId: n } = e;
    k.get(t)?.markLaunchStarted(n);
}
function z(e, t) {
    let { applicationId: n } = e;
    d.A.isHydrated(n)
        ? t(I.xo.CACHED)
        : d.A.addConditionalChangeListener(() => e.phase !== L.CLOSED && (!d.A.isHydrated(n) || (t(I.xo.OK), !1)), !1);
}
function X(e) {
    let { frameId: t, launchRequestId: n } = e;
    K(t, n)?.markDispatched();
}
function q(e) {
    let { frameId: t, launchRequestId: n, error: i } = e;
    K(t, n)?.finish({ type: I.Vj.FAILED, error: i });
}
function Q(e) {
    let { frameId: t, poolVisibility: n } = e;
    k.get(t)?.markPoolVisibility(n);
}
function J(e) {
    return "hidden" === e.document.visibilityState;
}
let Z = new WeakSet();
function ee(e) {
    Z.has(e) || (Z.add(e), e.document.addEventListener("visibilitychange", et));
}
function et() {
    for (let e of k.values()) e.updatePageVisibility();
}
function en(e) {
    let { frameId: t } = e;
    k.get(t)?.finish({ type: I.Vj.STOPPED });
}
function ei() {
    for (let e of k.values()) e.drop();
    k.clear();
}
function er(e) {
    let { channelId: t } = e,
        n = null;
    for (let e of (null != t && (n = (0, E.A)(t)), [...k.values()])) {
        let t = null != n && e.frameId === n.frameId,
            i = e.phase === L.STARTED;
        !t && i && B.has(e.trigger) && e.finish({ type: I.Vj.ABANDONED });
    }
    if (null == n || null != _.A.getFrame(n.frameId) || k.has(n.frameId)) return;
    let i = (0, c.JK)().location.state;
    if ((0, o.rm)() || i?.appChannelClosed === !0) return;
    let { frameId: r, applicationId: a, surface: s } = n,
        l = V(I.cu.NAVIGATION, r, a, s);
    ((0, U.HX)(l, a, s), (0, U._)(a, l, { autoTrackExposure: !1 }));
}
class ea extends s.A {
    actions = {
        FRAME_LAUNCH_START: $,
        FRAME_LAUNCH: X,
        FRAME_LAUNCH_FAIL: q,
        FRAME_POOL_VISIBILITY_UPDATE: Q,
        FRAME_STOP: en,
        LOGOUT: ei,
        CHANNEL_SELECT: er,
    };
}
let es = new ea();
