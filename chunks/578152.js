n(321073);
var i = n(620632),
    r = n(506774),
    a = n(73153),
    s = n(439372),
    l = n(380610),
    o = n(626584),
    d = n(93136),
    c = n(468353),
    u = n(927813),
    _ = n(723702),
    E = n(253400),
    A = n(266665),
    f = n(67762);
let h = +u.A.Millis.HOUR,
    I = 5 * u.A.Millis.MINUTE,
    p = 7 * u.A.Millis.DAY,
    m = +u.A.Millis.DAY,
    g = r.w.get("lastNonRequiredUpdateShown", Date.now()),
    T = ["win", "osx"],
    S = new o.A("AutoUpdateManager");
class N extends s.A {
    _checkInterval = null;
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
        _.isPlatformEmbedded &&
            (E.Ay.on("CHECKING_FOR_UPDATES", this._handleCheckingForUpdates),
            E.Ay.on("UPDATE_NOT_AVAILABLE", this._handleNativeUpdateNotAvailable),
            E.Ay.on("UPDATE_AVAILABLE", () => this._handleUpdateAvailable(!0)),
            E.Ay.on("UPDATE_ERROR", this._handleUpdateError),
            E.Ay.on("UPDATE_DOWNLOADED", () => this._handleUpdateDownloaded(!0)),
            E.Ay.on("UPDATE_MANUALLY", this._handleUpdateManually));
    }
    _terminate() {
        clearInterval(this._checkInterval);
    }
    async quitAndInstall() {
        if (this.updateAvailable) {
            if (!this.nativeUpdateAvailable) return void location.reload(!0);
            if (
                _.isPlatformEmbedded &&
                E.Ay.hasUpdater &&
                this.isPhoenixWorkEnabled() &&
                (await this.isPhoenixRolloutForcingPhoenix())
            )
                try {
                    let e = await (0, f.$)();
                    if ("started" === e || "busy" === e) return;
                } catch (e) {
                    S.warn("Phoenix switch request failed", e);
                }
            (r.w.set("discord_update_restart_timestamp", Date.now().toString()),
                E.Ay.flushStorageData()
                    .catch((e) => S.warn("Failed to flush storage before update restart", e))
                    .finally(() => {
                        E.Ay.send("QUIT_AND_INSTALL");
                    }));
        }
    }
    async isPhoenixRolloutForcingPhoenix() {
        try {
            if ((await E.Ay.isPhoenixInstalled()) !== !0) return !1;
        } catch (e) {
            return (S.warn("Phoenix install check failed", e), !1);
        }
        return c.Ay.getConfig({ location: "AutoUpdateManager" }).forcedClient === d.N.PHOENIX;
    }
    isPhoenixWorkEnabled() {
        return (0, A.I)({ location: "AutoUpdateManager" }, { autoTrackExposure: !1 });
    }
    isNewUpdater() {
        return T.includes((0, _.cZ)() ?? "");
    }
    handlePostConnectionOpen() {
        (this.runScheduledCheck(),
            clearInterval(this._checkInterval),
            (this._checkInterval = setInterval(this.runScheduledCheck, h)));
    }
    runScheduledCheck = () => {
        let e = this.checkForUpdates();
        _.isPlatformEmbedded && E.Ay.hasUpdater && this.syncPhoenixIfActive(e);
    };
    async syncPhoenixIfActive(e) {
        (await this.isPhoenixInstallActive()) && (await this.syncPhoenixAfter(e));
    }
    async isPhoenixInstallActive() {
        if (!(await this.hostCanInstallPhoenix())) return !1;
        let e = (0, A.I)({ location: "AutoUpdateManager" }, { autoTrackExposure: !this.phoenixInstallExposureTracked });
        return ((this.phoenixInstallExposureTracked = !0), e);
    }
    async hostCanInstallPhoenix() {
        if (null == this.canInstallPhoenix) {
            try {
                this.canInstallPhoenix = await E.Ay.canInstallPhoenix();
            } catch (e) {
                return (S.warn("Phoenix install check failed", e), !1);
            }
            S.log("Phoenix can be installed:", this.canInstallPhoenix);
        }
        return this.canInstallPhoenix;
    }
    async syncPhoenixAfter(e) {
        await Promise.race([e, new Promise((e) => setTimeout(e, I))]);
        try {
            let e = await E.Ay.updatePhoenix();
            S.log("Phoenix update:", e ?? "unsupported");
        } catch (e) {
            S.warn("Phoenix update request failed", e);
        }
        await this.applyPhoenixRollout();
    }
    async applyPhoenixRollout() {
        let e;
        try {
            e = await E.Ay.isPhoenixInstalled();
        } catch (e) {
            S.warn("Phoenix install check failed", e);
            return;
        }
        if (!0 !== e) return;
        let { forcedClient: t } = c.Ay.getConfig({ location: "AutoUpdateManager" });
        t === d.N.PHOENIX
            ? await this.selectLauncherDistribution("phoenix")
            : t === d.N.LEGACY && (await this.selectLauncherDistribution("app"));
    }
    async selectLauncherDistribution(e) {
        try {
            let t = await E.Ay.selectLauncherDistribution(e);
            S.log(`Launcher selection (${e}):`, t ?? "unsupported");
        } catch (e) {
            S.warn("Launcher selection request failed", e);
        }
    }
    checkForUpdates = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (_.isPlatformEmbedded && !E.Ay.hasUpdater) return Promise.resolve(!1);
            let n = e.isNewUpdater() && e.nativeUpdatesDownloaded < e.nativeUpdateCountThreshold;
            return (
                (t || !e.nativeUpdateAvailable || n) &&
                    (_.isPlatformEmbedded
                        ? E.Ay.send("CHECK_FOR_UPDATES", { allowMultipleUpdates: !1 })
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
                    if (null == e.body || "06da5925c933a5b91a2b30727295a3ae4341732c" === e.body.hash)
                        return this._handleUpdateNotAvailable();
                    if (e.body.required || (0, l.kK)()) return this._handleUpdateDownloaded(!1);
                    let t = "stable" === window.GLOBAL_ENV.RELEASE_CHANNEL ? p : m;
                    if (Date.now() - g > t)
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
let C = new N();
n.d(t, {}, { A: C });
