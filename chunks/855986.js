let i;
n.d(t, {
    ru: () => a.r,
    AF: () => A,
    mk: () => I,
    V5: () => j,
    il: () => y,
    UT: () => q,
    Ay: () => Q,
    My: () => H.My,
    bG: () => H.bG,
    yK: () => H.yK,
    cf: () => H.cf,
});
var r,
    a = n(968441);
n(321073);
var s = n(284009),
    l = n.n(s),
    o = n(61090);
(n(423034), n.g.performance);
var d = n(611599),
    u = n(390225),
    c = n(39304),
    _ = n(294997);
let E = new Set([
        "APP_STATE_UPDATE",
        "CLEAR_CACHES",
        "CONNECTION_CLOSED",
        "CONNECTION_OPEN",
        "CONNECTION_RESUMED",
        "LOGIN_SUCCESS",
        "LOGIN",
        "LOGOUT",
        "MESSAGE_SEND_FAILED",
        "PUSH_NOTIFICATION_CLICK",
        "RESET_SOCKET",
        "SESSION_START",
        "UPLOAD_FAIL",
        "WRITE_CACHES",
    ]),
    f = new d.Vy("Flux");
var A = (((r = {})[(r.Early = 0)] = "Early"), (r[(r.Database = 1)] = "Database"), (r[(r.Default = 2)] = "Default"), r);
let h = [0, 1, 2];
class I {
    _interceptors = [];
    _subscriptions = {};
    _waitQueue = [];
    _processingWaitQueue = !1;
    _currentDispatchActionType = null;
    _actionHandlers = new p();
    _sentryUtils = void 0;
    actionLogger;
    functionCache = {};
    constructor(e, t) {
        ((this._sentryUtils = t),
            null != e ? (this.actionLogger = e) : (this.actionLogger = new _.T()),
            this.actionLogger.on("trace", (e, t, n) => {
                o.A.isTracing && n >= 10 && o.A.mark("\uD83E\uDDA5", t, n);
            }));
    }
    isDispatching() {
        return null != this._currentDispatchActionType;
    }
    dispatch(e) {
        return new Promise((t, n) => {
            (this._waitQueue.push(() => {
                try {
                    (null == this.functionCache[e.type] &&
                        ((this.functionCache[e.type] = (e) => this._dispatchWithDevtools(e)),
                        m(this.functionCache[e.type], "dispatch_" + e.type)),
                        this.functionCache[e.type](e),
                        t());
                } catch (e) {
                    n(e);
                }
            }),
                this.flushWaitQueue());
        });
    }
    dispatchForStoreTest(e, t) {
        for (let { name: n, actionHandler: i, storeDidChange: r } of (l()(
            !1,
            "dispatchForTest cannot be called in: production",
        ),
        this._actionHandlers.getOrderedActionHandlers(e)))
            n === t && !1 !== i(e) && r(e);
    }
    flushWaitQueue() {
        if (!this._processingWaitQueue)
            try {
                ((this._processingWaitQueue = !0), (u.A.isDispatching = !0));
                let e = 0;
                for (; this._waitQueue.length > 0;) {
                    if (++e > 100) {
                        let e = c.lK();
                        throw (
                            f.error("LastFewActions", e),
                            this._sentryUtils?.addBreadcrumb({
                                message: "Dispatcher: Dispatch loop detected",
                                data: { lastFewActions: e },
                            }),
                            Error("Dispatch loop detected, aborting")
                        );
                    }
                    for (; this._waitQueue.length > 0;) this._waitQueue.shift()();
                    u.A.emit();
                }
            } finally {
                ((this._processingWaitQueue = !1), (u.A.isDispatching = !1));
            }
    }
    _dispatchWithDevtools(e) {
        this._dispatchWithLogging(e);
    }
    _dispatchWithLogging(e) {
        (l()(
            null == this._currentDispatchActionType,
            `Dispatch.dispatch(...): Cannot dispatch in the middle of a dispatch. Action: ${e.type} Already dispatching: ${this._currentDispatchActionType}`,
        ),
            l()(null != e.type && "" !== e.type, "Dispatch.dispatch(...) called without an action type"),
            E.has(e.type) && f.log(`Dispatching ${e.type}`),
            e.type,
            c.WQ(e.type));
        let t = this.actionLogger.log(e, (t) => {
            try {
                ((this._currentDispatchActionType = e.type), this._dispatch(e, t));
            } finally {
                this._currentDispatchActionType = null;
            }
        });
        t.totalTime > 100 && f.verbose(`Slow dispatch on ${e.type}: ${t.totalTime}ms`);
        try {
            (e.type, e.type);
        } catch (e) {}
    }
    _dispatch(e, t) {
        for (let t of this._interceptors) if (t(e)) return !1;
        let n = this._actionHandlers.getOrderedActionHandlers(e);
        for (let i = 0, r = n.length; i < r; i++) {
            let { name: r, actionHandler: a, storeDidChange: s } = n[i];
            !1 !== t(r, () => a(e)) && s(e);
        }
        let i = this._subscriptions[e.type];
        null != i &&
            t("__subscriptions", () => {
                i.forEach((t) => t(e));
            });
    }
    addInterceptor(e) {
        this._interceptors.push(e);
    }
    wait(e) {
        (this._waitQueue.push(e), this.flushWaitQueue());
    }
    subscribe(e, t) {
        let n = this._subscriptions[e];
        (null == n && (this._subscriptions[e] = n = new Set()), n.add(t));
    }
    unsubscribe(e, t) {
        let n = this._subscriptions[e];
        null != n && (n.delete(t), 0 === n.size && delete this._subscriptions[e]);
    }
    register(e, t, n, i) {
        return this._actionHandlers.register(e, t, n, i ?? 2);
    }
    addDependencies(e, t) {
        this._actionHandlers.addDependencies(e, t);
    }
}
class p {
    _nodes = new Map();
    _orderedActionHandlers = {};
    _tokensByBand = new Map(h.map((e) => [e, []]));
    _tokensByActionType = {};
    _callbackTokenPositions = null;
    _lastID = 1;
    getOrderedActionHandlers(e) {
        return this._orderedActionHandlers[e.type] ?? this._computeOrderedActionHandlers(e.type);
    }
    register(e, t, n, i) {
        l()(h.includes(i), "band must be a DispatchBand, got %s.", i);
        let r = `ID_${this._lastID++}`,
            a = {};
        for (let n in t) {
            (this._tokensByActionType[n] ??= []).push(r);
            let i = t[n],
                s = (e) => i(e);
            (m(s, `${e}_${n}`), (a[n] = s));
        }
        return (
            this._nodes.set(r, { name: e, band: i, actionHandler: a, storeDidChange: n, dependencies: [] }),
            this._tokensByBand.get(i).push(r),
            this._invalidateCaches(),
            r
        );
    }
    addDependencies(e, t) {
        let n = this._nodes.get(e);
        if (null == n) throw Error(`cannot add dependencies to ${e} because ${e} is not registered.`);
        for (let i of t) {
            if (i === e)
                throw Error(
                    `cannot add dependency ${n.name} \u{2192} ${n.name} because a store cannot wait for itself.`,
                );
            let t = this._nodes.get(i);
            if (null == t) throw Error(`cannot add dependency ${n.name} \u{2192} ${i} because ${i} is not registered.`);
            if (t.band > n.band)
                throw Error(
                    `cannot add dependency ${n.name} \u{2192} ${t.name} because ${t.name} (band ${t.band}) will never execute before ${n.name} (band ${n.band}).`,
                );
        }
        (n.dependencies.push(...t), this._invalidateCaches());
    }
    _invalidateCaches() {
        ((this._callbackTokenPositions = null), (this._orderedActionHandlers = {}));
    }
    _computeOrderedActionHandlers(e) {
        let t = (this._tokensByActionType[e] ?? []).slice();
        if (t.length > 1) {
            let e = this._callbackTokenPositions ?? this._computeCallbackTokenPositions();
            t.sort((t, n) => e.get(t) - e.get(n));
        }
        let n = [];
        for (let i = 0, r = t.length; i < r; i++) {
            let { name: r, actionHandler: a, storeDidChange: s } = this._nodes.get(t[i]),
                l = a[e];
            null != l && n.push({ name: r, actionHandler: l, storeDidChange: s });
        }
        return ((this._orderedActionHandlers[e] = n), n);
    }
    _computeCallbackTokenPositions() {
        let e = new Map(),
            t = new Set(),
            n = (i) => {
                if (!e.has(i)) {
                    if (t.has(i)) {
                        let e = [...t, i].map((e) => `${this._nodes.get(e).name}(${e})`);
                        throw Error(`Dependency Cycle Found: ${e.join(" -> ")}`);
                    }
                    (t.add(i), this._nodes.get(i).dependencies.forEach(n), t.delete(i), e.set(i, e.size));
                }
            };
        return (h.forEach((e) => this._tokensByBand.get(e).forEach(n)), (this._callbackTokenPositions = e), e);
    }
}
function m(e, t) {
    Object.defineProperty(e, "name", { value: t });
}
var g = n(500764),
    T = n.n(g),
    S = n(506774);
n(142703);
class N {
    listeners = new Set();
    conditionalListeners = new Set();
    add = (e) => {
        this.listeners.add(e);
    };
    remove = (e) => {
        (this.listeners.delete(e), this.conditionalListeners.delete(e));
    };
    addConditional = (() => {
        var e = this;
        return function (t) {
            let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            if (n && !1 === t()) return;
            let i = () => {
                !1 === t() && e.remove(i);
            };
            (e.add(i), e.conditionalListeners.add(i));
        };
    })();
    removeAllConditional = () => {
        (this.conditionalListeners.forEach((e) => this.listeners.delete(e)), this.conditionalListeners.clear());
    };
    has(e) {
        return this.listeners.has(e);
    }
    hasAny() {
        return this.listeners.size > 0;
    }
    invokeAll() {
        this.listeners.forEach((e) => e());
    }
}
let C = [],
    O = !1,
    R = new Promise((e) => {
        i = () => {
            (e(), (i = null));
        };
    });
class y {
    _changeCallbacks = new N();
    _reactChangeCallbacks = new N();
    _syncWiths = [];
    _dispatchToken;
    _dispatcher;
    _mustEmitChanges;
    _isInitialized = !1;
    static displayName;
    static initialize() {
        ((O = !0), C.forEach((e) => e.initializeIfNeeded()), null != i && i());
    }
    static initialized = R;
    static destroy() {
        ((C.length = 0), u.A.destroy());
    }
    static getAll() {
        return C;
    }
    static removeAllConditionalListeners() {
        C.forEach((e) => {
            e._changeCallbacks.removeAllConditional();
        });
    }
    constructor(e, t, n) {
        ((this._dispatcher = e),
            (this._dispatchToken = this._dispatcher.register(this.getName(), t ?? {}, this.doEmitChanges, n)),
            C.push(this),
            O && this.initializeIfNeeded());
    }
    doEmitChanges = (e) => {
        (this._changeCallbacks.hasAny() || this._reactChangeCallbacks.hasAny() || this._syncWiths.length > 0) &&
            (u.A.markChanged(this),
            u.A.getIsPaused() && null != this._mustEmitChanges && this._mustEmitChanges(e) && u.A.resume(!1));
    };
    getName() {
        return this.constructor.displayName ?? this.constructor.name;
    }
    initializeIfNeeded() {
        if (!this._isInitialized) {
            let e = Date.now();
            (this.initialize(), (this._isInitialized = !0));
            let t = Date.now() - e;
            t > 5 && o.A.mark("\uD83E\uDDA5", this.getName() + ".initialize()", t);
        }
    }
    initialize() {}
    syncWith(e, t, n) {
        if ((this.waitFor(...e), null != n)) {
            var i, r;
            let a,
                s = 0,
                l = () => {
                    s !== u.A.getChangeSentinel() && ((s = u.A.getChangeSentinel()), !1 !== t() && this.emitChange());
                };
            ((i = n ?? 0),
                (r = l),
                (a = null),
                (l =
                    0 === i
                        ? function () {
                              (clearImmediate(a), (a = setImmediate(r)));
                          }
                        : function () {
                              null == a &&
                                  (a = setTimeout(() => {
                                      try {
                                          r();
                                      } finally {
                                          a = null;
                                      }
                                  }, i));
                          }),
                e.forEach((e) => e.addChangeListener(l)));
        } else
            e.forEach((e) => {
                e._syncWiths.push({ func: t, store: this });
            });
    }
    waitFor() {
        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
        let i = t.map((e, t) =>
            (l()(null != e, `Store.waitFor(...) called with null Store at index ${t} for store ${this.getName()}`),
            null != e._dispatcher)
                ? (l()(e._dispatcher === this._dispatcher, "Stores belong to two separate dispatchers."),
                  e.getDispatchToken())
                : null,
        );
        this._dispatcher.addDependencies(
            this.getDispatchToken(),
            i.filter((e) => null != e),
        );
    }
    emitChange() {
        u.A.markChanged(this);
    }
    addChangeListener = this._changeCallbacks.add;
    removeChangeListener = this._changeCallbacks.remove;
    addConditionalChangeListener = this._changeCallbacks.addConditional;
    removeAllConditionalChangeListeners = this._changeCallbacks.removeAllConditional;
    addReactChangeListener = this._reactChangeCallbacks.add;
    removeReactChangeListener = this._reactChangeCallbacks.remove;
    getDispatchToken() {
        return this._dispatchToken;
    }
    mustEmitChanges() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        this._mustEmitChanges = e;
    }
}
function L(e, t) {
    return "function" == typeof requestIdleCallback ? requestIdleCallback(e, t) : setTimeout(e, 0);
}
let b = { _state: void 0, _version: void 0 },
    D = null,
    v = new d.Vy("PersistedStore"),
    P = !1;
class M extends y {
    static allPersistKeys = new Set();
    static userAgnosticPersistKeys = new Set();
    static _writePromises = new Map();
    static _writeResolvers = new Map();
    static _clearAllPromise;
    static disableWrites = !1;
    static persistKey;
    static disableWrite = !1;
    static throttleDelay = 0;
    getClass() {
        return this.constructor;
    }
    static migrations;
    _version = null == this.getClass().migrations ? 0 : this.getClass().migrations.length;
    static clearAll(e) {
        return (
            (D = e),
            null == M._clearAllPromise &&
                (M._clearAllPromise = new Promise((t) => {
                    L(
                        () => {
                            (M.clearPersistQueue(e),
                                M.allPersistKeys.forEach((t) => {
                                    M.shouldClear(e, t) && S.w.remove(t);
                                }),
                                y.getAll().forEach((t) => {
                                    t instanceof M &&
                                        M.shouldClear(e, t.getClass().persistKey) &&
                                        ((t._isInitialized = !1), t.initializeIfNeeded());
                                }),
                                (M._clearAllPromise = null),
                                t());
                        },
                        { timeout: 500 },
                    );
                })),
            M._clearAllPromise
        );
    }
    static shouldClear(e, t) {
        if (e.omit?.includes(t)) return !1;
        switch (e.type) {
            case "all":
                return !0;
            case "user-data-only":
                return !M.userAgnosticPersistKeys.has(t);
            default:
                return (e.type, !1);
        }
    }
    static clearPersistQueue(e) {
        (M._writeResolvers.forEach((t, n) => {
            let [i, r] = t;
            M.shouldClear(e, n) &&
                (M._writePromises.delete(n),
                M._writeResolvers.delete(n),
                "function" == typeof cancelIdleCallback ? cancelIdleCallback(r) : clearTimeout(r),
                i(!1));
        }),
            M._writePromises.clear(),
            M._writeResolvers.clear());
    }
    static getAllStates() {
        return Promise.all(Array.from(M._writePromises.values())).then(() => {
            let e = {};
            return (
                M.allPersistKeys.forEach((t) => {
                    e[t] = (S.w.get(t) ?? b)._state;
                }),
                e
            );
        });
    }
    static initializeAll(e) {
        y.getAll().forEach((t) => {
            if (t instanceof M) {
                let n = t.getClass().persistKey;
                e.hasOwnProperty(n) && t.initializeFromState(e[n]);
            }
        });
    }
    initializeFromState(e) {
        (this.initialize(e) && this.asyncPersist(),
            this._isInitialized
                ? this.emitChange()
                : (M.allPersistKeys.add(this.getClass().persistKey), (this._isInitialized = !0)));
    }
    static destroy() {
        ((D = null),
            y.destroy(),
            M.clearPersistQueue({ type: "all" }),
            M.allPersistKeys.clear(),
            M.userAgnosticPersistKeys.clear());
    }
    constructor(e, t, n) {
        if ((super(e, t, n), "string" != typeof this.getClass().persistKey))
            throw Error(
                `${this.getClass().name} initialized without a \`persistKey\`. Add one so we know where to save your stuff!`,
            );
        if ("function" != typeof this.initialize)
            throw Error(
                `${this.getClass().name} initialized without an \`initialize\` method. Add one that accepts the initial cached state.`,
            );
        if ("function" != typeof this.getState)
            throw Error(
                `${this.getClass().name} initialized without a \`getState\` method. Add one that returns the full state of the store for persistance to work.`,
            );
        this.addChangeListener(() => this.asyncPersist());
    }
    initializeIfNeeded() {
        if (!this._isInitialized) {
            let e = Date.now();
            M.allPersistKeys.add(this.getClass().persistKey);
            let { state: t, requiresPersist: n } = M.migrateAndReadStoreState(
                this.getClass().persistKey,
                this.getClass().migrations,
            );
            (this.initialize(t) && this.asyncPersist(), n && this.asyncPersist(), (this._isInitialized = !0));
            let i = Date.now() - e;
            i > 5 && o.A.mark("\uD83E\uDDA5", this.getName() + ".initialize()", i);
        }
    }
    static migrateAndReadStoreState(e, t) {
        if (null != D && M.shouldClear(D, e)) return (S.w.remove(e), { state: void 0, requiresPersist: !1 });
        let { _state: n, _version: i, ...r } = (null != M._clearAllPromise ? null : S.w.get(e)) ?? b,
            a = null == t ? 0 : t.length;
        if (0 !== a && i !== a && null != t) {
            let e = i ?? 0,
                s = n;
            for (null == i && (s = r); e < a;) ((s = (0, t[e])(s)), e++);
            return { state: s, requiresPersist: !0 };
        }
        return Object.values(r).length > 0 ? { state: r, requiresPersist: !0 } : { state: n, requiresPersist: !1 };
    }
    callback = (e) => {
        let { persistKey: t } = this.getClass();
        try {
            this.persist();
        } catch (n) {
            if (
                (M._writePromises.delete(t),
                M._writeResolvers.delete(t),
                e(!1),
                "object" == typeof n && null != n && "QuotaExceededError" === n.name)
            )
                return void (!P && ((P = !0), v.warn("Storage is full, so stores are not being saved.")));
            throw n;
        }
        (M._writePromises.delete(t), M._writeResolvers.delete(t), e());
    };
    throttledCallback = T()((e) => this.callback(e), this.getClass().throttleDelay, { leading: !1 });
    asyncPersist() {
        let { persistKey: e, disableWrite: t, throttleDelay: n } = this.getClass();
        if (M.disableWrites || t) return Promise.resolve(!1);
        let i = M._writePromises.get(e);
        return (
            null != i ||
                ((i = new Promise((t) => {
                    let i = n > 0 ? () => this.throttledCallback(t) : () => this.callback(t);
                    M._writeResolvers.set(e, [t, L(i, { timeout: 500 })]);
                })),
                M._writePromises.set(e, i)),
            i
        );
    }
    persist() {
        let { persistKey: e } = this.getClass(),
            t = this.getState(),
            n = this._version;
        S.w.set(e, { _state: t, _version: n });
    }
    clear() {
        let { persistKey: e } = this.getClass();
        S.w.remove(e);
    }
}
class U extends M {
    initializeFromState(e) {
        return (M.userAgnosticPersistKeys.add(this.getClass().persistKey), super.initializeFromState(e));
    }
    initializeIfNeeded() {
        return (M.userAgnosticPersistKeys.add(this.getClass().persistKey), super.initializeIfNeeded());
    }
    getState() {
        return this.getUserAgnosticState();
    }
}
var w = n(477900),
    G = n(582128),
    x = n(52133);
function k(e) {
    return e.displayName ?? e.name ?? "<Unknown>";
}
function F(e) {
    let t = null,
        n = null;
    function i(e) {
        return null != t && null != n && (0, x.A)(t, e)
            ? n
            : null != t && null != n && (0, x.A)(t, e)
              ? ((t = e), n)
              : null;
    }
    function r(r) {
        let a = i(r);
        return null != a ? a : (n = e((t = r)));
    }
    return (
        (r.getCachedResult = i),
        (r.clear = () => {
            ((t = null), (n = null));
        }),
        r
    );
}
var B = n(196765),
    V = n(158390),
    H = n(164636);
let j = Symbol("NO_DATA");
class W extends Error {
    name = "HTTPResponseError";
    status = 0;
    retryAfter;
    setStatus(e) {
        this.status = e;
    }
    setRetryAfter(e) {
        this.retryAfter = e;
    }
}
function Y(e) {
    if ("number" == typeof e && Number.isFinite(e) && !(e <= 0)) return e;
}
function K(e, t) {
    return Array.isArray(e) && Array.isArray(t) ? (0, x.v)(e, t) : Object.is(e, t);
}
function $(e) {
    return e instanceof W && (e.status >= 500 || 429 === e.status);
}
function z() {
    return new V.A();
}
let X = (0, B.v)(() => ({
    isLoading: !1,
    error: null,
    backoff: new V.A(),
    lastSuccessAt: null,
    failureLockedUntil: null,
}));
function q(e, t) {
    let {
            getQueryId: n,
            get: i,
            load: r,
            getIsLoading: a,
            getError: s,
            retryConfig: { maxRetries: l = 5, backoff: o = z, retryableErrors: d = $ } = {},
            staleAfter: u,
            failureStaleAfter: c,
        } = t,
        _ = new Map();
    function E(e) {
        if (null == e) return X;
        let t = _.get(e);
        return (
            null == t &&
                ((t = (0, B.v)(() => ({
                    isLoading: !1,
                    error: null,
                    backoff: o(),
                    lastSuccessAt: null,
                    failureLockedUntil: null,
                }))),
                _.set(e, t)),
            t
        );
    }
    async function f(e) {
        let { queryId: t, args: n, refetch: s = !1, useStoreState: o = E(t) } = e,
            _ = o.getState().backoff,
            A = a?.(...n) ?? o.getState().isLoading;
        if (null != t && !A) {
            if (!s) {
                let e = i(...n);
                if (
                    e === j ||
                    (null != e &&
                        !(function (e, t) {
                            if (null == t) return !1;
                            let { lastSuccessAt: n } = e.getState();
                            return null == n || Date.now() - n > 1e3 * t;
                        })(o, u))
                )
                    return;
                let { failureLockedUntil: t } = o.getState();
                if (null != t && Date.now() < t) return;
            }
            try {
                (o.setState({ isLoading: !0 }),
                    await r(...n),
                    _.succeed(),
                    o.setState({ error: null, isLoading: !1, lastSuccessAt: Date.now(), failureLockedUntil: null }));
            } catch (i) {
                let e = (function (e) {
                    if (e instanceof Error) return e;
                    if ("object" == typeof e && null != e && "status" in e && "number" == typeof e.status) {
                        let t = Y(e.retryAfter);
                        if ("body" in e && null != e.body && "object" == typeof e.body && "message" in e.body) {
                            let n = new W(String(e.body.message));
                            return (n.setStatus(e.status), n.setRetryAfter(t), n);
                        }
                        let n = new W(
                            Object.entries(e)
                                .map((e) => {
                                    let [t, n] = e;
                                    return `${t}: [${String(n)}]`;
                                })
                                .join(","),
                        );
                        return (n.setStatus(e.status), n.setRetryAfter(t), n);
                    }
                    return Error(String(e));
                })(i);
                if ((o.setState({ error: e, isLoading: !1 }), d(e) && l > _.fails)) {
                    let i;
                    (await _.failAsync(null == (i = Y(e.retryAfter)) ? 0 : 1e3 * i),
                        await f({ queryId: t, args: n, useStoreState: o, refetch: s }));
                } else null != c && o.setState({ failureLockedUntil: Date.now() + 1e3 * c });
            }
        }
    }
    function A() {
        for (var t = arguments.length, r = Array(t), l = 0; l < t; l++) r[l] = arguments[l];
        let o = (function (e) {
                let [t, n] = (0, G.useState)(e);
                return (e === t || (0, x.v)(e, t) || n(e), t);
            })(r),
            d = Array.isArray(e) ? e : [e],
            u = n(...o),
            c = E(u),
            _ = (0, H.bG)(d, () => a?.(...o), [o]),
            A = c((e) => null == a && e.isLoading),
            h = (0, H.bG)(d, () => s?.(...o), [o]),
            I = c((e) => (null == s ? e.error : null)),
            p = (0, H.bG)(d, () => i(...o), [o], K);
        return (
            (0, G.useEffect)(() => {
                f({ queryId: u, args: o, useStoreState: c });
            }, [u, o, c]),
            {
                data: p === j ? null : p,
                error: h ?? I,
                isLoading: _ ?? A,
                refetch: (0, G.useCallback)(() => {
                    f({ queryId: u, args: o, useStoreState: c, refetch: !0 });
                }, [u, o, c]),
            }
        );
    }
    return (
        (A.refetch = async function () {
            for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
            let r = n(...t),
                a = E(r);
            (a.getState().backoff.succeed(),
                a.setState({ failureLockedUntil: null }),
                await f({ queryId: r, args: t, useStoreState: a, refetch: !0 }));
        }),
        (A.fetchMany = async function () {
            for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
            await Promise.all(
                t.map((e) => {
                    let t = n(...e);
                    return f({ queryId: t, args: e, useStoreState: E(t) });
                }),
            );
        }),
        (A.refetchMany = async function () {
            for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
            await Promise.all(
                t.map((e) => {
                    let t = n(...e),
                        i = E(t);
                    return (
                        i.getState().backoff.succeed(),
                        i.setState({ failureLockedUntil: null }),
                        f({ queryId: t, args: e, useStoreState: i, refetch: !0 })
                    );
                }),
            );
        }),
        A
    );
}
let Q = {
    Emitter: u.A,
    Store: y,
    PersistedStore: M,
    DeviceSettingsStore: class extends U {},
    OfflineCacheStore: class extends U {},
    connectStores: function (e, t, n) {
        return null != n && n.forwardRef
            ? (function (e, t) {
                  return (n) => {
                      let i = `FluxContainer(${k(n)})`;
                      class r extends G.Component {
                          static displayName = i;
                          memoizedGetStateFromStores = F(t);
                          listener = new a.r(e, () => {
                              let e = this.memoizedGetStateFromStores.getCachedResult(this.props.childProps);
                              (null != e &&
                                  (this.memoizedGetStateFromStores.clear(),
                                  (0, x.A)(this.memoizedGetStateFromStores(this.props.childProps), e))) ||
                                  this.forceUpdate();
                          });
                          componentDidMount() {
                              this.listener.attach(i);
                          }
                          componentWillUnmount() {
                              (this.listener.detach(), this.memoizedGetStateFromStores.clear());
                          }
                          render() {
                              let { forwardedConnectStoresRef: e, childProps: t } = this.props,
                                  i = this.memoizedGetStateFromStores(t);
                              return (0, w.jsx)(n, { ref: e, ...t, ...i });
                          }
                      }
                      function s(e) {
                          let { ref: t, ...n } = e;
                          return (0, w.jsx)(r, { childProps: n, forwardedConnectStoresRef: t });
                      }
                      return ((s.displayName = `ForwardRef(${i})`), s);
                  };
              })(e, t)
            : (function (e, t) {
                  return (n) => {
                      let i = `FluxContainer(${k(n)})`;
                      class r extends G.Component {
                          static displayName = i;
                          memoizedGetStateFromStores = F(t);
                          listener = new a.r(e, () => {
                              let e = this.memoizedGetStateFromStores.getCachedResult(this.props);
                              (null != e &&
                                  (this.memoizedGetStateFromStores.clear(),
                                  (0, x.A)(this.memoizedGetStateFromStores(this.props), e))) ||
                                  this.forceUpdate();
                          });
                          componentDidMount() {
                              this.listener.attach(i);
                          }
                          componentWillUnmount() {
                              (this.listener.detach(), this.memoizedGetStateFromStores.clear());
                          }
                          render() {
                              let e = this.memoizedGetStateFromStores(this.props);
                              return (0, w.jsx)(n, { ...this.props, ...e });
                          }
                      }
                      return r;
                  };
              })(e, t);
    },
    initialize: function () {
        y.initialize();
    },
    get initialized() {
        return y.initialized;
    },
};
