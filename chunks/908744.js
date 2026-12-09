var i = n(855986),
    s = n(73153),
    l = n(155718),
    r = n(734057),
    a = n(446146),
    o = n(972150);
function u(e) {
    null != e.stop ? e.stop() : e.media?.pause();
}
let h = new Map();
function c(e) {
    let t = h.get(e);
    (h.delete(e), null != t && u(t));
}
function d(e) {
    null == e.target ? c(e.id) : (h.set(e.id, { ...e, playing: !1, retained: !1 }), u(e));
}
function m() {
    if (0 === h.size) return !1;
    for (let e of h.keys()) c(e);
}
function E(e) {
    let t = !1;
    for (let n of h.values()) e(n) && (c(n.id), (t = !0));
    return t;
}
function p(e) {
    let { channel: t } = e;
    return E((e) => e.channelId === t.id || e.parentId === t.id);
}
class f extends i.Ay.Store {
    initialize() {
        this.waitFor(r.A);
    }
    static displayName = "AttachmentMediaHostStore";
    getSession(e) {
        return h.get(e);
    }
    getSessionIds() {
        return [...h.keys()];
    }
}
let S = new f(s.h, {
    MEDIA_PIP_SESSION_REGISTER: function (e) {
        let { session: t } = e,
            n = h.get(t.id),
            i = n?.node ?? new a.M(),
            s = null == n ? r.A.getChannel(t.channelId) : null;
        h.set(t.id, {
            ...n,
            playing: n?.playing ?? !1,
            node: i,
            ...(null != s && { guildId: s.guild_id, parentId: s.parent_id }),
            ...t,
        });
    },
    MEDIA_PIP_SESSION_DETACH: function (e) {
        let { id: t, target: n } = e,
            i = h.get(t);
        if (i?.target !== n) return !1;
        if (i.playing || i.retained) {
            let e = o.BC.isFrozen(i.node.element);
            (!e && n.contains(i.node.element) && i.node.park(),
                h.set(t, { ...i, target: null, retained: i.retained || e }));
        } else c(t);
    },
    MEDIA_PIP_SESSION_RETAIN: function (e) {
        let { id: t } = e,
            n = h.get(t);
        if (null == n) return !1;
        for (let e of h.values())
            e.id !== t && e.retained && (null == e.target ? c(e.id) : h.set(e.id, { ...e, retained: !1 }));
        h.set(t, { ...n, retained: !0 });
    },
    MEDIA_PIP_SESSION_RESEAT: function (e) {
        let { id: t } = e,
            n = h.get(t);
        if (!n?.retained) return !1;
        h.set(t, { ...n, retained: !1 });
    },
    MEDIA_PIP_SESSION_CLOSE: function (e) {
        let { id: t } = e,
            n = h.get(t);
        if (null == n) return !1;
        d(n);
    },
    MEDIA_PIP_SESSION_LAYOUT_UPDATE: function (e) {
        let { id: t, layout: n } = e,
            i = h.get(t);
        if (null == i) return !1;
        h.set(t, { ...i, layout: n });
    },
    MEDIA_PIP_SESSION_STOP_UPDATE: function (e) {
        let { id: t, stop: n } = e,
            i = h.get(t);
        return (null != i && (i.stop = n), !1);
    },
    MEDIA_PIP_SESSION_PLAYBACK_UPDATE: function (e) {
        let { id: t, media: n, playing: i } = e,
            s = h.get(t);
        if (null == s) return !1;
        if ((h.set(t, { ...s, media: n, playing: i }), i))
            for (let e of h.values()) e.id !== t && (e.playing || e.retained) && d(e);
        else null != s.target || s.retained || c(t);
    },
    MEDIA_PIP_SESSIONS_CLEAR: m,
    MESSAGE_DELETE: function (e) {
        let { id: t } = e;
        return E((e) => e.messageId === t);
    },
    MESSAGE_DELETE_BULK: function (e) {
        let { ids: t } = e;
        return E((e) => t.includes(e.messageId));
    },
    MESSAGE_UPDATE: function (e) {
        let { message: t } = e;
        return E(
            (e) =>
                e.messageId === t.id &&
                (function (e, t) {
                    let { kind: n, key: i } = e;
                    switch (n) {
                        case "attachment":
                            return null != t.attachments && !t.attachments.some((e) => e.id === i);
                        case "embed":
                            return null != t.embeds && !t.embeds.some((e) => e.url === i);
                        case "gallery":
                            return (
                                null != t.components &&
                                !(function e(t, n) {
                                    return t.some(
                                        (t) =>
                                            (t.type === l.I5.MEDIA_GALLERY && t.items.some((e) => e.media.url === n)) ||
                                            ("components" in t && Array.isArray(t.components) && e(t.components, n)),
                                    );
                                })(t.components, i)
                            );
                    }
                })(e.source, t),
        );
    },
    CHANNEL_DELETE: p,
    THREAD_DELETE: p,
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        return (!("unavailable" in t) || !0 !== t.unavailable) && E((e) => e.guildId === t.id);
    },
    LOGOUT: m,
});
n.d(t, {}, { A: S });
