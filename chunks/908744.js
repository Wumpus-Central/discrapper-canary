var i = n(855986),
    l = n(73153),
    r = n(155718),
    s = n(293432),
    a = n(734057),
    o = n(309010),
    u = n(446146),
    h = n(972150),
    d = n(652215);
function c(e) {
    null != e.stop ? e.stop() : e.media?.pause();
}
let m = new Map();
function E(e) {
    let t = m.get(e);
    (m.delete(e), null != t && c(t));
}
function f(e) {
    null == e.target ? E(e.id) : (m.set(e.id, { ...e, playing: !1, retained: !1 }), c(e));
}
function p() {
    if (0 === m.size) return !1;
    for (let e of m.keys()) E(e);
}
function S(e) {
    let t = !1;
    for (let n of m.values()) e(n) && (E(n.id), (t = !0));
    return t;
}
function g(e) {
    let { channel: t } = e;
    return S((e) => e.channelId === t.id || e.parentId === t.id);
}
class _ extends i.Ay.Store {
    initialize() {
        this.waitFor(a.A, s.A, o.Ay);
    }
    static displayName = "AttachmentMediaHostStore";
    getSession(e) {
        return m.get(e);
    }
    getSessionIds() {
        return [...m.keys()];
    }
}
let I = new _(l.h, {
    MEDIA_PIP_SESSION_REGISTER: function (e) {
        let { session: t } = e;
        if (null != t.target && t.target.ownerDocument !== document) return !1;
        let n = m.get(t.id),
            i = n?.node ?? new u.M(),
            l = null == n ? a.A.getChannel(t.channelId) : null;
        m.set(t.id, {
            ...n,
            playing: n?.playing ?? !1,
            node: i,
            ...(null != l && { guildId: l.guild_id, parentId: l.parent_id }),
            ...t,
        });
    },
    MEDIA_PIP_SESSION_DETACH: function (e) {
        let { id: t, target: n } = e,
            i = m.get(t);
        if (i?.target !== n) return !1;
        if (s.A.getWindowOpen(d.MLl.CHANNEL_CALL_POPOUT)) {
            let e = o.Ay.getVoiceChannelId(),
                n = null != e ? a.A.getChannel(e) : null;
            if (n?.guild_id != null && t.startsWith(`chat:${n.id}:`)) return void E(t);
        }
        if (i.playing || i.retained) {
            let e = h.BC.isFrozen(i.node.element);
            (!e && n.contains(i.node.element) && i.node.park(),
                m.set(t, { ...i, target: null, retained: i.retained || e }));
        } else E(t);
    },
    MEDIA_PIP_SESSION_RETAIN: function (e) {
        let { id: t } = e,
            n = m.get(t);
        if (null == n) return !1;
        for (let e of m.values())
            e.id !== t && e.retained && (null == e.target ? E(e.id) : m.set(e.id, { ...e, retained: !1 }));
        m.set(t, { ...n, retained: !0 });
    },
    MEDIA_PIP_SESSION_RESEAT: function (e) {
        let { id: t } = e,
            n = m.get(t);
        if (!n?.retained) return !1;
        m.set(t, { ...n, retained: !1 });
    },
    MEDIA_PIP_SESSION_CLOSE: function (e) {
        let { id: t } = e,
            n = m.get(t);
        if (null == n) return !1;
        f(n);
    },
    MEDIA_PIP_SESSION_LAYOUT_UPDATE: function (e) {
        let { id: t, layout: n } = e,
            i = m.get(t);
        if (null == i) return !1;
        m.set(t, { ...i, layout: n });
    },
    MEDIA_PIP_SESSION_STOP_UPDATE: function (e) {
        let { id: t, stop: n } = e,
            i = m.get(t);
        return (null != i && (i.stop = n), !1);
    },
    MEDIA_PIP_SESSION_PLAYBACK_UPDATE: function (e) {
        let { id: t, media: n, playing: i } = e,
            l = m.get(t);
        if (null == l) return !1;
        if ((m.set(t, { ...l, media: n, playing: i }), i))
            for (let e of m.values()) e.id !== t && (e.playing || e.retained) && f(e);
        else null != l.target || l.retained || E(t);
    },
    MEDIA_PIP_SESSIONS_CLEAR: p,
    MESSAGE_DELETE: function (e) {
        let { id: t } = e;
        return S((e) => e.messageId === t);
    },
    MESSAGE_DELETE_BULK: function (e) {
        let { ids: t } = e;
        return S((e) => t.includes(e.messageId));
    },
    MESSAGE_UPDATE: function (e) {
        let { message: t } = e;
        return S(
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
                                            (t.type === r.I5.MEDIA_GALLERY && t.items.some((e) => e.media.url === n)) ||
                                            ("components" in t && Array.isArray(t.components) && e(t.components, n)),
                                    );
                                })(t.components, i)
                            );
                    }
                })(e.source, t),
        );
    },
    CHANNEL_CALL_POPOUT_WINDOW_OPEN: function (e) {
        let { channel: t } = e,
            n = !1;
        for (let e of m.values()) e.id.startsWith(`chat:${t.id}:`) && null == e.target && (f(e), (n = !0));
        return n;
    },
    CHANNEL_DELETE: g,
    THREAD_DELETE: g,
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        return (!("unavailable" in t) || !0 !== t.unavailable) && S((e) => e.guildId === t.id);
    },
    LOGOUT: p,
});
n.d(t, {}, { A: I });
