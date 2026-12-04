let i;
(n.d(t, { Ay: () => e3, Es: () => ew, hw: () => eV, Xr: () => eH, Zh: () => eb, xU: () => eY }), n(321073), n(667532));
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
    p = n(945810),
    m = n(311043),
    g = n(830012),
    T = n(211753),
    S = n(206885),
    N = n(41984),
    C = n(918825),
    O = n(439372),
    R = n(253400);
class L extends O.A {
    ownedLocks = new Set();
    acquireLock = (e) => {
        if (this.ownedLocks.has(e)) return !0;
        let t = `discord-overlay-global-owner-lock-${e}`;
        return !1 !== R.Ay.AcquireGlobalLock(t) && (this.ownedLocks.add(e), !0);
    };
}
let y = new L();
var b = n(977556),
    D = n(760751),
    v = n(189081),
    P = n(287809),
    M = n(659096),
    U = n(129230),
    w = n(927813),
    G = n(292702),
    x = n(403362),
    k = n(723702),
    F = n(9302),
    B = n(953384);
let V = [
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
var H = n(636464),
    j = n(863160);
let W = (0, p.mj)({
    name: "2026-11-linux-steam-sku-detection",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var Y = n(652215);
let K = new f.A("RunningGameStore"),
    $ = "RunningGameStore",
    z = !__OVERLAY__ && ((0, k.xl)() || S.O),
    X = [],
    q = [],
    Q = !0,
    J = { "input-service": { state: "unknown" }, "tool-service": { state: "unknown" } },
    Z = new Set(),
    ee = [],
    et = [],
    en = [],
    ei = null,
    er = [],
    ea = null,
    es = null,
    el = new j.Ig(),
    eo = new Map(),
    ed = null,
    ec = [],
    eu = {},
    e_ = {},
    eE = { gamesSeen: [], gameOverrides: {}, enableOverlay: {}, enableOverlayV3: {}, enableDetection: {} },
    eA = function () {},
    ef = null,
    eh = null,
    eI = 0,
    ep = null,
    em = null,
    eg = {},
    eT = {},
    eS = new Set(),
    eN = new Set(),
    eC = null,
    eO = null,
    eR = null,
    eL = (0, H.jZ)(V);
function ey(e, t, n) {
    let i = e[t];
    void 0 !== i && (delete e[t], (e[n] = i));
}
function eb(e) {
    return e;
}
function eD(e, t) {
    null != t.lastLaunched ? (e.lastLaunched = t.lastLaunched) : null != t.start && (e.lastLaunched = t.start);
}
function ev(e) {
    let t = (0, H.V_)(e, eL);
    return t?.streamerTool === !0;
}
function eP() {
    let e = es;
    null != (es = en.find(ej) ?? null) && (es.start = null != e && e.pid === es.pid ? e.start : Date.now());
}
function eM() {
    let { games: e, changed: t } = el.resolve(en);
    return (e !== en && ((en = e), eU()), t);
}
function eU() {
    if ((en = el.resolve(en).games).length > 0) {
        let e = ea;
        ((ea = en[0]), null != e && ea.pid === e.pid ? (ea.start = e.start) : (ea.start = Date.now()));
    } else ea = null;
    eP();
    let e = [];
    for (let t of en) t.pid in eg || ((eg[t.pid] = t), e.push(t));
    let t = [];
    for (let e of Object.values(eg)) en.some((t) => t.pid === e.pid) || (t.push(e), delete eg[e.pid], eo.delete(e.pid));
    (K.info("Running Games Changed", { runningGames: en, added: e, removed: t, previousGames: eg }),
        _.h.dispatch({ type: "RUNNING_GAMES_CHANGE", games: en, added: e, removed: t }));
}
function ew(e) {
    if ((0, b.n1)(e)) return `${e.exePath}:${e.id}`;
    let t = null != e.name ? e.name : "";
    return `${e.exePath}:${t}`;
}
let eG = new Set(["1314395942253756416"]);
function ex(e) {
    return null != e && eG.has(e);
}
function ek(e) {
    var t;
    let n,
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m.A;
    if (null == e) return;
    let r = i.getGame(e);
    return null != r
        ? ((t = (0, F.T6)()),
          (n = ex(r.id)),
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
let eF = new Set();
function eB() {
    let e = new Set(en.map((e) => (0, j.Un)(e).id).filter((e) => null != e && null != m.A.getGame(e))),
        t = e.size !== eF.size || [...e].some((e) => !eF.has(e));
    return ((eF = e), t);
}
function eV(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        [i, r, a] = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [D.A, v.A, m.A],
        s = (0, j.Un)(e);
    if (s.isLauncher)
        return {
            source: N.yp.LAUNCHER,
            enabledOOP: !1,
            enabledLegacy: !1,
            overlayMethod: N.Ue.Disabled,
            reason: "Game is launcher",
        };
    if ("pid" in s && !y.acquireLock(s.pid))
        return {
            source: N.yp.GLOBAL_OVERLAY_LOCK_FAILED,
            enabledOOP: !1,
            enabledLegacy: !1,
            overlayMethod: N.Ue.Disabled,
            reason: "Another Discord instance running overlay for this pid",
        };
    let l = i.findGame(s);
    if (null != l) {
        let e = r.getActiveLibraryApplication(l.id);
        if (null != e)
            return {
                source: N.yp.LIBRARY_APPLICATION,
                enabledOOP: e.isOverlayV3Enabled(),
                enabledLegacy: e.isLegacyOverlayEnabled(),
                overlayMethod: N.Ue.Disabled,
                reason: "Some library application thing?",
            };
    }
    let o = (0, F.T6)() && !n,
        d = ex("id" in (t = l ?? s) ? (t.id ?? null) : (D.A.findGame(t)?.id ?? null)),
        c = T.x.legacyEnabled,
        u = o && !d,
        _ = eE.enableOverlay[ew(s)],
        E = eE.enableOverlayV3[ew(s)];
    if (null != _ || null != E) {
        let e = null != E ? E : u,
            t = e ? N.Ue.OutOfProcess : N.Ue.Hook;
        return {
            source: e && !d ? N.yp.OOP_DEFAULT : N.yp.USER_OVERRIDE,
            enabledOOP: e,
            enabledLegacy: null != _ ? _ : c,
            overlayMethod: u ? t : N.Ue.Hook,
            reason: "Enabled from persistent",
        };
    }
    let A = ek(s.id, a);
    if (null != A) {
        let e = A.enabledOOP,
            t = A.enabled,
            n = e ? N.Ue.OutOfProcess : N.Ue.Hook;
        return {
            source: e && !d ? N.yp.OOP_DEFAULT_DATABASE : N.yp.DATABASE,
            enabledOOP: e,
            enabledLegacy: t,
            overlayMethod: u ? n : N.Ue.Hook,
            reason: "Enabled from game record",
        };
    }
    return {
        source: N.yp.DEFAULT,
        enabledOOP: u,
        enabledLegacy: !1,
        overlayMethod: u ? N.Ue.OutOfProcess : N.Ue.Disabled,
        reason: "Default enablement",
    };
}
function eH(e) {
    let t = eE.enableDetection[ew(e)] ?? (null != e.processGame ? eE.enableDetection[ew((0, j.Un)(e))] : void 0);
    return null == t || t;
}
function ej(e) {
    return !e.hidden && eH(e);
}
function eW() {
    u.w.set($, eE);
}
function eY(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : m.A,
        a = {
            ...e,
            played:
                null != e.lastFocused && 0 !== e.lastFocused
                    ? l()(new Date(e.lastFocused * w.A.Millis.SECOND)).fromNow()
                    : " ",
            overlay: (function (e) {
                let t = (0, j.Un)(e),
                    n = eE.enableOverlay[ew(t)],
                    i = eE.enableOverlayV3[ew(t)];
                if (null != n || null != i) return n ?? i;
                let r = eV(t);
                return r.enabledLegacy || r.enabledOOP;
            })(e),
            verified: n.isGameInDatabase(e),
            detectable: eH(e),
        },
        s = ek(e.id, r);
    return (null != s && (a.overlayWarn = s.warn), a);
}
function eK() {
    let e = !1;
    return (
        (ee = a()
            .values(v.A.libraryApplications)
            .reduce((t, n) => {
                let i = D.A.getDetectableGame(n.id);
                if (null == i) return t;
                for (let r of M.A.getLaunchOptions(n.id, n.branchId)) {
                    let a = `${n.id}:${n.branchId}`;
                    Z.has(a) || ((e = !0), Z.add(a));
                    let { fullExecutablePath: s } = r,
                        l = s.replace(/\\/g, "/").toLowerCase();
                    ((eu[l] = i.id),
                        t.push({ id: i.id, name: i.name, exePath: l, cmdLine: "", lastFocused: 0, add: !0 }));
                }
                return t;
            }, [])),
        e && e$(),
        e
    );
}
function e$() {
    if (!__OVERLAY__ && k.isPlatformEmbedded) {
        let e = [...ee, ...a().values(eE.gameOverrides)];
        R.Ay.setGameCandidateOverrides(e);
    }
}
function ez(e, t) {
    let n = eE.gameOverrides[e];
    null != n && ((eE.gameOverrides[t] = n), delete eE.gameOverrides[e]);
    let i = eE.enableOverlay[e];
    null != i && ((eE.enableOverlay[t] = i), delete eE.enableOverlay[e]);
    let r = eE.enableOverlayV3[e];
    null != r && ((eE.enableOverlayV3[t] = r), delete eE.enableOverlayV3[e]);
    let a = eE.enableDetection[e];
    null != a && ((eE.enableDetection[t] = a), delete eE.enableDetection[e]);
}
function eX(e) {
    null != e &&
        0 !== e.length &&
        (e.forEach((e) => {
            if (
                (!(function (e) {
                    if (null == e.processGame || !("pid" in e) || "number" != typeof e.pid) return;
                    let t = eo.get(e.pid);
                    null != t &&
                        (eo.delete(e.pid),
                        (eE.gamesSeen = eE.gamesSeen.filter((e) => null != e.processGame || ew(e) !== t)));
                })(e),
                !(function (e) {
                    if (
                        e.distributor !== o.D.STEAM ||
                        eE.gamesSeen.some((t) => t.name === e.name || (null != t.id && t.id === e.id))
                    )
                        return;
                    let t = eE.gamesSeen.find(
                        (t) =>
                            null == t.id && null == t.distributor && null == t.processGame && t.exePath === e.exePath,
                    );
                    null != t && (ez(ew(t), ew(e)), (t.name = e.name), (t.id = e.id));
                })(e),
                eE.gamesSeen.some((t) => {
                    if (t.name === e.name || (null != t.id && t.id === e.id)) {
                        if (e.lastFocused) {
                            t.lastFocused = e.lastFocused;
                            let n = null == e.processGame ? eE.gameOverrides[ew(e)] : null;
                            null != n && (n.lastFocused = e.lastFocused);
                        }
                        return (
                            t.processGame !== e.processGame && (t.processGame = e.processGame),
                            t.distributor !== e.distributor && (t.distributor = e.distributor),
                            t.gameName !== e.gameName && (t.gameName = e.gameName),
                            t.id === e.id && ew(t) !== ew(e) && (ez(ew(t), ew(e)), (t.exePath = e.exePath)),
                            eD(t, e),
                            !0
                        );
                    }
                    return !1;
                }))
            );
            else {
                let t;
                if (e.hidden) return;
                (eE.gamesSeen.unshift(
                    ((t = { exePath: e.exePath, cmdLine: e.cmdLine, lastFocused: e.lastFocused }),
                    null != e.id && (t.id = e.id),
                    null != e.nativeProcessObserverId && (t.nativeProcessObserverId = e.nativeProcessObserverId),
                    null != e.name && (t.name = e.name),
                    e.add && (t.add = !0),
                    e.block && (t.block = !0),
                    null != e.distributor && (t.distributor = e.distributor),
                    null != e.gameName && (t.gameName = e.gameName),
                    null != e.processGame && (t.processGame = e.processGame),
                    eD(t, e),
                    t),
                ),
                    "number" == typeof e.pid && null == e.processGame && eo.set(e.pid, ew(e)));
            }
        }),
        eE.gamesSeen.sort((e, t) => t.lastFocused - e.lastFocused),
        eW(),
        G.A.setRecentGames(eq().map((e) => eY(e, e2, D.A, v.A))));
}
function eq() {
    let e = a().values(eE.gameOverrides);
    return eE.gamesSeen.filter((e) => void 0 === eE.gameOverrides[ew(e)]).concat(e);
}
function eQ() {
    let e = !!(0, k.cX)() || ((0, k.j9)() ? W.getConfig({ location: "RunningGameStore" }).enabled : null);
    null != e && e !== ef && ((ef = e), R.Ay.setProcessObserverSteamSkuDetection(e));
}
function eJ() {
    return (null != ef && eQ(), !1);
}
if (z) {
    let e,
        t,
        n = function () {
            i = {};
            let { observableGames: e, executablesWithLaunchers: t } = (0, H.DV)({
                games: D.A.games,
                nonGames: B.A.nonGames,
                observedApplications: V,
                observedApplicationIndex: eL,
            });
            (eQ(),
                R.Ay.setObservedGamesCallback(
                    e,
                    (e) => {
                        let n = e.length,
                            r = (0, H.u1)(e, {
                                executablesWithLaunchers: t,
                                observedApplicationIndex: eL,
                                isNonGame: (e) => null != B.A.getById(e),
                                shouldBlock: (e) => D.A.shouldBlock(e),
                                getBlockReason: (e) => D.A.getBlockReason(e),
                                resolveWindowHandle: eZ,
                            }),
                            a = r.observedApps,
                            s = r.launchers,
                            l = r.nonGames;
                        ((eR = { timestamp: Date.now(), totalFromNative: n, entries: r.debugEntries }), (e = r.games));
                        let o = a.filter(ev).length;
                        for (let t of (o !== eI &&
                            ((eI = o), _.h.dispatch({ type: "RUNNING_STREAMER_TOOLS_CHANGE", count: eI })),
                        (en = null != ei ? [ei, ...e] : e))) {
                            let e = eE.gameOverrides[ew(t)];
                            e?.add === !0 && t.hidden && ((e_[ew(t)] = !0), (t.hidden = !1));
                        }
                        ((er = l), (ec = a), (i = s), eU(), (ed = er.length > 0 ? er[0] : null));
                        let d = [];
                        for (let e of er) e.pid in eT || ((eT[e.pid] = e), d.push(e));
                        let c = [];
                        for (let e of Object.values(eT))
                            er.some((t) => t.pid === e.pid) || (c.push(e), delete eT[e.pid]);
                        (K.info("Running Non-Games Changed", {
                            runningNonGames: er,
                            added: d,
                            removed: c,
                            previousNonGames: eT,
                        }),
                            _.h.dispatch({ type: "RUNNING_NON_GAMES_CHANGE", nonGames: er, added: d, removed: c }));
                    },
                    P.default.getCurrentUser()?.id,
                ),
                e$(),
                R.Ay.setGameDetectionErrorCallback((e, t, n, i, r) => {}));
        };
    eA = function () {
        return (
            !!D.A.hasAttemptedFetch &&
            !!B.A.hasAttemptedFetch &&
            (e !== D.A.games || t !== B.A.nonGames) &&
            (null != eh && eh(),
            (eh = (0, d.O)(
                () => {
                    ((eh = null), n(), (e = D.A.games), (t = B.A.nonGames), e2.emitChange());
                },
                { timeout: 2e3 },
            )),
            !1)
        );
    };
}
function eZ(e, t) {
    if (void 0 === t) {
        let t = R.Ay.getDiscordUtils();
        if (null != t && null != t.getWindowHandleFromPid) {
            let n = t.getWindowHandleFromPid(e);
            return null != n && "0" !== n ? n : null;
        }
        return null;
    }
    return "0" === t ? null : t;
}
function e0() {
    h.A.hasLoadedExperiments && X.length > 0 && (eX(X), (X = []));
}
class e1 extends c.Ay.Store {
    static displayName = "RunningGameStore";
    initialize() {
        let e = u.w.get($) ?? {
            gamesSeen: [],
            gameOverrides: {},
            enableOverlay: {},
            enableOverlayV3: {},
            enableDetection: {},
        };
        eE.gameOverrides = {};
        let t = !1;
        if (
            (a()
                .values(e.gameOverrides ?? {})
                .forEach((e) => {
                    let t = ew(e);
                    (0, b.n1)(e) || (eE.gameOverrides[t] = e);
                }),
            (eE.enableOverlay = e.enableOverlay ?? {}),
            (eE.enableOverlayV3 = e.enableOverlayV3 ?? {}),
            (eE.enableDetection = e.enableDetection ?? {}),
            e$(),
            Array.isArray(e.gamesSeen))
        )
            for (let n of e.gamesSeen)
                "number" == typeof n.id && ((n.nativeProcessObserverId = n.id), delete n.id, (t = !0));
        (this.waitFor(p.Bt, D.A, B.A, M.A, h.A, I.A, m.A, v.A, P.default),
            (X = e.gamesSeen.filter((e) => !(0, b.n1)(e))),
            this.syncWith([I.A], e0),
            this.syncWith([p.Bt], eJ),
            this.syncWith([v.A, D.A, M.A], a().throttle(eK, 1e3)),
            this.syncWith([m.A], eB),
            t && eW());
    }
    getVisibleGame() {
        return es;
    }
    getCurrentGameForAnalytics() {
        return ea;
    }
    getCurrentNonGameForAnalytics() {
        return ed;
    }
    getVisibleRunningGames() {
        return en.filter(ej);
    }
    getRunningGames() {
        return en;
    }
    getDebugRunningGame() {
        return ei;
    }
    getDetectionDebug() {
        return eR;
    }
    getRunningNonGames() {
        return er;
    }
    getRunningDiscordApplicationIds() {
        let e = [];
        for (let t of en) null != eu[t.exePath] && e.push(eu[t.exePath]);
        return e;
    }
    getRunningVerifiedApplicationIds() {
        return this.getRunningGames()
            .map((e) => D.A.findGame(e))
            .filter(x.Vq)
            .map((e) => e.id);
    }
    getGameForPID(e) {
        return en.find((t) => t.pid === e) ?? null;
    }
    getSdkResolutionForPID(e) {
        return el.getResolution(e);
    }
    getGameForName(e) {
        return en.find((t) => t.name?.toLowerCase() === e.toLowerCase()) ?? null;
    }
    getGameOrTransformedSubgameForPID(e) {
        let t = this.getGameForPID(e);
        return null != t ? (0, j.Un)(t) : null;
    }
    getLauncherForPID(e) {
        let t = this.getGameForPID(e);
        if (null != t) {
            let { id: e } = (0, j.Un)(t);
            return null != e ? i[e] : null;
        }
        return null;
    }
    getOverlayOptionsForPID(e) {
        let t = this.getGameForPID(e),
            n = null != t ? (0, j.Un)(t) : null;
        if (null == n || n.isLauncher || null == n.id) return null;
        let i = ek(n.id);
        return null != i ? { ...i } : null;
    }
    shouldElevateProcessForPID(e) {
        return null != ep && ep === e;
    }
    shouldContinueWithoutElevatedProcessForPID(e) {
        return null != em && em === e;
    }
    canCollectExecutableFingerprintsForRunningGames() {
        return z;
    }
    getCandidateGames() {
        return et.filter((e) => e.hidden || null == e.id).filter((e) => void 0 === eE.gameOverrides[ew(e)]);
    }
    isGamesSeenLoaded() {
        return 0 === X.length;
    }
    isGameSeen(e) {
        return eq().some((t) => t.id === e);
    }
    getGamesSeen(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = eq();
        if (e) {
            let e = this.getVisibleGame();
            if (null != e) {
                let t = ew(e);
                n = n.filter((e) => ew(e) !== t);
            }
        }
        return (t && n.sort((e, t) => t.lastFocused - e.lastFocused), n);
    }
    getSeenGameByName(e) {
        return eE.gamesSeen.find((t) => null != t.name && t.name.toLowerCase() === e.toLowerCase());
    }
    isObservedAppRunning(e) {
        return ec.some((t) => t.name === e);
    }
    getOverrides() {
        return Object.values(eE.gameOverrides);
    }
    getOverrideForGame(e) {
        return null == e.processGame ? eE.gameOverrides[ew(e)] : void 0;
    }
    getOverlayEnabledForGame(e) {
        let t = (0, j.Un)(e);
        if (t.isLauncher || t.elevated || t.sandboxed)
            return (K.verbose("getOverlayEnabledForGame: Overlay not supported.", t), !1);
        let n = eV(t);
        return n.enabledLegacy || n.enabledOOP;
    }
    getGameOverlayStatus(e) {
        let t = (0, j.Un)(e);
        if (t.isLauncher || t.elevated || t.sandboxed)
            return (K.verbose("getGameOverlayStatus: Overlay not supported.", t), null);
        let n = eV(t);
        return n.enabledLegacy || n.enabledOOP ? n : null;
    }
    getObservedAppNameForWindow(e) {
        return ec.find((t) => (0, g.A)(e, t.windowHandle))?.name ?? null;
    }
    get canShowAdminWarning() {
        return Q && !this.isSystemServiceInitialized("input-service");
    }
    isDetectionEnabled(e) {
        return eH(e);
    }
    addExecutableTrackedByAnalytics(e) {
        eN.add((0, A.v)(e) ?? e);
    }
    getSystemServiceStatus(e) {
        return J[e] ?? { state: "unknown" };
    }
    isSystemServiceInitialized(e) {
        return J[e]?.state === "running";
    }
}
let e2 = new e1(_.h, {
        RUNNING_GAMES_CHANGE: function (e) {
            eX(en);
        },
        RUNNING_NON_GAMES_CHANGE: function () {},
        CANDIDATE_GAMES_CHANGE: function (e) {
            et = e.games;
        },
        PERMISSION_CLEAR_PTT_ADMIN_WARNING: function () {
            Q = !1;
        },
        PERMISSION_REQUEST_ELEVATED_PROCESS: function (e) {
            let { pid: t } = e;
            ((ep = t), (em = null));
        },
        PERMISSION_CLEAR_ELEVATED_PROCESS: function () {
            ep = null;
        },
        PERMISSION_CONTINUE_NONELEVATED_PROCESS: function (e) {
            let { pid: t } = e;
            ((em = t), (ep = null));
        },
        RUNNING_GAME_ADD_OVERRIDE: function (e) {
            let t,
                n = e.pid,
                i = en.find((e) => e.pid === n);
            if (i?.processGame != null) return !1;
            if (null == i) {
                let e = et.find((e) => e.pid === n);
                if (null == e) return;
                (((i = { ...e }).hidden = !1), en.push(i), (e_[(t = ew(i))] = !0));
            } else ((t = ew(i)), i.hidden && (e_[t] = !0), (i.hidden = !1));
            ((null == i.lastFocused || 0 === i.lastFocused) && (i.lastFocused = Math.floor(Date.now() / 1e3)),
                (eE.gameOverrides[t] = { ...i, add: !0 }),
                eX(en),
                e$(),
                eW(),
                eU());
        },
        RUNNING_GAME_TOGGLE_OVERLAY: function (e) {
            let { game: t, newLegacyOverlayEnabledValue: n, newOverlayV3EnabledValue: i } = e,
                r = (0, j.Un)(t),
                a = n !== eE.enableOverlay[ew(r)],
                s = i !== eE.enableOverlayV3[ew(r)];
            (a && (eE.enableOverlay[ew(r)] = n),
                s && null != i && (eE.enableOverlayV3[ew(r)] = i),
                eW(),
                !__OVERLAY__ &&
                    null != (null != r.id ? D.A.getDetectableGame(r.id) : null) &&
                    (a && (0, C.Q)(n, C.OverlayToggledClientSettingType.LEGACY_GAME, r.id ?? null),
                    s && null != i && (0, C.Q)(i, C.OverlayToggledClientSettingType.OOP_GAME, r.id ?? null)));
        },
        RUNNING_GAME_TOGGLE_DETECTION: function (e) {
            let { game: t } = e,
                n = eH(t);
            ((eE.enableDetection[ew(t)] = !n),
                eW(),
                eP(),
                U.default.track(Y.HAw.USER_SETTINGS_GAME_DETECTION_TOGGLE, { enabled: !n }));
        },
        RUNNING_GAME_EDIT_NAME: function (e) {
            if (null != e.game.processGame) return !1;
            let t = ew(e.game),
                n = eE.gameOverrides[t];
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
            let r = ew(n);
            (delete eE.gameOverrides[t],
                (eE.gameOverrides[r] = n),
                ey(eE.enableOverlay, t, r),
                ey(eE.enableDetection, t, r),
                ey(e_, t, r),
                eE.gamesSeen.forEach((n) => {
                    ew(n) === t && (n.name = e.newName);
                }));
            let a = !1;
            (en.forEach((n) => {
                ew(n) === t && ((n.name = e.newName), (a = !0));
            }),
                e$(),
                eW(),
                a && eU());
        },
        RUNNING_GAME_DELETE_ENTRY: function (e) {
            let t = ew(e.game);
            (delete eE.gameOverrides[t],
                delete eE.enableOverlay[t],
                delete eE.enableDetection[t],
                (eE.gamesSeen = eE.gamesSeen.filter((e) => ew(e) !== t)),
                e_[t] &&
                    (en.forEach((e) => {
                        t === ew(e) && (e.hidden = !0);
                    }),
                    delete e_[t]),
                en.some((e) => ew(e) === t) && eU(),
                e$(),
                eW());
        },
        GAMES_DATABASE_UPDATE: function () {
            return (eA(), eM());
        },
        GAMES_DATABASE_FETCH_FAIL: eA,
        NON_GAMES_DATABASE_UPDATE: eA,
        NON_GAMES_DATABASE_FETCH_FAIL: eA,
        GAME_LAUNCH_SUCCESS: function (e) {
            if (__OVERLAY__ || !k.isPlatformEmbedded) return;
            let t = R.Ay.getDiscordUtils().notifyGameLaunched;
            if (null == t) return;
            let n = D.A.getDetectableGame(e.applicationId);
            null != n && t(n.id, n.name, e.pids ?? []);
        },
        GAME_DETECTION_WATCH_CANDIDATE_GAMES_START: function () {
            e$();
        },
        GAME_DETECTION_DEBUGGING_START: function (e) {
            ((eC = e.level), (eO = e.intervalSeconds));
        },
        GAME_DETECTION_DEBUGGING_STOP: function () {
            ((eC = null), (eO = null), eS.clear());
        },
        GAME_DETECTION_DEBUGGING_TICK: function (e) {
            let t = e.processes
                .map((e) => ({ pid: e.pid, cleanedExePath: (0, A.v)(e.exePath) ?? e.exePath }))
                .filter((e) => {
                    if (eS.has(e.pid) || eN.has(e.cleanedExePath)) return !1;
                    let t = q.some((t) => e.cleanedExePath.includes(t));
                    return (t && eS.add(e.pid), t);
                })
                .map((e) => e.cleanedExePath);
            t.length > 0 &&
                U.default.track(Y.HAw.GAME_DETECTION_DEBUGGING_KEYWORD_MATCH, {
                    keywords: q,
                    paths: t,
                    debugging_level: eC,
                    interval_seconds: eO,
                });
        },
        SYSTEM_SERVICE_INITIALIZE: function (e) {
            let { status: t, modules: n } = e;
            for (let e of n) J[e] = t;
        },
        RUNNING_GAME_SET_DEBUG_GAME: function (e) {
            (null != ei && (en = en.filter((e) => e !== ei)), null != (ei = e.game) && (en = [ei, ...en]), eU());
        },
        SOCIAL_SDK_GAMES_UPDATE: function (e) {
            let { canonicalGameIdByPid: t } = e;
            return (el.setCanonicalGameIds(t), eM());
        },
    }),
    e3 = e2;
