i.d(t, { A: () => p });
var n = i(256693),
    s = i(343030);
class l {
    config;
    entries = new Map();
    targets = new Map();
    backgrounded = new Map();
    changeListeners = new Set();
    attachSeq = 0;
    constructor(e) {
        this.config = e;
    }
    subscribe = (e) => (
        this.changeListeners.add(e),
        () => {
            this.changeListeners.delete(e);
        }
    );
    emitChange() {
        for (let e of this.changeListeners) e();
    }
    registerFrameEntry(e, t) {
        (this.entries.set(e, t), this.reconcile(e));
    }
    removeFrameEntry(e) {
        (this.unplace(e), this.entries.delete(e), this.clearTargets(e), this.emitChange());
    }
    getFrameEntry(e) {
        return this.entries.get(e) ?? null;
    }
    hasFrameEntry(e) {
        return this.entries.has(e);
    }
    registerFrameTarget(e, t, i, n) {
        let s = this.targets.get(e);
        (null == s && ((s = new Map()), this.targets.set(e, s)),
            s.set(t, { target: t, level: i, seq: this.attachSeq++, state: n }),
            this.reconcile(e));
    }
    updateFrameTargetState(e, t, i) {
        let n = this.targets.get(e)?.get(t);
        if (null != n && n.state !== i) {
            if (((n.state = i), this.hasFrameEntry(e))) {
                let i = this.pickWinner(e);
                i?.target === t && this.onWinningTargetStateChange(e, i.level);
            }
            this.emitChange();
        }
    }
    removeFrameTarget(e, t) {
        let i = this.targets.get(e);
        null != i && i.delete(t) && this.reconcile(e);
    }
    getWinningTarget(e) {
        return this.hasFrameEntry(e) ? (this.pickWinner(e)?.target ?? null) : null;
    }
    getWinningTargetState(e) {
        return this.hasFrameEntry(e) ? (this.pickWinner(e)?.state ?? null) : null;
    }
    onWinningTargetStateChange(e, t) {}
    clearTargets(e) {
        (this.targets.delete(e), this.cancelBackground(e));
    }
    reconcile(e) {
        if (!this.hasFrameEntry(e)) return;
        let t = this.pickWinner(e);
        (null == t
            ? (this.unplace(e), this.background(e))
            : (this.cancelBackground(e), this.place(e, t.target, t.level)),
            this.emitChange());
    }
    pickWinner(e) {
        let t = this.targets.get(e);
        if (null == t) return null;
        let i = null;
        for (let e of t.values())
            (null == i || s.p[e.level] > s.p[i.level] || (s.p[e.level] === s.p[i.level] && e.seq > i.seq)) && (i = e);
        return i;
    }
    background(e) {
        this.backgrounded.has(e) ||
            (this.backgrounded.set(e, { timer: this.armEviction(e, this.config.timeoutMs), condemned: !1 }),
            this.reconcileCondemned());
    }
    reconcileCondemned() {
        let e = this.backgrounded.size - this.config.maxBackgrounded,
            t = 0;
        for (let [i, n] of this.backgrounded) {
            let s = t < e;
            (s !== n.condemned &&
                (clearTimeout(n.timer),
                (n.timer = this.armEviction(i, s ? 3e3 : this.config.timeoutMs)),
                (n.condemned = s)),
                t++);
        }
    }
    armEviction(e, t) {
        return setTimeout(() => this.evict(e), t);
    }
    cancelBackground(e) {
        let t = this.backgrounded.get(e);
        null != t && (clearTimeout(t.timer), this.backgrounded.delete(e), this.reconcileCondemned());
    }
    evict(e) {
        (this.cancelBackground(e), this.destroyFrame(e));
    }
}
var a = i(73153);
function r(e, t) {
    let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    a.h.dispatch({ type: "FRAME_POOL_VISIBILITY_UPDATE", frameId: e, poolVisibility: t, allowHiddenAudio: i });
}
var o = i(457827);
let h = { [s.A.Backstage]: 0, [s.A.WithinAppContent]: 1, [s.A.WithinCallContent]: 3, [s.A.AboveAppContent]: 1002 };
class c {
    _pool = null;
    setPool(e) {
        this._pool = e;
    }
    get pool() {
        if (null == this._pool) throw Error("FramePlacementStrategy: pool accessed before setPool");
        return this._pool;
    }
}
class g extends c {
    placed = new Map();
    rafHandle = null;
    initialize(e) {
        ((e.style.position = "fixed"),
            (e.style.top = "0"),
            (e.style.left = "0"),
            (e.style.pointerEvents = "none"),
            (e.style.display = "none"),
            this.pool.appendChild(e));
    }
    place(e, t, i) {
        (this.placed.set(e, { target: t, level: i }), this.position(e, t, i), this.ensureTicking());
    }
    unplace(e) {
        (this.placed.delete(e), (e.style.display = "none"));
    }
    ensureTicking() {
        null == this.rafHandle && (this.rafHandle = requestAnimationFrame(this.tick));
    }
    position(e, t, i) {
        let n = t.getBoundingClientRect(),
            s = t.offsetWidth > 0 ? n.width / t.offsetWidth : 1,
            l = Math.abs(s - 1) > 0.01;
        ((e.style.display = "block"),
            (e.style.zIndex = String(h[i])),
            (e.style.transformOrigin = "0 0"),
            (e.style.transform = `translate(${n.left}px, ${n.top}px)${l ? ` scale(${s})` : ""}`),
            (e.style.width = `${l ? t.offsetWidth : n.width}px`),
            (e.style.height = `${l ? t.offsetHeight : n.height}px`));
    }
    tick = () => {
        for (let [e, { target: t, level: i }] of this.placed) this.position(e, t, i);
        this.rafHandle = this.placed.size > 0 ? requestAnimationFrame(this.tick) : null;
    };
}
class d extends c {
    initialize(e) {
        ((e.style.width = "100%"),
            (e.style.height = "100%"),
            (e.style.pointerEvents = "none"),
            (e.style.display = "none"),
            this.pool.appendChild(e));
    }
    place(e, t, i) {
        (e.parentElement !== t && t.moveBefore(e, null), (e.style.display = "block"));
    }
    unplace(e) {
        (e.parentElement !== this.pool && this.pool.moveBefore(e, null), (e.style.display = "none"));
    }
}
let p = new (class extends l {
    strategy = "function" == typeof Element.prototype.moveBefore ? new d() : new g();
    constructor() {
        super({ maxBackgrounded: 3, timeoutMs: 3e5 });
    }
    setPool(e) {
        this.strategy.setPool(e);
    }
    registerFrameEntry(e, t) {
        (this.strategy.initialize(t.container), super.registerFrameEntry(e, t));
    }
    removeFrameEntry(e) {
        let t = this.getFrameEntry(e);
        (super.removeFrameEntry(e), t?.container.remove(), (0, n.fS)(e) || r(e, "unpooled"));
    }
    place(e, t, i) {
        let n = this.getFrameEntry(e);
        null != n && (this.strategy.place(n.container, t, i), this.publishVisibility(e, i));
    }
    onWinningTargetStateChange(e, t) {
        this.publishVisibility(e, t);
    }
    publishVisibility(e, t) {
        if (!(0, n.fS)(e)) {
            let i = t === s.A.Backstage && this.getWinningTargetState(e)?.allowBackgroundAudio === !0;
            r(e, t !== s.A.Backstage ? "visible" : "hidden", i);
        }
    }
    unplace(e) {
        let t = this.getFrameEntry(e);
        null != t && (this.strategy.unplace(t.container), (0, n.fS)(e) || r(e, "hidden"));
    }
    destroyFrame(e) {
        (0, n.fS)(e) ? (0, n.aQ)(e) : (0, o.r)(e);
    }
})();
