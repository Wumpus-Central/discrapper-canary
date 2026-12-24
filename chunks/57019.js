var r = n(582128),
    i = n(717421),
    l = n(232554),
    a = n(626584),
    o = n(293432),
    s = n(287809),
    u = n(531685),
    c = n(365971),
    d = n(392164);
let h = new a.A("NotificationLayoutManager");
class m {
    resizeObserver;
    listeners = new Map();
    queuedCompute = !1;
    items = [];
    matchHeight = 0;
    locked = !0;
    constructor(e) {
        this.locked = e;
    }
    updateState(e, t) {
        this.items = e;
        let n = this.locked !== t;
        ((this.locked = t), this.computeLayout(n));
    }
    initialize(e) {
        if (null == this.resizeObserver) {
            for (let [, { element: t }] of ((this.resizeObserver = new e.ResizeObserver(this.handleResize)),
            this.listeners))
                this.resizeObserver.observe(t);
            this.queueCompute();
        }
    }
    cleanUp() {
        (this.resizeObserver?.disconnect(), (this.resizeObserver = void 0), this.listeners.clear());
    }
    queueCompute() {
        this.queuedCompute || ((this.queuedCompute = !0), Promise.resolve().then(() => this.computeLayout()));
    }
    handleResize = (e) => {
        this.computeLayout();
    };
    computeLayout() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.queuedCompute = !1;
        let t = 0,
            n = 0;
        for (let r of this.items) {
            let i = this.listeners.get(r.notification.id);
            if (null == i) continue;
            let { offsetHeight: l } = i.element;
            ((i.top !== t || i.height !== l || i.index !== n) && (e = !0),
                (i.top = t),
                (i.height = l),
                (i.index = n),
                0 === t && (this.matchHeight !== l && (e = !0), (this.matchHeight = l)),
                (t += l + 8),
                n++);
        }
        e && this.broadcastLayoutUpdates();
    }
    broadcastLayoutUpdates() {
        for (let e of this.items) {
            let t = this.listeners.get(e.notification.id);
            null != t &&
                t.callback({
                    locked: this.locked,
                    matchHeight: this.matchHeight,
                    height: t.height,
                    top: t.top,
                    index: t.index,
                });
        }
    }
    subscribe(e, t, n) {
        (this.listeners.set(e, { notificationId: e, callback: n, element: t, height: 0, top: 0, index: 0 }),
            this.resizeObserver?.observe(t),
            this.queueCompute());
    }
    unsubscribe(e) {
        let t = this.listeners.get(e);
        null != t && (this.resizeObserver?.unobserve(t.element), this.listeners.delete(e), this.queueCompute());
    }
    getLayoutSpecs(e) {
        return this.listeners.get(e);
    }
}
let f = r.createContext(new m(!0));
function p(e, t, n) {
    return t && 0 !== e ? 20 * Math.max(e / 5, 0) : n;
}
let g = { mass: 0.8, friction: 25, tension: 320 };
n.d(
    t,
    {},
    {
        Fn: m,
        Gt: f,
        Ru: function (e, t, n) {
            let [a, m] = (0, i.z)(
                    () => ({ from: { opacity: 0, scale: 1, transform: 0, height: 0, contentOpacity: 1 } }),
                    void 0,
                    [],
                ),
                A = r.useRef(m),
                v = r.useContext(f),
                b = r.useMemo(() => {
                    let t = !1;
                    return (n) => {
                        null == n
                            ? v.unsubscribe(e)
                            : v.subscribe(e, n, (n) => {
                                  let { locked: r, matchHeight: i, height: l, top: a, index: m } = n;
                                  if (s.default.getCurrentUser()?.isStaff()) {
                                      let t = o.A.getWindow(d.f),
                                          n = null != t ? u.A.windowSize((0, c.Q2)(t)) : void 0;
                                      h.info(
                                          "Notification layout update",
                                          { id: e, locked: r, matchHeight: i, height: l, top: a, index: m },
                                          n,
                                      );
                                  }
                                  let { current: f } = A,
                                      v = {
                                          opacity: r && m > 4 ? 0 : r ? Math.min(1 - m / 4, 1) : 1,
                                          scale: r ? Math.min(1 - m / 4, 1) : 1,
                                          transform: p(m, r, a),
                                          contentOpacity: r && m > 0 ? 0 : 1,
                                          height: r ? i : l,
                                      };
                                  (f({
                                      from: t
                                          ? void 0
                                          : {
                                                opacity: 0,
                                                scale: 1.1,
                                                transform: -((r ? i : l) * 1),
                                                contentOpacity: 1,
                                                height: r ? i : l,
                                            },
                                      to: v,
                                      config: g,
                                  }),
                                      (t = !0));
                              });
                    };
                }, [e, v]);
            return (
                r.useLayoutEffect(() => {
                    if (t === l.wL.YEETED) {
                        let t = v.getLayoutSpecs(e);
                        if (null == t) return void n();
                        (A.current({
                            to: {
                                scale: 0.8,
                                opacity: 0,
                                transform: p(t.index, v.locked, t.top) + (v.locked ? 0 : t.height / 2),
                            },
                            config: g,
                        }),
                            setTimeout(n, 300));
                    }
                }, [t, n, e, v]),
                { ref: b, springs: a }
            );
        },
    },
);
