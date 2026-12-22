var i = n(127258),
    r = n(439372),
    a = n(927813),
    s = n(706727),
    l = n(436283);
let o = 10 * a.A.Millis.SECOND;
class d extends r.A {
    pendingInteractions = new Map();
    actions = {
        INTERACTION_QUEUE: (e) => this.handleInteractionQueue(e),
        LOGOUT: () => this.clearTimeouts(),
        APP_STATE_UPDATE: (e) => {
            let { state: t } = e;
            "active" === t && this.refreshTimeouts();
        },
        CONNECTION_RESUMED: () => this.refreshTimeouts(),
        POST_CONNECTION_OPEN: () => this.refreshTimeouts(),
    };
    stores = new Map([
        [
            l.Ay,
            () => {
                for (let [e, t] of this.pendingInteractions)
                    l.Ay.getPendingMessageComponentInteraction(e) !== t.interaction &&
                        (clearTimeout(t.timer), this.pendingInteractions.delete(e));
            },
        ],
    ]);
    handleInteractionQueue(e) {
        let { nonce: t, data: n } = e;
        if (n.interactionType !== i.G.MESSAGE_COMPONENT) return;
        let r = l.Ay.getPendingMessageComponentInteraction(t);
        if (null == r) return;
        let a = this.pendingInteractions.get(t);
        clearTimeout(a?.timer);
        let s = { interaction: r, deadline: Date.now() + o, timer: setTimeout(() => this.expireInteraction(t, s), o) };
        this.pendingInteractions.set(t, s);
    }
    expireInteraction(e, t) {
        this.pendingInteractions.get(e) === t &&
            (this.pendingInteractions.delete(e),
            l.Ay.getPendingMessageComponentInteraction(e) === t.interaction && (0, s.C1)(e));
    }
    refreshTimeouts() {
        for (let [e, t] of this.pendingInteractions)
            (clearTimeout(t.timer),
                (t.timer = setTimeout(() => this.expireInteraction(e, t), Math.max(0, t.deadline - Date.now()))));
    }
    clearTimeouts() {
        for (let e of this.pendingInteractions.values()) clearTimeout(e.timer);
        this.pendingInteractions.clear();
    }
    _terminate() {
        this.clearTimeouts();
    }
}
let u = new d();
n.d(t, {}, { A: u });
