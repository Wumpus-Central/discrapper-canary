var i = n(158390),
    r = n(73153),
    a = n(439372),
    s = n(734057),
    l = n(217366),
    o = n(309010),
    d = n(661191),
    u = n(181041),
    c = n(828488),
    _ = n(461207),
    E = n(856896),
    f = n(575279);
class A extends a.A {
    visibleTopMessageId = null;
    reconnectChannelId = null;
    backoffStateByChannel = new Map();
    actions = {
        CHANNEL_SELECT: () => {
            ((this.visibleTopMessageId = null), (this.reconnectChannelId = null));
        },
        UPDATE_VISIBLE_MESSAGES: (e) => {
            let { channelId: t, topVisibleMessage: n } = e,
                i = o.Ay.getChannelId();
            if (null == i || i !== t) return;
            let r = s.A.getChannel(i)?.guild_id;
            if (null == r || !(0, c.Lc)(r, "visible_messages")) return;
            let a = this.visibleTopMessageId !== n;
            ((this.visibleTopMessageId = n ?? null),
                this.isBackoffPending(i) ||
                    ((a || (null == n && this.hasMoreConversations(i, "after"))) && this.fetchForViewport(i, r, a)));
        },
        LOAD_MESSAGES_SUCCESS: (e) => {
            let { channelId: t } = e;
            if (t !== this.reconnectChannelId || t !== o.Ay.getChannelId()) return;
            this.reconnectChannelId = null;
            let n = s.A.getChannel(t)?.guild_id;
            null == n ||
                !(0, c.Lc)(n, "connection_open") ||
                this.isBackoffPending(t) ||
                this.fetchForViewport(t, n, !0);
        },
        CHANNEL_CONVERSATIONS_FETCH_SUCCESS: (e) => {
            let { channelId: t } = e;
            this.clearBackoff(t);
        },
        CHANNEL_CONVERSATIONS_FETCH_FAILURE: (e) => {
            let { channelId: t } = e;
            this.armBackoff(t);
        },
        CHANNEL_DELETE: (e) => {
            let { channel: t } = e;
            this.clearBackoff(t.id);
        },
        LOGOUT: () => this.reset(),
    };
    handleConnectionOpen = () => {
        let e = this.visibleTopMessageId;
        (this.reset(), (this.visibleTopMessageId = e), (this.reconnectChannelId = o.Ay.getChannelId() ?? null));
    };
    _initialize() {
        r.h.subscribe("CONNECTION_OPEN", this.handleConnectionOpen);
    }
    _terminate() {
        (r.h.unsubscribe("CONNECTION_OPEN", this.handleConnectionOpen), this.reset());
    }
    fetchForViewport(e, t, n) {
        let i = I(e),
            r = this.hasMoreConversations(e, "before"),
            a = this.hasMoreConversations(e, "after");
        if (null == i || (0 === i.length && a))
            return void (0, E.WF)({
                channelId: e,
                guildId: t,
                direction: null == this.visibleTopMessageId ? "before" : "around",
                anchor: this.visibleTopMessageId,
                limit: 25,
                isJump: !0,
            });
        let s = this.visibleTopMessageId ?? l.Ay.lastMessageId(e);
        if (null == s || null == i || 0 === i.length) return;
        let o = null == this.visibleTopMessageId;
        if (this.isAnchorOutsideBuffer(i, s) && (!o || n))
            return void (0, E.WF)({ channelId: e, guildId: t, direction: "around", anchor: s, limit: 25, isJump: !0 });
        if (o) {
            a && (0, E.WF)({ channelId: e, guildId: t, direction: "after", anchor: i[i.length - 1].id, limit: 25 });
            return;
        }
        let { above: d, below: u } = this.countBuffer(e, s);
        d < 10 && u < 10 && r && a
            ? (0, E.WF)({ channelId: e, guildId: t, direction: "around", anchor: s, limit: 25 })
            : d < 10 && r
              ? (0, E.WF)({ channelId: e, guildId: t, direction: "before", anchor: i[0].id, limit: 25 })
              : u < 10 &&
                a &&
                (0, E.WF)({ channelId: e, guildId: t, direction: "after", anchor: i[i.length - 1].id, limit: 25 });
    }
    hasMoreConversations(e, t) {
        let n = u.A.getEdgeMarker(e, t);
        return "before" === t ? null == n : null == n || Date.now() - n > f.sE;
    }
    isBackoffPending(e) {
        return this.backoffStateByChannel.get(e)?.backoff.pending ?? !1;
    }
    getOrCreateBackoffState(e) {
        let t = this.backoffStateByChannel.get(e);
        return (
            null == t &&
                ((t = { backoff: new i.A(2e3, 18e4), retry: () => this.retryAfterBackoff(e) }),
                this.backoffStateByChannel.set(e, t)),
            t
        );
    }
    armBackoff(e) {
        let { backoff: t, retry: n } = this.getOrCreateBackoffState(e);
        t.fail(n);
    }
    clearBackoff(e) {
        (this.backoffStateByChannel.get(e)?.backoff.cancel(), this.backoffStateByChannel.delete(e));
    }
    retryAfterBackoff(e) {
        if (o.Ay.getChannelId() !== e) return;
        let t = s.A.getChannel(e)?.guild_id;
        null != t && (0, c.Lc)(t, "backoff_retry") && this.fetchForViewport(e, t, !0);
    }
    reset() {
        for (let { backoff: e } of ((this.visibleTopMessageId = null),
        (this.reconnectChannelId = null),
        this.backoffStateByChannel.values()))
            e.cancel();
        this.backoffStateByChannel.clear();
    }
    isAnchorOutsideBuffer(e, t) {
        let n = e[0],
            i = e[e.length - 1];
        return 0 > d.default.compare(t, n.startMessageId) || d.default.compare(t, i.endMessageId) > 0;
    }
    countBuffer(e, t) {
        let n = I(e);
        if (null == n) return { above: 0, below: 0 };
        let i = 0,
            r = 0;
        for (let e of n) {
            let n = d.default.compare(e.startMessageId, t);
            n < 0 ? i++ : n > 0 && r++;
        }
        return { above: i, below: r };
    }
}
let h = new A();
function I(e) {
    let t = u.A.getConversationIds(e);
    return null == t
        ? null
        : t.flatMap((e) => {
              let t = _.A.getConversation(e);
              return null == t ? [] : [t];
          });
}
n.d(t, {}, { A: h });
