r.d(t, { t: () => W });
var n,
    i,
    a,
    o = [],
    s = "ResizeObserver loop completed with undelivered notifications.",
    l = function () {
        var e;
        ("function" == typeof ErrorEvent
            ? (e = new ErrorEvent("error", { message: s }))
            : ((e = document.createEvent("Event")).initEvent("error", !1, !1), (e.message = s)),
            window.dispatchEvent(e));
    };
(((n = i || (i = {})).BORDER_BOX = "border-box"),
    (n.CONTENT_BOX = "content-box"),
    (n.DEVICE_PIXEL_CONTENT_BOX = "device-pixel-content-box"));
var u = (function () {
        function e(e, t, r, n) {
            return (
                (this.x = e),
                (this.y = t),
                (this.width = r),
                (this.height = n),
                (this.top = this.y),
                (this.left = this.x),
                (this.bottom = this.top + this.height),
                (this.right = this.left + this.width),
                Object.freeze(this)
            );
        }
        return (
            (e.prototype.toJSON = function () {
                return {
                    x: this.x,
                    y: this.y,
                    top: this.top,
                    right: this.right,
                    bottom: this.bottom,
                    left: this.left,
                    width: this.width,
                    height: this.height,
                };
            }),
            (e.fromRect = function (t) {
                return new e(t.x, t.y, t.width, t.height);
            }),
            e
        );
    })(),
    c = function (e) {
        return e instanceof SVGElement && "getBBox" in e;
    },
    d = function (e) {
        if (c(e)) {
            var t = e.getBBox(),
                r = t.width,
                n = t.height;
            return !r && !n;
        }
        var i = e.offsetWidth,
            a = e.offsetHeight;
        return !(i || a || e.getClientRects().length);
    },
    f = function (e) {
        var t,
            r = null == (t = null == e ? void 0 : e.ownerDocument) ? void 0 : t.defaultView;
        return !!(r && e instanceof r.Element);
    },
    h = function (e) {
        switch (e.tagName) {
            case "INPUT":
                if ("image" !== e.type) break;
            case "VIDEO":
            case "AUDIO":
            case "EMBED":
            case "OBJECT":
            case "CANVAS":
            case "IFRAME":
            case "IMG":
                return !0;
        }
        return !1;
    },
    p = "u" > typeof window ? window : {},
    m = new Map(),
    g = /auto|scroll/,
    y = /^tb|vertical/,
    v = /msie|trident/i.test(p.navigator && p.navigator.userAgent),
    b = function (e) {
        return parseFloat(e || "0");
    },
    _ = function (e, t, r) {
        return (
            void 0 === e && (e = 0),
            void 0 === t && (t = 0),
            void 0 === r && (r = !1),
            Object.freeze({ inlineSize: (r ? t : e) || 0, blockSize: (r ? e : t) || 0 })
        );
    },
    w = Object.freeze({
        devicePixelContentBoxSize: _(),
        borderBoxSize: _(),
        contentBoxSize: _(),
        contentRect: new u(0, 0, 0, 0),
    }),
    E = function (e) {
        if (m.has(e)) return m.get(e);
        if (d(e)) return (m.set(e, w), w);
        var t = getComputedStyle(e),
            r = c(e) && e.ownerSVGElement && e.getBBox(),
            n = !v && "border-box" === t.boxSizing,
            i = y.test(t.writingMode || ""),
            a = !r && g.test(t.overflowY || ""),
            o = !r && g.test(t.overflowX || ""),
            s = r ? 0 : b(t.paddingTop),
            l = r ? 0 : b(t.paddingRight),
            f = r ? 0 : b(t.paddingBottom),
            h = r ? 0 : b(t.paddingLeft),
            p = r ? 0 : b(t.borderTopWidth),
            E = r ? 0 : b(t.borderRightWidth),
            x = r ? 0 : b(t.borderBottomWidth),
            T = r ? 0 : b(t.borderLeftWidth),
            C = h + l,
            P = s + f,
            S = T + E,
            k = p + x,
            A = o ? e.offsetHeight - k - e.clientHeight : 0,
            M = a ? e.offsetWidth - S - e.clientWidth : 0,
            R = r ? r.width : b(t.width) - (n ? C + S : 0) - M,
            O = r ? r.height : b(t.height) - (n ? P + k : 0) - A,
            I = R + C + M + S,
            D = O + P + A + k,
            L = Object.freeze({
                devicePixelContentBoxSize: _(Math.round(R * devicePixelRatio), Math.round(O * devicePixelRatio), i),
                borderBoxSize: _(I, D, i),
                contentBoxSize: _(R, O, i),
                contentRect: new u(h, s, R, O),
            });
        return (m.set(e, L), L);
    },
    x = function (e, t) {
        var r = E(e),
            n = r.borderBoxSize,
            a = r.contentBoxSize,
            o = r.devicePixelContentBoxSize;
        switch (t) {
            case i.DEVICE_PIXEL_CONTENT_BOX:
                return o;
            case i.BORDER_BOX:
                return n;
            default:
                return a;
        }
    },
    T = function (e) {
        var t = E(e);
        ((this.target = e),
            (this.contentRect = t.contentRect),
            (this.borderBoxSize = [t.borderBoxSize]),
            (this.contentBoxSize = [t.contentBoxSize]),
            (this.devicePixelContentBoxSize = [t.devicePixelContentBoxSize]));
    },
    C = function (e) {
        if (d(e)) return 1 / 0;
        for (var t = 0, r = e.parentNode; r;) ((t += 1), (r = r.parentNode));
        return t;
    },
    P = function () {
        var e = 1 / 0,
            t = [];
        o.forEach(function (r) {
            if (0 !== r.activeTargets.length) {
                var n = [];
                (r.activeTargets.forEach(function (t) {
                    var r = new T(t.target),
                        i = C(t.target);
                    (n.push(r), (t.lastReportedSize = x(t.target, t.observedBox)), i < e && (e = i));
                }),
                    t.push(function () {
                        r.callback.call(r.observer, n, r.observer);
                    }),
                    r.activeTargets.splice(0, r.activeTargets.length));
            }
        });
        for (var r = 0; r < t.length; r++) (0, t[r])();
        return e;
    },
    S = function (e) {
        (m.clear(),
            o.forEach(function (t) {
                (t.activeTargets.splice(0, t.activeTargets.length),
                    t.skippedTargets.splice(0, t.skippedTargets.length),
                    t.observationTargets.forEach(function (r) {
                        r.isActive() && (C(r.target) > e ? t.activeTargets.push(r) : t.skippedTargets.push(r));
                    }));
            }));
    },
    k = function () {
        var e = 0;
        for (
            S(0);
            o.some(function (e) {
                return e.activeTargets.length > 0;
            });
        )
            S((e = P()));
        return (
            o.some(function (e) {
                return e.skippedTargets.length > 0;
            }) && l(),
            e > 0
        );
    },
    A = [],
    M = function (e) {
        if (!a) {
            var t = 0,
                r = document.createTextNode("");
            (new MutationObserver(function () {
                return A.splice(0).forEach(function (e) {
                    return e();
                });
            }).observe(r, { characterData: !0 }),
                (a = function () {
                    r.textContent = "" + (t ? t-- : t++);
                }));
        }
        (A.push(e), a());
    },
    R = function (e) {
        M(function () {
            requestAnimationFrame(e);
        });
    },
    O = 0,
    I = { attributes: !0, characterData: !0, childList: !0, subtree: !0 },
    D = [
        "resize",
        "load",
        "transitionend",
        "animationend",
        "animationstart",
        "animationiteration",
        "keyup",
        "keydown",
        "mouseup",
        "mousedown",
        "mouseover",
        "mouseout",
        "blur",
        "focus",
    ],
    L = !1,
    N = new ((function () {
        function e() {
            var e = this;
            ((this.stopped = !0),
                (this.listener = function () {
                    return e.schedule();
                }));
        }
        return (
            (e.prototype.run = function (e) {
                var t = this;
                L ||
                    ((L = !0),
                    R(function () {
                        var r = !1;
                        try {
                            r = k();
                        } finally {
                            if (((L = !1), !O)) return;
                            r ? t.run(60) : e ? t.run(e - 1) : t.start();
                        }
                    }));
            }),
            (e.prototype.schedule = function () {
                (this.stop(), this.run(12));
            }),
            (e.prototype.observe = function () {
                var e = this,
                    t = function () {
                        return e.observer && e.observer.observe(document.body, I);
                    };
                document.body ? t() : p.addEventListener("DOMContentLoaded", t);
            }),
            (e.prototype.start = function () {
                var e = this;
                this.stopped &&
                    ((this.stopped = !1),
                    (this.observer = new MutationObserver(this.listener)),
                    this.observe(),
                    D.forEach(function (t) {
                        return p.addEventListener(t, e.listener, !0);
                    }));
            }),
            (e.prototype.stop = function () {
                var e = this;
                this.stopped ||
                    (this.observer && this.observer.disconnect(),
                    D.forEach(function (t) {
                        return p.removeEventListener(t, e.listener, !0);
                    }),
                    (this.stopped = !0));
            }),
            e
        );
    })())(),
    F = function (e) {
        (!O && e > 0 && N.start(), (O += e) || N.stop());
    },
    j = (function () {
        function e(e, t) {
            ((this.target = e),
                (this.observedBox = t || i.CONTENT_BOX),
                (this.lastReportedSize = { inlineSize: 0, blockSize: 0 }));
        }
        return (
            (e.prototype.isActive = function () {
                var e,
                    t = x(this.target, this.observedBox);
                return (
                    c((e = this.target)) ||
                        h(e) ||
                        "inline" !== getComputedStyle(e).display ||
                        (this.lastReportedSize = t),
                    this.lastReportedSize.inlineSize !== t.inlineSize || this.lastReportedSize.blockSize !== t.blockSize
                );
            }),
            e
        );
    })(),
    V = function (e, t) {
        ((this.activeTargets = []),
            (this.skippedTargets = []),
            (this.observationTargets = []),
            (this.observer = e),
            (this.callback = t));
    },
    B = new Map(),
    U = function (e, t) {
        for (var r = 0; r < e.length; r += 1) if (e[r].target === t) return r;
        return -1;
    },
    $ = (function () {
        function e() {}
        return (
            (e.connect = function (e, t) {
                var r = new V(e, t);
                (o.push(r), B.set(e, r));
            }),
            (e.observe = function (e, t, r) {
                if (B.has(e)) {
                    var n = B.get(e);
                    0 > U(n.observationTargets, t) &&
                        (n.observationTargets.push(new j(t, r && r.box)), F(1), N.schedule());
                }
            }),
            (e.unobserve = function (e, t) {
                if (B.has(e)) {
                    var r = B.get(e),
                        n = U(r.observationTargets, t);
                    n >= 0 && (r.observationTargets.splice(n, 1), F(-1));
                }
            }),
            (e.disconnect = function (e) {
                if (B.has(e)) {
                    var t = B.get(e);
                    (o.splice(o.indexOf(t), 1), B.delete(e), F(-t.observationTargets.length));
                }
            }),
            e
        );
    })(),
    W = (function () {
        function e(e) {
            if (0 == arguments.length)
                throw TypeError("Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.");
            if ("function" != typeof e)
                throw TypeError(
                    "Failed to construct 'ResizeObserver': The callback provided as parameter 1 is not a function.",
                );
            $.connect(this, e);
        }
        return (
            (e.prototype.observe = function (e, t) {
                if (0 == arguments.length)
                    throw TypeError(
                        "Failed to execute 'observe' on 'ResizeObserver': 1 argument required, but only 0 present.",
                    );
                if (!f(e))
                    throw TypeError(
                        "Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element",
                    );
                $.observe(this, e, t);
            }),
            (e.prototype.unobserve = function (e) {
                if (0 == arguments.length)
                    throw TypeError(
                        "Failed to execute 'unobserve' on 'ResizeObserver': 1 argument required, but only 0 present.",
                    );
                if (!f(e))
                    throw TypeError(
                        "Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'Element",
                    );
                $.unobserve(this, e);
            }),
            (e.prototype.disconnect = function () {
                $.disconnect(this);
            }),
            (e.toString = function () {
                return "function ResizeObserver () { [polyfill code] }";
            }),
            e
        );
    })();
