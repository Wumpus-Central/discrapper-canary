var i = n(582128),
    s = n(723702),
    l = n(475815);
function r(e, t) {
    return null != t && (e.contains(t) || t.contains(e));
}
let a = new (class {
    desktop;
    snapshot = { element: null, frozenElement: null, viewportSettling: !1 };
    listeners = new Set();
    frame = null;
    settleTimer = null;
    constructor(e = s.isPlatformEmbedded) {
        this.desktop = e;
    }
    getSnapshot = () => this.snapshot;
    subscribe = (e) => (
        this.listeners.add(e),
        () => {
            this.listeners.delete(e);
        }
    );
    isFrozen(e) {
        return this.snapshot.viewportSettling || r(e, (0, l.UE)()) || r(e, this.snapshot.frozenElement);
    }
    emit() {
        this.listeners.forEach((e) => e());
    }
    cancelFrame() {
        (null != this.frame && cancelAnimationFrame(this.frame), (this.frame = null));
    }
    cancelSettle() {
        (this.cancelFrame(), null != this.settleTimer && clearTimeout(this.settleTimer), (this.settleTimer = null));
    }
    release = () => {
        ((this.settleTimer = null),
            null == (0, l.UE)() &&
                (this.frame = requestAnimationFrame(() => {
                    this.frame = requestAnimationFrame(() => {
                        ((this.frame = null),
                            null == (0, l.UE)() &&
                                ((this.snapshot = { element: null, frozenElement: null, viewportSettling: !1 }),
                                this.emit()));
                    });
                })));
    };
    update = () => {
        this.cancelSettle();
        let e = (0, l.UE)();
        ((this.snapshot = { ...this.snapshot, element: e, frozenElement: e ?? this.snapshot.frozenElement }),
            this.emit(),
            null == e &&
                (null != this.snapshot.frozenElement || this.snapshot.viewportSettling) &&
                (this.desktop ? (this.settleTimer = setTimeout(this.release, 500)) : this.release()));
    };
    handleResize = () => {
        this.cancelSettle();
        let e = (0, l.UE)(),
            t = e ?? this.snapshot.frozenElement;
        ((e === this.snapshot.element && t === this.snapshot.frozenElement && this.snapshot.viewportSettling) ||
            ((this.snapshot = { element: e, frozenElement: t, viewportSettling: !0 }), this.emit()),
            null == e && (this.settleTimer = setTimeout(this.release, 500)));
    };
    connect() {
        let e = (0, l.a3)(document, this.update);
        return (
            this.desktop && window.addEventListener("resize", this.handleResize, !0),
            this.update(),
            () => {
                (e(),
                    this.desktop && window.removeEventListener("resize", this.handleResize, !0),
                    this.cancelSettle(),
                    (this.snapshot = { element: null, frozenElement: null, viewportSettling: !1 }));
            }
        );
    }
})();
n.d(
    t,
    {},
    {
        AB: function (e) {
            let t = i.useSyncExternalStore(a.subscribe, a.getSnapshot);
            return { active: r(e, t.element), frozen: t.viewportSettling || r(e, t.frozenElement) };
        },
        BC: a,
    },
);
