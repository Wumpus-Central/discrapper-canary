n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(536637),
    s = n.n(a),
    l = n(158390),
    o = n(855986),
    d = n(73153),
    c = n(283047),
    u = n(253932),
    _ = n(617617),
    E = n(495867),
    A = n(287809),
    f = n(129230),
    h = n(927813),
    I = n(824744),
    p = n(661191),
    m = n(125831),
    g = n(980504),
    T = n(652215),
    S = n(355097);
let N = new Map(),
    C = g.pD,
    O = new Map(),
    R = new Map(),
    L = new Set(),
    y = 0,
    D = 5 * h.A.Millis.SECOND,
    b = 5 * h.A.Millis.MINUTE,
    v = new l.A(D, b),
    P = null,
    M = 0,
    U = new Set(),
    w = new Map(),
    G = Date.UTC(2026, 5, 29),
    x = new c.A({
        computeBonus: () => 100,
        computeWeight: (e) => {
            if (e > s()().diff(G, "days")) return 0;
            let t = 1;
            return (
                e <= 3 ? (t = 100) : e <= 15 ? (t = 70) : e <= 30 ? (t = 50) : e <= 45 ? (t = 30) : e <= 80 && (t = 10),
                t
            );
        },
        lookupKey: (e) => e,
        afterCompute: () => {},
    }),
    k = [],
    F = !1,
    B = !1;
function V(e) {
    let { sound: t } = e,
        n = N.get(t.guildId),
        i = n?.findIndex((e) => e.soundId === t.soundId);
    null != n && null != i && -1 !== i
        ? ((n[i] = t), N.set(t.guildId, [...n]))
        : null != n && (n?.push(t), N.set(t.guildId, [...n]));
}
let H = r().debounce((e) => {
        u.dG.updateSetting({ volume: e });
    }, 1e3),
    j = r().debounce((e, t) => {
        f.default.track(T.HAw.UPDATE_SOUNDBOARD_SETTINGS, {
            volume: Math.round((0, I.M)(e)),
            location_stack: t,
            voice_guild_id: E.A.getGuildId() ?? null,
        });
    }, 1e3);
function W() {
    B = u.dG.getSetting()?.volume === 0;
}
function Y(e) {
    let t = e?.audioContextSettings?.user ?? {};
    for (let [e, n] of Object.entries(t)) n.soundboardMuted ? L.add(e) : L.delete(e);
    for (let e of L.keys()) null == t[e] && L.delete(e);
}
class K extends o.Ay.Store {
    static displayName = "SoundboardStore";
    initialize() {
        (this.waitFor(E.A, m.A, _.A, A.default), Y(_.A.settings), W());
    }
    getOverlaySerializedState() {
        return {
            soundboardSounds: Object.fromEntries(N),
            favoritedSoundIds: Array.from(U),
            localSoundboardMutes: Array.from(L),
        };
    }
    getSounds() {
        return N;
    }
    getSoundsForGuild(e) {
        return N.get(e);
    }
    getPremiumSounds() {
        return C;
    }
    getSound(e, t) {
        return (N.get(e) ?? []).find((e) => e.soundId === t);
    }
    getSoundById(e) {
        let t = Array.from(N.values())
            .flat()
            .find((t) => t.soundId === e);
        return null != t ? t : C.find((t) => t.soundId === e);
    }
    isFetchingSounds() {
        return 1 === M;
    }
    isFetchingDefaultSounds() {
        return 1 === y;
    }
    isFetching() {
        return this.isFetchingSounds() || this.isFetchingDefaultSounds();
    }
    shouldFetchDefaultSounds() {
        return 0 === y && (null == P || Date.now() >= P);
    }
    hasFetchedDefaultSounds() {
        return 2 === y;
    }
    isUserPlayingSounds(e) {
        let t = w.get(e);
        return null != t && t > 0;
    }
    isPlayingSound(e) {
        return null != R.get(e);
    }
    isFavoriteSound(e) {
        return U.has(e);
    }
    getFavorites() {
        return U;
    }
    getFrequentlyUsedSoundIds() {
        return x.frequently;
    }
    getTopSoundboardSoundsMetadata(e) {
        return O.get(e);
    }
    getTopSoundboardSoundIds(e) {
        if (null == e) return g.xL;
        let t = O.get(e),
            n = m.A.getTopSoundboardSoundIdsByGuildId(e);
        return t?.soundIds ?? n ?? g.xL;
    }
    hasPendingUsage() {
        return k.length > 0;
    }
    get playedSoundFrecencyWithoutFetchingLatest() {
        return x;
    }
    isLocalSoundboardMuted(e) {
        return L.has(e);
    }
    isSoundboardVolumeMuted() {
        return B;
    }
    hasHadOtherUserPlaySoundInSession() {
        return F;
    }
    hasFetchedAllSounds() {
        return 2 === M && 2 === y;
    }
    isFetchingAnySounds() {
        return 1 === M || 1 === y;
    }
}
let $ = new K(d.h, {
    LOGOUT: function () {
        (N.clear(),
            (C = g.pD),
            O.clear(),
            R.clear(),
            w.clear(),
            (F = !1),
            (M = 0),
            (y = 0),
            v.succeed(),
            (P = null),
            (B = !1),
            (k = []),
            x.overwriteHistory({}));
    },
    GUILD_SOUNDBOARD_FETCH: function () {
        M = 1;
    },
    GUILD_SOUNDBOARD_SOUND_CREATE: V,
    GUILD_SOUNDBOARD_SOUND_UPDATE: V,
    GUILD_SOUNDBOARD_SOUND_DELETE: function (e) {
        let { soundId: t, guildId: n } = e,
            i = N.get(n),
            r = i?.findIndex((e) => e.soundId === t);
        null == i || null == r || r < 0 || (i.splice(r, 1), N.set(n, [...i]));
    },
    GUILD_SOUNDBOARD_SOUND_PLAY_START: function (e) {
        let { soundId: t, userId: n } = e,
            i = (R.get(t) ?? 0) + 1,
            r = (w.get(n) ?? 0) + 1;
        (R.set(t, i), w.set(n, r), n !== A.default.getCurrentUser()?.id && (F = !0));
    },
    GUILD_SOUNDBOARD_SOUND_PLAY_END: function (e) {
        let { soundId: t, userId: n } = e,
            i = (R.get(t) ?? 0) - 1,
            r = (w.get(n) ?? 0) - 1;
        (i <= 0 ? R.delete(t) : R.set(t, i), r <= 0 ? w.delete(n) : w.set(n, r));
    },
    GUILD_SOUNDBOARD_SOUNDS_UPDATE: function (e) {
        let { guildId: t, soundboardSounds: n } = e;
        N.set(t, n);
    },
    USER_SOUNDBOARD_SET_VOLUME: function (e) {
        let { volume: t, location: n } = e,
            i = B;
        ((B = 0 === t), H(t), j(t, n), i !== B && H.flush());
    },
    SOUNDBOARD_TRACK_USAGE: function (e) {
        let { soundId: t } = e;
        (x.track(t), k.push({ key: t, timestamp: Date.now() }), x.compute());
    },
    VOICE_CHANNEL_SELECT: function () {
        (R.clear(), w.clear());
    },
    USER_SETTINGS_PROTO_UPDATE: function (e) {
        let { settings: t, wasSaved: n } = e,
            { type: i, proto: a } = t;
        switch (i) {
            case S.oD.FRECENCY_AND_FAVORITES_SETTINGS:
                ((U = new Set(a?.favoriteSoundboardSounds?.soundIds ?? [])),
                    n && (k = []),
                    a?.playedSoundFrecency != null &&
                        x.overwriteHistory(
                            r().mapValues(a.playedSoundFrecency.playedSounds ?? {}, (e) => ({
                                ...e,
                                recentUses: e.recentUses.map(Number).filter((e) => e > 0),
                            })),
                            k,
                        ));
                break;
            case S.oD.PRELOADED_USER_SETTINGS:
                (Y(a), W());
        }
    },
    SOUNDBOARD_FETCH_DEFAULT_SOUNDS: function () {
        y = 1;
    },
    SOUNDBOARD_FETCH_DEFAULT_SOUNDS_SUCCESS: function (e) {
        let { soundboardSounds: t, premiumSounds: n } = e;
        (N.set("0", t), (C = n), (y = 2), v.succeed(), (P = null));
    },
    SOUNDBOARD_FETCH_DEFAULT_SOUNDS_FAILURE: function () {
        ((y = 0), (P = Date.now() + v.fail()));
    },
    SOUNDBOARD_SOUNDS_RECEIVED: function (e) {
        let { updates: t } = e;
        (t.forEach((e) => {
            let { guildId: t, sounds: n } = e;
            N.set(t, n);
        }),
            (M = 2));
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        (N.delete(t.id), O.delete(t.id));
    },
    AUDIO_TOGGLE_LOCAL_SOUNDBOARD_MUTE: function (e) {
        let { userId: t } = e;
        L.has(t) ? L.delete(t) : L.add(t);
    },
    OVERLAY_INITIALIZE: function (e) {
        let { soundboardStoreState: t } = e;
        ((N = new Map(p.default.entries(t.soundboardSounds))),
            (U = new Set(t.favoritedSoundIds)),
            (L = new Set(t.localSoundboardMutes)));
    },
    TOP_SOUNDBOARD_SOUNDS_FETCH_SUCCESS: function (e) {
        let { guildId: t, topSoundsMetadata: n } = e;
        O.set(t, { soundIds: n.map((e) => e.soundId), topSoundsTTL: s()().add(1, "days").valueOf() });
    },
});
n.d(t, {}, { A: $ });
