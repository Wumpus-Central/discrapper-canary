function n(e, t) {
    var n = e.length;
    for (e.push(t); 0 < n;) {
        var r = (n - 1) >>> 1,
            a = e[r];
        if (0 < o(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break;
    }
}
function r(e) {
    return 0 === e.length ? null : e[0];
}
function a(e) {
    if (0 === e.length) return null;
    var t = e[0],
        n = e.pop();
    if (n !== t) {
        e[0] = n;
        for (var r = 0, a = e.length, i = a >>> 1; r < i;) {
            var u = 2 * (r + 1) - 1,
                l = e[u],
                s = u + 1,
                c = e[s];
            if (0 > o(l, n))
                s < a && 0 > o(c, l) ? ((e[r] = c), (e[s] = n), (r = s)) : ((e[r] = l), (e[u] = n), (r = u));
            else if (s < a && 0 > o(c, n)) ((e[r] = c), (e[s] = n), (r = s));
            else break;
        }
    }
    return t;
}
function o(e, t) {
    var n = e.sortIndex - t.sortIndex;
    return 0 !== n ? n : e.id - t.id;
}
if (((t.unstable_now = void 0), "object" == typeof performance && "function" == typeof performance.now)) {
    var i,
        u = performance;
    t.unstable_now = function () {
        return u.now();
    };
} else {
    var l = Date,
        s = l.now();
    t.unstable_now = function () {
        return l.now() - s;
    };
}
var c = [],
    f = [],
    d = 1,
    h = null,
    p = 3,
    y = !1,
    m = !1,
    v = !1,
    g = !1,
    b = "function" == typeof setTimeout ? setTimeout : null,
    w = "function" == typeof clearTimeout ? clearTimeout : null,
    _ = "u" > typeof setImmediate ? setImmediate : null;
function k(e) {
    for (var t = r(f); null !== t;) {
        if (null === t.callback) a(f);
        else if (t.startTime <= e) (a(f), (t.sortIndex = t.expirationTime), n(c, t));
        else break;
        t = r(f);
    }
}
function x(e) {
    if (((v = !1), k(e), !m))
        if (null !== r(c)) ((m = !0), S || ((S = !0), i()));
        else {
            var t = r(f);
            null !== t && P(x, t.startTime - e);
        }
}
var S = !1,
    O = -1,
    E = 5,
    T = -1;
function C() {
    return !!g || !(t.unstable_now() - T < E);
}
function R() {
    if (((g = !1), S)) {
        var e = t.unstable_now();
        T = e;
        var n = !0;
        try {
            r: {
                ((m = !1), v && ((v = !1), w(O), (O = -1)), (y = !0));
                var o = p;
                try {
                    a: {
                        for (k(e), h = r(c); null !== h && !(h.expirationTime > e && C());) {
                            var u = h.callback;
                            if ("function" == typeof u) {
                                ((h.callback = null), (p = h.priorityLevel));
                                var l = u(h.expirationTime <= e);
                                if (((e = t.unstable_now()), "function" == typeof l)) {
                                    ((h.callback = l), k(e), (n = !0));
                                    break a;
                                }
                                (h === r(c) && a(c), k(e));
                            } else a(c);
                            h = r(c);
                        }
                        if (null !== h) n = !0;
                        else {
                            var s = r(f);
                            (null !== s && P(x, s.startTime - e), (n = !1));
                        }
                    }
                    break r;
                } finally {
                    ((h = null), (p = o), (y = !1));
                }
            }
        } finally {
            n ? i() : (S = !1);
        }
    }
}
if ("function" == typeof _)
    i = function () {
        _(R);
    };
else if ("u" > typeof MessageChannel) {
    var A = new MessageChannel(),
        M = A.port2;
    ((A.port1.onmessage = R),
        (i = function () {
            M.postMessage(null);
        }));
} else
    i = function () {
        b(R, 0);
    };
function P(e, n) {
    O = b(function () {
        e(t.unstable_now());
    }, n);
}
((t.unstable_IdlePriority = 5),
    (t.unstable_ImmediatePriority = 1),
    (t.unstable_LowPriority = 4),
    (t.unstable_NormalPriority = 3),
    (t.unstable_Profiling = null),
    (t.unstable_UserBlockingPriority = 2),
    (t.unstable_cancelCallback = function (e) {
        e.callback = null;
    }),
    (t.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
            ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
              )
            : (E = 0 < e ? Math.floor(1e3 / e) : 5);
    }),
    (t.unstable_getCurrentPriorityLevel = function () {
        return p;
    }),
    (t.unstable_next = function (e) {
        switch (p) {
            case 1:
            case 2:
            case 3:
                var t = 3;
                break;
            default:
                t = p;
        }
        var n = p;
        p = t;
        try {
            return e();
        } finally {
            p = n;
        }
    }),
    (t.unstable_requestPaint = function () {
        g = !0;
    }),
    (t.unstable_runWithPriority = function (e, t) {
        switch (e) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                e = 3;
        }
        var n = p;
        p = e;
        try {
            return t();
        } finally {
            p = n;
        }
    }),
    (t.unstable_scheduleCallback = function (e, a, o) {
        var u = t.unstable_now();
        switch (
            ((o = "object" == typeof o && null !== o && "number" == typeof (o = o.delay) && 0 < o ? u + o : u), e)
        ) {
            case 1:
                var l = -1;
                break;
            case 2:
                l = 250;
                break;
            case 5:
                l = 0x3fffffff;
                break;
            case 4:
                l = 1e4;
                break;
            default:
                l = 5e3;
        }
        return (
            (l = o + l),
            (e = { id: d++, callback: a, priorityLevel: e, startTime: o, expirationTime: l, sortIndex: -1 }),
            o > u
                ? ((e.sortIndex = o),
                  n(f, e),
                  null === r(c) && e === r(f) && (v ? (w(O), (O = -1)) : (v = !0), P(x, o - u)))
                : ((e.sortIndex = l), n(c, e), m || y || ((m = !0), S || ((S = !0), i()))),
            e
        );
    }),
    (t.unstable_shouldYield = C),
    (t.unstable_wrapCallback = function (e) {
        var t = p;
        return function () {
            var n = p;
            p = t;
            try {
                return e.apply(this, arguments);
            } finally {
                p = n;
            }
        };
    }));
