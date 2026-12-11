var r = n(1139),
    i = n(861193),
    o = n(987701),
    a = n(258635);
function c(t) {
    return "/" === t.charAt(0) ? t : "/" + t;
}
function s(t) {
    return "/" === t.charAt(0) ? t.substr(1) : t;
}
function u(t, e) {
    return 0 === t.toLowerCase().indexOf(e.toLowerCase()) && -1 !== "/?#".indexOf(t.charAt(e.length))
        ? t.substr(e.length)
        : t;
}
function l(t) {
    return "/" === t.charAt(t.length - 1) ? t.slice(0, -1) : t;
}
function f(t) {
    var e = t || "/",
        n = "",
        r = "",
        i = e.indexOf("#");
    -1 !== i && ((r = e.substr(i)), (e = e.substr(0, i)));
    var o = e.indexOf("?");
    return (
        -1 !== o && ((n = e.substr(o)), (e = e.substr(0, o))),
        { pathname: e, search: "?" === n ? "" : n, hash: "#" === r ? "" : r }
    );
}
function h(t) {
    var e = t.pathname,
        n = t.search,
        r = t.hash,
        i = e || "/";
    return (
        n && "?" !== n && (i += "?" === n.charAt(0) ? n : "?" + n),
        r && "#" !== r && (i += "#" === r.charAt(0) ? r : "#" + r),
        i
    );
}
function d(t, e, n, o) {
    var a;
    "string" == typeof t
        ? ((a = f(t)).state = e)
        : (void 0 === (a = (0, r.A)({}, t)).pathname && (a.pathname = ""),
          a.search ? "?" !== a.search.charAt(0) && (a.search = "?" + a.search) : (a.search = ""),
          a.hash ? "#" !== a.hash.charAt(0) && (a.hash = "#" + a.hash) : (a.hash = ""),
          void 0 !== e && void 0 === a.state && (a.state = e));
    try {
        a.pathname = decodeURI(a.pathname);
    } catch (t) {
        if (t instanceof URIError)
            throw URIError(
                'Pathname "' +
                    a.pathname +
                    '" could not be decoded. This is likely caused by an invalid percent-encoding.',
            );
        throw t;
    }
    return (
        n && (a.key = n),
        o
            ? a.pathname
                ? "/" !== a.pathname.charAt(0) && (a.pathname = (0, i.A)(a.pathname, o.pathname))
                : (a.pathname = o.pathname)
            : a.pathname || (a.pathname = "/"),
        a
    );
}
function g() {
    var t = null,
        e = [];
    return {
        setPrompt: function (e) {
            return (
                (t = e),
                function () {
                    t === e && (t = null);
                }
            );
        },
        confirmTransitionTo: function (e, n, r, i) {
            if (null != t) {
                var o = "function" == typeof t ? t(e, n) : t;
                "string" == typeof o ? ("function" == typeof r ? r(o, i) : i(!0)) : i(!1 !== o);
            } else i(!0);
        },
        appendListener: function (t) {
            var n = !0;
            function r() {
                n && t.apply(void 0, arguments);
            }
            return (
                e.push(r),
                function () {
                    ((n = !1),
                        (e = e.filter(function (t) {
                            return t !== r;
                        })));
                }
            );
        },
        notifyListeners: function () {
            for (var t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
            e.forEach(function (t) {
                return t.apply(void 0, n);
            });
        },
    };
}
var p = !!("u" > typeof window && window.document && window.document.createElement);
function v(t, e) {
    e(window.confirm(t));
}
var y = "popstate",
    b = "hashchange";
function m() {
    try {
        return window.history.state || {};
    } catch (t) {
        return {};
    }
}
var w = "hashchange",
    O = {
        hashbang: {
            encodePath: function (t) {
                return "!" === t.charAt(0) ? t : "!/" + s(t);
            },
            decodePath: function (t) {
                return "!" === t.charAt(0) ? t.substr(1) : t;
            },
        },
        noslash: { encodePath: s, decodePath: c },
        slash: { encodePath: c, decodePath: c },
    };
function _(t) {
    var e = t.indexOf("#");
    return -1 === e ? t : t.slice(0, e);
}
function I() {
    var t = window.location.href,
        e = t.indexOf("#");
    return -1 === e ? "" : t.substring(e + 1);
}
function T(t) {
    window.location.replace(_(window.location.href) + "#" + t);
}
function S(t, e, n) {
    return Math.min(Math.max(t, e), n);
}
n.d(
    e,
    {},
    {
        AO: h,
        Fu: function (t, e) {
            return (
                t.pathname === e.pathname &&
                t.search === e.search &&
                t.hash === e.hash &&
                t.key === e.key &&
                (0, o.A)(t.state, e.state)
            );
        },
        Rr: f,
        TM: function (t) {
            (void 0 === t && (t = {}), p || (0, a.A)(!1));
            var e = window.history;
            window.navigator.userAgent.indexOf("Firefox");
            var n = t,
                i = n.getUserConfirmation,
                o = void 0 === i ? v : i,
                s = n.hashType,
                f = t.basename ? l(c(t.basename)) : "",
                y = O[void 0 === s ? "slash" : s],
                b = y.encodePath,
                m = y.decodePath;
            function S() {
                var t = m(I());
                return (f && (t = u(t, f)), d(t));
            }
            var E = g();
            function k(t) {
                ((0, r.A)(H, t), (H.length = e.length), E.notifyListeners(H.location, H.action));
            }
            var P = !1,
                A = null;
            function C() {
                var t = I(),
                    e = b(t);
                if (t !== e) T(e);
                else {
                    var n,
                        r = S(),
                        i = H.location;
                    if ((!P && i.pathname === r.pathname && i.search === r.search && i.hash === r.hash) || A === h(r))
                        return;
                    ((A = null),
                        (n = r),
                        P
                            ? ((P = !1), k())
                            : E.confirmTransitionTo(n, "POP", o, function (t) {
                                  var e, r, i, o, a;
                                  t
                                      ? k({ action: "POP", location: n })
                                      : ((e = n),
                                        (r = H.location),
                                        -1 === (i = x.lastIndexOf(h(r))) && (i = 0),
                                        -1 === (o = x.lastIndexOf(h(e))) && (o = 0),
                                        (a = i - o) && ((P = !0), N(a)));
                              }));
                }
            }
            var D = I(),
                M = b(D);
            D !== M && T(M);
            var R = S(),
                x = [h(R)];
            function N(t) {
                e.go(t);
            }
            var j = 0;
            function L(t) {
                1 === (j += t) && 1 === t ? window.addEventListener(w, C) : 0 === j && window.removeEventListener(w, C);
            }
            var B = !1,
                H = {
                    length: e.length,
                    action: "POP",
                    location: R,
                    createHref: function (t) {
                        var e = document.querySelector("base"),
                            n = "";
                        return (e && e.getAttribute("href") && (n = _(window.location.href)), n + "#" + b(f + h(t)));
                    },
                    push: function (t, e) {
                        var n = "PUSH",
                            r = d(t, void 0, void 0, H.location);
                        E.confirmTransitionTo(r, n, o, function (t) {
                            if (t) {
                                var e = h(r),
                                    i = b(f + e);
                                if (I() !== i) {
                                    ((A = e), (window.location.hash = i));
                                    var o = x.lastIndexOf(h(H.location)),
                                        a = x.slice(0, o + 1);
                                    (a.push(e), (x = a), k({ action: n, location: r }));
                                } else k();
                            }
                        });
                    },
                    replace: function (t, e) {
                        var n = "REPLACE",
                            r = d(t, void 0, void 0, H.location);
                        E.confirmTransitionTo(r, n, o, function (t) {
                            if (t) {
                                var e = h(r),
                                    i = b(f + e);
                                I() !== i && ((A = e), T(i));
                                var o = x.indexOf(h(H.location));
                                (-1 !== o && (x[o] = e), k({ action: n, location: r }));
                            }
                        });
                    },
                    go: N,
                    goBack: function () {
                        N(-1);
                    },
                    goForward: function () {
                        N(1);
                    },
                    block: function (t) {
                        void 0 === t && (t = !1);
                        var e = E.setPrompt(t);
                        return (
                            B || (L(1), (B = !0)),
                            function () {
                                return (B && ((B = !1), L(-1)), e());
                            }
                        );
                    },
                    listen: function (t) {
                        var e = E.appendListener(t);
                        return (
                            L(1),
                            function () {
                                (L(-1), e());
                            }
                        );
                    },
                };
            return H;
        },
        sC: function (t) {
            void 0 === t && (t = {});
            var e = t,
                n = e.getUserConfirmation,
                i = e.initialEntries,
                o = void 0 === i ? ["/"] : i,
                a = e.initialIndex,
                c = e.keyLength,
                s = void 0 === c ? 6 : c,
                u = g();
            function l(t) {
                ((0, r.A)(b, t), (b.length = b.entries.length), u.notifyListeners(b.location, b.action));
            }
            function f() {
                return Math.random().toString(36).substr(2, s);
            }
            var p = S(void 0 === a ? 0 : a, 0, o.length - 1),
                v = o.map(function (t) {
                    return "string" == typeof t ? d(t, void 0, f()) : d(t, void 0, t.key || f());
                });
            function y(t) {
                var e = S(b.index + t, 0, b.entries.length - 1),
                    r = b.entries[e];
                u.confirmTransitionTo(r, "POP", n, function (t) {
                    t ? l({ action: "POP", location: r, index: e }) : l();
                });
            }
            var b = {
                length: v.length,
                action: "POP",
                location: v[p],
                index: p,
                entries: v,
                createHref: h,
                push: function (t, e) {
                    var r = "PUSH",
                        i = d(t, e, f(), b.location);
                    u.confirmTransitionTo(i, r, n, function (t) {
                        if (t) {
                            var e = b.index + 1,
                                n = b.entries.slice(0);
                            (n.length > e ? n.splice(e, n.length - e, i) : n.push(i),
                                l({ action: r, location: i, index: e, entries: n }));
                        }
                    });
                },
                replace: function (t, e) {
                    var r = "REPLACE",
                        i = d(t, e, f(), b.location);
                    u.confirmTransitionTo(i, r, n, function (t) {
                        t && ((b.entries[b.index] = i), l({ action: r, location: i }));
                    });
                },
                go: y,
                goBack: function () {
                    y(-1);
                },
                goForward: function () {
                    y(1);
                },
                canGo: function (t) {
                    var e = b.index + t;
                    return e >= 0 && e < b.entries.length;
                },
                block: function (t) {
                    return (void 0 === t && (t = !1), u.setPrompt(t));
                },
                listen: function (t) {
                    return u.appendListener(t);
                },
            };
            return b;
        },
        yJ: d,
        zR: function (t) {
            (void 0 === t && (t = {}), p || (0, a.A)(!1));
            var e,
                n = window.history,
                i =
                    ((-1 === (e = window.navigator.userAgent).indexOf("Android 2.") &&
                        -1 === e.indexOf("Android 4.0")) ||
                        -1 === e.indexOf("Mobile Safari") ||
                        -1 !== e.indexOf("Chrome") ||
                        -1 !== e.indexOf("Windows Phone")) &&
                    window.history &&
                    "pushState" in window.history,
                o = -1 !== window.navigator.userAgent.indexOf("Trident"),
                s = t,
                f = s.forceRefresh,
                w = void 0 !== f && f,
                O = s.getUserConfirmation,
                _ = void 0 === O ? v : O,
                I = s.keyLength,
                T = void 0 === I ? 6 : I,
                S = t.basename ? l(c(t.basename)) : "";
            function E(t) {
                var e = t || {},
                    n = e.key,
                    r = e.state,
                    i = window.location,
                    o = i.pathname + i.search + i.hash;
                return (S && (o = u(o, S)), d(o, r, n));
            }
            function k() {
                return Math.random().toString(36).substr(2, T);
            }
            var P = g();
            function A(t) {
                ((0, r.A)(W, t), (W.length = n.length), P.notifyListeners(W.location, W.action));
            }
            function C(t) {
                (void 0 !== t.state || -1 !== navigator.userAgent.indexOf("CriOS")) && R(E(t.state));
            }
            function D() {
                R(E(m()));
            }
            var M = !1;
            function R(t) {
                M
                    ? ((M = !1), A())
                    : P.confirmTransitionTo(t, "POP", _, function (e) {
                          var n, r, i, o, a;
                          e
                              ? A({ action: "POP", location: t })
                              : ((n = t),
                                (r = W.location),
                                -1 === (i = N.indexOf(r.key)) && (i = 0),
                                -1 === (o = N.indexOf(n.key)) && (o = 0),
                                (a = i - o) && ((M = !0), L(a)));
                      });
            }
            var x = E(m()),
                N = [x.key];
            function j(t) {
                return S + h(t);
            }
            function L(t) {
                n.go(t);
            }
            var B = 0;
            function H(t) {
                1 === (B += t) && 1 === t
                    ? (window.addEventListener(y, C), o && window.addEventListener(b, D))
                    : 0 === B && (window.removeEventListener(y, C), o && window.removeEventListener(b, D));
            }
            var U = !1,
                W = {
                    length: n.length,
                    action: "POP",
                    location: x,
                    createHref: j,
                    push: function (t, e) {
                        var r = "PUSH",
                            o = d(t, e, k(), W.location);
                        P.confirmTransitionTo(o, r, _, function (t) {
                            if (t) {
                                var e = j(o),
                                    a = o.key,
                                    c = o.state;
                                if (i)
                                    if ((n.pushState({ key: a, state: c }, null, e), w)) window.location.href = e;
                                    else {
                                        var s = N.indexOf(W.location.key),
                                            u = N.slice(0, s + 1);
                                        (u.push(o.key), (N = u), A({ action: r, location: o }));
                                    }
                                else window.location.href = e;
                            }
                        });
                    },
                    replace: function (t, e) {
                        var r = "REPLACE",
                            o = d(t, e, k(), W.location);
                        P.confirmTransitionTo(o, r, _, function (t) {
                            if (t) {
                                var e = j(o),
                                    a = o.key,
                                    c = o.state;
                                if (i)
                                    if ((n.replaceState({ key: a, state: c }, null, e), w)) window.location.replace(e);
                                    else {
                                        var s = N.indexOf(W.location.key);
                                        (-1 !== s && (N[s] = o.key), A({ action: r, location: o }));
                                    }
                                else window.location.replace(e);
                            }
                        });
                    },
                    go: L,
                    goBack: function () {
                        L(-1);
                    },
                    goForward: function () {
                        L(1);
                    },
                    block: function (t) {
                        void 0 === t && (t = !1);
                        var e = P.setPrompt(t);
                        return (
                            U || (H(1), (U = !0)),
                            function () {
                                return (U && ((U = !1), H(-1)), e());
                            }
                        );
                    },
                    listen: function (t) {
                        var e = P.appendListener(t);
                        return (
                            H(1),
                            function () {
                                (H(-1), e());
                            }
                        );
                    },
                };
            return W;
        },
    },
);
