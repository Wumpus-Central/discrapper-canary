(n.d(t, { A: () => B }), n(142703));
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(77729),
    o = n(626584),
    d = n(723702);
let u = new o.A("ProgressBarManager"),
    c = new (class {
        taskID;
        setProgress(e, t) {
            if (!(0, d.xl)()) throw Error("cannot set progress from non-native");
            null != this.taskID && this.taskID !== e
                ? u.warn(`${this.taskID} is already running. cannot set ${e}`)
                : ((this.taskID = e), l.A.window.setProgressBar(t));
        }
        clearProgress(e) {
            if (!(0, d.xl)()) throw Error("cannot clear progress from non-native");
            null == this.taskID
                ? u.warn("cannot clear progress. No current progress running.")
                : this.taskID !== e
                  ? u.warn(`cannot clear progress of ${e} when ${this.taskID} is running`)
                  : ((this.taskID = null), l.A.window.setProgressBar(-1));
        }
    })();
var _ = n(46653),
    E = n(189081),
    f = n(645243),
    A = n(927813),
    h = n(674378),
    I = n(144914),
    p = n(966846),
    m = n(775228),
    g = n(652215);
let T = +A.A.Millis.MINUTE,
    S = {},
    N = "file://",
    C = !1,
    O = 0,
    R = 0,
    y = 0,
    L = [],
    b = [],
    D = [],
    v = !1;
function P(e) {
    return e.type === g.WTw.INSTALLING || e.type === g.WTw.UPDATING || e.type === g.WTw.REPAIRING
        ? e.networkProgress
        : null;
}
function M(e) {
    return e.type === g.WTw.INSTALLING || e.type === g.WTw.UPDATING || e.type === g.WTw.REPAIRING
        ? e.diskProgress
        : null;
}
function U(e) {
    return e.type === g.WTw.INSTALLING || e.type === g.WTw.UPDATING || e.type === g.WTw.REPAIRING
        ? e.readerProgress
        : null;
}
let w = r().throttle(function (e) {
        b = (b = [{ bytes: e, timestamp: Date.now() }, ...b]).slice(0, 200);
    }, 200),
    G = r().throttle(function (e) {
        let t = Date.now(),
            n = t - T;
        L = (L = [{ bytes: e, timestamp: t }, ...L]).slice(0, 200).filter((e) => {
            let { timestamp: t } = e;
            return t >= n;
        });
    }, 200),
    x = r().throttle(function (e) {
        D = (D = [{ bytes: e, timestamp: Date.now() }, ...D]).slice(0, 200);
    }, 200);
function k(e, t, n) {
    let i = n(S[t]),
        r = n(e[t]);
    return null != i && null != r && 0 !== i ? Math.max(r - i, 0) : 0;
}
class F extends a.Ay.Store {
    static displayName = "DispatchApplicationStore";
    initialize() {
        this.waitFor(_.default);
    }
    getState(e, t) {
        return S[(0, h.gW)(e, t)];
    }
    isUpToDate(e, t) {
        let n = S[(0, h.gW)(e, t)];
        return null != n && n.type === g.WTw.UP_TO_DATE;
    }
    shouldPatch(e, t) {
        let n = S[(0, h.gW)(e, t)];
        return null != n && !0 === n.shouldPatch;
    }
    isInstalled(e, t) {
        let n = S[(0, h.gW)(e, t)];
        return null != n ? n.type !== g.WTw.UNINSTALLING : m.A.shouldBeInstalled(e, t);
    }
    supportsCloudSync(e, t) {
        null == t && (t = e);
        let n = S[(0, h.gW)(e, t)];
        return null != n && null != n.storage && !!n.storage.sync;
    }
    isLaunchable(e, t) {
        if (!(0, I.S)()) return !1;
        let n = S[(0, h.gW)(e, t)];
        return null != n && n.type === g.WTw.UP_TO_DATE && null != n.launchOptions && 0 !== n.launchOptions.length;
    }
    getDefaultLaunchOption(e, t) {
        let n = S[(0, h.gW)(e, t)];
        if (null == n) return null;
        let { defaultLaunchOptionId: i, launchOptions: r } = n;
        return null == i || null == r ? null : r[i];
    }
    getLaunchOptions(e, t) {
        let n = S[(0, h.gW)(e, t)];
        return null == n || null == n.launchOptions ? [] : Object.values(n.launchOptions);
    }
    getHistoricalTotalBytesRead() {
        return L;
    }
    getHistoricalTotalBytesDownloaded() {
        return b;
    }
    getHistoricalTotalBytesWritten() {
        return D;
    }
    whenInitialized(e) {
        this.addConditionalChangeListener(() => {
            if (C) return (setImmediate(e), !1);
        });
    }
}
let B = new F(s.h, {
    CONNECTION_OPEN: function () {
        C = !1;
    },
    DISPATCH_APPLICATION_STATE_UPDATE: function (e) {
        let { state: t } = e;
        C = !0;
        let n = {},
            i = t.applications,
            a = null != t.currentTask ? t.currentTask.branchId : null,
            o = !1;
        for (let e in i)
            for (let t in i[e]) {
                let u = (0, h.gW)(e, t);
                if (
                    ((n[u] = (function (e) {
                        let {
                                build_id: t,
                                target_build_id: n,
                                manifest_ids: i,
                                target_manifest_ids: a,
                                application_id: s,
                                branch_id: o,
                                launch_commands: u,
                                launch_options: c,
                                storage: _,
                                install_path: E,
                                installed_size: A,
                                repairing: h,
                            } = e,
                            { should_patch: I } = e;
                        null == I && (I = !0);
                        let p = e.state.type;
                        switch (e.state.type) {
                            case g.l6E.COMPLETE: {
                                let e,
                                    p = {},
                                    T = null;
                                if (h) e = g.WTw.REPAIRING;
                                else if (null == t) e = g.WTw.INSTALL_REQUIRED;
                                else if (I && (t !== n || (null != i && 0 !== r().difference(i, a).length)))
                                    e = g.WTw.UPDATE_REQUIRED;
                                else if (((e = g.WTw.UP_TO_DATE), null != E)) {
                                    let e = l.A.fileManager.join(E, "content"),
                                        t = (0, f.O)();
                                    if (null != c && 0 !== c.length) {
                                        var m;
                                        for (let n of (t !== g.lM6.WIN64 ||
                                            ((m = t), c.some((e) => e.platforms.includes(m))) ||
                                            (t = g.lM6.WIN32),
                                        c))
                                            if (n.platforms.includes(t)) {
                                                let t,
                                                    { executable: i, name: r, working_dir: a } = n,
                                                    s = l.A.fileManager.join(e, i);
                                                ((0, d.cX)() && !s.startsWith(N) && (s = `${N}${s}`),
                                                    (t =
                                                        null != a
                                                            ? l.A.fileManager.join(e, a)
                                                            : l.A.fileManager.dirname(s)),
                                                    (p[r] = { ...n, id: r, fullExecutablePath: s, fullWorkingDir: t }),
                                                    null == T && (T = r));
                                            }
                                    } else if (null != u) {
                                        t === g.lM6.WIN64 && null == u[t] && (t = g.lM6.WIN32);
                                        let n = u[t];
                                        if (null != n) {
                                            let { executable: i } = n,
                                                r = "Default";
                                            ((p[r] = {
                                                ...n,
                                                name: r,
                                                id: r,
                                                fullExecutablePath: l.A.fileManager.join(e, i),
                                                fullWorkingDir: e,
                                                platforms: [t],
                                            }),
                                                (T = r));
                                        }
                                    }
                                }
                                return {
                                    type: e,
                                    applicationId: s,
                                    branchId: o,
                                    buildId: t,
                                    manifestIds: i,
                                    targetBuildId: n,
                                    targetManifestIds: a,
                                    installPath: E,
                                    installedSize: A,
                                    launchOptions: p,
                                    defaultLaunchOptionId: T,
                                    shouldPatch: I,
                                    storage: _,
                                };
                            }
                            case g.l6E.TRANSITION: {
                                let {
                                        stage: r,
                                        disk_progress: l,
                                        network_progress: d,
                                        reader_progress: u,
                                        progress: c,
                                        total: _,
                                        paused: f,
                                    } = e.state,
                                    p = r.type;
                                return {
                                    type:
                                        p === g.OQC.UNINSTALLING
                                            ? g.WTw.UNINSTALLING
                                            : h
                                              ? g.WTw.REPAIRING
                                              : null == t
                                                ? g.WTw.INSTALLING
                                                : g.WTw.UPDATING,
                                    stage: p,
                                    applicationId: s,
                                    branchId: o,
                                    buildId: t,
                                    manifestIds: i,
                                    targetBuildId: n,
                                    targetManifestIds: a,
                                    installPath: E,
                                    installedSize: A,
                                    diskProgress: l,
                                    networkProgress: d,
                                    readerProgress: u,
                                    progress: c,
                                    total: _,
                                    paused: f,
                                    shouldPatch: I,
                                };
                            }
                        }
                        throw Error(`Invalid Dispatch State. state=${p}`);
                    })(i[e][t])),
                    null != S[u])
                ) {
                    let e = k(n, u, P);
                    e > 0 && w((O += e));
                    let i = k(n, u, M);
                    i > 0 && x((R += i));
                    let r = k(n, u, U);
                    if ((r > 0 && G((y += r)), a === t)) {
                        let e = n[u];
                        if (
                            !0 !== e.paused &&
                            (e.type === g.WTw.UNINSTALLING || e.type === g.WTw.INSTALLING || e.type === g.WTw.UPDATING)
                        )
                            switch (e.stage) {
                                case g.OQC.PATCHING:
                                case g.OQC.FINALIZING:
                                case g.OQC.VERIFYING:
                                case g.OQC.REPAIRING:
                                case g.OQC.POST_INSTALL_SCRIPTS:
                                    (c.setProgress(
                                        "dispatch_application_progress",
                                        (0, h.uA)(e.progress, e.total) / 100,
                                    ),
                                        (o = !0));
                            }
                    }
                }
                if (!v) {
                    let i = l.A.fileManager.dirname(n[u].installPath);
                    (m.A.getInstallationPath(e, t) !== i &&
                        s.h.dispatch({
                            type: "DISPATCH_APPLICATION_ADD_TO_INSTALLATIONS",
                            applicationId: e,
                            branchId: t,
                            installationPath: i,
                        }),
                        -1 === p.A.getQueuePosition(e, t) &&
                            (n[u].type === g.WTw.INSTALLING || n[u].type === g.WTw.UPDATING) &&
                            E.A.hasApplication(e, t) &&
                            m.A.shouldBeInstalled(e, t) &&
                            s.h.dispatch({
                                type: "DISPATCH_APPLICATION_UPDATE",
                                applicationId: e,
                                branchId: t,
                                automatic: !0,
                            }));
                }
            }
        (o || "dispatch_application_progress" !== c.taskID || c.clearProgress("dispatch_application_progress"),
            (S = n),
            (v = !0));
    },
});
