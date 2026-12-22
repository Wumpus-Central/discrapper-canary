var i = n(855986),
    r = n(73153),
    a = n(598476),
    s = n(787763),
    l = n(723702),
    o = n(57757),
    d = n(974477);
let u = { ...d.Y },
    c = !1,
    _ = !1,
    E = !1;
function f() {
    let e = s.Ay.getVisibleRunningGames().some((e) => !0 !== e.isLauncher);
    return (
        e !== c && ((c = e) && ((u = { ...u, hasDetectedGame: !0 }), (0, o.v)({ location: "GameModeRunningGame" })), !0)
    );
}
function A() {
    return (c && (0, o.v)({ location: "GameModeExperimentAssignment" }), !1);
}
class h extends i.Ay.DeviceSettingsStore {
    static displayName = "GameModeStore";
    static persistKey = "GameModeStore";
    static migrations = [
        (e) => {
            let t = { ...e };
            return (
                delete t.promptSuppressedGameIds,
                delete t.promptSuppressedGames,
                !1 === t.enabled && delete t.enabled,
                t
            );
        },
    ];
    initialize(e) {
        return (
            (u = { enabled: e?.enabled, hasDetectedGame: e?.hasDetectedGame ?? d.Y.hasDetectedGame }),
            this.syncWith([s.Ay], f),
            this.syncWith([a.A], A),
            f()
        );
    }
    getUserAgnosticState() {
        return u;
    }
    get enabled() {
        return u.enabled ?? this.isActive;
    }
    getStoredEnabledChoice() {
        return u.enabled;
    }
    isEnabledFor(e) {
        return u.enabled ?? e;
    }
    get hasRunningGame() {
        return c;
    }
    get runningGameId() {
        return s.Ay.getVisibleRunningGames().find((e) => !0 !== e.isLauncher)?.id ?? null;
    }
    get hasDetectedGame() {
        return u.hasDetectedGame;
    }
    get isActive() {
        return !1 !== u.enabled && !!c && !!l.isPlatformEmbedded && (0, o.v)({ location: "GameModeStore" }).enabled;
    }
    get isThrottling() {
        return this.isActive && !_ && !E;
    }
    get isDiscordFocused() {
        return _;
    }
    get isDiscordHovered() {
        return E;
    }
}
let I = new h(r.h, {
    GAME_MODE_SET_ENABLED: function (e) {
        return u.enabled !== e.enabled && ((u = { ...u, enabled: e.enabled }), !0);
    },
    GAME_MODE_DISCORD_FOCUS_CHANGE: function (e) {
        return _ !== e.focused && ((_ = e.focused), !0);
    },
    GAME_MODE_DISCORD_HOVER_CHANGE: function (e) {
        return E !== e.hovered && ((E = e.hovered), !0);
    },
});
n.d(t, {}, { A: I });
