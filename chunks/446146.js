var i = n(582128),
    l = n(333007),
    r = n(972150),
    s = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { node: t, target: n, floating: r, floatingTarget: s, frozen: a = !1, children: o } = e,
                u = i.useRef(new Set());
            return (
                i.useLayoutEffect(() => {
                    if (a) return;
                    let e = r ? s.current : n;
                    null != e && t.moveTo(e);
                }, [t, n, r, s, a]),
                i.useEffect(() => {
                    let e = u.current;
                    return (
                        e.add(t),
                        () => {
                            (e.delete(t),
                                queueMicrotask(() => {
                                    e.has(t) || t.remove();
                                }));
                        }
                    );
                }, [t]),
                (0, l.createPortal)(o, t.element)
            );
        },
        M: class {
            element = document.createElement("div");
            constructor() {
                this.element.className = s.rH;
            }
            moveTo(e) {
                if (e.ownerDocument !== this.element.ownerDocument) return !1;
                if (this.element.parentElement === e) return !0;
                if (r.BC.isFrozen(this.element)) return !1;
                try {
                    return (
                        this.element.isConnected ? e.moveBefore(this.element, null) : e.appendChild(this.element), !0
                    );
                } catch {
                    return !1;
                }
            }
            park() {
                return this.moveTo(document.body);
            }
            remove() {
                this.element.remove();
            }
        },
    },
);
