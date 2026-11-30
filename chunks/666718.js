(n.d(t, { Ay: () => en, zN: () => W, Ww: () => Y, U: () => j }), n(321073));
var i,
    r = n(73153),
    a = n(439372),
    s = n(730602),
    l = n(964167),
    o = n(41234),
    d = n(587895),
    c = n(982844),
    u = n(976860),
    _ = n(91242),
    E = n(218583);
n(747653);
var A = n(115560),
    f = n(744230),
    h = n(113267),
    I = n(182025);
function p(e, t) {
    return {
        url: T(e.name, t),
        initiatorType: C(e.initiatorType),
        nextHopProtocol: C(e.nextHopProtocol),
        startTime: L(e.startTime),
        duration: L(e.duration),
        fetchStart: L(e.fetchStart),
        domainLookupStart: S(e.domainLookupStart),
        domainLookupEnd: S(e.domainLookupEnd),
        connectStart: S(e.connectStart),
        secureConnectionStart: S(e.secureConnectionStart),
        connectEnd: S(e.connectEnd),
        requestStart: L(e.requestStart),
        responseStart: L(e.responseStart),
        responseEnd: L(e.responseEnd),
        transferSize: L(e.transferSize),
        encodedBodySize: S(e.encodedBodySize),
        decodedBodySize: S(e.decodedBodySize),
        responseStatus: S(e.responseStatus),
        serverTiming: (function (e) {
            if (!Array.isArray(e)) return null;
            let t = [];
            for (let n of e.slice(0, 20)) {
                if (!O(n)) continue;
                let { name: e, duration: i, description: r } = n;
                "string" == typeof e &&
                    "number" == typeof i &&
                    "string" == typeof r &&
                    t.push({ name: R(e), duration: L(i), description: R(r) });
            }
            return t;
        })(e.serverTiming),
    };
}
function m(e) {
    return { name: R(e.name), startTime: L(e.startTime) };
}
function g(e) {
    return { startTime: L(e.startTime), size: L(e.size) };
}
function T(e, t) {
    return null != t && e.startsWith(`${t}/`) ? R(e.slice(t.length)) : R(e);
}
function S(e) {
    return "number" != typeof e ? null : L(e);
}
function N(e, t) {
    return "string" != typeof e ? null : T(e, t);
}
function C(e) {
    return "string" != typeof e ? null : R(e);
}
function O(e) {
    return "object" == typeof e && null != e;
}
function R(e) {
    return e.slice(0, 120);
}
function L(e) {
    return Math.round(10 * e) / 10;
}
function y(e) {
    try {
        let t = new URL(e, location.href);
        return t.origin + t.pathname;
    } catch {
        return null;
    }
}
function D(e, t) {
    return e <= 0 || t < e ? 0 : b(t - e);
}
function b(e) {
    return Math.round(10 * e) / 10;
}
(n(323874), n(14289), n(35956));
var v = n(700224);
let P = new Set([I.xo.CACHED, I.xo.SKIPPED, I.xo.PREFETCHED, I.xo.IN_FLIGHT]),
    M = {
        [I.Vj.SETTLED]: I.nW.READY,
        [I.Vj.CAPPED]: I.nW.READY,
        [I.Vj.FAILED]: I.nW.FAILED,
        [I.Vj.TIMEOUT]: I.nW.TIMEOUT,
        [I.Vj.SUPERSEDED]: I.nW.SUPERSEDED,
        [I.Vj.STOPPED]: I.nW.STOPPED,
        [I.Vj.REUSED]: I.nW.REUSED,
        [I.Vj.ABANDONED]: I.nW.ABANDONED,
    };
var U = (((i = {}).STARTED = "started"), (i.LAUNCHED = "launched"), (i.CLOSED = "closed"), i);
class w {
    launchId = (0, A.A)();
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
            (this.timer = setTimeout(() => this.finish({ type: I.Vj.ABANDONED }), 6e4)));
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
        if ("closed" === this.currentPhase) return t(v.U);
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
                    this.recordShimConnected();
                    return;
                case I.aY.READY:
                    this.recordReady(e.iframeId);
                    return;
                case I.aY.FRAME_REPORT:
                    this.recordFrameReportAnswer(e.timings);
                    return;
            }
    }
    markLaunchStarted(e) {
        if ("started" !== this.currentPhase) return;
        ((this.currentPhase = "launched"), (this.launchRequestId = e ?? null));
        let t = this.addStep(I.aY.LAUNCH_STARTED, I.xo.OK);
        ((this.launchStartedAt = t.start), this.setTimer(3e4, I.Vj.TIMEOUT));
    }
    markDispatched() {
        "closed" !== this.currentPhase && this.addStep(I.aY.DISPATCHED, I.xo.OK);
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
        ((this.loadAt = e.start), null != this.readyAt && this.endLaunch(e.start));
    }
    recordHandshake(e) {
        this.hasStep(I.aY.HANDSHAKE) || ((this.sdkVersion = e), this.addStep(I.aY.HANDSHAKE, I.xo.OK));
    }
    recordShimConnected() {
        if (null != this.shimConnectedAt) return;
        let e = this.addStep(I.aY.SHIM_CONNECTED, I.xo.OK);
        this.shimConnectedAt = e.start;
    }
    recordReady(e) {
        if (null != this.readyAt) return;
        let t = this.addStep(I.aY.READY, I.xo.OK);
        ((this.readyAt = t.start),
        this.options.detailCollected &&
            ((this.frameReportRequest = "waiting"), this.options.requestFrameReport(this, e)),
        null == this.loadAt)
            ? this.setTimer(3e4, I.Vj.CAPPED)
            : this.endLaunch(t.start);
    }
    endLaunch(e) {
        ((this.launchEndAt = e), "waiting" === this.frameReportRequest)
            ? this.setTimer(3e3, I.Vj.CAPPED)
            : this.closeAt({ type: I.Vj.SETTLED }, e);
    }
    recordFrameReportAnswer(e) {
        if ("waiting" === this.frameReportRequest) {
            if (((this.frameReportRequest = "answered"), null != e)) {
                var t, n;
                let i, r, a, s, l, o, d, c, u, _, E, A;
                ((this.frameReport =
                    ((t = this.startTime),
                    (i = L(e.timeOrigin - performance.timeOrigin - t)),
                    (r = e.navigation[0]),
                    (a = null),
                    (s = null),
                    null != r &&
                        ((a = (function (e) {
                            try {
                                return new URL(e).origin;
                            } catch {
                                return null;
                            }
                        })(r.name)),
                        (s = {
                            ...p((n = r), a),
                            type: C(n.type),
                            domInteractive: S(n.domInteractive),
                            domContentLoadedEventStart: S(n.domContentLoadedEventStart),
                            domContentLoadedEventEnd: S(n.domContentLoadedEventEnd),
                            loadEventStart: S(n.loadEventStart),
                            loadEventEnd: S(n.loadEventEnd),
                        })),
                    (o = (l = e.resources.slice(0, 60)).map((e) => p(e, a))),
                    (d = e.resources.length - l.length),
                    (c = e.droppedResources + d),
                    (u = e.paints.slice(0, 2).map(m)),
                    (_ = e.marks.slice(0, 50).map(m)),
                    (E = null),
                    null != e.largestContentfulPaints && (E = e.largestContentfulPaints.slice(-10).map(g)),
                    (A = null),
                    null != e.longAnimationFrames &&
                        (A = e.longAnimationFrames.slice(0, 30).map((e) => {
                            var t, n;
                            return (
                                (t = e),
                                (n = a),
                                {
                                    startTime: L(t.startTime),
                                    duration: L(t.duration),
                                    blockingDuration: S(t.blockingDuration),
                                    scripts: (function (e, t) {
                                        let n = [];
                                        if (!Array.isArray(e)) return n;
                                        for (let i of e.slice(0, 5)) {
                                            if (!O(i)) continue;
                                            let {
                                                startTime: e,
                                                duration: r,
                                                invokerType: a,
                                                invoker: s,
                                                sourceURL: l,
                                                sourceFunctionName: o,
                                            } = i;
                                            "number" == typeof e &&
                                                "number" == typeof r &&
                                                n.push({
                                                    startTime: L(e),
                                                    duration: L(r),
                                                    invokerType: C(a),
                                                    invoker: N(s, t),
                                                    sourceURL: N(l, t),
                                                    sourceFunctionName: C(o),
                                                });
                                        }
                                        return n;
                                    })(t.scripts, n),
                                }
                            );
                        })),
                    {
                        offsetMs: i,
                        navigation: s,
                        resources: o,
                        droppedResources: c,
                        paints: u,
                        marks: _,
                        largestContentfulPaints: E,
                        longAnimationFrames: A,
                    })),
                    this.addStep(I.aY.FRAME_REPORT, I.xo.OK));
            }
            null != this.launchEndAt && this.finish({ type: I.Vj.SETTLED });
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
            { applicationId: r, surface: a, trigger: s, detailCollected: l, traceGrant: o } = this.options;
        n = null != this.readyAt ? I.nW.READY : M[e.type];
        let d = null;
        e.type === I.Vj.FAILED &&
            (d = (function (e) {
                let t;
                if (e instanceof f.A) {
                    let n = f.A.Reasons[e.reason] ?? e.reason;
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
        let c = this.relative(t),
            u = c;
        null != this.launchEndAt && (u = this.relative(this.launchEndAt));
        let _ = this.relative(this.loadAt),
            E = null;
        null != this.loadAt && (E = I.d1.HOST);
        let A = null;
        if (null != this.frameReport) {
            var p, m;
            let e,
                t,
                n =
                    ((p = this.frameReport),
                    null == (e = p.navigation?.loadEventEnd) || e <= 0 ? null : L(p.offsetMs + e));
            null != n && n >= 0 && n <= c && ((_ = n), (E = I.d1.SHIM));
            let i =
                null == (t = (m = this.frameReport).paints.find((e) => "first-contentful-paint" === e.name))
                    ? null
                    : L(m.offsetMs + t.startTime);
            null != i && i >= 0 && i <= c && (A = i);
        }
        return (
            (i =
                "not_sent" === this.frameReportRequest
                    ? I.Lz.NOT_REQUESTED
                    : null != this.frameReport
                      ? I.Lz.RECEIVED
                      : I.Lz.MISSING),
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
        null != e.end && (t = G(e.end - e.start));
        let n = [];
        for (let { kind: t, entry: i } of e.claims)
            null != i &&
                n.push(
                    (function (e, t, n) {
                        let i = (t.serverTiming ?? []).map((e) => {
                            let { name: t, duration: n, description: i } = e;
                            return { name: t, duration: n, description: i };
                        });
                        return {
                            kind: e,
                            path: (function (e) {
                                try {
                                    return new URL(e, location.href).pathname;
                                } catch {
                                    return "";
                                }
                            })(t.name),
                            startMs: b(t.startTime - n),
                            durationMs: b(t.duration),
                            phases: {
                                dns: D(t.domainLookupStart, t.domainLookupEnd),
                                connect: D(t.connectStart, t.connectEnd),
                                tls: D(t.secureConnectionStart, t.connectEnd),
                                request: D(t.requestStart, t.responseStart),
                                ttfb: D(t.startTime, t.responseStart),
                                download: D(t.responseStart, t.responseEnd),
                            },
                            transferSize: t.transferSize,
                            protocol: t.nextHopProtocol,
                            serverTiming: i,
                        };
                    })(t, i, this.startTime),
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
        "closed" !== this.currentPhase &&
            ((e.end = performance.now()), (e.status ??= t), P.has(e.status) && this.releaseStepClaims(e));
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
        return null == e ? null : G(e - this.startTime);
    }
}
function G(e) {
    return Math.round(10 * e) / 10;
}
var x = n(430593),
    k = n(400421);
let F = [],
    B = new Map(),
    V = new (class {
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
    H = new Set([I.cu.SIDEBAR_MOUSEDOWN, I.cu.NAVIGATION]);
function j(e, t, n, i) {
    let r = B.get(t);
    switch (r?.phase) {
        case void 0:
        case U.CLOSED:
            break;
        case U.STARTED:
            return r;
        case U.LAUNCHED:
            r.finish({ type: I.Vj.SUPERSEDED });
    }
    let a = new w({
        frameId: t,
        applicationId: n,
        surface: i,
        trigger: e,
        detailCollected: (0, k.K4)() || null != x.A.getGrant(),
        requestFrameReport: K,
        traceGrant: null != x.A.getGrant(),
        resources: (function (e) {
            let t = [],
                n = y((0, s.SR)(e));
            null != n && t.push({ kind: I.tP.PROXY_TICKET, key: n });
            let i = (0, s.ah)(e);
            if (null != i) {
                let e = y(i);
                null != e && t.push({ kind: I.tP.PREWARM, key: e });
            }
            let r = [],
                a = (0, c.pl)(e);
            if (null != a) {
                let e = y(a);
                null != e && r.push({ kind: I.tP.CSP, key: e });
            }
            return { [I.aY.PROXY_TICKET]: t, [I.aY.CSP]: r };
        })(n),
        resourceMatcher: V,
        onClose: $,
    });
    return (B.set(t, a), a);
}
function W(e) {
    return B.get(e) ?? null;
}
function Y(e) {
    let t = _.A.getFrameByIframeId(e);
    return null == t ? null : W(t.id);
}
function K(e, t) {
    r.h.dispatch({
        type: "FRAME_LAUNCH_REPORT_REQUEST",
        launchId: e.launchId,
        frameId: e.frameId,
        applicationId: e.applicationId,
        iframeId: t,
    });
}
function $(e, t) {
    (B.get(e.frameId) === e && B.delete(e.frameId),
        r.h.dispatch({ type: "FRAME_LAUNCH_TIMING_CLOSED", record: t }),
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
                for (F.push(i); F.length > 20;) {
                    let e = F.shift();
                    for (let t of e.measures) performance.clearMeasures(t);
                    for (let t of e.marks) performance.clearMarks(t);
                }
            })(t, e.startTime));
}
function z(e, t) {
    let n = B.get(e);
    return null != n && n.isLaunch(t) ? n : null;
}
function X(e) {
    let { frameId: t, applicationId: n, launchRequestId: i } = e,
        r = B.get(t);
    null == r ||
        r.phase !== U.STARTED ||
        (r.markLaunchStarted(i),
        r.hasStep(I.aY.APPLICATION) ||
            r.span(I.aY.APPLICATION, (e) => {
                var t, i;
                return d.A.isHydrated(n)
                    ? (e.setStatus(I.xo.CACHED), Promise.resolve())
                    : ((t = r),
                      (i = n),
                      new Promise((e) => {
                          d.A.addConditionalChangeListener(
                              () => t.phase !== U.CLOSED && (!d.A.isHydrated(i) || (e(), !1)),
                              !1,
                          );
                      }));
            }));
}
function q(e) {
    let { frameId: t, launchRequestId: n } = e;
    z(t, n)?.markDispatched();
}
function Q(e) {
    let { frameId: t, launchRequestId: n, error: i } = e;
    z(t, n)?.finish({ type: I.Vj.FAILED, error: i });
}
function J(e) {
    let { frameId: t } = e;
    B.get(t)?.finish({ type: I.Vj.STOPPED });
}
function Z() {
    for (let e of B.values()) e.drop();
    B.clear();
}
function ee(e) {
    let { channelId: t } = e,
        n = null;
    for (let e of (null != t && (n = (0, E.A)(t)), [...B.values()])) {
        let t = null != n && e.frameId === n.frameId,
            i = e.phase === U.STARTED;
        !t && i && H.has(e.trigger) && e.finish({ type: I.Vj.ABANDONED });
    }
    if (null == n || null != _.A.getFrame(n.frameId)) return;
    let i = (0, u.JK)().location.state;
    if ((0, l.rm)() || i?.appChannelClosed === !0 || (0, o.z)(n.frameId)) return;
    let { frameId: r, applicationId: a, surface: s } = n;
    j(I.cu.NAVIGATION, r, a, s);
}
class et extends a.A {
    actions = {
        FRAME_LAUNCH_START: X,
        FRAME_LAUNCH: q,
        FRAME_LAUNCH_FAIL: Q,
        FRAME_STOP: J,
        LOGOUT: Z,
        CHANNEL_SELECT: ee,
    };
}
let en = new et();
