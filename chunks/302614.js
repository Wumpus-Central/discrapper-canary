var r = n(477900),
    i = n(582128),
    l = n(503698),
    a = n.n(l),
    o = n(732787),
    s = n.n(o),
    u = n(115560),
    c = n(855986),
    d = n(52133),
    h = n(684013),
    m = n(869146),
    f = n(373954),
    p = n(723702),
    g = n(41984),
    A = n(127242),
    v = n(545807),
    b = n(392164),
    E = n(85290);
function y(e, t, n) {
    return {
        name: e,
        left: Math.ceil(t.left),
        top: Math.ceil(t.top),
        right: Math.ceil(t.right),
        bottom: Math.ceil(t.bottom),
        expireAfterMs: n,
    };
}
let I = i.createContext(
    new (class {
        resizeObserver;
        mutationObserver;
        zones = new Map();
        elements = new Set();
        window;
        constructor(e) {
            this.window = e;
        }
        observe(e, t) {
            if (
                (null == this.resizeObserver &&
                    (this.resizeObserver = new this.window.ResizeObserver(this.handleResize)),
                null == this.mutationObserver)
            ) {
                this.mutationObserver = new MutationObserver(this.handleMutations);
                let e = m.A.getWindow(b.f);
                null != e && this.mutationObserver.observe(e?.document.body, { subtree: !0, attributes: !0 });
            }
            let n = this.zones.get(e);
            null != n && this.resizeObserver.unobserve(n.element);
            let r = e.getBoundingClientRect();
            (this.zones.set(e, { element: e, zone: y(n?.zone.name ?? (0, u.A)(), r, t) }),
                this.elements.add(e),
                this.resizeObserver.observe(e),
                this.updateZones());
        }
        unobserve(e) {
            null != this.zones.get(e) &&
                (this.resizeObserver?.unobserve(e), this.zones.delete(e), this.elements.delete(e), this.updateZones());
        }
        handleResize = () => {
            this.globalUpdate();
        };
        handleMutations = () => {
            this.globalUpdate();
        };
        globalUpdate = s()(
            () => {
                let e = !1;
                for (let [t, n] of this.zones) {
                    let r = t.getBoundingClientRect(),
                        i = y(n.zone.name, r, n.zone.expireAfterMs);
                    (0, d.A)(i, n.zone) || ((e = !0), (n = { element: n.element, zone: i }), this.zones.set(t, n));
                }
                e && this.updateZones();
            },
            250,
            { trailing: !0, maxWait: 1e3 },
        );
        updateZones() {
            if (!p.isPlatformEmbedded) return;
            let e = m.A.getWindow(b.f);
            null != e &&
                h.A.setClickZones(
                    Array.from(this.zones.values()).map((t) => {
                        let { zone: n } = t;
                        return {
                            name: n.name,
                            left: n.left / e.innerWidth,
                            top: n.top / e.innerHeight,
                            right: n.right / e.innerWidth,
                            bottom: n.bottom / e.innerHeight,
                            expireAfterMs: n.expireAfterMs,
                        };
                    }),
                );
        }
        cleanUp() {
            (this.globalUpdate.cancel(),
                this.zones.clear(),
                this.elements.clear(),
                this.resizeObserver?.disconnect(),
                this.mutationObserver?.disconnect(),
                this.updateZones());
        }
    })((0, v.b)()),
);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { observe: t = !0, expireAfterMs: n, className: l, style: o, children: s } = e,
                u = i.useContext(I),
                d = (0, c.bG)([A.A], () => A.A.hasRenderDebugMode(g.x7.ClickZones)),
                h = (0, c.bG)([f.default], () => f.default.disableClickableRegions),
                [{ refHandler: m, setObserve: p }] = i.useState(() => {
                    let e = null;
                    return {
                        setObserve(t, n) {
                            null != e && (t ? u.observe(e, n) : u.unobserve(e));
                        },
                        refHandler(t) {
                            (null != e && u.unobserve(e), (e = t));
                        },
                    };
                });
            return (
                i.useLayoutEffect(() => {
                    p(t && !h, n);
                }, [t, n, p, h]),
                (0, r.jsx)("div", {
                    ref: m,
                    style: o,
                    className: a()(l, E.v, d && E.p),
                    "data-click-zone": !0,
                    children: s,
                })
            );
        },
    },
);
