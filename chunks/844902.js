(s.d(t, { A: () => S }), s(321073));
var r = s(149468),
    a = s(809291),
    i = s(967778),
    n = s(822382),
    l = s(963144),
    c = s(115560),
    u = s(705912),
    d = s(652215);
class h {
    states = new Map();
    getState(e) {
        let t = (0, n.bS)(e),
            s = this.states.get(t);
        return (
            null == s &&
                ((s = {
                    isSurfaceActive: !1,
                    isVisible: !1,
                    hasValidResults: !1,
                    properties: null,
                    dwell: null,
                    didReachCap: !1,
                }),
                this.states.set(t, s)),
            s
        );
    }
    setSurfaceActive(e, t) {
        this.update(e, { isSurfaceActive: t });
    }
    setResults(e, t) {
        this.update(e, t);
    }
    hide(e) {
        this.states.has((0, n.bS)(e)) && this.update(e, { isVisible: !1 });
    }
    resetQuery(e) {
        let t = this.states.get((0, n.bS)(e));
        null != t &&
            (this.finishDwell(t),
            (t.properties = null),
            (t.isVisible = !1),
            (t.hasValidResults = !1),
            (t.didReachCap = !1));
    }
    dispose(e) {
        (this.resetQuery(e), this.states.delete((0, n.bS)(e)));
    }
    update(e, t) {
        let s = this.getState(e),
            a = s.isSurfaceActive && s.isVisible && null != s.properties,
            i = s.properties?.search_query_id,
            n = void 0 === t.properties ? s.properties : t.properties,
            l = i !== n?.search_query_id;
        (l && (this.finishDwell(s), (s.didReachCap = !1)), Object.assign(s, t));
        let c = s.properties,
            u = s.isSurfaceActive && s.isVisible && null != c;
        if ((u && (!a || l) && r.Ay.trackWithMetadata(d.HAw.SEARCH_MESSAGE_RESULTS_SHOWN, c), u && s.hasValidResults)) {
            if (null != s.dwell) s.dwell.properties = c;
            else if (!s.didReachCap) {
                let e = {
                    startedAt: performance.now(),
                    properties: c,
                    timeout: setTimeout(() => {
                        s.dwell === e && ((s.didReachCap = !0), this.finishDwell(s, 1e4));
                    }, 1e4),
                };
                s.dwell = e;
            }
        } else (this.finishDwell(s), (s.didReachCap = !1));
    }
    finishDwell(e, t) {
        let s = e.dwell;
        if (null == s) return;
        (clearTimeout(s.timeout), (e.dwell = null));
        let a = t ?? Math.min(performance.now() - s.startedAt, 1e4);
        a < 500 ||
            r.Ay.trackWithMetadata(d.HAw.SEARCH_MESSAGE_RESULTS_DWELLED, {
                ...s.properties,
                dwell_duration_ms: Math.round(a),
            });
    }
}
function o() {
    return { sessionId: (0, c.A)(), searchQueryId: null };
}
class _ {
    sessions = new Map();
    listeners = new Set();
    messageResults = new h();
    subscribe = (e) => (
        this.listeners.add(e),
        () => {
            this.listeners.delete(e);
        }
    );
    getSession(e) {
        return this.sessions.get((0, n.bS)(e)) ?? null;
    }
    setSession(e, t) {
        let s = (0, n.bS)(e),
            r = this.sessions.get(s) ?? o();
        (this.sessions.set(s, { ...r, ...t }), this.listeners.forEach((e) => e()));
    }
    deleteSession(e) {
        (this.sessions.delete((0, n.bS)(e)), this.listeners.forEach((e) => e()));
    }
    getSessionId(e) {
        return this.getSession(e)?.sessionId ?? null;
    }
    getQueryId(e) {
        return this.getSession(e)?.searchQueryId ?? null;
    }
    refreshQueryId(e) {
        (this.messageResults.resetQuery(e), this.setSession(e, { searchQueryId: (0, c.A)() }));
    }
    initialize(e) {
        for (var t = arguments.length, s = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) s[r - 1] = arguments[r];
        ((0, i.y)(e) &&
            (0, u.Tc)(e.guildId) &&
            u.xL.getConfig({ guildId: e.guildId, location: "guild_search_opened" }, { autoTrackExposure: !1 })
                .enabled &&
            u.tC.getConfig({ location: "guild_search_opened" }),
            this.messageResults.resetQuery(e),
            this._initialize(e, ...s),
            this.setSession(e, { sessionId: (0, c.A)(), searchQueryId: null }));
    }
    terminate(e) {
        (this.messageResults.resetQuery(e), this._terminate(e), this.deleteSession(e));
    }
    transferSession(e, t) {
        (this.messageResults.resetQuery(e), this._transferSession(e, t));
        let s = this.getSession(e);
        (this.sessions.set((0, n.bS)(t), s ?? o()), this.deleteSession(e));
    }
}
let S = new (class extends _ {
    viewStates = new Map();
    pendingTimeouts = new Map();
    pendingEvents = new Map();
    _initialize(e) {}
    _terminate(e) {
        let t = (0, n.bS)(e);
        (clearTimeout(this.pendingTimeouts.get(t)),
            this.pendingTimeouts.delete(t),
            this.viewStates.delete(t),
            this.pendingEvents.delete(t));
    }
    _transferSession(e, t) {
        let s = (0, n.bS)(e),
            r = (0, n.bS)(t),
            a = this.getViewState(e);
        (this.setViewState(t, a), this.viewStates.delete(s));
        let i = this.pendingTimeouts.get(s);
        null != i && (clearTimeout(i), this.pendingTimeouts.delete(s), this.schedule(t));
        let l = this.pendingEvents.get(s);
        null != l && (this.pendingEvents.set(r, l), this.pendingEvents.delete(s));
    }
    getViewState(e) {
        let t = (0, n.bS)(e);
        return this.viewStates.get(t) ?? { isFocused: !1, isSidebarOpen: !1, isFiltersModalOpen: !1, didTrackOpen: !1 };
    }
    setViewState(e, t) {
        let s = (0, n.bS)(e);
        this.viewStates.set(s, { ...this.getViewState(e), ...t });
    }
    schedule(e) {
        let t = (0, n.bS)(e);
        clearTimeout(this.pendingTimeouts.get(t));
        let s = setTimeout(() => {
            (this.pendingTimeouts.delete(t), this.evaluateViewState(e));
        }, 0);
        this.pendingTimeouts.set(t, s);
    }
    evaluateViewState(e) {
        let t = this.getViewState(e),
            s = t.isFocused || t.isSidebarOpen || t.isFiltersModalOpen;
        s && !t.didTrackOpen ? this.trackSearchOpened(e) : !s && t.didTrackOpen && this.trackSearchClosed(e);
    }
    trackSearchOpened(e) {
        (this.setViewState(e, { didTrackOpen: !0 }),
            this.initialize(e),
            r.Ay.trackWithMetadata(d.HAw.SEARCH_OPENED, {
                search_id: (0, l.l)(e),
                search_session_id: this.getSessionId(e),
                search_type: e.type,
            }),
            this.flushPendingEvents(e));
    }
    refreshQueryId(e) {
        (this.getViewState(e).didTrackOpen || this.trackSearchOpened(e), super.refreshQueryId(e));
    }
    trackSearchClosed(e) {
        (r.Ay.trackWithMetadata(d.HAw.SEARCH_CLOSED, {
            search_id: (0, l.l)(e),
            search_session_id: this.getSessionId(e),
            search_query_id: this.getQueryId(e),
            search_type: e.type,
        }),
            (0, i.y)(e) && a.A.resetSession(this),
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
        let s = (0, n.bS)(e),
            r = this.pendingEvents.get(s) ?? [];
        (r.push(t), this.pendingEvents.set(s, r));
    }
    getLocation(e) {}
    flushPendingEvents(e) {
        let t = (0, n.bS)(e),
            s = this.pendingEvents.get(t);
        (null != s && s.forEach((e) => e()), this.pendingEvents.delete(t));
    }
})();
