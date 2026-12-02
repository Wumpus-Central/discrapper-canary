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
        p = 0,
        h = !1,
        m = 7,
        g = 35,
        y = 125,
        v = 0,
        b = 0,
        w = 0,
        _ = {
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
    function C() {
        (125 != y && ((m = 7), (y = 125), (g = 35), h && (h && (l && d(l), s && clearTimeout(s), (h = !1)), S())), E());
    }
    function x() {
        ((l = null), (s = setTimeout(P, 0)));
    }
    function T() {
        ((s = null), c(x));
    }
    function S() {
        h ||
            ((o = y - (Date.now() - b)),
            (a = Date.now()),
            (h = !0),
            g && o < g && (o = g),
            o > 9 ? (s = setTimeout(T, o)) : ((o = 0), T()));
    }
    function P() {
        var e,
            t,
            r,
            n = m > 9 ? 9 : 1;
        if (((b = Date.now()), (h = !1), (s = null), p > 2 || b - o - 50 < a))
            for (t = 0, r = f.length; t < r && _.timeRemaining() > n; t++) ((e = f.shift()), w++, e && e(_));
        f.length ? S() : (p = 0);
    }
    function M(e) {
        return (v++, f.push(e), S(), v);
    }
    function k(e) {
        var t = e - 1 - w;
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
        ((u.requestIdleCallback = M),
            (u.cancelIdleCallback = k),
            u.document &&
                document.addEventListener &&
                (u.addEventListener("scroll", C, !0),
                u.addEventListener("resize", C),
                document.addEventListener("focus", C, !0),
                document.addEventListener("mouseover", C, !0),
                ["click", "keypress", "touchstart", "mousedown"].forEach(function (e) {
                    document.addEventListener(e, C, { capture: !0, passive: !0 });
                }),
                u.MutationObserver &&
                    new MutationObserver(C).observe(document.documentElement, {
                        childList: !0,
                        subtree: !0,
                        attributes: !0,
                    })));
    return { request: M, cancel: k };
}),
    "function" == typeof define && define.amd
        ? define([], n)
        : e.exports
          ? (e.exports = n())
          : (window.idleCallbackShim = n()));
