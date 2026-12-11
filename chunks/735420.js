Object.defineProperty(t, "__esModule", { value: !0 });
var n,
    i = r(582128),
    a = r(630942),
    o = i && "object" == typeof i && "default" in i ? i : { default: i };
function s(e) {
    var t = e || l(),
        r = i.useState(t),
        n = r[0],
        a = r[1];
    return (
        i.useEffect(
            function () {
                if ("u" > typeof window && "matchMedia" in window) {
                    var t = function () {
                            a(e || l());
                        },
                        r = window.matchMedia("screen and (resolution: " + n + "dppx)");
                    return (
                        r.hasOwnProperty("addEventListener") ? r.addEventListener("change", t) : r.addListener(t),
                        function () {
                            r.hasOwnProperty("removeEventListener")
                                ? r.removeEventListener("change", t)
                                : r.removeListener(t);
                        }
                    );
                }
            },
            [n, e],
        ),
        n
    );
}
function l() {
    return Math.min(
        Math.max(1, "u" > typeof window && "number" == typeof window.devicePixelRatio ? window.devicePixelRatio : 1),
        3,
    );
}
var u = (function () {
        function e() {}
        var t = e.prototype;
        return ((t.observe = function () {}), (t.unobserve = function () {}), (t.disconnect = function () {}), e);
    })(),
    c = globalThis.ResizeObserver || u,
    d = void 0 !== globalThis.ResizeObserver,
    f = !d,
    h = {
        useDevicePixelRatio: !0,
        fitCanvasToArtboardHeight: !1,
        useOffscreenRenderer: !0,
        shouldResizeCanvasToContainer: !0,
    };
function p(e) {
    return Object.assign({}, h, e);
}
function m(e) {
    var t,
        r,
        n,
        a,
        o,
        l,
        u,
        h = e.riveLoaded,
        m = void 0 !== h && h,
        g = e.canvasElem,
        y = e.containerRef,
        v = e.options,
        b = e.onCanvasHasResized,
        _ = e.artboardBounds,
        w = p(void 0 === v ? {} : v),
        E = i.useState({ height: 0, width: 0 }),
        x = E[0],
        T = x.height,
        C = x.width,
        P = E[1],
        S = i.useState({ height: 0, width: 0 }),
        k = S[0],
        A = k.height,
        M = k.width,
        R = S[1],
        O = i.useState(!0),
        I = O[0],
        D = O[1],
        L = w.fitCanvasToArtboardHeight,
        N = w.shouldResizeCanvasToContainer,
        F = w.useDevicePixelRatio,
        j = w.customDevicePixelRatio,
        V =
            (void 0 === (t = N) && (t = !0),
            (n = (r = i.useState({ width: 0, height: 0 }))[0]),
            (a = r[1]),
            i.useEffect(function () {
                if ("u" > typeof window && t) {
                    var e = function () {
                        a({ width: window.innerWidth, height: window.innerHeight });
                    };
                    return (
                        f && (e(), window.addEventListener("resize", e)),
                        function () {
                            return window.removeEventListener("resize", e);
                        }
                    );
                }
            }, []),
            (u = i.useRef(
                new c(
                    ((o = function (e) {
                        d &&
                            a({ width: e[e.length - 1].contentRect.width, height: e[e.length - 1].contentRect.height });
                    }),
                    (l = 0),
                    function () {
                        for (var e = this, t = arguments.length, r = Array(t), n = 0; n < t; n++) r[n] = arguments[n];
                        (clearTimeout(l),
                            (l = window.setTimeout(function () {
                                return o.apply(e, r);
                            }, 0)));
                    }),
                ),
            )),
            i.useEffect(
                function () {
                    var e = u.current;
                    if (!t) return void e.disconnect();
                    var r = y.current;
                    return (
                        y.current && d && e.observe(y.current),
                        function () {
                            (e.disconnect(), r && d && e.unobserve(r));
                        }
                    );
                },
                [y, u],
            ),
            n),
        B = s(j),
        U = null != _ ? _ : {},
        $ = U.maxX,
        W = U.maxY,
        H = i.useCallback(
            function () {
                var e,
                    t,
                    r,
                    n,
                    i = null != (e = null == (r = y.current) ? void 0 : r.clientWidth) ? e : 0,
                    a = null != (t = null == (n = y.current) ? void 0 : n.clientHeight) ? t : 0;
                return L && _ ? { width: i, height: (_.maxY / _.maxX) * i } : { width: i, height: a };
            },
            [y, L, $, W],
        );
    (i.useEffect(
        function () {
            if (N && y.current && m) {
                var e = H(),
                    t = e.width,
                    r = e.height,
                    n = !1;
                if (g) {
                    var i = t !== C || r !== T;
                    if (
                        (w.fitCanvasToArtboardHeight && i && ((y.current.style.height = r + "px"), (n = !0)),
                        w.useDevicePixelRatio)
                    ) {
                        var a = t * B !== M || r * B !== A;
                        if (i || a) {
                            var o = B * t,
                                s = B * r;
                            ((g.width = o),
                                (g.height = s),
                                (g.style.width = t + "px"),
                                (g.style.height = r + "px"),
                                R({ width: o, height: s }),
                                (n = !0));
                        }
                    } else i && ((g.width = t), (g.height = r), R({ width: t, height: r }), (n = !0));
                    P({ width: t, height: r });
                }
                (b && (I || n) && b && b(), I && D(!1));
            }
        },
        [g, y, V, B, H, I, D, A, M, T, C, b, N, L, F, m],
    ),
        i.useEffect(
            function () {
                R({ width: 0, height: 0 });
            },
            [g],
        ));
}
var g = (function () {
        function e() {}
        var t = e.prototype;
        return ((t.observe = function () {}), (t.unobserve = function () {}), (t.disconnect = function () {}), e);
    })(),
    y = globalThis.IntersectionObserver || g,
    v = (function () {
        function e() {
            var e = this;
            ((this.elementsMap = new Map()),
                (this.onObserved = function (t) {
                    t.forEach(function (t) {
                        var r = e.elementsMap.get(t.target);
                        r && r(t);
                    });
                }),
                (this.observer = new y(this.onObserved)));
        }
        var t = e.prototype;
        return (
            (t.registerCallback = function (e, t) {
                (this.observer.observe(e), this.elementsMap.set(e, t));
            }),
            (t.removeCallback = function (e) {
                (this.observer.unobserve(e), this.elementsMap.delete(e));
            }),
            e
        );
    })(),
    b = function () {
        return (n || (n = new v()), n);
    };
function _() {
    return (_ =
        Object.assign ||
        function (e) {
            for (var t = 1; t < arguments.length; t++) {
                var r = arguments[t];
                for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
            }
            return e;
        }).apply(this, arguments);
}
function w(e, t) {
    if (null == e) return {};
    var r,
        n,
        i = {},
        a = Object.getOwnPropertyNames(e);
    for (n = 0; n < a.length; n++)
        ((r = a[n]), !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r]));
    return i;
}
function E(e) {
    var t = e.setContainerRef,
        r = e.setCanvasRef,
        n = e.className,
        i = void 0 === n ? "" : n,
        a = e.style,
        s = e.children,
        l = w(e, ["setContainerRef", "setCanvasRef", "className", "style", "children"]),
        u = _({ width: "100%", height: "100%" }, a);
    return o.default.createElement(
        "div",
        _({ ref: t, className: i }, !i && { style: u }),
        o.default.createElement("canvas", _({ ref: r, style: { verticalAlign: "top", width: 0, height: 0 } }, l), s),
    );
}
function x(e, t) {
    void 0 === t && (t = {});
    var r = i.useState(null),
        n = r[0],
        l = r[1],
        u = i.useRef(null),
        c = i.useRef(null),
        d = i.useState(null),
        f = d[0],
        h = d[1],
        g = !!e,
        y = p(t),
        v = s(),
        x = i.useCallback(
            function () {
                if (f) {
                    if (f.layout && f.layout.fit === a.Fit.Layout && n) {
                        var e = v * f.layout.layoutScaleFactor;
                        ((f.devicePixelRatioUsed = v),
                            (f.artboardWidth = (null == n ? void 0 : n.width) / e),
                            (f.artboardHeight = (null == n ? void 0 : n.height) / e));
                    }
                    (f.resizeToCanvas(), f._explicitlyStoppedRendering || f.startRendering());
                }
            },
            [f, v],
        );
    m({
        riveLoaded: !!f,
        canvasElem: n,
        containerRef: u,
        options: y,
        onCanvasHasResized: x,
        artboardBounds: null == f ? void 0 : f.bounds,
    });
    var T = i.useCallback(function (e) {
        (null === e && n && ((n.height = 0), (n.width = 0)), l(e));
    }, []);
    i.useEffect(
        function () {
            if (n && e) {
                var t,
                    r = null != f;
                if (null == f) {
                    var i = y.useOffscreenRenderer,
                        o = e.onRiveReady,
                        s = w(e, ["onRiveReady"]);
                    ((t = new a.Rive(_({ useOffscreenRenderer: i }, s, { canvas: n }))),
                        null != c.current && c.current.cleanup(),
                        (c.current = t),
                        t.on(a.EventType.Load, function () {
                            ((r = !0), o && o(t), n ? h(t) : t.cleanup());
                        }));
                }
                return function () {
                    r || null == t || t.cleanup();
                };
            }
        },
        [n, g, f],
    );
    var C = i.useCallback(function (e) {
            u.current = e;
        }, []),
        P = {
            observe: i.useCallback(function (e, t) {
                b().registerCallback(e, t);
            }, []),
            unobserve: i.useCallback(function (e) {
                b().removeCallback(e);
            }, []),
        },
        S = P.observe,
        k = P.unobserve;
    (i.useEffect(
        function () {
            var e,
                t = !1,
                r = function () {
                    if (n && t) {
                        var e = n.getBoundingClientRect();
                        e.width > 0 &&
                            e.height > 0 &&
                            e.top < (window.innerHeight || document.documentElement.clientHeight) &&
                            e.bottom > 0 &&
                            e.left < (window.innerWidth || document.documentElement.clientWidth) &&
                            e.right > 0 &&
                            (null == f || f.startRendering(), (t = !1));
                    }
                };
            return (
                n &&
                    !1 !== y.shouldUseIntersectionObserver &&
                    S(n, function (n) {
                        (n.isIntersecting ? f && f.startRendering() : f && f.stopRendering(),
                            (t = !n.isIntersecting),
                            clearTimeout(e),
                            n.isIntersecting || 0 !== n.boundingClientRect.width || (e = setTimeout(r, 10)));
                    }),
                function () {
                    n && k(n);
                }
            );
        },
        [S, k, f, n, y.shouldUseIntersectionObserver],
    ),
        i.useEffect(
            function () {
                return function () {
                    f && (f.cleanup(), h(null));
                };
            },
            [f, n],
        ),
        i.useEffect(function () {
            return function () {
                null != c.current && c.current.cleanup();
            };
        }, []));
    var A = null == e ? void 0 : e.animations;
    i.useEffect(
        function () {
            f &&
                A &&
                (f.isPlaying
                    ? (f.stop(f.animationNames), f.play(A))
                    : f.isPaused && (f.stop(f.animationNames), f.pause(A)));
        },
        [A, f],
    );
    var M = i.useCallback(
        function (e) {
            return o.default.createElement(E, _({ setContainerRef: C, setCanvasRef: T }, e));
        },
        [T, C],
    );
    return { canvas: n, container: u.current, setCanvasRef: T, setContainerRef: C, rive: f, RiveComponent: M };
}
var T = new WeakSet();
function C(e) {
    T.has(e) ||
        (T.add(e),
        queueMicrotask(function () {
            (T.delete(e), e.bind());
        }));
}
function P(e, t) {
    var r = t.name,
        n = t.useNew,
        i = t.instance;
    return void 0 !== i
        ? i
        : e
          ? null != r
              ? e.instanceByName(r) || null
              : n
                ? (null == e.instance ? void 0 : e.instance.call(e)) || null
                : (null == e.defaultInstance ? void 0 : e.defaultInstance.call(e)) || null
          : null;
}
function S() {
    return (S =
        Object.assign ||
        function (e) {
            for (var t = 1; t < arguments.length; t++) {
                var r = arguments[t];
                for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
            }
            return e;
        }).apply(this, arguments);
}
function k(e, t, r) {
    var n = i.useState(null),
        a = n[0],
        o = n[1],
        s = i.useState(r.defaultValue),
        l = s[0],
        u = s[1],
        c = i.useState(null),
        d = c[0],
        f = c[1],
        h = i.useRef(null),
        p = i.useRef(e),
        m = i.useRef(r);
    i.useEffect(
        function () {
            m.current = r;
        },
        [r],
    );
    var g = i.useCallback(function () {
        var e = h.current,
            t = p.current,
            r = m.current;
        if (!e || !t) return (o(null), u(r.defaultValue), f(null), function () {});
        var n = r.getProperty(e, t);
        if (n) {
            (o(n), u(r.getValue(n)), r.getExtendedData && f(r.getExtendedData(n)));
            var i = function () {
                (u(r.getValue(n)),
                    r.getExtendedData && f(r.getExtendedData(n)),
                    r.onPropertyEvent && r.onPropertyEvent());
            };
            return (
                n.on(i),
                function () {
                    n.off(i);
                }
            );
        }
        return function () {};
    }, []);
    i.useEffect(
        function () {
            return ((h.current = t), (p.current = e), g());
        },
        [t, e, g],
    );
    var y = i.useCallback(
            function (e) {
                if (a && h.current === t)
                    try {
                        (e(a), m.current.getExtendedData && f(m.current.getExtendedData(a)));
                        return;
                    } catch (e) {}
                if (h.current)
                    try {
                        var r = m.current.getProperty(h.current, p.current);
                        r && (o(r), e(r), m.current.getExtendedData && f(m.current.getExtendedData(r)));
                    } catch (e) {}
            },
            [a, t],
        ),
        v = i.useMemo(
            function () {
                return m.current.buildPropertyOperations(y);
            },
            [y],
        ),
        b = S({ value: l }, v);
    return (r.getExtendedData && (b.extendedData = d), b);
}
function A(e, t, r, n, i, a, o) {
    try {
        var s = e[a](o),
            l = s.value;
    } catch (e) {
        r(e);
        return;
    }
    s.done ? t(l) : Promise.resolve(l).then(n, i);
}
((t.default = function (e) {
    var t = e.src,
        r = e.artboard,
        n = e.animations,
        i = e.stateMachines,
        a = e.layout,
        s = e.useOffscreenRenderer,
        l = e.shouldDisableRiveListeners,
        u = e.shouldResizeCanvasToContainer,
        c = e.automaticallyHandleEvents,
        d = e.children,
        f = (function (e, t) {
            if (null == e) return {};
            var r,
                n,
                i = {},
                a = Object.getOwnPropertyNames(e);
            for (n = 0; n < a.length; n++)
                !(t.indexOf((r = a[n])) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (i[r] = e[r]);
            return i;
        })(e, [
            "src",
            "artboard",
            "animations",
            "stateMachines",
            "layout",
            "useOffscreenRenderer",
            "shouldDisableRiveListeners",
            "shouldResizeCanvasToContainer",
            "automaticallyHandleEvents",
            "children",
        ]),
        h = x(
            {
                src: t,
                artboard: r,
                animations: n,
                layout: a,
                stateMachines: i,
                autoplay: !0,
                shouldDisableRiveListeners: void 0 !== l && l,
                automaticallyHandleEvents: void 0 !== c && c,
            },
            { useOffscreenRenderer: void 0 === s || s, shouldResizeCanvasToContainer: void 0 === u || u },
        ).RiveComponent;
    return o.default.createElement(h, f, d);
}),
    (t.useGlobalViewModelInstance = function (e, t, r) {
        var n = null != r ? r : {},
            a = n.instanceName,
            o = n.useNew,
            s = void 0 !== o && o,
            l = n.instance,
            u = n.rive,
            c = i.useState(null),
            d = c[0],
            f = c[1];
        return (
            i.useEffect(
                function () {
                    var r = P(e, { name: a, useNew: s, instance: l });
                    (f(r), u && t && r && u.setGlobalViewModelInstance(t, r) && C(u));
                },
                [e, t, a, s, l, u],
            ),
            d
        );
    }),
    (t.useResizeCanvas = m),
    (t.useRive = x),
    (t.useRiveFile = function (e) {
        var t = i.useState(null),
            r = t[0],
            n = t[1],
            o = i.useState("idle"),
            s = o[0],
            l = o[1];
        return (
            i.useEffect(
                function () {
                    var t,
                        r = null;
                    return (
                        ((t = function () {
                            return (function (e, t) {
                                var r,
                                    n,
                                    i,
                                    a = {
                                        label: 0,
                                        sent: function () {
                                            if (1 & i[0]) throw i[1];
                                            return i[1];
                                        },
                                        trys: [],
                                        ops: [],
                                    },
                                    o = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype),
                                    s = Object.defineProperty;
                                return (
                                    s(o, "next", { value: l(0) }),
                                    s(o, "throw", { value: l(1) }),
                                    s(o, "return", { value: l(2) }),
                                    "function" == typeof Symbol &&
                                        s(o, Symbol.iterator, {
                                            value: function () {
                                                return this;
                                            },
                                        }),
                                    o
                                );
                                function l(s) {
                                    return function (l) {
                                        var u = [s, l];
                                        if (r) throw TypeError("Generator is already executing.");
                                        for (; o && ((o = 0), u[0] && (a = 0)), a;)
                                            try {
                                                if (
                                                    ((r = 1),
                                                    n &&
                                                        (i =
                                                            2 & u[0]
                                                                ? n.return
                                                                : u[0]
                                                                  ? n.throw || ((i = n.return) && i.call(n), 0)
                                                                  : n.next) &&
                                                        !(i = i.call(n, u[1])).done)
                                                )
                                                    return i;
                                                switch (((n = 0), i && (u = [2 & u[0], i.value]), u[0])) {
                                                    case 0:
                                                    case 1:
                                                        i = u;
                                                        break;
                                                    case 4:
                                                        return (a.label++, { value: u[1], done: !1 });
                                                    case 5:
                                                        (a.label++, (n = u[1]), (u = [0]));
                                                        continue;
                                                    case 7:
                                                        ((u = a.ops.pop()), a.trys.pop());
                                                        continue;
                                                    default:
                                                        if (
                                                            !(i = (i = a.trys).length > 0 && i[i.length - 1]) &&
                                                            (6 === u[0] || 2 === u[0])
                                                        ) {
                                                            a = 0;
                                                            continue;
                                                        }
                                                        if (3 === u[0] && (!i || (u[1] > i[0] && u[1] < i[3]))) {
                                                            a.label = u[1];
                                                            break;
                                                        }
                                                        if (6 === u[0] && a.label < i[1]) {
                                                            ((a.label = i[1]), (i = u));
                                                            break;
                                                        }
                                                        if (i && a.label < i[2]) {
                                                            ((a.label = i[2]), a.ops.push(u));
                                                            break;
                                                        }
                                                        (i[2] && a.ops.pop(), a.trys.pop());
                                                        continue;
                                                }
                                                u = t.call(e, a);
                                            } catch (e) {
                                                ((u = [6, e]), (n = 0));
                                            } finally {
                                                r = i = 0;
                                            }
                                        if (5 & u[0]) throw u[1];
                                        return { value: u[0] ? u[1] : void 0, done: !0 };
                                    };
                                }
                            })(this, function (t) {
                                try {
                                    (l("loading"),
                                        (r = new a.RiveFile(e)).init(),
                                        r.on(a.EventType.Load, function () {
                                            (null == r || r.getInstance(), n(r), l("success"));
                                        }),
                                        r.on(a.EventType.LoadError, function () {
                                            l("failed");
                                        }),
                                        n(r));
                                } catch (e) {
                                    (console.error(e), l("failed"));
                                }
                                return [2];
                            });
                        }),
                        function () {
                            var e = this,
                                r = arguments;
                            return new Promise(function (n, i) {
                                var a = t.apply(e, r);
                                function o(e) {
                                    A(a, n, i, o, s, "next", e);
                                }
                                function s(e) {
                                    A(a, n, i, o, s, "throw", e);
                                }
                                o(void 0);
                            });
                        })(),
                        function () {
                            null == r || r.cleanup();
                        }
                    );
                },
                [e.src, e.buffer],
            ),
            { riveFile: r, status: s }
        );
    }),
    (t.useStateMachineInput = function (e, t, r, n) {
        var o = i.useState(null),
            s = o[0],
            l = o[1];
        return (
            i.useEffect(
                function () {
                    var i = function () {
                        if (((e && t && r) || l(null), e && t && r)) {
                            var i = e.stateMachineInputs(t);
                            if (i) {
                                var a = i.find(function (e) {
                                    return e.name === r;
                                });
                                (void 0 !== n && a && (a.value = n), l(a || null));
                            }
                        } else l(null);
                    };
                    (i(),
                        e &&
                            e.on(a.EventType.Load, function () {
                                i();
                            }));
                },
                [e],
            ),
            s
        );
    }),
    (t.useViewModel = function (e, t) {
        var r = null != t ? t : {},
            n = r.name,
            o = r.useDefault,
            s = i.useState(null),
            l = s[0],
            u = s[1];
        return (
            i.useEffect(
                function () {
                    var t = function () {
                        e
                            ? u(
                                  null != n
                                      ? (null == e.viewModelByName ? void 0 : e.viewModelByName.call(e, n)) || null
                                      : e.defaultViewModel() || null,
                              )
                            : u(null);
                    };
                    return (
                        t(),
                        e && e.on(a.EventType.Load, t),
                        function () {
                            e && e.off(a.EventType.Load, t);
                        }
                    );
                },
                [e, n, void 0 !== o && o],
            ),
            l
        );
    }),
    (t.useViewModelInstance = function (e, t) {
        var r = null != t ? t : {},
            n = r.name,
            a = r.useDefault,
            o = r.useNew,
            s = void 0 !== o && o,
            l = r.rive,
            u = i.useState(null),
            c = u[0],
            d = u[1];
        return (
            i.useEffect(
                function () {
                    if (!e) return void d(null);
                    var t = P(e, { name: n, useNew: s });
                    (d(t), l && t && l.viewModelInstance !== t && (l.setViewModelInstance(t), C(l)));
                },
                [e, n, void 0 !== a && a, s, l],
            ),
            c
        );
    }),
    (t.useViewModelInstanceArtboard = function (e, t) {
        return {
            setValue: k(e, t, {
                getProperty: i.useCallback(function (e, t) {
                    return e.artboard(t);
                }, []),
                getValue: i.useCallback(function () {}, []),
                defaultValue: null,
                buildPropertyOperations: i.useCallback(function (e) {
                    return {
                        setValue: function (t) {
                            e(function (e) {
                                e.value = t;
                            });
                        },
                    };
                }, []),
            }).setValue,
        };
    }),
    (t.useViewModelInstanceBoolean = function (e, t) {
        var r = k(e, t, {
            getProperty: i.useCallback(function (e, t) {
                return e.boolean(t);
            }, []),
            getValue: i.useCallback(function (e) {
                return e.value;
            }, []),
            defaultValue: null,
            buildPropertyOperations: i.useCallback(function (e) {
                return {
                    setValue: function (t) {
                        e(function (e) {
                            e.value = t;
                        });
                    },
                };
            }, []),
        });
        return { value: r.value, setValue: r.setValue };
    }),
    (t.useViewModelInstanceColor = function (e, t) {
        var r = k(e, t, {
            getProperty: i.useCallback(function (e, t) {
                return e.color(t);
            }, []),
            getValue: i.useCallback(function (e) {
                return e.value;
            }, []),
            defaultValue: null,
            buildPropertyOperations: i.useCallback(function (e) {
                return {
                    setValue: function (t) {
                        e(function (e) {
                            e.value = t;
                        });
                    },
                    setRgb: function (t, r, n) {
                        e(function (e) {
                            e.rgb(t, r, n);
                        });
                    },
                    setRgba: function (t, r, n, i) {
                        e(function (e) {
                            e.rgba(t, r, n, i);
                        });
                    },
                    setAlpha: function (t) {
                        e(function (e) {
                            e.alpha(t);
                        });
                    },
                    setOpacity: function (t) {
                        e(function (e) {
                            e.opacity(t);
                        });
                    },
                };
            }, []),
        });
        return {
            value: r.value,
            setValue: r.setValue,
            setRgb: r.setRgb,
            setRgba: r.setRgba,
            setAlpha: r.setAlpha,
            setOpacity: r.setOpacity,
        };
    }),
    (t.useViewModelInstanceEnum = function (e, t) {
        var r = k(e, t, {
            getProperty: i.useCallback(function (e, t) {
                return e.enum(t);
            }, []),
            getValue: i.useCallback(function (e) {
                return e.value;
            }, []),
            defaultValue: null,
            getExtendedData: i.useCallback(function (e) {
                return e.values;
            }, []),
            buildPropertyOperations: i.useCallback(function (e) {
                return {
                    setValue: function (t) {
                        e(function (e) {
                            e.value = t;
                        });
                    },
                };
            }, []),
        });
        return { value: r.value, values: r.extendedData || [], setValue: r.setValue };
    }),
    (t.useViewModelInstanceFont = function (e, t) {
        return {
            setValue: k(e, t, {
                getProperty: i.useCallback(function (e, t) {
                    return e.font(t);
                }, []),
                getValue: i.useCallback(function () {}, []),
                defaultValue: null,
                buildPropertyOperations: i.useCallback(function (e) {
                    return {
                        setValue: function (t) {
                            e(function (e) {
                                e.value = t;
                            });
                        },
                    };
                }, []),
            }).setValue,
        };
    }),
    (t.useViewModelInstanceImage = function (e, t) {
        return {
            setValue: k(e, t, {
                getProperty: i.useCallback(function (e, t) {
                    return e.image(t);
                }, []),
                getValue: i.useCallback(function () {}, []),
                defaultValue: null,
                buildPropertyOperations: i.useCallback(function (e) {
                    return {
                        setValue: function (t) {
                            e(function (e) {
                                e.value = t;
                            });
                        },
                    };
                }, []),
            }).setValue,
        };
    }),
    (t.useViewModelInstanceList = function (e, t) {
        var r,
            n = i.useState(0)[1],
            a = k(e, t, {
                getProperty: i.useCallback(function (e, t) {
                    return e.list(t);
                }, []),
                getValue: i.useCallback(function (e) {
                    return e.length;
                }, []),
                defaultValue: null,
                onPropertyEvent: function () {
                    n(function (e) {
                        return e + 1;
                    });
                },
                buildPropertyOperations: i.useCallback(function (e) {
                    return {
                        addInstance: function (t) {
                            e(function (e) {
                                return e.addInstance(t);
                            });
                        },
                        addInstanceAt: function (t, r) {
                            var n = !1;
                            return (
                                e(function (e) {
                                    n = e.addInstanceAt(t, r);
                                }),
                                n
                            );
                        },
                        removeInstance: function (t) {
                            e(function (e) {
                                return e.removeInstance(t);
                            });
                        },
                        removeInstanceAt: function (t) {
                            e(function (e) {
                                return e.removeInstanceAt(t);
                            });
                        },
                        getInstanceAt: function (t) {
                            var r = null;
                            return (
                                e(function (e) {
                                    r = e.instanceAt(t);
                                }),
                                r
                            );
                        },
                        swap: function (t, r) {
                            e(function (e) {
                                return e.swap(t, r);
                            });
                        },
                    };
                }, []),
            });
        return {
            length: null != (r = a.value) ? r : 0,
            addInstance: a.addInstance,
            addInstanceAt: a.addInstanceAt,
            removeInstance: a.removeInstance,
            removeInstanceAt: a.removeInstanceAt,
            getInstanceAt: a.getInstanceAt,
            swap: a.swap,
        };
    }),
    (t.useViewModelInstanceNumber = function (e, t) {
        var r = k(e, t, {
            getProperty: i.useCallback(function (e, t) {
                return e.number(t);
            }, []),
            getValue: i.useCallback(function (e) {
                return e.value;
            }, []),
            defaultValue: null,
            buildPropertyOperations: i.useCallback(function (e) {
                return {
                    setValue: function (t) {
                        e(function (e) {
                            e.value = t;
                        });
                    },
                };
            }, []),
        });
        return { value: r.value, setValue: r.setValue };
    }),
    (t.useViewModelInstanceString = function (e, t) {
        var r = k(e, t, {
            getProperty: i.useCallback(function (e, t) {
                return e.string(t);
            }, []),
            getValue: i.useCallback(function (e) {
                return e.value;
            }, []),
            defaultValue: null,
            buildPropertyOperations: i.useCallback(function (e) {
                return {
                    setValue: function (t) {
                        e(function (e) {
                            e.value = t;
                        });
                    },
                };
            }, []),
        });
        return { value: r.value, setValue: r.setValue };
    }),
    (t.useViewModelInstanceTrigger = function (e, t, r) {
        var n = (null != r ? r : {}).onTrigger;
        return {
            trigger: k(e, t, {
                getProperty: i.useCallback(function (e, t) {
                    return e.trigger(t);
                }, []),
                getValue: i.useCallback(function () {}, []),
                defaultValue: null,
                onPropertyEvent: n,
                buildPropertyOperations: i.useCallback(function (e) {
                    return {
                        trigger: function () {
                            e(function (e) {
                                e.trigger();
                            });
                        },
                    };
                }, []),
            }).trigger,
        };
    }),
    Object.keys(a).forEach(function (e) {
        "default" === e ||
            t.hasOwnProperty(e) ||
            Object.defineProperty(t, e, {
                enumerable: !0,
                get: function () {
                    return a[e];
                },
            });
    }));
