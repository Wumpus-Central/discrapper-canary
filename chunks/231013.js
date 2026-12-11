function n(e, t) {
    var n = e.length;
    for (e.push(t); 0 < n;) {
        var r = (n - 1) >>> 1,
            i = e[r];
        if (0 < a(i, t)) ((e[r] = t), (e[n] = i), (n = r));
        else break;
    }
}
function r(e) {
    return 0 === e.length ? null : e[0];
}
function i(e) {
    if (0 === e.length) return null;
    var t = e[0],
        n = e.pop();
    if (n !== t) {
        e[0] = n;
        for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
            var u = 2 * (r + 1) - 1,
                s = e[u],
                l = u + 1,
                c = e[l];
            if (0 > a(s, n))
                l < i && 0 > a(c, s) ? ((e[r] = c), (e[l] = n), (r = l)) : ((e[r] = s), (e[u] = n), (r = u));
            else if (l < i && 0 > a(c, n)) ((e[r] = c), (e[l] = n), (r = l));
            else break;
        }
    }
    return t;
}
function a(e, t) {
    var n = e.sortIndex - t.sortIndex;
    return 0 !== n ? n : e.id - t.id;
}
if (((t.unstable_now = void 0), "object" == typeof performance && "function" == typeof performance.now)) {
    var o,
        u = performance;
    t.unstable_now = function () {
        return u.now();
    };
} else {
    var s = Date,
        l = s.now();
    t.unstable_now = function () {
        return s.now() - l;
    };
}
var c = [],
    f = [],
    d = 1,
    h = null,
    p = 3,
    m = !1,
    y = !1,
    v = !1,
    g = !1,
    b = "function" == typeof setTimeout ? setTimeout : null,
    _ = "function" == typeof clearTimeout ? clearTimeout : null,
    w = "u" > typeof setImmediate ? setImmediate : null;
function k(e) {
    for (var t = r(f); null !== t;) {
        if (null === t.callback) i(f);
        else if (t.startTime <= e) (i(f), (t.sortIndex = t.expirationTime), n(c, t));
        else break;
        t = r(f);
    }
}
function x(e) {
    if (((v = !1), k(e), !y))
        if (null !== r(c)) ((y = !0), S || ((S = !0), o()));
        else {
            var t = r(f);
            null !== t && j(x, t.startTime - e);
        }
}
var S = !1,
    O = -1,
    E = 5,
    T = -1;
function A() {
    return !!g || !(t.unstable_now() - T < E);
}
function P() {
    if (((g = !1), S)) {
        var e = t.unstable_now();
        T = e;
        var n = !0;
        try {
            r: {
                ((y = !1), v && ((v = !1), _(O), (O = -1)), (m = !0));
                var a = p;
                try {
                    i: {
                        for (k(e), h = r(c); null !== h && !(h.expirationTime > e && A());) {
                            var u = h.callback;
                            if ("function" == typeof u) {
                                ((h.callback = null), (p = h.priorityLevel));
                                var s = u(h.expirationTime <= e);
                                if (((e = t.unstable_now()), "function" == typeof s)) {
                                    ((h.callback = s), k(e), (n = !0));
                                    break i;
                                }
                                (h === r(c) && i(c), k(e));
                            } else i(c);
                            h = r(c);
                        }
                        if (null !== h) n = !0;
                        else {
                            var l = r(f);
                            (null !== l && j(x, l.startTime - e), (n = !1));
                        }
                    }
                    break r;
                } finally {
                    ((h = null), (p = a), (m = !1));
                }
            }
        } finally {
            n ? o() : (S = !1);
        }
    }
}
if ("function" == typeof w)
    o = function () {
        w(P);
    };
else if ("u" > typeof MessageChannel) {
    var C = new MessageChannel(),
        R = C.port2;
    ((C.port1.onmessage = P),
        (o = function () {
            R.postMessage(null);
        }));
} else
    o = function () {
        b(P, 0);
    };
function j(e, n) {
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
    (t.unstable_scheduleCallback = function (e, i, a) {
        var u = t.unstable_now();
        switch (
            ((a = "object" == typeof a && null !== a && "number" == typeof (a = a.delay) && 0 < a ? u + a : u), e)
        ) {
            case 1:
                var s = -1;
                break;
            case 2:
                s = 250;
                break;
            case 5:
                s = 0x3fffffff;
                break;
            case 4:
                s = 1e4;
                break;
            default:
                s = 5e3;
        }
        return (
            (s = a + s),
            (e = { id: d++, callback: i, priorityLevel: e, startTime: a, expirationTime: s, sortIndex: -1 }),
            a > u
                ? ((e.sortIndex = a),
                  n(f, e),
                  null === r(c) && e === r(f) && (v ? (_(O), (O = -1)) : (v = !0), j(x, a - u)))
                : ((e.sortIndex = s), n(c, e), y || m || ((y = !0), S || ((S = !0), o()))),
            e
        );
    }),
    (t.unstable_shouldYield = A),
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
