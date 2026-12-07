n(321073);
var i = n(620632),
    r = n(506774),
    a = n(73153),
    s = n(439372),
    l = n(380610),
    o = n(626584),
    d = n(274303),
    c = n(93136),
    u = n(490203),
    _ = n(468353),
    E = n(545007),
    A = n(46653),
    f = n(927813),
    h = n(723702),
    I = n(253400),
    p = n(266665),
    m = n(176435),
    g = n(67762);
let T = +f.A.Millis.HOUR,
    S = 5 * f.A.Millis.MINUTE,
    N = 7 * f.A.Millis.DAY,
    C = +f.A.Millis.DAY,
    O = r.w.get("lastNonRequiredUpdateShown", Date.now()),
    R = ["win", "osx"],
    L = new o.A("AutoUpdateManager"),
    y = c.N.LEGACY,
    D = "AutoUpdateManager";
function b(e) {
    return A.default.getId() === e;
}
class v extends s.A {
    _checkInterval = null;
    _phoenixRetry = null;
    _phoenixRetryDelay = f.A.Millis.SECOND;
    _phoenixUpdating = !1;
    _terminated = !1;
    _callbacks = [];
    updateAvailable = !1;
    nativeUpdateAvailable = !1;
    nativeUpdatesDownloaded = 0;
    nativeUpdateCountThreshold = 3;
    canInstallPhoenix = null;
    phoenixInstallExposureTracked = !1;
    _pendingRollout = Promise.resolve();
    actions = {
        POST_CONNECTION_OPEN: () => this.handlePostConnectionOpen(),
        AUTO_UPDATER_QUIT_AND_INSTALL: () => this.quitAndInstall(),
    };
    _initialize() {
        ((this._terminated = !1),
            h.isPlatformEmbedded &&
                (I.Ay.on("CHECKING_FOR_UPDATES", this._handleCheckingForUpdates),
                I.Ay.on("UPDATE_NOT_AVAILABLE", this._handleNativeUpdateNotAvailable),
                I.Ay.on("UPDATE_AVAILABLE", () => this._handleUpdateAvailable(!0)),
                I.Ay.on("UPDATE_ERROR", this._handleUpdateError),
                I.Ay.on("UPDATE_DOWNLOADED", () => this._handleUpdateDownloaded(!0)),
                I.Ay.on("UPDATE_MANUALLY", this._handleUpdateManually)));
    }
    _terminate() {
        ((this._terminated = !0), clearTimeout(this._phoenixRetry), clearInterval(this._checkInterval));
    }
    async quitAndInstall() {
        if (this.updateAvailable) {
            if (!this.nativeUpdateAvailable) return void location.reload(!0);
            if (
                h.isPlatformEmbedded &&
                I.Ay.hasUpdater &&
                this.isPhoenixWorkEnabled() &&
                (await this.isPhoenixRolloutForcingPhoenix())
            )
                try {
                    let e = await (0, g.$)();
                    if ("started" === e || "busy" === e) return;
                } catch (e) {
                    L.warn("Phoenix switch request failed", e);
                }
            (r.w.set("discord_update_restart_timestamp", Date.now().toString()),
                I.Ay.flushStorageData()
                    .catch((e) => L.warn("Failed to flush storage before update restart", e))
                    .finally(() => {
                        I.Ay.send("QUIT_AND_INSTALL");
                    }));
        }
    }
    async isPhoenixRolloutForcingPhoenix() {
        try {
            if ((await I.Ay.isPhoenixInstalled()) !== !0) return !1;
        } catch (e) {
            return (L.warn("Phoenix install check failed", e), !1);
        }
        return (0, m.oD)(D) === c.N.PHOENIX;
    }
    isPhoenixWorkEnabled() {
        return (0, p.I)({ location: "AutoUpdateManager" }, { autoTrackExposure: !1 });
    }
    isNewUpdater() {
        return R.includes((0, h.cZ)() ?? "");
    }
    handlePostConnectionOpen() {
        (this.runScheduledCheck(),
            clearInterval(this._checkInterval),
            (this._checkInterval = setInterval(this.runScheduledCheck, T)));
    }
    runScheduledCheck = () => {
        let e = this.checkForUpdates();
        h.isPlatformEmbedded && I.Ay.hasUpdater && this.syncPhoenixIfActive(e);
    };
    async syncPhoenixIfActive(e) {
        !this._terminated &&
            h.isPlatformEmbedded &&
            I.Ay.hasUpdater &&
            (await this.isPhoenixInstallActive()) &&
            (await this.syncPhoenixAfter(e));
    }
    async isPhoenixInstallActive() {
        if (!(await this.hostCanInstallPhoenix())) return !1;
        let e = (0, p.I)({ location: "AutoUpdateManager" }, { autoTrackExposure: !this.phoenixInstallExposureTracked });
        return ((this.phoenixInstallExposureTracked = !0), e);
    }
    async hostCanInstallPhoenix() {
        if (null == this.canInstallPhoenix) {
            try {
                this.canInstallPhoenix = await I.Ay.canInstallPhoenix();
            } catch (e) {
                return (L.warn("Phoenix install check failed", e), !1);
            }
            L.log("Phoenix can be installed:", this.canInstallPhoenix);
        }
        return this.canInstallPhoenix;
    }
    async syncPhoenixAfter(e) {
        if (
            (await Promise.race([e, new Promise((e) => setTimeout(e, S))]),
            this._terminated || this._phoenixUpdating || !this.isPhoenixWorkEnabled())
        )
            return;
        (clearTimeout(this._phoenixRetry), (this._phoenixRetry = null), (this._phoenixUpdating = !0));
        let t = !1;
        try {
            try {
                let e = await I.Ay.updatePhoenix();
                (L.log("Phoenix update:", e ?? "unsupported"),
                    (t = "preempted" === e) || (this._phoenixRetryDelay = f.A.Millis.SECOND));
            } catch (e) {
                L.warn("Phoenix update request failed", e);
            }
            await this.applyPhoenixRollout();
        } finally {
            ((this._phoenixUpdating = !1), t && this.schedulePhoenixRetry());
        }
    }
    schedulePhoenixRetry() {
        this._terminated ||
            (clearTimeout(this._phoenixRetry),
            (this._phoenixRetry = setTimeout(() => {
                ((this._phoenixRetry = null), this.syncPhoenixIfActive(Promise.resolve(!1)));
            }, this._phoenixRetryDelay)),
            (this._phoenixRetryDelay = Math.min(2 * this._phoenixRetryDelay, 5 * f.A.Millis.MINUTE)));
    }
    applyPhoenixRollout() {
        let e,
            t = A.default.getId();
        if (null == t || "" === t) return this._pendingRollout;
        try {
            e = { userId: t, ...(0, _.fJ)(t, D) };
        } catch (e) {
            return (L.warn("Unable to read the Phoenix rollout", e), this._pendingRollout);
        }
        let n = this._pendingRollout;
        return (
            (this._pendingRollout = (async () => {
                await n;
                try {
                    await this.applyInstallRollout(e);
                } catch (e) {
                    L.warn("Unable to apply the Phoenix rollout", e);
                }
            })()),
            this._pendingRollout
        );
    }
    async applyInstallRollout(e) {
        let t,
            { userId: n, forcedClient: i, v: r } = e;
        if (!b(n)) return;
        try {
            t = await I.Ay.isPhoenixInstalled();
        } catch (e) {
            L.warn("Phoenix install check failed", e);
            return;
        }
        if (!0 !== t || !b(n)) return;
        !(function () {
            let e = A.default.getId();
            if (null == e || "" === e) return;
            let { forcedClient: t } = (0, _.fJ)(e, D),
                n = d.A.getUsers().every((t) => {
                    let { id: n } = t;
                    return n === e;
                });
            (_.Ay.getConfig({ location: "rollout_applied" }),
                n && _.Ay.getConfig({ location: "rollout_applied_single_account" }),
                (t ?? c.N.LEGACY) === y &&
                    (_.Ay.getConfig({ location: "client_started" }),
                    n && _.Ay.getConfig({ location: "client_started_single_account" })));
        })();
        let a = (0, m.vl)(),
            s = (0, u.EC)(a, r);
        null != s && ((0, m.kh)(s), (a = s));
        let l = (0, u.Ko)(a, n, i, E.E);
        (l || a.ownerId === n) &&
            (null == i || (await this.selectLauncherDistribution(i === c.N.PHOENIX ? "phoenix" : "app"))) &&
            l &&
            (0, m.kh)({ ownerId: n, client: i, version: a.version });
    }
    async selectLauncherDistribution(e) {
        try {
            let t = await I.Ay.selectLauncherDistribution(e);
            return (L.log(`Launcher selection (${e}):`, t ?? "unsupported"), "selected" === t || "unchanged" === t);
        } catch (e) {
            return (L.warn("Launcher selection request failed", e), !1);
        }
    }
    checkForUpdates = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (h.isPlatformEmbedded && !I.Ay.hasUpdater) return Promise.resolve(!1);
            let n = e.isNewUpdater() && e.nativeUpdatesDownloaded < e.nativeUpdateCountThreshold;
            return (
                (t || !e.nativeUpdateAvailable || n) &&
                    (h.isPlatformEmbedded
                        ? I.Ay.send("CHECK_FOR_UPDATES", { allowMultipleUpdates: !1 })
                        : e._handleNativeUpdateNotAvailable()),
                new Promise((t) => {
                    e.updateAvailable ? t(!0) : e._callbacks.push(t);
                })
            );
        };
    })();
    _emitCallbacks() {
        (this._callbacks.forEach((e) => e(this.updateAvailable)), (this._callbacks = []));
    }
    _handleCheckingForUpdates = () => {
        a.h.dispatch({ type: "CHECKING_FOR_UPDATES" });
    };
    _handleNativeUpdateNotAvailable = () => {
        (this._handleCheckingForUpdates(),
            i.Bo.get({
                url: `${location.protocol}//${location.host}/assets/version.${window.GLOBAL_ENV.RELEASE_CHANNEL}.json`,
                query: { _: (Date.now() / 1e3 / 60 / 5) | 0 },
                oldFormErrors: !0,
                rejectWithError: !0,
            }).then(
                (e) => {
                    if (null == e.body || "fd4f9aaedfda0db28a8a785902f67361bd81a4d0" === e.body.hash)
                        return this._handleUpdateNotAvailable();
                    if (e.body.required || (0, l.kK)()) return this._handleUpdateDownloaded(!1);
                    let t = "stable" === window.GLOBAL_ENV.RELEASE_CHANNEL ? N : C;
                    if (Date.now() - O > t)
                        return (r.w.set("lastNonRequiredUpdateShown", Date.now()), this._handleUpdateDownloaded(!1));
                },
                () => this._handleUpdateError(),
            ));
    };
    _handleUpdateNotAvailable = () => {
        (a.h.dispatch({ type: "UPDATE_NOT_AVAILABLE" }), this._emitCallbacks());
    };
    _handleUpdateAvailable = (e) => {
        ((this.updateAvailable = !0), (this.nativeUpdateAvailable = e), a.h.dispatch({ type: "UPDATE_AVAILABLE" }));
    };
    _handleUpdateManually = () => {
        ((this.updateAvailable = !0), (this.nativeUpdateAvailable = !0), a.h.dispatch({ type: "UPDATE_MANUALLY" }));
    };
    _handleUpdateError = (e) => {
        ((this.updateAvailable = !1), a.h.dispatch({ type: "UPDATE_ERROR", message: e }));
    };
    _handleUpdateDownloaded = (e, t, n, i, r) => {
        (e && (this.nativeUpdatesDownloaded += 1),
            this._handleUpdateAvailable(e),
            a.h.dispatch({ type: "UPDATE_DOWNLOADED", releaseNotes: t, releaseName: n, releaseDate: i, updateURL: r }),
            this._emitCallbacks());
    };
}
let P = new v();
n.d(t, {}, { A: P });
