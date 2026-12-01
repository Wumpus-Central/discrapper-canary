var n = r(582128),
    i = function () {
        ((this.locks = []), (this.listeners = []));
    };
function a(e, t, r) {
    void 0 === r && (r = !1);
    var n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: function (e) {
                return e.tabIndex >= 0 && !e.disabled ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
            },
        }),
        i = t.compareDocumentPosition(e),
        a = null;
    (i & Node.DOCUMENT_POSITION_PRECEDING || r
        ? (a = n.firstChild())
        : i & Node.DOCUMENT_POSITION_FOLLOWING && (a = n.lastChild()),
        (null != a ? a : e).focus());
}
((i.prototype.add = function (e, t) {
    var r = { uid: e, setEnabled: t, enabled: !1 };
    (this.toggleLayer(this.current(), !1), this.locks.push(r), this.toggleLayer(r, !0), this.emit());
}),
    (i.prototype.remove = function (e) {
        var t = this.locks.find(function (t) {
            return t.uid === e;
        });
        this.toggleLayer(t, !1);
        var r = this.current(),
            n = null != r && r.uid === e;
        ((this.locks = this.locks.filter(function (t) {
            return t.uid !== e;
        })),
            n && this.toggleLayer(this.current(), !0),
            this.emit());
    }),
    (i.prototype.current = function () {
        return this.locks[this.locks.length - 1];
    }),
    (i.prototype.isActive = function () {
        var e = this.current();
        return null != e && e.enabled;
    }),
    (i.prototype.toggleLayer = function (e, t) {
        null != e && (e.setEnabled(t), (e.enabled = t));
    }),
    (i.prototype.subscribe = function (e) {
        var t = this;
        return (
            this.listeners.push(e),
            e(this.isActive(), this.locks),
            function () {
                return (t.listeners = t.listeners.filter(function (t) {
                    return t !== e;
                }));
            }
        );
    }),
    (i.prototype.emit = function () {
        var e = this,
            t = this.isActive();
        this.listeners.forEach(function (r) {
            return r(t, e.locks);
        });
    }));
var o = new i(),
    s = 0,
    l = (0, n.memo)(function () {
        var e,
            t = (0, n.useState)(!1),
            r = t[0];
        return (
            (e = t[1]),
            (0, n.useEffect)(
                function () {
                    return o.subscribe(e);
                },
                [e],
            ),
            (0, n.createElement)("div", {
                tabIndex: r ? 0 : void 0,
                style: { position: "fixed", opacity: 0, pointerEvents: "none" },
            })
        );
    });
r.d(
    t,
    {},
    {
        Ay: function (e, t) {
            void 0 === t && (t = {});
            var r,
                i,
                l,
                u = t.returnRef,
                c = t.disableReturnRef,
                d = t.attachTo;
            void 0 === d && (d = document);
            var f = t.disable,
                p = d instanceof HTMLElement ? d.ownerDocument : d,
                h =
                    ((r = (0, n.useState)(function () {
                        return "lock-" + s++;
                    })[0]),
                    (i = (0, n.useRef)(!1)),
                    (0, n.useLayoutEffect)(
                        function () {
                            return (
                                o.add(r, function (e) {
                                    return (i.current = e);
                                }),
                                function () {
                                    return o.remove(r);
                                }
                            );
                        },
                        [r],
                    ),
                    i);
            ((0, n.useEffect)(
                function () {
                    f && (h.current = !1);
                },
                [f, h],
            ),
                (0, n.useLayoutEffect)(
                    function () {
                        var t = e.current;
                        function r(t) {
                            requestAnimationFrame(function () {
                                if (h.current) {
                                    var r = e.current;
                                    if (null != r) {
                                        var n = t.target || p.body;
                                        r.contains(n) || (t.preventDefault(), t.stopImmediatePropagation(), a(r, n));
                                    }
                                }
                            });
                        }
                        function n(t) {
                            if (h.current) {
                                var r = e.current;
                                if (null != r) {
                                    (null != t.relatedTarget && t.relatedTarget !== p.body) ||
                                        (t.preventDefault(), r.focus());
                                    var n = t.target || p.body;
                                    r.contains(n) || a(r, n);
                                }
                            }
                        }
                        return (
                            null == t ||
                                null == p.activeElement ||
                                t.contains(p.activeElement) ||
                                null != t.querySelector("[autofocus]") ||
                                a(t, p.activeElement, !0),
                            d.addEventListener("focusin", r, { capture: !0 }),
                            d.addEventListener("focusout", n, { capture: !0 }),
                            function () {
                                (d.removeEventListener("focusin", r, { capture: !0 }),
                                    d.removeEventListener("focusout", n, { capture: !0 }));
                            }
                        );
                    },
                    [d, p, e, h],
                ),
                (l = (0, n.useRef)(document.activeElement)),
                (0, n.useLayoutEffect)(function () {
                    return function () {
                        (null != c && c.current) ||
                            requestAnimationFrame(function () {
                                null == u || null == u.current
                                    ? null == l || null == l.current || l.current.focus()
                                    : u.current.focus();
                            });
                    };
                }, []));
        },
        Ut: l,
        rx: o,
    },
);
