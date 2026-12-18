n(205816);
var i = n(435558),
    r = n.n(i),
    a = n(61090),
    s = n(855986),
    l = n(73153),
    o = n(723176),
    d = n(154049),
    u = n(531743),
    c = n(453001),
    _ = n(736400),
    E = n(311016),
    f = n(626584),
    A = n(648787),
    h = n(95701),
    I = n(403362),
    p = n(661191),
    m = n(46653),
    g = n(71393),
    T = n(287809),
    S = n(652215),
    N = n(746080);
let C = new f.A("ChannelStore"),
    O = {},
    R = {},
    y = {},
    L = {},
    b = null,
    D = {},
    v = {},
    P = {},
    M = 0,
    U = {},
    w = {},
    G = new Set(),
    x = {},
    k = 0,
    F = {},
    B = 0,
    V = 0;
class H {
    static loadAllMissingChannels() {
        let e = g.A.getGuildIds().filter((e) => !G.has(e));
        return this.loadGuildIds(e);
    }
    static loadGuildFromChannelId(e) {
        return null == e ? null : H.loadGuildIds([K(e)?.guild_id]);
    }
    static loadGuildIds(e) {
        let t = e.filter(I.Vq);
        if (0 === t.length) return null;
        let n = o.A.database();
        if (null == n || !t.some((e) => !G.has(e))) return null;
        let i = k;
        return (0, d.ES)("loadChannels", async () => {
            let e = t
                    .map((e) => {
                        if (G.has(e)) return null;
                        if (null != x[e]) return (C.fileOnly(`Skipping loading ${e} because a load is pending`), null);
                        let t = u.A.getAsync(n, e).then(
                            (t) => (
                                C.fileOnly(`Lazy loaded channels for ${e} #:${t.length}`),
                                { guildId: e, channels: t }
                            ),
                        );
                        return ((x[e] = t), { guildId: e, promise: t });
                    })
                    .filter(I.Vq),
                r = e.map((e) => e.promise);
            try {
                let t = await Promise.all(r);
                if (k !== i)
                    return (
                        C.fileOnly("lastResetTime has changed, skipping loads for " + e.map((e) => e.guildId)), null
                    );
                let n = t.filter((e) => !G.has(e.guildId));
                await l.h.dispatch({ type: "LOAD_CHANNELS", channels: n });
            } catch (t) {
                for (let n of (C.error("Failed to load channels from disk for " + e.map((e) => e.guildId), t), e))
                    delete x[n.guildId];
                throw t;
            }
            return null;
        });
    }
}
function j(e, t, n) {
    if (null == e || "null" === e || G.has(e) || (0 === t && c.A.hasGuild(e))) return;
    let i = o.A.database();
    if (null == i) return;
    C.verbose(`hydrating guild (guild: ${e}, trace: ${n})`);
    let r = (0, d.Ek)(`ensureGuildLoaded(${e})`, () => u.A.getSync(i, e), "ensureGuildLoaded");
    if (null == r) {
        (G.add(e), c.A.restored(e), C.log(`load returned null; early returning (guild: ${e}, database: ${i})`));
        return;
    }
    let [s, l] = r;
    for (let n of ((0, _.Ay)(s),
    0 !== t && (V += 1),
    G.add(e),
    c.A.restored(e),
    a.A.mark("\u2757", `loaded guild channels (guild: ${e})`, l),
    s))
        Object.hasOwn(R, n.id) || Q((0, h.oh)(n));
    C.verbose(`hydration complete (guild: ${e}, channels: ${s.length}, guilds_loaded: ${V})`);
}
function W(e, t, n) {
    if (!Object.hasOwn(R, e) && !Object.hasOwn(L, e) && !Object.hasOwn(D, e) && !Object.hasOwn(w, e) && 1 === t) {
        let i = c.A.getBasicChannel(e);
        i?.guild_id != null && j(i.guild_id, t, n);
    }
}
function Y(e) {
    if ((C.fileOnly(`Deleting guild channels for ${e}`), null != y[e])) {
        for (let t of p.default.keys(y[e])) delete R[t];
        delete y[e];
    }
    null != v[e] && delete v[e];
}
function K(e) {
    return (W(e, 0, "getBasicChannel"), R[e] ?? L[e] ?? D[e] ?? w[e] ?? c.A.getBasicChannel(e));
}
function $(e) {
    return (W(e, 1, "getChannel"), R[e] ?? L[e] ?? D[e] ?? w[e] ?? F[e]);
}
function z(e) {
    if (e.isPrivate()) {
        if (e.hasFlag(N.lx.UNLISTED)) {
            F[e.id] = e;
            return;
        }
        (delete F[e.id], X(e));
    } else e.isThread() ? q(e) : h.uL.has(e.type) && Q(e);
}
function X(e) {
    if (null != e.recipients.find((e) => (0, E.A)(e))) return !1;
    ((L[e.id] = e), e.type === S.rbe.DM && (P[e.getRecipientId()] = e.id), (M += 1));
}
function q(e) {
    let t = R[e.parent_id];
    ((D[e.id] = e.merge({ nsfw: t?.isNSFW() === !0, parentChannelThreadType: t?.type })),
        e.isScheduledForDeletion() && l.h.dispatch({ type: "THREAD_DELETE", channel: e }));
}
function Q(e) {
    let { id: t, guild_id: n } = e;
    ((R[t] = e),
        (y[n] = y[n] ?? {}),
        (y[n][t] = e),
        (U[n] = (U[n] ?? 0) + 1),
        null != e.linkedLobby ? ((v[n] = v[n] ?? {}), (v[n][t] = e)) : delete v[n]?.[t]);
}
function J(e) {
    let { id: t, channels: n, threads: i } = e;
    switch (n.op) {
        case "full_sync":
            for (let e of (C.fileOnly(`ConnectionOpen contained full channels for ${t} #:${n.items.length}`),
            Y(t),
            G.add(t),
            c.A.restored(t),
            n.items))
                Q(e);
            break;
        case "update":
            for (let e of ((n.writes.length > 0 || n.deletes.length > 0) && c.A.invalidate(t), n.deletes)) et(R[e]);
            for (let e of n.writes) Q(e);
    }
    if (null != i) for (let e of i) q(e);
}
function Z(e) {
    if (!h.A_.has(e.channel.type)) return !1;
    let t = $(e.channel.id);
    z((t = null == t ? e.channel : t.merge({ ...e.channel.toJS(), bitrate: e.channel.bitrate ?? t.bitrate })));
}
function ee(e) {
    let { threads: t } = e;
    t.forEach((e) => {
        h.A_.has(e.type) && z((0, h.UE)(e));
    });
}
function et(e) {
    if (null == e) return;
    let t = e.guild_id;
    (e.id in L && delete L[e.id],
        e.id in R && delete R[e.id],
        e.id in D && delete D[e.id],
        null != t &&
            (null != y[t] && e.id in y[t] && delete y[t][e.id], null != v[t] && e.id in v[t] && delete v[t][e.id]),
        null == e.guild_id || h.Le.has(e.type)
            ? (0, h.Gw)(e.type) && (M += 1)
            : (U[e.guild_id] = (U[e.guild_id] ?? 0) + 1));
}
function en(e) {
    let { channel: t } = e,
        n = R[t.id] ?? L[t.id] ?? D[t.id];
    if (null == n) return !1;
    (et(n),
        (function (e) {
            if ("basicPermissions" in e || e.type !== S.rbe.DM) return;
            let t = e.getRecipientId();
            P[t] === e.id && delete P[t];
        })(n));
}
function ei(e) {
    let { messages: t } = e;
    for (let e of t) null != e.thread && !(e.thread.id in D) && h.A_.has(e.thread.type) && q((0, h.UE)(e.thread));
}
function er(e) {
    let { data: t } = e;
    t.forEach((e) => {
        let { messages: t, threads: n, channels: i } = e;
        (t.forEach((e) => {
            e.forEach((e) => {
                ea(e.thread);
            });
        }),
            n.forEach(ea),
            i.forEach((e) => {
                let t = (0, h.UE)(e),
                    n = null != $(e.id),
                    i = null != F[e.id];
                t.isPrivate() && (!n || i) ? (F[t.id] = t) : n || z(t);
            }));
    });
}
function ea(e) {
    null != e && !(e.id in D) && h.A_.has(e.type) && q((0, h.UE)(e));
}
function es() {
    for (let e of ((w = {}), (0, A.VK)()))
        if (e.availability.isAvailable()) for (let t of e.channels.getCategoryRecords()) w[t.id] = t;
}
class el extends s.Ay.Store {
    static displayName = "ChannelStore";
    initialize() {
        (this.waitFor(m.default, c.A, g.A, T.default), this.syncWith((0, A.IY)(), es));
    }
    hasChannel(e) {
        return null != K(e);
    }
    getBasicChannel(e) {
        if (null != e) return K(e);
    }
    getChannel(e) {
        if (null != e) return $(e);
    }
    loadAllGuildAndPrivateChannelsFromDisk() {
        for (let e of g.A.getGuildIds()) j(e, 1, "loadAllGuildAndPrivateChannelsFromDisk");
        return { ...R, ...L };
    }
    getChannelIds(e) {
        return (j(e, 0, "getChannelIds"), null == e)
            ? p.default.keys(L)
            : p.default.keys(c.A.getGuildBasicChannels(e) ?? y[e] ?? O);
    }
    getMutablePrivateChannels() {
        return L;
    }
    getMutableBasicGuildChannelsForGuild(e) {
        return (j(e, 0, "getMutableBasicGuildChannelsForGuild"), c.A.getGuildBasicChannels(e) ?? y[e] ?? O);
    }
    getMutableGuildChannelsForGuild(e) {
        return (j(e, 1, "getMutableGuildChannelsForGuild"), y[e] ?? O);
    }
    getSortedLinkedChannelsForGuild(e) {
        return r()
            .values(v[e] ?? O)
            .sort((e, t) => p.default.compare(e.id, t.id));
    }
    getSortedPrivateChannels() {
        return r()(L)
            .values()
            .sort((e, t) => p.default.compare(e.lastMessageId, t.lastMessageId))
            .reverse()
            .value();
    }
    getDMFromUserId(e) {
        if (null != e) return P[e];
    }
    getDMChannelFromUserId(e) {
        if (null != e) return this.getChannel(P[e]);
    }
    getMutableDMsByUserIds() {
        return P;
    }
    getDMUserIds() {
        return p.default.keys(P);
    }
    getPrivateChannelsVersion() {
        return M;
    }
    getGuildChannelsVersion(e) {
        return U[e] ?? 0;
    }
    getAllThreadsForParent(e) {
        return r()
            .values(D)
            .filter((t) => t.parent_id === e);
    }
    getAllThreadsForGuild(e) {
        return r()
            .values(D)
            .filter((t) => t.guild_id === e);
    }
    getInitialOverlayState() {
        return { ...R, ...L, ...D };
    }
    getDebugInfo() {
        return {
            loadedGuildIds: Array.from(G).sort(p.default.compare),
            pendingGuildLoads: Object.keys(x).sort(p.default.compare),
            guildSizes: Object.keys(y)
                .sort(p.default.compare)
                .map((e) => `${e}: ${eo(e)}`),
        };
    }
}
function eo(e) {
    return null == y[e] ? null : Object.keys(y[e]).length;
}
let ed = new el(l.h, {
    BACKGROUND_SYNC: function (e) {
        let { guilds: t } = e,
            n = y;
        ((R = {}),
            (y = {}),
            (U = {}),
            (v = {}),
            t.forEach((e) => {
                if ("unavailable" === e.data_mode)
                    (C.fileOnly(`Restoring guild channels b/c unavailable in bg sync, for ${e.id} #:${eo(e.id)}`),
                        r().forEach(n[e.id], Q));
                else if ("partial" === e.data_mode) {
                    (C.fileOnly(`Restoring guild channels b/c partial in bg sync, for ${e.id} #:${eo(e.id)}`),
                        r().forEach(n[e.id], Q));
                    let t = e.partial_updates.deleted_channel_ids ?? [];
                    (t.length > 0 && (j(e.id, 1, "handleBackgroundSync"), t.forEach((e) => et(R[e]))),
                        e.partial_updates.channels?.forEach((t) => Q((0, h.UE)(t, e.id))));
                } else
                    (C.fileOnly(`BG sync contained full channels for ${e.id} #:${e.channels.length}`),
                        Y(e.id),
                        G.add(e.id),
                        c.A.restored(e.id),
                        e.channels.forEach((t) => Q((0, h.UE)(t, e.id))));
            }));
    },
    CACHE_LOADED_LAZY: function (e) {
        for (let [t, n] of ((B = Math.max(B, e.guilds.length)), e.guildChannels))
            for (let e of (C.fileOnly(`Lazy cache contained full guild channels for ${t} #:${n.length}`), G.add(t), n))
                z((0, h.oh)(e));
    },
    CACHE_LOADED: function (e) {
        B = Math.max(B, e.guilds.length);
        let { privateChannels: t, initialGuildChannels: n } = e;
        for (let e of [t, n]) for (let t of e) z((0, _.n2)((0, h.oh)(t)));
        let i = n[0]?.guild_id;
        null != i && (C.fileOnly(`Early cache contained full guild channels for ${i}`), G.add(i));
    },
    CHANNEL_CREATE: function (e) {
        z(e.channel);
    },
    CHANNEL_DELETE: en,
    CHANNEL_RECIPIENT_ADD: function (e) {
        let t = $(e.channelId),
            n = m.default.getId();
        return !!t?.isPrivate() && (z(t.addRecipient(e.user.id, e.nick, n)), !0);
    },
    CHANNEL_RECIPIENT_REMOVE: function (e) {
        let t = $(e.channelId);
        return !!t?.isPrivate() && (z(t.removeRecipient(e.user.id)), !0);
    },
    CHANNEL_UPDATES: function (e) {
        let t = e.channels.some((e) => {
            let t = $(e.id);
            return e.isNSFW() !== t?.isNSFW() || e.type !== t?.type;
        });
        for (let t of e.channels) z(t);
        t && Object.values(D).forEach((e) => z(e));
    },
    CONNECTION_OPEN_SUPPLEMENTAL: function (e) {
        let { lazyPrivateChannels: t } = e;
        (null != b && ((L = {}), b.forEach(X)), t.forEach(X));
    },
    CONNECTION_OPEN: function (e) {
        let t = y;
        for (let n of ((P = {}),
        (R = {}),
        (y = {}),
        (v = {}),
        (D = {}),
        (U = {}),
        (F = {}),
        (x = {}),
        (k = Date.now()),
        (b = e.initialPrivateChannels),
        e.initialPrivateChannels.forEach(X),
        e.guilds))
            ("partial" === n.dataMode &&
                (r().forEach(t[n.id], Q), C.fileOnly(`Restoring guild channels for ${n.id} #:${eo(n.id)}`)),
                J(n));
        es();
    },
    CHANNEL_PERMISSIONS_PUT_OVERWRITE_SUCCESS: function (e) {
        let { channelId: t, overwrite: n } = e,
            i = $(t);
        if (null == i) return !1;
        z(i.set("permissionOverwrites", { ...i.permissionOverwrites, [n.id]: n }));
    },
    CHANNEL_PERMISSIONS_DELETE_OVERWRITE_SUCCESS: function (e) {
        let { channelId: t, overwriteId: n } = e,
            i = $(t);
        if (null == i) return !1;
        let r = { ...i.permissionOverwrites };
        (delete r[n], z(i.set("permissionOverwrites", r)));
    },
    GUILD_CREATE: function (e) {
        J(e.guild);
    },
    GUILD_DELETE: function (e) {
        (C.fileOnly(`GuildDelete of ${e.guild.id}`), Y(e.guild.id), G.delete(e.guild.id), c.A.invalidate(e.guild.id));
    },
    LOAD_ARCHIVED_THREADS_SUCCESS: ee,
    LOAD_CHANNELS: function (e) {
        for (let { guildId: t, channels: n } of e.channels)
            for (let e of (C.fileOnly(`Lazy loaded guild channels for ${t}`),
            (0, _.Ay)(n),
            G.add(t),
            c.A.restored(t),
            n))
                Object.hasOwn(R, e.id) || Q((0, h.oh)(e));
        return !1;
    },
    LOAD_MESSAGES_AROUND_SUCCESS: ei,
    LOAD_MESSAGES_SUCCESS: ei,
    LOAD_THREADS_SUCCESS: ee,
    LOGOUT: function () {
        (C.fileOnly("initializeClear()"),
            (P = {}),
            (R = {}),
            (y = {}),
            (U = {}),
            (v = {}),
            (L = {}),
            (F = {}),
            (D = {}),
            (G = new Set()),
            (x = {}),
            (k = Date.now()));
    },
    OVERLAY_INITIALIZE: function (e) {
        for (let t of e.channels) z((0, _.n2)((0, h.oh)(t)));
    },
    SEARCH_MESSAGES_SUCCESS: er,
    MOD_VIEW_SEARCH_MESSAGES_SUCCESS: er,
    THREAD_CREATE: Z,
    THREAD_DELETE: en,
    THREAD_LIST_SYNC: function (e) {
        let { threads: t } = e;
        t.forEach((e) => {
            h.A_.has(e.type) && z(e);
        });
    },
    THREAD_UPDATE: Z,
});
n.d(t, {}, { A: ed, D: H });
