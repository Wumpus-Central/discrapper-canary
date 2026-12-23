var i = n(582128),
    l = n(723702),
    r = n(475815);
function s(e, t) {
    return null != t && e.contains(t);
}
let a = new (class {
    desktop;
    snapshot = { element: null, frozenElement: null, viewportSettling: !1 };
    listeners = new Set();
    frame = null;
    settleTimer = null;
    constructor(e = l.isPlatformEmbedded) {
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
        let t = (0, r.UE)();
        return (
            (this.snapshot.viewportSettling && null == t && null == this.snapshot.frozenElement) ||
            s(e, t) ||
            s(e, this.snapshot.frozenElement)
        );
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
    getFrozenElement(e) {
        let { frozenElement: t } = this.snapshot;
        return null != e && null != t && e.contains(t) ? t : (e ?? t);
    }
    release = () => {
        this.settleTimer = null;
        let { element: e } = this.snapshot;
        (0, r.UE)() === e &&
            (this.frame = requestAnimationFrame(() => {
                this.frame = requestAnimationFrame(() => {
                    ((this.frame = null),
                        (0, r.UE)() === e &&
                            ((this.snapshot = { element: e, frozenElement: e, viewportSettling: !1 }), this.emit()));
                });
            }));
    };
    update = () => {
        this.cancelSettle();
        let e = (0, r.UE)(),
            t = this.getFrozenElement(e);
        ((this.snapshot = { ...this.snapshot, element: e, frozenElement: t }),
            this.emit(),
            (e !== t || (null == e && this.snapshot.viewportSettling)) &&
                (this.desktop ? (this.settleTimer = setTimeout(this.release, 500)) : this.release()));
    };
    handleResize = () => {
        this.cancelSettle();
        let e = (0, r.UE)(),
            t = this.getFrozenElement(e);
        ((e === this.snapshot.element && t === this.snapshot.frozenElement && this.snapshot.viewportSettling) ||
            ((this.snapshot = { element: e, frozenElement: t, viewportSettling: !0 }), this.emit()),
            (e !== t || null == e) && (this.settleTimer = setTimeout(this.release, 500)));
    };
    connect() {
        let e = (0, r.a3)(document, this.update);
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
            return {
                active: s(e, t.element),
                frozen: (t.viewportSettling && null == t.element && null == t.frozenElement) || s(e, t.frozenElement),
            };
        },
        BC: a,
    },
);
