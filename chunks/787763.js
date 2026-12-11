let i;
(n.d(t, { Ay: () => eJ, Es: () => eM, hw: () => eF, Xr: () => eB, Zh: () => ey, xU: () => ej }), n(321073), n(667532));
var r = n(435558),
    a = n.n(r),
    s = n(536637),
    l = n.n(s),
    o = n(989441),
    d = n(167789),
    c = n(855986),
    u = n(506774),
    _ = n(73153),
    E = n(56562),
    A = n(306044),
    f = n(626584),
    h = n(343446),
    I = n(148883),
    p = n(311043),
    m = n(830012),
    g = n(211753),
    T = n(206885),
    S = n(41984),
    N = n(918825),
    C = n(439372),
    O = n(253400);
class R extends C.A {
    ownedLocks = new Set();
    acquireLock = (e) => {
        if (this.ownedLocks.has(e)) return !0;
        let t = `discord-overlay-global-owner-lock-${e}`;
        return !1 !== O.Ay.AcquireGlobalLock(t) && (this.ownedLocks.add(e), !0);
    };
}
let y = new R();
var L = n(977556),
    b = n(760751),
    D = n(189081),
    v = n(287809),
    P = n(659096),
    M = n(129230),
    U = n(927813),
    w = n(292702),
    G = n(403362),
    x = n(723702),
    k = n(9302),
    F = n(953384);
let B = [
    {
        executables: [
            { os: "win32", name: "obs/obs.exe" },
            { os: "win32", name: "obs32.exe" },
            { os: "win32", name: "obs64.exe" },
            { os: "darwin", name: "OBS.app" },
            { os: "linux", name: "obs" },
        ],
        name: "OBS",
        streamerTool: !0,
    },
    {
        executables: [
            { os: "win32", name: "XSplit.Gamecaster.exe" },
            { os: "win32", name: "XSplit.Core.exe" },
            { os: "win32", name: "Gamecaster.exe" },
        ],
        name: "XSplit",
        streamerTool: !0,
    },
    { executables: [{ os: "win32", name: "bebo.exe" }], name: "Bebo", streamerTool: !0 },
    {
        executables: [
            { os: "win32", name: "Streamlabs OBS.exe" },
            { os: "win32", name: "Streamlabs Desktop.exe" },
            { os: "darwin", name: "Streamlabs Desktop.app" },
        ],
        name: "Streamlabs Desktop",
        streamerTool: !0,
    },
    {
        executables: [
            { os: "win32", name: "TwitchStudio.exe" },
            { os: "darwin", name: "Twitch Studio.app" },
        ],
        name: "Twitch Studio",
        streamerTool: !0,
    },
    {
        executables: [
            { os: "win32", name: "Spotify.exe" },
            { os: "darwin", name: "Spotify.app" },
            { os: "linux", name: "spotify" },
        ],
        name: "Spotify",
    },
];
var V = n(636464),
    H = n(863160),
    j = n(652215);
let W = new f.A("RunningGameStore"),
    Y = "RunningGameStore",
    K = !__OVERLAY__ && ((0, x.xl)() || T.O),
    $ = [],
    z = [],
    X = !0,
    q = { "input-service": { state: "unknown" }, "tool-service": { state: "unknown" } },
    Q = new Set(),
    Z = [],
    J = [],
    ee = [],
    et = null,
    en = [],
    ei = null,
    er = null,
    ea = new H.Ig(),
    es = new Map(),
    el = null,
    eo = [],
    ed = {},
    ec = {},
    eu = { gamesSeen: [], gameOverrides: {}, enableOverlay: {}, enableOverlayV3: {}, enableDetection: {} },
    e_ = function () {},
    eE = null,
    eA = null,
    ef = 0,
    eh = null,
    eI = null,
    ep = {},
    em = {},
    eg = new Set(),
    eT = new Set(),
    eS = null,
    eN = null,
    eC = null,
    eO = (0, V.jZ)(B);
function eR(e, t, n) {
    let i = e[t];
    void 0 !== i && (delete e[t], (e[n] = i));
}
function ey(e) {
    return e;
}
function eL(e, t) {
    null != t.lastLaunched ? (e.lastLaunched = t.lastLaunched) : null != t.start && (e.lastLaunched = t.start);
}
function eb(e) {
    let t = (0, V.V_)(e, eO);
    return t?.streamerTool === !0;
}
function eD() {
    let e = er;
    null != (er = ee.find(eV) ?? null) && (er.start = null != e && e.pid === er.pid ? e.start : Date.now());
}
function ev() {
    let { games: e, changed: t } = ea.resolve(ee);
    return (e !== ee && ((ee = e), eP()), t);
}
function eP() {
    if ((ee = ea.resolve(ee).games).length > 0) {
        let e = ei;
        ((ei = ee[0]), null != e && ei.pid === e.pid ? (ei.start = e.start) : (ei.start = Date.now()));
    } else ei = null;
    eD();
    let e = [];
    for (let t of ee) t.pid in ep || ((ep[t.pid] = t), e.push(t));
    let t = [];
    for (let e of Object.values(ep)) ee.some((t) => t.pid === e.pid) || (t.push(e), delete ep[e.pid], es.delete(e.pid));
    (W.info("Running Games Changed", { runningGames: ee, added: e, removed: t, previousGames: ep }),
        _.h.dispatch({ type: "RUNNING_GAMES_CHANGE", games: ee, added: e, removed: t }));
}
function eM(e) {
    if ((0, L.n1)(e)) return `${e.exePath}:${e.id}`;
    let t = null != e.name ? e.name : "";
    return `${e.exePath}:${t}`;
}
let eU = new Set(["1314395942253756416"]);
function ew(e) {
    return null != e && eU.has(e);
}
function eG(e) {
    var t;
    let n,
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : p.A;
    if (null == e) return;
    let r = i.getGame(e);
    return null != r
        ? ((t = (0, k.T6)()),
          (n = ew(r.id)),
          {
              compatibilityHook: r.overlayCompatibilityHook ?? E.gH.compatibilityHook,
              warn: r.overlayWarn ?? E.gH.warn,
              enabled: r.overlay ?? E.gH.enabled,
              enabledOOP: (t && !n) || E.gH.enabledOOP,
              allowHook: r.hook ?? E.gH.allowHook,
              supportsOutOfProcessOverlay: r.supportsOutOfProcessOverlay ?? E.gH.supportsOutOfProcessOverlay,
          })
        : void 0;
}
let ex = new Set();
function ek() {
    let e = new Set(ee.map((e) => (0, H.Un)(e).id).filter((e) => null != e && null != p.A.getGame(e))),
        t = e.size !== ex.size || [...e].some((e) => !ex.has(e));
    return ((ex = e), t);
}
function eF(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        [i, r, a] = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [b.A, D.A, p.A],
        s = (0, H.Un)(e);
    if (s.isLauncher)
        return {
            source: S.yp.LAUNCHER,
            enabledOOP: !1,
            enabledLegacy: !1,
            overlayMethod: S.Ue.Disabled,
            reason: "Game is launcher",
        };
    if ("pid" in s && !y.acquireLock(s.pid))
        return {
            source: S.yp.GLOBAL_OVERLAY_LOCK_FAILED,
            enabledOOP: !1,
            enabledLegacy: !1,
            overlayMethod: S.Ue.Disabled,
            reason: "Another Discord instance running overlay for this pid",
        };
    let l = i.findGame(s);
    if (null != l) {
        let e = r.getActiveLibraryApplication(l.id);
        if (null != e)
            return {
                source: S.yp.LIBRARY_APPLICATION,
                enabledOOP: e.isOverlayV3Enabled(),
                enabledLegacy: e.isLegacyOverlayEnabled(),
                overlayMethod: S.Ue.Disabled,
                reason: "Some library application thing?",
            };
    }
    let o = (0, k.T6)() && !n,
        d = ew("id" in (t = l ?? s) ? (t.id ?? null) : (b.A.findGame(t)?.id ?? null)),
        c = g.x.legacyEnabled,
        u = o && !d,
        _ = eu.enableOverlay[eM(s)],
        E = eu.enableOverlayV3[eM(s)];
    if (null != _ || null != E) {
        let e = null != E ? E : u,
            t = e ? S.Ue.OutOfProcess : S.Ue.Hook;
        return {
            source: e && !d ? S.yp.OOP_DEFAULT : S.yp.USER_OVERRIDE,
            enabledOOP: e,
            enabledLegacy: null != _ ? _ : c,
            overlayMethod: u ? t : S.Ue.Hook,
            reason: "Enabled from persistent",
        };
    }
    let A = eG(s.id, a);
    if (null != A) {
        let e = A.enabledOOP,
            t = A.enabled,
            n = e ? S.Ue.OutOfProcess : S.Ue.Hook;
        return {
            source: e && !d ? S.yp.OOP_DEFAULT_DATABASE : S.yp.DATABASE,
            enabledOOP: e,
            enabledLegacy: t,
            overlayMethod: u ? n : S.Ue.Hook,
            reason: "Enabled from game record",
        };
    }
    return {
        source: S.yp.DEFAULT,
        enabledOOP: u,
        enabledLegacy: !1,
        overlayMethod: u ? S.Ue.OutOfProcess : S.Ue.Disabled,
        reason: "Default enablement",
    };
}
function eB(e) {
    let t = eu.enableDetection[eM(e)] ?? (null != e.processGame ? eu.enableDetection[eM((0, H.Un)(e))] : void 0);
    return null == t || t;
}
function eV(e) {
    return !e.hidden && eB(e);
}
function eH() {
    u.w.set(Y, eu);
}
function ej(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : p.A,
        a = {
            ...e,
            played:
                null != e.lastFocused && 0 !== e.lastFocused
                    ? l()(new Date(e.lastFocused * U.A.Millis.SECOND)).fromNow()
                    : " ",
            overlay: (function (e) {
                let t = (0, H.Un)(e),
                    n = eu.enableOverlay[eM(t)],
                    i = eu.enableOverlayV3[eM(t)];
                if (null != n || null != i) return n ?? i;
                let r = eF(t);
                return r.enabledLegacy || r.enabledOOP;
            })(e),
            verified: n.isGameInDatabase(e),
            detectable: eB(e),
        },
        s = eG(e.id, r);
    return (null != s && (a.overlayWarn = s.warn), a);
}
function eW() {
    let e = !1;
    return (
        (Z = a()
            .values(D.A.libraryApplications)
            .reduce((t, n) => {
                let i = b.A.getDetectableGame(n.id);
                if (null == i) return t;
                for (let r of P.A.getLaunchOptions(n.id, n.branchId)) {
                    let a = `${n.id}:${n.branchId}`;
                    Q.has(a) || ((e = !0), Q.add(a));
                    let { fullExecutablePath: s } = r,
                        l = s.replace(/\\/g, "/").toLowerCase();
                    ((ed[l] = i.id),
                        t.push({ id: i.id, name: i.name, exePath: l, cmdLine: "", lastFocused: 0, add: !0 }));
                }
                return t;
            }, [])),
        e && eY(),
        e
    );
}
function eY() {
    if (!__OVERLAY__ && x.isPlatformEmbedded) {
        let e = [...Z, ...a().values(eu.gameOverrides)];
        O.Ay.setGameCandidateOverrides(e);
    }
}
function eK(e, t) {
    let n = eu.gameOverrides[e];
    null != n && ((eu.gameOverrides[t] = n), delete eu.gameOverrides[e]);
    let i = eu.enableOverlay[e];
    null != i && ((eu.enableOverlay[t] = i), delete eu.enableOverlay[e]);
    let r = eu.enableOverlayV3[e];
    null != r && ((eu.enableOverlayV3[t] = r), delete eu.enableOverlayV3[e]);
    let a = eu.enableDetection[e];
    null != a && ((eu.enableDetection[t] = a), delete eu.enableDetection[e]);
}
function e$(e) {
    null != e &&
        0 !== e.length &&
        (e.forEach((e) => {
            if (
                (!(function (e) {
                    if (null == e.processGame || !("pid" in e) || "number" != typeof e.pid) return;
                    let t = es.get(e.pid);
                    null != t &&
                        (es.delete(e.pid),
                        (eu.gamesSeen = eu.gamesSeen.filter((e) => null != e.processGame || eM(e) !== t)));
                })(e),
                !(function (e) {
                    if (
                        e.distributor !== o.D.STEAM ||
                        eu.gamesSeen.some((t) => t.name === e.name || (null != t.id && t.id === e.id))
                    )
                        return;
                    let t = eu.gamesSeen.find(
                        (t) =>
                            null == t.id && null == t.distributor && null == t.processGame && t.exePath === e.exePath,
                    );
                    null != t && (eK(eM(t), eM(e)), (t.name = e.name), (t.id = e.id));
                })(e),
                eu.gamesSeen.some((t) => {
                    if (t.name === e.name || (null != t.id && t.id === e.id)) {
                        if (e.lastFocused) {
                            t.lastFocused = e.lastFocused;
                            let n = null == e.processGame ? eu.gameOverrides[eM(e)] : null;
                            null != n && (n.lastFocused = e.lastFocused);
                        }
                        return (
                            t.processGame !== e.processGame && (t.processGame = e.processGame),
                            t.distributor !== e.distributor && (t.distributor = e.distributor),
                            t.gameName !== e.gameName && (t.gameName = e.gameName),
                            t.id === e.id && eM(t) !== eM(e) && (eK(eM(t), eM(e)), (t.exePath = e.exePath)),
                            eL(t, e),
                            !0
                        );
                    }
                    return !1;
                }))
            );
            else {
                let t;
                if (e.hidden) return;
                (eu.gamesSeen.unshift(
                    ((t = { exePath: e.exePath, cmdLine: e.cmdLine, lastFocused: e.lastFocused }),
                    null != e.id && (t.id = e.id),
                    null != e.nativeProcessObserverId && (t.nativeProcessObserverId = e.nativeProcessObserverId),
                    null != e.name && (t.name = e.name),
                    e.add && (t.add = !0),
                    e.block && (t.block = !0),
                    null != e.distributor && (t.distributor = e.distributor),
                    null != e.gameName && (t.gameName = e.gameName),
                    null != e.processGame && (t.processGame = e.processGame),
                    eL(t, e),
                    t),
                ),
                    "number" == typeof e.pid && null == e.processGame && es.set(e.pid, eM(e)));
            }
        }),
        eu.gamesSeen.sort((e, t) => t.lastFocused - e.lastFocused),
        eH(),
        w.A.setRecentGames(ez().map((e) => ej(e, eZ, b.A, D.A))));
}
function ez() {
    let e = a().values(eu.gameOverrides);
    return eu.gamesSeen.filter((e) => void 0 === eu.gameOverrides[eM(e)]).concat(e);
}
if (K) {
    let e,
        t,
        n = function () {
            let e;
            i = {};
            let { observableGames: t, executablesWithLaunchers: n } = (0, V.DV)({
                games: b.A.games,
                nonGames: F.A.nonGames,
                observedApplications: B,
                observedApplicationIndex: eO,
            });
            (null != (e = !!((0, x.cX)() || (0, x.j9)()) || null) &&
                e !== eE &&
                ((eE = e), O.Ay.setProcessObserverSteamSkuDetection(e)),
                O.Ay.setObservedGamesCallback(
                    t,
                    (e) => {
                        let t = e.length,
                            r = (0, V.u1)(e, {
                                executablesWithLaunchers: n,
                                observedApplicationIndex: eO,
                                isNonGame: (e) => null != F.A.getById(e),
                                shouldBlock: (e) => b.A.shouldBlock(e),
                                getBlockReason: (e) => b.A.getBlockReason(e),
                                resolveWindowHandle: eX,
                            }),
                            a = r.observedApps,
                            s = r.launchers,
                            l = r.nonGames;
                        ((eC = { timestamp: Date.now(), totalFromNative: t, entries: r.debugEntries }), (e = r.games));
                        let o = a.filter(eb).length;
                        for (let t of (o !== ef &&
                            ((ef = o), _.h.dispatch({ type: "RUNNING_STREAMER_TOOLS_CHANGE", count: ef })),
                        (ee = null != et ? [et, ...e] : e))) {
                            let e = eu.gameOverrides[eM(t)];
                            e?.add === !0 && t.hidden && ((ec[eM(t)] = !0), (t.hidden = !1));
                        }
                        ((en = l), (eo = a), (i = s), eP(), (el = en.length > 0 ? en[0] : null));
                        let d = [];
                        for (let e of en) e.pid in em || ((em[e.pid] = e), d.push(e));
                        let c = [];
                        for (let e of Object.values(em))
                            en.some((t) => t.pid === e.pid) || (c.push(e), delete em[e.pid]);
                        (W.info("Running Non-Games Changed", {
                            runningNonGames: en,
                            added: d,
                            removed: c,
                            previousNonGames: em,
                        }),
                            _.h.dispatch({ type: "RUNNING_NON_GAMES_CHANGE", nonGames: en, added: d, removed: c }));
                    },
                    v.default.getCurrentUser()?.id,
                ),
                eY(),
                O.Ay.setGameDetectionErrorCallback((e, t, n, i, r) => {}));
        };
    e_ = function () {
        return (
            !!b.A.hasAttemptedFetch &&
            !!F.A.hasAttemptedFetch &&
            (e !== b.A.games || t !== F.A.nonGames) &&
            (null != eA && eA(),
            (eA = (0, d.O)(
                () => {
                    ((eA = null), n(), (e = b.A.games), (t = F.A.nonGames), eZ.emitChange());
                },
                { timeout: 2e3 },
            )),
            !1)
        );
    };
}
function eX(e, t) {
    if (void 0 === t) {
        let t = O.Ay.getDiscordUtils();
        if (null != t && null != t.getWindowHandleFromPid) {
            let n = t.getWindowHandleFromPid(e);
            return null != n && "0" !== n ? n : null;
        }
        return null;
    }
    return "0" === t ? null : t;
}
function eq() {
    h.A.hasLoadedExperiments && $.length > 0 && (e$($), ($ = []));
}
class eQ extends c.Ay.Store {
    static displayName = "RunningGameStore";
    initialize() {
        let e = u.w.get(Y) ?? {
            gamesSeen: [],
            gameOverrides: {},
            enableOverlay: {},
            enableOverlayV3: {},
            enableDetection: {},
        };
        eu.gameOverrides = {};
        let t = !1;
        if (
            (a()
                .values(e.gameOverrides ?? {})
                .forEach((e) => {
                    let t = eM(e);
                    (0, L.n1)(e) || (eu.gameOverrides[t] = e);
                }),
            (eu.enableOverlay = e.enableOverlay ?? {}),
            (eu.enableOverlayV3 = e.enableOverlayV3 ?? {}),
            (eu.enableDetection = e.enableDetection ?? {}),
            eY(),
            Array.isArray(e.gamesSeen))
        )
            for (let n of e.gamesSeen)
                "number" == typeof n.id && ((n.nativeProcessObserverId = n.id), delete n.id, (t = !0));
        (this.waitFor(b.A, F.A, P.A, h.A, I.A, p.A, D.A, v.default),
            ($ = e.gamesSeen.filter((e) => !(0, L.n1)(e))),
            this.syncWith([I.A], eq),
            this.syncWith([D.A, b.A, P.A], a().throttle(eW, 1e3)),
            this.syncWith([p.A], ek),
            t && eH());
    }
    getVisibleGame() {
        return er;
    }
    getCurrentGameForAnalytics() {
        return ei;
    }
    getCurrentNonGameForAnalytics() {
        return el;
    }
    getVisibleRunningGames() {
        return ee.filter(eV);
    }
    getRunningGames() {
        return ee;
    }
    getDebugRunningGame() {
        return et;
    }
    getDetectionDebug() {
        return eC;
    }
    getRunningNonGames() {
        return en;
    }
    getRunningDiscordApplicationIds() {
        let e = [];
        for (let t of ee) null != ed[t.exePath] && e.push(ed[t.exePath]);
        return e;
    }
    getRunningVerifiedApplicationIds() {
        return this.getRunningGames()
            .map((e) => b.A.findGame(e))
            .filter(G.Vq)
            .map((e) => e.id);
    }
    getGameForPID(e) {
        return ee.find((t) => t.pid === e) ?? null;
    }
    getSdkResolutionForPID(e) {
        return ea.getResolution(e);
    }
    getGameForName(e) {
        return ee.find((t) => t.name?.toLowerCase() === e.toLowerCase()) ?? null;
    }
    getGameOrTransformedSubgameForPID(e) {
        let t = this.getGameForPID(e);
        return null != t ? (0, H.Un)(t) : null;
    }
    getLauncherForPID(e) {
        let t = this.getGameForPID(e);
        if (null != t) {
            let { id: e } = (0, H.Un)(t);
            return null != e ? i[e] : null;
        }
        return null;
    }
    getOverlayOptionsForPID(e) {
        let t = this.getGameForPID(e),
            n = null != t ? (0, H.Un)(t) : null;
        if (null == n || n.isLauncher || null == n.id) return null;
        let i = eG(n.id);
        return null != i ? { ...i } : null;
    }
    shouldElevateProcessForPID(e) {
        return null != eh && eh === e;
    }
    shouldContinueWithoutElevatedProcessForPID(e) {
        return null != eI && eI === e;
    }
    canCollectExecutableFingerprintsForRunningGames() {
        return K;
    }
    getCandidateGames() {
        return J.filter((e) => e.hidden || null == e.id).filter((e) => void 0 === eu.gameOverrides[eM(e)]);
    }
    isGamesSeenLoaded() {
        return 0 === $.length;
    }
    isGameSeen(e) {
        return ez().some((t) => t.id === e);
    }
    getGamesSeen(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = ez();
        if (e) {
            let e = this.getVisibleGame();
            if (null != e) {
                let t = eM(e);
                n = n.filter((e) => eM(e) !== t);
            }
        }
        return (t && n.sort((e, t) => t.lastFocused - e.lastFocused), n);
    }
    getSeenGameByName(e) {
        return eu.gamesSeen.find((t) => null != t.name && t.name.toLowerCase() === e.toLowerCase());
    }
    isObservedAppRunning(e) {
        return eo.some((t) => t.name === e);
    }
    getOverrides() {
        return Object.values(eu.gameOverrides);
    }
    getOverrideForGame(e) {
        return null == e.processGame ? eu.gameOverrides[eM(e)] : void 0;
    }
    getOverlayEnabledForGame(e) {
        let t = (0, H.Un)(e);
        if (t.isLauncher || t.elevated || t.sandboxed)
            return (W.verbose("getOverlayEnabledForGame: Overlay not supported.", t), !1);
        let n = eF(t);
        return n.enabledLegacy || n.enabledOOP;
    }
    getGameOverlayStatus(e) {
        let t = (0, H.Un)(e);
        if (t.isLauncher || t.elevated || t.sandboxed)
            return (W.verbose("getGameOverlayStatus: Overlay not supported.", t), null);
        let n = eF(t);
        return n.enabledLegacy || n.enabledOOP ? n : null;
    }
    getObservedAppNameForWindow(e) {
        return eo.find((t) => (0, m.A)(e, t.windowHandle))?.name ?? null;
    }
    get canShowAdminWarning() {
        return X && !this.isSystemServiceInitialized("input-service");
    }
    isDetectionEnabled(e) {
        return eB(e);
    }
    addExecutableTrackedByAnalytics(e) {
        eT.add((0, A.v)(e) ?? e);
    }
    getSystemServiceStatus(e) {
        return q[e] ?? { state: "unknown" };
    }
    isSystemServiceInitialized(e) {
        return q[e]?.state === "running";
    }
}
let eZ = new eQ(_.h, {
        RUNNING_GAMES_CHANGE: function (e) {
            e$(ee);
        },
        RUNNING_NON_GAMES_CHANGE: function () {},
        CANDIDATE_GAMES_CHANGE: function (e) {
            J = e.games;
        },
        PERMISSION_CLEAR_PTT_ADMIN_WARNING: function () {
            X = !1;
        },
        PERMISSION_REQUEST_ELEVATED_PROCESS: function (e) {
            let { pid: t } = e;
            ((eh = t), (eI = null));
        },
        PERMISSION_CLEAR_ELEVATED_PROCESS: function () {
            eh = null;
        },
        PERMISSION_CONTINUE_NONELEVATED_PROCESS: function (e) {
            let { pid: t } = e;
            ((eI = t), (eh = null));
        },
        RUNNING_GAME_ADD_OVERRIDE: function (e) {
            let t,
                n = e.pid,
                i = ee.find((e) => e.pid === n);
            if (i?.processGame != null) return !1;
            if (null == i) {
                let e = J.find((e) => e.pid === n);
                if (null == e) return;
                (((i = { ...e }).hidden = !1), ee.push(i), (ec[(t = eM(i))] = !0));
            } else ((t = eM(i)), i.hidden && (ec[t] = !0), (i.hidden = !1));
            ((null == i.lastFocused || 0 === i.lastFocused) && (i.lastFocused = Math.floor(Date.now() / 1e3)),
                (eu.gameOverrides[t] = { ...i, add: !0 }),
                e$(ee),
                eY(),
                eH(),
                eP());
        },
        RUNNING_GAME_TOGGLE_OVERLAY: function (e) {
            let { game: t, newLegacyOverlayEnabledValue: n, newOverlayV3EnabledValue: i } = e,
                r = (0, H.Un)(t),
                a = n !== eu.enableOverlay[eM(r)],
                s = i !== eu.enableOverlayV3[eM(r)];
            (a && (eu.enableOverlay[eM(r)] = n),
                s && null != i && (eu.enableOverlayV3[eM(r)] = i),
                eH(),
                !__OVERLAY__ &&
                    null != (null != r.id ? b.A.getDetectableGame(r.id) : null) &&
                    (a && (0, N.Q)(n, N.OverlayToggledClientSettingType.LEGACY_GAME, r.id ?? null),
                    s && null != i && (0, N.Q)(i, N.OverlayToggledClientSettingType.OOP_GAME, r.id ?? null)));
        },
        RUNNING_GAME_TOGGLE_DETECTION: function (e) {
            let { game: t } = e,
                n = eB(t);
            ((eu.enableDetection[eM(t)] = !n),
                eH(),
                eD(),
                M.default.track(j.HAw.USER_SETTINGS_GAME_DETECTION_TOGGLE, { enabled: !n }));
        },
        RUNNING_GAME_EDIT_NAME: function (e) {
            if (null != e.game.processGame) return !1;
            let t = eM(e.game),
                n = eu.gameOverrides[t];
            if (null == n) {
                var i;
                (n = {
                    name: (i = e.game).name,
                    exePath: i.exePath,
                    cmdLine: i.cmdLine,
                    lastFocused: i.lastFocused,
                }).add = !0;
            }
            n.name = e.newName;
            let r = eM(n);
            (delete eu.gameOverrides[t],
                (eu.gameOverrides[r] = n),
                eR(eu.enableOverlay, t, r),
                eR(eu.enableDetection, t, r),
                eR(ec, t, r),
                eu.gamesSeen.forEach((n) => {
                    eM(n) === t && (n.name = e.newName);
                }));
            let a = !1;
            (ee.forEach((n) => {
                eM(n) === t && ((n.name = e.newName), (a = !0));
            }),
                eY(),
                eH(),
                a && eP());
        },
        RUNNING_GAME_DELETE_ENTRY: function (e) {
            let t = eM(e.game);
            (delete eu.gameOverrides[t],
                delete eu.enableOverlay[t],
                delete eu.enableDetection[t],
                (eu.gamesSeen = eu.gamesSeen.filter((e) => eM(e) !== t)),
                ec[t] &&
                    (ee.forEach((e) => {
                        t === eM(e) && (e.hidden = !0);
                    }),
                    delete ec[t]),
                ee.some((e) => eM(e) === t) && eP(),
                eY(),
                eH());
        },
        GAMES_DATABASE_UPDATE: function () {
            return (e_(), ev());
        },
        GAMES_DATABASE_FETCH_FAIL: e_,
        NON_GAMES_DATABASE_UPDATE: e_,
        NON_GAMES_DATABASE_FETCH_FAIL: e_,
        GAME_LAUNCH_SUCCESS: function (e) {
            if (__OVERLAY__ || !x.isPlatformEmbedded) return;
            let t = O.Ay.getDiscordUtils().notifyGameLaunched;
            if (null == t) return;
            let n = b.A.getDetectableGame(e.applicationId);
            null != n && t(n.id, n.name, e.pids ?? []);
        },
        GAME_DETECTION_WATCH_CANDIDATE_GAMES_START: function () {
            eY();
        },
        GAME_DETECTION_DEBUGGING_START: function (e) {
            ((eS = e.level), (eN = e.intervalSeconds));
        },
        GAME_DETECTION_DEBUGGING_STOP: function () {
            ((eS = null), (eN = null), eg.clear());
        },
        GAME_DETECTION_DEBUGGING_TICK: function (e) {
            let t = e.processes
                .map((e) => ({ pid: e.pid, cleanedExePath: (0, A.v)(e.exePath) ?? e.exePath }))
                .filter((e) => {
                    if (eg.has(e.pid) || eT.has(e.cleanedExePath)) return !1;
                    let t = z.some((t) => e.cleanedExePath.includes(t));
                    return (t && eg.add(e.pid), t);
                })
                .map((e) => e.cleanedExePath);
            t.length > 0 &&
                M.default.track(j.HAw.GAME_DETECTION_DEBUGGING_KEYWORD_MATCH, {
                    keywords: z,
                    paths: t,
                    debugging_level: eS,
                    interval_seconds: eN,
                });
        },
        SYSTEM_SERVICE_INITIALIZE: function (e) {
            let { status: t, modules: n } = e;
            for (let e of n) q[e] = t;
        },
        RUNNING_GAME_SET_DEBUG_GAME: function (e) {
            (null != et && (ee = ee.filter((e) => e !== et)), null != (et = e.game) && (ee = [et, ...ee]), eP());
        },
        SOCIAL_SDK_GAMES_UPDATE: function (e) {
            let { canonicalGameIdByPid: t } = e;
            return (ea.setCanonicalGameIds(t), ev());
        },
    }),
    eJ = eZ;
