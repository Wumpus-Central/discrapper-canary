var r = n(72290),
    i = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    l = Symbol.for("react.consumer"),
    c = Symbol.for("react.context"),
    f = Symbol.for("react.forward_ref"),
    d = Symbol.for("react.suspense"),
    h = Symbol.for("react.memo"),
    p = Symbol.for("react.lazy"),
    m = Symbol.for("react.activity"),
    y = Symbol.iterator,
    v = {
        isMounted: function () {
            return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
    },
    g = Object.assign,
    b = {};
function _(e, t, n) {
    ((this.props = e), (this.context = t), (this.refs = b), (this.updater = n || v));
}
function w() {}
function k(e, t, n) {
    ((this.props = e), (this.context = t), (this.refs = b), (this.updater = n || v));
}
((_.prototype.isReactComponent = {}),
    (_.prototype.setState = function (e, t) {
        if ("object" != typeof e && "function" != typeof e && null != e)
            throw Error(
                "takes an object of state variables to update or a function which returns an object of state variables.",
            );
        this.updater.enqueueSetState(this, e, t, "setState");
    }),
    (_.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    }),
    (w.prototype = _.prototype));
var x = (k.prototype = new w());
((x.constructor = k), g(x, _.prototype), (x.isPureReactComponent = !0));
var S = Array.isArray;
function O() {}
var E = { H: null, A: null, T: null, S: null },
    T = Object.prototype.hasOwnProperty;
function A(e, t, n) {
    var r = n.ref;
    return { $$typeof: i, type: e, key: t, ref: void 0 !== r ? r : null, props: n };
}
function P(e) {
    return "object" == typeof e && null !== e && e.$$typeof === i;
}
var C = /\/+/g;
function R(e, t) {
    var n, r;
    return "object" == typeof e && null !== e && null != e.key
        ? ((n = "" + e.key),
          (r = { "=": "=0", ":": "=2" }),
          "$" +
              n.replace(/[=:]/g, function (e) {
                  return r[e];
              }))
        : t.toString(36);
}
function j(e, t, n) {
    if (null == e) return e;
    var r = [],
        o = 0;
    return (
        !(function e(t, n, r, o, u) {
            var s,
                l,
                c,
                f = typeof t;
            ("undefined" === f || "boolean" === f) && (t = null);
            var d = !1;
            if (null === t) d = !0;
            else
                switch (f) {
                    case "bigint":
                    case "string":
                    case "number":
                        d = !0;
                        break;
                    case "object":
                        switch (t.$$typeof) {
                            case i:
                            case a:
                                d = !0;
                                break;
                            case p:
                                return e((d = t._init)(t._payload), n, r, o, u);
                        }
                }
            if (d)
                return (
                    (u = u(t)),
                    (d = "" === o ? "." + R(t, 0) : o),
                    S(u)
                        ? ((r = ""),
                          null != d && (r = d.replace(C, "$&/") + "/"),
                          e(u, n, r, "", function (e) {
                              return e;
                          }))
                        : null != u &&
                          (P(u) &&
                              ((s = u),
                              (l =
                                  r +
                                  (null == u.key || (t && t.key === u.key)
                                      ? ""
                                      : ("" + u.key).replace(C, "$&/") + "/") +
                                  d),
                              (u = A(s.type, l, s.props))),
                          n.push(u)),
                    1
                );
            d = 0;
            var h = "" === o ? "." : o + ":";
            if (S(t)) for (var m = 0; m < t.length; m++) ((f = h + R((o = t[m]), m)), (d += e(o, n, r, f, u)));
            else if (
                "function" ==
                typeof (m =
                    null === (c = t) || "object" != typeof c
                        ? null
                        : "function" == typeof (c = (y && c[y]) || c["@@iterator"])
                          ? c
                          : null)
            )
                for (t = m.call(t), m = 0; !(o = t.next()).done;)
                    ((f = h + R((o = o.value), m++)), (d += e(o, n, r, f, u)));
            else if ("object" === f) {
                if ("function" == typeof t.then)
                    return e(
                        (function (e) {
                            switch (e.status) {
                                case "fulfilled":
                                    return e.value;
                                case "rejected":
                                    throw e.reason;
                                default:
                                    switch (
                                        ("string" == typeof e.status
                                            ? e.then(O, O)
                                            : ((e.status = "pending"),
                                              e.then(
                                                  function (t) {
                                                      "pending" === e.status &&
                                                          ((e.status = "fulfilled"), (e.value = t));
                                                  },
                                                  function (t) {
                                                      "pending" === e.status &&
                                                          ((e.status = "rejected"), (e.reason = t));
                                                  },
                                              )),
                                        e.status)
                                    ) {
                                        case "fulfilled":
                                            return e.value;
                                        case "rejected":
                                            throw e.reason;
                                    }
                            }
                            throw e;
                        })(t),
                        n,
                        r,
                        o,
                        u,
                    );
                throw Error(
                    "Objects are not valid as a React child (found: " +
                        ("[object Object]" === (n = String(t))
                            ? "object with keys {" + Object.keys(t).join(", ") + "}"
                            : n) +
                        "). If you meant to render a collection of children, use an array instead.",
                );
            }
            return d;
        })(e, r, "", "", function (e) {
            return t.call(n, e, o++);
        }),
        r
    );
}
function D(e) {
    if (-1 === e._status) {
        var t = e._result;
        ((t = t()).then(
            function (t) {
                (0 === e._status || -1 === e._status) && ((e._status = 1), (e._result = t));
            },
            function (t) {
                (0 === e._status || -1 === e._status) && ((e._status = 2), (e._result = t));
            },
        ),
            -1 === e._status && ((e._status = 0), (e._result = t)));
    }
    if (1 === e._status) return e._result.default;
    throw e._result;
}
var M =
    "function" == typeof reportError
        ? reportError
        : function (e) {
              if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
                  var t = new window.ErrorEvent("error", {
                      bubbles: !0,
                      cancelable: !0,
                      message:
                          "object" == typeof e && null !== e && "string" == typeof e.message
                              ? String(e.message)
                              : String(e),
                      error: e,
                  });
                  if (!window.dispatchEvent(t)) return;
              } else if ("object" == typeof r && "function" == typeof r.emit)
                  return void r.emit("uncaughtException", e);
              console.error(e);
          };
((t.Activity = m),
    (t.Children = {
        map: j,
        forEach: function (e, t, n) {
            j(
                e,
                function () {
                    t.apply(this, arguments);
                },
                n,
            );
        },
        count: function (e) {
            var t = 0;
            return (
                j(e, function () {
                    t++;
                }),
                t
            );
        },
        toArray: function (e) {
            return (
                j(e, function (e) {
                    return e;
                }) || []
            );
        },
        only: function (e) {
            if (!P(e)) throw Error("React.Children.only expected to receive a single React element child.");
            return e;
        },
    }),
    (t.Component = _),
    (t.Fragment = o),
    (t.Profiler = s),
    (t.PureComponent = k),
    (t.StrictMode = u),
    (t.Suspense = d),
    (t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = E),
    (t.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
            return E.H.useMemoCache(e);
        },
    }),
    (t.cache = function (e) {
        return function () {
            return e.apply(null, arguments);
        };
    }),
    (t.cacheSignal = function () {
        return null;
    }),
    (t.cloneElement = function (e, t, n) {
        if (null == e) throw Error("The argument must be a React element, but you passed " + e + ".");
        var r = g({}, e.props),
            i = e.key;
        if (null != t)
            for (a in (void 0 !== t.key && (i = "" + t.key), t))
                T.call(t, a) &&
                    "key" !== a &&
                    "__self" !== a &&
                    "__source" !== a &&
                    ("ref" !== a || void 0 !== t.ref) &&
                    (r[a] = t[a]);
        var a = arguments.length - 2;
        if (1 === a) r.children = n;
        else if (1 < a) {
            for (var o = Array(a), u = 0; u < a; u++) o[u] = arguments[u + 2];
            r.children = o;
        }
        return A(e.type, i, r);
    }),
    (t.createContext = function (e) {
        return (
            ((e = {
                $$typeof: c,
                _currentValue: e,
                _currentValue2: e,
                _threadCount: 0,
                Provider: null,
                Consumer: null,
            }).Provider = e),
            (e.Consumer = { $$typeof: l, _context: e }),
            e
        );
    }),
    (t.createElement = function (e, t, n) {
        var r,
            i = {},
            a = null;
        if (null != t)
            for (r in (void 0 !== t.key && (a = "" + t.key), t))
                T.call(t, r) && "key" !== r && "__self" !== r && "__source" !== r && (i[r] = t[r]);
        var o = arguments.length - 2;
        if (1 === o) i.children = n;
        else if (1 < o) {
            for (var u = Array(o), s = 0; s < o; s++) u[s] = arguments[s + 2];
            i.children = u;
        }
        if (e && e.defaultProps) for (r in (o = e.defaultProps)) void 0 === i[r] && (i[r] = o[r]);
        return A(e, a, i);
    }),
    (t.createRef = function () {
        return { current: null };
    }),
    (t.forwardRef = function (e) {
        return { $$typeof: f, render: e };
    }),
    (t.isValidElement = P),
    (t.lazy = function (e) {
        return { $$typeof: p, _payload: { _status: -1, _result: e }, _init: D };
    }),
    (t.memo = function (e, t) {
        return { $$typeof: h, type: e, compare: void 0 === t ? null : t };
    }),
    (t.startTransition = function (e) {
        var t = E.T,
            n = {};
        E.T = n;
        try {
            var r = e(),
                i = E.S;
            (null !== i && i(n, r), "object" == typeof r && null !== r && "function" == typeof r.then && r.then(O, M));
        } catch (e) {
            M(e);
        } finally {
            (null !== t && null !== n.types && (t.types = n.types), (E.T = t));
        }
    }),
    (t.unstable_useCacheRefresh = function () {
        return E.H.useCacheRefresh();
    }),
    (t.use = function (e) {
        return E.H.use(e);
    }),
    (t.useActionState = function (e, t, n) {
        return E.H.useActionState(e, t, n);
    }),
    (t.useCallback = function (e, t) {
        return E.H.useCallback(e, t);
    }),
    (t.useContext = function (e) {
        return E.H.useContext(e);
    }),
    (t.useDebugValue = function () {}),
    (t.useDeferredValue = function (e, t) {
        return E.H.useDeferredValue(e, t);
    }),
    (t.useEffect = function (e, t) {
        return E.H.useEffect(e, t);
    }),
    (t.useEffectEvent = function (e) {
        return E.H.useEffectEvent(e);
    }),
    (t.useId = function () {
        return E.H.useId();
    }),
    (t.useImperativeHandle = function (e, t, n) {
        return E.H.useImperativeHandle(e, t, n);
    }),
    (t.useInsertionEffect = function (e, t) {
        return E.H.useInsertionEffect(e, t);
    }),
    (t.useLayoutEffect = function (e, t) {
        return E.H.useLayoutEffect(e, t);
    }),
    (t.useMemo = function (e, t) {
        return E.H.useMemo(e, t);
    }),
    (t.useOptimistic = function (e, t) {
        return E.H.useOptimistic(e, t);
    }),
    (t.useReducer = function (e, t, n) {
        return E.H.useReducer(e, t, n);
    }),
    (t.useRef = function (e) {
        return E.H.useRef(e);
    }),
    (t.useState = function (e) {
        return E.H.useState(e);
    }),
    (t.useSyncExternalStore = function (e, t, n) {
        return E.H.useSyncExternalStore(e, t, n);
    }),
    (t.useTransition = function () {
        return E.H.useTransition();
    }),
    (t.version = "19.2.3"));
