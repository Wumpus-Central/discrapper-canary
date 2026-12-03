var i = n(1139),
    r = n(861193),
    o = n(987701),
    a = n(258635);
function s(t) {
    return "/" === t.charAt(0) ? t : "/" + t;
}
function l(t) {
    return "/" === t.charAt(0) ? t.substr(1) : t;
}
function c(t, e) {
    return 0 === t.toLowerCase().indexOf(e.toLowerCase()) && -1 !== "/?#".indexOf(t.charAt(e.length))
        ? t.substr(e.length)
        : t;
}
function u(t) {
    return "/" === t.charAt(t.length - 1) ? t.slice(0, -1) : t;
}
function h(t) {
    var e = t || "/",
        n = "",
        i = "",
        r = e.indexOf("#");
    -1 !== r && ((i = e.substr(r)), (e = e.substr(0, r)));
    var o = e.indexOf("?");
    return (
        -1 !== o && ((n = e.substr(o)), (e = e.substr(0, o))),
        { pathname: e, search: "?" === n ? "" : n, hash: "#" === i ? "" : i }
    );
}
function f(t) {
    var e = t.pathname,
        n = t.search,
        i = t.hash,
        r = e || "/";
    return (
        n && "?" !== n && (r += "?" === n.charAt(0) ? n : "?" + n),
        i && "#" !== i && (r += "#" === i.charAt(0) ? i : "#" + i),
        r
    );
}
function d(t, e, n, o) {
    var a;
    "string" == typeof t
        ? ((a = h(t)).state = e)
        : (void 0 === (a = (0, i.A)({}, t)).pathname && (a.pathname = ""),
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
                ? "/" !== a.pathname.charAt(0) && (a.pathname = (0, r.A)(a.pathname, o.pathname))
                : (a.pathname = o.pathname)
            : a.pathname || (a.pathname = "/"),
        a
    );
}
function p() {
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
        confirmTransitionTo: function (e, n, i, r) {
            if (null != t) {
                var o = "function" == typeof t ? t(e, n) : t;
                "string" == typeof o ? ("function" == typeof i ? i(o, r) : r(!0)) : r(!1 !== o);
            } else r(!0);
        },
        appendListener: function (t) {
            var n = !0;
            function i() {
                n && t.apply(void 0, arguments);
            }
            return (
                e.push(i),
                function () {
                    ((n = !1),
                        (e = e.filter(function (t) {
                            return t !== i;
                        })));
                }
            );
        },
        notifyListeners: function () {
            for (var t = arguments.length, n = Array(t), i = 0; i < t; i++) n[i] = arguments[i];
            e.forEach(function (t) {
                return t.apply(void 0, n);
            });
        },
    };
}
var g = !!("u" > typeof window && window.document && window.document.createElement);
function m(t, e) {
    e(window.confirm(t));
}
var v = "popstate",
    y = "hashchange";
function w() {
    try {
        return window.history.state || {};
    } catch (t) {
        return {};
    }
}
var x = "hashchange",
    b = {
        hashbang: {
            encodePath: function (t) {
                return "!" === t.charAt(0) ? t : "!/" + l(t);
            },
            decodePath: function (t) {
                return "!" === t.charAt(0) ? t.substr(1) : t;
            },
        },
        noslash: { encodePath: l, decodePath: s },
        slash: { encodePath: s, decodePath: s },
    };
function _(t) {
    var e = t.indexOf("#");
    return -1 === e ? t : t.slice(0, e);
}
function E() {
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
        AO: f,
        Fu: function (t, e) {
            return (
                t.pathname === e.pathname &&
                t.search === e.search &&
                t.hash === e.hash &&
                t.key === e.key &&
                (0, o.A)(t.state, e.state)
            );
        },
        Rr: h,
        TM: function (t) {
            (void 0 === t && (t = {}), g || (0, a.A)(!1));
            var e = window.history;
            window.navigator.userAgent.indexOf("Firefox");
            var n = t,
                r = n.getUserConfirmation,
                o = void 0 === r ? m : r,
                l = n.hashType,
                h = t.basename ? u(s(t.basename)) : "",
                v = b[void 0 === l ? "slash" : l],
                y = v.encodePath,
                w = v.decodePath;
            function S() {
                var t = w(E());
                return (h && (t = c(t, h)), d(t));
            }
            var A = p();
            function C(t) {
                ((0, i.A)(D, t), (D.length = e.length), A.notifyListeners(D.location, D.action));
            }
            var R = !1,
                P = null;
            function k() {
                var t = E(),
                    e = y(t);
                if (t !== e) T(e);
                else {
                    var n,
                        i = S(),
                        r = D.location;
                    if ((!R && r.pathname === i.pathname && r.search === i.search && r.hash === i.hash) || P === f(i))
                        return;
                    ((P = null),
                        (n = i),
                        R
                            ? ((R = !1), C())
                            : A.confirmTransitionTo(n, "POP", o, function (t) {
                                  var e, i, r, o, a;
                                  t
                                      ? C({ action: "POP", location: n })
                                      : ((e = n),
                                        (i = D.location),
                                        -1 === (r = I.lastIndexOf(f(i))) && (r = 0),
                                        -1 === (o = I.lastIndexOf(f(e))) && (o = 0),
                                        (a = r - o) && ((R = !0), U(a)));
                              }));
                }
            }
            var M = E(),
                L = y(M);
            M !== L && T(L);
            var O = S(),
                I = [f(O)];
            function U(t) {
                e.go(t);
            }
            var F = 0;
            function B(t) {
                1 === (F += t) && 1 === t ? window.addEventListener(x, k) : 0 === F && window.removeEventListener(x, k);
            }
            var N = !1,
                D = {
                    length: e.length,
                    action: "POP",
                    location: O,
                    createHref: function (t) {
                        var e = document.querySelector("base"),
                            n = "";
                        return (e && e.getAttribute("href") && (n = _(window.location.href)), n + "#" + y(h + f(t)));
                    },
                    push: function (t, e) {
                        var n = "PUSH",
                            i = d(t, void 0, void 0, D.location);
                        A.confirmTransitionTo(i, n, o, function (t) {
                            if (t) {
                                var e = f(i),
                                    r = y(h + e);
                                if (E() !== r) {
                                    ((P = e), (window.location.hash = r));
                                    var o = I.lastIndexOf(f(D.location)),
                                        a = I.slice(0, o + 1);
                                    (a.push(e), (I = a), C({ action: n, location: i }));
                                } else C();
                            }
                        });
                    },
                    replace: function (t, e) {
                        var n = "REPLACE",
                            i = d(t, void 0, void 0, D.location);
                        A.confirmTransitionTo(i, n, o, function (t) {
                            if (t) {
                                var e = f(i),
                                    r = y(h + e);
                                E() !== r && ((P = e), T(r));
                                var o = I.indexOf(f(D.location));
                                (-1 !== o && (I[o] = e), C({ action: n, location: i }));
                            }
                        });
                    },
                    go: U,
                    goBack: function () {
                        U(-1);
                    },
                    goForward: function () {
                        U(1);
                    },
                    block: function (t) {
                        void 0 === t && (t = !1);
                        var e = A.setPrompt(t);
                        return (
                            N || (B(1), (N = !0)),
                            function () {
                                return (N && ((N = !1), B(-1)), e());
                            }
                        );
                    },
                    listen: function (t) {
                        var e = A.appendListener(t);
                        return (
                            B(1),
                            function () {
                                (B(-1), e());
                            }
                        );
                    },
                };
            return D;
        },
        sC: function (t) {
            void 0 === t && (t = {});
            var e = t,
                n = e.getUserConfirmation,
                r = e.initialEntries,
                o = void 0 === r ? ["/"] : r,
                a = e.initialIndex,
                s = e.keyLength,
                l = void 0 === s ? 6 : s,
                c = p();
            function u(t) {
                ((0, i.A)(y, t), (y.length = y.entries.length), c.notifyListeners(y.location, y.action));
            }
            function h() {
                return Math.random().toString(36).substr(2, l);
            }
            var g = S(void 0 === a ? 0 : a, 0, o.length - 1),
                m = o.map(function (t) {
                    return "string" == typeof t ? d(t, void 0, h()) : d(t, void 0, t.key || h());
                });
            function v(t) {
                var e = S(y.index + t, 0, y.entries.length - 1),
                    i = y.entries[e];
                c.confirmTransitionTo(i, "POP", n, function (t) {
                    t ? u({ action: "POP", location: i, index: e }) : u();
                });
            }
            var y = {
                length: m.length,
                action: "POP",
                location: m[g],
                index: g,
                entries: m,
                createHref: f,
                push: function (t, e) {
                    var i = "PUSH",
                        r = d(t, e, h(), y.location);
                    c.confirmTransitionTo(r, i, n, function (t) {
                        if (t) {
                            var e = y.index + 1,
                                n = y.entries.slice(0);
                            (n.length > e ? n.splice(e, n.length - e, r) : n.push(r),
                                u({ action: i, location: r, index: e, entries: n }));
                        }
                    });
                },
                replace: function (t, e) {
                    var i = "REPLACE",
                        r = d(t, e, h(), y.location);
                    c.confirmTransitionTo(r, i, n, function (t) {
                        t && ((y.entries[y.index] = r), u({ action: i, location: r }));
                    });
                },
                go: v,
                goBack: function () {
                    v(-1);
                },
                goForward: function () {
                    v(1);
                },
                canGo: function (t) {
                    var e = y.index + t;
                    return e >= 0 && e < y.entries.length;
                },
                block: function (t) {
                    return (void 0 === t && (t = !1), c.setPrompt(t));
                },
                listen: function (t) {
                    return c.appendListener(t);
                },
            };
            return y;
        },
        yJ: d,
        zR: function (t) {
            (void 0 === t && (t = {}), g || (0, a.A)(!1));
            var e,
                n = window.history,
                r =
                    ((-1 === (e = window.navigator.userAgent).indexOf("Android 2.") &&
                        -1 === e.indexOf("Android 4.0")) ||
                        -1 === e.indexOf("Mobile Safari") ||
                        -1 !== e.indexOf("Chrome") ||
                        -1 !== e.indexOf("Windows Phone")) &&
                    window.history &&
                    "pushState" in window.history,
                o = -1 !== window.navigator.userAgent.indexOf("Trident"),
                l = t,
                h = l.forceRefresh,
                x = void 0 !== h && h,
                b = l.getUserConfirmation,
                _ = void 0 === b ? m : b,
                E = l.keyLength,
                T = void 0 === E ? 6 : E,
                S = t.basename ? u(s(t.basename)) : "";
            function A(t) {
                var e = t || {},
                    n = e.key,
                    i = e.state,
                    r = window.location,
                    o = r.pathname + r.search + r.hash;
                return (S && (o = c(o, S)), d(o, i, n));
            }
            function C() {
                return Math.random().toString(36).substr(2, T);
            }
            var R = p();
            function P(t) {
                ((0, i.A)(j, t), (j.length = n.length), R.notifyListeners(j.location, j.action));
            }
            function k(t) {
                (void 0 !== t.state || -1 !== navigator.userAgent.indexOf("CriOS")) && O(A(t.state));
            }
            function M() {
                O(A(w()));
            }
            var L = !1;
            function O(t) {
                L
                    ? ((L = !1), P())
                    : R.confirmTransitionTo(t, "POP", _, function (e) {
                          var n, i, r, o, a;
                          e
                              ? P({ action: "POP", location: t })
                              : ((n = t),
                                (i = j.location),
                                -1 === (r = U.indexOf(i.key)) && (r = 0),
                                -1 === (o = U.indexOf(n.key)) && (o = 0),
                                (a = r - o) && ((L = !0), B(a)));
                      });
            }
            var I = A(w()),
                U = [I.key];
            function F(t) {
                return S + f(t);
            }
            function B(t) {
                n.go(t);
            }
            var N = 0;
            function D(t) {
                1 === (N += t) && 1 === t
                    ? (window.addEventListener(v, k), o && window.addEventListener(y, M))
                    : 0 === N && (window.removeEventListener(v, k), o && window.removeEventListener(y, M));
            }
            var V = !1,
                j = {
                    length: n.length,
                    action: "POP",
                    location: I,
                    createHref: F,
                    push: function (t, e) {
                        var i = "PUSH",
                            o = d(t, e, C(), j.location);
                        R.confirmTransitionTo(o, i, _, function (t) {
                            if (t) {
                                var e = F(o),
                                    a = o.key,
                                    s = o.state;
                                if (r)
                                    if ((n.pushState({ key: a, state: s }, null, e), x)) window.location.href = e;
                                    else {
                                        var l = U.indexOf(j.location.key),
                                            c = U.slice(0, l + 1);
                                        (c.push(o.key), (U = c), P({ action: i, location: o }));
                                    }
                                else window.location.href = e;
                            }
                        });
                    },
                    replace: function (t, e) {
                        var i = "REPLACE",
                            o = d(t, e, C(), j.location);
                        R.confirmTransitionTo(o, i, _, function (t) {
                            if (t) {
                                var e = F(o),
                                    a = o.key,
                                    s = o.state;
                                if (r)
                                    if ((n.replaceState({ key: a, state: s }, null, e), x)) window.location.replace(e);
                                    else {
                                        var l = U.indexOf(j.location.key);
                                        (-1 !== l && (U[l] = o.key), P({ action: i, location: o }));
                                    }
                                else window.location.replace(e);
                            }
                        });
                    },
                    go: B,
                    goBack: function () {
                        B(-1);
                    },
                    goForward: function () {
                        B(1);
                    },
                    block: function (t) {
                        void 0 === t && (t = !1);
                        var e = R.setPrompt(t);
                        return (
                            V || (D(1), (V = !0)),
                            function () {
                                return (V && ((V = !1), D(-1)), e());
                            }
                        );
                    },
                    listen: function (t) {
                        var e = R.appendListener(t);
                        return (
                            D(1),
                            function () {
                                (D(-1), e());
                            }
                        );
                    },
                };
            return j;
        },
    },
);
