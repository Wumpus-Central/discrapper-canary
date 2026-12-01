(s.d(t, { A: () => h }), s(321073));
var r = s(149468),
    n = s(809291),
    a = s(967778),
    i = s(822382),
    c = s(963144),
    l = s(115560),
    u = s(705912);
function d() {
    return { sessionId: (0, l.A)(), searchQueryId: null };
}
class _ {
    sessions = new Map();
    getSession(e) {
        return this.sessions.get((0, i.bS)(e)) ?? null;
    }
    setSession(e, t) {
        let s = (0, i.bS)(e),
            r = this.sessions.get(s) ?? d();
        this.sessions.set(s, { ...r, ...t });
    }
    deleteSession(e) {
        this.sessions.delete((0, i.bS)(e));
    }
    getSessionId(e) {
        return this.getSession(e)?.sessionId ?? null;
    }
    getQueryId(e) {
        return this.getSession(e)?.searchQueryId ?? null;
    }
    refreshQueryId(e) {
        this.setSession(e, { searchQueryId: (0, l.A)() });
    }
    initialize(e) {
        for (var t = arguments.length, s = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) s[r - 1] = arguments[r];
        ((0, a.y)(e) &&
            (0, u.Tc)(e.guildId) &&
            u.xL.getConfig({ guildId: e.guildId, location: "guild_search_opened" }, { autoTrackExposure: !1 })
                .enabled &&
            u.tC.getConfig({ location: "guild_search_opened" }),
            this._initialize(e, ...s),
            this.setSession(e, { sessionId: (0, l.A)(), searchQueryId: null }));
    }
    terminate(e) {
        (this._terminate(e), this.deleteSession(e));
    }
    transferSession(e, t) {
        this._transferSession(e, t);
        let s = this.getSession(e);
        (this.sessions.set((0, i.bS)(t), s ?? d()), this.deleteSession(e));
    }
}
var o = s(652215);
let h = new (class extends _ {
    viewStates = new Map();
    pendingTimeouts = new Map();
    pendingEvents = new Map();
    _initialize(e) {}
    _terminate(e) {
        let t = (0, i.bS)(e);
        (clearTimeout(this.pendingTimeouts.get(t)),
            this.pendingTimeouts.delete(t),
            this.viewStates.delete(t),
            this.pendingEvents.delete(t));
    }
    _transferSession(e, t) {
        let s = (0, i.bS)(e),
            r = (0, i.bS)(t),
            n = this.getViewState(e);
        (this.setViewState(t, n), this.viewStates.delete(s));
        let a = this.pendingTimeouts.get(s);
        null != a && (clearTimeout(a), this.pendingTimeouts.delete(s), this.schedule(t));
        let c = this.pendingEvents.get(s);
        null != c && (this.pendingEvents.set(r, c), this.pendingEvents.delete(s));
    }
    getViewState(e) {
        let t = (0, i.bS)(e);
        return this.viewStates.get(t) ?? { isFocused: !1, isSidebarOpen: !1, isFiltersModalOpen: !1, didTrackOpen: !1 };
    }
    setViewState(e, t) {
        let s = (0, i.bS)(e);
        this.viewStates.set(s, { ...this.getViewState(e), ...t });
    }
    schedule(e) {
        let t = (0, i.bS)(e);
        clearTimeout(this.pendingTimeouts.get(t));
        let s = setTimeout(() => {
            (this.pendingTimeouts.delete(t), this.evaluateViewState(e));
        }, 0);
        this.pendingTimeouts.set(t, s);
    }
    evaluateViewState(e) {
        let t = this.getViewState(e),
            s = t.isFocused || t.isSidebarOpen || t.isFiltersModalOpen;
        s && !t.didTrackOpen
            ? (this.setViewState(e, { didTrackOpen: !0 }), this.trackSearchOpened(e), this.flushPendingEvents(e))
            : !s && t.didTrackOpen && this.trackSearchClosed(e);
    }
    trackSearchOpened(e) {
        (this.initialize(e),
            r.Ay.trackWithMetadata(o.HAw.SEARCH_OPENED, {
                search_id: (0, c.l)(e),
                search_session_id: this.getSessionId(e),
                search_type: e.type,
            }));
    }
    trackSearchClosed(e) {
        (r.Ay.trackWithMetadata(o.HAw.SEARCH_CLOSED, {
            search_id: (0, c.l)(e),
            search_session_id: this.getSessionId(e),
            search_query_id: this.getQueryId(e),
            search_type: e.type,
        }),
            (0, a.y)(e) && n.A.resetSession(this),
            this.terminate(e));
    }
    setFocused(e, t) {
        (this.setViewState(e, { isFocused: t }), this.schedule(e));
    }
    setSidebarOpen(e, t) {
        (this.setViewState(e, { isSidebarOpen: t }), this.schedule(e));
    }
    setFiltersModalOpen(e, t) {
        (this.setViewState(e, { isFiltersModalOpen: t }), this.schedule(e));
    }
    enqueueEvent(e, t) {
        let s = (0, i.bS)(e),
            r = this.pendingEvents.get(s) ?? [];
        (r.push(t), this.pendingEvents.set(s, r));
    }
    getLocation(e) {}
    flushPendingEvents(e) {
        let t = (0, i.bS)(e),
            s = this.pendingEvents.get(t);
        (null != s && s.forEach((e) => e()), this.pendingEvents.delete(t));
    }
})();
