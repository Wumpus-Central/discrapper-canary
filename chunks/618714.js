var n;
((n = function () {
    "use strict";
    var e,
        t,
        n,
        i,
        a,
        o,
        s,
        l,
        u = "u" > typeof window ? window : (r.g, r.g),
        c = (u.cancelRequestAnimationFrame && u.requestAnimationFrame) || setTimeout,
        d = u.cancelRequestAnimationFrame || clearTimeout,
        f = [],
        h = 0,
        p = !1,
        m = 7,
        g = 35,
        y = 125,
        v = 0,
        b = 0,
        _ = 0,
        w = {
            get didTimeout() {
                return !1;
            },
            timeRemaining: function () {
                var e = m - (Date.now() - b);
                return e < 0 ? 0 : e;
            },
        },
        E =
            ((e = function () {
                ((m = 22), (y = 66), (g = 0));
            }),
            (i = function () {
                var r = Date.now() - n;
                r < 99 ? (t = setTimeout(i, 99 - r)) : ((t = null), e());
            }),
            function () {
                ((n = Date.now()), t || (t = setTimeout(i, 99)));
            });
    function x() {
        (125 != y && ((m = 7), (y = 125), (g = 35), p && (p && (l && d(l), s && clearTimeout(s), (p = !1)), P())), E());
    }
    function T() {
        ((l = null), (s = setTimeout(S, 0)));
    }
    function C() {
        ((s = null), c(T));
    }
    function P() {
        p ||
            ((o = y - (Date.now() - b)),
            (a = Date.now()),
            (p = !0),
            g && o < g && (o = g),
            o > 9 ? (s = setTimeout(C, o)) : ((o = 0), C()));
    }
    function S() {
        var e,
            t,
            r,
            n = m > 9 ? 9 : 1;
        if (((b = Date.now()), (p = !1), (s = null), h > 2 || b - o - 50 < a))
            for (t = 0, r = f.length; t < r && w.timeRemaining() > n; t++) ((e = f.shift()), _++, e && e(w));
        f.length ? P() : (h = 0);
    }
    function k(e) {
        return (v++, f.push(e), P(), v);
    }
    function A(e) {
        var t = e - 1 - _;
        f[t] && (f[t] = null);
    }
    if (u.requestIdleCallback && u.cancelIdleCallback)
        try {
            u.requestIdleCallback(function () {}, { timeout: 0 });
        } catch (e) {
            !(function (e) {
                var t, r;
                if (
                    ((u.requestIdleCallback = function (t, r) {
                        return r && "number" == typeof r.timeout ? e(t, r.timeout) : e(t);
                    }),
                    u.IdleCallbackDeadline && (t = IdleCallbackDeadline.prototype))
                ) {
                    if (!(r = Object.getOwnPropertyDescriptor(t, "timeRemaining")) || !r.configurable || !r.get) return;
                    Object.defineProperty(t, "timeRemaining", {
                        value: function () {
                            return r.get.call(this);
                        },
                        enumerable: !0,
                        configurable: !0,
                    });
                }
            })(u.requestIdleCallback);
        }
    else
        ((u.requestIdleCallback = k),
            (u.cancelIdleCallback = A),
            u.document &&
                document.addEventListener &&
                (u.addEventListener("scroll", x, !0),
                u.addEventListener("resize", x),
                document.addEventListener("focus", x, !0),
                document.addEventListener("mouseover", x, !0),
                ["click", "keypress", "touchstart", "mousedown"].forEach(function (e) {
                    document.addEventListener(e, x, { capture: !0, passive: !0 });
                }),
                u.MutationObserver &&
                    new MutationObserver(x).observe(document.documentElement, {
                        childList: !0,
                        subtree: !0,
                        attributes: !0,
                    })));
    return { request: k, cancel: A };
}),
    "function" == typeof define && define.amd
        ? define([], n)
        : e.exports
          ? (e.exports = n())
          : (window.idleCallbackShim = n()));
