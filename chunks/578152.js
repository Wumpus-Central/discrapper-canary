n(321073);
var i = n(620632),
    r = n(506774),
    a = n(73153),
    s = n(439372),
    l = n(380610),
    o = n(626584),
    d = n(274303),
    c = n(93136),
    u = n(468353),
    _ = n(46653),
    E = n(927813),
    A = n(723702),
    f = n(253400),
    h = n(266665),
    I = n(67762);
let p = +E.A.Millis.HOUR,
    m = 5 * E.A.Millis.MINUTE,
    g = 7 * E.A.Millis.DAY,
    T = +E.A.Millis.DAY,
    S = r.w.get("lastNonRequiredUpdateShown", Date.now()),
    N = ["win", "osx"],
    C = new o.A("AutoUpdateManager"),
    O = c.N.LEGACY;
class R extends s.A {
    _checkInterval = null;
    _phoenixRetry = null;
    _phoenixRetryDelay = E.A.Millis.SECOND;
    _phoenixUpdating = !1;
    _terminated = !1;
    _callbacks = [];
    updateAvailable = !1;
    nativeUpdateAvailable = !1;
    nativeUpdatesDownloaded = 0;
    nativeUpdateCountThreshold = 3;
    canInstallPhoenix = null;
    phoenixInstallExposureTracked = !1;
    actions = {
        POST_CONNECTION_OPEN: () => this.handlePostConnectionOpen(),
        AUTO_UPDATER_QUIT_AND_INSTALL: () => this.quitAndInstall(),
    };
    _initialize() {
        ((this._terminated = !1),
            A.isPlatformEmbedded &&
                (f.Ay.on("CHECKING_FOR_UPDATES", this._handleCheckingForUpdates),
                f.Ay.on("UPDATE_NOT_AVAILABLE", this._handleNativeUpdateNotAvailable),
                f.Ay.on("UPDATE_AVAILABLE", () => this._handleUpdateAvailable(!0)),
                f.Ay.on("UPDATE_ERROR", this._handleUpdateError),
                f.Ay.on("UPDATE_DOWNLOADED", () => this._handleUpdateDownloaded(!0)),
                f.Ay.on("UPDATE_MANUALLY", this._handleUpdateManually)));
    }
    _terminate() {
        ((this._terminated = !0), clearTimeout(this._phoenixRetry), clearInterval(this._checkInterval));
    }
    async quitAndInstall() {
        if (this.updateAvailable) {
            if (!this.nativeUpdateAvailable) return void location.reload(!0);
            if (
                A.isPlatformEmbedded &&
                f.Ay.hasUpdater &&
                this.isPhoenixWorkEnabled() &&
                (await this.isPhoenixRolloutForcingPhoenix())
            )
                try {
                    let e = await (0, I.$)();
                    if ("started" === e || "busy" === e) return;
                } catch (e) {
                    C.warn("Phoenix switch request failed", e);
                }
            (r.w.set("discord_update_restart_timestamp", Date.now().toString()),
                f.Ay.flushStorageData()
                    .catch((e) => C.warn("Failed to flush storage before update restart", e))
                    .finally(() => {
                        f.Ay.send("QUIT_AND_INSTALL");
                    }));
        }
    }
    async isPhoenixRolloutForcingPhoenix() {
        try {
            if ((await f.Ay.isPhoenixInstalled()) !== !0) return !1;
        } catch (e) {
            return (C.warn("Phoenix install check failed", e), !1);
        }
        return (
            u.Ay.getConfig({ location: "AutoUpdateManager" }, { autoTrackExposure: !1 }).forcedClient === c.N.PHOENIX
        );
    }
    isPhoenixWorkEnabled() {
        return (0, h.I)({ location: "AutoUpdateManager" }, { autoTrackExposure: !1 });
    }
    isNewUpdater() {
        return N.includes((0, A.cZ)() ?? "");
    }
    handlePostConnectionOpen() {
        (this.runScheduledCheck(),
            clearInterval(this._checkInterval),
            (this._checkInterval = setInterval(this.runScheduledCheck, p)));
    }
    runScheduledCheck = () => {
        let e = this.checkForUpdates();
        A.isPlatformEmbedded && f.Ay.hasUpdater && this.syncPhoenixIfActive(e);
    };
    async syncPhoenixIfActive(e) {
        !this._terminated &&
            A.isPlatformEmbedded &&
            f.Ay.hasUpdater &&
            (await this.isPhoenixInstallActive()) &&
            (await this.syncPhoenixAfter(e));
    }
    async isPhoenixInstallActive() {
        if (!(await this.hostCanInstallPhoenix())) return !1;
        let e = (0, h.I)({ location: "AutoUpdateManager" }, { autoTrackExposure: !this.phoenixInstallExposureTracked });
        return ((this.phoenixInstallExposureTracked = !0), e);
    }
    async hostCanInstallPhoenix() {
        if (null == this.canInstallPhoenix) {
            try {
                this.canInstallPhoenix = await f.Ay.canInstallPhoenix();
            } catch (e) {
                return (C.warn("Phoenix install check failed", e), !1);
            }
            C.log("Phoenix can be installed:", this.canInstallPhoenix);
        }
        return this.canInstallPhoenix;
    }
    async syncPhoenixAfter(e) {
        if (
            (await Promise.race([e, new Promise((e) => setTimeout(e, m))]),
            this._terminated || this._phoenixUpdating || !this.isPhoenixWorkEnabled())
        )
            return;
        (clearTimeout(this._phoenixRetry), (this._phoenixRetry = null), (this._phoenixUpdating = !0));
        let t = !1;
        try {
            try {
                let e = await f.Ay.updatePhoenix();
                (C.log("Phoenix update:", e ?? "unsupported"),
                    (t = "preempted" === e) || (this._phoenixRetryDelay = E.A.Millis.SECOND));
            } catch (e) {
                C.warn("Phoenix update request failed", e);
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
            (this._phoenixRetryDelay = Math.min(2 * this._phoenixRetryDelay, 5 * E.A.Millis.MINUTE)));
    }
    async applyPhoenixRollout() {
        let e;
        try {
            e = await f.Ay.isPhoenixInstalled();
        } catch (e) {
            C.warn("Phoenix install check failed", e);
            return;
        }
        if (!0 !== e) return;
        !(function () {
            let e = _.default.getId();
            if (null == e || "" === e) return;
            let { forcedClient: t } = (0, u.fJ)(e, "AutoUpdateManager");
            (t ?? c.N.LEGACY) === O &&
                (u.Ay.getConfig({ location: "client_started" }),
                d.A.getUsers().every((t) => {
                    let { id: n } = t;
                    return n === e;
                }) && u.Ay.getConfig({ location: "client_started_single_account" }));
        })();
        let { forcedClient: t } = u.Ay.getConfig({ location: "AutoUpdateManager" }, { autoTrackExposure: !1 });
        t === c.N.PHOENIX
            ? await this.selectLauncherDistribution("phoenix")
            : t === c.N.LEGACY && (await this.selectLauncherDistribution("app"));
    }
    async selectLauncherDistribution(e) {
        try {
            let t = await f.Ay.selectLauncherDistribution(e);
            C.log(`Launcher selection (${e}):`, t ?? "unsupported");
        } catch (e) {
            C.warn("Launcher selection request failed", e);
        }
    }
    checkForUpdates = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (A.isPlatformEmbedded && !f.Ay.hasUpdater) return Promise.resolve(!1);
            let n = e.isNewUpdater() && e.nativeUpdatesDownloaded < e.nativeUpdateCountThreshold;
            return (
                (t || !e.nativeUpdateAvailable || n) &&
                    (A.isPlatformEmbedded
                        ? f.Ay.send("CHECK_FOR_UPDATES", { allowMultipleUpdates: !1 })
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
                    if (null == e.body || "2ffc043445e0e5d6fc4e9873aa7d5f882eeee4b0" === e.body.hash)
                        return this._handleUpdateNotAvailable();
                    if (e.body.required || (0, l.kK)()) return this._handleUpdateDownloaded(!1);
                    let t = "stable" === window.GLOBAL_ENV.RELEASE_CHANNEL ? g : T;
                    if (Date.now() - S > t)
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
let L = new R();
n.d(t, {}, { A: L });
