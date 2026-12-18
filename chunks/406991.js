r.d(t, { tb: () => H });
var u,
    n,
    a,
    o = [],
    i = "ResizeObserver loop completed with undelivered notifications.",
    s = function () {
        var e;
        ("function" == typeof ErrorEvent
            ? (e = new ErrorEvent("error", { message: i }))
            : ((e = document.createEvent("Event")).initEvent("error", !1, !1), (e.message = i)),
            window.dispatchEvent(e));
    };
(((u = n || (n = {})).BORDER_BOX = "border-box"),
    (u.CONTENT_BOX = "content-box"),
    (u.DEVICE_PIXEL_CONTENT_BOX = "device-pixel-content-box"));
var l = function (e) {
        return Object.freeze(e);
    },
    c = function (e, t) {
        ((this.inlineSize = e), (this.blockSize = t), l(this));
    },
    f = (function () {
        function e(e, t, r, u) {
            return (
                (this.x = e),
                (this.y = t),
                (this.width = r),
                (this.height = u),
                (this.top = this.y),
                (this.left = this.x),
                (this.bottom = this.top + this.height),
                (this.right = this.left + this.width),
                l(this)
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
    d = function (e) {
        return e instanceof SVGElement && "getBBox" in e;
    },
    D = function (e) {
        if (d(e)) {
            var t = e.getBBox(),
                r = t.width,
                u = t.height;
            return !r && !u;
        }
        var n = e.offsetWidth,
            a = e.offsetHeight;
        return !(n || a || e.getClientRects().length);
    },
    h = function (e) {
        if (e instanceof Element) return !0;
        var t,
            r = null == (t = null == e ? void 0 : e.ownerDocument) ? void 0 : t.defaultView;
        return !!(r && e instanceof r.Element);
    },
    C = function (e) {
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
    v = "u" > typeof window ? window : {},
    p = new WeakMap(),
    g = /auto|scroll/,
    B = /^tb|vertical/,
    E = /msie|trident/i.test(v.navigator && v.navigator.userAgent),
    A = function (e) {
        return parseFloat(e || "0");
    },
    F = function (e, t, r) {
        return (
            void 0 === e && (e = 0),
            void 0 === t && (t = 0),
            void 0 === r && (r = !1),
            new c((r ? t : e) || 0, (r ? e : t) || 0)
        );
    },
    m = l({ devicePixelContentBoxSize: F(), borderBoxSize: F(), contentBoxSize: F(), contentRect: new f(0, 0, 0, 0) }),
    b = function (e, t) {
        if ((void 0 === t && (t = !1), p.has(e) && !t)) return p.get(e);
        if (D(e)) return (p.set(e, m), m);
        var r = getComputedStyle(e),
            u = d(e) && e.ownerSVGElement && e.getBBox(),
            n = !E && "border-box" === r.boxSizing,
            a = B.test(r.writingMode || ""),
            o = !u && g.test(r.overflowY || ""),
            i = !u && g.test(r.overflowX || ""),
            s = u ? 0 : A(r.paddingTop),
            c = u ? 0 : A(r.paddingRight),
            h = u ? 0 : A(r.paddingBottom),
            C = u ? 0 : A(r.paddingLeft),
            v = u ? 0 : A(r.borderTopWidth),
            b = u ? 0 : A(r.borderRightWidth),
            w = u ? 0 : A(r.borderBottomWidth),
            y = u ? 0 : A(r.borderLeftWidth),
            x = C + c,
            O = s + h,
            k = y + b,
            P = v + w,
            S = i ? e.offsetHeight - P - e.clientHeight : 0,
            T = o ? e.offsetWidth - k - e.clientWidth : 0,
            j = u ? u.width : A(r.width) - (n ? x + k : 0) - T,
            R = u ? u.height : A(r.height) - (n ? O + P : 0) - S,
            N = j + x + T + k,
            M = R + O + S + P,
            K = l({
                devicePixelContentBoxSize: F(Math.round(j * devicePixelRatio), Math.round(R * devicePixelRatio), a),
                borderBoxSize: F(N, M, a),
                contentBoxSize: F(j, R, a),
                contentRect: new f(C, s, j, R),
            });
        return (p.set(e, K), K);
    },
    w = function (e, t, r) {
        var u = b(e, r),
            a = u.borderBoxSize,
            o = u.contentBoxSize,
            i = u.devicePixelContentBoxSize;
        switch (t) {
            case n.DEVICE_PIXEL_CONTENT_BOX:
                return i;
            case n.BORDER_BOX:
                return a;
            default:
                return o;
        }
    },
    y = function (e) {
        var t = b(e);
        ((this.target = e),
            (this.contentRect = t.contentRect),
            (this.borderBoxSize = l([t.borderBoxSize])),
            (this.contentBoxSize = l([t.contentBoxSize])),
            (this.devicePixelContentBoxSize = l([t.devicePixelContentBoxSize])));
    },
    x = function (e) {
        if (D(e)) return 1 / 0;
        for (var t = 0, r = e.parentNode; r;) ((t += 1), (r = r.parentNode));
        return t;
    },
    O = function () {
        var e = 1 / 0,
            t = [];
        o.forEach(function (r) {
            if (0 !== r.activeTargets.length) {
                var u = [];
                (r.activeTargets.forEach(function (t) {
                    var r = new y(t.target),
                        n = x(t.target);
                    (u.push(r), (t.lastReportedSize = w(t.target, t.observedBox)), n < e && (e = n));
                }),
                    t.push(function () {
                        r.callback.call(r.observer, u, r.observer);
                    }),
                    r.activeTargets.splice(0, r.activeTargets.length));
            }
        });
        for (var r = 0; r < t.length; r++) (0, t[r])();
        return e;
    },
    k = function (e) {
        o.forEach(function (t) {
            (t.activeTargets.splice(0, t.activeTargets.length),
                t.skippedTargets.splice(0, t.skippedTargets.length),
                t.observationTargets.forEach(function (r) {
                    r.isActive() && (x(r.target) > e ? t.activeTargets.push(r) : t.skippedTargets.push(r));
                }));
        });
    },
    P = function () {
        var e = 0;
        for (
            k(0);
            o.some(function (e) {
                return e.activeTargets.length > 0;
            });
        )
            k((e = O()));
        return (
            o.some(function (e) {
                return e.skippedTargets.length > 0;
            }) && s(),
            e > 0
        );
    },
    S = [],
    T = function (e) {
        if (!a) {
            var t = 0,
                r = document.createTextNode("");
            (new MutationObserver(function () {
                return S.splice(0).forEach(function (e) {
                    return e();
                });
            }).observe(r, { characterData: !0 }),
                (a = function () {
                    r.textContent = "".concat(t ? t-- : t++);
                }));
        }
        (S.push(e), a());
    },
    j = function (e) {
        T(function () {
            requestAnimationFrame(e);
        });
    },
    R = 0,
    N = { attributes: !0, characterData: !0, childList: !0, subtree: !0 },
    M = [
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
    K = function (e) {
        return (void 0 === e && (e = 0), Date.now() + e);
    },
    W = !1,
    _ = new ((function () {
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
                if ((void 0 === e && (e = 250), !W)) {
                    W = !0;
                    var r = K(e);
                    j(function () {
                        var u = !1;
                        try {
                            u = P();
                        } finally {
                            if (((W = !1), (e = r - K()), !R)) return;
                            u ? t.run(1e3) : e > 0 ? t.run(e) : t.start();
                        }
                    });
                }
            }),
            (e.prototype.schedule = function () {
                (this.stop(), this.run());
            }),
            (e.prototype.observe = function () {
                var e = this,
                    t = function () {
                        return e.observer && e.observer.observe(document.body, N);
                    };
                document.body ? t() : v.addEventListener("DOMContentLoaded", t);
            }),
            (e.prototype.start = function () {
                var e = this;
                this.stopped &&
                    ((this.stopped = !1),
                    (this.observer = new MutationObserver(this.listener)),
                    this.observe(),
                    M.forEach(function (t) {
                        return v.addEventListener(t, e.listener, !0);
                    }));
            }),
            (e.prototype.stop = function () {
                var e = this;
                this.stopped ||
                    (this.observer && this.observer.disconnect(),
                    M.forEach(function (t) {
                        return v.removeEventListener(t, e.listener, !0);
                    }),
                    (this.stopped = !0));
            }),
            e
        );
    })())(),
    L = function (e) {
        (!R && e > 0 && _.start(), (R += e) || _.stop());
    },
    z = (function () {
        function e(e, t) {
            ((this.target = e),
                (this.observedBox = t || n.CONTENT_BOX),
                (this.lastReportedSize = { inlineSize: 0, blockSize: 0 }));
        }
        return (
            (e.prototype.isActive = function () {
                var e,
                    t = w(this.target, this.observedBox, !0);
                return (
                    d((e = this.target)) ||
                        C(e) ||
                        "inline" !== getComputedStyle(e).display ||
                        (this.lastReportedSize = t),
                    this.lastReportedSize.inlineSize !== t.inlineSize || this.lastReportedSize.blockSize !== t.blockSize
                );
            }),
            e
        );
    })(),
    I = function (e, t) {
        ((this.activeTargets = []),
            (this.skippedTargets = []),
            (this.observationTargets = []),
            (this.observer = e),
            (this.callback = t));
    },
    q = new WeakMap(),
    V = function (e, t) {
        for (var r = 0; r < e.length; r += 1) if (e[r].target === t) return r;
        return -1;
    },
    Q = (function () {
        function e() {}
        return (
            (e.connect = function (e, t) {
                var r = new I(e, t);
                q.set(e, r);
            }),
            (e.observe = function (e, t, r) {
                var u = q.get(e),
                    n = 0 === u.observationTargets.length;
                0 > V(u.observationTargets, t) &&
                    (n && o.push(u), u.observationTargets.push(new z(t, r && r.box)), L(1), _.schedule());
            }),
            (e.unobserve = function (e, t) {
                var r = q.get(e),
                    u = V(r.observationTargets, t),
                    n = 1 === r.observationTargets.length;
                u >= 0 && (n && o.splice(o.indexOf(r), 1), r.observationTargets.splice(u, 1), L(-1));
            }),
            (e.disconnect = function (e) {
                var t = this,
                    r = q.get(e);
                (r.observationTargets.slice().forEach(function (r) {
                    return t.unobserve(e, r.target);
                }),
                    r.activeTargets.splice(0, r.activeTargets.length));
            }),
            e
        );
    })(),
    H = (function () {
        function e(e) {
            if (0 == arguments.length)
                throw TypeError("Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.");
            if ("function" != typeof e)
                throw TypeError(
                    "Failed to construct 'ResizeObserver': The callback provided as parameter 1 is not a function.",
                );
            Q.connect(this, e);
        }
        return (
            (e.prototype.observe = function (e, t) {
                if (0 == arguments.length)
                    throw TypeError(
                        "Failed to execute 'observe' on 'ResizeObserver': 1 argument required, but only 0 present.",
                    );
                if (!h(e))
                    throw TypeError(
                        "Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element",
                    );
                Q.observe(this, e, t);
            }),
            (e.prototype.unobserve = function (e) {
                if (0 == arguments.length)
                    throw TypeError(
                        "Failed to execute 'unobserve' on 'ResizeObserver': 1 argument required, but only 0 present.",
                    );
                if (!h(e))
                    throw TypeError(
                        "Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'Element",
                    );
                Q.unobserve(this, e);
            }),
            (e.prototype.disconnect = function () {
                Q.disconnect(this);
            }),
            (e.toString = function () {
                return "function ResizeObserver () { [polyfill code] }";
            }),
            e
        );
    })();
