var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(649852),
    o = n.n(a),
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
    E = n(392164),
    I = n(85290);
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
let C = r.createContext(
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
                let e = m.A.getWindow(E.f);
                null != e && this.mutationObserver.observe(e?.document.body, { subtree: !0, attributes: !0 });
            }
            let n = this.zones.get(e);
            null != n && this.resizeObserver.unobserve(n.element);
            let i = e.getBoundingClientRect();
            (this.zones.set(e, { element: e, zone: y(n?.zone.name ?? (0, u.A)(), i, t) }),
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
        globalUpdate = o()(
            () => {
                let e = !1;
                for (let [t, n] of this.zones) {
                    let i = t.getBoundingClientRect(),
                        r = y(n.zone.name, i, n.zone.expireAfterMs);
                    (0, d.A)(r, n.zone) || ((e = !0), (n = { element: n.element, zone: r }), this.zones.set(t, n));
                }
                e && this.updateZones();
            },
            250,
            { trailing: !0, maxWait: 1e3 },
        );
        updateZones() {
            if (!p.isPlatformEmbedded) return;
            let e = m.A.getWindow(E.f);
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
            let { observe: t = !0, expireAfterMs: n, className: l, style: a, children: o } = e,
                u = r.useContext(C),
                d = (0, c.bG)([A.A], () => A.A.hasRenderDebugMode(g.x7.ClickZones)),
                h = (0, c.bG)([f.default], () => f.default.disableClickableRegions),
                [{ refHandler: m, setObserve: p }] = r.useState(() => {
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
                r.useLayoutEffect(() => {
                    p(t && !h, n);
                }, [t, n, p, h]),
                (0, i.jsx)("div", {
                    ref: m,
                    style: a,
                    className: s()(l, I.v, d && I.p),
                    "data-click-zone": !0,
                    children: o,
                })
            );
        },
    },
);
