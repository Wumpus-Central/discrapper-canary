(n.d(t, { A: () => T }), n(321073));
var i = n(620632),
    r = n(506774),
    a = n(73153),
    s = n(439372),
    l = n(380610),
    o = n(626584),
    d = n(927813),
    c = n(723702),
    u = n(253400);
let _ = (0, n(945810).mj)({
        name: "2026-11-phoenix-install",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    E = +d.A.Millis.HOUR,
    A = 5 * d.A.Millis.MINUTE,
    f = 7 * d.A.Millis.DAY,
    h = +d.A.Millis.DAY,
    I = r.w.get("lastNonRequiredUpdateShown", Date.now()),
    p = ["win", "osx"],
    m = new o.A("AutoUpdateManager");
class g extends s.A {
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
        c.isPlatformEmbedded &&
            (u.Ay.on("CHECKING_FOR_UPDATES", this._handleCheckingForUpdates),
            u.Ay.on("UPDATE_NOT_AVAILABLE", this._handleNativeUpdateNotAvailable),
            u.Ay.on("UPDATE_AVAILABLE", () => this._handleUpdateAvailable(!0)),
            u.Ay.on("UPDATE_ERROR", this._handleUpdateError),
            u.Ay.on("UPDATE_DOWNLOADED", () => this._handleUpdateDownloaded(!0)),
            u.Ay.on("UPDATE_MANUALLY", this._handleUpdateManually));
    }
    _terminate() {
        clearInterval(this._checkInterval);
    }
    quitAndInstall() {
        this.updateAvailable &&
            (this.nativeUpdateAvailable
                ? (r.w.set("discord_update_restart_timestamp", Date.now().toString()),
                  u.Ay.flushStorageData()
                      .catch((e) => m.warn("Failed to flush storage before update restart", e))
                      .finally(() => {
                          u.Ay.send("QUIT_AND_INSTALL");
                      }))
                : location.reload(!0));
    }
    isNewUpdater() {
        return p.includes((0, c.cZ)() ?? "");
    }
    handlePostConnectionOpen() {
        (this.runScheduledCheck(),
            clearInterval(this._checkInterval),
            (this._checkInterval = setInterval(this.runScheduledCheck, E)));
    }
    runScheduledCheck = () => {
        let e = this.checkForUpdates();
        c.isPlatformEmbedded && u.Ay.hasUpdater && this.syncPhoenixIfActive(e);
    };
    async syncPhoenixIfActive(e) {
        (await this.isPhoenixInstallActive()) && (await this.syncPhoenixAfter(e));
    }
    async isPhoenixInstallActive() {
        if (!(await this.hostCanInstallPhoenix())) return !1;
        let e = (function (e) {
            let { location: t } = e,
                { autoTrackExposure: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return _.getConfig({ location: t }, { autoTrackExposure: n }).enabled;
        })({ location: "AutoUpdateManager" }, { autoTrackExposure: !this.phoenixInstallExposureTracked });
        return ((this.phoenixInstallExposureTracked = !0), e);
    }
    async hostCanInstallPhoenix() {
        if (null == this.canInstallPhoenix) {
            try {
                this.canInstallPhoenix = await u.Ay.canInstallPhoenix();
            } catch (e) {
                return (m.warn("Phoenix install check failed", e), !1);
            }
            m.log("Phoenix can be installed:", this.canInstallPhoenix);
        }
        return this.canInstallPhoenix;
    }
    async syncPhoenixAfter(e) {
        await Promise.race([e, new Promise((e) => setTimeout(e, A))]);
        try {
            let e = await u.Ay.updatePhoenix();
            m.log("Phoenix update:", e ?? "unsupported");
        } catch (e) {
            m.warn("Phoenix update request failed", e);
        }
    }
    checkForUpdates = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (c.isPlatformEmbedded && !u.Ay.hasUpdater) return Promise.resolve(!1);
            let n = e.isNewUpdater() && e.nativeUpdatesDownloaded < e.nativeUpdateCountThreshold;
            return (
                (t || !e.nativeUpdateAvailable || n) &&
                    (c.isPlatformEmbedded
                        ? u.Ay.send("CHECK_FOR_UPDATES", { allowMultipleUpdates: !1 })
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
                    if (null == e.body || "353510fe87fce40c922cf180663233411665ab38" === e.body.hash)
                        return this._handleUpdateNotAvailable();
                    if (e.body.required || (0, l.kK)()) return this._handleUpdateDownloaded(!1);
                    let t = "stable" === window.GLOBAL_ENV.RELEASE_CHANNEL ? f : h;
                    if (Date.now() - I > t)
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
let T = new g();
