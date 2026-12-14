(n.d(t, { A: () => g }), n(321073), n(775443), n(667532));
var i = n(435558),
    r = n.n(i),
    a = n(56562),
    s = n(640631),
    l = n(626584),
    o = n(432005),
    d = n(661191),
    c = n(636889);
let u = (0, n(945810).mj)({
    name: "2026-04-ensure-received-messages-added-in-order",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var _ = n(652215);
let E = new l.A("ChannelMessages");
function A(e) {
    return e.state === _.cmJ.SENDING || e.state === _.cmJ.SEND_FAILED;
}
function f() {
    return u.getConfig({ location: "receiveMessage" }).enabled;
}
function h(e) {
    return A(e) || e.author?.id === "1";
}
function I(e, t) {
    let n,
        i = e.get(t.id);
    return null == i ||
        ((n = null != i.editedTimestamp ? +i.editedTimestamp : 0),
        (null != t.edited_timestamp ? +new Date(t.edited_timestamp) : 0) > n ||
            i.embeds.length < (t.embeds?.length ?? 0) ||
            i.content !== t.content) ||
        e.cached
        ? (0, o.rh)(t)
        : i;
}
class p {
    _messages;
    _map;
    _wasAtEdge;
    _isCacheBefore;
    constructor(e) {
        ((this._messages = []), (this._map = {}), (this._wasAtEdge = !1), (this._isCacheBefore = e));
    }
    clone() {
        let e = new p(this._isCacheBefore);
        return ((e._map = { ...this._map }), (e._messages = [...this._messages]), (e._wasAtEdge = this._wasAtEdge), e);
    }
    get wasAtEdge() {
        return this._wasAtEdge;
    }
    set wasAtEdge(e) {
        this._wasAtEdge = e;
    }
    get length() {
        return this._messages.length;
    }
    clear() {
        ((this._map = {}), (this._messages = []), (this._wasAtEdge = !1));
    }
    remove(e) {
        ((this._messages = r().filter(this._messages, (t) => {
            let { id: n } = t;
            return n !== e;
        })),
            delete this._map[e]);
    }
    removeMany(e) {
        (r().each(e, (e) => {
            delete this._map[e];
        }),
            (this._messages = this._messages.filter((t) => -1 === e.indexOf(t.id))));
    }
    replace(e, t) {
        let n = this._map[e];
        null != n && (delete this._map[e], (this._map[t.id] = t), (this._messages[this._messages.indexOf(n)] = t));
    }
    update(e, t) {
        let n = this._map[e];
        if (null == n) return;
        let i = t(n);
        ((this._map[n.id] = i), (this._messages[this._messages.indexOf(n)] = i));
    }
    has(e) {
        return null != this._map[e];
    }
    get(e) {
        return this._map[e];
    }
    forEach(e, t) {
        this._messages.forEach(e, t);
    }
    cache(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if ((0 === this.length && (this._wasAtEdge = t), this._messages.length + e.length > 150)) {
            if (((this._wasAtEdge = !1), e.length > 150)) {
                (this._isCacheBefore ? (this._messages = e.slice(e.length - 150)) : (this._messages = e.slice(0, 150)),
                    (this._map = {}),
                    this._messages.forEach((e) => (this._map[e.id] = e)));
                return;
            }
            let t = 150 - e.length;
            this._isCacheBefore
                ? (this._messages = this._messages.slice(Math.max(this._messages.length - t, 0)))
                : (this._messages = this._messages.slice(0, t));
        }
        ((this._messages = this._isCacheBefore ? [...this._messages, ...e] : [...e, ...this._messages]),
            (this._map = {}),
            this._messages.forEach((e) => (this._map[e.id] = e)));
    }
    extractAll() {
        let e = this._messages;
        return ((this._messages = []), (this._map = {}), e);
    }
    extract(e) {
        let t;
        if (this._isCacheBefore) {
            let n = Math.max(this.length - e, 0),
                i = this.length;
            ((t = this._messages.slice(n, i)), this._messages.splice(n));
        } else {
            let n = Math.min(e, this.length);
            ((t = this._messages.slice(0, n)), this._messages.splice(0, e));
        }
        return (t.forEach((e) => delete this._map[e.id]), t);
    }
}
class m {
    channelId;
    ready = !1;
    cacheLoadSequenceId = 0;
    membershipVersion = {};
    cached = !1;
    jumpType = a.vx.ANIMATED;
    jumpTargetId = null;
    jumpTargetOffset = 0;
    jumpSequenceId = 1;
    jumped = !1;
    jumpedToPresent = !1;
    jumpFlash = !0;
    jumpReturnTargetId = null;
    onJumpComplete = null;
    focusTargetId = null;
    focusSequenceId = 1;
    initialScrollSequenceId = 0;
    suppressRowAnimationSequenceId = 0;
    hasMoreBefore = !0;
    hasMoreAfter = !1;
    loadingMore = !1;
    isRecoveringFirstUnread = !1;
    revealedMessageId = null;
    hasFetched = !1;
    error = !1;
    static _channelMessages = {};
    _array = [];
    _before = new p(!0);
    _after = new p(!1);
    _map = {};
    static forEach(e) {
        r().forEach(m._channelMessages, e);
    }
    static get(e) {
        return m._channelMessages[e];
    }
    static hasPresent(e) {
        let t = m.get(e);
        return null != t && t.hasPresent();
    }
    static getOrCreate(e) {
        let t = m._channelMessages[e];
        return (null == t && ((t = new m(e)), (m._channelMessages[e] = t)), t);
    }
    static clear(e) {
        delete m._channelMessages[e];
    }
    static clearCache(e) {
        let t = m._channelMessages[e];
        null != t && (t._before.clear(), t._after.clear(), this.commit(t));
    }
    static commit(e) {
        m._channelMessages[e.channelId] = e;
    }
    constructor(e) {
        this.channelId = e;
    }
    mutate(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = new m(this.channelId);
        return (
            (n.cacheLoadSequenceId = this.cacheLoadSequenceId),
            (n.membershipVersion = this.membershipVersion),
            (n._array = t ? [...this._array] : this._array),
            (n._map = t ? { ...this._map } : this._map),
            (n._after = t ? this._after.clone() : this._after),
            (n._before = t ? this._before.clone() : this._before),
            e instanceof Function
                ? ((n.ready = this.ready),
                  (n.jumpType = this.jumpType),
                  (n.jumpTargetId = this.jumpTargetId),
                  (n.jumpTargetOffset = this.jumpTargetOffset),
                  (n.jumpSequenceId = this.jumpSequenceId),
                  (n.jumped = this.jumped),
                  (n.jumpedToPresent = this.jumpedToPresent),
                  (n.jumpFlash = this.jumpFlash),
                  (n.jumpReturnTargetId = this.jumpReturnTargetId),
                  (n.onJumpComplete = this.onJumpComplete),
                  (n.focusTargetId = this.focusTargetId),
                  (n.focusSequenceId = this.focusSequenceId),
                  (n.hasMoreBefore = this.hasMoreBefore),
                  (n.hasMoreAfter = this.hasMoreAfter),
                  (n.loadingMore = this.loadingMore),
                  (n.isRecoveringFirstUnread = this.isRecoveringFirstUnread),
                  (n.revealedMessageId = this.revealedMessageId),
                  (n.cached = this.cached),
                  (n.hasFetched = this.hasFetched),
                  (n.error = this.error),
                  (n.initialScrollSequenceId = this.initialScrollSequenceId),
                  (n.suppressRowAnimationSequenceId = this.suppressRowAnimationSequenceId),
                  e(n))
                : "object" == typeof e &&
                  ((n.ready = void 0 !== e.ready ? !0 === e.ready : this.ready),
                  (n.jumpType = void 0 !== e.jumpType ? e.jumpType : this.jumpType),
                  (n.jumpTargetId = void 0 !== e.jumpTargetId ? e.jumpTargetId : this.jumpTargetId),
                  (n.jumpTargetOffset = void 0 !== e.jumpTargetOffset ? e.jumpTargetOffset : this.jumpTargetOffset),
                  (n.jumpSequenceId = void 0 !== e.jumpSequenceId ? e.jumpSequenceId : this.jumpSequenceId),
                  (n.jumped = void 0 !== e.jumped ? !0 === e.jumped : this.jumped),
                  (n.jumpedToPresent = void 0 !== e.jumpedToPresent ? !0 === e.jumpedToPresent : this.jumpedToPresent),
                  (n.jumpFlash = void 0 !== e.jumpFlash ? !0 === e.jumpFlash : this.jumpFlash),
                  (n.jumpReturnTargetId =
                      void 0 !== e.jumpReturnTargetId ? e.jumpReturnTargetId : this.jumpReturnTargetId),
                  (n.focusTargetId = void 0 !== e.focusTargetId ? e.focusTargetId : this.focusTargetId),
                  (n.focusSequenceId = void 0 !== e.focusSequenceId ? e.focusSequenceId : this.focusSequenceId),
                  (n.hasMoreBefore = void 0 !== e.hasMoreBefore ? !0 === e.hasMoreBefore : this.hasMoreBefore),
                  (n.hasMoreAfter = void 0 !== e.hasMoreAfter ? !0 === e.hasMoreAfter : this.hasMoreAfter),
                  (n.loadingMore = void 0 !== e.loadingMore ? e.loadingMore : this.loadingMore),
                  (n.isRecoveringFirstUnread =
                      void 0 !== e.isRecoveringFirstUnread ? e.isRecoveringFirstUnread : this.isRecoveringFirstUnread),
                  (n.revealedMessageId = void 0 !== e.revealedMessageId ? e.revealedMessageId : this.revealedMessageId),
                  (n.cached = void 0 !== e.cached ? e.cached : this.cached),
                  (n.hasFetched = void 0 !== e.hasFetched ? e.hasFetched : this.hasFetched),
                  (n.error = void 0 !== e.error ? e.error : this.error),
                  (n.onJumpComplete = void 0 !== e.onJumpComplete ? e.onJumpComplete : this.onJumpComplete),
                  (n.initialScrollSequenceId =
                      void 0 !== e.initialScrollSequenceId ? e.initialScrollSequenceId : this.initialScrollSequenceId),
                  (n.suppressRowAnimationSequenceId =
                      void 0 !== e.suppressRowAnimationSequenceId
                          ? e.suppressRowAnimationSequenceId
                          : this.suppressRowAnimationSequenceId)),
            n.loadingMore || n.hasMoreAfter || (n.isRecoveringFirstUnread = !1),
            n
        );
    }
    get length() {
        return this._array.length;
    }
    toArray() {
        return [...this._array];
    }
    forEach(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (n) {
            let n = this._array;
            for (let i = n.length - 1; i >= 0 && !1 !== e.call(t, n[i], i); i--);
        } else this._array.forEach(e, t);
    }
    reduce(e, t) {
        return this._array.reduce(e, t);
    }
    some(e, t) {
        return this._array.some(e, t);
    }
    filter(e, t) {
        return this._array.filter(e, t);
    }
    forAll(e, t) {
        (this._before.forEach(e, t), this._array.forEach(e, t), this._after.forEach(e, t));
    }
    findOldest(e) {
        return r().find(this._before._messages, e) ?? r().find(this._array, e) ?? r().find(this._after._messages, e);
    }
    findNewest(e) {
        return (
            r().findLast(this._after._messages, e) ??
            r().findLast(this._array, e) ??
            r().findLast(this._before._messages, e)
        );
    }
    map(e, t) {
        return this._array.map(e, t);
    }
    first() {
        return this._array[0];
    }
    last() {
        return this._array[this._array.length - 1];
    }
    get(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = this._map[e];
        return null == n && t ? (this._before.get(e) ?? this._after.get(e)) : n;
    }
    getByIndex(e) {
        return this._array[e];
    }
    getAfter(e) {
        let t = this.get(e);
        if (null == t) return null;
        let n = this._array.indexOf(t);
        return -1 === n || n === this.length - 1 ? null : this._array[n + 1];
    }
    getManyAfter(e, t, n) {
        let i = this.get(e);
        if (null == i) return null;
        let r = this._array.indexOf(i);
        if (-1 === r) return null;
        let a = [];
        for (let e = r + 1; e < this.length && (-1 === t || a.length < t); e++)
            (null == n || n(this._array[e])) && a.push(this._array[e]);
        return a;
    }
    getManyBefore(e, t, n) {
        let i = this.get(e);
        if (null == i) return null;
        let r = this._array.indexOf(i);
        if (-1 === r) return null;
        let a = [];
        for (let e = r - 1; e >= 0 && (-1 === t || a.length < t); e--)
            (null == n || n(this._array[e])) && a.unshift(this._array[e]);
        return a;
    }
    hasAnyAfter(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
            i = this.get(e);
        if (null == i) return !1;
        let r = this._array.indexOf(i);
        if (-1 === r) return !1;
        for (let e = r + 1; e < this.length && (-1 === n || e <= r + n); e++) if (t(this._array[e])) return !0;
        return !1;
    }
    has(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return null != this._map[e] || (t && (this._before.has(e) || this._after.has(e)));
    }
    indexOf(e) {
        let t = -1;
        return (this._array.find((n, i) => n.id === e && ((t = i), !0)), t);
    }
    hasPresent() {
        return (this._after.length > 0 && this._after.wasAtEdge) || !this.hasMoreAfter;
    }
    hasBeforeCached(e) {
        if (this.length > 0 && this._before.length > 0) {
            let t = this.first();
            return null != t && t.id === e;
        }
        return !1;
    }
    hasAfterCached(e) {
        if (this.length > 0 && this._after.length > 0) {
            let t = this.last();
            return null != t && t.id === e;
        }
        return !1;
    }
    update(e, t) {
        let n = this._map[e];
        if (null == n)
            return this._before.has(e)
                ? this.mutate((n) => n._before.update(e, t), !0)
                : this._after.has(e)
                  ? this.mutate((n) => n._after.update(e, t), !0)
                  : this;
        let i = t(n);
        return this.mutate((e) => {
            ((e._map[n.id] = i), (e._array[e._array.indexOf(n)] = i));
        }, !0);
    }
    replace(e, t) {
        let n = this._map[e];
        return null == n
            ? this._before.has(e)
                ? this.mutate((n) => n._before.replace(e, t), !0)
                : this._after.has(e)
                  ? this.mutate((n) => n._after.replace(e, t), !0)
                  : this
            : this.mutate((i) => {
                  (e !== t.id && (i.membershipVersion = {}),
                      delete i._map[e],
                      (i._map[t.id] = t),
                      (i._array[i._array.indexOf(n)] = t));
              }, !0);
    }
    remove(e) {
        return this.mutate((t) => {
            (null != t._map[e] && (t.membershipVersion = {}),
                delete t._map[e],
                (t._array = t._array.filter((t) => t.id !== e)),
                t._before.remove(e),
                t._after.remove(e));
        }, !0);
    }
    removeMany(e) {
        return e.some((e) => this.has(e))
            ? this.mutate((t) => {
                  (e.some((e) => null != t._map[e]) && (t.membershipVersion = {}),
                      r().each(e, (e) => {
                          delete t._map[e];
                      }),
                      (t._array = t._array.filter((t) => -1 === e.indexOf(t.id))),
                      t._before.removeMany(e),
                      t._after.removeMany(e));
              }, !0)
            : this;
    }
    merge(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this.mutate((i) => {
            i._merge(e, t, n);
        }, !0);
    }
    _merge(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ((e = e.filter((e) => {
            let t = this._map[e.id];
            return ((this._map[e.id] = e), null == t || ((this._array[this._array.indexOf(t)] = e), !1));
        })),
            n && (t ? this._before : this._after).clear(),
            e.length > 0 && (this.membershipVersion = {}),
            (this._array = t ? [...e, ...this._array] : [...this._array, ...e]));
    }
    insertInOrder(e) {
        if (null == this._map[e.id] && this.hasFetched && this.hasMoreBefore && !h(e)) {
            let t = this._array.find((e) => !h(e));
            if (null != t && 0 > d.default.compare(e.id, t.id)) return this;
        }
        return this._insertInOrder(e);
    }
    _insertInOrder(e) {
        return this.mutate((t) => {
            let n = t._map[e.id];
            ((t._map[e.id] = e),
                null != n
                    ? (t._array[t._array.indexOf(n)] = e)
                    : ((t.membershipVersion = {}),
                      (function (e, t) {
                          if (h(t)) return e.push(t);
                          let n = e.length;
                          for (; n > 0 && (h(e[n - 1]) || d.default.compare(e[n - 1].id, t.id) > 0);) n--;
                          e.splice(n, 0, t);
                      })(t._array, e)));
        }, !0);
    }
    mergeDelta() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        return this.mutate((i) => {
            (i._before.clear(), i._after.clear(), (i.membershipVersion = {}));
            let r = new Set(n);
            (e.forEach((e) => r.add(e.id)),
                t.forEach((e) => r.add(e.id)),
                (i._array = i._array
                    .filter((e) => !r.has(e.id))
                    .concat(
                        e.map((e) => (0, o.rh)(e)),
                        t.map((e) => (0, o.rh)(e)),
                    )
                    .sort((e, t) => d.default.compare(e.id, t.id))));
        });
    }
    _clearMessages() {
        ((this.membershipVersion = {}), (this._array = []), (this._map = {}));
    }
    reset(e) {
        return this.mutate((t) => {
            ((t.membershipVersion = {}),
                (t._array = e),
                (t._map = {}),
                e.forEach((e) => (t._map[e.id] = e)),
                t._before.clear(),
                t._after.clear());
        });
    }
    truncateTop(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = this._array.length - e;
        return n <= 0
            ? this
            : this.mutate((e) => {
                  for (let t = 0; t < n; t++) delete e._map[e._array[t].id];
                  ((e.membershipVersion = {}),
                      e._before.cache(e._array.slice(0, n), !e.hasMoreBefore),
                      (e._array = e._array.slice(n)),
                      (e.hasMoreBefore = !0));
              }, t);
    }
    truncateBottom(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return this._array.length <= e
            ? this
            : this.mutate((t) => {
                  for (let n = e; n < this._array.length; n++) delete t._map[t._array[n].id];
                  ((t.membershipVersion = {}),
                      t._after.cache(t._array.slice(e, this._array.length), !t.hasMoreAfter),
                      (t._array = t._array.slice(0, e)),
                      (t.hasMoreAfter = !0));
              }, t);
    }
    jumpToPresent(e) {
        return this.mutate((t) => {
            let n = t._after.extractAll();
            t.hasMoreAfter = !1;
            let i = Math.max(n.length - e, 0),
                r = n.slice(i);
            (n.splice(i),
                t._before.cache(t._array),
                t._before.cache(n),
                t._clearMessages(),
                t._merge(r),
                (t.hasMoreBefore = t._before.length > 0),
                (t.jumped = !0),
                (t.jumpTargetId = null),
                (t.jumpTargetOffset = 0),
                (t.jumpedToPresent = !0),
                (t.jumpFlash = !1),
                (t.jumpReturnTargetId = null),
                (t.jumpSequenceId = t.jumpSequenceId + 1),
                (t.onJumpComplete = null),
                (t.ready = !0),
                (t.loadingMore = !1));
        }, !0);
    }
    jumpToMessage(e) {
        let { messageId: t, flash: n = !0, offset: i, returnTargetId: r = null, jumpType: s, onJumpComplete: l } = e;
        return this.mutate((e) => {
            ((e.jumped = !0),
                (e.jumpedToPresent = !1),
                (e.jumpType = s ?? a.vx.ANIMATED),
                (e.jumpTargetId = t),
                (e.jumpTargetOffset = null != t && null != i ? i : 0),
                (e.jumpSequenceId = e.jumpSequenceId + 1),
                (e.onJumpComplete = l ?? null),
                (e.jumpFlash = n),
                (e.jumpReturnTargetId = r),
                (e.ready = !0),
                (e.loadingMore = !1));
        }, !1);
    }
    focusOnMessage(e) {
        return this.mutate((t) => {
            ((t.focusTargetId = e), (t.focusSequenceId = t.focusSequenceId + 1), (t.ready = !0), (t.loadingMore = !1));
        }, !1);
    }
    loadFromCache(e, t) {
        return this.mutate((n) => {
            n.cacheLoadSequenceId++;
            let i = e ? n._before : n._after;
            n._merge(i.extract(t), e);
            let r = i.length > 0 || !i.wasAtEdge;
            (e ? (n.hasMoreBefore = r) : (n.hasMoreAfter = r), (n.ready = !0), (n.loadingMore = !1));
        }, !0);
    }
    truncate(e, t) {
        return this.length <= 120 ? this : e ? this.truncateBottom(60) : t ? this.truncateTop(60) : this;
    }
    receiveMessage(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = null == e.nonce ? null : this.get(e.nonce, !0);
        if (
            null != n &&
            (e.author?.id === n.author?.id || (null != e.interaction && e.interaction.user.id === n.author.id)) &&
            null != e.nonce &&
            n.id === e.nonce
        ) {
            let t = (0, o.rh)(e);
            return (null != n.interactionData && (t.interactionData = n.interactionData),
            f() && null != this._map[e.nonce])
                ? this.remove(e.nonce)._insertInOrder(t)
                : this.replace(e.nonce, t);
        }
        if (this.hasMoreAfter) this._after.wasAtEdge && (this._after.wasAtEdge = !1);
        else {
            let n = (0, o.rh)(e),
                i = f() ? this.insertInOrder(n) : this.merge([n]);
            return t ? i.truncateTop(60, !1) : this.length > 120 ? i.truncateBottom(60, !1) : i;
        }
        return this;
    }
    receivePushNotification(e) {
        if (null != (null == e.nonce ? null : this.get(e.nonce, !0)) || null != this.get(e.id, !0)) return this;
        let t = this.mutate({ ready: !0, cached: !0 }),
            n = I(this, e);
        return f() ? t.insertInOrder(n) : t.merge([n]);
    }
    loadStart(e) {
        return this.mutate({
            loadingMore: !0,
            jumped: null != e,
            jumpedToPresent: e?.present ?? !1,
            jumpTargetId: e?.messageId ?? null,
            jumpTargetOffset: e?.offset ?? 0,
            jumpReturnTargetId: e?.returnMessageId ?? null,
            onJumpComplete: e?.onJumpComplete ?? null,
            ready: null == e && this.ready,
        });
    }
    loadComplete(e) {
        let t = [...e.newMessages],
            n = e.isBefore ?? !1,
            i = e.isAfter ?? !1,
            s = e.jump ?? null,
            l = e.hasMoreBefore ?? !1,
            c = e.hasMoreAfter ?? !1,
            u = e.avoidInitialScroll ?? !1,
            A = e.cached ?? !1,
            f = r()(t)
                .reverse()
                .map((e) => (0, o.rh)(e))
                .value(),
            h = n ? e.before : e.after;
        if (null == s && this.ready && n !== i && null != h) {
            let i = n ? this.first() : this.last();
            if (null != i && i.id !== h)
                return (
                    E.info(
                        `loadComplete: dropping stale ${n ? "before" : "after"} page for channelId=${this.channelId}, anchor=${h}, edge=${i.id}`,
                    ),
                    (n ? this._before : this._after).length > 0
                        ? this.loadFromCache(n, e.limit ?? t.length)
                        : this.mutate({ loadingMore: !1 })
                );
        }
        let I = null;
        if ((n || i) && null == s && this.ready) I = this.merge(f, n, !0);
        else {
            let t = this._array.filter((e) => e.state === _.cmJ.SENDING),
                r = this._array.filter((e) => e.state === _.cmJ.SEND_FAILED),
                a = f[f.length - 1]?.id,
                l = e.requestStartTime,
                o =
                    null == a || null == l
                        ? []
                        : this._array.filter(
                              (e) =>
                                  e.state === _.cmJ.SENT &&
                                  d.default.compare(e.id, a) > 0 &&
                                  d.default.extractTimestamp(e.id) >= l,
                          ),
                c = t.length > 0 || r.length > 0 || o.length > 0;
            ((I = this.reset(f)),
                !c || n || i || s?.messageId != null || s?.offset != null
                    ? E.info(
                          `loadComplete: resetting state for channelId=${this.channelId}, sending.length=${t.length}`,
                      )
                    : (o.length > 0 &&
                          (E.info(
                              `loadComplete: merging with ${o.length} message(s) received during the fetch for channelId=${this.channelId}`,
                          ),
                          (I = I.merge(o))),
                      r.length > 0 &&
                          (E.info(`loadComplete: merging with SEND_FAILED messages for channelId=${this.channelId}`),
                          (I = I.merge(r))),
                      t.length > 0 &&
                          (E.info(`loadComplete: merging with SENDING messages for channelId=${this.channelId}`),
                          (I = I.merge(t)))));
        }
        let p = !A && I.cached && !u;
        return I.mutate({
            ready: !0,
            loadingMore: !1,
            jumpType: s?.jumpType ?? a.vx.ANIMATED,
            jumpFlash: s?.flash ?? !1,
            jumped: null != s,
            jumpedToPresent: s?.present ?? !1,
            jumpTargetId: s?.messageId ?? null,
            jumpTargetOffset: null != s && null != s.messageId && null != s.offset ? s.offset : 0,
            jumpSequenceId: null == s || u ? I.jumpSequenceId : I.jumpSequenceId + 1,
            jumpReturnTargetId: s?.returnMessageId ?? null,
            onJumpComplete: s?.onJumpComplete ?? null,
            hasMoreBefore: null == s && i ? I.hasMoreBefore : l,
            hasMoreAfter: null == s && n ? I.hasMoreAfter : c,
            cached: A,
            hasFetched: e.hasFetched,
            error: !1,
            initialScrollSequenceId: p ? I.initialScrollSequenceId + 1 : I.initialScrollSequenceId,
            suppressRowAnimationSequenceId: p ? I.suppressRowAnimationSequenceId + 1 : I.suppressRowAnimationSequenceId,
        });
    }
    addCachedMessages(e, t) {
        (0, s.D)(e);
        let n = e.map((e) => I(this, e)).reverse(),
            i = this._array.filter((e) => !n.some((t) => t.id === e.id));
        (i.filter((e) => !A(e)).forEach((e) => c.Yr(n, e, (e, t) => d.default.compare(e.id, t.id))),
            n.push(...i.filter(A)));
        let r = !t && this.cached;
        return this.reset(n).mutate({
            ready: !0,
            cached: t,
            error: !1,
            initialScrollSequenceId: r ? this.initialScrollSequenceId + 1 : this.initialScrollSequenceId,
        });
    }
}
let g = m;
