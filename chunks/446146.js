var i = n(582128),
    s = n(333007),
    l = n(972150),
    r = n(132977);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { node: t, target: n, floating: l, floatingTarget: r, frozen: a = !1, children: o } = e,
                u = i.useRef(new Set());
            return (
                i.useLayoutEffect(() => {
                    if (a) return;
                    let e = l ? r.current : n;
                    null != e && t.moveTo(e);
                }, [t, n, l, r, a]),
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
                (0, s.createPortal)(o, t.element)
            );
        },
        M: class {
            element = document.createElement("div");
            constructor() {
                this.element.className = r.rH;
            }
            moveTo(e) {
                if (this.element.parentElement === e) return !0;
                if (l.BC.isFrozen(this.element)) return !1;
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
