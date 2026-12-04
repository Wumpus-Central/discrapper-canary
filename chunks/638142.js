let i;
(n.d(t, { Ay: () => e6, Es: () => eG, hw: () => eH, Xr: () => ej, Zh: () => eD, xU: () => eK }), n(321073), n(667532));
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
    }),
    Y = (0, p.mj)({
        name: "2026-11-mac-steam-sku-detection",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
var K = n(652215);
let $ = new f.A("RunningGameStore"),
    z = "RunningGameStore",
    X = !__OVERLAY__ && ((0, k.xl)() || S.O),
    q = [],
    Q = [],
    J = !0,
    Z = { "input-service": { state: "unknown" }, "tool-service": { state: "unknown" } },
    ee = new Set(),
    et = [],
    en = [],
    ei = [],
    er = null,
    ea = [],
    es = null,
    el = null,
    eo = new j.Ig(),
    ed = new Map(),
    ec = null,
    eu = [],
    e_ = {},
    eE = {},
    eA = { gamesSeen: [], gameOverrides: {}, enableOverlay: {}, enableOverlayV3: {}, enableDetection: {} },
    ef = function () {},
    eh = null,
    eI = null,
    ep = 0,
    em = null,
    eg = null,
    eT = {},
    eS = {},
    eN = new Set(),
    eC = new Set(),
    eO = null,
    eR = null,
    eL = null,
    ey = (0, H.jZ)(V);
function eb(e, t, n) {
    let i = e[t];
    void 0 !== i && (delete e[t], (e[n] = i));
}
function eD(e) {
    return e;
}
function ev(e, t) {
    null != t.lastLaunched ? (e.lastLaunched = t.lastLaunched) : null != t.start && (e.lastLaunched = t.start);
}
function eP(e) {
    let t = (0, H.V_)(e, ey);
    return t?.streamerTool === !0;
}
function eM() {
    let e = el;
    null != (el = ei.find(eW) ?? null) && (el.start = null != e && e.pid === el.pid ? e.start : Date.now());
}
function eU() {
    let { games: e, changed: t } = eo.resolve(ei);
    return (e !== ei && ((ei = e), ew()), t);
}
function ew() {
    if ((ei = eo.resolve(ei).games).length > 0) {
        let e = es;
        ((es = ei[0]), null != e && es.pid === e.pid ? (es.start = e.start) : (es.start = Date.now()));
    } else es = null;
    eM();
    let e = [];
    for (let t of ei) t.pid in eT || ((eT[t.pid] = t), e.push(t));
    let t = [];
    for (let e of Object.values(eT)) ei.some((t) => t.pid === e.pid) || (t.push(e), delete eT[e.pid], ed.delete(e.pid));
    ($.info("Running Games Changed", { runningGames: ei, added: e, removed: t, previousGames: eT }),
        _.h.dispatch({ type: "RUNNING_GAMES_CHANGE", games: ei, added: e, removed: t }));
}
function eG(e) {
    if ((0, b.n1)(e)) return `${e.exePath}:${e.id}`;
    let t = null != e.name ? e.name : "";
    return `${e.exePath}:${t}`;
}
let ex = new Set(["1314395942253756416"]);
function ek(e) {
    return null != e && ex.has(e);
}
function eF(e) {
    var t;
    let n,
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : m.A;
    if (null == e) return;
    let r = i.getGame(e);
    return null != r
        ? ((t = (0, F.T6)()),
          (n = ek(r.id)),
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
let eB = new Set();
function eV() {
    let e = new Set(ei.map((e) => (0, j.Un)(e).id).filter((e) => null != e && null != m.A.getGame(e))),
        t = e.size !== eB.size || [...e].some((e) => !eB.has(e));
    return ((eB = e), t);
}
function eH(e) {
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
        d = ek("id" in (t = l ?? s) ? (t.id ?? null) : (D.A.findGame(t)?.id ?? null)),
        c = T.x.legacyEnabled,
        u = o && !d,
        _ = eA.enableOverlay[eG(s)],
        E = eA.enableOverlayV3[eG(s)];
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
    let A = eF(s.id, a);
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
function ej(e) {
    let t = eA.enableDetection[eG(e)] ?? (null != e.processGame ? eA.enableDetection[eG((0, j.Un)(e))] : void 0);
    return null == t || t;
}
function eW(e) {
    return !e.hidden && ej(e);
}
function eY() {
    u.w.set(z, eA);
}
function eK(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : m.A,
        a = {
            ...e,
            played:
                null != e.lastFocused && 0 !== e.lastFocused
                    ? l()(new Date(e.lastFocused * w.A.Millis.SECOND)).fromNow()
                    : " ",
            overlay: (function (e) {
                let t = (0, j.Un)(e),
                    n = eA.enableOverlay[eG(t)],
                    i = eA.enableOverlayV3[eG(t)];
                if (null != n || null != i) return n ?? i;
                let r = eH(t);
                return r.enabledLegacy || r.enabledOOP;
            })(e),
            verified: n.isGameInDatabase(e),
            detectable: ej(e),
        },
        s = eF(e.id, r);
    return (null != s && (a.overlayWarn = s.warn), a);
}
function e$() {
    let e = !1;
    return (
        (et = a()
            .values(v.A.libraryApplications)
            .reduce((t, n) => {
                let i = D.A.getDetectableGame(n.id);
                if (null == i) return t;
                for (let r of M.A.getLaunchOptions(n.id, n.branchId)) {
                    let a = `${n.id}:${n.branchId}`;
                    ee.has(a) || ((e = !0), ee.add(a));
                    let { fullExecutablePath: s } = r,
                        l = s.replace(/\\/g, "/").toLowerCase();
                    ((e_[l] = i.id),
                        t.push({ id: i.id, name: i.name, exePath: l, cmdLine: "", lastFocused: 0, add: !0 }));
                }
                return t;
            }, [])),
        e && ez(),
        e
    );
}
function ez() {
    if (!__OVERLAY__ && k.isPlatformEmbedded) {
        let e = [...et, ...a().values(eA.gameOverrides)];
        R.Ay.setGameCandidateOverrides(e);
    }
}
function eX(e, t) {
    let n = eA.gameOverrides[e];
    null != n && ((eA.gameOverrides[t] = n), delete eA.gameOverrides[e]);
    let i = eA.enableOverlay[e];
    null != i && ((eA.enableOverlay[t] = i), delete eA.enableOverlay[e]);
    let r = eA.enableOverlayV3[e];
    null != r && ((eA.enableOverlayV3[t] = r), delete eA.enableOverlayV3[e]);
    let a = eA.enableDetection[e];
    null != a && ((eA.enableDetection[t] = a), delete eA.enableDetection[e]);
}
function eq(e) {
    null != e &&
        0 !== e.length &&
        (e.forEach((e) => {
            if (
                (!(function (e) {
                    if (null == e.processGame || !("pid" in e) || "number" != typeof e.pid) return;
                    let t = ed.get(e.pid);
                    null != t &&
                        (ed.delete(e.pid),
                        (eA.gamesSeen = eA.gamesSeen.filter((e) => null != e.processGame || eG(e) !== t)));
                })(e),
                !(function (e) {
                    if (
                        e.distributor !== o.D.STEAM ||
                        eA.gamesSeen.some((t) => t.name === e.name || (null != t.id && t.id === e.id))
                    )
                        return;
                    let t = eA.gamesSeen.find(
                        (t) =>
                            null == t.id && null == t.distributor && null == t.processGame && t.exePath === e.exePath,
                    );
                    null != t && (eX(eG(t), eG(e)), (t.name = e.name), (t.id = e.id));
                })(e),
                eA.gamesSeen.some((t) => {
                    if (t.name === e.name || (null != t.id && t.id === e.id)) {
                        if (e.lastFocused) {
                            t.lastFocused = e.lastFocused;
                            let n = null == e.processGame ? eA.gameOverrides[eG(e)] : null;
                            null != n && (n.lastFocused = e.lastFocused);
                        }
                        return (
                            t.processGame !== e.processGame && (t.processGame = e.processGame),
                            t.distributor !== e.distributor && (t.distributor = e.distributor),
                            t.gameName !== e.gameName && (t.gameName = e.gameName),
                            t.id === e.id && eG(t) !== eG(e) && (eX(eG(t), eG(e)), (t.exePath = e.exePath)),
                            ev(t, e),
                            !0
                        );
                    }
                    return !1;
                }))
            );
            else {
                let t;
                if (e.hidden) return;
                (eA.gamesSeen.unshift(
                    ((t = { exePath: e.exePath, cmdLine: e.cmdLine, lastFocused: e.lastFocused }),
                    null != e.id && (t.id = e.id),
                    null != e.nativeProcessObserverId && (t.nativeProcessObserverId = e.nativeProcessObserverId),
                    null != e.name && (t.name = e.name),
                    e.add && (t.add = !0),
                    e.block && (t.block = !0),
                    null != e.distributor && (t.distributor = e.distributor),
                    null != e.gameName && (t.gameName = e.gameName),
                    null != e.processGame && (t.processGame = e.processGame),
                    ev(t, e),
                    t),
                ),
                    "number" == typeof e.pid && null == e.processGame && ed.set(e.pid, eG(e)));
            }
        }),
        eA.gamesSeen.sort((e, t) => t.lastFocused - e.lastFocused),
        eY(),
        G.A.setRecentGames(eQ().map((e) => eK(e, e3, D.A, v.A))));
}
function eQ() {
    let e = a().values(eA.gameOverrides);
    return eA.gamesSeen.filter((e) => void 0 === eA.gameOverrides[eG(e)]).concat(e);
}
function eJ() {
    let e = (0, k.cX)()
        ? Y.getConfig({ location: "RunningGameStore" }).enabled
        : (0, k.j9)()
          ? W.getConfig({ location: "RunningGameStore" }).enabled
          : null;
    null != e && e !== eh && ((eh = e), R.Ay.setProcessObserverSteamSkuDetection(e));
}
function eZ() {
    return (null != eh && eJ(), !1);
}
if (X) {
    let e,
        t,
        n = function () {
            i = {};
            let { observableGames: e, executablesWithLaunchers: t } = (0, H.DV)({
                games: D.A.games,
                nonGames: B.A.nonGames,
                observedApplications: V,
                observedApplicationIndex: ey,
            });
            (eJ(),
                R.Ay.setObservedGamesCallback(
                    e,
                    (e) => {
                        let n = e.length,
                            r = (0, H.u1)(e, {
                                executablesWithLaunchers: t,
                                observedApplicationIndex: ey,
                                isNonGame: (e) => null != B.A.getById(e),
                                shouldBlock: (e) => D.A.shouldBlock(e),
                                getBlockReason: (e) => D.A.getBlockReason(e),
                                resolveWindowHandle: e0,
                            }),
                            a = r.observedApps,
                            s = r.launchers,
                            l = r.nonGames;
                        ((eL = { timestamp: Date.now(), totalFromNative: n, entries: r.debugEntries }), (e = r.games));
                        let o = a.filter(eP).length;
                        for (let t of (o !== ep &&
                            ((ep = o), _.h.dispatch({ type: "RUNNING_STREAMER_TOOLS_CHANGE", count: ep })),
                        (ei = null != er ? [er, ...e] : e))) {
                            let e = eA.gameOverrides[eG(t)];
                            e?.add === !0 && t.hidden && ((eE[eG(t)] = !0), (t.hidden = !1));
                        }
                        ((ea = l), (eu = a), (i = s), ew(), (ec = ea.length > 0 ? ea[0] : null));
                        let d = [];
                        for (let e of ea) e.pid in eS || ((eS[e.pid] = e), d.push(e));
                        let c = [];
                        for (let e of Object.values(eS))
                            ea.some((t) => t.pid === e.pid) || (c.push(e), delete eS[e.pid]);
                        ($.info("Running Non-Games Changed", {
                            runningNonGames: ea,
                            added: d,
                            removed: c,
                            previousNonGames: eS,
                        }),
                            _.h.dispatch({ type: "RUNNING_NON_GAMES_CHANGE", nonGames: ea, added: d, removed: c }));
                    },
                    P.default.getCurrentUser()?.id,
                ),
                ez(),
                R.Ay.setGameDetectionErrorCallback((e, t, n, i, r) => {}));
        };
    ef = function () {
        return (
            !!D.A.hasAttemptedFetch &&
            !!B.A.hasAttemptedFetch &&
            (e !== D.A.games || t !== B.A.nonGames) &&
            (null != eI && eI(),
            (eI = (0, d.O)(
                () => {
                    ((eI = null), n(), (e = D.A.games), (t = B.A.nonGames), e3.emitChange());
                },
                { timeout: 2e3 },
            )),
            !1)
        );
    };
}
function e0(e, t) {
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
function e1() {
    h.A.hasLoadedExperiments && q.length > 0 && (eq(q), (q = []));
}
class e2 extends c.Ay.Store {
    static displayName = "RunningGameStore";
    initialize() {
        let e = u.w.get(z) ?? {
            gamesSeen: [],
            gameOverrides: {},
            enableOverlay: {},
            enableOverlayV3: {},
            enableDetection: {},
        };
        eA.gameOverrides = {};
        let t = !1;
        if (
            (a()
                .values(e.gameOverrides ?? {})
                .forEach((e) => {
                    let t = eG(e);
                    (0, b.n1)(e) || (eA.gameOverrides[t] = e);
                }),
            (eA.enableOverlay = e.enableOverlay ?? {}),
            (eA.enableOverlayV3 = e.enableOverlayV3 ?? {}),
            (eA.enableDetection = e.enableDetection ?? {}),
            ez(),
            Array.isArray(e.gamesSeen))
        )
            for (let n of e.gamesSeen)
                "number" == typeof n.id && ((n.nativeProcessObserverId = n.id), delete n.id, (t = !0));
        (this.waitFor(p.Bt, D.A, B.A, M.A, h.A, I.A, m.A, v.A, P.default),
            (q = e.gamesSeen.filter((e) => !(0, b.n1)(e))),
            this.syncWith([I.A], e1),
            this.syncWith([p.Bt], eZ),
            this.syncWith([v.A, D.A, M.A], a().throttle(e$, 1e3)),
            this.syncWith([m.A], eV),
            t && eY());
    }
    getVisibleGame() {
        return el;
    }
    getCurrentGameForAnalytics() {
        return es;
    }
    getCurrentNonGameForAnalytics() {
        return ec;
    }
    getVisibleRunningGames() {
        return ei.filter(eW);
    }
    getRunningGames() {
        return ei;
    }
    getDebugRunningGame() {
        return er;
    }
    getDetectionDebug() {
        return eL;
    }
    getRunningNonGames() {
        return ea;
    }
    getRunningDiscordApplicationIds() {
        let e = [];
        for (let t of ei) null != e_[t.exePath] && e.push(e_[t.exePath]);
        return e;
    }
    getRunningVerifiedApplicationIds() {
        return this.getRunningGames()
            .map((e) => D.A.findGame(e))
            .filter(x.Vq)
            .map((e) => e.id);
    }
    getGameForPID(e) {
        return ei.find((t) => t.pid === e) ?? null;
    }
    getSdkResolutionForPID(e) {
        return eo.getResolution(e);
    }
    getGameForName(e) {
        return ei.find((t) => t.name?.toLowerCase() === e.toLowerCase()) ?? null;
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
        let i = eF(n.id);
        return null != i ? { ...i } : null;
    }
    shouldElevateProcessForPID(e) {
        return null != em && em === e;
    }
    shouldContinueWithoutElevatedProcessForPID(e) {
        return null != eg && eg === e;
    }
    canCollectExecutableFingerprintsForRunningGames() {
        return X;
    }
    getCandidateGames() {
        return en.filter((e) => e.hidden || null == e.id).filter((e) => void 0 === eA.gameOverrides[eG(e)]);
    }
    isGamesSeenLoaded() {
        return 0 === q.length;
    }
    isGameSeen(e) {
        return eQ().some((t) => t.id === e);
    }
    getGamesSeen(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = eQ();
        if (e) {
            let e = this.getVisibleGame();
            if (null != e) {
                let t = eG(e);
                n = n.filter((e) => eG(e) !== t);
            }
        }
        return (t && n.sort((e, t) => t.lastFocused - e.lastFocused), n);
    }
    getSeenGameByName(e) {
        return eA.gamesSeen.find((t) => null != t.name && t.name.toLowerCase() === e.toLowerCase());
    }
    isObservedAppRunning(e) {
        return eu.some((t) => t.name === e);
    }
    getOverrides() {
        return Object.values(eA.gameOverrides);
    }
    getOverrideForGame(e) {
        return null == e.processGame ? eA.gameOverrides[eG(e)] : void 0;
    }
    getOverlayEnabledForGame(e) {
        let t = (0, j.Un)(e);
        if (t.isLauncher || t.elevated || t.sandboxed)
            return ($.verbose("getOverlayEnabledForGame: Overlay not supported.", t), !1);
        let n = eH(t);
        return n.enabledLegacy || n.enabledOOP;
    }
    getGameOverlayStatus(e) {
        let t = (0, j.Un)(e);
        if (t.isLauncher || t.elevated || t.sandboxed)
            return ($.verbose("getGameOverlayStatus: Overlay not supported.", t), null);
        let n = eH(t);
        return n.enabledLegacy || n.enabledOOP ? n : null;
    }
    getObservedAppNameForWindow(e) {
        return eu.find((t) => (0, g.A)(e, t.windowHandle))?.name ?? null;
    }
    get canShowAdminWarning() {
        return J && !this.isSystemServiceInitialized("input-service");
    }
    isDetectionEnabled(e) {
        return ej(e);
    }
    addExecutableTrackedByAnalytics(e) {
        eC.add((0, A.v)(e) ?? e);
    }
    getSystemServiceStatus(e) {
        return Z[e] ?? { state: "unknown" };
    }
    isSystemServiceInitialized(e) {
        return Z[e]?.state === "running";
    }
}
let e3 = new e2(_.h, {
        RUNNING_GAMES_CHANGE: function (e) {
            eq(ei);
        },
        RUNNING_NON_GAMES_CHANGE: function () {},
        CANDIDATE_GAMES_CHANGE: function (e) {
            en = e.games;
        },
        PERMISSION_CLEAR_PTT_ADMIN_WARNING: function () {
            J = !1;
        },
        PERMISSION_REQUEST_ELEVATED_PROCESS: function (e) {
            let { pid: t } = e;
            ((em = t), (eg = null));
        },
        PERMISSION_CLEAR_ELEVATED_PROCESS: function () {
            em = null;
        },
        PERMISSION_CONTINUE_NONELEVATED_PROCESS: function (e) {
            let { pid: t } = e;
            ((eg = t), (em = null));
        },
        RUNNING_GAME_ADD_OVERRIDE: function (e) {
            let t,
                n = e.pid,
                i = ei.find((e) => e.pid === n);
            if (i?.processGame != null) return !1;
            if (null == i) {
                let e = en.find((e) => e.pid === n);
                if (null == e) return;
                (((i = { ...e }).hidden = !1), ei.push(i), (eE[(t = eG(i))] = !0));
            } else ((t = eG(i)), i.hidden && (eE[t] = !0), (i.hidden = !1));
            ((null == i.lastFocused || 0 === i.lastFocused) && (i.lastFocused = Math.floor(Date.now() / 1e3)),
                (eA.gameOverrides[t] = { ...i, add: !0 }),
                eq(ei),
                ez(),
                eY(),
                ew());
        },
        RUNNING_GAME_TOGGLE_OVERLAY: function (e) {
            let { game: t, newLegacyOverlayEnabledValue: n, newOverlayV3EnabledValue: i } = e,
                r = (0, j.Un)(t),
                a = n !== eA.enableOverlay[eG(r)],
                s = i !== eA.enableOverlayV3[eG(r)];
            (a && (eA.enableOverlay[eG(r)] = n),
                s && null != i && (eA.enableOverlayV3[eG(r)] = i),
                eY(),
                !__OVERLAY__ &&
                    null != (null != r.id ? D.A.getDetectableGame(r.id) : null) &&
                    (a && (0, C.Q)(n, C.OverlayToggledClientSettingType.LEGACY_GAME, r.id ?? null),
                    s && null != i && (0, C.Q)(i, C.OverlayToggledClientSettingType.OOP_GAME, r.id ?? null)));
        },
        RUNNING_GAME_TOGGLE_DETECTION: function (e) {
            let { game: t } = e,
                n = ej(t);
            ((eA.enableDetection[eG(t)] = !n),
                eY(),
                eM(),
                U.default.track(K.HAw.USER_SETTINGS_GAME_DETECTION_TOGGLE, { enabled: !n }));
        },
        RUNNING_GAME_EDIT_NAME: function (e) {
            if (null != e.game.processGame) return !1;
            let t = eG(e.game),
                n = eA.gameOverrides[t];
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
            let r = eG(n);
            (delete eA.gameOverrides[t],
                (eA.gameOverrides[r] = n),
                eb(eA.enableOverlay, t, r),
                eb(eA.enableDetection, t, r),
                eb(eE, t, r),
                eA.gamesSeen.forEach((n) => {
                    eG(n) === t && (n.name = e.newName);
                }));
            let a = !1;
            (ei.forEach((n) => {
                eG(n) === t && ((n.name = e.newName), (a = !0));
            }),
                ez(),
                eY(),
                a && ew());
        },
        RUNNING_GAME_DELETE_ENTRY: function (e) {
            let t = eG(e.game);
            (delete eA.gameOverrides[t],
                delete eA.enableOverlay[t],
                delete eA.enableDetection[t],
                (eA.gamesSeen = eA.gamesSeen.filter((e) => eG(e) !== t)),
                eE[t] &&
                    (ei.forEach((e) => {
                        t === eG(e) && (e.hidden = !0);
                    }),
                    delete eE[t]),
                ei.some((e) => eG(e) === t) && ew(),
                ez(),
                eY());
        },
        GAMES_DATABASE_UPDATE: function () {
            return (ef(), eU());
        },
        GAMES_DATABASE_FETCH_FAIL: ef,
        NON_GAMES_DATABASE_UPDATE: ef,
        NON_GAMES_DATABASE_FETCH_FAIL: ef,
        GAME_LAUNCH_SUCCESS: function (e) {
            if (__OVERLAY__ || !k.isPlatformEmbedded) return;
            let t = R.Ay.getDiscordUtils().notifyGameLaunched;
            if (null == t) return;
            let n = D.A.getDetectableGame(e.applicationId);
            null != n && t(n.id, n.name, e.pids ?? []);
        },
        GAME_DETECTION_WATCH_CANDIDATE_GAMES_START: function () {
            ez();
        },
        GAME_DETECTION_DEBUGGING_START: function (e) {
            ((eO = e.level), (eR = e.intervalSeconds));
        },
        GAME_DETECTION_DEBUGGING_STOP: function () {
            ((eO = null), (eR = null), eN.clear());
        },
        GAME_DETECTION_DEBUGGING_TICK: function (e) {
            let t = e.processes
                .map((e) => ({ pid: e.pid, cleanedExePath: (0, A.v)(e.exePath) ?? e.exePath }))
                .filter((e) => {
                    if (eN.has(e.pid) || eC.has(e.cleanedExePath)) return !1;
                    let t = Q.some((t) => e.cleanedExePath.includes(t));
                    return (t && eN.add(e.pid), t);
                })
                .map((e) => e.cleanedExePath);
            t.length > 0 &&
                U.default.track(K.HAw.GAME_DETECTION_DEBUGGING_KEYWORD_MATCH, {
                    keywords: Q,
                    paths: t,
                    debugging_level: eO,
                    interval_seconds: eR,
                });
        },
        SYSTEM_SERVICE_INITIALIZE: function (e) {
            let { status: t, modules: n } = e;
            for (let e of n) Z[e] = t;
        },
        RUNNING_GAME_SET_DEBUG_GAME: function (e) {
            (null != er && (ei = ei.filter((e) => e !== er)), null != (er = e.game) && (ei = [er, ...ei]), ew());
        },
        SOCIAL_SDK_GAMES_UPDATE: function (e) {
            let { canonicalGameIdByPid: t } = e;
            return (eo.setCanonicalGameIds(t), eU());
        },
    }),
    e6 = e3;
